# LINEスタンプ作成サポートツール

AIを活用してLINEスタンプの画像生成プロンプトを簡単に作成できるWebアプリケーションです。

## 特徴

- **画像アップロード**: 参考画像をドラッグ&ドロップまたはクリックで簡単アップロード
- **直感的なフォーム**: スタンプのテーマ、スタイル、感情、メッセージを選択・入力
- **AIプロンプト生成**: OpenAI GPT-4を使用して高品質な画像生成プロンプトを自動作成
- **コピー機能**: 生成されたプロンプトをワンクリックでコピー
- **レスポンシブデザイン**: PC・タブレット・スマートフォンに対応

## 使い方

### 1. セットアップ

```bash
# 依存関係のインストール
npm install

# 環境変数の設定(オプション)
cp .env.example .env.local
# .env.localファイルを編集してOpenAI APIキーを設定
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

### 3. スタンププロンプトの作成

1. **ステップ1**: 参考画像をアップロード
   - スタンプにしたいキャラクターやテーマの画像をアップロード
   - ドラッグ&ドロップまたはクリックで選択

2. **ステップ2**: スタンプの詳細を入力
   - テーマ: スタンプのキャラクターやコンセプト
   - イラストスタイル: 可愛い、ゆるい、アニメ風など
   - 感情: 表現したい感情を複数選択
   - メッセージ: スタンプに入れたい言葉を選択・入力
   - バリエーション数: 作成するスタンプの数(8〜40個)
   - 追加の要望: その他のこだわりポイント

3. **プロンプト生成**: 「画像生成プロンプトを作成」ボタンをクリック

4. **プロンプトをコピー**: 生成されたプロンプトをコピーして画像生成AIに貼り付け

### 4. 画像生成AIでスタンプを作成

生成されたプロンプトを以下のような画像生成AIサービスで使用:

- **DALL-E 3** (OpenAI)
- **Midjourney**
- **Stable Diffusion**
- **Adobe Firefly**

アップロードした画像も一緒に添付することで、より一貫性のあるスタンプが生成されます。

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **AI**: OpenAI GPT-4o (Vision)
- **デプロイ**: Vercel対応

## プロジェクト構成

```
line-stamp-creator/
├── app/
│   ├── api/
│   │   └── generate-prompt/
│   │       └── route.ts          # AIプロンプト生成API
│   ├── globals.css               # グローバルスタイル
│   ├── layout.tsx                # ルートレイアウト
│   └── page.tsx                  # メインページ
├── components/
│   ├── ImageUploader.tsx         # 画像アップロードコンポーネント
│   ├── StampVariationForm.tsx    # フォーム入力コンポーネント
│   └── PromptDisplay.tsx         # プロンプト表示コンポーネント
├── public/                       # 静的ファイル
├── .env.example                  # 環境変数のサンプル
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 環境変数

`.env.local`ファイルに以下の環境変数を設定できます:

```env
# OpenAI API Key (オプション)
# 設定しない場合は、サンプルプロンプトが生成されます
OPENAI_API_KEY=your_openai_api_key_here
```

**注意**: OpenAI APIキーを設定しない場合でも、サンプルプロンプトが生成されるため、基本的な機能は利用できます。

## LINEスタンプの仕様

生成された画像は、LINEスタンプの規格に合わせて調整してください:

- **画像サイズ**: 370×320px (推奨)
- **ファイル形式**: PNG
- **背景**: 透明推奨
- **ファイルサイズ**: 最大1MB
- **スタンプ数**: 8個、16個、24個、32個、40個のいずれか

詳細は [LINE Creators Market](https://creator.line.me/) を参照してください。

## デプロイ

### Vercelにデプロイ

```bash
# Vercel CLIをインストール
npm install -g vercel

# デプロイ
vercel
```

または、GitHubリポジトリと連携して自動デプロイを設定できます。

## 開発

```bash
# 開発サーバー起動
npm run dev

# ビルド
npm run build

# 本番環境で起動
npm start

# Linter実行
npm run lint
```

## ライセンス

MIT License

## 貢献

プルリクエストを歓迎します。大きな変更の場合は、まずissueを開いて変更内容を議論してください。

## サポート

問題が発生した場合は、GitHubのIssuesで報告してください。
