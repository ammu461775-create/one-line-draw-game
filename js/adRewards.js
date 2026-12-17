const AD_CONFIG = {
  HINT_ADS_REQUIRED: 6,
  HINT_REWARD_COUNT: 8,
  NO_ADS_REQUIRED: 10,
  NO_ADS_DURATION_MS: 30 * 60 * 1000, // 30 minutes
  SKIP_ADS_REQUIRED: 1
};

const GameMonetization = {
  state: {
    hints: Number(localStorage.getItem("oneLine_hints") || 0),
    hintAdProgress: Number(localStorage.getItem("oneLine_hint_ads") || 0),
    noAdsAdProgress: Number(localStorage.getItem("oneLine_noads_ads") || 0),
    noAdsUntil: Number(localStorage.getItem("oneLine_noads_until") || 0)
  },

  save() {
    localStorage.setItem("oneLine_hints", String(this.state.hints));
    localStorage.setItem("oneLine_hint_ads", String(this.state.hintAdProgress));
    localStorage.setItem("oneLine_noads_ads", String(this.state.noAdsAdProgress));
    localStorage.setItem("oneLine_noads_until", String(this.state.noAdsUntil));
    this.renderUI();
  },

  isAdsRemoved() {
    return Date.now() < this.state.noAdsUntil;
  },

  onAdRewarded(rewardType) {
    if (rewardType === "HINT_PACK") {
      this.state.hintAdProgress += 1;
      if (this.state.hintAdProgress >= AD_CONFIG.HINT_ADS_REQUIRED) {
        this.state.hintAdProgress = 0;
        this.state.hints += AD_CONFIG.HINT_REWARD_COUNT;
        alert("6 ads complete! Aapko 8 hints mil gaye.");
      } else {
        alert(
          "Hint ad " +
            this.state.hintAdProgress +
            "/" +
            AD_CONFIG.HINT_ADS_REQUIRED +
            " complete."
        );
      }
      this.save();
      return;
    }

    if (rewardType === "REMOVE_ADS_30M") {
      this.state.noAdsAdProgress += 1;
      if (this.state.noAdsAdProgress >= AD_CONFIG.NO_ADS_REQUIRED) {
        this.state.noAdsAdProgress = 0;
        this.state.noAdsUntil = Date.now() + AD_CONFIG.NO_ADS_DURATION_MS;
        alert("10 ads complete! Agle 30 minutes ke liye ads band hain.");
      } else {
        alert(
          "Remove Ads progress: " +
            this.state.noAdsAdProgress +
            "/" +
            AD_CONFIG.NO_ADS_REQUIRED +
            " ads."
        );
      }
      this.save();
      return;
    }

    if (rewardType === "SKIP_STAGE") {
      if (typeof window.skipCurrentStage === "function") {
        window.skipCurrentStage();
      } else {
        document.dispatchEvent(new CustomEvent("game:skipStage"));
      }
    }
  },

  requestRewardAd(rewardType) {
    // Agar Remove Ads active hai to SKIP_STAGE ke liye bhi extra ad skip kar sakte hain
    if (rewardType === "SKIP_STAGE" && this.isAdsRemoved()) {
      this.onAdRewarded("SKIP_STAGE");
      return;
    }

    // Android WebView bridge se native rewarded ad chalayein
    if (
      window.AndroidBridge &&
      typeof window.AndroidBridge.showRewardedAd === "function"
    ) {
      window.AndroidBridge.showRewardedAd(rewardType);
      return;
    }

    // Browser / bridge ke bina testing ke liye simulated ad reward
    const done = confirm("Test Ad (" + rewardType + "): Kya ad complete dekh li?");
    if (done) {
      this.onAdRewarded(rewardType);
    }
  },

  useHint() {
    if (this.state.hints > 0) {
      this.state.hints -= 1;
      this.save();
      if (typeof window.triggerGameHint === "function") {
        window.triggerGameHint();
      } else {
        document.dispatchEvent(new CustomEvent("game:useHint"));
      }
    } else {
      alert("Hints khatam hain. 6 ads dekh kar 8 hints lein.");
    }
  },

  renderUI() {
    const hintCountEl = document.getElementById("tl-hint-count");
    const hintProgEl = document.getElementById("tl-hint-progress");
    const noAdsProgEl = document.getElementById("tl-noads-progress");
    const noAdsStatusEl = document.getElementById("tl-noads-status");

    if (hintCountEl) hintCountEl.textContent = String(this.state.hints);
    if (hintProgEl) {
      hintProgEl.textContent =
        this.state.hintAdProgress + "/" + AD_CONFIG.HINT_ADS_REQUIRED;
    }
    if (noAdsProgEl) {
      noAdsProgEl.textContent =
        this.state.noAdsAdProgress + "/" + AD_CONFIG.NO_ADS_REQUIRED;
    }

    if (noAdsStatusEl) {
      if (this.isAdsRemoved()) {
        const minsLeft = Math.ceil((this.state.noAdsUntil - Date.now()) / 60000);
        noAdsStatusEl.textContent = "Ads OFF (" + minsLeft + "m)";
        noAdsStatusEl.classList.add("is-active");
      } else {
        noAdsStatusEl.textContent = "Ads ON";
        noAdsStatusEl.classList.remove("is-active");
      }
    }
  }
};

window.GameMonetization = GameMonetization;

document.addEventListener("DOMContentLoaded", function () {
  GameMonetization.renderUI();
  setInterval(function () {
    GameMonetization.renderUI();
  }, 30000);
});
