# React Skills

React 19 + TypeScript + Vite 7 を使用したプロジェクトです。

## 技術スタック

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Data Fetching**: @tanstack/react-query
- **UI Components**: Material UI
- **Architecture**: Atomic Design（atoms / molecules / organisms）

## 開発コマンド

```bash
# 開発サーバーを起動
npm run dev

# 本番用ビルド
npm run build

# Lintを実行
npm run lint

# 本番ビルドをプレビュー
npm run preview
```

## フォルダ構成

```
src/
├── components/
│   ├── atoms/        # 最小単位のUIコンポーネント
│   ├── molecules/    # atomsを組み合わせたコンポーネント
│   └── organisms/    # molecules/atomsを組み合わせた複合コンポーネント
├── pages/            # ページレベルコンポーネント
├── router/           # ルーティング設定
├── hooks/            # カスタムReactフック（API呼び出しはここ経由）
├── api/              # API呼び出し専用
├── types/            # TypeScript型定義（Props・APIレスポンス含む）
├── utils/            # ユーティリティ関数
└── assets/           # 静的アセット
```

## 開発ルール

- **型安全性**: すべてのPropsとAPIレスポンスの型を`types/`フォルダに定義する
- **API呼び出し**: 外部APIへのアクセスは必ず`hooks/`配下のカスタムフック経由で行う
- **404ページ**: 存在しないルートに対する404ページを用意する

## TypeScript設定

- Strict mode有効
- Target: ES2022
- JSX: react-jsx transform（コンポーネントでのReact importは不要）
