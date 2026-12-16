import { escapeHtml as h } from "../domain/html.js?v=24cf2a5f94c9998c";

const shots = {
  api: ["st-chat-completion.png", "API Connections with Chat Completion selected", "Open API Connections (the plug icon) and choose Chat Completion. Then choose your own provider under Chat Completion Source."],
  board: ["st-board-choices.png", "The Board prompt list showing three enabled personalities", "The Patient, The Adversary and The Absurdist are enabled in this example. Use the toggles to keep exactly three Board personalities enabled, then choose one disposition further down."],
  enabled: ["st-regex-enabled.png", "Preset Scripts switch enabled in the Regex extension", "Make sure the switch beside Preset Scripts is on so the selected preset’s display rules can run."],
  rcImportMenu: ["rc-create-import-menu.png", "Import & Migrate at the bottom of the RoleCall Create menu", "Open Create and choose Import & Migrate.", "RoleCall Create menu."],
  rcImportDialog: ["rc-import-and-migrate.png", "RoleCall Import & Migrate window with a drop zone for multiple files", "Drop in the preset and regex JSON files together, then review the import.", "RoleCall import dialog."],
  rcPresetEditor: ["rc-real-preset-editor.png", "RoleCall preset editor showing the Import button and the enabled Patient personality", "Use Import in the preset editor. After loading Parasocial, the prompt list includes the Board personalities.", "Captured in RoleCall with the released preset loaded."],
  rcRegexEditor: ["rc-real-regex-editor.png", "RoleCall regex editor with Import and the Remember memory and Remember patch rules", "Use Import in the regex editor. The first two rules save memory and changes to individual records.", "Captured in RoleCall with the released regex pack loaded."],
  rcKnowledge: ["rc-saved-knowledge.png", "RoleCall Knowledge and Secrets panel with one revealed fact and one undiscovered secret", "The player can see who knows about the backup release. A second secret stays hidden in the companion panel.", "Fictional scene rendered with the RoleCall display pack."],
  rcDisplay: ["rc-companion-display.png", "RoleCall companion showing Mara's attention, the ruling on the upper stairs, and the favorable outcome", "Mara responds to the runner, opens a route above the waterline, and changes the outcome of the turn.", "Fictional scene rendered with the RoleCall display pack."],
  rcEdit: ["rc-editing-saved-memory.png", "Illustration of correcting the holder list on saved secret S0001", "In Macros, correct the holder list if your character learned the secret and the model missed it.", "Illustration of a saved-record edit."],
};

export function guideScreenshot(id) {
  const [file, alt, caption, source = "SillyTavern 1.19.1."] = shots[id];
  const url = `assets/guide/${file}`;
  return `<figure class="guide-screenshot"><a href="${url}" target="_blank" rel="noopener" aria-label="Open full-size: ${h(alt)}"><img src="${url}" alt="${h(alt)}" loading="lazy" decoding="async"></a><figcaption>${h(caption)} <span class="fine">${h(source)} Select the image to enlarge it.</span></figcaption></figure>`;
}
