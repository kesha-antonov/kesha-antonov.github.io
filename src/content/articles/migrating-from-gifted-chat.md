---
title: "Migrating from Gifted Chat to react-native-chat: what changes and what can break"
searchTitle: "Migrating from Gifted Chat to react-native-chat"
description: "A real migration from react-native-gifted-chat 3.6.0 to @kesha-antonov/react-native-chat 7.8.0: the rename, four things that broke, and how to fix each."
published: 2026-12-27
tags: ["React Native", "react-native-gifted-chat", "react-native-chat", "migration"]
---

`react-native-gifted-chat` is in maintenance mode: it gets bug fixes, and new features go to its successor, `@kesha-antonov/react-native-chat`. I maintain both. Messages keep their format and most props keep their names, so the bulk of the work is a rename. The rest is a handful of changed defaults, and some of them fail without an error.

To see what really breaks, I migrated the example app of Gifted Chat: an Expo SDK 58 project with 8 chat screens, custom bubbles, a custom composer and a Slack-style layout. This is what I found.

## The short answer

- The rename touched 19 files and 40 lines, and it added no type errors
- The 5 screens I opened on an iPhone simulator all rendered after the rename
- Four things changed or broke: avatars disappeared, new buttons appeared in the composer, location messages were drawn twice, and a custom action sheet stopped opening
- Each one is fixed with a prop

## Should you migrate?

Stay on Gifted Chat if your chat works, you need nothing new, and your app is below React Native 0.82. It still gets bug fixes.

