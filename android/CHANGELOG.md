# SSF Guide Nepal — Android changelog

## 1.0.1 (versionCode 2) — fix crash on launch

Google Play rejected 1.0.0 under **Broken Functionality → "Crashes: your app
crashes after opening"**. The crash was reproduced on emulators and fixed.

### What crashed

Every launch on Android 7.1 (API 25) and newer, with or without Chrome
installed. Reproduced from the exact 1.0.0 bundle on an Android 7.1 emulator
(no browser) and an Android 14 emulator with Chrome. The deobfuscated stack
trace was identical on both:

```
FATAL EXCEPTION: main
java.lang.RuntimeException: Unable to start activity ComponentInfo{com.digitalsolutionnepal.ssfguide/com.digitalsolutionnepal.ssfguide.LauncherActivity}:
  java.lang.IllegalArgumentException: Component class r0.u does not exist in com.digitalsolutionnepal.ssfguide
Caused by: java.lang.IllegalArgumentException: Component class r0.u does not exist in com.digitalsolutionnepal.ssfguide
  at android.app.ApplicationPackageManager.setComponentEnabledSetting(ApplicationPackageManager.java:2082)
  at com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity.addSiteSettingsShortcut(ManageDataLauncherActivity.java:387)
  at com.google.androidbrowserhelper.trusted.LauncherActivity.launchTwa(LauncherActivity.java:267)
  at com.google.androidbrowserhelper.trusted.LauncherActivity.onCreate(LauncherActivity.java:192)
  at com.digitalsolutionnepal.ssfguide.LauncherActivity.onCreate(LauncherActivity.java:11)
```

### Why

* On every launch, android-browser-helper's `LauncherActivity` calls
  `ManageDataLauncherActivity.addSiteSettingsShortcut()`. That method enables
  or disables the `ManageDataLauncherActivity` component with
  `PackageManager.setComponentEnabledSetting()`, with no try/catch.
* Our `AndroidManifest.xml` did not declare that activity, so Android threw
  `IllegalArgumentException` inside `onCreate` and the app closed.
* R8 had also renamed the undeclared class to `r0.u`, which is why the
  message names `r0.u`.

### Changes, file by file

* `app/src/main/AndroidManifest.xml`
  * Declares `com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity`
    (not exported) with `MANAGE_SPACE_URL`. This fixes the crash.
  * Sets `android:manageSpaceActivity` on `<application>`, as in Google's
    Bubblewrap template.
  * `WebViewFallbackActivity` now also handles `screenLayout|keyboardHidden`
    configuration changes, so it is not recreated on those changes.
* `app/build.gradle`
  * `versionCode 2`, `versionName 1.0.1`.
  * `fallbackType` changed from `customtabs` to `webview`. Phones with no
    TWA-capable browser now open the site inside the app (tested on Android 7.1
    with no browser).
  * Release builds use the standard `proguard-android-optimize.txt` keep rules.
  * New build check: `process{Debug,Release}MainManifest` fails the build if
    `ManageDataLauncherActivity` or `WebViewFallbackActivity` is missing from
    the merged manifest. This stops the 1.0.0 crash from coming back.
* Not changed: package name, upload key and signing, android-browser-helper
  (2.8.0 is already the latest release), launch URL.

### Checked and ruled out

* Launch URL `https://ssf.digitalsolutionnepal.com/` returns HTTP 200 over
  HTTPS with no redirect.
* Orientation lock is guarded for Android 8.0.
* `POST_NOTIFICATIONS` is requested at runtime by the library
  (`NotificationPermissionRequestActivity`). If it is denied, the app does not
  crash.
* Theme, splash and colour resources all resolve. Neither emulator showed a
  resource error.
* `com.android.vending.CHECK_LICENSE` is not in this project. Google Play adds
  it when **automatic protection** is on, which also explains the
  "obfuscation" figure shown in Play Console. The licensing check did not cause
  this crash. Turn automatic protection off only if a new problem appears.

### Test results for 1.0.1

Built as a universal APK from the signed `.aab` with bundletool.

| Device | Launch | Rotate | Home, then back | Back, then relaunch | Airplane-mode cold start | Deep link `/calculators` |
| --- | --- | --- | --- | --- | --- | --- |
| Android 7.1 (API 25), no browser → WebView fallback | ✅ | ✅ | ✅ | ✅ | ✅ (offline page, no crash) | ✅ |
| Android 14 (API 34) with Chrome → Trusted Web Activity | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

Neither device logged a `FATAL EXCEPTION`, `am_crash` or `am_anr` for
`com.digitalsolutionnepal.ssfguide`. The same 1.0.0 bundle crashed on both
devices within a second of opening.

Limits of this testing:

* The emulators ran in software mode with no internet, so the site's pages
  were not loaded inside the app.
* Android 15 and 16 were not tested on an emulator. The fixed code path is the
  same on all versions from 7.1 up.
