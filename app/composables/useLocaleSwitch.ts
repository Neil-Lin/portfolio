type LocaleCode = "zh-Hant-TW" | "en";

// 統一解析語言切換目標：
// 1. 部落格文章頁、有對照版 → 對照版
// 2. 部落格文章頁、沒有對照版 → 該語言的 blog 首頁（避免算出不存在的跨語言網址而 404）
// 3. 其他頁面 → 沿用 switchLocalePath 預設行為
export async function useLocaleSwitch() {
  // 其他 composable 都要在 await 之前呼叫：await 之後就拿不到 Nuxt 的執行環境（E1001）
  const switchLocalePath = useSwitchLocalePath();
  const { locale, locales } = useI18n();
  const route = useRoute();
  const counterpart = await useBlogCounterpart();

  const resolve = (code: LocaleCode) => {
    const isArticle = /^\/(en\/)?blog\/.+/.test(route.path);
    if (!isArticle || code === locale.value)
      return withTrailingSlash(switchLocalePath(code));
    if (counterpart.value) return counterpart.value;
    return code === "en" ? "/en/blog/" : "/blog/";
  };

  // 語言選單（頁首、頁尾）共用的清單；language 給 hreflang 用，lang 給語言名稱用（WCAG 3.1.2）
  // lang 只在和目前頁面語言不同時才輸出：與 <html lang> 相同的宣告多餘，Freego 會判定不通過
  const supportedLocales = computed(() => {
    const current = locales.value.find((l) => l.code === locale.value);
    const currentLanguage = current?.language ?? locale.value;
    return locales.value.map(({ code, name, language }) => {
      const lang = language ?? code;
      return {
        code,
        name: name ?? code,
        language: lang,
        lang: lang === currentLanguage ? undefined : lang,
      };
    });
  });

  return { resolve, supportedLocales };
}
