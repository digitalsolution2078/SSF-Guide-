# SSF Guide Nepal — Google Play publishing kit

Everything needed to put the Android app on Google Play. The app is a
**Trusted Web Activity**: it opens `https://ssf.digitalsolutionnepal.com`
full-screen, so content updates on the website reach the app instantly; a new
app version is needed only when this `android/` project changes.

Positioning: an **education app** that teaches people about Nepal's Social
Security Fund (SSF). Keep the listing about learning, calculators and guides.
The only "who we are" statement is the single independence/source line in the
full description — Google reviews apps about public schemes for misleading
claims, so that one line must stay.

| Item | Value |
| --- | --- |
| Package name (permanent — never change) | `com.digitalsolutionnepal.ssfguide` |
| App name | SSF Guide Nepal |
| Launcher label | SSF Guide |
| Category | Education |
| Tags (pick up to 5) | Education, Reference, Finance, Productivity |
| Default language | Nepali (ne-NP); add English (en-US) translation |
| Contact email | mail@digitalsolutionnepal.com |
| Phone | +977 9705433699 |
| Website | https://ssf.digitalsolutionnepal.com |
| Privacy policy | https://ssf.digitalsolutionnepal.com/privacy |
| Developer address | Digital Solution Pvt. Ltd., Balodaya Chowk, Birauta, Pokhara Metropolitan City-17, Gandaki, Nepal |
| Price | Free · no ads · no in-app purchases |

## 1. Store listing text

### App name (≤30)

```
SSF Guide Nepal
```

### Short description — Nepali (≤80)

```
सामाजिक सुरक्षा कोष (SSF) बारे सिक्नुहोस् — guide, calculator, AI सहायक, कोर्स
```

### Short description — English (≤80)

```
Learn Nepal's Social Security Fund: guides, calculators, AI help, free course
```

### Full description — Nepali (≤4000)

```
SSF Guide Nepal सामाजिक सुरक्षा कोष (SSF) बुझ्न चाहने सबैका लागि बनाइएको निःशुल्क शैक्षिक app हो। कर्मचारी, रोजगारदाता/HR, वैदेशिक रोजगारीमा रहेका र स्वरोजगार — सबैले सजिलो नेपाली भाषामा योजना, योगदान, सुविधा र दाबी प्रक्रिया सिक्न सक्नुहुन्छ।

📘 सिक्नुहोस्
• औषधि उपचार, मातृत्व, दुर्घटना तथा अशक्तता, आश्रित परिवार र वृद्धावस्था योजनाका सरल guide
• कागजात checklist (टिक गर्दै तयारी गर्न मिल्ने)
• धेरै सोधिने प्रश्नहरू (FAQ)
• निःशुल्क भिडियो कोर्स: "Social Security Fund (SSF) Full Course 2026" — अध्यायअनुसार पाठ र प्रगति ट्र्याकिङ

🧮 हिसाब गर्नुहोस्
• योगदान calculator — कर्मचारी र रोजगारदाताको हिस्सा
• पेन्सन अनुमान, take-home salary, आयकर, SIP र बचत योजना
• सबै हिसाब शैक्षिक अनुमान मात्र हुन्

🏥 खोज्नुहोस्
• SSF सँग सम्झौता भएका अस्पतालहरू — प्रदेश, जिल्ला वा नामबाट
• दाबी wizard: के भयो छान्नुहोस्, कहाँ जाने र के कागजात चाहिन्छ थाहा पाउनुहोस्

🤖 AI सहायक
• SSF सम्बन्धी प्रश्न नेपाली वा English मा सोध्नुहोस्
• उत्तर प्रमाणित ज्ञान-आधारमा आधारित, स्रोतसहित
• गलत वा अनुचित लागेको उत्तर app भित्रैबाट "रिपोर्ट गर्नुहोस्" थिचेर पठाउन सकिन्छ

🔔 अन्य
• नयाँ सूचना र नियम परिवर्तनको notification (चाहेमा मात्र)
• नेपाली र English दुवै भाषा
• Login आवश्यक छैन, विज्ञापन छैन

ℹ️ यो Digital Solution Pvt. Ltd. द्वारा बनाइएको स्वतन्त्र शैक्षिक app हो — सामाजिक सुरक्षा कोषसँग आबद्ध छैन। आधिकारिक जानकारीको स्रोत: ssf.gov.np

सम्पर्क: mail@digitalsolutionnepal.com · +977 9705433699
```

### Full description — English (≤4000)

