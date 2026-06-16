# 予約管理システム — フロントエンド

Vue.js 3 + Vite で構築した予約管理システムのフロントエンドです。

## 技術スタック

| カテゴリ | 技術 |
|----------|------|
| フレームワーク | Vue.js 3 (Composition API) |
| ビルドツール | Vite 8 |
| 状態管理 | Pinia |
| ルーティング | Vue Router 4 |
| HTTPクライアント | Axios |

## 機能

- ログイン・ユーザー登録画面
- 予約一覧表示（ステータスバッジ付き）
- 予約作成フォーム（日時バリデーション）
- 予約キャンセル
- JWT トークンによる認証状態の永続化
- 未認証時のルートガード（自動ログインリダイレクト）

## 画面構成

```
/login          ログイン画面
/register       ユーザー登録画面
/reservations   予約一覧（ログイン後のトップ）
/reservations/new  新規予約作成
```

## ディレクトリ構成

```
src/
├── api/
│   └── client.js        # Axiosインスタンス（認証ヘッダー自動付与）
├── stores/
│   └── auth.js          # Pinia認証ストア
├── router/
│   └── index.js         # ルート定義 + ナビゲーションガード
├── views/
│   ├── LoginView.vue
│   ├── RegisterView.vue
│   ├── ReservationListView.vue
│   └── ReservationCreateView.vue
├── App.vue              # ナビゲーションバー + グローバルスタイル
└── main.js
```

## セットアップ

### 前提条件

- Node.js 18 以上
- バックエンド API が起動済みであること（デフォルト: `http://localhost:8080`）

### インストールと起動

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:5173` を開きます。

### API接続先の変更

`src/api/client.js` の `baseURL` を変更します。

```js
const client = axios.create({
  baseURL: 'http://your-api-server/api',
})
```

## バックエンドとの連携

Spring Boot バックエンドのリポジトリ: [reservation-api](../reservation-api)

## 認証の仕組み

1. ログイン成功時にサーバーから JWT トークンを受け取り `localStorage` に保存
2. 以降のAPIリクエストは `Authorization: Bearer <token>` ヘッダーを自動付与
3. 401 レスポンス時はトークンを削除してログイン画面にリダイレクト
4. ページリロード後もトークンが残っていれば認証状態を復元
