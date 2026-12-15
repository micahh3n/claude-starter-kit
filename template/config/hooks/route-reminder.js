// UserPromptSubmit hook: classifies the prompt and nudges Claude toward the right agent/model.
// Skills still win. Self-test: node route-reminder.js --test
const RULES = [
  ['research', /\b(find|search|look ?up|where is|sweep|scan|scrape|read through|summari[sz]e|grep|logs?|pdf|what does .* say|check whether|list all)\b/i,
    "READ job: delegate to Agent(subagent_type:'reader') (Haiku, low). Keep only its conclusion + path:line/URL; open the cited line before acting on it."],
  ['build', /\b(build|write (a |the )?(script|code|file|component|test)|implement|draft|generate|batch of|refactor|convert|transform|add a (page|section|feature))\b/i,
    "BUILD job: independent pieces -> Agent(subagent_type:'builder') (Sonnet), parallel when independent. Anything others will read gets a final pass here."],
  ['decision', /\b(should i|decide|pricing|price|strategy|plan|tradeoff|which (one|option)|worth it|pivot)\b/i,
    "DECISION: stay on the main thread. Give a recommendation, not a survey."],
  ['stuck', /\b(still (broken|failing)|didn'?t work|same error|failed again|stubborn)\b/i,
    "If the main thread already failed once on this: Agent(subagent_type:'escalator') with what was tried. Otherwise fix it here first."],
];
function classify(p) { return RULES.filter(([, re]) => re.test(p)).map(([k, , msg]) => [k, msg]); }
const HEAD = "SKILLS FIRST: if an installed skill fits, follow it; a skill's own agents/models win over this routing. Delegation by these rules is pre-authorized; pass model on every Agent call; say in one line when you delegate.";
const FALLBACK = "No delegation needed unless the task reads 3+ files, sweeps a folder, scrapes 2+ pages (reader) or has independent build pieces (builder). Verify before saying done (verifier).";
function build(p) { const m = classify(p).map(x => x[1]); return [HEAD, ...(m.length ? m : [FALLBACK])].join(' '); }
if (process.argv[2] === '--test') {
  const t = (p, k) => { const got = classify(p).map(x => x[0]); if (!got.includes(k)) { console.error('FAIL', p, got); process.exit(1); } };
  t('find where the config is mentioned', 'research'); t('build a script to export data', 'build');
  t('should I change my pricing?', 'decision'); t('same error again, still broken', 'stuck');
  if (classify('hello there').length) { console.error('FAIL chat'); process.exit(1); }
  console.log('route-reminder self-test ok'); process.exit(0);
}
let prompt = '';
try { prompt = JSON.parse(require('fs').readFileSync(0, 'utf8') || '{}').prompt || ''; } catch (e) {}
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: build(prompt) } }));
