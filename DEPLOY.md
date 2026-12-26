AETherealm R2 package mirror - 5-step deploy (free *.workers.dev)
=================================================================
1. Create a free Cloudflare account and open R2 -> Create bucket named
   aetherealm-packages (free tier).
2. Upload every file in this folder (except worker.js, wrangler.toml and
   DEPLOY.md) to the bucket root. Keep the flat names: realmwm.aether,
   aetherealm-executables-runner.aether, aetherealm-apk-runner.aether,
   aether-toolchain.aether, calc.aether, hello.exe, hello.AppImage,
   demo.apk, com.mozilla.firefox.aether, org.netsurf.browser.aether,
   repo.idx, index.json.
3. Install Node.js 18+ and Wrangler: npm install -g wrangler
4. In this folder run: wrangler login, then wrangler deploy
5. Copy the printed http://aetherealm-repo URL into
   AETherealm: Settings -> Network & Repo, or put it in
   /system/config/repo.cfg as REPO_URL=http://aetherealm-repo.<account>.workers.dev
   Then run: aether list / aether install realmwm / aether install calc

The Worker (worker.js) calls env.BUCKET.get(key), returns plain HTTP and
HTTPS with Content-Type, Content-Length and Access-Control-Allow-Origin: *
and never issues an HTTPS redirect. No paid custom domain is needed.
