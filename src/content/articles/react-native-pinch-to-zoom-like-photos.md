---
title: "React Native pinch to zoom that feels like Apple Photos"
description: "Why a home-made pinch to zoom in React Native feels wrong, and the five details that fix it: focal point, edges, rubber band, momentum and swiping in a list."
published: 2026-12-28
tags: ["React Native", "pinch to zoom", "Reanimated", "Gesture Handler", "react-native-zoom-reanimated"]
---

A pinch to zoom feels like Apple Photos when five things are right: the picture grows from the place between your fingers, it cannot get lost off the screen, it resists at the limits and does not stop dead, a flick glides, and in a gallery the same finger can go on to the next photo. Scaling the image is the easy part.

I maintain [react-native-zoom-reanimated](https://kesha-antonov.com/react-native-zoom-reanimated), and this is how each of the five works in its code, with the numbers. You can use them in your own gesture too. If you only need working code to paste, the docs have [three ways to zoom an image](https://kesha-antonov.com/react-native-zoom-reanimated/image-zoom).

## The short answer

| It feels wrong because | The fix |
| --- | --- |
| The picture grows from its centre | Move it while you scale it, so the point between the fingers stays |
| It can be dragged off the screen | Limit the offset to half of what sticks out |
| It stops dead at the limit | Rubber band while the finger is down, a spring when it is up |
| It freezes when the finger leaves | `withDecay` with the speed of the finger |
| The gallery stops scrolling, or the zoom does | Decide who gets the finger at the first touch |

## Grow from the fingers

Scaling a view in React Native happens around its centre. If you pinch a face in the corner and only change `scale`, the face runs away from your fingers.

The offset has to change together with the scale. Measure the point between the fingers from the centre of the container, and this line keeps it in place:

```ts
export function keepPoint (focal: number, startOffset: number, startScale: number, scale: number) {
  'worklet'
  const ratio = scale / startScale
  return focal * (1 - ratio) + startOffset * ratio
}
```

Call it once for x and once for y. The order in `transform` matters too: translate first, then scale. The other way round, the offset is multiplied by the scale, and the formula no longer fits.

Then there is the question of fingers that move while they pinch. If you follow the middle point fully, a small shake of the hand becomes a shake of the picture. If you ignore it, the picture feels glued. The library takes 30% of the movement.

## Know where the edges are

The picture may move by half of the part that does not fit, in each direction:

```ts
export function maxOffset (content: number, container: number, scale: number) {
  'worklet'
  return Math.max(0, (content * scale - container) / 2)
}
```

A picture 390 points wide in a container of the same width, zoomed to 2x, may move by 195 points left and right. At 1x the limit is 0, so there is nothing to drag.

The trap is `content`. A photo with `resizeMode="contain"` is smaller than its view, and with the size of the view in the formula the user can drag empty bars into sight. Use the size of the picture itself. The library measures it with `onLayout` and does not calculate it, because the layout rounds sizes in its own way, and the difference can show as a thin gap at the edge.

## Resist, then come back

At the limit the picture should still move, only less and less:

```ts
export function rubberBand (value: number, limit: number, size: number) {
  'worklet'
  const over = Math.abs(value) - limit
  if (over <= 0)
    return value
  const moved = (1 - 1 / ((over * 0.55) / size + 1)) * size
  return Math.sign(value) * (limit + moved)
}
```

On a screen 390 points wide it gives this:

| Finger past the edge | Picture past the edge |
| --- | --- |
| 50 | 26 |
| 100 | 48 |
| 200 | 86 |
| 400 | 141 |

The start is about half of the finger's speed, and the picture never gets further than the width of the screen, however far you pull.

The scale has its own resistance. With a maximum of 4x the user can stretch the picture a little more, and it returns to 4x. In the other direction it can shrink below 1x and grow back. That small give is what tells people "this is the end" without a word.

When the fingers leave, a spring brings everything back. The library uses `damping: 20, stiffness: 250, mass: 0.5`. An earlier spring bounced too much, and [people noticed](https://github.com/kesha-antonov/react-native-zoom-reanimated/issues/51).

## Let it glide

A flick should go on after the finger and slow down. Reanimated has [`withDecay`](https://docs.swmansion.com/react-native-reanimated/docs/animations/withDecay/) for that:

```ts
import { withDecay } from 'react-native-reanimated'

export function glide (velocity: number, limit: number) {
  'worklet'
  return withDecay({
    velocity,
    clamp: [-limit, limit],
    rubberBandEffect: true,
    rubberBandFactor: 0.6,
  })
}
```

`clamp` alone stops the picture at the edge as if it hit a wall. `rubberBandEffect` lets it go over a little and come back. If the finger is released when the picture is already past the edge, skip the glide and start the spring.

## Share the finger with the list

This is the part that breaks most home-made galleries. There is a horizontal list, and inside it a picture that also wants to be dragged. Both hear the same finger.

The rule in the library:

- Two fingers always belong to the picture. The pinch becomes active as soon as the second finger is down. If it waits for movement, a horizontal `FlatList` on Android takes the gesture first
- One finger on a picture that is not zoomed belongs to the list. The pan gesture fails at once, so the list scrolls as usual
- One finger on a zoomed picture belongs to the picture

For the second and third rule the pan needs `manualActivation(true)`: it looks at the current scale in `onTouchesMove` and calls `activate()` or `fail()` on the state manager.

In Photos there is a fourth case. You drag a zoomed picture to its edge, keep going, and the next photo comes in without lifting the finger. For that the picture stops at the edge, and everything beyond it scrolls the list by the same distance. On release the list goes to the next photo if you pulled more than 30% of its width or flicked in that direction, and otherwise it returns. The photo you left goes back to 1x 300 ms later, after the list has moved on.

You can see all of this in the [gallery guide](https://kesha-antonov.com/react-native-zoom-reanimated/image-gallery).

## Keep it off the JavaScript thread

All the functions above have `'worklet'` in them. They run on the UI thread, so a busy app does not delay the picture under the finger. One `setState` in the update handler undoes that: React then renders on every move.

If you want to show the zoom as a number, keep it in a shared value, and send it to React only when the rounded number changes.

## What I did not test

- I did not measure Apple Photos. The numbers here are the ones in the library's code, not Apple's
- Pictures of tens of megapixels. Zoom does not add detail: if the image was scaled down when it was loaded, it is blurry at 4x whatever the gesture does

## Questions

### Is there a built-in pinch to zoom in React Native?

On iOS, yes: `ScrollView` has `maximumZoomScale` and `minimumZoomScale`. Both are iOS only, so on Android you need a gesture of your own or a library.

### Which maximum scale should I use?

The library uses 4x for a pinch and 2x for a double tap. For documents and maps take more, if the picture has enough pixels.

### Do these formulas work with Gesture Handler 3?

Yes. They only take numbers. The library feeds the same functions from the older `Gesture.Pinch()` and from the hooks of version 3.

### Can I zoom a view that is not an image?

Yes, a transform works on any view. Text and vector drawings may look soft at a high scale, because the view is stretched and not drawn again.
