import React, { useMemo, useState } from "react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../data.js";
import { ArrowUpRight, CheckIcon, CopyIcon, InstagramIcon } from "./BrandMark.jsx";

function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) resolve();
      else reject(new Error("Copy failed"));
    } catch (error) {
      reject(error);
    }
  });
}

export default function DmBuilder({ state, onChange }) {
  const [copied, setCopied] = useState(false);

  const {
    plumEnabled,
    plumSize,
    plumQty,
    plumRum,
    plumEgg,
    walnutEnabled,
    walnutSize,
    walnutQty,
    isGift,
    extraNote,
  } = state;

  const hasSelection = plumEnabled || walnutEnabled;

  const message = useMemo(() => {
    if (!hasSelection) {
      return `Hi Caroline’s Bakehouse! I’d love to know what festive bakes are available in your next batch, along with pricing and pickup or delivery details in Hyderabad. Thank you!`;
    }

    const lines = ["Hi Caroline’s Bakehouse! I’d love to order:"];

    if (plumEnabled) {
      const qtyLabel = plumQty === 1 ? "1 tin" : `${plumQty} tins`;
      const rumLabel = plumRum === "with" ? "with rum" : "without rum";
      const eggLabel = plumEgg === "eggless" ? "eggless" : "with egg";
      lines.push(`• ${qtyLabel} Rich Plum Cake (${plumSize}, ${rumLabel}, ${eggLabel})`);
    }

    if (walnutEnabled) {
      const qtyLabel = walnutQty === 1 ? "1 tin" : `${walnutQty} tins`;
      lines.push(`• ${qtyLabel} Walnut Cake (${walnutSize}, egg only)`);
    }

    if (isGift) {
      lines.push("• It’s meant as a gift — please let me know if gift-ready wrapping is available.");
    }

    const trimmed = extraNote.trim();
    if (trimmed) {
      lines.push(`• Note: ${trimmed}`);
    }

    lines.push("Could you share availability, price, and pickup/delivery details? Thank you!");
    return lines.join("\n");
  }, [
    hasSelection,
    plumEnabled,
    plumSize,
    plumQty,
    plumRum,
    plumEgg,
    walnutEnabled,
    walnutSize,
    walnutQty,
    isGift,
    extraNote,
  ]);

  const handleCopy = async () => {
    try {
      await copyTextSafe(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleToggleCake = (key) => {
    if (key === "plum") {
      onChange({ ...state, plumEnabled: !plumEnabled });
    } else {
      onChange({ ...state, walnutEnabled: !walnutEnabled });
    }
  };

  const adjustQty = (key, delta) => {
    if (key === "plum") {
      onChange({ ...state, plumQty: Math.min(10, Math.max(1, plumQty + delta)) });
    } else {
      onChange({ ...state, walnutQty: Math.min(10, Math.max(1, walnutQty + delta)) });
    }
  };

  return (
    <div className="dm-builder">
      <div className="dm-builder-form" aria-label="Customize your Instagram DM order note">
        {/* Plum Cake Option Block */}
        <div className={`dm-cake-card ${plumEnabled ? "is-selected" : ""}`}>
          <div className="dm-cake-header">
            <button
              type="button"
              className="dm-toggle-check"
              onClick={() => handleToggleCake("plum")}
              aria-pressed={plumEnabled}
            >
              <span className={`checkbox-dot ${plumEnabled ? "is-checked" : ""}`} aria-hidden="true">
                {plumEnabled && <CheckIcon />}
              </span>
              <span>
                <strong>Rich Plum Cake</strong>
                <small>Spiced dried fruits &amp; crunchy nuts</small>
              </span>
            </button>

            {plumEnabled && (
              <div className="qty-stepper" aria-label="Rich Plum Cake tin quantity">
                <button
                  type="button"
                  onClick={() => adjustQty("plum", -1)}
                  aria-label="Decrease Rich Plum Cake quantity"
                  disabled={plumQty <= 1}
                >
                  −
                </button>
                <span aria-live="polite">{plumQty}</span>
                <button
                  type="button"
                  onClick={() => adjustQty("plum", 1)}
                  aria-label="Increase Rich Plum Cake quantity"
                  disabled={plumQty >= 10}
                >
                  +
                </button>
              </div>
            )}
          </div>

          {plumEnabled && (
            <div className="dm-cake-options">
              <div className="option-group">
                <span className="option-label">Tin size</span>
                <div className="pill-group" role="group" aria-label="Plum Cake tin size">
                  {["300g", "500g"].map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={plumSize === size ? "pill-btn is-active" : "pill-btn"}
                      onClick={() => onChange({ ...state, plumSize: size })}
                      aria-pressed={plumSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <span className="option-label">Rum</span>
                <div className="pill-group" role="group" aria-label="Plum Cake rum preference">
                  <button
                    type="button"
                    className={plumRum === "with" ? "pill-btn is-active" : "pill-btn"}
                    onClick={() => onChange({ ...state, plumRum: "with" })}
                    aria-pressed={plumRum === "with"}
                  >
                    With rum
                  </button>
                  <button
                    type="button"
                    className={plumRum === "without" ? "pill-btn is-active" : "pill-btn"}
                    onClick={() => onChange({ ...state, plumRum: "without" })}
                    aria-pressed={plumRum === "without"}
                  >
                    Without rum
                  </button>
                </div>
              </div>

              <div className="option-group">
                <span className="option-label">Egg preference</span>
                <div className="pill-group" role="group" aria-label="Plum Cake egg preference">
                  <button
                    type="button"
                    className={plumEgg === "egg" ? "pill-btn is-active" : "pill-btn"}
                    onClick={() => onChange({ ...state, plumEgg: "egg" })}
                    aria-pressed={plumEgg === "egg"}
                  >
                    With egg
                  </button>
                  <button
                    type="button"
                    className={plumEgg === "eggless" ? "pill-btn is-active" : "pill-btn"}
                    onClick={() => onChange({ ...state, plumEgg: "eggless" })}
                    aria-pressed={plumEgg === "eggless"}
                  >
                    Eggless
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Walnut Cake Option Block */}
        <div className={`dm-cake-card ${walnutEnabled ? "is-selected" : ""}`}>
          <div className="dm-cake-header">
            <button
              type="button"
              className="dm-toggle-check"
              onClick={() => handleToggleCake("walnut")}
              aria-pressed={walnutEnabled}
            >
              <span className={`checkbox-dot ${walnutEnabled ? "is-checked" : ""}`} aria-hidden="true">
                {walnutEnabled && <CheckIcon />}
              </span>
              <span>
                <strong>Walnut Cake</strong>
                <small>Kova richness &amp; crunchy walnuts · egg only</small>
              </span>
            </button>

            {walnutEnabled && (
              <div className="qty-stepper" aria-label="Walnut Cake tin quantity">
                <button
                  type="button"
                  onClick={() => adjustQty("walnut", -1)}
                  aria-label="Decrease Walnut Cake quantity"
                  disabled={walnutQty <= 1}
                >
                  −
                </button>
                <span aria-live="polite">{walnutQty}</span>
                <button
                  type="button"
                  onClick={() => adjustQty("walnut", 1)}
                  aria-label="Increase Walnut Cake quantity"
                  disabled={walnutQty >= 10}
                >
                  +
                </button>
              </div>
            )}
          </div>

          {walnutEnabled && (
            <div className="dm-cake-options">
              <div className="option-group">
                <span className="option-label">Tin size</span>
                <div className="pill-group" role="group" aria-label="Walnut Cake tin size">
                  {["300g", "500g"].map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={walnutSize === size ? "pill-btn is-active" : "pill-btn"}
                      onClick={() => onChange({ ...state, walnutSize: size })}
                      aria-pressed={walnutSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <p className="dm-helper-line">Baked with egg only for its soft, creamy kova crumb.</p>
            </div>
          )}
        </div>

        {/* Gift & Note Extras */}
        <div className="dm-extras">
          <label className="gift-checkbox">
            <input
              type="checkbox"
              checked={isGift}
              onChange={(event) => onChange({ ...state, isGift: event.target.checked })}
            />
            <span>This is a gift for someone special</span>
          </label>

          <label className="note-field">
            <span>Optional note (preferred date, pickup or delivery area)</span>
            <input
              type="text"
              value={extraNote}
              maxLength={140}
              onChange={(event) => onChange({ ...state, extraNote: event.target.value })}
              placeholder="e.g., Hoping to pick up this weekend in Jubilee Hills"
            />
          </label>
        </div>
      </div>

      {/* Live Preview Bubble */}
      <div className="dm-preview-panel">
        <div className="dm-preview-top">
          <span className="dm-preview-badge">
            <InstagramIcon />
            <span>{INSTAGRAM_HANDLE}</span>
          </span>
          <span className="dm-preview-tag">Ready-to-paste DM</span>
        </div>

        <div className="dm-chat-bubble" aria-live="polite">
          {message.split("\n").map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        <div className="dm-preview-actions">
          <button
            type="button"
            className={`btn btn-primary btn-block ${copied ? "is-copied" : ""}`}
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <CheckIcon />
                <span>Message copied!</span>
              </>
            ) : (
              <>
                <CopyIcon />
                <span>Copy DM message</span>
              </>
            )}
          </button>

          <a
            className="btn btn-burgundy btn-block"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              copyTextSafe(message).catch(() => {});
            }}
          >
            <span>Open Instagram &amp; paste</span>
            <ArrowUpRight />
          </a>
        </div>

        <p className="dm-preview-footnote">
          Opening Instagram also copies your note automatically so you can simply paste and send.
        </p>
      </div>
    </div>
  );
}
