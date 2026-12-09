import {
  CATEGORIES,
  CATEGORY_ORDER,
  NUMBER_MAX,
  NUMBER_MIN,
  SPANISH_NUMBERS,
  getItemsForCategory,
  getNumberMemoryTip,
  getPhraseMemoryTip,
  getSpeakableSpanishForItem
} from '../curriculum/index.js';
import { speakSpanish, speakSpanishWordByWord, stopAllSpanishSpeech } from './audio.js';
import { recapBodyEl } from './dom.js';
import {
  dismissWordFromRecap,
  isWordDismissedFromRecap,
  isWordTrashed,
  restoreAllRecapWords,
  state
} from './state.js';
import { escapeHtmlText } from './utils.js';

let recapUnitFilter = 'all';
let recapIssueFilter = 'all'; // 'all' | 'biggest' | 'missed' | 'skipped' | 'pronunciation'
let recapHooks = {
  onStartRecapDrill: () => { }
};

export function registerRecapViewHooks(hooks = {}) {
  recapHooks = { ...recapHooks, ...hooks };
}

function speakEnglishExplanation(text) {
  if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    stopAllSpanishSpeech();
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 1.0;
    utter.volume = Math.min(1, Math.max(0.1, Number(state.volume) || 0.85));
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore TTS errors in unsupported environments
  }
}

function buildRecapItemMetrics({
  catId,
  unitCode,
  key,
  trashKey,
  num = null,
  item = null,
  es,
  spokenEs,
  en,
  entry,
  srsEntry,
  teachingNote = ''
}) {
  const c = Math.max(0, Number(entry?.correct) || 0);
  const inc = Math.max(0, Number(entry?.incorrect) || 0);
  const skipped = Math.max(0, Math.floor(Number(entry?.skipped) || 0));
  const banCount = Math.max(0, Math.floor(Number(entry?.banCount) || 0));
  const total = c + inc;
  const pct = total > 0 ? Math.round((c / total) * 100) : 100;
  const pCount = Math.max(0, Math.floor(Number(entry?.pronunciationCount) || 0));
  const pAvg = pCount > 0 ? Math.round((Number(entry?.pronunciationSum) || 0) / pCount) : null;
  const lapses = Math.max(0, Math.floor(Number(srsEntry?.lapses) || 0));

  const hasLowAcc = total > 0 && inc >= 1 && pct < 80;
  const hasRepeatedMisses = inc >= 2;
  const hasSkipped = skipped >= 2 || banCount >= 1;
  const hasWeakPron = pAvg !== null && pAvg < 85;
  const hasLapses = lapses >= 2;

  if (!hasLowAcc && !hasRepeatedMisses && !hasSkipped && !hasWeakPron && !hasLapses) {
    return null;
  }

  const reasonTags = [];
  const explanationParts = [];

  if (hasLowAcc || hasRepeatedMisses) {
    reasonTags.push(pct < 60 ? 'Frequent Misses' : 'Low Accuracy');
    explanationParts.push(
      `Missed ${inc} of ${total} attempt${total === 1 ? '' : 's'} (${pct}% accuracy).`
    );
  }
  if (hasSkipped) {
    reasonTags.push(banCount >= 1 ? `Skipped · Banned ×${banCount}` : 'Frequently Skipped');
    explanationParts.push(
      banCount >= 1
        ? `Skipped ${skipped} time${skipped === 1 ? '' : 's'} and triggered cooldown ban ×${banCount}.`
        : `Skipped ${skipped} time${skipped === 1 ? '' : 's'} during practice.`
    );
  }
  if (hasWeakPron) {
    reasonTags.push(`Pronunciation ${pAvg}%`);
    explanationParts.push(
      `Average pronunciation score is ${pAvg}% across ${pCount} spoken attempt${pCount === 1 ? '' : 's'} (target 85%+).`
    );
  }
  if (hasLapses) {
    reasonTags.push(`${lapses} Lapses`);
    explanationParts.push(
      `Forgot this item ${lapses} times after previously answering it correctly.`
    );
  }

  let coachingAction = 'Replay it slowly and practice word by word before drilling in Play.';
  if (hasWeakPron && !hasLowAcc) {
    coachingAction = 'Focus on clear vowel pronunciation and natural Panamanian cadence using Word by Word.';
  } else if (hasSkipped) {
    coachingAction = 'Listen to the native audio twice first so recall feels automatic instead of skipping.';
  }
  const explanationText = `${explanationParts.join(' ')} ${coachingAction}`.trim();

  // Higher priorityScore = surfaces at the top of Recap
  const priorityScore =
    inc * 12 +
    (100 - pct) * 0.8 +
    skipped * 10 +
    banCount * 15 +
    lapses * 8 +
    (pAvg !== null && pAvg < 85 ? (85 - pAvg) * 0.7 : 0);

  return {
    catId,
    unitCode,
    key,
    trashKey,
    num,
    item,
    es,
    spokenEs: spokenEs || es,
    en,
    correct: c,
    incorrect: inc,
    skipped,
    banCount,
    total,
    pct,
    pAvg,
    pCount,
    lapses,
    reasonTags,
    explanationText,
    teachingNote,
    priorityScore
  };
}

