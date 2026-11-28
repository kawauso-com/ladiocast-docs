# How to use

## Broadcasting

Ladiocast makes it possible to broadcast by using just one mic, also advanced audio routing with its mixer.

### Getting started

1. In the Mixer window, choose an input device, such as your microphone, for “Input 1”. See [The audio mixer](#the-audio-mixer).
2. Choose “Streamer” > “Streamer 1” > the kind of server, such as “Icecast”.
3. Enter the server settings in the streamer window, and click “Connect”.

### Streamers

A streamer sends the audio of the Main bus to one destination. Ladiocast has two streamers by default, and each can send to a different server at the same time. To have more, change “Number of Streamers” in the [preferences](#preferences).

Choose “Streamer” > “Streamer 1” (or another number), then the kind: “None” (not used), “Icecast” (an Icecast 2 server), “RTMP” (an RTMP server, such as a live streaming service), “SHOUTcast” (a SHOUTcast v1 server) or “Loopback” (other applications on this Mac; see [Loopback Streamer](#loopback-streamer)). The streamer window opens. To show it again later, choose its name in the “Window” menu.

Click “Connect” to connect to the server. A spinner turns while the streamer connects, and the letters of the button turn red once it is connected. Click the button again to disconnect. Changes to the settings are used the next time the streamer connects.

While connected, the bottom of the window shows “Elapsed Time”, “Total Sent(kbytes)” and, for Icecast and SHOUTcast, the song information sent to the server as “Metadata”. The values stay after the streamer disconnects, until it connects again.

If a connection ends with an error, for example because the network went down, the streamer connects again once, 5 seconds later. It shows an alert only when that also fails. Clicking “Connect” meanwhile gives the wait up. Each streamer shows only its latest alert, over its window, and closes it when it starts connecting again. To try more than once, or to do something else, set an event handler for “Disconnected with error”; see [AppleScript](/guide/applescript#event-handler-applescript).

### Icecast and SHOUTcast streamers

Your broadcasting service or the administrator of the server tells you what to enter: “Host”, “Port”, “User” (Icecast only, usually “source”), “Password” (the source password) and “Mountpoint” (Icecast only, such as “live”). “Stream Name”, “Genre”, “Description” and “Web URL” are shown to the listeners; SHOUTcast has no “Description”.

The formats are Ogg Vorbis, MP3, AAC, HE-AAC, Ogg Opus and Ogg PCM for Icecast, and MP3, AAC and HE-AAC for SHOUTcast. Use one the server and the listeners’ players support. For Ogg Opus and Ogg PCM, see the notices in [What is Ladiocast?](/guide/#notice-when-using-the-ogg-opus-encoding)

To connect to an Icecast server over TLS, set “Port” to the TLS port of the server. Ladiocast finds out by itself whether the port uses TLS, so there is no setting for it. Enter the host name of the server certificate as “Host”, not an IP address. For a certificate not issued by a public certificate authority, such as a self-signed one, see [In error cases](/guide/troubleshooting#cannot-connect-over-tls-ssl). The SHOUTcast streamer connects without TLS.

To send the song information, open the “Metadata” tab, enter the text in “Song Info”, and click “Update” or press Return. The text is sent right away while the streamer is connected, and also when it connects next time. To set it for all the streamers at once, use the `metadata song` property of [AppleScript](/guide/applescript).

::: tip
Whether the song information reaches the listeners depends on the server. On an Icecast server, Japanese and other non-Latin text of an MP3 stream may be garbled unless the mountpoint is set up for UTF-8 (`<charset>UTF-8</charset>` in the mount settings of the server).
:::

### RTMP streamer

Enter the server URL your service gives you, starting with `rtmp://` or `rtmps://`, as “URL”, and the stream name or stream key as “Stream”. If your service gives you a profile of Flash Media Live Encoder (an `.xml` file), click “Read Profile” and choose it to fill them in. Most services expect AAC as the format. A URL starting with `rtmps://` connects over TLS; `rtmpe://` is not supported.

The “Metadata” tab lists names and values sent to the server when the streamer connects. Most services do not need any.

## Loopback Streamer

Select “Loopback” in the streamer menu to make a streamer which sends the audio to no server, but to the other applications on this Mac. While Ladiocast is running and the streamer is selected, an audio input device named “Ladiocast Loopback” is available. Only one streamer can be Loopback at a time: while a streamer is Loopback, “Loopback” is dimmed in the menu of the other streamers. Choose it as the audio input of a recording or streaming application, and that application receives the same audio as the other streamers do (the output of the Main bus).

The device appears when the streamer is selected, and disappears when another type of streamer is selected or Ladiocast quits. The audio is passed all the while the streamer is selected, so there is no “Connect” button. The `connect` and `disconnect` commands of the AppleScript interface have no effect on it. If an error is shown, selecting “Loopback” again in the same menu makes the device again.

### Notice

macOS 14.2 or later is required. On earlier versions, “Loopback” is not in the streamer menu, and a streamer saved as Loopback (including one read from a configuration file) becomes “None”.

The device cannot be the default input of the system, so it is not listed in “System Settings” > “Sound” > “Input”. Choose it in the audio input setting of the receiving application instead. Audio MIDI Setup lists it.

Loopback Streamer uses the system audio recording of macOS. The application which receives the audio must be allowed to use it, while Ladiocast itself needs no permission and does not ask for it. You can check the permissions in “System Settings” > “Privacy & Security” > “Screen & System Audio Recording”.

**If the receiving application is not allowed, the device is silent to it without any error message, and Ladiocast cannot detect it.** Check the level meter of the receiving application while recording. An application which does not ask for the permission (for example, OBS Studio 32.2.2) is not listed there, so add it to “System Audio Recording Only” in the same pane with the + button.

If Ladiocast quits abnormally, the device remains, even after the Mac restarts, until Ladiocast is launched next time. If you no longer use Ladiocast, select the device in Audio MIDI Setup and delete it with the − button.

## Still image (RTMP Streamer)

RTMP Streamer can send a still image as H.264 video along with the audio, for streaming services that need a video track. Open the “Still” tab of the RTMP streamer window, and choose an image with “Source Image” > “Choose Image…”, or drag an image file from Finder onto the image. The image is fitted into a 16:9 frame, on black. Choose “Video Quality” (Low, Medium or High) and “Video Resolution” (720p or 1080p); “Video Bit Rate” shows what the video adds to the audio. “Source Image” > “None” goes back to audio only.

While the image is being read, a spinner runs in place of “Video Bit Rate” and the “Connect” button is dimmed; the `connect` command of AppleScript returns an error then. The image, the quality and the resolution cannot be changed while connected; the controls are dimmed until you disconnect.

Ladiocast keeps a converted copy of the image with the settings of the streamer, so the original file can be moved or deleted afterwards. A configuration file saved with “File” > “Save As…” includes the image; keep this in mind when you share such a file.

A service may stop an audio-only stream after a short while. If yours does, send a still image.

If you use it with a service other than YouTube, please tell me how it works; see [Feedback](/feedback#still-image-on-streaming-services).

## The audio mixer

### The diagram

You can set up four audio input devices and four(Main, Aux 1, Aux 2, Aux 3) outputs in the Ladiocast mixer. Audio signals coming from the input devices can be sent to Main and/or Aux buses by button switching. All signal lines have volume sliders on input side and output side.

The total mixer's diagram is as follows:

![Mixer diagram](/images/audioDiagram.png)

### Volume slider scales

In input volume slider scales, the left end indicates minus infinite dB, the right end the stepper selected dB. In output volume slider scales, the left end indicates minus infinite dB, the right end 0dB.

## Preferences

Press Command-Comma, or choose “Ladiocast” > “Settings…”, to open the Preferences window.

If you increase the “Sample Frame Length” value, latency in the audio processing of Ladiocast will get longer, the CPU load average will get lower. If you decrease, the latency will get shorter, the load average will get higher, and the audio is more likely to drop out for a moment (heard as a click) while the Mac is busy. The default is 256. At 48000 Hz, the latency inside Ladiocast is about 27 ms with 256 and about 13 ms with 128. Choose 128 or less only if you need the shorter latency, and check for clicks on your Mac before going on air.

The “System Sample Rate” is used as internal sample rate. There is possibility to get finer audio processing, which also depends on rates of inputs devices.

The default of the system sample rate was changed from 44100 to 48000. It is applied only when the preferences have not been saved yet, so existing users keep their current value. The Ogg Vorbis and Ogg PCM formats use the system sample rate as their encoding sample rate, so set it to 44100 in the preferences panel if you need to stream with 44100.

The “Number of Streamers” is the maximum streamers available simultaneously. The default is 2. The more number specified, the higher CPU load will get.

To enable new settings, you need to restart the application.
