---
title: 防詐把視障者一起擋在門外？Richart 與台灣行動支付封鎖無障礙服務的始末
description: "2026 年 11 月底，Richart 和台灣行動支付相繼更新，手機開著無障礙服務就可能不能用。起因是誘導使用者開啟無障礙權限、遠端盜轉存款的假短劇 App。這篇整理兩家擋法的差異、國外的做法、Android 已有的替代機制、相關規範，以及可能受影響的人。"
date: 2026-12-01
tags:
  - 無障礙
  - 數位平權
  - 金融友善
  - Android
  - TalkBack
  - 防詐
category: accessibility
draft: false
---

> 話說在前頭：這篇由 AI 協助收集資料與整理，我再閱讀確認。每個說法都附上來源，並標出是「官方」（銀行、公司、政府機關）、「使用者回報」（PTT、Google Play 評論）還是「媒體報導」。資料截至 2026 年 11 月 30 日。**Android 加 TalkBack、iPhone 加 VoiceOver 我還沒實測**，測完會補上。有講錯的地方歡迎指正。

## 發生什麼事

先講結論：**是真的，但兩家擋法不一樣。**

- **Richart**（台新銀行，Android 版 11/25 更新）：手機上有「從官方商店以外安裝、又拿到無障礙等高權限」的 App，就限制登入。台新已在 Google Play 回覆中證實。
- **台灣行動支付**（Android 版 11/27 更新）：只要有無障礙服務開著，就直接關閉 App，**包括 TalkBack**。有視障使用者回報，官方到現在都沒說明。

