(function () {
  // ========== LIGHT/DARK MODE TOGGLE ==========
  const toggleCheckbox = document.getElementById("darkmode-toggle");
  const themeLabelSpan = document.getElementById("theme-status-label");

  // Helper: Apply theme to body and update UI
  function setTheme(isDark) {
    if (isDark) {
      document.body.classList.add("dark");
      if (toggleCheckbox) toggleCheckbox.checked = true;
      if (themeLabelSpan) themeLabelSpan.innerText = "Dark";
    } else {
      document.body.classList.remove("dark");
      if (toggleCheckbox) toggleCheckbox.checked = false;
      if (themeLabelSpan) themeLabelSpan.innerText = "Light";
    }
  }

  // Get stored preference or fallback to system preference
  function getInitialTheme() {
    const stored = localStorage.getItem("gallery-theme");
    if (stored === "dark") return true;
    if (stored === "light") return false;
    // Fallback to system preference
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  // Initialize theme on page load
  const isDarkInitially = getInitialTheme();
  setTheme(isDarkInitially);

  // Toggle event listener
  if (toggleCheckbox) {
    toggleCheckbox.addEventListener("change", function (e) {
      const newIsDark = toggleCheckbox.checked;
      setTheme(newIsDark);
      localStorage.setItem("gallery-theme", newIsDark ? "dark" : "light");
    });
  }

  // Listen to system preference changes (only if user hasn't manually set a preference)
  const systemColorSchemeQuery = window.matchMedia(
    "(prefers-color-scheme: dark)",
  );
  function handleSystemChange(e) {
    if (!localStorage.getItem("gallery-theme")) {
      setTheme(e.matches);
    }
  }
  systemColorSchemeQuery.addEventListener("change", handleSystemChange);

  // ========== TOAST NOTIFICATION SYSTEM ==========
  function showProductToast(productName) {
    // Create toast element
    const toastDiv = document.createElement("div");
    toastDiv.className = "custom-toast-notify";
    toastDiv.textContent = `✨  Exploring ${productName} • Premium Edition ✨`;

    // Style the toast (inline styles for dynamic theme awareness)
    const isDarkActive = document.body.classList.contains("dark");
    toastDiv.style.position = "fixed";
    toastDiv.style.bottom = "28px";
    toastDiv.style.left = "50%";
    toastDiv.style.transform = "translateX(-50%)";
    toastDiv.style.backgroundColor = isDarkActive ? "#1e293bd9" : "#ffffffdd";
    toastDiv.style.backdropFilter = "blur(12px)";
    toastDiv.style.color = isDarkActive ? "#eef2ff" : "#1f2a3e";
    toastDiv.style.padding = "12px 28px";
    toastDiv.style.borderRadius = "60px";
    toastDiv.style.fontWeight = "500";
    toastDiv.style.fontSize = "0.9rem";
    toastDiv.style.fontFamily = "inherit";
    toastDiv.style.boxShadow = "0 12px 28px -8px rgba(0,0,0,0.25)";
    toastDiv.style.border = `1px solid var(--accent)`;
    toastDiv.style.zIndex = "1000";
    toastDiv.style.letterSpacing = "0.3px";
    toastDiv.style.opacity = "0";
    toastDiv.style.transition = "opacity 0.2s ease";
    document.body.appendChild(toastDiv);

    // Animate in
    setTimeout(() => {
      toastDiv.style.opacity = "1";
    }, 10);

    // Auto remove after 2.5 seconds
    setTimeout(() => {
      toastDiv.style.opacity = "0";
      setTimeout(() => {
        if (toastDiv.parentNode) toastDiv.parentNode.removeChild(toastDiv);
      }, 220);
    }, 2500);
  }

  // ========== BUTTON INTERACTIONS ==========
  const allDetailBtns = document.querySelectorAll(".btn-detail");

  allDetailBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const product = btn.getAttribute("data-product") || "this product";
      showProductToast(product);

      // Add subtle ripple/scale feedback
      btn.style.transform = "scale(0.96)";
      setTimeout(() => {
        if (btn) btn.style.transform = "";
      }, 150);

      // Console log for demo purposes
      console.log(
        `🛒 [Gallery] User clicked "${product}" — demo interaction logged`,
      );
    });
  });

  // ========== SYNC THEME LABEL WITH BODY CLASS ==========
  function updateLabelFromBody() {
    if (themeLabelSpan) {
      themeLabelSpan.innerText = document.body.classList.contains("dark")
        ? "Dark"
        : "Light";
    }
    if (toggleCheckbox) {
      const shouldBeChecked = document.body.classList.contains("dark");
      if (toggleCheckbox.checked !== shouldBeChecked) {
        toggleCheckbox.checked = shouldBeChecked;
      }
    }
  }

  // Watch for class changes on body (in case of any external changes)
  const observer = new MutationObserver((mutations) => {
    for (let mutation of mutations) {
      if (mutation.attributeName === "class") {
        updateLabelFromBody();
        break;
      }
    }
  });
  observer.observe(document.body, { attributes: true });

  // Initial label sync
  updateLabelFromBody();

  // ========== DYNAMIC META THEME-COLOR (optional enhancement) ==========
  const metaTheme = document.createElement("meta");
  metaTheme.name = "theme-color";
  metaTheme.content = "#f0f4f8";
  document.head.appendChild(metaTheme);

  function updateMetaThemeColor() {
    const isDarkMode = document.body.classList.contains("dark");
    metaTheme.content = isDarkMode ? "#0a0f1c" : "#f0f4f8";
  }
  updateMetaThemeColor();

  const metaObserver = new MutationObserver(updateMetaThemeColor);
  metaObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });

  // ========== ADD HOVER SOUND EFFECT? (No, just visual = pure CSS) ==========
  // Log success message
  console.log(
    "✅ Product Gallery initialized — Light/Dark mode, hover animations, and toast notifications active",
  );

  // Optional: Add keyboard accessibility for toggles
  const toggleSwitch = document.querySelector(".toggle-switch");
  if (toggleSwitch) {
    toggleSwitch.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (toggleCheckbox) toggleCheckbox.click();
      }
    });
  }

  // Ensure cards are fully visible after any dynamic reflow
  window.addEventListener("load", () => {
    document.querySelectorAll(".product-card").forEach((card) => {
      card.style.opacity = "1";
    });
  });
})();