function matchesRecapIssueFilter(item, issueFilter) {
  if (!item) return false;
  if (issueFilter === 'biggest') {
    return (
      item.incorrect >= 3 ||
      (item.total >= 2 && item.pct < 60) ||
      item.skipped >= 2 ||
      item.banCount >= 1 ||
      (item.pAvg !== null && item.pAvg < 75)
    );
  }
  if (issueFilter === 'missed') {
    return item.incorrect >= 2 || (item.total > 0 && item.incorrect >= 1 && item.pct < 75);
  }
  if (issueFilter === 'skipped') {
    return item.skipped >= 1 || item.banCount >= 1;
  }
  if (issueFilter === 'pronunciation') {
    return item.pAvg !== null && item.pAvg < 85;
  }
  return true;
}

export function getRecapItems({ unitFilter = 'all', issueFilter = 'all' } = {}) {
  const items = [];
  CATEGORY_ORDER.forEach((catId, idx) => {
    const cat = CATEGORIES[catId];
    if (!cat) return;
    if (unitFilter !== 'all' && unitFilter !== catId) return;
    const unitCode = cat.a1Code || `A1.${idx + 1}`;
    if (catId === 'numbers') {
      for (let n = NUMBER_MIN; n <= NUMBER_MAX; n += 1) {
        const trashKey = `num:${n}`;
        if (isWordTrashed(trashKey) || isWordDismissedFromRecap(trashKey)) continue;
        const entry = state.counts?.[n];
        if (!entry) continue;
        const rec = buildRecapItemMetrics({
          catId,
          unitCode,
          key: `numbers:${n}`,
          trashKey,
          num: n,
          item: null,
          es: SPANISH_NUMBERS[n] || String(n),
          spokenEs: SPANISH_NUMBERS[n] || String(n),
          en: String(n),
          entry,
          srsEntry: state.srs?.[n],
          teachingNote: getNumberMemoryTip(n) || ''
        });
        if (rec) items.push(rec);
      }
    } else {
      getItemsForCategory(catId).forEach((item) => {
        if (isWordTrashed(item.id) || isWordDismissedFromRecap(item.id)) return;
        const entry = state.phraseCounts?.[item.id];
        if (!entry) return;
        const rec = buildRecapItemMetrics({
          catId,
          unitCode,
          key: `${catId}:${item.id}`,
          trashKey: item.id,
          num: null,
          item,
          es: item.es,
          spokenEs: getSpeakableSpanishForItem(item) || item.es,
          en: item.en,
          entry,
          srsEntry: state.phraseSrs?.[item.id],
          teachingNote: item.note || getPhraseMemoryTip(item.id) || ''
        });
        if (rec) items.push(rec);
      });
    }
  });

  const filtered =
    issueFilter && issueFilter !== 'all'
      ? items.filter((it) => matchesRecapIssueFilter(it, issueFilter))
      : items;

  filtered.sort((a, b) => {
    if (issueFilter === 'missed') {
      return b.incorrect - a.incorrect || a.pct - b.pct || b.priorityScore - a.priorityScore;
    }
    if (issueFilter === 'skipped') {
      return b.skipped - a.skipped || b.banCount - a.banCount || b.priorityScore - a.priorityScore;
    }
    if (issueFilter === 'pronunciation') {
      return (a.pAvg ?? 100) - (b.pAvg ?? 100) || b.pCount - a.pCount;
    }
    return b.priorityScore - a.priorityScore || b.incorrect - a.incorrect || a.pct - b.pct;
  });
  return filtered;
}

