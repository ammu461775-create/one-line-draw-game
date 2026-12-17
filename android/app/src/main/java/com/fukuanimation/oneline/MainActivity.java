package com.fukuanimation.oneline;

import android.graphics.Color;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.OnUserEarnedRewardListener;
import com.google.android.gms.ads.rewarded.RewardItem;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

public class MainActivity extends AppCompatActivity {

    private FrameLayout rootLayout;
    private WebView webView;
    private AdView bannerAdView;
    private RewardedAd rewardedAd;
    private boolean isLoadingRewardedAd = false;
    private boolean bannerHiddenByNoAds = false;

    // One Line Draw AdMob Unit IDs
    private static final String REWARDED_AD_UNIT_ID = "ca-app-pub-5840965852693336/9150091384";[span_1](start_span)[span_1](end_span)[span_2](start_span)[span_2](end_span)
    private static final String BANNER_AD_UNIT_ID = "ca-app-pub-5840965852693336/3638744405";[span_3](start_span)[span_3](end_span)

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        MobileAds.initialize(this, initializationStatus -> {});

        rootLayout = new FrameLayout(this);
        rootLayout.setBackgroundColor(Color.parseColor("#121212"));

        webView = new WebView(this);
        FrameLayout.LayoutParams webParams = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        );
        rootLayout.addView(webView, webParams);

        setupBottomBanner();
        setContentView(rootLayout);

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

    private void setupBottomBanner() {
        bannerAdView = new AdView(this);
        bannerAdView.setAdUnitId(BANNER_AD_UNIT_ID);
        bannerAdView.setAdSize(AdSize.BANNER);
        bannerAdView.setBackgroundColor(Color.parseColor("#20232A"));

        FrameLayout.LayoutParams bannerParams = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
        );
        bannerParams.gravity = Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL;
        rootLayout.addView(bannerAdView, bannerParams);

        AdRequest bannerRequest = new AdRequest.Builder().build();
        bannerAdView.loadAd(bannerRequest);
    }

    private void applyBannerVisibility(boolean hidden) {
        bannerHiddenByNoAds = hidden;
        if (bannerAdView == null) return;
        if (hidden) {
            bannerAdView.setVisibility(View.GONE);
            bannerAdView.pause();
        } else {
            bannerAdView.setVisibility(View.VISIBLE);
            bannerAdView.resume();
        }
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

        @JavascriptInterface
        public void setBannerHidden(boolean hidden) {
            runOnUiThread(() -> applyBannerVisibility(hidden));
        }
    }

    @Override
    protected void onPause() {
        if (bannerAdView != null) {
            bannerAdView.pause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (bannerAdView != null && !bannerHiddenByNoAds) {
            bannerAdView.resume();
        }
    }

    @Override
    protected void onDestroy() {
        if (bannerAdView != null) {
            bannerAdView.destroy();
        }
        super.onDestroy();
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
