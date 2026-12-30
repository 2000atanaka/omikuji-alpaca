# テニス運勢おみくじ

Next.js / React / TypeScriptで作成した、おみくじWebアプリです。

## 必要な環境

- Node.js 20.9以上
- npm
- Git（GitHubへアップロードするとき）

## PowerShellでの起動方法

プロジェクトフォルダでPowerShellを開き、次を実行します。

```powershell
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

## 公開前のビルド確認

```powershell
npm run build
```

`Compiled successfully` などの成功表示が出て、コマンドが正常終了すればビルド確認完了です。

## GitHubへのアップロード

GitHubで空のリポジトリを作成した後、プロジェクトフォルダで実行します。

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/＜GitHubユーザー名＞/＜リポジトリ名＞.git
git push -u origin main
```

## Vercelへのデプロイ

1. https://vercel.com/new を開く
2. GitHubアカウントと連携する
3. 作成したリポジトリをImportする
4. Framework PresetがNext.jsになっていることを確認
5. Deployを押す

## 仕様

- 6項目（サービス運・レシーブ運・ストローク運・ボレー運・スマッシュ運・ドロップショット運）を各1～5点で抽選
- 各項目の点数確率は5点40%、4点35%、3点10%、2点10%、1点5%。合計6～30点で7段階の運勢を判定
- アルパカが箱を振るアニメーション
- 結果表示アニメーション
- 運勢の判定スタンプ、合計点ゲージ、6項目の星評価を使った華やかな結果画面
- 引き直し機能

※抽選結果はブラウザ上で生成し、サーバーやデータベースには保存しません。
