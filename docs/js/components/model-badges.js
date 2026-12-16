import { escapeHtml as h } from "../domain/html.js?v=46163b74f096b0a5";

export function modelBadges(models) {
  return `<span class="model-badges">${models.map((model) => `<span class="model-badge">${h(model)}</span>`).join("")}</span>`;
}
