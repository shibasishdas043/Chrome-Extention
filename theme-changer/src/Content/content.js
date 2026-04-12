// ─────────────────────────────────────────────────────────────────
// content.js — injected into every webpage the user visits
// No React, no imports — plain JS only
// ─────────────────────────────────────────────────────────────────

// ─── Listen for messages from popup ──────────────────────────────

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.action === 'setTheme') {
        applyTheme(message.theme)
        sendResponse({ success: true })
    }

    if (message.action === 'setWallpaper') {
        applyWallpaper(message.url)
        sendResponse({ success: true })
    }

    if (message.action === 'reset') {
        resetPage()
        sendResponse({ success: true })
    }

    return true
})

// ─── Themes ───────────────────────────────────────────────────────

function applyTheme(theme) {
    removeStyle('tc-theme')

    if (theme === 'default') return

    const styles = {
        dark: `
      html { filter: invert(1) hue-rotate(180deg) !important; }
      img, video, iframe, canvas, svg {
        filter: invert(1) hue-rotate(180deg) !important;
      }
    `,
        sepia: `
      html { filter: sepia(0.75) !important; }
    `,
        highcontrast: `
      html { filter: contrast(1.6) brightness(1.1) !important; }
    `,
        dim: `
      html { filter: brightness(0.5) !important; }
    `,
    }

    if (!styles[theme]) return
    injectStyle('tc-theme', styles[theme])
}

// ─── Wallpaper ────────────────────────────────────────────────────

function applyWallpaper(url) {
    removeStyle('tc-wallpaper')
    if (!url) return

    injectStyle('tc-wallpaper', `
    body {
      background-image: url('${url}') !important;
      background-size: cover !important;
      background-position: center !important;
      background-attachment: fixed !important;
      background-repeat: no-repeat !important;
    }
  `)
}

// ─── Reset ────────────────────────────────────────────────────────

function resetPage() {
    removeStyle('tc-theme')
    removeStyle('tc-wallpaper')
}

// ─── Helpers ──────────────────────────────────────────────────────

function injectStyle(id, css) {
    const style = document.createElement('style')
    style.id = id
    style.textContent = css
    document.head.appendChild(style)
}

function removeStyle(id) {
    const el = document.getElementById(id)
    if (el) el.remove()
}

// ─── Auto-apply saved preferences on every page load ─────────────

chrome.storage.sync.get(['theme', 'wallpaper'], (result) => {
    if (result.theme && result.theme !== 'default') {
        applyTheme(result.theme)
    }
    if (result.wallpaper) {
        applyWallpaper(result.wallpaper)
    }
})