export function renderRecapView() {
  if (!recapBodyEl) return;

  const allRecapItems = getRecapItems({ unitFilter: 'all', issueFilter: 'all' });
  const unitCounts = new Map();
  allRecapItems.forEach((it) => {
    unitCounts.set(it.catId, (unitCounts.get(it.catId) || 0) + 1);
  });

  if (recapUnitFilter !== 'all' && !unitCounts.has(recapUnitFilter)) {
    recapUnitFilter = 'all';
  }

  const unitScopedItems =
    recapUnitFilter === 'all'
      ? allRecapItems
      : allRecapItems.filter((it) => it.catId === recapUnitFilter);

  const issueCounts = {
    all: unitScopedItems.length,
    biggest: unitScopedItems.filter((it) => matchesRecapIssueFilter(it, 'biggest')).length,
    missed: unitScopedItems.filter((it) => matchesRecapIssueFilter(it, 'missed')).length,
    skipped: unitScopedItems.filter((it) => matchesRecapIssueFilter(it, 'skipped')).length,
    pronunciation: unitScopedItems.filter((it) => matchesRecapIssueFilter(it, 'pronunciation')).length
  };

  const visibleItems = getRecapItems({ unitFilter: recapUnitFilter, issueFilter: recapIssueFilter });
  const showExplanation = state.recapExplanationEnabled !== false;
  const dismissedCount = state.dismissedRecapWords instanceof Set ? state.dismissedRecapWords.size : 0;

  const issueFilters = [
    { id: 'all', label: 'All' },
    { id: 'biggest', label: 'Biggest Issues' },
    { id: 'missed', label: 'Most Missed' },
    { id: 'skipped', label: 'Most Skipped' },
    { id: 'pronunciation', label: 'Pronunciation' }
  ];

  const filterChipsHTML = allRecapItems.length > 0
    ? `
      <div class="recap-filters-row">
        <div class="recap-filter-bar" role="group" aria-label="Filter Recap by Issue">
          ${issueFilters
            .map(
              (f) => `<button type="button" class="recap-filter-chip recap-issue-chip${recapIssueFilter === f.id ? ' active' : ''}" data-recap-issue="${f.id}">${escapeHtmlText(f.label)} (${issueCounts[f.id]})</button>`
            )
            .join('')}
        </div>
        <div class="recap-filter-bar" role="group" aria-label="Filter Recap by Unit">
          <button type="button" class="recap-filter-chip${recapUnitFilter === 'all' ? ' active' : ''}" data-recap-unit="all">
            All Units
          </button>
          ${CATEGORY_ORDER.filter((id) => unitCounts.has(id))
            .map((id) => {
              const code = CATEGORIES[id]?.a1Code || id;
              const cnt = unitCounts.get(id) || 0;
              return `<button type="button" class="recap-filter-chip${recapUnitFilter === id ? ' active' : ''}" data-recap-unit="${escapeHtmlText(id)}">${escapeHtmlText(code)} (${cnt})</button>`;
            })
            .join('')}
        </div>
      </div>
    `
    : '';

  const rowsHTML = visibleItems.length === 0
    ? `
      <div class="recap-empty-state">
        <div class="recap-empty-title">No struggling items to recap</div>
        <p class="recap-empty-desc">
          Phrases or numbers you miss repeatedly, skip often, or score below 85% pronunciation on will appear here.
        </p>
      </div>
    `
    : `
      <div class="recap-list">
        ${visibleItems
          .map((r, cardIdx) => {
            const words = String(r.es || '').trim().split(/\s+/).filter(Boolean);
            const esWordsHTML = words
              .map((w, wIdx) => `<span class="recap-es-word" data-recap-word-idx="${wIdx}">${escapeHtmlText(w)}</span>`)
              .join(' ');
            const statBits = [];
            if (r.total > 0) statBits.push(`${r.pct}% (${r.correct}/${r.total})`);
            if (r.skipped > 0) statBits.push(`${r.skipped} skip`);
            if (r.pAvg !== null && r.pAvg < 85) statBits.push(`Pron ${r.pAvg}%`);
            const statCls = r.pct < 60 ? ' is-danger' : (r.pct < 80 || (r.pAvg !== null && r.pAvg < 85)) ? ' is-warn' : '';

            const explanationLineHTML = showExplanation
              ? `
                <div class="recap-row-explain">
                  <span class="recap-row-explain-text">${escapeHtmlText(r.explanationText)}</span>
                  <button type="button" class="recap-icon-btn recap-icon-btn--explain" data-recap-explain="${escapeHtmlText(r.explanationText)}" title="Read explanation aloud" aria-label="Read explanation aloud">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /></svg>
                  </button>
                </div>
              `
              : '';

            return `
              <div class="recap-row" data-recap-card="${cardIdx}">
                <div class="recap-row-main">
                  <div class="recap-row-left">
                    <span class="recap-unit-tag">${escapeHtmlText(r.unitCode)}</span>
                    <span class="recap-row-es">${esWordsHTML}</span>
                    <span class="recap-row-sep" aria-hidden="true">—</span>
                    <span class="recap-row-en">${escapeHtmlText(r.en)}</span>
                  </div>
                  <div class="recap-row-right">
                    <span class="recap-stat-pill${statCls}">${escapeHtmlText(statBits.join(' · '))}</span>
                    <div class="recap-row-btns">
                      <button type="button" class="recap-mini-btn" data-recap-play="${escapeHtmlText(r.spokenEs)}" title="Play">Play</button>
                      <button type="button" class="recap-mini-btn" data-recap-slow="${escapeHtmlText(r.spokenEs)}" title="Slow (0.75x)">Slow</button>
                      <button type="button" class="recap-mini-btn" data-recap-words="${escapeHtmlText(r.spokenEs)}" data-recap-card-idx="${cardIdx}" title="Word by Word">Words</button>
                      <button type="button" class="recap-remove-btn" data-recap-remove="${escapeHtmlText(r.trashKey)}" title="Remove from Recap" aria-label="Remove ${escapeHtmlText(r.es)} from Recap">✕</button>
                    </div>
                  </div>
                </div>
                ${explanationLineHTML}
              </div>
            `;
          })
          .join('')}
      </div>
    `;

  recapBodyEl.innerHTML = `
    <div class="recap-header">
      <div class="recap-header-left">
        <h2 class="recap-title">Recap</h2>
        <span class="recap-subtitle">
          ${allRecapItems.length} item${allRecapItems.length === 1 ? '' : 's'}
          ${dismissedCount > 0 ? ` · <button type="button" class="recap-restore-link" data-recap-restore-all>Restore ${dismissedCount} removed</button>` : ''}
        </span>
      </div>
      ${allRecapItems.length > 0
        ? `<div class="recap-header-actions">
             <button type="button" class="unit-practice-btn recap-drill-btn" data-start-recap-drill title="Practice these struggling items directly in Play mode">Drill Recap →</button>
           </div>`
        : ''}
    </div>
    ${filterChipsHTML}
    ${rowsHTML}
  `;

  // Wire issue filter chips
  recapBodyEl.querySelectorAll('[data-recap-issue]').forEach((btn) => {
    btn.addEventListener('click', () => {
      recapIssueFilter = btn.dataset.recapIssue || 'all';
      renderRecapView();
    });
  });

  // Wire unit filter chips
  recapBodyEl.querySelectorAll('[data-recap-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      recapUnitFilter = btn.dataset.recapUnit || 'all';
      renderRecapView();
    });
  });

  // Wire Drill Recap in Play button
  const drillBtn = recapBodyEl.querySelector('[data-start-recap-drill]');
  if (drillBtn) {
    drillBtn.addEventListener('click', () => {
      recapHooks.onStartRecapDrill({ unitFilter: recapUnitFilter, issueFilter: recapIssueFilter });
    });
  }

  // Wire audio playback buttons
  recapBodyEl.querySelectorAll('[data-recap-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.recapPlay;
      if (text) speakSpanish(text);
    });
  });

  recapBodyEl.querySelectorAll('[data-recap-slow]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.recapSlow;
      if (text) speakSpanish(text, 0.75);
    });
  });

  recapBodyEl.querySelectorAll('[data-recap-words]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.recapWords;
      const cardIdx = btn.dataset.recapCardIdx;
      const cardEl = recapBodyEl.querySelector(`[data-recap-card="${cardIdx}"]`);
      if (!text) return;
      const clearHighlights = () => {
        if (!cardEl) return;
        cardEl.querySelectorAll('.recap-es-word.is-active-word').forEach((el) => {
          el.classList.remove('is-active-word');
        });
      };
      speakSpanishWordByWord(text, {
        pauseMs: 420,
        rateOverride: 0.82,
        onWordStart: (idx) => {
          if (!cardEl) return;
          cardEl.querySelectorAll('.recap-es-word').forEach((el) => {
            el.classList.toggle('is-active-word', Number(el.dataset.recapWordIdx) === idx);
          });
        },
        onDone: () => {
          setTimeout(clearHighlights, 280);
        }
      });
    });
  });

  // Wire Explain Aloud buttons
  recapBodyEl.querySelectorAll('[data-recap-explain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.recapExplain;
      if (text) speakEnglishExplanation(text);
    });
  });

  // Wire Remove from Recap buttons
  recapBodyEl.querySelectorAll('[data-recap-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.recapRemove;
      if (!key) return;
      dismissWordFromRecap(key);
      renderRecapView();
    });
  });

  // Wire Restore All Removed link
  const restoreBtn = recapBodyEl.querySelector('[data-recap-restore-all]');
  if (restoreBtn) {
    restoreBtn.addEventListener('click', () => {
      restoreAllRecapWords();
      renderRecapView();
    });
  }
}
