# IgxGrid のセルにツールチップを表示する

IgxGrid のセルに、ツールチップ (ホバーしたときに表示される値) を表示するサンプルです。
列にカスタムのセルテンプレート (`igxCell`) を設定した場合は、テンプレート内の要素に `title` 属性を設定すると、同じようにツールチップを表示できます。

詳しい解説は、KB 記事「[IgxGridのセルにツールチップを表示する](https://kb.jp.infragistics.com/?p=4123)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 「ProductName」列の `igxCell` テンプレートで、`div` 要素に `[title]="cell.value"` を設定しています。
- [src/app/home/data.ts](src/app/home/data.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
