import { useState } from "react";
import {
  Check,
  CheckCircle2,
  CircleHelp,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Save,
  Sun,
  PanelLeft,
} from "lucide-react";
import { accentOptions, sidebarOptions } from "../settings/appearance-options.js";
import { useAppearance } from "../settings/useAppearance.js";

export default function SettingsPage() {
  const { settings, saveSettings, resetSettings } = useAppearance();
  const [draft, setDraft] = useState(settings);
  const [saved, setSaved] = useState(false);

  function save() {
    saveSettings(draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3500);
  }

  function restoreDefaults() {
    resetSettings();
    setDraft({
      accent: "ocean",
      density: "comfortable",
      colorMode: "light",
      sidebarColor: "white",
    });
    setSaved(true);
  }

  return (
    <div className="page-content-wrap">
      <div className="page-eyebrow">PREFERENCES</div>

      <div className="page-heading-line">
        <div>
          <h1 className="page-title">Appearance settings</h1>
          <p className="page-subtitle">
            Personalize the city workspace on this browser.
          </p>
        </div>
        <button className="button-primary" onClick={save}>
          <Save size={15} /> Save changes
        </button>
      </div>

      {saved && (
        <div className="success-banner">
          <CheckCircle2 size={16} />
          Preferences saved on this device.
          <button onClick={() => setSaved(false)} aria-label="Dismiss">
            <Check size={15} />
          </button>
        </div>
      )}

      <div className="settings-layout">
        <section className="settings-panel">
          <div className="settings-panel-heading">
            <span className="settings-icon">
              <Palette size={18} />
            </span>
            <div>
              <h2>Accent color</h2>
              <p>
                Choose the highlight color for navigation, buttons, and status
                controls.
              </p>
            </div>
          </div>

          <div className="accent-options">
            {accentOptions.map((option) => (
              <button
                key={option.id}
                className={`accent-choice ${draft.accent === option.id ? "accent-selected" : ""}`}
                onClick={() => setDraft({ ...draft, accent: option.id })}
                aria-pressed={draft.accent === option.id}
              >
                <span style={{ background: option.value }}>
                  {draft.accent === option.id && <Check size={16} />}
                </span>
                <strong>{option.label}</strong>
              </button>
            ))}
          </div>

          <div className="setting-preview">
            <div>
              <span
                className="preview-dot"
                style={{
                  background: accentOptions.find(
                    (item) => item.id === draft.accent,
                  )?.value,
                }}
              />
              <strong>Workspace preview</strong>
              <small>Selected color is applied after you save.</small>
            </div>
            <button
              className="preview-button"
              style={{
                background: accentOptions.find(
                  (item) => item.id === draft.accent,
                )?.value,
              }}
            >
              Example action
            </button>
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <span className="settings-icon">
              <PanelLeft size={18} />
            </span>
            <div>
              <h2>Sidebar color</h2>
              <p>
                Choose the background color of your workspace navigation.
                Active menu items remain white.
              </p>
            </div>
          </div>

          <div className="accent-options">
            {sidebarOptions.map((option) => (
              <button
                key={option.id}
                className={`accent-choice ${draft.sidebarColor === option.id ? "accent-selected" : ""}`}
                onClick={() =>
                  setDraft({ ...draft, sidebarColor: option.id })
                }
                aria-pressed={draft.sidebarColor === option.id}
              >
                <span
                  style={{
                    background: option.value,
                    border: option.id === "white" ? "1px solid #d7deea" : "none",
                  }}
                >
                  {draft.sidebarColor === option.id && (
                    <Check
                      size={16}
                      color={option.id === "white" ? "#286bd6" : "#ffffff"}
                    />
                  )}
                </span>
                <strong>{option.label}</strong>
              </button>
            ))}
          </div>

          <div className="setting-preview sidebar-setting-preview">
            <div>
              <span
                className="preview-dot"
                style={{
                  background:
                    sidebarOptions.find(
                      (item) => item.id === draft.sidebarColor,
                    )?.value,
                  border:
                    draft.sidebarColor === "white"
                      ? "1px solid #d7deea"
                      : "none",
                }}
              />
              <strong>Sidebar preview</strong>
              <small>Save changes to apply your selected sidebar color.</small>
            </div>
            <span className="sidebar-preview-active">Active menu</span>
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <span className="settings-icon">
              <Monitor size={18} />
            </span>
            <div>
              <h2>Display mode</h2>
              <p>Choose a light or dark workspace appearance.</p>
            </div>
          </div>

          <div className="mode-options">
            <button
              className={`mode-choice ${draft.colorMode === "light" ? "mode-selected" : ""}`}
              onClick={() => setDraft({ ...draft, colorMode: "light" })}
              aria-pressed={draft.colorMode === "light"}
            >
              <Sun size={20} />
              <strong>Light</strong>
              <small>Bright surfaces</small>
            </button>
            <button
              className={`mode-choice ${draft.colorMode === "dark" ? "mode-selected" : ""}`}
              onClick={() => setDraft({ ...draft, colorMode: "dark" })}
              aria-pressed={draft.colorMode === "dark"}
            >
              <Moon size={20} />
              <strong>Dark</strong>
              <small>Low-light surfaces</small>
            </button>
          </div>
        </section>

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <span className="settings-icon">
              <Monitor size={18} />
            </span>
            <div>
              <h2>Interface density</h2>
              <p>Control spacing across menus and data panels.</p>
            </div>
          </div>

          <div className="density-options">
            <label
              className={
                draft.density === "comfortable" ? "density-selected" : ""
              }
            >
              <input
                type="radio"
                name="density"
                value="comfortable"
                checked={draft.density === "comfortable"}
                onChange={() =>
                  setDraft({ ...draft, density: "comfortable" })
                }
              />
              <span>
                <strong>Comfortable</strong>
                <small>More space between items</small>
              </span>
            </label>

            <label
              className={draft.density === "compact" ? "density-selected" : ""}
            >
              <input
                type="radio"
                name="density"
                value="compact"
                checked={draft.density === "compact"}
                onChange={() => setDraft({ ...draft, density: "compact" })}
              />
              <span>
                <strong>Compact</strong>
                <small>See more content at once</small>
              </span>
            </label>
          </div>
        </section>

        <section className="settings-help">
          <CircleHelp size={17} />
          <p>
            These are <strong>local display preferences</strong> stored in this
            browser. They do not change shared city settings or other users’
            profiles.
          </p>
          <button className="text-action" onClick={restoreDefaults}>
            Restore defaults <RotateCcw size={14} />
          </button>
        </section>
      </div>
    </div>
  );
}
