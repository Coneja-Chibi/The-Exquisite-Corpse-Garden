const previous = 'plot-2-0';
const current = 'plot-2-0-rc-display';

const revised = {
  'rc-dashboard-adapter': 'The display can render a saved memory snapshot even when the reply lacks an assessment. The matching RC pack supplies the updated display handling.',
  'rc-context-windows': 'The updated pack consolidates cleanup for historical claims and invocations, while retaining the recent assessment window.',
  'rc-selective-visibility': 'The causal display can substitute a known observation for a private event or claim. The reveal checks use the current player name.',
  'rc-causal-panels': 'Causal events and claims have updated labels and an ordered Causality & Claims section.',
  'rc-assessment-finishing': 'The display removes unused heading markers after formatting. Older standalone heading fallbacks are retired.',
  'rc-current-cognition': 'The current-thinking display runs through the refreshed RoleCall formatting stages.',
  'display-panels': 'The assessment headings recognize the refreshed causal section and preserve the panel order.',
};

export function rcDisplayNotes(notes, versions) {
  const latest = versions.find(version => version.id === current);
  if (!latest) return notes;
  const rules = new Map(latest.regex.map(rule => [rule.scriptName, rule.id]));
  const result = notes.map(note => ({
    ...note,
    states: { ...note.states, [current]: revised[note.id] ?? note.states[previous] },
  }));
  function add(id, title, icon, matches, before, after) {
    result.push({
      id, title, kind: 'regex', scope: 'display', icon,
      source: { kind:'regex', ids:[...rules].filter(([name])=>matches.test(name)).map(([,id])=>id) },
      states: Object.fromEntries(versions.map(version=>[version.id, version===latest ? after : before])),
    });
  }
  add('rc-display-history-refresh','Historical claims and invocations','display-prune-invocation',
    /Hide historical claims and invocations/, 'Separate rules handle older claims and invocations.',
    'The updated history rule handles both blocks as part of context cleanup.');
  add('rc-display-orphan-memory','Saved memory without an assessment','display-dashboard',
    /Render orphan hydrated memory/, 'Saved memory formatting relies on a companion assessment.',
    'A display-only rule can format saved memory when the reply has no companion assessment.');
  add('rc-causal-detail-refresh','Causal record labels and access checks','display-panels',
    /Veil [EC] |Remove causal display metadata|Label causal (?:who|why|how|where|lifecycle)|(?:Order|emoji) Causality & Claims/,
    'Causal records use the earlier Events & Claims labels.',
    'Causality & Claims gets dedicated labels and visibility checks for events and claims, plus cleanup of internal display fields.');
  add('rc-display-shell-refresh','Companion panel boundaries','display-dashboard',
    /Root open|Root close|Clear unused header markers/, 'The earlier pack formats the familiar assessment shell.',
    'Updated formatting finishes the assessment shell and removes unused header markers.');
  add('rc-plumbob-display-support','Plumbob display support','display-panels', /Plumbob ·/,
    'The earlier display pack has no dedicated Plumbob panel.',
    'The regex can format Plumbob speakers or a Quiet result when an installed preset outputs that section.');
  return result;
}

