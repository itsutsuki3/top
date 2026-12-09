# TOP

ダミーのクリエイティブスタジオ向けトップページです。index.html は Cloudflare Workers の Static Assets として配信します。

## Cloudflare Workers

wrangler.jsonc と worker.js で Worker として公開します。Workers Builds では main ブランチを接続し、デプロイコマンドに npx wrangler deploy を指定します。

sub.itsuki-campuslife.com/shikishimap* のリクエストは top Worker が受け取り、/shikishimap 以下を shikishimap Worker へ Service Binding で転送します。/shikishimap は /shikishimap/ にリダイレクトします。このルートはサイトの他のパスに適用されないため、既存のトップページには触れません。ルートの利用には、itsuki-campuslife.com の Cloudflare ゾーンと、sub.itsuki-campuslife.com の Cloudflare DNS レコードが必要です。両方の Worker は同じ Cloudflare アカウントにある必要があります。
