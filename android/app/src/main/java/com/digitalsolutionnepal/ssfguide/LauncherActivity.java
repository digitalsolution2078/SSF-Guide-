package com.digitalsolutionnepal.ssfguide;

import android.content.pm.ActivityInfo;
import android.os.Build;
import android.os.Bundle;

/** Opens the site in a Trusted Web Activity (see android-browser-helper). */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Setting an orientation crashes the translucent launcher on Android 8.0 and
        // below (bubblewrap#496), so only lock to portrait on newer versions.
        // The browser still honours the web manifest's orientation.
        if (Build.VERSION.SDK_INT > Build.VERSION_CODES.O) {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        } else {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        }
    }
}
