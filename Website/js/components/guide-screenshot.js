import { escapeHtml as h } from "../domain/html.js?v=24cf2a5f94c9998c";

const shots = {
  api: ["st-chat-completion.png", "API Connections with Chat Completion selected", "Open API Connections (the plug icon) and choose Chat Completion. Then choose your own provider under Chat Completion Source."],
  board: ["st-board-choices.png", "The Board prompt list showing three enabled personalities", "The Patient, The Adversary and The Absurdist are enabled in this example. Use the toggles to keep exactly three Board personalities enabled, then choose one disposition further down."],
  enabled: ["st-regex-enabled.png", "Preset Scripts switch enabled in the Regex extension", "Make sure the switch beside Preset Scripts is on so the selected preset’s display rules can run."],
  rcImportDialog: ["rc-import-and-migrate-full.png", "RoleCall Import & Migrate window with a drop zone for multiple files", "Drop in the preset and regex JSON files together, then review the import.", "RoleCall import dialog."],
  rcDisplay: ["rc-companion-display.png", "RoleCall companion showing Mara's attention, the ruling on the upper stairs, and the favorable outcome", "Mara responds to the runner, opens a route above the waterline, and changes the outcome of the turn.", "Fictional scene rendered with the RoleCall display pack."],
  rcUpdatePreset: ["rc-update-preset.png", "RoleCall scene with Prompting open to the Preset tab", "Open the Preset tab in the scene you are updating.", "RoleCall Preset tab."],
  rcUpdateRegex: ["rc-update-regex.png", "RoleCall Regex tab with one pack marked Selected and older packs showing Use", "Check that the matching pack says Selected. Older copies should show Use.", "RoleCall Regex tab."],
  rcEdit: ["rc-saved-macros-ui.png", "RoleCall Prompting panel with Macros open to Knowledge and the Edit buttons visible", "Open Macros, choose the preset?s page, and select a section to check its saved records.", "RoleCall Macros with the player name anonymized."],
};

export function guideScreenshot(id) {
  const [file, alt, caption, source = "SillyTavern 1.19.1."] = shots[id];
  const url = `assets/guide/${file}`;
  return `<figure class="guide-screenshot"><button type="button" data-guide-image aria-label="Enlarge: ${h(alt)}"><img src="${url}" alt="${h(alt)}" loading="lazy" decoding="async"></button><figcaption>${h(caption)} <span class="fine">${h(source)} Select the image to enlarge it.</span></figcaption></figure>`;
}
