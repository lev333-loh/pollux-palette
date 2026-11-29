/**
 * Pollux Palette — Gemini Material You Theme (Background Worker)
 * Manages active Monet palette & broadcasts updates to Gemini tabs.
 */
"use strict";

const DEFAULT_SEED = "#814F70"; // Sakura Monet default
const TUNING_STORAGE_KEYS = ["contrastLevel", "vibrancyLevel", "tintLevel", "amoledMode"];

browser.runtime.onInstalled.addListener(() => {
  browser.storage.local.get(
    ["seedColor", "activePalette", "monetEra", "themeMode", "pluginEnabled", "editModeStyle", "uiLang", ...TUNING_STORAGE_KEYS],
    (res) => {
      const patch = {};
      const tuning = MaterialColor.readTuningOptions(res);
      if (!res.seedColor || !res.activePalette) {
        const palette = MaterialColor.generateM3Palette(DEFAULT_SEED, "tonal_spot", "2021", tuning);
        patch.seedColor = DEFAULT_SEED;
        patch.presetName = "sakura";
        patch.schemeStyle = "tonal_spot";
        patch.monetEra = "2021";
        patch.themeMode = "dark";
        patch.activePalette = palette;
      }
      if (typeof res.pluginEnabled !== "boolean") patch.pluginEnabled = true;
      if (!res.editModeStyle) patch.editModeStyle = "canon";
      if (!res.uiLang) patch.uiLang = "en";
      for (const k of TUNING_STORAGE_KEYS) {
        const expectedType = k === "amoledMode" ? "boolean" : "number";
        if (typeof res[k] !== expectedType) patch[k] = tuning[k];
      }
      if (Object.keys(patch).length) browser.storage.local.set(patch);
    }
  );
});

function broadcastToGeminiTabs(payload) {
  browser.tabs.query({ url: "https://gemini.google.com/*" }, (tabs) => {
    for (const tab of tabs || []) {
      browser.tabs.sendMessage(tab.id, payload).catch(() => {});
    }
  });
}

function broadcastPalette(palette, themeMode) {
  broadcastToGeminiTabs({
    type: "PALETTE",
    palette: palette,
    themeMode: themeMode,
  });
}

let persistTimer = null;
let pendingPersistState = null;

function flushPersistPalette() {
  if (!pendingPersistState) return;
  const state = pendingPersistState;
  pendingPersistState = null;
  browser.storage.local.set(state);
}

browser.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === "UPDATE_PALETTE") {
    const tuning = MaterialColor.readTuningOptions(msg);
    pendingPersistState = {
      seedColor: msg.seedColor,
      presetName: msg.presetName,
      schemeStyle: msg.schemeStyle,
      monetEra: msg.monetEra || "2021",
      themeMode: msg.themeMode || "dark",
      contrastLevel: tuning.contrastLevel,
      vibrancyLevel: tuning.vibrancyLevel,
      tintLevel: tuning.tintLevel,
      amoledMode: tuning.amoledMode,
      activePalette: msg.palette,
    };
    if (msg.livePreview) {
      if (persistTimer) clearTimeout(persistTimer);
      persistTimer = setTimeout(() => {
        persistTimer = null;
        flushPersistPalette();
      }, 180);
    } else {
      if (persistTimer) {
        clearTimeout(persistTimer);
        persistTimer = null;
      }
      flushPersistPalette();
    }
    broadcastPalette(msg.palette, msg.themeMode || "dark");
    sendResponse({ ok: true });
    return true;
  }

  if (msg && msg.type === "SET_ENABLED") {
    const enabled = Boolean(msg.enabled);
    browser.storage.local.set({ pluginEnabled: enabled }, () => {
      broadcastToGeminiTabs({ type: "SET_ENABLED", enabled });
      browser.tabs.query({ url: "https://gemini.google.com/*" }, (tabs) => {
        for (const tab of tabs || []) {
          if (tab && typeof tab.id === "number") {
            browser.tabs.reload(tab.id).catch(() => {});
          }
        }
      });
      sendResponse({ ok: true, enabled });
    });
    return true;
  }

  if (msg && msg.type === "SET_EDIT_MODE") {
    const editModeStyle = msg.editModeStyle === "legacy" ? "legacy" : "canon";
    browser.storage.local.set({ editModeStyle }, () => {
      broadcastToGeminiTabs({ type: "SET_EDIT_MODE", editModeStyle });
      sendResponse({ ok: true, editModeStyle });
    });
    return true;
  }

  if (msg && msg.type === "GET_PALETTE") {
    browser.storage.local.get(
      ["activePalette", "seedColor", "schemeStyle", "monetEra", "themeMode", "pluginEnabled", "editModeStyle", ...TUNING_STORAGE_KEYS],
      (res) => {
        let pal = res.activePalette;
        if (!pal) {
          pal = MaterialColor.generateM3Palette(
            res.seedColor || DEFAULT_SEED,
            res.schemeStyle || "tonal_spot",
            res.monetEra || "2021",
            MaterialColor.readTuningOptions(res)
          );
          browser.storage.local.set({ activePalette: pal });
        }
        sendResponse({
          palette: pal,
          themeMode: res.themeMode || "dark",
          pluginEnabled: res.pluginEnabled !== false,
          editModeStyle: res.editModeStyle === "legacy" ? "legacy" : "canon",
        });
      }
    );
    return true;
  }

  return false;
});

// Auto-sync with Pywalfox / Firefox theme changes
if (browser.theme && browser.theme.onUpdated) {
  browser.theme.onUpdated.addListener(async () => {
    browser.storage.local.get(["presetName", "schemeStyle", "monetEra", "themeMode", ...TUNING_STORAGE_KEYS], async (res) => {
      if (res && res.presetName === "pywalfox") {
        try {
          const theme = await browser.theme.getCurrent();
          const colors = theme && theme.colors;
          const pywalColor = colors && (colors.accentcolor || colors.toolbar_field_focus || colors.toolbar || colors.frame);
          if (pywalColor) {
            const palette = MaterialColor.generateM3Palette(
              pywalColor,
              res.schemeStyle || "tonal_spot",
              res.monetEra || "2021",
              MaterialColor.readTuningOptions(res)
            );
            browser.storage.local.set({
              seedColor: pywalColor,
              presetName: "pywalfox",
              activePalette: palette,
            });
            broadcastPalette(palette, res.themeMode || "dark");
          }
        } catch (e) {
          console.warn("Pywalfox auto-update error", e);
        }
      }
    });
  });
}
