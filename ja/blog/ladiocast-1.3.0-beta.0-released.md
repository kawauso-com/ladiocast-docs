---
title: Ladiocast 1.3.0-beta.0 リリース
date: 2026-12-06
---

# Ladiocast 1.3.0-beta.0 リリース

![Join the Ladiocast beta - TestFlight - Apple](/images/Join-the-Ladiocast-beta-TestFlight-Apple.png)

Ladiocast 1.3.0-beta.0 をリリースし、App Store TestFlight にてテストを開始しました。
このテストに参加される方は
https://ladiocast-docs.kawauso.com/ja/testing
よりお進みください。

バージョン1.2.1から1.3.0-beta.0への変更点は以下のとおりです。

* RTMPストリーマーで、静止画付きで接続している間に別の静止画へ差し替えられるように変更。画像の消去(「なし」)、映像品質、映像解像度は切断するまで操作できず、静止画なしで接続中は画像を設定できない
* AppleScriptに、指定したRTMPストリーマーの静止画を設定・消去(missing value)・接続中に差し替えるコマンド「update still image」を追加。画像の読み込みが終わってから戻り、エラーはアラートを表示せずにスクリプトに返す
* AppleScriptに、指定したIcecastとSHOUTcastのストリーマーの曲情報を設定するコマンド「update metadata song」を追加。以前からの属性「metadata song」も互換性のためすべてのストリーマーを対象として引き続き利用可能
* AppleScriptに「mixer」「audio input」「audio output」を追加し、4つの入力と4つの出力のスライダーのレベルと、4つの入力のゲインを読み書きできるように変更。AppleScriptでアプリの「version」属性も読めるように修正
* ファイルメニューから使われていなかった「ページ設定…」と「プリント…」を削除

RTMP で静止画を配信されている方は、接続中に「静止画」タブ(「元画像」>「画像を選択…」または Finder からのドラッグ)や `update still image` コマンドで画像を差し替えてみて、接続が切れたり音声が途切れたりせずに映像が切り替わるか確認してみてください。
AppleScript については、スクリプトエディタの「ファイル」>「用語説明を開く…」またはベータ版アプリの「ヘルプ」>「Ladiocastヘルプ」(AppleScript)で新しいコマンドと属性を確認できます。`update still image`、`update metadata song`、ミキサーのレベルや入力ゲインの読み書きを試すとともに、すでにお使いのスクリプトやイベントハンドラーを実行して動作が変わったところがないか教えてください。

問題を報告いただく際は、macOS のバージョン、Mac の機種(Intel か Apple silicon)、アプリの表示言語、使用したオーディオデバイス、ストリーマーの種類とサーバーのソフトウェアまたは配信サービス、エンコード形式、サンプルレートとビットレート、映像品質と映像解像度(RTMP の静止画の場合)、実行したスクリプト(あれば)、アプリが表示したメッセージを添えてください。クラッシュ、不具合、ご要望の送り方はこちらをご覧ください: https://ladiocast-docs.kawauso.com/ja/feedback

よろしくお願いします。
