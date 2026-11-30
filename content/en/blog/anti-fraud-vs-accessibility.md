---
title: "When Anti-Fraud Locks Out Screen Readers: A Case from Taiwan"
description: "In late November 2026, some banking and payment apps in Taiwan started refusing to run when an Android accessibility service was on, in some cases including TalkBack. The trigger was malware that tricks people into granting accessibility permission and then drains their bank accounts. This post covers what happened, who it affects, and how apps can stop that malware without locking out the people who rely on assistive technology."
date: 2026-12-01
tags:
  - Accessibility
  - A11Y
  - Android
  - TalkBack
  - Security
category: accessibility
draft: false
---

> Up front: this post was researched with AI assistance, then checked and edited by me. Every claim links to a source, and I note whether it comes from an official statement, from user reports (forum posts, Google Play reviews) or from news coverage. Most sources are in Chinese. Information is as of November 30, 2026. **I haven't tested TalkBack on Android or VoiceOver on iPhone myself yet**; I'll add results once I have. Corrections welcome.

## What happened

In late November 2026, people in Taiwan found that some banking and payment apps would no longer open if an Android accessibility service was turned on. On November 27, a blind user left a Google Play review saying one payment app closed as soon as TalkBack was running, and asked how a visually impaired person was supposed to use the service at all.

This isn't really a story about one bank or one app. It's about a pattern I expect to see more of: **accessibility permissions are being abused by malware, and the quickest fix, blocking accessibility services, also blocks the people those services exist for.**

## Why accessibility services became the target

Android accessibility services can read what's on screen and act on the user's behalf. That's exactly what a screen reader, switch access or voice control needs. It's also exactly what malware wants.

The scam behind this wave, as described by Taiwan's Criminal Investigation Bureau ([Ministry of the Interior press release](https://www.moi.gov.tw/News_Content.aspx?n=4&s=343530 "Open new window"){target="_blank"}, in Chinese; summarized by [Business Next](https://www.bnext.com.tw/article/93244/fake-short-drama-app-banking-fraud "Open new window"){target="_blank"}, in Chinese):

1. Fake "short drama" streaming apps are spread as APK files through ads, websites and chat groups, outside the Play Store.
2. Once opened, they show a fake "Google Play update" screen, set up a VPN to cut off the phone's built-in protection, and quietly install a trojan with no app icon.
3. They keep showing tutorial screens that push the user to turn on the app's accessibility permission.
4. With that permission, the trojan hides behind an overlay and grants itself a dozen other permissions within seconds, then controls the phone remotely, logs keystrokes, and reads and deletes one-time passcode (OTP) text messages.

From September to November 21, police received over 100 cases, with losses of more than NT$17.4 million spread across 22 financial institutions.

The police advice was specific: don't install apps from outside official stores, and **don't grant accessibility permission to apps from unknown sources**. It did not tell people to turn off accessibility services altogether.

## Two very different responses

Within three days of each other, two apps shipped updates that took very different approaches.

