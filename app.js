// Public GitHub Releases base URL for large binary assets.
const RELEASES_BASE_URL = "https://github.com/legendarykazz/ghostproxy-downloads/releases/download/v1.0.2651";

const BUILDS = {
  arm64: {
    title: "Android 64-bit (arm64-v8a)",
    file: "GhostProxy-Fenix-arm64.apk",
    size: "195.9 MB",
    sha256: "2D453CD3E6C9AE1EFE7C30735DC6F21599D9B1E708BAE97EE78811FB1EBE379D",
    note: "Recommended for most Android 9+ phones (Redmi, Samsung, Pixel). Uninstall older debug builds once before installing."
  },
  arm32: {
    title: "Android 32-bit (armeabi-v7a)",
    file: "GhostProxy-Fenix-arm.apk",
    size: "190.9 MB",
    sha256: "50F962DC2CCE04B31A4BD63BC6590A090C8E130C6C157F5CACDD65D87381905F",
    note: "For 32-bit Android 9+ phones or budget devices. Includes the same email recovery, map zoom, and in-browser link updates."
  },
  win64: {
    title: "Windows Desktop (64-bit)",
    file: "GhostProxy.exe",
    size: "75.1 MB",
    sha256: "75C1AF0BB35E5C6FBE8458A0C3EACB3ABBB7FF94EA5D1E16E70BAB1CFA9355C7",
    note: "Runs Camoufox and Chromium profiles side by side in separate windows on Windows 10 and 11."
  }
};

function buildDownloadHref(file) {
  return RELEASES_BASE_URL ? `${RELEASES_BASE_URL.replace(/\/$/, "")}/${file}` : file;
}

document.addEventListener("DOMContentLoaded", () => {
  const selectEl = document.getElementById("deviceSelect");
  const titleEl = document.getElementById("pickedTitle");
  const noteEl = document.getElementById("pickedNote");
  const dlLinkEl = document.getElementById("pickedDownload");
  const feedbackEl = document.getElementById("copyFeedback");

  document.querySelectorAll("[data-build-link]").forEach((anchor) => {
    const key = anchor.getAttribute("data-build-link");
    const spec = BUILDS[key];
    if (spec) {
      anchor.setAttribute("href", buildDownloadHref(spec.file));
      anchor.setAttribute("download", spec.file);
    }
  });

  function updatePicker() {
    if (!selectEl || !titleEl || !noteEl || !dlLinkEl) return;
    const spec = BUILDS[selectEl.value] || BUILDS.arm64;
    titleEl.textContent = `${spec.title}: ${spec.file} (${spec.size})`;
    noteEl.textContent = spec.note;
    dlLinkEl.setAttribute("href", buildDownloadHref(spec.file));
    dlLinkEl.setAttribute("download", spec.file);
    dlLinkEl.textContent = `Download ${spec.file}`;
  }

  if (selectEl) {
    selectEl.addEventListener("change", updatePicker);
    updatePicker();
  }

  document.querySelectorAll("[data-copy-sha]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.getAttribute("data-copy-sha");
      const spec = BUILDS[key];
      if (!spec || !feedbackEl) return;
      const original = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Copying…";
      try {
        await navigator.clipboard.writeText(spec.sha256);
        feedbackEl.classList.remove("is-error");
        feedbackEl.textContent = `Copied SHA-256 for ${spec.file}: ${spec.sha256}`;
      } catch (_) {
        feedbackEl.classList.add("is-error");
        feedbackEl.textContent = `Clipboard unavailable here. SHA-256 for ${spec.file}: ${spec.sha256}`;
      } finally {
        btn.disabled = false;
        btn.textContent = original;
      }
    });
  });
});