11/27 有位視障使用者在 Google Play 留言：開了 TalkBack，台灣行動支付就閃退。他問：「請問是要讓我一個視覺障礙者如何使用你們的服務？」（[Google Play：台灣行動支付](https://play.google.com/store/apps/details?id=tw.com.twmp.twhcewallet&hl=zh_TW "另開新視窗"){target="_blank"}）

## 起因：假短劇 App 盜轉案

銀行會拿無障礙服務開刀，是因為這波詐騙靠的就是無障礙權限。刑事局 11/26 公布的手法（官方，[內政部](https://www.moi.gov.tw/News_Content.aspx?n=4&s=343530 "另開新視窗"){target="_blank"}；另見[數位時代](https://www.bnext.com.tw/article/93244/fake-short-drama-app-banking-fraud "另開新視窗"){target="_blank"}的整理）：

1. 在非官方網站、廣告、通訊群組散布假的短劇 App 安裝檔（APK），例如「紅果」「黃果」「抖陰」。
2. 打開後跳出假的「Google Play 更新」，要你建立 VPN 連線，阻斷手機內建防護，再偷裝一支沒有圖示的木馬。
3. 反覆跳出教學畫面，誘導你打開「無障礙」（有些廠牌叫「協助工具」）權限。
4. 權限一開，木馬用遮罩畫面掩護，幾十秒內自己拿到簡訊、相機、麥克風、裝置管理員等 12 類授權，接著就能遠端操作、側錄鍵盤、讀取並刪除 OTP 簡訊。

9 月起 165 陸續接到反映，截至 11/21 已逾 100 案、損失逾 1,742 萬元，受害用戶分布在 22 家金融機構，**台新**也是向金管會通報的 8 家銀行之一（[中央社](https://www.cna.com.tw/news/afe/202611260264.aspx "另開新視窗"){target="_blank"}）。

警方的宣導是「不裝、不連、不開」：不從官方商店以外下載、取消不明 VPN、**不替來源不明的 App** 開無障礙權限。注意，警方沒有叫大家把所有無障礙服務關掉。

## Richart：有條件封鎖

Richart 只在兩個條件**同時**成立時才擋：App 來自官方商店以外，**而且**拿到太多權限。PTT 有人貼出 Richart 的提示（使用者回報，[PTT Bank_Service](https://www.ptt.cc/bbs/Bank_Service/M.1795676954.A.AC3.html "另開新視窗"){target="_blank"}）：

> 系統偵測到您的行動裝置有安裝來自非手機官方商店授權的應用程式，且該程式獲得了過多權限(如無障礙服務、遠端控制、螢幕共享等)為保障您的帳戶安全，暫不開放此裝置登入Richart。請調整相關權限或移除該應用程式後再重新開啟Richart

台新 11/30 在 Google Play 回覆評論時證實：「Richart App 新版針對已安裝非官方商店下載的軟體且啟用無障礙服務權限之情形，限制登入使用。」舉的例子是遠端控制、螢幕共享、螢幕錄製、自動化操作這類工具（官方，[Google Play：Richart](https://play.google.com/store/apps/details?id=tw.com.taishinbank.richart&hl=zh_TW "另開新視窗"){target="_blank"}）。台新官網的公告沒有提到這件事。

PTT 原 po 被擋，是因為裝了通話錄音 App Cube ACR 的「小幫手」。Google Play 不讓錄音 App 用無障礙服務，所以小幫手只能從商店外安裝（[Cube ACR](https://cubeacr.app/helper.html "另開新視窗"){target="_blank" lang="en"}），剛好兩個條件都中。關掉小幫手的無障礙權限後就能登入。

台新沒說哪些算「官方商店」。三星 Galaxy Store、華為 AppGallery、F-Droid 上的輔助工具會不會被擋，要實測才知道。

另外，Richart 登入頁寫著：「若有APP無障礙功能需求之客戶，請至台新銀行行動銀行金融友善專區進行交易」（[Richart 登入頁](https://richart.tw/WebBank/users/login?lang=zh-tw "另開新視窗"){target="_blank"}）。

### 台新的其他 App

- **台新行動銀行**：Android 版 11/26 更新。11/29 有兩則評論說跳出「偵測手機有非Google商店認證的程式…」「偵測到第三方程式」的警告，沒辦法用。條件看起來和 Richart 一樣，但評論沒提到無障礙，台新也沒回覆（使用者回報，[Google Play：台新行動銀行](https://play.google.com/store/apps/details?id=tw.com.taishinbank.mobile&hl=zh_TW "另開新視窗"){target="_blank"}）。
- **Richart Life**：偵測到語音輔助時，會問「你已經打開語音輔助，要不要進入金融友善專區」，按取消可以繼續用，只是每次登入都問。這則回報是 11/11，比這波防詐早，比較像原本就有的功能（使用者回報，[Google Play：Richart Life](https://play.google.com/store/apps/details?id=tw.com.taishinbank.ccapp&hl=zh_TW "另開新視窗"){target="_blank"}）。

所以能確定的是：台新三個 App 都會偵測，但官方證實「限制登入」的只有 Richart。

## 台灣行動支付：全面封鎖

台灣行動支付是財金資訊、聯合信用卡處理中心、台灣票據交換所與 32 家金融機構等共同成立的公司（[關於我們](https://www.twmp.com.tw/About "另開新視窗"){target="_blank"}）。它的做法是：只要有無障礙服務開著就關閉 App，不管服務從哪裡裝的，也不說是哪一個觸發的。提示是「偵測到開啟無障礙功能，即將自動關閉」。更新說明只寫「效能優化」。

使用者回報：

| 日期 | 回報內容 | 來源 |
|---|---|---|
| 11/27 | 視障使用者：開 TalkBack 就閃退 | Google Play 評論 |
| 11/28 | 不說是哪個服務觸發，只能一個一個關掉試 | Google Play 評論 |
| 11/28–29 | 已經關掉所有無障礙功能，還是被擋（疑似誤判） | Google Play 評論 |
| 11/29 | 同一支手機開 Richart 沒事，台灣行動支付開不起來；桌面 App、防毒、密碼管理器都會觸發 | [PTT MobilePay](https://www.ptt.cc/bbs/MobilePay/M.1795949846.A.907.html "另開新視窗"){target="_blank"} |

**官方回應：沒有。** 官網系統公告和 Play 評論區都沒有說明（[系統公告](https://www.twmp.com.tw/News_System "另開新視窗"){target="_blank"}）。

PTT 有人分享暫時解法：用「無障礙功能捷徑」，付款前關、付完再開（[PTT MobilePay](https://www.ptt.cc/bbs/MobilePay/M.1796021454.A.F11.html "另開新視窗"){target="_blank"}）。但全盲的人關掉 TalkBack 就沒辦法操作手機，這個解法對他們根本不成立。

其他銀行公開的防詐措施，例如中信、兆豐、一銀、華南、合庫，多半是偵測 Root、模擬器、惡意程式或保護畫面，都沒提到無障礙服務（[中央社](https://www.cna.com.tw/news/afe/202611200257.aspx "另開新視窗"){target="_blank"}、[工商時報](https://www.ctee.com.tw/news/20261130700135-439901 "另開新視窗"){target="_blank"}）。

## 時間軸

| 日期（2026） | 事件 | 來源類型 |
|---|---|---|
| 9 月起 | 165 陸續接到反映，假短劇 App 盜轉開始 | 官方 |
| 11/25 | Richart Android 版更新 | 官方（商店頁） |
| 11/26 | 刑事局公布手法；台新行動銀行 Android 版更新；PTT 回報 Richart 擋下 Cube ACR 小幫手 | 官方、使用者回報 |
| 11/26 | 金管會公布 117 年公平待客評核，把改善身心障礙者數位落差列為加分項目 | 官方 |
| 11/27 | 台灣行動支付 Android 版更新；視障使用者回報開 TalkBack 就閃退 | 官方（商店頁）、使用者回報 |
| 11/29 | PTT「台灣行動支付禁掉無障礙」；台新行動銀行有使用者回報被擋 | 使用者回報 |
| 11/30 | 台新證實 Richart 的封鎖條件；立委建議銀行 App 偵測「無障礙輔助套件是否開啟」 | 官方、媒體 |

## 立法院的建議，是我最擔心的

金管會這次的方向是 OTP 退場、改用生物辨識，沒有要求銀行封鎖無障礙服務（[中央社](https://cna.com.tw/news/afe/202611300069.aspx "另開新視窗"){target="_blank"}）。

但 11/30 財政委員會上，立委提出的第四項建議寫：銀行 App「理應能輕易地偵測出運行環境是否安全（例如無障礙輔助套件是否開啟、是否獲授權截圖等）」，並主張列為交易前的必要條件（[中時](https://www.chinatimes.com/realtimenews/20261130002176-260410 "另開新視窗"){target="_blank"}）。銀行局長童政彰回應「學新加坡主動偵測高風險 App」時則表示，這有技術難度，也涉及客戶的隱私授權（[工商時報](https://www.ctee.com.tw/news/20261130700878-430301 "另開新視窗"){target="_blank"}）。

如果這項建議照字面落實，等於把台灣行動支付的做法推到所有銀行。可是「偵測」不等於「封鎖」，該擋的是「不是輔助工具的無障礙服務」。

## 國外怎麼做

新加坡的銀行 2023 年就開始擋「側載加無障礙權限」的組合，和 Richart 的做法接近。我沒找到國外銀行像台灣行動支付這樣，把所有無障礙服務都擋掉。

| 對象 | 時間 | 做法 | 來源 |
|---|---|---|---|
| 新加坡 DBS、UOB、OCBC、Citi | 2023 年 8–10 月 | 偵測到帶風險權限（含無障礙）的側載 App 就限制使用 | [Mothership](https://mothership.sg/2023/09/dbs-uob-restrict-access-malware/ "另開新視窗"){target="_blank"} |
| Google Play Protect（新加坡試行） | 2024 年 2 月 | 安裝時就擋下濫用敏感權限的側載 App | [TechCrunch](https://techcrunch.com/2024/02/07/google-starts-blocking-users-from-sideloading-certain-apps-in-singapore/ "另開新視窗"){target="_blank"} |
| 英國 HSBC | 2026 年 1 月 | 從 F-Droid 安裝 Bitwarden 的使用者被鎖在 App 外 | [The Register](https://www.theregister.com/2026/01/07/hsbc_bitwarden_sideloaded/ "另開新視窗"){target="_blank"} |

DBS 強調它的工具「[does not access users' phone content]{lang="en"}」（不讀取手機內容），可以回應隱私的疑慮。HSBC 的例子則說明，只看「商店來源」也會誤傷：F-Droid 是正當的開源商店，不少開源輔助工具只在那裡上架。

## 技術上有更好的做法

有。Android 已經有官方機制，可以擋惡意程式、但不擋 TalkBack。全面封鎖是選擇，不是不得不。

**App 分得出 TalkBack 和其他 App。** `AccessibilityManager.getEnabledAccessibilityServiceList()` 會列出每一個開著的無障礙服務（[Android 開發者文件](https://developer.android.com/reference/android/view/accessibility/AccessibilityManager "另開新視窗"){target="_blank" lang="en"}）。iOS 沒有第三方無障礙服務，App 只查得到 VoiceOver 等系統功能有沒有開（[Apple](https://developer.apple.com/documentation/uikit/uiaccessibility/isvoiceoverrunning "另開新視窗"){target="_blank" lang="en"}），目前也沒看到 iPhone 被擋的回報。

**平台已經有「輔助工具」的身分標記。** Google Play 規定，只有為身心障礙者設計的服務，例如螢幕閱讀器、切換控制、語音輸入、點字，才能宣告 `isAccessibilityTool`；防毒、自動化、密碼管理器都不算（[Google Play 政策](https://support.google.com/googleplay/android-developer/answer/10964491 "另開新視窗"){target="_blank"}）。另外，Android 13 起，商店外安裝的 App 要開無障礙權限會先被系統擋下（[受限制的設定](https://support.google.com/android/answer/12623953?hl=zh-Hant "另開新視窗"){target="_blank"}），假短劇 App 反覆跳教學，就是在引導你繞過這一關。

所以銀行 App 可以只放行有宣告 `isAccessibilityTool` 的服務（示意寫法，需要 API 34 以上）：

```kotlin
val am = getSystemService(AccessibilityManager::class.java)
val suspicious = am
    .getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK)
    .filterNot { it.isAccessibilityTool } // TalkBack 這類輔助工具會被放行

if (suspicious.isNotEmpty()) {
    // 告訴使用者是哪個 App，並限制高風險交易，而不是直接關閉整個 App
}
```

**敏感畫面直接拒絕非輔助工具。** Google 2025 年 12 月介紹的 `accessibilityDataSensitive`，可以把轉帳、輸入密碼這類畫面標成敏感，沒宣告 `isAccessibilityTool` 的服務就讀不到、也操作不了。Google 說這「[without impacting users' experience of legitimate accessibility tools]{lang="en"}」（不影響正當輔助工具），Revolut 也表示會逐步改用（[Android Developers Blog](https://developer.android.com/blog/posts/enhancing-android-security-stop-malware-from-snooping-on-your-app-data?hl=en "另開新視窗"){target="_blank" lang="en"}）。這要較新的 Android 版本才有效，舊手機還是得搭配其他手段。

```xml
<EditText
    android:id="@+id/transfer_amount"
    android:accessibilityDataSensitive="yes" />
```

| 做法 | 擋得住假短劇 App？ | 會擋到 TalkBack？ |
|---|---|---|
| 有無障礙服務就封鎖（台灣行動支付） | 擋得住 | 會 |
| 商店外 App 加過多權限才擋（Richart、新加坡銀行） | 擋得住主要手法 | 規則只針對商店外的 App；只在 F-Droid 等商店上架的輔助工具可能被誤傷 |
| 只放行宣告 `isAccessibilityTool` 的服務 | 擋得住沒宣告的；亂宣告的過不了 Play 審核 | 不會 |
| 敏感畫面設 `accessibilityDataSensitive` | 惡意服務讀不到、也操作不了敏感畫面 | 不會 |

## 法規怎麼說

最直接相關的是銀行公會的《銀行業金融友善服務準則》（[銀行公會](https://www.ba.org.tw/accessibilityNotice/details?id=2 "另開新視窗"){target="_blank"}）：

- **第 2 條**：要「透過通用設計概念或輔助科技，並根據具體需要進行合理調整，提供適當、平等之友善服務措施」，且「不得有歧視性之行為」。
- **第 7 條**：「在兼顧資訊安全及消費者權益下提供主要的電子銀行服務」。

「兼顧」兩個字很關鍵：規範早就預見資安和無障礙的拉扯，答案是兼顧，不是二選一。

其他相關規範：金融服務業公平待客原則的「友善服務原則」；身心障礙者權益保障法第 16 條（不得使身心障礙者無法公平使用設施、設備或享有權利）；身心障礙者權利公約（CRPD）第 9 條，要求政府確保對公眾提供服務的民間業者顧及無障礙。

我不會說這兩家「違法」：身權法第 16 條是否包括 App 還沒有定論，銀行公會準則是自律規範，台灣行動支付是否受這份準則約束，我也還沒查到答案。但同一週，金管會才把「改善身心障礙者數位落差」列為公平待客評核的加分項目（[金管會](https://www.fsc.gov.tw/ch/home.jsp?id=96&parentpath=0,2&mcustomize=news_view.jsp&dataserno=202611260002&dtable=News "另開新視窗"){target="_blank"}），台灣行動支付的做法正好相反。

## 可能牽連的影響

以下是我的推論。

1. **全盲者用不了台灣行動支付**：「付款前關、付完再開」對他們不成立，轉帳、繳稅、無卡提款都跟著不能用。
2. **不只視障者**：切換控制、語音控制、自動點擊的使用者也會被擋，肢體障礙或手部不便的人同樣受影響。
3. **「改用友善版」不等於平等**：友善版和一般版的功能一不一樣，需要逐項比對。
4. **防毒被迫關掉**：台灣行動支付連防毒軟體的無障礙服務都擋，反而削弱防護。
5. **大家被訓練去開開關關無障礙設定**：反而更熟悉這個入口，跟警方「不開」的宣導相反。
6. **骨牌效應**：立委的建議加上台灣行動支付的前例，可能讓其他 App 選最省事的全面封鎖。
7. **無障礙設計白做**：介面再符合無障礙規範，安全層一封鎖就全部失效。
8. **不在 Play 上架的輔助工具容易被誤傷**：F-Droid 的開源工具、點字顯示器驅動、手機廠商內建的工具，都可能踩到 Richart 這類規則。

## 結論

無障礙權限確實被惡意程式濫用，銀行要防，這點沒問題。但 Android 早就有分辨「真正的輔助工具」和「其他 App」的方法，Richart 和新加坡的銀行也證明可以只擋高風險組合。把所有無障礙服務一起關掉最省事，代價卻是讓最需要輔助工具的人完全用不了。

**給業者**：放行有宣告 `isAccessibilityTool` 的服務；被擋時說清楚是哪個 App；限制高風險交易就好，不要關掉整個 App；改版前先請視障者實際測試。

**給主管機關**：銀行公會正在研議的新規範，應該寫明「不得封鎖合法的輔助工具」，並請身障團體一起討論。

**給使用者**：被擋就向業者申訴，不滿意再向金融消費評議中心申請評議，但要先申訴過業者才能申請（[數位時代](https://www.bnext.com.tw/article/93148 "另開新視窗"){target="_blank"}）。

## 延伸閱讀

- [全球網頁無障礙制度設計](/blog/a11y-world-rules/)
- [誰在做無障礙、又做到哪一級？臺灣民間團體無障礙標章 608 筆分析](/blog/civil-group-a11y-badge/)

## 相關連結

**官方**

- [內政部：刑事局「假追劇 App 藏木馬」新聞稿（2026/11/26）](https://www.moi.gov.tw/News_Content.aspx?n=4&s=343530 "另開新視窗"){target="_blank"}
- [金管會：117 年公平待客原則評核機制（2026/11/26）](https://www.fsc.gov.tw/ch/home.jsp?id=96&parentpath=0,2&mcustomize=news_view.jsp&dataserno=202611260002&dtable=News "另開新視窗"){target="_blank"}
- [Google Play：Richart（含台新 11/30 回覆）](https://play.google.com/store/apps/details?id=tw.com.taishinbank.richart&hl=zh_TW "另開新視窗"){target="_blank"}
- [Google Play：台新行動銀行](https://play.google.com/store/apps/details?id=tw.com.taishinbank.mobile&hl=zh_TW "另開新視窗"){target="_blank"}
- [Google Play：Richart Life](https://play.google.com/store/apps/details?id=tw.com.taishinbank.ccapp&hl=zh_TW "另開新視窗"){target="_blank"}
- [Google Play：台灣行動支付](https://play.google.com/store/apps/details?id=tw.com.twmp.twhcewallet&hl=zh_TW "另開新視窗"){target="_blank"}
- [台灣行動支付：關於我們](https://www.twmp.com.tw/About "另開新視窗"){target="_blank"}
- [台灣行動支付：系統公告](https://www.twmp.com.tw/News_System "另開新視窗"){target="_blank"}
- [Richart 登入頁](https://richart.tw/WebBank/users/login?lang=zh-tw "另開新視窗"){target="_blank"}
- [Cube ACR Helper installation](https://cubeacr.app/helper.html "另開新視窗"){target="_blank" lang="en"}

**使用者回報**

- [PTT Bank_Service：Richart 封鎖 APK（11/26）](https://www.ptt.cc/bbs/Bank_Service/M.1795676954.A.AC3.html "另開新視窗"){target="_blank"}
- [PTT MobilePay：台灣行動支付禁掉無障礙（11/29）](https://www.ptt.cc/bbs/MobilePay/M.1795949846.A.907.html "另開新視窗"){target="_blank"}
- [PTT MobilePay：禁止無障礙功能 App 的暫時解方（11/30）](https://www.ptt.cc/bbs/MobilePay/M.1796021454.A.F11.html "另開新視窗"){target="_blank"}

**媒體報導**

- [數位時代：紅果、黃果假追劇 App 如何偷走存款（2026/11/27）](https://www.bnext.com.tw/article/93244/fake-short-drama-app-banking-fraud "另開新視窗"){target="_blank"}
- [數位時代：信用卡被盜刷怎麼辦（2026/11/25）](https://www.bnext.com.tw/article/93148 "另開新視窗"){target="_blank"}
- [中央社：8 家銀行通報、182 萬元（2026/11/26）](https://www.cna.com.tw/news/afe/202611260264.aspx "另開新視窗"){target="_blank"}
- [中央社：中信銀防護措施（2026/11/20）](https://www.cna.com.tw/news/afe/202611200257.aspx "另開新視窗"){target="_blank"}
- [中央社：金管會檢討 OTP（2026/11/30）](https://cna.com.tw/news/afe/202611300069.aspx "另開新視窗"){target="_blank"}
- [中時：假短劇 App 引爆跨行盜轉、立委五項建議（2026/11/30）](https://www.chinatimes.com/realtimenews/20261130002176-260410 "另開新視窗"){target="_blank"}
- [工商時報：童政彰談防詐三大方向（2026/11/30）](https://www.ctee.com.tw/news/20261130700878-430301 "另開新視窗"){target="_blank"}
- [工商時報：公股銀全面嚴控（2026/11/30）](https://www.ctee.com.tw/news/20261130700135-439901 "另開新視窗"){target="_blank"}
- [Mothership: DBS, UOB restrict access over malware (2023/9/26)](https://mothership.sg/2023/09/dbs-uob-restrict-access-malware/ "另開新視窗"){target="_blank" lang="en"}
- [TechCrunch: Google starts blocking users from sideloading certain apps in Singapore (2024/2/7)](https://techcrunch.com/2024/02/07/google-starts-blocking-users-from-sideloading-certain-apps-in-singapore/ "另開新視窗"){target="_blank" lang="en"}
- [The Register: HSBC and sideloaded Bitwarden (2026/1/7)](https://www.theregister.com/2026/01/07/hsbc_bitwarden_sideloaded/ "另開新視窗"){target="_blank" lang="en"}

**技術文件**

- [Android Developers: AccessibilityManager](https://developer.android.com/reference/android/view/accessibility/AccessibilityManager "另開新視窗"){target="_blank" lang="en"}
- [Android Developers Blog: Stop malware from snooping on your app data (2025/12/11)](https://developer.android.com/blog/posts/enhancing-android-security-stop-malware-from-snooping-on-your-app-data?hl=en "另開新視窗"){target="_blank" lang="en"}
- [Google Play 政策：AccessibilityService API 的使用](https://support.google.com/googleplay/android-developer/answer/10964491 "另開新視窗"){target="_blank"}
- [Google 說明：受限制的設定](https://support.google.com/android/answer/12623953?hl=zh-Hant "另開新視窗"){target="_blank"}
- [Apple Developer: isVoiceOverRunning](https://developer.apple.com/documentation/uikit/uiaccessibility/isvoiceoverrunning "另開新視窗"){target="_blank" lang="en"}

**法規**

- [銀行公會：銀行業金融友善服務準則](https://www.ba.org.tw/accessibilityNotice/details?id=2 "另開新視窗"){target="_blank"}
- [金融服務業公平待客原則（壽險公會轉載）](https://law.lia-roc.org.tw/Law/Content?lsid=FL079183 "另開新視窗"){target="_blank"}
- [身心障礙者權益保障法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050046 "另開新視窗"){target="_blank"}
- [UN DESA: CRPD Article 9 – Accessibility](https://social.desa.un.org/issues/disability/crpd/article-9-accessibility "另開新視窗"){target="_blank" lang="en"}
