/**
 * Shared UI, Navigation, Accessibility, Filter, Countdown, and Drive Viewer helpers.
 */

(function initThemeIcon() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
})();

function updateThemeIcon(theme) {
  const toggleBtn = document.querySelector(".theme-toggle i");
  if (!toggleBtn) return;
  toggleBtn.className =
    theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
}

function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-theme");
  const targetTheme = currentTheme === "light" ? "dark" : "light";

  html.setAttribute("data-theme", targetTheme);
  localStorage.setItem("theme", targetTheme);
  updateThemeIcon(targetTheme);

  if (viewerState.modal && viewerState.modal.classList.contains("active")) {
    syncDriveFrameTheme();
  }
}

// Mobile Menu Logic (with click-outside & Escape dismissal)
function toggleMobileMenu() {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks) navLinks.classList.toggle("active");
}

function closeMobileMenu() {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks) navLinks.classList.remove("active");
}

document.addEventListener("click", (e) => {
  const nav = document.querySelector(".main-nav");
  const navLinks = document.querySelector(".nav-links");
  if (nav && navLinks && navLinks.classList.contains("active")) {
    if (!nav.contains(e.target)) {
      closeMobileMenu();
    }
  }
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Scroll Events
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 50);
  }
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 300);
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Countdown Logic (index.html)
let countdownTimerId = null;

function updateCountdowns() {
  const countdownElements = document.querySelectorAll(".countdown");
  if (countdownElements.length === 0) {
    if (countdownTimerId) {
      clearInterval(countdownTimerId);
      countdownTimerId = null;
    }
    return;
  }

  const now = new Date().getTime();
  countdownElements.forEach((el) => {
    const targetDate = new Date(el.getAttribute("data-date")).getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      el.innerHTML = "Available soon";
      el.classList.remove("countdown", "upcoming");
      el.classList.add("available");
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    el.innerHTML = `In ${days}d ${hours}h ${minutes}m ${seconds}s`;
  });
}

if (document.querySelectorAll(".countdown").length > 0) {
  updateCountdowns();
  countdownTimerId = setInterval(updateCountdowns, 1000);
}

// Keyboard accessibility for clickable course cards
(function initAccessibleCards() {
  document.querySelectorAll(".card[onclick]").forEach((card) => {
    if (!card.hasAttribute("role")) card.setAttribute("role", "button");
    if (!card.hasAttribute("tabindex")) card.setAttribute("tabindex", "0");
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });
})();

// Quick Course / Tag Filter
(function initCourseFilter() {
  const searchInput = document.getElementById("courseSearch");
  const clearBtn = document.getElementById("clearSearchBtn");
  const emptyMsg = document.getElementById("noResultsMsg");
  const cards = Array.from(document.querySelectorAll(".subject-grid .card"));
  if (!searchInput || cards.length === 0) return;

  function applyFilter() {
    const query = searchInput.value.trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle("visible", query.length > 0);

    let visibleCount = 0;
    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const match = !query || text.includes(query);
      card.style.display = match ? "" : "none";
      if (match) visibleCount += 1;
    });

    if (emptyMsg) {
      emptyMsg.classList.toggle("visible", visibleCount === 0);
    }
  }

  searchInput.addEventListener("input", applyFilter);
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      applyFilter();
      searchInput.focus();
    });
  }
})();

// Drive Resource Viewer State & Helpers
const viewerState = {
  config: null,
  modal: null,
  modalTitle: null,
  driveFrame: null,
  viewerLoader: null,
  openDriveBtn: null,
  tabMap: {},
  cardTitles: {},
  currentSubject: "",
  currentTab: "",
  lastFocusedEl: null,
  suppressHashSync: false,
};

