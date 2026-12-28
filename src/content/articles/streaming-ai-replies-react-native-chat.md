---
title: "Streaming AI replies in a React Native chat: what works and what breaks"
searchTitle: "Streaming AI replies in a React Native chat"
description: "How to show an AI reply word by word in React Native: which fetch can stream, a Stop button, dropped connections, and what setState per token really costs."
published: 2026-12-27
tags: ["React Native", "Expo", "AI chat", "streaming", "react-native-chat"]
---

To show an AI reply word by word in React Native, you need three things: a `fetch` that can read the response while it arrives, a server that sends the text in small events, and a chat list that can take a few hundred updates in several seconds.

I built a small chat to see where this breaks. It uses Expo SDK 58, React Native 0.88 and [react-native-chat](https://kesha-antonov.com/react-native-chat/), which I maintain. The server is a local stand-in for a model: it sends a fixed reply in pieces, and it can fail on demand.

## The short answer

- React Native's own `fetch` cannot stream. Use `expo/fetch`, or `XMLHttpRequest` if you have no Expo
- Send the reply as `text/event-stream`. With `text/plain`, iOS held back the first 518 bytes
- Send an explicit "done" event. When the connection dropped halfway, `expo/fetch` reported a normal end and no error
- Do not call `setState` for every token. It kept the JS thread so busy that a 50 ms timer stopped firing
- Keep the API key on your server, never in the app

![A reply arriving with a Stop button, and a reply that was cut off by a dropped connection](/articles/streaming-ai-reply.webp)

*A reply while it arrives, and a reply that was cut off. The second one says so instead of looking finished.*

## Which fetch can stream

I requested the same reply in every way and logged when the first text arrived. The server needed about 4 seconds to send all of it.

| Request | First text after | Pieces |
| --- | --- | --- |
| React Native `fetch` | 3.9 s, everything at once | no `res.body` |
| React Native `fetch` with `reactNative: { textStreaming: true }` | 4.0 s, everything at once | no `res.body` |
| `expo/fetch`, `text/plain` | 1.2 s | 174 |
| `expo/fetch`, `text/event-stream` | 0.02 s | 247 |
| `XMLHttpRequest`, `text/event-stream` | 0.02 s | 247 |

React Native's `fetch` has no `res.body`, so code with `res.body.getReader()` throws there. The `textStreaming` option is used in some examples, but it did not change that.

In Expo SDK 58 the global `fetch` already is the Expo one. I still import it from `expo/fetch`, because then the code does not depend on the SDK version or on a setting.

The `text/plain` row is easy to miss, because a long reply still seems to stream. iOS waited for the first 518 bytes before it passed anything on, so a short answer appears in one piece. `text/event-stream`, `application/x-ndjson` or the header `X-Content-Type-Options: nosniff` removed the wait.

## The server

The app talks to your server, and your server talks to the model. An API key inside an app can be extracted from the app file.

Each piece of text is one event, and the last event says that the reply is complete:

```js
import http from 'node:http'

http.createServer(async (req, res) => {
  const aborter = new AbortController()
  res.on('close', () => aborter.abort())

  let body = ''
  for await (const chunk of req)
    body += chunk
  const { prompt } = JSON.parse(body)

  res.writeHead(200, {
    'content-type': 'text/event-stream',
    'cache-control': 'no-cache, no-transform',
  })

  // askModel is your call to the model provider. It yields pieces of text.
  for await (const text of askModel(prompt, aborter.signal))
    res.write(`data: ${JSON.stringify({ text })}\n\n`)

  res.end('data: {"done":true}\n\n')
}).listen(3000)
```

`res.on('close')` matters for the Stop button. When the user stops a reply, the app closes the connection. Without this line the model would keep writing an answer nobody reads.

Add your own login check, limits and error handling before you put this online.

## Reading the reply in the app

```ts
import { fetch } from 'expo/fetch'

const API_URL = 'https://your.server/chat'

export async function streamReply (
  prompt: string,
  signal: AbortSignal,
  onText: (text: string) => void
) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt }),
    signal,
  })
  if (!res.ok || !res.body)
    throw new Error(`The server answered ${res.status}`)

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  for (;;) {
    const { done, value } = await reader.read()
    if (done)
      throw new Error('The connection closed before the reply was finished')

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (!line.startsWith('data: '))
        continue
      const event = JSON.parse(line.slice(6))
      if (event.done)
        return
      onText(event.text)
    }
  }
}
```

Three details here are easy to get wrong:

- `{ stream: true }` in the decoder. A piece can end in the middle of an emoji or a Cyrillic letter. My server cut the text every 7 bytes on purpose, and with this option no character was damaged
- The `buffer`. A piece can also end in the middle of an event, so the last unfinished line waits for the next piece
- `done` from the reader is treated as an error. A complete reply ends with the "done" event, and we return before that

The last one surprised me. I closed the connection on the server after 903 of 1728 bytes. On the iPhone simulator `expo/fetch` finished without an error, as if that was the whole reply. Without a "done" event the user sees half an answer and nothing tells them.

## The chat screen

```tsx
import { useCallback } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Chat, IMessage, Send, SendProps, useStreamingMessages } from '@kesha-antonov/react-native-chat'
import { streamReply } from './streamReply'

const USER = { _id: 1 }
const ASSISTANT = { _id: 2, name: 'Assistant' }

export default function AssistantChat () {
  const { messages, append, startStream, isStreaming, stop } = useStreamingMessages<IMessage>()

  const onSend = useCallback(async (sent: IMessage[] = []) => {
    append(sent)
    const stream = startStream({ user: ASSISTANT })
    let reply = ''

    try {
      await streamReply(sent[0].text, stream.signal, text => {
        reply += text
        stream.push(text)
      })
      stream.done()
    } catch (e) {
      const reason = e instanceof Error ? e.message : 'Something went wrong'
      stream.done({ text: reply ? `${reply}\n\n*${reason}*` : reason })
    }
  }, [append, startStream])

  const renderSend = useCallback((props: SendProps<IMessage>) => {
    if (!isStreaming)
      return <Send {...props} />

    return (
      <Pressable onPress={stop} accessibilityRole='button' accessibilityLabel='Stop' style={styles.stop}>
        <View style={styles.square} />
      </Pressable>
    )
  }, [isStreaming, stop])

  return (
    <Chat
      messages={messages}
      onSend={onSend}
      user={USER}
      renderSend={renderSend}
      messageTextProps={{ markdown: true }}
    />
  )
}

const styles = StyleSheet.create({
  stop: {
    width: 44,
    height: 44,
    borderRadius: 22,
    margin: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1f6feb',
  },
  square: { width: 14, height: 14, borderRadius: 3, backgroundColor: '#fff' },
})
```

`startStream` adds an empty message with a blinking cursor. `push` adds text to it, and `done` removes the cursor. `stop` aborts the request and keeps the text that already arrived.

My first version showed errors in a line under the chat. The keyboard covered it, and a server error left an empty bubble above. Putting the reason into the reply itself solved both.

## What setState per token really costs

The usual advice is to collect tokens and update once per frame, because otherwise React renders once per token. I measured it with a production bundle, a list of 40 older messages and the built-in markdown. A 50 ms timer ran next to it, to see whether the rest of the app still gets a turn. "The hook" is `useStreamingMessages`.

| Reply | How | Renders | Timer fired |
| --- | --- | --- | --- |
| 600 tokens in 7 s | `setState` per token | 169 | 0 |
| 600 tokens in 7 s | the hook | 282 | 110 |
| 1200 tokens in 5 s | `setState` per token | 112 | 1 |
| 1200 tokens in 5 s | the hook | 142 | 71 |

So the usual explanation is wrong, at least with React 19: it merged most of the updates by itself. Across my runs the number of renders was similar with and without the hook.

The problem is what happens between the renders. With `setState` per token the next render was always waiting, and nothing else got a turn. A timer set to 50 ms did not fire once in 7 seconds, and `requestAnimationFrame` stopped too. Anything in your app that relies on them freezes until the reply ends.

The hook waits for the next frame before each update, and that leaves room for the rest of the app. It is not free either: in the 1200 token run some frames were still late. These numbers come from a simulator on a Mac, so a real phone will differ.

If you write this yourself, the idea is short: add tokens to a ref, and call `setState` from `requestAnimationFrame`, at most once per frame.

## What I did not test

- Android. All runs were on an iPhone simulator
- A real model. Real tokens arrive unevenly, with a pause before the first one
- Very long replies. Markdown is parsed again on every update, so the cost grows with the text
- Leaving the app in the middle of a reply. Expect the connection to drop, and save the reply on the server if it matters

## Questions

### Can I stream without Expo?

Yes, with `XMLHttpRequest`. Its `onprogress` event fired for every piece in my test, and `responseText` holds all the text so far. You can also add the `expo` package to a plain React Native app to get `expo/fetch`.

### Do I need WebSockets for an AI chat?

Not for this. The app sends one question and reads one reply, and a normal HTTP response covers that. WebSockets make sense when the server has to write first, for example in a chat between people.

### How do I show markdown while it is still arriving?

Turn on `messageTextProps={{ markdown: true }}`. Unfinished markdown, such as a `**` without its pair, is shown as plain text until the rest arrives.

### Can I call the model directly from the app?

Technically yes, but your API key would be inside the app, and anyone can take it out. Put a small server in between.

### Does this work with Gifted Chat?

`useStreamingMessages` is part of react-native-chat, the successor to Gifted Chat. The `streamReply` function works with any chat UI. If you want to switch, I wrote about [what changes in the migration](/articles/migrating-from-gifted-chat).
