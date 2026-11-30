---
title: 防詐把視障者一起擋在門外？Richart 與台灣行動支付封鎖無障礙服務的始末
description: "2026 年 11 月底，Richart 和台灣行動支付相繼更新，手機開著無障礙服務就不能用。起因是誘導使用者開啟無障礙權限、遠端盜轉存款的假短劇 App。這篇整理事件始末、兩家擋法的差異、其他銀行與國外的做法、Android 已有的替代機制、相關規範，以及這件事可能牽連到的人。"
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

> 話說在前頭：這篇由 AI 協助收集資料與整理，我再閱讀確認。內文每個說法都附上來源，並標出是「官方」（銀行、公司、政府機關自己的說法）、「使用者回報」（PTT、Google Play 評論），還是「媒體報導」。資料截至 2026 年 11 月 30 日，PTT 與 Play 評論都在當天實際開啟核對過。**Android 加 TalkBack 和 iPhone 加 VoiceOver 我還沒實測**，所以「Richart 不擋 TalkBack」目前只是從台新的說明推論出來的，實測後會補上。有講錯的地方歡迎指正。

## 發生什麼事

先講結論：**是真的，但兩家擋法不一樣。**

- **Richart**（台新銀行，Android 版 11/25 更新）：手機上有「從官方商店以外安裝、又拿到無障礙服務等高權限」的 App，就限制登入。台新已在 Google Play 回覆中證實。
- **台灣行動支付**（Android 版 11/27 更新）：偵測到任何無障礙服務開著，就直接關閉 App，**包括 TalkBack**。已有視障使用者回報，官方到目前沒有說明。

