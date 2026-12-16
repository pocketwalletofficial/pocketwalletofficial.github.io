/* ==========================================================================
   PocketWallet Distribution Website — Configuration & Interactions
   Update APK_DOWNLOAD_URL and APP_METADATA below when releasing a new build.
   ========================================================================== */

const APK_DOWNLOAD_URL = "https://expo.dev/accounts/ferdoushasanpr/projects/pocketwallet/builds/57cd3a83-66c6-49cc-a54f-48a718719fc8";

const APP_METADATA = {
  appName: "PocketWallet",
  version: "1.0.0",       // Verified from app.json & package.json
  apkSize: "",            // Optional: e.g. "28 MB" (leave empty if unverified)
  minAndroidVersion: "",  // Optional: e.g. "Android 8.0+" (leave empty if unverified)
};

(() => {
  "use strict";

  const toastEl = document.getElementById("downloadToast");
  const toastMessageEl = document.getElementById("downloadToastMessage");
  const toastLinkEl = document.getElementById("downloadToastLink");
  const toastCloseEl = document.getElementById("downloadToastClose");
  let toastTimer = null;

  /**
   * Populate configurable app metadata badges without inventing missing fields.
   */
  function applyAppMetadata() {
    document.querySelectorAll("[data-app-version]").forEach((el) => {
      const prefix = el.textContent.trim().startsWith("v") ? "v" : "";
      el.textContent = `${prefix}${APP_METADATA.version}`;
    });

    const sizeWrap = document.querySelector("[data-apk-size-wrap]");
    const sizeValue = document.querySelector("[data-apk-size]");
    if (sizeWrap && sizeValue && APP_METADATA.apkSize.trim()) {
      sizeValue.textContent = APP_METADATA.apkSize.trim();
      sizeWrap.hidden = false;
    }

    const androidWrap = document.querySelector("[data-min-android-wrap]");
    const androidValue = document.querySelector("[data-min-android]");
    if (androidWrap && androidValue && APP_METADATA.minAndroidVersion.trim()) {
      androidValue.textContent = APP_METADATA.minAndroidVersion.trim();
      androidWrap.hidden = false;
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Display a dismissible status/fallback notification.
   */
  function showToast(message, linkUrl = "") {
    if (!toastEl || !toastMessageEl || !toastLinkEl) return;

    toastMessageEl.textContent = message;

    if (linkUrl) {
      toastLinkEl.href = linkUrl;
      toastLinkEl.hidden = false;
    } else {
      toastLinkEl.removeAttribute("href");
      toastLinkEl.hidden = true;
    }

    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 6500);
  }

  function hideToast() {
    if (!toastEl) return;
    toastEl.hidden = true;
    window.clearTimeout(toastTimer);
  }

  /**
   * Validate whether APK_DOWNLOAD_URL has been configured.
   */
  function getConfiguredDownloadUrl() {
    const trimmed = typeof APK_DOWNLOAD_URL === "string" ? APK_DOWNLOAD_URL.trim() : "";
    if (!trimmed || trimmed === "#" || trimmed.includes("YOUR_APK_URL")) {
      return null;
    }
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.href;
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Initiate a direct APK download or open the hosted build download page.
   */
  function handleApkDownload() {
    const url = getConfiguredDownloadUrl();

    if (!url) {
      showToast(
        "The APK download URL is not configured yet. Please check the GitHub repository for releases."
      );
      return;
    }

    const isDirectApk = /\.apk(\?.*)?$/i.test(url);

    if (isDirectApk) {
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${APP_METADATA.appName}-v${APP_METADATA.version}.apk`);
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();

      showToast(`Starting ${APP_METADATA.appName} v${APP_METADATA.version} APK download...`, url);
      return;
    }

    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.href = url;
    }
    showToast(`Opening ${APP_METADATA.appName} v${APP_METADATA.version} Android download...`, url);
  }

  /**
   * Bind all download triggers and mobile navigation controls.
   */
  function initInteractions() {
    document.querySelectorAll("[data-download-apk]").forEach((btn) => {
      btn.addEventListener("click", handleApkDownload);
    });

    if (toastCloseEl) {
      toastCloseEl.addEventListener("click", hideToast);
    }

    const menuToggle = document.getElementById("mobileMenuToggle");
    const mobileDrawer = document.getElementById("mobileNavDrawer");

    if (menuToggle && mobileDrawer) {
      const closeDrawer = () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      };

      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        mobileDrawer.hidden = isOpen;
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
      });

      mobileDrawer.querySelectorAll("a, button").forEach((item) => {
        item.addEventListener("click", closeDrawer);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileDrawer.hidden) {
          closeDrawer();
          menuToggle.focus();
        }
      });
    }
  }

  /**
   * Progressive scroll-reveal animation for feature and step cards.
   */
  function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const cards = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        card.classList.add("is-pending");
      }
      observer.observe(card);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyAppMetadata();
    initInteractions();
    initScrollReveal();
  });
})();
