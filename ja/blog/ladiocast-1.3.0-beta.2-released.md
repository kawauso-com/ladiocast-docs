---
title: Ladiocast 1.3.0-beta.2 リリース
date: 2026-12-11
---

# Ladiocast 1.3.0-beta.2 リリース

![Join the Ladiocast beta - TestFlight - Apple](/images/Join-the-Ladiocast-beta-TestFlight-Apple.png)

Ladiocast 1.3.0-beta.2 をリリースし、App Store TestFlight にて引き続きテストを行っています。
このテストに参加される方は
https://ladiocast-docs.kawauso.com/ja/testing
よりお進みください。

バージョン1.3.0-beta.1から1.3.0-beta.2への変更点は以下のとおりです。

* 使用しているlibmp3lameライブラリーをバージョン4.1に更新

Icecast、SHOUTcast、または RTMP ストリーマーで MP3 配信をされる方は、libmp3lame 4.1 でもこれまでどおり接続・配信・音量や音質(小さな音から大きな音や 0dB 付近のピークまで)・曲情報の更新・切断が動作するか確認してみてください。内部では浮動小数点の音声データをスケーリングせずそのまま libmp3lame へ渡すように変更しているため、ビットレートモード(固定・平均・可変)、チャンネル(モノラル・ステレオ)、サンプルレートやビットレートの違いも試していただけると助かります。
また、「ミキサー」ウインドウの出力ピークホールド表示の幅を収まりよく微調整しています。`-50.0dB` や `+0.0dB` などの表示がライトモード・ダークモードで欠けずに収まるかも確認してみてください。
[1.3.0-beta.1](/ja/blog/ladiocast-1.3.0-beta.1-released) や [1.3.0-beta.0](/ja/blog/ladiocast-1.3.0-beta.0-released) の変更点(出力ピークホールド表示、LibreSSL 4.4.1 での TLS / RTMPS 配信、RTMP の接続中の静止画差し替え、`update still image`、`update metadata song`、AppleScript でのミキサーレベルや入力ゲインの読み書き)も引き続き試していただけると助かります。

問題を報告いただく際は、macOS のバージョン、Mac の機種(Intel か Apple silicon)、アプリの表示言語、使用したオーディオデバイス、ストリーマーの種類とサーバーのソフトウェアまたは配信サービス、エンコード形式、サンプルレートとビットレート、映像品質と映像解像度(RTMP の静止画の場合)、実行したスクリプト(あれば)、アプリが表示したメッセージを添えてください。クラッシュ、不具合、ご要望の送り方はこちらをご覧ください: https://ladiocast-docs.kawauso.com/ja/feedback

よろしくお願いします。
