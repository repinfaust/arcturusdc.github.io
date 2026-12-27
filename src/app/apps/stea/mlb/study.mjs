// D-SITE-008 clean start through the last day before D-SITE-016.
export const sandboxDates = [];
for (let day = Date.parse('2026-07-18'); day <= Date.parse('2026-08-16'); day += 86400000) {
  sandboxDates.push(new Date(day).toISOString().slice(0, 10));
}

const graded = (pick) => !pick?.push && typeof pick?.correct === 'boolean';

export function studyView(games, now = Date.now()) {
  const pickGraded = [];
  const upcoming = [];
  let excludedCount = 0;
  const summary = {
    openerGraded: 0, openerCorrect: 0, t2hGraded: 0, t2hCorrect: 0,
    improved: 0, worsened: 0, unchanged: 0, pitcherChanged: 0,
    paired: 0, pairedOpener: 0, pairedT2h: 0,
  };
  for (const g of games) {
    if (g.status !== 'final' && g.finalTotal == null) {
      if (g.gamePk && g.opener && Date.parse(g.scheduledFirstPitch) >= now - 86400000) upcoming.push(g);
      continue;
    }
    if (!sandboxDates.includes(g.date)) continue;
    const op = g.openerPick;
    const tp = g.t2hPick;
    if (!op?.side && !tp?.side) {
      excludedCount++;
      continue;
    }
    pickGraded.push(g);
    if (graded(op)) {
      summary.openerGraded++;
      if (op.correct) summary.openerCorrect++;
    }
    if (graded(tp)) {
      summary.t2hGraded++;
      if (tp.correct) summary.t2hCorrect++;
    }
    if (graded(op) && graded(tp)) {
      summary.paired++;
      if (op.correct) summary.pairedOpener++;
      if (tp.correct) summary.pairedT2h++;
      if (g.revisionOutcome === 'improved') summary.improved++;
      else if (g.revisionOutcome === 'worsened') summary.worsened++;
      else if (g.revisionOutcome === 'unchanged') summary.unchanged++;
    }
    if (g.pitcherChangedBeforeT2h) summary.pitcherChanged++;
  }
  pickGraded.sort((a, b) => b.date.localeCompare(a.date));
  upcoming.sort((a, b) => a.scheduledFirstPitch.localeCompare(b.scheduledFirstPitch));
  return { pickGraded, upcoming, excludedCount, summary: { ...summary, total: pickGraded.length } };
}