function syncDriveFrameTheme() {
  if (!viewerState.driveFrame) return;
  const folderId =
    viewerState.config &&
    viewerState.config.resources[viewerState.currentSubject] &&
    viewerState.config.resources[viewerState.currentSubject][viewerState.currentTab];

  if (!folderId || folderId.includes("FOLDER_ID")) {
    viewerState.driveFrame.classList.remove("inverted");
    return;
  }

  if (document.documentElement.getAttribute("data-theme") === "light") {
    viewerState.driveFrame.classList.remove("inverted");
  } else {
    viewerState.driveFrame.classList.add("inverted");
  }
}

function updateOpenDriveButton(folderId) {
  if (!viewerState.openDriveBtn) return;
  if (folderId && !folderId.includes("FOLDER_ID")) {
    viewerState.openDriveBtn.href = `https://drive.google.com/drive/folders/${folderId}`;
    viewerState.openDriveBtn.style.display = "inline-flex";
  } else {
    viewerState.openDriveBtn.style.display = "none";
  }
}

function syncUrlHash(subjectKey, tabKey, push) {
  if (viewerState.suppressHashSync) return;
  const targetHash = `#${subjectKey}-${tabKey}`;
  if (window.location.hash === targetHash) return;
  if (push) {
    history.pushState({ modalOpen: true }, "", targetHash);
  } else {
    history.replaceState(history.state, "", targetHash);
  }
}

function loadDriveContent() {
  const { config, currentSubject, currentTab, driveFrame, viewerLoader } =
    viewerState;
  if (!config || !driveFrame) return;

  const folderId = config.resources[currentSubject][currentTab];
  updateOpenDriveButton(folderId);

  if (folderId && !folderId.includes("FOLDER_ID")) {
    syncDriveFrameTheme();
    if (viewerLoader) viewerLoader.classList.add("active");
    driveFrame.src = `https://drive.google.com/embeddedfolderview?id=${folderId}#list`;
  } else {
    if (viewerLoader) viewerLoader.classList.remove("active");
    driveFrame.classList.remove("inverted");
    const scriptName = config.scriptName || "script.js";
    const htmlContent = `
      <body style="background: #0f0f12; color: #94a3b8; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: sans-serif;">
        <h2 style="color: #3b82f6;">Content Not Linked</h2>
        <p>The Folder ID for <strong>${currentSubject.toUpperCase()} - ${currentTab.toUpperCase()}</strong> is missing.</p>
        <p style="font-size: 0.9em; opacity: 0.7;">Edit ${scriptName} and add the Google Drive Folder ID.</p>
      </body>
    `;
    driveFrame.src = "data:text/html;charset=utf-8," + encodeURI(htmlContent);
  }
}

function switchTab(type, options) {
  const opts = options || {};
  viewerState.currentTab = type;

  for (const [key, btn] of Object.entries(viewerState.tabMap)) {
    if (btn) btn.classList.toggle("active", key === type);
  }

  if (!opts.skipHash) {
    syncUrlHash(viewerState.currentSubject, type, Boolean(opts.pushHash));
  }
  loadDriveContent();
}

