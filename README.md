# TOP

ダミーのクリエイティブスタジオ向けトップページです。index.html は Cloudflare Workers の Static Assets として配信します。

## Cloudflare Workers

wrangler.jsonc と worker.js で Worker として公開します。Workers Builds では main ブランチを接続し、デプロイコマンドに npx wrangler deploy を指定します。

トップページは静的アセットのまま配信し、/shikishimap は /shikishimap/ にリダイレクトしたあと、shikishimap Worker へ Service Binding で転送します。両方の Worker は同じ Cloudflare アカウントにある必要があります。別のサイトをサブパスで追加するときは、wrangler.jsonc に Service Binding を追加し、worker.js にパスの振り分けを追加します。
