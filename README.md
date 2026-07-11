# ふたりの食卓プランナー

2人分のプロフィール、食事上の注意、使いたい食材、PFC目標から、1週間の献立と買い物リストを作る静的Webアプリです。GitHub Pagesで公開でき、PWAとしてホーム画面へ追加できます。

## 主な機能

- 2人分の身長・体重・年齢・性別・活動量からBMIと推定消費カロリーを表示
- 1週間の献立、PFC概算、買い物リストを生成
- PFC目標は2人分で入力し、1人分を自動表示
- 設定と最新献立をIndexedDBへ自動保存
- JSON形式のバックアップと復元
- Service Workerによるオフライン利用
- 「最新版へ更新」ボタンによるキャッシュ更新

## ファイル構成

```text
index.html
css/styles.css
js/app.js
manifest.webmanifest
service-worker.js
icons/icon-192.png
icons/icon-512.png
README.md
PROJECT_CONTEXT.md
```

## GitHub Pagesで公開

1. このフォルダの中身をリポジトリ直下へ配置します。
2. GitHubの `Settings > Pages` を開きます。
3. `Deploy from a branch` を選び、`main` ブランチの `/ (root)` を指定します。
4. 公開URLへアクセスします。

Service Workerは `file://` では動作しません。ローカル確認はHTTPサーバーを使ってください。

```bash
python3 -m http.server 8000
```

## データ保存方針

保存先はブラウザのIndexedDBです。履歴を追記し続けず、設定・最新献立・最新買い物リストを1件のスナップショットとして上書きします。このため利用期間が長くなっても、保存件数が増え続ける設計ではありません。

端末故障、ブラウザデータ削除、機種変更に備え、定期的にJSONバックアップを保存してください。

## 更新方法

`service-worker.js` の `CACHE_VERSION` を更新してデプロイすると、新版が検出されやすくなります。アプリ内の「最新版へ更新」はService Workerの更新確認とキャッシュ削除を実行します。

## 注意

料理データのカロリーとPFCは概算です。持病別の絞り込みも医療判断を代替しません。医師・管理栄養士から指示がある場合は、その指示を優先してください。
