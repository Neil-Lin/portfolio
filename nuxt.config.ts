import enUS from "./i18n/lang/en-US.ts";
import zhHantTW from "./i18n/lang/zh-Hant-TW.ts";
import { productsData } from "./data/productsData.ts";
import { validateContentData } from "./scripts/checkData.ts";
import { getBlogRoutes } from "./scripts/blogRoutes.ts";

// 內容資料驗證：路徑不存在或 slug 重複時直接讓 build 失敗
validateContentData();

const blogRoutes = getBlogRoutes();

const fallbackBaseUrl =
  process.env.NODE_ENV === "production"
    ? "https://neillin.com"
    : "http://localhost:3000";
const siteUrl = process.env.NUXT_PUBLIC_BASE_URL || fallbackBaseUrl;

const dynamicRoutes = productsData
  .filter((p) => p.clickable)
  .flatMap((p) => [`/products/${p.slug}/`, `/en/products/${p.slug}/`]);

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // au- 開頭的是 Accesserty UI Kit 的 Web Component（部落格範例用），交給瀏覽器處理，不要當成 Vue 元件解析
  vue: {
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith("au-"),
    },
  },

  // OG 圖的中文字型改由 @nuxt/fonts 提供（nuxt-og-image 會自動納入其全部子集），
  // 原本 og-fonts.css 為此掛了兩個 7.2MB 的 TTF，已移除。

  app: {
    baseURL: "/",
    head: {
      htmlAttrs: {
        lang: "zh-Hant-TW",
        dir: "ltr",
      },
      title: zhHantTW.website.name,
      // 這裡沒有 Google Tag Manager 是刻意的（ESLint 會擋下程式內載入 GTM）：
      // GTM（GTM-KMCXG3T4）由 Cloudflare 的 Google Tag Gateway 在邊緣注入，
      // 走第一方路徑 /tc10/（比 googletagmanager.com 更不容易被擋），GA4 掛在 GTM 後台。
      // 邊緣注入只在真實文件導覽時發生，所以 curl 看不到——那不代表它沒運作。
      // 程式端若再加一份，同一個容器會被載入兩次、事件重複計算。
      // 要改追蹤設定請去 Cloudflare 後台，不是這裡。
      script: [
        {
          src: "https://accesserty.com/pulse.js",
          defer: true,
          // 載入 pulse.js 時不送出 Referer（不讓 accesserty.com 從請求標頭看到目前網址）
          referrerpolicy: "no-referrer",
          // 這是您的專屬追蹤 ID
          "data-client-id": "AP_41EB0D1A_514",
        },
      ],
      // iOS 起始畫面（apple-touch-startup-image）；圖由 scripts/genSplash.mjs 產生
      link: [
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-750x1334.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
          href: "/images/apple-splash-1242x2208.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
          href: "/images/apple-splash-1125x2436.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-828x1792.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
          href: "/images/apple-splash-1242x2688.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
          href: "/images/apple-splash-1170x2532.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
          href: "/images/apple-splash-1284x2778.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
          href: "/images/apple-splash-1179x2556.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
          href: "/images/apple-splash-1290x2796.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-1536x2048.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-1620x2160.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-1668x2224.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-1668x2388.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 820px) and (device-height: 1180px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-1640x2360.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)",
          href: "/images/apple-splash-2048x2732.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-1334x750.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
          href: "/images/apple-splash-2208x1242.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
          href: "/images/apple-splash-2436x1125.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-1792x828.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
          href: "/images/apple-splash-2688x1242.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
          href: "/images/apple-splash-2532x1170.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
          href: "/images/apple-splash-2778x1284.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
          href: "/images/apple-splash-2556x1179.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
          href: "/images/apple-splash-2796x1290.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-2048x1536.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-2160x1620.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-2224x1668.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-2388x1668.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 820px) and (device-height: 1180px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-2360x1640.png",
        },
        {
          rel: "apple-touch-startup-image",
          media:
            "(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
          href: "/images/apple-splash-2732x2048.png",
        },
      ],
    },
  },
  compatibilityDate: "2026-09-06",
  // 提前啟用 Nuxt 5 的行為（Nuxt 4.2 起支援），讓升級 Nuxt 5 時不會有意外
  future: { compatibilityVersion: 5 },
  experimental: {
    // Nuxt 5 預設開啟型別化路由，但 @nuxtjs/i18n 的 localePath() 型別還不接受
    // "/blog" 這類路徑字串（vue-router 5 的型別化路由；10.8 實測仍是如此）。等 i18n 跟上後拿掉。
    typedPages: false,
  },
  devtools: { enabled: false },
  ssr: true,
  nitro: {
    // 固定輸出成純靜態檔到 .output/public（Cloudflare Pages 專案設定的輸出目錄）。
    // 不寫的話，Nitro 在 Cloudflare 建置環境會自動改用 cloudflare-pages-static，
    // 輸出到 dist/，部署就會找不到 .output/public 而失敗。
    preset: "static",
    // 注意：Nitro 沒有 trailingSlash 這個選項（原本寫在這裡的那行是無效設定，
    // typecheck 抓到後移除）。全站尾斜線由下方 site.trailingSlash、
    // app/middleware/trailing-slash.global.ts 與 Cloudflare 的網址正規化共同負責。
    prerender: {
      // 降低併發：OG 圖用 satori→resvg 在 build 期產生，每個 worker 會載入
      // 7MB 的 Noto Sans TC 字型渲染中文標題，併發一高就會記憶體爆掉、
      // 出現「Resvg worker terminated」讓整個 build 失敗。序列化產圖換取可靠度。
      concurrency: 1,
      // 所有路由都由下方 routes 決定論式列出（含部落格文章），
      // 關閉 crawlLinks：文章內若有壞連結也不會連累整個 build 失敗
      crawlLinks: false,
      routes: [
        "/",
        "/products/",
        "/projects/",
        "/blog/",
        "/sitemap/",
        "/accessibility/",
        "/en/",
        "/en/products/",
        "/en/projects/",
        "/en/blog/",
        "/en/sitemap/",
        "/en/accessibility/",
        "/rss.xml",
        "/en/rss.xml",
        ...dynamicRoutes,
        ...blogRoutes,
      ],
    },
  },
  modules: [
    "@nuxt/eslint",
    "@vite-pwa/nuxt",
    "@nuxtjs/i18n",
    "@nuxtjs/seo",
    "@nuxt/fonts",
    "@nuxt/content",
  ],

  content: {
    build: {
      markdown: {
        highlight: {
          theme: { default: "github-light", "github-dark": "github-dark" },
          langs: [
            "vue",
            "ts",
            "js",
            "json",
            "html",
            "css",
            "scss",
            "bash",
            "md",
            "yaml",
            "diff",
          ],
        },
      },
    },
  },

  // 連結檢查只警告、不中斷 build：文章內單一壞連結不該擋住整個部署
  linkChecker: {
    failOnError: false,
    // 內部連結刻意不帶尾斜線，交由 client 端 middleware 與 Cloudflare（308）補上，
    // 故關閉此 inspection，避免每頁都對共用導覽列報 trailing-slash 警告。
    skipInspections: ["trailing-slash"],
  },

  pwa: {
    registerType: "autoUpdate",
    manifest: {
      id: "/",
      start_url: siteUrl,
      name: "Neil's Portfolio",
      short_name: "Neil's Portfolio",
      categories: [
        "web design",
        "accessibility",
        "data visualization",
        "UI",
        "UX",
      ],
      shortcuts: [
        {
          name: "products",
          short_name: "products",
          url: siteUrl + "/products",
          description: "about products of portfolio",
          icons: [
            {
              src: siteUrl + "/favicon-96.png",
              sizes: "96x96",
              type: "image/png",
            },
          ],
        },
      ],
      description: "Neil's Portfolio",
      theme_color: "#6042a0",
      icons: [
        { src: "/favicon-64.png", sizes: "64x64", type: "image/png" },
        { src: "/favicon-192.png", sizes: "192x192", type: "image/png" },
        {
          src: "/favicon-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "any",
        },
        {
          src: "/favicon-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
      screenshots: [
        {
          src: "/images/splash/splash-640x1136.png",
          type: "image/png",
          sizes: "640x1136",
          label: "Portfolio",
        },
        {
          src: "/images/splash/splash-1242x2208.png",
          type: "image/png",
          sizes: "1242x2208",
          label: "Portfolio",
        },
      ],
    },
    // 2.0 起 workbox 改名 generateSW。2.0 預設會預先快取所有 JS、CSS、HTML（約 58 MB），
    // 而 service worker 抓的 HTML 不會被 Cloudflare 注入 GTM，所以用 globPatterns: [] 維持
    // 1.x 的行為：只預先快取 webmanifest 與各頁的 payload JSON（約 142 筆）。
    generateSW: {
      globPatterns: [],
      navigateFallback: null,
      cleanupOutdatedCaches: true,
      // Nuxt 5 相容模式下 PWA 套件讀到的 Vite sourcemap 設定會變，明確關掉，不輸出 sw.js.map
      sourcemap: false,
    },
    devOptions: {
      enabled: false,
      type: "module",
      navigateFallbackAllowlist: [/^\/$/],
    },
  },

  i18n: {
    baseUrl: siteUrl,
    vueI18n: "./i18n.config.ts",
    locales: [
      {
        code: "zh-Hant-TW",
        language: "zh-Hant-TW",
        dir: "ltr",
        name: "繁體中文",
        file: "zh-Hant-TW.ts",
      },
      {
        code: "en",
        language: "en-US",
        dir: "ltr",
        name: "English",
        file: "en-US.ts",
      },
    ],
    langDir: "lang",
    // strategy: 'prefix',
    defaultLocale: "zh-Hant-TW",
    detectBrowserLanguage: false,
    // detectBrowserLanguage: {
    //   useCookie: true,
    //   alwaysRedirect: true,
    //   cookieCrossOrigin: true
    // }
  },

  runtimeConfig: {
    env: "",
    baseUrl: siteUrl,
    public: {
      buildDate: (() => {
        const date = new Date();
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const day = date.getDate().toString().padStart(2, "0");
        return `${year}-${month}-${day}`;
      })(),
      baseUrl: siteUrl,
      websiteName: {
        "zh-Hant-TW":
          process.env.NUXT_PUBLIC_WEBSITE_NAME_ZHHANTTW ||
          zhHantTW.website.name,
        en: process.env.NUXT_PUBLIC_WEBSITE_NAME_EN || enUS.website.name,
      },
      websiteDescription: {
        "zh-Hant-TW":
          process.env.NUXT_PUBLIC_WEBSITE_DES_ZHHANTTW || zhHantTW.website.des,
        en: process.env.NUXT_PUBLIC_WEBSITE_DES_EN || enUS.website.des,
      },
    },
  },

  robots: {
    header: false,
    robotsTxt: true,
    sitemap: `${siteUrl}/sitemap_index.xml`,
  },

  site: {
    url: siteUrl,
    name: "Neil's portfolio",
    autoLastmod: true,
    cacheMaxAgeSecond: 3600,
    // 全站帶尾斜線：對齊 Cloudflare Pages 對目錄式輸出的正規化（/foo → /foo/）
    trailingSlash: true,
  },

  sitemap: {
    excludeAppSources: true,
    sources: ["/api/__sitemap__/urls"],
    // 讓 sitemap index 的子 sitemap 帶 <lastmod>，每次部署更新；
    // 給 Google「sitemap 變了，請重讀」的訊號（這是它判斷是否重抓的依據）
    autoLastmod: true,
  },

  // nuxt-ai-ready（@nuxtjs/seo 6 內含）：每頁輸出一份 Markdown 版（/blog/xxx.md），
  // 並在 <head> 用 <link rel="alternate" type="text/markdown"> 告訴 AI 工具。
  // Content Signal 也由它寫進 robots.txt：允許搜尋與 AI 即時引用（ai-input），不允許拿去訓練（ai-train）。
  aiReady: {
    contentSignal: { search: true, aiInput: true, aiTrain: false },
  },
  // nuxt-skew-protection（@nuxtjs/seo 6 內含）：靜態網站用不到，已有 chunk-reload 插件處理部署後的舊 chunk
  skewProtection: { enabled: false },

  seo: {
    // 關掉 nuxt-seo-utils 在預渲染時對 HTML 內 <style> 的二次壓縮：
    // 它的壓縮器把冒號當標點，會刪掉「.article :is(h1)」這類後代選擇器中的空白，
    // 變成「.article:is(h1)」，選擇器意思就錯了；也會讓 Shiki 的 <style> 前後端不一致。
    // CSS 在 build 時已由 lightningcss 壓縮過，關掉幾乎沒有損失。
    minify: false,
  },

  ogImage: {
    zeroRuntime: true,
    security: {
      renderTimeout: 60000,
    },
  },

  // @nuxt/fonts 1.0 起，正式建置時字型抓不到會讓建置失敗（throwOnError 預設為 true），
  // 不會再默默部署一個沒有中文字型的網站；建置失敗時 Cloudflare 會保留上一版。
  fonts: {
    families: [
      {
        // 不指定 src：交給 @nuxt/fonts 從供應商解析，取得依 unicode-range 切分的子集，
        // 並在 build 期下載、由本站自行代管（不會在 runtime 連外）。
        // 先前直接指向單一 5.4MB 的 variable woff2，沒有 unicode-range，
        // 只要有一個字需要它就得整包下載。
        name: "Noto Sans TC",
        weights: [400, 700],
        global: true,
      },
    ],
  },
});