Migrate if you want [streaming AI messages](https://kesha-antonov.com/react-native-chat/streaming-ai-messages), reactions, voice notes, an emoji keyboard, a photo viewer or a chat list, or if you are upgrading React Native anyway.

If you want a hosted backend together with the UI, neither library is the right choice. Both draw the chat and leave storage and delivery to you.

## Before you start

You need React Native 0.82 or newer and React 19. The required peer packages are the ones Gifted Chat already uses, but check the versions:

| Package | Gifted Chat 3.6.0 | react-native-chat 7.8.0 |
| --- | --- | --- |
| `react-native` | any | 0.82+ |
| `react` | 18+ | 19+ |
| `react-native-gesture-handler` | 2.0+ | 2.30+ |
| `react-native-keyboard-controller` | 1.0+ | 1.21.7+ |
| `react-native-reanimated` | 3 or 4 | 3 or 4 |
| `react-native-safe-area-context` | 5.0+ | 5.0+ |

Commit your work first. You will want to read the diff of the rename.

## Step 1: swap the package

```bash
npm uninstall react-native-gifted-chat
npm install @kesha-antonov/react-native-chat
```

If your native peer packages were already recent enough, there is no new native code, so you do not need to rebuild the app.

## Step 2: rename the imports

`GiftedChat` becomes `Chat`, `GiftedAvatar` becomes `ChatAvatar`, and the types follow the same pattern. `IMessage`, `User`, `Reply` and `QuickReplies` keep their names.

```tsx
// Before
import { GiftedChat, IMessage } from 'react-native-gifted-chat'

setMessages(prev => GiftedChat.append(prev, newMessages))
<GiftedChat messages={messages} onSend={onSend} user={{ _id: 1 }} />

// After
import { Chat, IMessage } from '@kesha-antonov/react-native-chat'

setMessages(prev => Chat.append(prev, newMessages))
<Chat messages={messages} onSend={onSend} user={{ _id: 1 }} />
```

This command does it for the whole project. Run it from the project root:

```bash
grep -rl --null --exclude-dir=node_modules \
  --include='*.ts' --include='*.tsx' --include='*.js' --include='*.jsx' \
  react-native-gifted-chat . \
| xargs -0 perl -pi -e '
  s/\bIGiftedChatContext\b/IChatContext/g;
  s/\bGiftedChatContext\b/ChatContext/g;
  s/\bGiftedChatProps\b/ChatProps/g;
  s/\bGiftedAvatarProps\b/ChatAvatarProps/g;
  s/\bGiftedAvatar\b/ChatAvatar/g;
  s/(?<!#)\bGiftedChat\b/Chat/g;
  s#(["\x27])react-native-gifted-chat\1#$1\@kesha-antonov/react-native-chat$1#g;
'
```

Two details I learned the hard way:

- **On macOS, use `--null` and not `-Z`.** The `grep` that ships with macOS reads `-Z` as "decompress", so the file list comes out in the wrong format and nothing is renamed
- **Replace the package name only inside quotes.** A plain find-and-replace also rewrites links such as `github.com/FaridSafi/react-native-gifted-chat` into addresses that do not exist

The command can still change the word GiftedChat in your own texts and comments, so read the diff before you commit. Then run your type checker. In my case it reported exactly the same errors before and after.

## Step 3: fix what changed

![The same chat in Gifted Chat, right after the rename, and with the settings below](/articles/gifted-chat-migration.webp)

*The same screen in Gifted Chat, right after the rename, and with the settings from this section.*

### Avatars disappeared

In a one-to-one chat, avatars and sender names are now hidden. They show up on their own once the chat has more than one other sender. To always show avatars:

```tsx
<Chat isAvatarVisible />
```

### New buttons and gestures appeared

The composer now has an emoji button and a paperclip. A long press opens a menu, and a swipe starts a reply. If the matching packages are installed, you also get voice notes and round video notes. Turn off what your app is not ready for:

```tsx
<Chat
  emojiKeyboard={false}
  attachments={false}
  audioRecording={false}
  videoRecording={false}
  defaultMessageActions={false}
  reply={{ swipe: { isEnabled: false } }}
/>
```

Check the paperclip first. Depending on which picker packages you have installed, it offers photos, files and locations. All of them go through your `onSend`, so your backend has to be ready for them.

### Location messages were drawn twice

The example app draws its own map in `renderCustomView`. The new library also draws a card for every message that has a `location`, so the bubble showed both:

![A location message drawn twice after the rename, and the same message after the fix](/articles/gifted-chat-location-twice.webp)

Either delete your own map, or keep it and turn off the built-in card:

```tsx
<Chat renderCustomView={renderMap} renderMessageLocation={() => null} />
```

### A custom action sheet stopped opening

This one is easy to miss. The new library no longer includes `@expo/react-native-action-sheet`. If your bubble calls `context.actionSheet()`, the call still passes the type check, and then does nothing. In the Slack-style screen, a long press on a message simply had no effect.

Either use the built-in long-press menu, or install the package yourself and pass it in:

```tsx
import { ActionSheetProvider, useActionSheet } from '@expo/react-native-action-sheet'

function ChatScreen() {
  const actionSheet = useActionSheet()

  return (
    <Chat
      actionSheet={() => ({
        showActionSheetWithOptions: (options, callback) =>
          actionSheet.showActionSheetWithOptions(options, index =>
            callback(index ?? options.cancelButtonIndex ?? -1)),
      })}
      messages={messages}
      onSend={onSend}
      user={user}
    />
  )
}
```

Wrap the screen or the whole app in `ActionSheetProvider`. With this in place, the long press worked again.

## Changes the example app did not touch

These come from the [migration guide](https://kesha-antonov.com/react-native-chat/migration). I list them because they matter in larger apps:

- **The list is Legend List, not `FlatList`.** `listProps` takes Legend List props, and `messagesContainerRef` is a `LegendListRef`
- **Indexes count from the oldest message.** If you scroll by index, switch to `scrollToKey({ key: String(messageId) })`
- **`onEndReached` fires at the newest message.** Code that loads history there has to move
- **A custom `renderMessage` should not draw its own `<Day>`.** The list already adds the date separators

## Keeping your colors

The default look is new: other bubble colors, the time on the same line as the text, a rounded composer. My settings above do not change that. To bring your brand back, pass a `theme` and a `darkTheme`, or start from one of the built-in looks with `appearance`. The [theming docs](https://kesha-antonov.com/react-native-chat/theming) list every value.

## What to test before release

Test on a real iPhone and a real Android phone:

- The keyboard opens and closes without covering the composer
- A sent message appears, and its status changes when your server confirms it
- Older messages load, and the list stays in place
- Long press, swipe and every custom button do what you expect
- Photos, locations and any custom message types show up once
- Dark theme and right-to-left languages, if you support them

I checked the example app on an iPhone simulator only: opening the screens, sending a message, long press and the fixes above. Android and your own customizations still need a look.

## Questions

### Is react-native-gifted-chat deprecated?

No. It is in maintenance mode: bugs still get fixed, and new features go to react-native-chat.

### Is react-native-chat free?

Yes, it is open source under the MIT license.

### Does it work with Expo and on the web?

Yes, with both. The example app I migrated is an Expo project, and the library also supports `react-native-web`.

### Can I migrate one screen at a time?

The two packages have different names, so both can be installed while you move screens over. I have not tested an app running both, so I would keep that period short.

### Do I have to change my messages or my backend?

No for existing messages: `IMessage` keeps its fields. You need backend work only for new features you turn on, such as attachments or reactions.
