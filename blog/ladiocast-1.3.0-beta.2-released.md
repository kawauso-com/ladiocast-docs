---
title: Ladiocast 1.3.0-beta.2 Released
date: 2026-12-11
---

# Ladiocast 1.3.0-beta.2 Released

![Join the Ladiocast beta - TestFlight - Apple](/images/Join-the-Ladiocast-beta-TestFlight-Apple.png)

I have released Ladiocast 1.3.0-beta.2, and the test continues on App Store TestFlight.
If you would like to take part in the test, please proceed from
https://ladiocast-docs.kawauso.com/testing

Changes from version 1.3.0-beta.1 to 1.3.0-beta.2 are as follows:

* Updated the libmp3lame library to version 4.1.

If you stream in MP3 using Icecast, SHOUTcast or RTMP Streamer, please check that connecting, streaming, sound quality and level (including loud or clipped peaks as well as quiet audio), updating Song Info and disconnecting work as before with libmp3lame 4.1. Internally, the MP3 encoder now passes normalized floating-point audio directly to libmp3lame instead of scaling, so trying different Bit Rate Modes (Constant, Average, Variable), Mono and Stereo, and different sample rates and bit rates would be helpful.
The width of the output peak hold displays in the Mixer window has also been slightly narrowed to fit; please check that values such as `-50.0dB` and `+0.0dB` fit cleanly in Light Mode and Dark Mode.
The changes of [1.3.0-beta.1](/blog/ladiocast-1.3.0-beta.1-released) and [1.3.0-beta.0](/blog/ladiocast-1.3.0-beta.0-released) are still worth trying: the output peak hold displays, LibreSSL 4.4.1 (TLS / RTMPS), replacing the RTMP still image while connected, `update still image`, `update metadata song`, and reading and setting mixer levels and input gains from AppleScript.

When reporting a problem, please include your macOS version, Mac model (Intel or Apple silicon), the language the app is shown in, the audio devices you used, the streamer type and server software or streaming service, the encoding format, sample rate and bit rate, the Video Quality and Video Resolution (for RTMP still images), the script you ran if any, and any message shown by the app. How to report crashes, bugs and requests: https://ladiocast-docs.kawauso.com/feedback

Thank you for your help.
