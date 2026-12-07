---
title: Ladiocast 1.3.0-beta.0 Released
date: 2026-12-08
---

# Ladiocast 1.3.0-beta.0 Released

![Join the Ladiocast beta - TestFlight - Apple](/images/Join-the-Ladiocast-beta-TestFlight-Apple.png)

I have released Ladiocast 1.3.0-beta.0, and its test has started on App Store TestFlight.
If you would like to take part in the test, please proceed from
https://ladiocast-docs.kawauso.com/testing

Changes from version 1.2.1 to 1.3.0-beta.0 are as follows:

* RTMP Streamer can now replace the still image while connected with one. Clearing the image ("None"), Video Quality and Video Resolution remain unavailable until disconnected, and a still image cannot be set while connected without one.
* Added the "update still image" command to AppleScript to set or clear (with missing value) the still image of specified RTMP streamers, or replace it while connected with one. It returns after the image is read, and returns any error to the script instead of showing an alert.
* Added the "update metadata song" command to AppleScript to set the song information of specified Icecast and SHOUTcast streamers. The previous "metadata song" property still works for all the streamers for compatibility.
* Added "mixer", "audio input" and "audio output" to AppleScript to read and set the slider levels of the four inputs and four outputs, and the gains of the four inputs. Fixed the "version" property of the application in AppleScript as well.
* Removed the unused "Page Setup…" and "Print…" items from the File menu.

If you stream to RTMP with a still image, please try replacing the image while connected, both from the Still tab (Source Image > Choose Image… or dragging from Finder) and with the `update still image` command, and check whether the picture switches cleanly without disconnecting or interrupting the audio.
For AppleScript, open Ladiocast in Script Editor (File > Open Dictionary…) or see Help > Ladiocast Help (AppleScript) in the beta app for the new commands and properties. Please try `update still image`, `update metadata song`, and reading and setting mixer levels and input gains, as well as running the scripts and event handlers you already use to see if anything behaves differently.

When reporting a problem, please include your macOS version, Mac model (Intel or Apple silicon), the language the app is shown in, the audio devices you used, the streamer type and server software or streaming service, the encoding format, sample rate and bit rate, the Video Quality and Video Resolution (for RTMP still images), the script you ran if any, and any message shown by the app. How to report crashes, bugs and requests: https://ladiocast-docs.kawauso.com/feedback

Thank you for your help.
