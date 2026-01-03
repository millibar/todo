FROM node:20-alpine

# http-server をグローバルインストール
RUN npm install -g http-server

# 作業ディレクトリ
WORKDIR /app

# ポート8080を公開
EXPOSE 8080

# http-server を起動（キャッシュ無効化オプション付き）
CMD ["http-server", "-p", "8080", "-c-1"]