```
SSF Guide Nepal is a free educational app for anyone who wants to understand Nepal's Social Security Fund (SSF). Employees, employers/HR, migrant workers and the self-employed can learn about schemes, contributions, benefits and the claim process in simple Nepali or English.

📘 Learn
• Plain-language guides to the medical, maternity, accident & disability, dependent family and old-age schemes
• Document checklists you can tick off as you prepare
• Frequently asked questions
• Free video course: "Social Security Fund (SSF) Full Course 2026" — lessons by chapter with progress tracking

🧮 Calculate
• Contribution calculator — employee and employer share
• Pension estimates, take-home salary, income tax, SIP and savings planners
• All results are educational estimates only

🏥 Find
• Hospitals with an SSF agreement — search by province, district or name
• Claim wizard: pick what happened and see where to go and which documents you need

🤖 AI assistant
• Ask SSF questions in Nepali or English
• Answers grounded in a verified knowledge base, with sources
• Flag any wrong or inappropriate answer right inside the app with "Report"

🔔 Also
• Optional notifications about new notices and rule changes
• Nepali and English
• No login, no ads

ℹ️ An independent educational app by Digital Solution Pvt. Ltd. — not affiliated with the Social Security Fund. Official source of information: ssf.gov.np

Contact: mail@digitalsolutionnepal.com · +977 9705433699
```

## 2. Graphics (in `android/store/`)

| Asset | File | Spec |
| --- | --- | --- |
| App icon | `play-icon-512.png` | 512×512 PNG, no transparency needed |
| Feature graphic | `feature-graphic-1024x500.png` | 1024×500 |
| Phone screenshots | `screenshots/1-home.png` … `6-faq.png` | 1080×1920 (9:16), Nepali UI |

Screenshots were taken from the live production build with pop-ups dismissed,
exactly as the app shows them. Retake them after big design changes
(Playwright, 360×640 viewport, deviceScaleFactor 3, locale `ne-NP`). Optional:
7-inch / 10-inch tablet screenshots — only if you want the app featured on
tablets.

## 3. App content declarations (Play Console → Policy → App content)

**Privacy policy** — `https://ssf.digitalsolutionnepal.com/privacy` (already
mentions the Android app, AI chat storage and AI answer reports).

**Ads** — No, the app does not contain ads.

**App access** — All functionality is available without special access (no
login). Admin pages are not part of the app experience.

**Content rating** (IARC questionnaire) — Category: *Reference, News, or
Educational*. Answer **No** to violence, sexuality, language, controlled
substances, gambling. User interaction: **No** user-to-user communication or
sharing between users; the AI assistant is not a user-to-user feature.
Expected rating: Everyone / 3+.

**Target audience and content** — Age groups **18 and over** only. The app is
about employment benefits and is not designed for children. "Could the app
unintentionally appeal to children?" → No.

**News app** — No.

**COVID-19 contact tracing/status** — No.

**Government apps** — No. (It is not developed by or on behalf of a
government.)

**Financial features** — The calculators (contribution, pension, SIP, loan
EMI) are informational only. Choose **"My app doesn't provide any financial
features"**. If the form later asks specifically about calculators, select
the informational/educational option; the app offers no loans, payments,
investments, banking, insurance sales or crypto.

