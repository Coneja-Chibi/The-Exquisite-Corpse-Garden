import { escapeHtml as h } from '../domain/html.js?v=24cf2a5f94c9998c';
export default preset=>`<section class="quest-board" aria-label="${h(preset.name)} changelog"><h1 id="page-title" tabindex="-1">${h(preset.name)} change journal</h1><p role="status">Opening the quest board...</p></section>`;
