package com.fukuanimation.oneline;

import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.OnUserEarnedRewardListener;
import com.google.android.gms.ads.rewarded.RewardItem;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

public class MainActivity extends AppCompatActivity {

    private WebView webView;
    private RewardedAd rewardedAd;
    private boolean isLoadingRewardedAd = false;

    // One Line Draw - Rewarded Ad Unit ID
    private static final String REWARDED_AD_UNIT_ID = "ca-app-pub-5840965852693336/9150091384";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        MobileAds.initialize(this, initializationStatus -> {});

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.setWebViewClient(new WebViewClient());
        webView.addJavascriptInterface(new AndroidAdsBridge(), "AndroidAds");

        loadRewardedAd(REWARDED_AD_UNIT_ID);
        webView.loadUrl("file:///android_asset/index.html");
    }

    private void loadRewardedAd(String adUnitId) {
        String targetUnitId = (adUnitId != null && !adUnitId.trim().isEmpty())
                ? adUnitId.trim()
                : REWARDED_AD_UNIT_ID;

        if (isLoadingRewardedAd || rewardedAd != null) {
            return;
        }

        isLoadingRewardedAd = true;
        AdRequest adRequest = new AdRequest.Builder().build();

        RewardedAd.load(
                this,
                targetUnitId,
                adRequest,
                new RewardedAdLoadCallback() {
                    @Override
                    public void onAdLoaded(@NonNull RewardedAd ad) {
                        rewardedAd = ad;
                        isLoadingRewardedAd = false;
                    }

                    @Override
                    public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                        rewardedAd = null;
                        isLoadingRewardedAd = false;
                    }
                }
        );
    }

    private void dispatchCallbackToJs(String callbackName, boolean earned) {
        if (callbackName == null) return;
        String cleanCallback = callbackName.replaceAll("[^a-zA-Z0-9_$]", "");
        if (cleanCallback.isEmpty()) return;

        String rewardParam = earned ? "true" : "false";
        webView.post(() -> webView.evaluateJavascript(
                "if (typeof window['" + cleanCallback + "'] === 'function') { window['" + cleanCallback + "'](" + rewardParam + "); }",
                null
        ));
    }

    public class AndroidAdsBridge {
        @JavascriptInterface
        public void showRewardedAd(String adUnitId, String callbackName) {
            runOnUiThread(() -> {
                String unitId = (adUnitId != null && !adUnitId.trim().isEmpty())
                        ? adUnitId.trim()
                        : REWARDED_AD_UNIT_ID;

                RewardedAd activeAd = rewardedAd;
                if (activeAd != null) {
                    final boolean[] userEarnedReward = {false};

                    activeAd.setFullScreenContentCallback(new FullScreenContentCallback() {
                        @Override
                        public void onAdDismissedFullScreenContent() {
                            rewardedAd = null;
                            dispatchCallbackToJs(callbackName, userEarnedReward[0]);
                            loadRewardedAd(unitId);
                        }

                        @Override
                        public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) {
                            rewardedAd = null;
                            dispatchCallbackToJs(callbackName, false);
                            loadRewardedAd(unitId);
                        }
                    });

                    activeAd.show(MainActivity.this, new OnUserEarnedRewardListener() {
                        @Override
                        public void onUserEarnedReward(@NonNull RewardItem rewardItem) {
                            userEarnedReward[0] = true;
                        }
                    });
                } else {
                    loadRewardedAd(unitId);
                    dispatchCallbackToJs(callbackName, false);
                }
            });
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