**Health apps** — The app lists hospitals and explains medical-scheme
benefits but gives no medical advice and does not touch health data. If asked,
choose: *not a health app* (or "Health & fitness info — educational
reference" if the form insists on a category).

**Generative AI** — The app includes an AI assistant (Google Gemini via API).
In-app reporting is built in: every AI answer has a "रिपोर्ट गर्नुहोस् /
Report" link; reports land in **Admin → AI Answer Reports**. Review that queue
weekly and fix the source content.

### Data safety form

General answers:

* Does the app collect or share user data? **Yes** (collect). Shared with
  third parties? **No** — Gemini, the database host and Google Analytics act as
  service providers on our behalf, which Play does not count as sharing.
* Is all data encrypted in transit? **Yes** (HTTPS only).
* Can users request deletion? **Yes** — by email to
  mail@digitalsolutionnepal.com (state this in the form; optionally add a web
  page URL for deletion requests).
* Independent security review: No.

Data types to declare (all **collected**, **not shared**):

| Data type | Where it comes from | Optional? | Purposes |
| --- | --- | --- | --- |
| Personal info → Name | Help request / contact form | Optional | App functionality, Developer communications |
| Personal info → Phone number | Help request form | Optional | App functionality, Developer communications |
| Personal info → Email address | Help request form (optional field) | Optional | App functionality, Developer communications, Marketing (only with the marketing tick-box) |
| Personal info → Address | District and current country typed in the help form | Optional | App functionality |
| App activity → Other user-generated content | AI questions kept when unanswered; AI answer reports and notes; free-text issue description in the help form | Optional | App functionality |
| App activity → App interactions | Google Analytics page views/events | Collected automatically | Analytics |
| Device or other IDs | Analytics client ID; web-push subscription for notifications | Analytics: automatic; Push: optional | Analytics; App functionality |

Not collected: precise or approximate **location** (the "near me" hospital
search runs only on the phone and is never sent to the server), contacts,
photos/files, health data, financial info, SMS, audio, calendar.

If Google Analytics stays switched off (`NEXT_PUBLIC_GA_ID=off`) you may drop
the "App interactions" row and the analytics part of "Device or other IDs".
Note: the current Content-Security-Policy in `next.config.ts` allows only
`connect-src 'self'` / `script-src 'self'`, which blocks Google Analytics on
the live site. Either allow the GA hosts in the CSP or switch GA off — and
keep this form matching what actually happens.

## 4. Developer account and release steps

1. **Account type.** An **Organization** developer account (Digital Solution
   Pvt. Ltd.) needs a D-U-N-S number but skips the "12 testers for 14 days"
   closed-test rule that applies to new **Personal** accounts. Registration fee
   is a one-time USD 25. Verify the organisation's website
   (ssf.digitalsolutionnepal.com) in Play Console.
2. **Create the upload key** once, on your own computer (never commit it,
   never put it on the server, keep two offline backups):

   ```bash
   keytool -genkeypair -v -keystore ssf-guide-upload.jks -alias upload \
     -keyalg RSA -keysize 2048 -validity 10000
   ```

   Then create `android/keystore.properties` (git-ignored):

   ```properties
   storeFile=../ssf-guide-upload.jks
   storePassword=********
   keyAlias=upload
   keyPassword=********
   ```

   `storeFile` is resolved relative to `android/`.
3. **Build the bundle** (JDK 17+ and Android SDK 36 required):

   ```bash
   cd android
   ./gradlew bundleRelease
   # → app/build/outputs/bundle/release/app-release.aab
   ```
4. **Create the app** in Play Console (name SSF Guide Nepal, default language
   Nepali, App, Free), opt in to **Play App Signing** (default), fill in the
   store listing, graphics and every App content declaration above.
5. **Upload to Internal testing first**, install it from the Play link on a
   real phone and check: app opens full-screen with no browser address bar,
   Nepali/English switch, calculators, AI chat + Report link, hospital search,
   notifications permission prompt, offline page (turn on Airplane mode and
   open a new page).
6. **Digital Asset Links** — without this step the app shows a browser URL bar
   at the top:
   * Play Console → Test and release → App integrity → App signing → copy the
     **App signing key certificate SHA-256 fingerprint**.
   * On the VPS add it to `.env` (comma-separate several, e.g. also the upload
     key's fingerprint if you sideload test builds):

     ```env
     ANDROID_CERT_SHA256="AB:CD:…:EF"
     ```

     then `docker compose up -d` to restart the app container.
   * Check `https://ssf.digitalsolutionnepal.com/.well-known/assetlinks.json`
     shows the fingerprint, and verify with
     `https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://ssf.digitalsolutionnepal.com&relation=delegate_permission/common.handle_all_urls`.
   * Fully close and reopen the app: the URL bar should be gone.
7. **Promote to Production** (start with a staged rollout, e.g. 20 %). First
   reviews usually take a few days.

## 5. Updating the app later

* Release history and the 1.0.0 crash fix: see `android/CHANGELOG.md`.
* Before every upload, install the release build on a phone or emulator
  (`bundletool build-apks --mode=universal` on the signed `.aab`) and open it
  once. The build now fails if a component the library needs is missing from
  the manifest, but a launch test is still the real check.

* Website content, guides, calculators, AI answers → just deploy the website;
  no new app release needed.
* Changes inside `android/` (icon, colours, name, Android version targets) →
  bump `versionCode` by 1 (and `versionName`) in `android/app/build.gradle`,
  rebuild `bundleRelease`, upload a new release.
* Google raises the required `targetSdk` every year (API 36 / Android 16 is
  required for updates from 31 Aug 2026). Update `compileSdk`/`targetSdk` and
  `androidbrowserhelper` when Play Console warns.
* Keep the store listing honest: no claims of being "official", no government
  logos or emblem, and keep the independence/source line in the description.
