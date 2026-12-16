---
title: Ladiocast 1.3.0 Released
date: 2026-12-17
---

# Ladiocast 1.3.0 Released

![Ladiocast Mixer with peak hold displays](/images/ladiocast-mixer-peak-hold.png)

Ladiocast 1.3.0 is now available in the [Mac App Store](https://apps.apple.com/app/ladiocast/id411213048). Thank you to everyone who took part in the TestFlight test of 1.3.0-beta.0, 1.3.0-beta.1 and 1.3.0-beta.2.

The 1.3.0 beta test is over. The app itself is the same as 1.3.0-beta.2, apart from the 1.3.0 row of its ChangeLog.

Changes from version 1.2.1 to 1.3.0 are as follows:

* Added peak hold displays next to the output meters in the Mixer window. Each display holds the highest peak level in dB, turns red when it reaches 0 dB or higher, and resets when clicked.
* RTMP Streamer can now replace the still image while connected with one. Clearing the image ("None"), Video Quality and Video Resolution remain unavailable until disconnected, and a still image cannot be set while connected without one.
* Added the "update still image" command to AppleScript to set or clear (with missing value) the still image of specified RTMP streamers, or replace it while connected with one. It returns after the image is read, and returns any error to the script instead of showing an alert.
* Added the "update metadata song" command to AppleScript to set the song information of specified Icecast and SHOUTcast streamers. The previous "metadata song" property still works for all the streamers for compatibility.
* Added "mixer", "audio input" and "audio output" to AppleScript to read and set the slider levels of the four inputs and four outputs, and the gains of the four inputs. Fixed the "version" property of the application in AppleScript as well.
* Removed the unused "Page Setup…" and "Print…" items from the File menu.
* Updated the LibreSSL library to version 4.4.1.
* Updated the libmp3lame library to version 4.1.

In the Mixer window, the peak hold displays sit next to the left and right meters of Main Output and Aux Output 1 to Aux Output 3, holding the highest level after each output slider; click a display to reset it. See [Mix audio](/guide/mixer) for details.
For RTMP Streamer, while connected with a still image, you can switch to another image by choosing Source Image > Choose Image…, dragging an image file from Finder, or running `update still image` from AppleScript. See [RTMP streamer](/guide/rtmp#send-a-still-image-as-video) for details.
Scripts written for earlier versions keep working, including the `metadata song` property. See [AppleScript](/guide/applescript) for the new commands and mixer properties, or open Ladiocast in Script Editor with File > Open Dictionary….
The [Guide](/guide/) on this site has been updated from the help of 1.3.0.

See the [ChangeLog](/changelog) for the complete list.

How to report crashes, bugs and requests: https://ladiocast-docs.kawauso.com/feedback
