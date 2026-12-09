---
title: Ladiocast 1.3.0-beta.1 リリース
date: 2026-12-09
---

# Ladiocast 1.3.0-beta.1 リリース

![Join the Ladiocast beta - TestFlight - Apple](/images/Join-the-Ladiocast-beta-TestFlight-Apple.png)

Ladiocast 1.3.0-beta.1 をリリースし、App Store TestFlight にて引き続きテストを行っています。
このテストに参加される方は
https://ladiocast-docs.kawauso.com/ja/testing
よりお進みください。

バージョン1.3.0-beta.0から1.3.0-beta.1への変更点は以下のとおりです。

* ミキサーウインドウの出力メーターの右隣にピークホールド表示を追加。それぞれの最大ピーク値をdBで保持し、0dB以上に達すると赤くなり、クリックするとリセットされる
* 使用しているLibreSSLライブラリーをバージョン4.4.1に更新

「ミキサー」ウインドウの「出力 メイン」と「出力 Aux 1」〜「出力 Aux 3」で、左右メーターの右隣に追加されたピークホールド表示を確認してみてください。出力スライダーの後の最大ピーク値が保持され、0dB 以上で赤くなり、クリックでリセットされること、ライトモード・ダークモードやお使いの表示言語(VoiceOver を含む)で問題なく表示・読み上げされるかを見ていただけると助かります。更新された説明はベータ版アプリの「ヘルプ」>「Ladiocastヘルプ」(「音声をミックスする」)で確認できます。
TLS(SSL)で Icecast サーバーへ配信される方や、RTMPS で RTMP サービスへ配信される方は、LibreSSL 4.4.1 でもこれまでどおり接続・配信・曲情報の更新・切断ができるか確認してみてください。
[1.3.0-beta.0](/ja/blog/ladiocast-1.3.0-beta.0-released) の変更点(RTMP の接続中の静止画差し替え、`update still image`、`update metadata song`、AppleScript でのミキサーレベルや入力ゲインの読み書き)も引き続き試していただけると助かります。

問題を報告いただく際は、macOS のバージョン、Mac の機種(Intel か Apple silicon)、アプリの表示言語、使用したオーディオデバイス、ストリーマーの種類とサーバーのソフトウェアまたは配信サービス、エンコード形式、サンプルレートとビットレート、映像品質と映像解像度(RTMP の静止画の場合)、実行したスクリプト(あれば)、アプリが表示したメッセージを添えてください。クラッシュ、不具合、ご要望の送り方はこちらをご覧ください: https://ladiocast-docs.kawauso.com/ja/feedback

よろしくお願いします。
