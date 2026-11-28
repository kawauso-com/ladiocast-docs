---
title: Ladiocast 1.2.1-beta.0 Released
date: 2026-11-28
---

# Ladiocast 1.2.1-beta.0 Released

![Ladiocast Help Book - TestFlight - Apple](/images/ladiocast-help-book.png)

I have released Ladiocast 1.2.1-beta.0, and its test has started on App Store TestFlight.
If you would like to take part in the test, please proceed from
https://ladiocast-docs.kawauso.com/testing

Changes from version 1.2.0 to 1.2.1-beta.0 are as follows:

* Added Ladiocast Help to the Help menu, which can be searched from the menu. The ReadMe is now part of it.
* Configuration files now include the settings of Shoutcast streamers, which they did not keep before.

Choose Help > Ladiocast Help, or type a word such as "TLS" or "Loopback" in the search field of the Help menu. The help opens in the help window of macOS (the Tips app on macOS 15 and later). Right after installing, the search may find nothing for several minutes while macOS indexes the help.
The help is in English and Japanese, and follows the language order in System Settings > General > Language & Region rather than the language chosen for Ladiocast alone. Please tell me about missing images, broken links, pages that are hard to read in Dark Mode, and anything the help gets wrong or leaves out.
If you use Shoutcast, please save a configuration file with File > Save As, change the settings, and open the file again with File > Open. The Shoutcast settings should come back as saved. A file saved by an earlier version has no Shoutcast settings, so opening it leaves the current ones as they are.

When reporting a problem, please include your macOS version, Mac model (Intel or Apple silicon), the language the app is shown in, the audio devices you used, the streamer type and server software with its version, the encoding format, sample rate and bit rate, the script you ran if any, and any message shown by the app. How to report crashes, bugs and requests: https://ladiocast-docs.kawauso.com/feedback

Thank you for your help.