台灣行動支付是由財金資訊、聯合信用卡處理中心、台灣票據交換所與 32 家金融機構、悠遊卡公司共同成立的公司（[台灣行動支付：關於我們](https://www.twmp.com.tw/About "另開新視窗"){target="_blank"}）。

11 月 27 日，一位視障使用者在 Google Play 留下評論：開了 TalkBack，台灣行動支付就閃退。他問：「請問是要讓我一個視覺障礙者如何使用你們的服務？」（[Google Play：台灣行動支付](https://play.google.com/store/apps/details?id=tw.com.twmp.twhcewallet&hl=zh_TW "另開新視窗"){target="_blank"}）

## 起因：假短劇 App 盜轉案

銀行會拿無障礙服務開刀，是因為這波詐騙的關鍵就是「無障礙」權限。以下依刑事局 11 月 26 日的新聞稿（官方，[內政部](https://www.moi.gov.tw/News_Content.aspx?n=4&s=343530 "另開新視窗"){target="_blank"}），以及數位時代的整理（[數位時代](https://www.bnext.com.tw/article/93244/fake-short-drama-app-banking-fraud "另開新視窗"){target="_blank"}）。

**手法分四步：**

1. 在非官方網站、廣告連結、通訊群組散布偽冒「紅果」「黃果」「抖陰」等短劇 App 的安裝檔（APK）。
2. 打開後跳出假的「Google Play 更新」畫面，要求建立 VPN 連線，阻斷手機內建的防護，再裝一支沒有桌面圖示的木馬。
3. 反覆跳出教學畫面，誘導使用者打開「無障礙」（部分廠牌叫「協助工具」）權限。
4. 權限一開，木馬用遮罩畫面掩護，數十秒內自己取得簡訊、檔案、相機、麥克風、裝置管理員等 12 類授權。之後就能遠端操作手機、側錄鍵盤、讀取並刪除 OTP 簡訊。

**規模：**

| 項目 | 數字 | 來源 |
|---|---|---|
| 受理案件（截至 11/21） | 逾 100 案 | 內政部（官方） |
| 財損 | 逾新台幣 1,742 萬元，每案數萬到數十萬 | 內政部（官方） |
| 受害機構 | 18 家銀行、1 家證券商、3 家電子支付 | 經濟日報 |
| 向金管會通報重大偶發事件 | 8 家銀行、10 名客戶、182 萬元 | 中央社 |

通報的 8 家銀行是中信、玉山、華南、台北富邦，後來又加上合庫、彰銀、一銀和**台新**。刑事局和金管會的數字不同，是因為前者依報案統計，後者只算銀行通報的重大偶發事件（[ETtoday](https://finance.ettoday.net/news/3280922 "另開新視窗"){target="_blank"}）。

警方的宣導是「防盜三二一」：**不裝**（不從官方商店以外下載）、**不連**（取消不明 VPN）、**不開**（不替來源不明的 App 開無障礙權限）。要注意，警方說的是「來源不明的 App」，並沒有叫大家把所有無障礙服務關掉。

同一時期，11 月 3 日永豐銀行也發生 418 人、約 4,176 萬元的異常轉帳，但成因是網銀外部供應商的程式瑕疵與安全設定漏洞（[工商時報](https://www.ctee.com.tw/news/20261130701122-430301 "另開新視窗"){target="_blank"}），和短劇 App 是不同事件。不過兩件事一起推高了這波防詐壓力。

## Richart 怎麼擋：有條件封鎖

Richart 只在兩個條件**同時**成立時才擋：App 來自官方商店以外，**而且**拿到太多權限。

PTT 上有人回報（使用者回報，[PTT Bank_Service](https://www.ptt.cc/bbs/Bank_Service/M.1795676954.A.AC3.html "另開新視窗"){target="_blank"}），Richart 跳出的提示是：

> 系統偵測到您的行動裝置有安裝來自非手機官方商店授權的應用程式，且該程式獲得了過多權限(如無障礙服務、遠端控制、螢幕共享等)為保障您的帳戶安全，暫不開放此裝置登入Richart。請調整相關權限或移除該應用程式後再重新開啟Richart

台新在 11 月 30 日回覆 Google Play 評論時證實：「為提升帳戶及交易安全，Richart App 新版針對已安裝非官方商店下載的軟體且啟用無障礙服務權限之情形，限制登入使用。」回覆中舉的例子是遠端控制、螢幕共享、螢幕錄製、自動化操作這類工具（[Google Play：Richart](https://play.google.com/store/apps/details?id=tw.com.taishinbank.richart&hl=zh_TW "另開新視窗"){target="_blank"}）。除了這則回覆，台新官網 10、11 月的公告列表沒有提到這件事。

PTT 那篇的細節：

- 原 po 只裝了通話錄音 App Cube ACR 的「小幫手」，就被擋。把小幫手的無障礙權限關掉後就能登入。
- Cube ACR 官方說明：Google Play 政策不讓錄音 App 使用無障礙服務，所以小幫手只能從商店外安裝（[Cube ACR](https://cubeacr.app/helper.html "另開新視窗"){target="_blank" lang="en"}）。這剛好同時符合 Richart 的兩個條件。
- 有裝 AdGuard、QooApp 等商店外 App、但沒開無障礙權限的人，不受影響。

**TalkBack 會被擋嗎？** TalkBack 是 Google 從 Play 商店發布的，照台新說的條件不會被擋。但目前沒有人公開實測，這一點是推論。

**還不清楚的地方**：台新沒說哪些算「官方商店」。三星 Galaxy Store、華為 AppGallery，還有 F-Droid 上的開源輔助工具會不會被擋，要實測才知道。

## 台灣行動支付怎麼擋：全面封鎖

台灣行動支付只要偵測到任何無障礙服務開著，就關閉 App，不管服務是從哪裡安裝的，也不告訴使用者是哪一個服務觸發的。

Google Play 上的更新說明只寫「效能優化」與即享券商品，沒有提到新的偵測。多則評論引用的提示是「偵測到開啟無障礙功能，即將自動關閉」。

使用者回報（PTT 與 Google Play 評論）：

| 日期 | 回報內容 | 來源 |
|---|---|---|
| 11/30 | 防毒軟體的即時防護也要關掉；Sony 遊戲控制器、浮動選單等都會觸發 | PTT MobilePay |
| 11/29 | 同一支手機開 Richart 沒事，台灣行動支付開不起來；桌面 App、趨勢科技防毒、密碼管理器都受影響 | [PTT MobilePay：台灣行動支付禁掉無障礙](https://www.ptt.cc/bbs/MobilePay/M.1795949846.A.907.html "另開新視窗"){target="_blank"} |
| 11/28–29 | 已經關掉所有無障礙功能，還是顯示偵測到並閃退（疑似誤判） | Google Play 評論 |
| 11/28 | App 不說是哪個服務觸發，只能自己一個一個關掉試 | Google Play 評論 |
| 11/27 | 視障使用者：開 TalkBack 就閃退 | Google Play 評論 |

**官方回應：沒有。** 官網 11 月的系統公告只有維護通知，以及 12 月起不支援 Android 9 以下手機（[台灣行動支付：系統公告](https://www.twmp.com.tw/News_System "另開新視窗"){target="_blank"}）。Play 評論區 10、11 月也沒有任何開發者回覆。

PTT 有人分享暫時的解法：在「無障礙功能捷徑」設定手勢，付款前關掉、付完再打開（[PTT MobilePay：暫時解方](https://www.ptt.cc/bbs/MobilePay/M.1796021454.A.F11.html "另開新視窗"){target="_blank"}）。但對全盲的使用者來說，關掉 TalkBack 之後就沒辦法操作手機了，這個解法根本不成立。

## 其他銀行怎麼做

目前只有台灣行動支付是「有無障礙服務就擋」。其他銀行公開的措施，多半是偵測 Root、模擬器、惡意程式，或保護畫面，沒有提到無障礙服務。

| App | 偵測與處置 | 和無障礙服務的關係 | 來源類型 |
|---|---|---|---|
| 台灣行動支付 | 偵測到無障礙服務就關閉 App | 全面封鎖，包括 TalkBack | 使用者回報 |
| Richart | 商店外 App 加上過多權限，就限制登入 | 有條件封鎖 | 官方 |
| Richart Life | 偵測到語音輔助時，詢問要不要進金融友善專區 | 導向友善版，不封鎖 | 使用者回報、官方回覆 |
| 中信銀行 | 重要頁面加畫面防護，裝置綁定異常時限制操作 | 沒提到 | 媒體 |
| 兆豐銀行 | 偵測裝置環境，依風險暫時限制部分功能 | 沒提到 | 媒體 |
| 第一銀行 | 偵測模擬器與 Root 工具，直接關閉 App | 沒提到 | 媒體 |
| 華南銀行 | 行動資安防護軟體，偵測破解與惡意程式 | 沒提到 | 媒體 |
| 合庫銀行 | 偵測到異常後限制非約定轉帳 | 沒提到 | 媒體 |

來源：中信見[中央社](https://www.cna.com.tw/news/afe/202611200257.aspx "另開新視窗"){target="_blank"}，兆豐、一銀、華南、合庫見[工商時報](https://www.ctee.com.tw/news/20261130700135-439901 "另開新視窗"){target="_blank"}，Richart Life 見 [Google Play](https://play.google.com/store/apps/details?id=tw.com.taishinbank.ccapp&hl=zh_TW "另開新視窗"){target="_blank"}。PTT 推文另外提到匯豐也會擋 Cube ACR，我沒有查證。

Richart Life 的做法很值得一提：同一家銀行早就會偵測語音輔助，但拿來「提供另一個版本」，而不是封鎖。不過也有使用者抱怨每次登入都會跳出詢問、沒辦法關掉。Richart 官網也寫著：「若有APP無障礙功能需求之客戶，請至台新銀行行動銀行金融友善專區進行交易」（[Richart 登入頁](https://richart.tw/WebBank/users/login?lang=zh-tw "另開新視窗"){target="_blank"}）。

## 時間軸

| 日期（2026） | 事件 | 來源類型 |
|---|---|---|
| 9 月起 | 165 陸續接到反映，假短劇 App 盜轉開始 | 官方 |
| 11/3–11/18 | 永豐、華南、北富銀陸續發生異常轉帳（與短劇 App 是不同事件） | 媒體 |
| 11/20 | 中信銀宣布強化重要頁面的畫面防護 | 媒體 |
| 11/25 | Richart Android 版更新 | 官方（商店頁） |
| 11/26 | 刑事局公布假追劇 App 手法；金管會說明 8 家銀行通報 | 官方、媒體 |
| 11/26 | PTT 回報 Richart 擋下 Cube ACR 小幫手 | 使用者回報 |
| 11/26 | 金管會公布 117 年公平待客評核，把改善身心障礙者數位落差列為加分項目 | 官方 |
| 11/27 | 台灣行動支付 Android 版更新；視障使用者回報開 TalkBack 就閃退 | 官方（商店頁）、使用者回報 |
| 11/29 | PTT 發文「台灣行動支付禁掉無障礙」 | 使用者回報 |
| 11/30 | 台新在 Google Play 證實 Richart 的封鎖條件 | 官方 |
| 11/30 | 立法院財政委員會：立委建議銀行 App 偵測「無障礙輔助套件是否開啟」 | 媒體 |

## 主管機關與立法院的方向

**金管會**的主軸是「OTP 退場、改用生物辨識」，沒有要求銀行封鎖無障礙服務：

- 11/26 記者會：責任歸屬看個案，有爭議可以向金融消費評議中心申請評議；已請銀行公會研議銀行端可以再加強的防護（[鉅亨網](https://news.cnyes.com/news/id/6673049 "另開新視窗"){target="_blank"}）。
- 11/30 立法院專題報告：朝更高階的數位身分認證推動，八大公股行庫率先改用臉部或指紋辨識（[中央社](https://cna.com.tw/news/afe/202611300069.aspx "另開新視窗"){target="_blank"}、[工商時報](https://www.ctee.com.tw/news/20261130701122-430301 "另開新視窗"){target="_blank"}）。
- 銀行局長童政彰回應「學新加坡、主動偵測高風險 App」時表示，這有技術難度，也涉及要取得客戶的隱私授權（[工商時報](https://www.ctee.com.tw/news/20261130700878-430301 "另開新視窗"){target="_blank"}）。他也提到，改用生物辨識後，低階手機的使用者可能沒辦法用。各家報導都沒有提到身心障礙者。

**立法院**：11/30 財政委員會上，多位立委提出五項建議，第四項是「全面落實交易前終端環境安全檢測」。原文寫銀行 App「理應能輕易地偵測出運行環境是否安全（例如無障礙輔助套件是否開啟、是否獲授權截圖等）」，並主張把它列為交易前必備的條件（[中時](https://www.chinatimes.com/realtimenews/20261130002176-260410 "另開新視窗"){target="_blank"}）。

這是我最擔心的一點。如果這項建議照字面落實，等於把台灣行動支付的做法推到所有銀行。但「偵測」不等於「封鎖」，該偵測的是「不是輔助工具的無障礙服務」。

## 國外怎麼做

新加坡的銀行 2023 年就開始擋「側載加上無障礙權限」的組合，和 Richart 的做法接近。我沒有找到國外銀行像台灣行動支付這樣，封鎖所有無障礙服務的例子。

| 地區與對象 | 時間 | 做法 | 來源 |
|---|---|---|---|
| 新加坡 DBS、UOB、OCBC、Citi | 2023 年 8–10 月 | 偵測到帶有風險權限（包括無障礙權限）的側載 App，就限制使用 | [Mothership](https://mothership.sg/2023/09/dbs-uob-restrict-access-malware/ "另開新視窗"){target="_blank"} |
| Google Play Protect（新加坡試行） | 2024 年 2 月 | 安裝時就擋下濫用敏感權限的側載 App | [TechCrunch](https://techcrunch.com/2024/02/07/google-starts-blocking-users-from-sideloading-certain-apps-in-singapore/ "另開新視窗"){target="_blank"} |
| 英國 HSBC | 2026 年 1 月 | 從 F-Droid 安裝 Bitwarden 的使用者被鎖在 App 外 | [The Register](https://www.theregister.com/2026/01/07/hsbc_bitwarden_sideloaded/ "另開新視窗"){target="_blank"} |

兩個值得注意的地方：

- DBS 強調它的工具「[does not access users' phone content]{lang="en"}」（不讀取使用者手機的內容），偵測的是已知惡意程式的行為特徵或側載 App。這可以回應「涉及隱私授權」的擔心。
- HSBC 的例子說明，只看「商店來源」也會誤傷。F-Droid 是正當的開源商店，而不少開源輔助工具只在 F-Droid 上架。

## 技術上有更好的做法嗎

有。Android 已經有官方機制，可以擋惡意程式、但不擋 TalkBack。所以全面封鎖是一種選擇，不是技術上不得不這麼做。

### App 分得出 TalkBack 和其他 App

`AccessibilityManager.getEnabledAccessibilityServiceList()` 會列出目前開著的每一個無障礙服務（[Android 開發者文件](https://developer.android.com/reference/android/view/accessibility/AccessibilityManager "另開新視窗"){target="_blank" lang="en"}）。App 拿得到清單，也就分得出哪個是 TalkBack。

iOS 沒有第三方無障礙服務，App 只能查到 VoiceOver 等系統功能有沒有開（[Apple：isVoiceOverRunning](https://developer.apple.com/documentation/uikit/uiaccessibility/isvoiceoverrunning "另開新視窗"){target="_blank" lang="en"}）。目前沒有看到 iPhone 被擋的回報。

### 平台已經有「輔助工具」的身分標記

- **`isAccessibilityTool`**：Google Play 規定，只有「為身心障礙者設計」的服務，才能宣告自己是輔助工具，例如螢幕閱讀器、切換控制、語音輸入、點字系統。防毒、自動化工具、密碼管理器、桌面 App 都不算（[Google Play 政策](https://support.google.com/googleplay/android-developer/answer/10964491 "另開新視窗"){target="_blank"}）。
- **受限制的設定**：Android 13 起，從商店外安裝的 App 要開無障礙權限，會先被系統擋下來，使用者要自己手動解除（[Google 說明：受限制的設定](https://support.google.com/android/answer/12623953?hl=zh-Hant "另開新視窗"){target="_blank"}）。假短劇 App「反覆跳出教學畫面」，就是在引導使用者繞過這一關。

所以銀行 App 可以只放行有宣告 `isAccessibilityTool` 的服務。以下是示意寫法（`isAccessibilityTool()` 需要 API 34 以上）：

```kotlin
val am = getSystemService(AccessibilityManager::class.java)
val suspicious = am
    .getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK)
    .filterNot { it.isAccessibilityTool } // TalkBack 這類輔助工具會被放行

if (suspicious.isNotEmpty()) {
    // 告訴使用者是哪個 App，並限制高風險交易，而不是直接關閉整個 App
}
```

### 敏感畫面直接拒絕非輔助工具

Google 在 2025 年 12 月的公告中介紹 `accessibilityDataSensitive`：把轉帳、輸入密碼這類畫面標成敏感，沒有宣告 `isAccessibilityTool` 的服務就讀不到、也操作不了這些畫面。Google 說這「[without impacting users' experience of legitimate accessibility tools]{lang="en"}」（不影響正當輔助工具的使用體驗），Revolut 的工程師也表示，他們會逐步改用這個官方 API（[Android Developers Blog](https://developer.android.com/blog/posts/enhancing-android-security-stop-malware-from-snooping-on-your-app-data?hl=en "另開新視窗"){target="_blank" lang="en"}）。

```xml
<EditText
    android:id="@+id/transfer_amount"
    android:accessibilityDataSensitive="yes" />
```

這個做法要較新的 Android 版本才有效，舊手機還是需要其他手段搭配。

### 幾種做法的比較

| 做法 | 擋得住假短劇 App？ | 會擋到 TalkBack？ |
|---|---|---|
| 有無障礙服務就封鎖（台灣行動支付） | 擋得住 | 會，視障者完全無法使用 |
| 商店外 App 加過多權限才擋（Richart、新加坡銀行） | 擋得住主要手法 | 不會；但只在 F-Droid 等商店上架的輔助工具可能被誤傷 |
| 只放行宣告 `isAccessibilityTool` 的服務 | 擋得住沒宣告的；亂宣告的會被 Play 審核擋下 | 不會 |
| 敏感畫面設 `accessibilityDataSensitive` | 惡意服務讀不到、也操作不了敏感畫面 | 不會 |

## 法規怎麼說

最直接相關的是銀行公會的《銀行業金融友善服務準則》（113 年修正，金管會 113 年 9 月 16 日函洽悉，[銀行公會](https://www.ba.org.tw/accessibilityNotice/details?id=2 "另開新視窗"){target="_blank"}）：

- **第 2 條**：要「透過通用設計概念或輔助科技，並根據具體需要進行合理調整，提供適當、平等之友善服務措施」，並且「不得有歧視性之行為」。
- **第 7 條**：入口網站應取得無障礙標章，另「在兼顧資訊安全及消費者權益下提供主要的電子銀行服務」。

第 7 條的「兼顧」很關鍵：規範早就預見資安和無障礙之間的拉扯，給的答案是兩者兼顧，不是二選一。

其他相關規範：

| 依據 | 重點 | 拘束對象 |
|---|---|---|
| 金融服務業公平待客原則 | 111 年加入「友善服務原則」，銀行業的具體內容引用上面的準則 | 金融服務業 |
| 金管會 117 年公平待客評核（2026/11/26 公布） | 把改善高齡及身心障礙者數位落差的措施列為加分項目 | 受評的金融業者 |
| 身心障礙者權益保障法第 16 條 | 公共設施場所營運者不得使身心障礙者無法公平使用設施、設備或享有權利 | 是否包括 App 有解釋空間 |
| 身心障礙者權利公約施行法第 2 條 | 公約的規定具有國內法律效力 | 政府 |
| CRPD 第 9 條第 2 項 b 款 | 政府要確保向公眾提供服務的民間業者，顧及各方面的無障礙 | 政府要確保民間業者做到 |

我不會說這兩家「違法」。身權法第 52-2 條的無障礙檢測只管政府機關和學校網站；第 16 條是否包括 App 還沒有定論；銀行公會準則是自律規範。台灣行動支付是由金融機構與結算機構合組的公司，是否受銀行公會準則約束，我也還沒查到答案。

但同一週，金管會才把「改善身心障礙者數位落差」列為公平待客的加分項目，而台灣行動支付的做法正好相反。

## 可能牽連的影響

以下是我的推論，每點都寫出根據。

**對身心障礙者**

1. **全盲者無法使用台灣行動支付**：關掉 TalkBack 就沒辦法操作手機，「用前關、用後開」對他們不成立。轉帳、繳稅、無卡提款這些功能都跟著用不了。
2. **不只視障者**：切換控制、語音控制、自動點擊、手勢工具的使用者也會被擋。肢體障礙或手部不便的人同樣受影響。
3. **「請改用友善版」不等於平等**：友善版和一般版的功能是否一樣，需要逐項比對。

**對一般使用者**

4. **防毒軟體被迫關掉**：PTT 上有人回報台灣行動支付要求關掉防毒軟體的無障礙服務，反而削弱防詐能力。
5. **使用者被訓練去「開開關關」無障礙設定**：大家反而更熟悉這個入口，跟警方「不開」的宣導方向相反。
6. **誤判又不透明**：關掉全部服務還是被擋，App 也不說是哪個服務觸發的。

**對金融業與主管機關**

7. **骨牌效應**：立委的建議、「學新加坡」的聲浪，加上台灣行動支付的前例，可能讓其他 App 選擇最省事的全面封鎖。
8. **和公平待客評核衝突**：一邊把身心障礙者數位落差列為加分項目，一邊有支付 App 擋 TalkBack，之後可能會引發申訴。
9. **無障礙設計白做**：介面再怎麼符合無障礙規範，安全層一封鎖，全部失效。

**對開發者與輔助科技業者**

10. **不在 Play 上架的輔助工具容易被誤傷**：F-Droid 上的開源工具、點字顯示器的驅動程式、手機廠商內建的工具，都可能碰到 Richart 這類規則。
11. **技術上有路可以走**：輔助工具正確宣告 `isAccessibilityTool`，金融 App 在敏感畫面用 `accessibilityDataSensitive`。

## 結論

無障礙權限確實被惡意程式濫用，銀行要防，這點沒有問題。但 Android 早就提供分辨「真正的輔助工具」和「其他 App」的方法，Richart 和新加坡的銀行也證明可以只擋高風險組合。把所有無障礙服務一起關掉，是最省事的做法，代價卻是讓最需要輔助工具的人完全無法使用。

**給業者**

- 偵測時放行有宣告 `isAccessibilityTool` 的服務。
- 被擋的時候，告訴使用者是哪個 App 觸發的。
- 改成限制高風險交易，而不是關閉整個 App。
- 改版前，先請視障者實際測試。

**給主管機關**

- 銀行公會正在研議的新規範，應該寫明「不得封鎖合法的輔助工具」，並請身障團體參與討論。

**給使用者**

- 被擋的時候向業者申訴。對處理結果不滿意，可以再向金融消費評議中心申請評議，但要先向業者申訴過才能申請（[數位時代](https://www.bnext.com.tw/article/93148 "另開新視窗"){target="_blank"}）。

## 延伸閱讀

- [全球網頁無障礙制度設計](/blog/a11y-world-rules/)
- [誰在做無障礙、又做到哪一級？臺灣民間團體無障礙標章 608 筆分析](/blog/civil-group-a11y-badge/)

## 相關連結

**官方**

- [內政部：刑事局「假追劇 App 藏木馬」新聞稿（2026/11/26）](https://www.moi.gov.tw/News_Content.aspx?n=4&s=343530 "另開新視窗"){target="_blank"}
- [金管會：117 年公平待客原則評核機制（2026/11/26）](https://www.fsc.gov.tw/ch/home.jsp?id=96&parentpath=0,2&mcustomize=news_view.jsp&dataserno=202611260002&dtable=News "另開新視窗"){target="_blank"}
- [Google Play：Richart（含台新 11/30 回覆）](https://play.google.com/store/apps/details?id=tw.com.taishinbank.richart&hl=zh_TW "另開新視窗"){target="_blank"}
- [Google Play：Richart Life](https://play.google.com/store/apps/details?id=tw.com.taishinbank.ccapp&hl=zh_TW "另開新視窗"){target="_blank"}
- [Google Play：台灣行動支付](https://play.google.com/store/apps/details?id=tw.com.twmp.twhcewallet&hl=zh_TW "另開新視窗"){target="_blank"}
- [台灣行動支付：關於我們](https://www.twmp.com.tw/About "另開新視窗"){target="_blank"}
- [台灣行動支付：系統公告](https://www.twmp.com.tw/News_System "另開新視窗"){target="_blank"}
- [台新銀行：重要公告](https://www.taishinbank.com.tw/TSB/personal/common/important-notice/ "另開新視窗"){target="_blank"}
- [Richart 登入頁](https://richart.tw/WebBank/users/login?lang=zh-tw "另開新視窗"){target="_blank"}
- [Cube ACR Helper installation](https://cubeacr.app/helper.html "另開新視窗"){target="_blank" lang="en"}

**使用者回報**

- [PTT Bank_Service：Richart 封鎖 APK（11/26）](https://www.ptt.cc/bbs/Bank_Service/M.1795676954.A.AC3.html "另開新視窗"){target="_blank"}
- [PTT MobilePay：台灣行動支付禁掉無障礙（11/29）](https://www.ptt.cc/bbs/MobilePay/M.1795949846.A.907.html "另開新視窗"){target="_blank"}
- [PTT MobilePay：禁止無障礙功能 App 的暫時解方（11/30）](https://www.ptt.cc/bbs/MobilePay/M.1796021454.A.F11.html "另開新視窗"){target="_blank"}

**媒體報導**

- [數位時代：紅果、黃果假追劇 App 如何偷走存款（2026/11/27）](https://www.bnext.com.tw/article/93244/fake-short-drama-app-banking-fraud "另開新視窗"){target="_blank"}
- [數位時代：永豐、北富銀、華南異常轉帳（2026/11/19）](https://www.bnext.com.tw/article/93124 "另開新視窗"){target="_blank"}
- [數位時代：信用卡被盜刷怎麼辦（2026/11/25）](https://www.bnext.com.tw/article/93148 "另開新視窗"){target="_blank"}
- [中央社：8 家銀行通報、182 萬元（2026/11/26）](https://www.cna.com.tw/news/afe/202611260264.aspx "另開新視窗"){target="_blank"}
- [中央社：中信銀防護措施（2026/11/20）](https://www.cna.com.tw/news/afe/202611200257.aspx "另開新視窗"){target="_blank"}
- [中央社：金管會檢討 OTP（2026/11/30）](https://cna.com.tw/news/afe/202611300069.aspx "另開新視窗"){target="_blank"}
- [中時：假短劇 App 引爆跨行盜轉、立委五項建議（2026/11/30）](https://www.chinatimes.com/realtimenews/20261130002176-260410 "另開新視窗"){target="_blank"}
- [工商時報：童政彰談防詐三大方向（2026/11/30）](https://www.ctee.com.tw/news/20261130700878-430301 "另開新視窗"){target="_blank"}
- [工商時報：八大公股行庫率先推動生物辨識（2026/11/30）](https://www.ctee.com.tw/news/20261130701122-430301 "另開新視窗"){target="_blank"}
- [工商時報：公股銀全面嚴控（2026/11/30）](https://www.ctee.com.tw/news/20261130700135-439901 "另開新視窗"){target="_blank"}
- [ETtoday：OTP 簡訊驗證朝全面退場（2026/11/30）](https://finance.ettoday.net/news/3280922 "另開新視窗"){target="_blank"}
- [經濟日報：18 家銀行用戶遭盜轉 1,742 萬（2026/11/26）](https://money.udn.com/money/story/5613/9903173 "另開新視窗"){target="_blank"}
- [鉅亨網：波及 22 家金融機構（2026/11/26）](https://news.cnyes.com/news/id/6673049 "另開新視窗"){target="_blank"}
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
- [身心障礙者權利公約施行法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050194 "另開新視窗"){target="_blank"}
- [UN DESA: CRPD Article 9 – Accessibility](https://social.desa.un.org/issues/disability/crpd/article-9-accessibility "另開新視窗"){target="_blank" lang="en"}
