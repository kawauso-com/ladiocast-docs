---
title: Ladiocast 1.3.0 リリース
date: 2026-12-17
---

# Ladiocast 1.3.0 リリース

![ピークホールド表示付きのLadiocastミキサー](/images/ladiocast-mixer-peak-hold.png)

Ladiocast 1.3.0 を [Mac App Store](https://apps.apple.com/app/ladiocast/id411213048) でリリースしました。1.3.0-beta.0、1.3.0-beta.1、1.3.0-beta.2 の TestFlight でのテストにご参加いただいた皆さま、ありがとうございました。

1.3.0 ベータ版のテストは終了しました。アプリ本体は ChangeLog の 1.3.0 の行を除いて 1.3.0-beta.2 と同じです。

バージョン1.2.1から1.3.0への変更点は以下のとおりです。

* ミキサーウインドウの出力メーターの右隣にピークホールド表示を追加。それぞれの最大ピーク値をdBで保持し、0dB以上に達すると赤くなり、クリックするとリセットされる
* RTMPストリーマーで、静止画付きで接続している間に別の静止画へ差し替えられるように変更。画像の消去(「なし」)、映像品質、映像解像度は切断するまで操作できず、静止画なしで接続中は画像を設定できない
* AppleScriptに、指定したRTMPストリーマーの静止画を設定・消去(missing value)・接続中に差し替えるコマンド「update still image」を追加。画像の読み込みが終わってから戻り、エラーはアラートを表示せずにスクリプトに返す
* AppleScriptに、指定したIcecastとSHOUTcastのストリーマーの曲情報を設定するコマンド「update metadata song」を追加。以前からの属性「metadata song」も互換性のためすべてのストリーマーを対象として引き続き利用可能
* AppleScriptに「mixer」「audio input」「audio output」を追加し、4つの入力と4つの出力のスライダーのレベルと、4つの入力のゲインを読み書きできるように変更。AppleScriptでアプリの「version」属性も読めるように修正
* ファイルメニューから使われていなかった「ページ設定…」と「プリント…」を削除
* 使用しているLibreSSLライブラリーをバージョン4.4.1に更新
* 使用しているlibmp3lameライブラリーをバージョン4.1に更新

「ミキサー」ウインドウでは、「出力 メイン」と「出力 Aux 1」〜「出力 Aux 3」の左右メーターの右隣にピークホールド表示があり、各出力スライダーの後の最大ピーク値を保持します。クリックするとリセットされます。詳しくは[音声をミックスする](/ja/guide/mixer)をご覧ください。
RTMP ストリーマーでは、静止画付きで接続している間に「元画像」>「画像を選択…」、Finder からのドラッグ、または AppleScript の `update still image` コマンドで別の静止画へ差し替えられます。詳しくは[RTMPストリーマー](/ja/guide/rtmp#send-a-still-image-as-video)をご覧ください。
これまでのスクリプトは、`metadata song` 属性も含めてそのまま使えます。新しいコマンドやミキサーの属性については[AppleScript](/ja/guide/applescript)をご覧いただくか、スクリプトエディタの「ファイル」>「用語説明を開く…」で Ladiocast を開いてご確認ください。
このサイトの[ガイド](/ja/guide/)も、1.3.0 のヘルプに合わせて更新しました。

全体は[変更履歴](/ja/changelog)をご覧ください。

クラッシュ、不具合、ご要望の送り方はこちらをご覧ください: https://ladiocast-docs.kawauso.com/ja/feedback
