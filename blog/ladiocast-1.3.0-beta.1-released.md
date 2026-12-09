---
title: Ladiocast 1.3.0-beta.1 Released
date: 2026-12-09
---

# Ladiocast 1.3.0-beta.1 Released

![Join the Ladiocast beta - TestFlight - Apple](/images/Join-the-Ladiocast-beta-TestFlight-Apple.png)

I have released Ladiocast 1.3.0-beta.1, and the test continues on App Store TestFlight.
If you would like to take part in the test, please proceed from
https://ladiocast-docs.kawauso.com/testing

Changes from version 1.3.0-beta.0 to 1.3.0-beta.1 are as follows:

* Added peak hold displays next to the output meters in the Mixer window. Each display holds the highest peak level in dB, turns red when it reaches 0 dB or higher, and resets when clicked.
* Updated the LibreSSL library to version 4.4.1.

In the Mixer window, please check the peak hold displays next to the left and right meters of Main Output and Aux Output 1 to Aux Output 3: whether they hold the highest level after the output slider, turn red at 0 dB or higher, reset when clicked, and look right in Light Mode, Dark Mode, and your display language (and with VoiceOver if you use it). See Help > Ladiocast Help (Mix audio) in the beta app for the updated description.
If you stream to an Icecast server over TLS (SSL) or to an RTMP service over RTMPS, please check that connecting, streaming, updating Song Info and disconnecting work as before with LibreSSL 4.4.1.
The changes of [1.3.0-beta.0](/blog/ladiocast-1.3.0-beta.0-released) are still worth trying: replacing the RTMP still image while connected, `update still image`, `update metadata song`, and reading and setting mixer levels and input gains from AppleScript.

When reporting a problem, please include your macOS version, Mac model (Intel or Apple silicon), the language the app is shown in, the audio devices you used, the streamer type and server software or streaming service, the encoding format, sample rate and bit rate, the Video Quality and Video Resolution (for RTMP still images), the script you ran if any, and any message shown by the app. How to report crashes, bugs and requests: https://ladiocast-docs.kawauso.com/feedback

Thank you for your help.
