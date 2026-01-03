# ToDo App

Vanilla JavaScript で作成したシンプルな ToDo アプリケーションです。
データは IndexedDB に保存され、ブラウザを閉じても永続化されます。

## 機能

- タスクの追加
- タスクの完了/未完了の切り替え
- タスクの削除
- データの永続化（IndexedDB）

## 技術スタック

- HTML / CSS / Vanilla JavaScript
- IndexedDB（データ保存）
- Docker + http-server（開発環境）

## ファイル構成

```
todo/
├── docker-compose.yml    # Docker Compose 設定
├── Dockerfile            # Docker イメージ定義
├── README.md             # このファイル
├── index.html            # メインHTML
├── style.css             # スタイルシート
└── main.js               # アプリロジック
```

## 起動方法（Docker）

### 前提条件

- Docker および Docker Compose がインストールされていること

### 手順

1. リポジトリをクローン

```bash
git clone <repository-url>
cd todo
```

2. Docker コンテナを起動

```bash
docker compose up
```

3. ブラウザでアクセス

```
http://localhost:8080
```

### 停止方法

```bash
docker compose down
```

## ローカルでの確認方法

### 方法1: Docker を使用（推奨）

上記「起動方法（Docker）」の手順に従ってください。

### 方法2: ファイルを直接開く

`index.html` をブラウザで直接開くことでも動作確認できます。
ただし、一部のブラウザでは `file://` プロトコルで IndexedDB が制限される場合があります。

### 方法3: 他の静的サーバーを使用

Python がインストールされている環境では以下でも起動可能です：

```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

## GitHub Pages へのデプロイ手順

### 手順

1. GitHub にリポジトリを作成（またはフォーク）

2. ローカルの変更をプッシュ

```bash
git add .
git commit -m "Initial commit: ToDo App"
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

3. GitHub Pages を有効化

   - リポジトリの **Settings** タブを開く
   - 左メニューから **Pages** を選択
   - **Source** セクションで以下を設定：
     - Branch: `main`
     - Folder: `/ (root)`
   - **Save** をクリック

4. デプロイ完了を待つ

   数分後、以下の URL でアプリにアクセス可能になります：

   ```
   https://<username>.github.io/<repository>/
   ```

### 注意事項

- `Dockerfile` と `docker-compose.yml` は GitHub Pages では無視されます（静的ファイルのみ配信）
- IndexedDB のデータはブラウザごと・ドメインごとに保存されます
- GitHub Pages の URL と localhost では別々のデータが保存されます

## ライセンス

MIT