**Narrow: block only the risky combination.** A digital bank app started refusing login when the phone had an app that was installed from outside an official store *and* held high-risk permissions such as accessibility, remote control or screen sharing. The bank confirmed the rule in a reply on Google Play ([Google Play: Richart](https://play.google.com/store/apps/details?id=tw.com.taishinbank.richart&hl=zh_TW "Open new window"){target="_blank"}). One forum user was blocked because of a call-recording helper app that can only be installed outside the Play Store, since Play policy doesn't allow recording apps to use accessibility services ([Cube ACR](https://cubeacr.app/helper.html "Open new window"){target="_blank"}). Turning off that one helper's permission fixed it.

**Broad: block any accessibility service.** A mobile payment app run by a consortium of Taiwanese financial institutions began closing itself whenever *any* accessibility service was on, with the message "accessibility detected, the app will close automatically" ([Google Play: Taiwan Pay](https://play.google.com/store/apps/details?id=tw.com.twmp.twhcewallet&hl=zh_TW "Open new window"){target="_blank"}). That included TalkBack, antivirus apps, launchers and password managers ([PTT forum thread](https://www.ptt.cc/bbs/MobilePay/M.1795949846.A.907.html "Open new window"){target="_blank"}, in Chinese). The app doesn't say which service triggered it, and some users were still blocked after turning everything off. As of November 30, there was no public statement about the change.

The workaround people shared was a shortcut to turn accessibility off before paying and back on afterwards ([PTT forum thread](https://www.ptt.cc/bbs/MobilePay/M.1796021454.A.F11.html "Open new window"){target="_blank"}, in Chinese). That works for someone using an accessibility service for convenience. It doesn't work for a blind person: once TalkBack is off, they can't operate the phone.

## Not just Taiwan, and the pressure is growing

Taiwan isn't the first place this has happened.

| Where | When | What | Source |
|---|---|---|---|
| Singapore: DBS, UOB, OCBC, Citi | Aug–Oct 2023 | Restricted access when a sideloaded app held risky permissions, including accessibility | [Mothership](https://mothership.sg/2023/09/dbs-uob-restrict-access-malware/ "Open new window"){target="_blank"} |
| Google Play Protect (pilot in Singapore) | Feb 2024 | Blocks installing sideloaded apps that request sensitive permissions | [TechCrunch](https://techcrunch.com/2024/02/07/google-starts-blocking-users-from-sideloading-certain-apps-in-singapore/ "Open new window"){target="_blank"} |
| UK: HSBC | Jan 2026 | Users who installed Bitwarden from F-Droid were locked out of the banking app | [The Register](https://www.theregister.com/2026/01/07/hsbc_bitwarden_sideloaded/ "Open new window"){target="_blank"} |

The Singapore approach is close to the "narrow" one above. I couldn't find another case where an app blocked every accessibility service. The HSBC case shows that even the narrow approach has a blind spot: F-Droid is a legitimate open-source store, and some open-source assistive tools are only published there.

What worries me more is where policy may go next. At a Legislative Yuan committee meeting on November 30, legislators proposed that banking apps should check, before every transaction, whether "accessibility add-ons are enabled" ([China Times](https://www.chinatimes.com/realtimenews/20261130002176-260410 "Open new window"){target="_blank"}, in Chinese). Read literally, that would push the broad approach onto every bank. Detecting accessibility services isn't the problem; what matters is what the app does once it detects one.

## Who gets hurt

These points are my own inference from the reports above.

- **Blind and low-vision users** lose the app entirely. Turning TalkBack off to pay isn't an option.
- **People with motor disabilities** who use switch access, voice control or auto-click tools are blocked too.
- **"Use the accessible version instead" isn't equal access** unless that version has the same features. Some banks point users with accessibility needs to a separate accessible service; whether it's equivalent has to be checked feature by feature.
- **Everyone's security can get worse.** Blocking antivirus apps that use accessibility removes a layer of protection, and teaching people to flip accessibility on and off makes that setting feel routine, which is the opposite of what the police are telling them.
- **Accessible design stops mattering.** An app can pass every accessibility audit and still be unusable if its security layer shuts it down.
- **Assistive tools outside the Play Store**, such as open-source tools, braille display drivers and manufacturer-bundled tools, are the most likely to be caught even by narrow rules.

## Better options already exist

Android already gives apps ways to stop this malware without blocking legitimate assistive technology. Blocking everything is a choice, not a technical necessity.

**Apps can tell TalkBack apart from other services.** `AccessibilityManager.getEnabledAccessibilityServiceList()` returns every enabled accessibility service ([Android Developers](https://developer.android.com/reference/android/view/accessibility/AccessibilityManager "Open new window"){target="_blank"}). (iOS has no third-party accessibility services; apps can only check whether system features like VoiceOver are on ([Apple](https://developer.apple.com/documentation/uikit/uiaccessibility/isvoiceoverrunning "Open new window"){target="_blank"}). I haven't seen reports of iPhones being blocked.)

**The platform already marks real assistive tools.** Google Play only lets services built to help people with disabilities, such as screen readers, switch access, voice input and braille, declare `isAccessibilityTool`. Antivirus, automation tools and password managers don't qualify ([Google Play policy](https://support.google.com/googleplay/android-developer/answer/10964491 "Open new window"){target="_blank"}). And since Android 13, sideloaded apps hit a "restricted setting" before they can get accessibility permission ([Google Help](https://support.google.com/android/answer/12623953 "Open new window"){target="_blank"}). The fake apps' repeated tutorials exist to walk users past that barrier.

So an app can allow services that declare `isAccessibilityTool` and treat the rest as suspicious. A sketch (requires API 34+):

```kotlin
val am = getSystemService(AccessibilityManager::class.java)
val suspicious = am
    .getEnabledAccessibilityServiceList(AccessibilityServiceInfo.FEEDBACK_ALL_MASK)
    .filterNot { it.isAccessibilityTool } // assistive tools like TalkBack pass

if (suspicious.isNotEmpty()) {
    // Name the app that triggered this and limit high-risk actions,
    // instead of closing the whole app.
}
```

**Sensitive screens can refuse non-assistive services.** `accessibilityDataSensitive` marks views like a transfer amount or password field as sensitive, so services that don't declare `isAccessibilityTool` can't read or act on them. Google says this works "without impacting users' experience of legitimate accessibility tools", and Revolut said it plans to move to this API ([Android Developers Blog](https://developer.android.com/blog/posts/enhancing-android-security-stop-malware-from-snooping-on-your-app-data "Open new window"){target="_blank"}). It needs a recent Android version, so older phones still need other measures.

```xml
<EditText
    android:id="@+id/transfer_amount"
    android:accessibilityDataSensitive="yes" />
```

| Approach | Stops this malware? | Blocks TalkBack? |
|---|---|---|
| Block any accessibility service | Yes | Yes |
| Block sideloaded apps with risky permissions | The main attack, yes | The rule only targets sideloaded apps; assistive tools published outside Play (e.g. F-Droid) may be caught |
| Allow only services that declare `isAccessibilityTool` | Yes for undeclared services; false declarations don't pass Play review | No |
| Mark sensitive views with `accessibilityDataSensitive` | Malware can't read or act on those views | No |

## What the rules say

- **The UN Convention on the Rights of Persons with Disabilities**, Article 9, asks states to ensure that private entities offering services to the public take into account all aspects of accessibility ([UN DESA](https://social.desa.un.org/issues/disability/crpd/article-9-accessibility "Open new window"){target="_blank"}).
- **The European Accessibility Act** covers consumer banking services and has applied since June 28, 2025. Its requirements include "providing identification methods, electronic signatures, security, and payment services which are perceivable, operable, understandable and robust" ([Directive (EU) 2019/882](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882 "Open new window"){target="_blank"}). In other words, security itself has to be accessible.
- **In Taiwan**, the Bankers Association's guideline on accessible financial services says banks should provide their main e-banking services "while balancing information security and consumer rights" ([Bankers Association](https://www.ba.org.tw/accessibilityNotice/details?id=2 "Open new window"){target="_blank"}, in Chinese), and should not discriminate. It's self-regulation, and whether it applies to the payment app is something I haven't confirmed.

I'm not claiming anyone broke the law. But the direction is consistent everywhere: security and accessibility are meant to be balanced, not traded off.

## Conclusion

Malware does abuse accessibility permissions, and financial apps need to defend against it. But Android already offers a way to tell real assistive tools from everything else, and the narrow approach shows you can target the risky combination instead. Blocking every accessibility service is the easiest fix, and the people who pay for it are the ones who need those services most.

If you build financial apps:

- Allow services that declare `isAccessibilityTool`.
- When you block something, tell the user which app triggered it.
- Limit high-risk transactions instead of closing the whole app.
- Test changes with blind and low-vision users before shipping.

If you work on policy: when rules require apps to "detect" accessibility services, spell out that legitimate assistive tools must not be blocked, and involve disability organizations in writing them.

## Further reading

- [Who Forces Websites to Be Accessible? A Comparison of Web Accessibility Regimes Across 16 Jurisdictions](/en/blog/a11y-world-rules/)

## Related links

**Official**

- [Ministry of the Interior: Criminal Investigation Bureau on fake drama apps (Nov 26, 2026, in Chinese)](https://www.moi.gov.tw/News_Content.aspx?n=4&s=343530 "Open new window"){target="_blank"}
- [Google Play: Richart (including the bank's Nov 30 reply)](https://play.google.com/store/apps/details?id=tw.com.taishinbank.richart&hl=zh_TW "Open new window"){target="_blank"}
- [Google Play: Taiwan Pay](https://play.google.com/store/apps/details?id=tw.com.twmp.twhcewallet&hl=zh_TW "Open new window"){target="_blank"}
- [Cube ACR Helper installation](https://cubeacr.app/helper.html "Open new window"){target="_blank"}

**User reports**

- [PTT MobilePay: payment app blocks accessibility (Nov 29, in Chinese)](https://www.ptt.cc/bbs/MobilePay/M.1795949846.A.907.html "Open new window"){target="_blank"}
- [PTT MobilePay: temporary workaround (Nov 30, in Chinese)](https://www.ptt.cc/bbs/MobilePay/M.1796021454.A.F11.html "Open new window"){target="_blank"}

**News**

- [Business Next: how fake drama apps steal savings (Nov 27, 2026, in Chinese)](https://www.bnext.com.tw/article/93244/fake-short-drama-app-banking-fraud "Open new window"){target="_blank"}
- [China Times: legislators' five proposals (Nov 30, 2026, in Chinese)](https://www.chinatimes.com/realtimenews/20261130002176-260410 "Open new window"){target="_blank"}
- [Mothership: DBS, UOB restrict access over malware (Sep 26, 2023)](https://mothership.sg/2023/09/dbs-uob-restrict-access-malware/ "Open new window"){target="_blank"}
- [TechCrunch: Google starts blocking sideloading of certain apps in Singapore (Feb 7, 2024)](https://techcrunch.com/2024/02/07/google-starts-blocking-users-from-sideloading-certain-apps-in-singapore/ "Open new window"){target="_blank"}
- [The Register: HSBC and sideloaded Bitwarden (Jan 7, 2026)](https://www.theregister.com/2026/01/07/hsbc_bitwarden_sideloaded/ "Open new window"){target="_blank"}

**Technical**

- [Android Developers: AccessibilityManager](https://developer.android.com/reference/android/view/accessibility/AccessibilityManager "Open new window"){target="_blank"}
- [Android Developers Blog: Stop malware from snooping on your app data (Dec 11, 2025)](https://developer.android.com/blog/posts/enhancing-android-security-stop-malware-from-snooping-on-your-app-data "Open new window"){target="_blank"}
- [Google Play policy: use of the AccessibilityService API](https://support.google.com/googleplay/android-developer/answer/10964491 "Open new window"){target="_blank"}
- [Google Help: restricted settings](https://support.google.com/android/answer/12623953 "Open new window"){target="_blank"}
- [Apple Developer: isVoiceOverRunning](https://developer.apple.com/documentation/uikit/uiaccessibility/isvoiceoverrunning "Open new window"){target="_blank"}

**Rules**

- [UN DESA: CRPD Article 9 – Accessibility](https://social.desa.un.org/issues/disability/crpd/article-9-accessibility "Open new window"){target="_blank"}
- [Directive (EU) 2019/882 (European Accessibility Act)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882 "Open new window"){target="_blank"}
- [Bankers Association of the Republic of China: guideline on accessible financial services (in Chinese)](https://www.ba.org.tw/accessibilityNotice/details?id=2 "Open new window"){target="_blank"}