function openViewer(title, subjectKey, preferredTab) {
  const { config, modal, modalTitle, tabMap } = viewerState;
  if (!config || !modal) return;
  const subjectResources = config.resources[subjectKey];
  if (!subjectResources) return;

  const wasOpen = modal.classList.contains("active");
  if (!wasOpen) {
    viewerState.lastFocusedEl = document.activeElement;
  }

  viewerState.currentSubject = subjectKey;
  if (modalTitle) modalTitle.textContent = title;

  if (tabMap.labs) {
    tabMap.labs.textContent =
      (config.labLabels && config.labLabels[subjectKey]) ||
      config.defaultLabLabel ||
      "Labs";
  }
  if (tabMap.labManuals && config.labManualLabels) {
    tabMap.labManuals.textContent =
      config.labManualLabels[subjectKey] || "Lab Manuals";
  }

  let firstAvailable = null;
  for (const [key, btn] of Object.entries(tabMap)) {
    if (!btn) continue;
    if (subjectResources[key]) {
      btn.style.display = "block";
      if (!firstAvailable) firstAvailable = key;
    } else {
      btn.style.display = "none";
    }
  }

  const initialTab =
    preferredTab && subjectResources[preferredTab]
      ? preferredTab
      : firstAvailable || "notes";

  switchTab(initialTab, { pushHash: !wasOpen, skipHash: viewerState.suppressHashSync });
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeViewer(fromHistory) {
  const { modal, driveFrame, viewerLoader, lastFocusedEl } = viewerState;
  if (!modal || !modal.classList.contains("active")) return;

  modal.classList.remove("active");
  document.body.style.overflow = "auto";
  if (viewerLoader) viewerLoader.classList.remove("active");
  if (driveFrame) driveFrame.src = "about:blank";

  if (!fromHistory && window.location.hash) {
    if (history.state && history.state.modalOpen) {
      history.back();
    } else {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
    viewerState.lastFocusedEl = null;
  }
}

function syncModalFromHash() {
  const { config, cardTitles } = viewerState;
  if (!config) return;

  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) {
    closeViewer(true);
    return;
  }

  const parts = hash.split("-");
  if (parts.length < 2) return;
  const tabKey = parts.pop();
  const subjectKey = parts.join("-");

  if (config.resources[subjectKey] && config.resources[subjectKey][tabKey]) {
    viewerState.suppressHashSync = true;
    openViewer(cardTitles[subjectKey] || subjectKey.toUpperCase(), subjectKey, tabKey);
    viewerState.suppressHashSync = false;
  }
}

function initSemesterViewer(config) {
  viewerState.config = config;
  viewerState.modal = document.getElementById("viewerModal");
  viewerState.modalTitle = document.getElementById("modalTitle");
  viewerState.driveFrame = document.getElementById("driveFrame");
  viewerState.viewerLoader = document.getElementById("viewerLoader");

  if (!viewerState.modal) return;

  // Inject "Open in Drive" action next to close button
  const header = viewerState.modal.querySelector(".viewer-header");
  const closeBtn = header ? header.querySelector(".close-btn") : null;
  if (header && closeBtn && !header.querySelector(".viewer-actions")) {
    const actions = document.createElement("div");
    actions.className = "viewer-actions";

    const openBtn = document.createElement("a");
    openBtn.id = "openDriveBtn";
    openBtn.className = "viewer-action-btn";
    openBtn.target = "_blank";
    openBtn.rel = "noopener noreferrer";
    openBtn.title = "Open folder in Google Drive";
    openBtn.innerHTML =
      '<i class="fa-brands fa-google-drive"></i><span class="btn-label">Open in Drive</span>';

    actions.appendChild(openBtn);
    actions.appendChild(closeBtn);
    header.appendChild(actions);
    viewerState.openDriveBtn = openBtn;
  }

  viewerState.tabMap = {};
  if (config.tabIds) {
    for (const [key, id] of Object.entries(config.tabIds)) {
      viewerState.tabMap[key] = document.getElementById(id);
    }
  }

  // Collect card titles for hash-based deep linking
  viewerState.cardTitles = {};
  document.querySelectorAll(".card[onclick]").forEach((card) => {
    const match = card
      .getAttribute("onclick")
      .match(/openViewer\(\s*'([^']+)'\s*,\s*'([^']+)'\s*\)/);
    if (match) {
      viewerState.cardTitles[match[2]] = match[1];
    }
  });

  if (viewerState.driveFrame) {
    viewerState.driveFrame.addEventListener("load", () => {
      if (viewerState.viewerLoader) {
        viewerState.viewerLoader.classList.remove("active");
      }
    });
  }

  viewerState.modal.addEventListener("click", (e) => {
    if (e.target === viewerState.modal) {
      closeViewer();
    }
  });

  window.addEventListener("hashchange", syncModalFromHash);
  syncModalFromHash();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMobileMenu();
    if (viewerState.modal && viewerState.modal.classList.contains("active")) {
      closeViewer();
    }
  }
});
