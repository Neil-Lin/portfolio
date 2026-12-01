// 範例元件裡寫死語言的內容（WCAG 3.1.2）：和目前網頁同一種主要語言時不輸出 lang
// 與 <html lang> 重複的宣告多餘，Freego 會判定不通過；比主要語言（zh、en），
// 所以 zh-Hant 在 zh-Hant-TW 頁面、en 在 en-US 頁面也不輸出
// 用法：const zhLang = useContentLang("zh-Hant-TW") → :lang="zhLang"
export function useContentLang(lang: string) {
  const { locale, locales } = useI18n();
  const primary = (tag: string) => tag.split("-")[0]!.toLowerCase();
  return computed(() => {
    const page =
      locales.value.find((l) => l.code === locale.value)?.language ??
      locale.value;
    return primary(page) === primary(lang) ? undefined : lang;
  });
}
