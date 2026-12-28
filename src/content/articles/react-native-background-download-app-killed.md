---
title: "React Native background downloads: what survives a killed app"
description: "What happens to a background download in React Native when the app is suspended, killed by the system, swiped away or force stopped, on iOS and Android."
published: 2026-12-28
tags: ["React Native", "background download", "iOS", "Android", "react-native-background-downloader"]
---

A download survives when the system does the work and not your app. On iOS that is a background `URLSession`: it goes on after the system kills the app, and it is cancelled when the user swipes the app away. On Android it is `DownloadManager` or a user-initiated data transfer job, and a user who stops the app by hand stops the download too.

I maintain [react-native-background-downloader](https://kesha-antonov.com/react-native-background-downloader), and many of the bugs in its changelog are about this moment. This article is about what the two systems promise and what an app has to do itself. Every promise is linked to the Apple or Android docs, read on 28.12.2026.

## The short answer

| What happened to the app | iOS, background session | Android 14 and later, data transfer job |
| --- | --- | --- |
| In the background or suspended | Goes on | Goes on |
| Killed by the system to free memory | Goes on, and the app is started again when it ends | The job dies with the app and can be started again by the system |
| Swiped away in the App Switcher | Cancelled | Not described in the docs |
| Stopped by hand in the Task Manager or in Settings | There is no such button | Stops, and waits until the user opens the app |

A plain `fetch` is in none of these columns. It lives inside your app and ends with it.

## iOS: the system downloads, your app only hears about it

A session made with a background configuration hands its transfers to a separate process. [Apple's docs](https://developer.apple.com/documentation/foundation/urlsessionconfiguration/background(withidentifier:)) say that they continue "even when the app itself is suspended or terminated".

The other half is on you. When the transfer ends, iOS starts the app in the background, and the app has to create the session again with the same identifier. Only then does it get the events:

```swift
import UIKit

final class Downloads: NSObject, URLSessionDownloadDelegate {
  static let shared = Downloads()
  static let identifier = "com.example.app.downloads"
  var systemCompletion: (() -> Void)?

  // Create it on every launch, not only when a download starts
  lazy var session = URLSession(
    configuration: .background(withIdentifier: Self.identifier),
    delegate: self,
    delegateQueue: nil
  )

  func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask, didFinishDownloadingTo location: URL) {
    // Move the file here: it is gone after this method returns
  }

  func urlSessionDidFinishEvents(forBackgroundURLSession session: URLSession) {
    DispatchQueue.main.async {
      self.systemCompletion?()
      self.systemCompletion = nil
    }
  }
}
```

In React Native there is one more step. The native side is ready long before JavaScript is, so an event sent right away has no listener. My library had exactly this bug until version 5.3.1: a download that ended while the app was not running was saved to disk, but the app got no `done` event and did not find it in the list either. Now a finished download is kept until JavaScript asks for it.

### The swipe that cancels everything

From the same page of Apple's docs: "If the user terminates the app from the multitasking screen, the system cancels all of the session's background transfers." The system also does not start such an app again by itself.

No library can go around that. What can be saved is the part that has arrived. A cancelled download may come with resume data, and then a new task goes on from the same byte. Apple [lists the conditions](https://developer.apple.com/documentation/foundation/urlsessiondownloadtask/cancel(byproducingresumedata:)): a GET request, a server that supports byte ranges and sends `ETag` or `Last-Modified`, and a file that has not changed.

So check your server first. Without these headers, every interrupted download starts from zero.

### The pace is not yours either

A download started while the app is in the background is always [at the discretion of the system](https://developer.apple.com/documentation/foundation/urlsessionconfiguration/isdiscretionary): iOS may wait for Wi-Fi and a charger. Start big files while the app is open.

A session also gives up at some point. [Apple's default](https://developer.apple.com/documentation/foundation/urlsessionconfiguration/timeoutintervalforresource) is 7 days for one file. My library sets 1 day.

## Android: three mechanisms, by version

Android has no single answer, so the library picks one for each download:

| Android | What runs the download | What to know |
| --- | --- | --- |
| 16 and later | User-initiated data transfer job | Needs a notification, runs in your app's process |
| 14 and 15 | The same job, or `DownloadManager` when the app is not visible | The job can be scheduled only while the app is visible, with few exceptions |
| 13 and earlier | `DownloadManager`, or a foreground service | A service of the app dies with the app |

[`DownloadManager`](https://developer.android.com/reference/android/app/DownloadManager) is part of the system and not of your app. It retries by itself "after failures or across connectivity changes and system reboots". The price is control: it has no public method to pause a download.

[User-initiated data transfer jobs](https://developer.android.com/develop/background-work/background-tasks/uidt) came with Android 14. They are not limited by the quotas that slow down other background work, but they run in your process. The docs name two endings that are easy to miss:

- When the process is killed for memory, `onStopJob()` is not called. Anything you meant to save there is lost
- When the user presses Stop in the Task Manager, the process ends at once, `onStopJob()` is not called, and the jobs are not scheduled again

A force stop in Settings goes further. [Since Android 15](https://developer.android.com/about/versions/15/behavior-changes-all) the app stays stopped until the user opens it or touches it in another way, for example through a widget.

### Save the position before you need it

You cannot save progress at the moment of death, because nobody tells you about it. It has to be on disk already. The library writes the position every few seconds, and when the app opens again, the download is in the list as paused and can be resumed.

Two things go wrong here:

- The saved position is older than the file. If the download goes on from there, a piece of the file is in it twice. The library had this bug on Android 14. Now the length of the partial file decides, not the saved number
- The server ignores the `Range` header and sends the whole file with status 200, not 206. If you append that to the partial file, you get a broken one. On 200, start the file again

## What your app has to do

1. On every start, before you show the list of files, ask which downloads exist. In my library that is `getExistingDownloadTasks()`, and the [guide to downloading files](https://kesha-antonov.com/react-native-background-downloader/download-files) has the code
2. Give each download an id of your own, such as the id of the episode. Do not rely on the numbers the system gives out. On iOS a new task can get the number of an old one after a restart, and until 5.3.1 a paused download could disappear because of that
3. Show "paused" as a normal state with a Resume button. After a force quit it is the honest one
4. Tell the system when you have dealt with a finished download. In my library that is `completeHandler(id)`
5. Check the size or a checksum before you open a file that took several tries

## How to test it

Swiping the app away is the wrong test for "the system killed my app", because iOS treats the two differently. Test both. On Android, `adb shell am force-stop <package>` stops the app without a trip to Settings.

Use a server that you can slow down, and a file big enough to be caught halfway.

## What I did not test

- I did not run a new experiment for this article. It rests on the docs of both systems, the code of the library and the bugs people reported
- A restart of an iPhone in the middle of a download. Apple's page does not describe it, so I make no promise
- Android phones whose makers add their own battery savers. They may stop more than the docs say

## Questions

### Does a background download continue when the app is closed in React Native?

If the system closed the app, yes on iOS, with a native background session. If the user swiped the app away on iOS, no. On Android it depends on the mechanism: `DownloadManager` goes on by itself, a data transfer job has to be started again.

### Is background fetch the same as a background download?

No. Background fetch wakes your app for a short task, such as [refreshing a small amount of content](https://developer.apple.com/documentation/backgroundtasks/bgapprefreshtask). It is not meant for a big file. A background download is done by the system while your app may not run at all.

### Can expo-file-system download in the background?

On iOS, yes, with a background session. Android ignores that option, and the JavaScript task is not restored after a restart, as the [Expo docs](https://docs.expo.dev/versions/latest/sdk/filesystem/) say. That is enough for a file that is quick to download again.

### Do I need a notification on Android?

For a data transfer job, yes: the system requires one. It also gives the user an honest way to stop the download.
