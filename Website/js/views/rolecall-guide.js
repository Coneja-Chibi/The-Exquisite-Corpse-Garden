import { guideScreenshot } from "../components/guide-screenshot.js?v=f05f2f8ce333708e";
import { escapeHtml as h } from '../domain/html.js?v=24cf2a5f94c9998c';
import { downloads } from '../components/packet.js?v=eda7bb73842c6e0a';
import { guideEditionLinks } from '../components/frontend-links.js?v=24cf2a5f94c9998c';

export default preset => `<div class="guide-page">
<section class="guide-hero">
  <p class="eyebrow">THE POTTING SHED / ROLECALL EDITION</p>
  <h1 id="page-title" tabindex="-1">RoleCall setup guide</h1>
  <p>Install ${h(preset.name)} for RoleCall, check it in a scene, or update an existing install.</p>
  ${guideEditionLinks('rc')}
</section>
<div class="reading-layout">
<aside class="guide-index panel">
  <p class="section-label">IN THIS GUIDE</p>
  <a href="#rc-import" data-jump="rc-import">01 / Download and import</a>
  <a href="#rc-display" data-jump="rc-display">02 / Activate and verify</a>
  <a href="#rc-macros" data-jump="rc-macros">03 / Check saved notes</a>
  <a href="#rc-update" data-jump="rc-update">Update an existing install</a>
</aside>
<div class="guide-steps">
<section class="panel guide-step" id="rc-import">
  <span class="step-number">01</span>
  <h2>Download and import both files</h2>
  <p>Download the RoleCall preset and its matching display regex below.</p>
  ${downloads(preset,{onlyEdition:'rc'})}
  <ol>
    <li>In RoleCall <strong>Settings</strong>, turn on <strong>Understudies</strong> and confirm. This enables regex captures for saved notes.</li>
    <li>Open <strong>Create</strong> and choose <strong>Import &amp; Migrate</strong>.</li>
    <li>Drop both JSON files into the import window. Review the preset and regex entries, then confirm the import.</li>
  </ol>
  ${guideScreenshot("rcImportDialog")}
</section>
<section class="panel guide-step" id="rc-display">
  <span class="step-number">02</span>
  <h2>Activate the preset and regex in a scene</h2>
  <ol>
    <li>Open a scene. If its chat view is Basic, switch to <strong>Full Stage</strong> to access Prompting.</li>
    <li>In <strong>Prompting ? Preset</strong>, select the imported preset. In <strong>Prompting ? Regex</strong>, enable its matching regex pack.</li>
    <li>Send a message and wait for the reply to finish. Look for the companion assessment with the reply.</li>
  </ol>
  ${guideScreenshot("rcDisplay")}
  <p>If the reply shows raw JSON or tags, check that the matching pack is active in <strong>Prompting ? Regex</strong>. If the panels show up but notes fail to save after a reply that changes the story, check <strong>Understudies</strong>.</p>
</section>
<section class="panel guide-step" id="rc-macros">
  <span class="step-number">03</span>
  <h2>Check or correct saved notes</h2>
  <ol>
    <li>Open <strong>Prompting ? Macros ? Values</strong> and choose the preset?s page. Older pages may be labeled Egregore.</li>
    <li>Pick a section such as <strong>Knowledge</strong> or <strong>Events &amp; Claims</strong>. Look for a record from a completed reply that added or changed a story detail.</li>
    <li>To correct a record, choose <strong>Edit</strong>, make the change, then save.</li>
  </ol>
  ${guideScreenshot("rcEdit")}
  <p>If older variables appear under <strong>Unassigned</strong>, use <strong>Manage pages</strong> to assign them to a named page.</p>
</section>
<section class="panel guide-step" id="rc-update">
  <h2>Update an existing install</h2>
  <ol>
    <li>In the scene you want to keep, open <strong>Prompting ? Macros ? Values</strong>. Note the current preset page and a few records you can check after updating. Keep a copy of any custom preset settings you want to reapply.</li>
    <li><a href="#rc-import" data-jump="rc-import">Download and import both new RC files</a>. Keep the previous copies in your library so you can switch back if needed.</li>
    <li>Return to the <strong>same scene</strong>. In <strong>Prompting ? Preset</strong>, switch to the new preset.
      ${guideScreenshot("rcUpdatePreset")}
    </li>
    <li>In <strong>Prompting ? Regex</strong>, remove the old Parasocial or Egregore pack from the active selection and choose <strong>Use</strong> on the new one. Check that only the new version says <strong>Selected</strong>.
      ${guideScreenshot("rcUpdateRegex")}
    </li>
    <li>Open <strong>Macros ? Values</strong> and check the older preset page or <strong>Unassigned</strong> for your existing records. Leave the old Macros page and its variables in place.</li>
    <li>Send a fresh turn. Once the reply finishes, check that the companion renders and that a new story change appears in Macros. Check both the old and new preset pages if RoleCall lists them separately.</li>
  </ol>
  <p>Switching presets preserves saved Macro values in the scene. If you are several releases behind, check the <a href="#/changes/${h(preset.id)}">release notes</a> for changes to the saved records before continuing.</p>
  <p>See RoleCall?s <a href="https://rolecallstudios.com/docs/guides/saved-macros">Saved Macros guide</a> and <a href="https://rolecallstudios.com/docs/guides/regex-captures">regex capture guide</a> for more help.</p>
</section>
</div></div></div>`;
