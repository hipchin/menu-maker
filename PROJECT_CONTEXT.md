# PROJECT_CONTEXT

## 目的

夫婦・同居する2人が、端末内だけでプロフィール、PFC目標、献立、買い物リストを管理できる軽量PWAを提供する。

## 技術構成

- Vanilla HTML / CSS / JavaScript
- ビルド工程なし
- GitHub Pagesで配信可能
- IndexedDBで状態を保存
- Service Workerでアプリシェルをキャッシュ
- JSONでバックアップ・復元

## 設計上の重要事項

1. 保存データは追記型ログにしない。`appState/current` の単一スナップショットを上書きする。
2. 起動時はIndexedDBから1件だけ読み込む。
3. 料理DBの栄養値は1人分、材料量は原則2人1食分として扱う。
4. 画面上のPFC実績と目標は2人分を主表示し、1人分を補足表示する。
5. 外部フォントやCDNへ依存せず、オフラインで表示を崩さない。
6. Service Workerのキャッシュ名をリリースごとに変更する。
7. バックアップJSONには `schemaVersion` を必ず含める。互換性を壊す変更時は移行処理を追加する。
8. 医療用途をうたわない。持病フィルターは参考情報であり、診断・治療・栄養指導ではない。

## 現在の保存スキーマ

- `schemaVersion`
- `savedAt`
- `values`: 入力欄の値
- `conditionsA`, `conditionsB`: 選択した注意事項
- `wants`: 使いたい食材
- `dislikes`: 嫌いな食材タグ（チップ選択）
- `dislikedNames`: 個別に「苦手」登録した料理名（カテゴリ横断、`values.dislikeKeywords`とは別管理）
- `weekData`: 最新の1週間献立
- `activeDay`: 表示中の曜日
- `shoppingData`: 最新の買い物リスト
- `shoppingChecked`: チェック済み買い物項目

## 更新時の確認項目

- 初回起動、再起動後の復元
- オフライン起動
- JSONバックアップ、復元
- iPhoneのホーム画面追加
- Android/Chromeのインストール
- GitHub Pagesのサブパス配信
- 「最新版へ更新」後の再読み込み
- 既存バックアップJSONとの互換性

## 既知の制約

- 献立生成は固定の料理DBと簡易スコアリングであり、厳密な栄養計算ではない。
- 買い物リストは単位換算や同一食材の数量合算を完全には行わず、使用回数をまとめて表示する。
- 2人の必要量の違いに応じた個別の取り分量までは計算しない。
