import { escapeHtml as h } from "../domain/html.js?v=46163b74f096b0a5";

const shots = {
  api: ["st-chat-completion.png", "API Connections with Chat Completion selected", "Open API Connections (the plug icon) and choose Chat Completion. Then choose your own provider under Chat Completion Source."],
  board: ["st-board-choices.png", "The Board prompt list showing three enabled personalities", "The Patient, The Adversary and The Absurdist are enabled in this example. Use the toggles to keep exactly three Board personalities enabled, then choose one disposition further down."],
  enabled: ["st-regex-enabled.png", "Preset Scripts switch enabled in the Regex extension", "Make sure the switch beside Preset Scripts is on so the selected preset’s display rules can run."],
};

export function guideScreenshot(id) {
  const [file, alt, caption] = shots[id];
  const url = `assets/guide/${file}`;
  return `<figure class="guide-screenshot"><a href="${url}" target="_blank" rel="noopener" aria-label="Open full-size: ${h(alt)}"><img src="${url}" alt="${h(alt)}" loading="lazy" decoding="async"></a><figcaption>${h(caption)} <span class="fine">SillyTavern 1.19.1. Select the image to enlarge it.</span></figcaption></figure>`;
}
