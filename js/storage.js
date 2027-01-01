/* =====================================================================
 * LOCALSTORAGE PERSISTENCE & EXCEL (.xlsx) / CSV EXPORT
 * Stores all players purely on the client side with zero server needed.
 * ===================================================================== */

window.GMDCStorage = (() => {
  const getKey = () =>
    (window.GMDC_CONFIG && window.GMDC_CONFIG.storageKeys && window.GMDC_CONFIG.storageKeys.leaderboard) ||
    'gmdc_kbc_leaderboard_v1';

  function load() {
    try {
      const raw = localStorage.getItem(getKey());
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function save(entries) {
    try {
      localStorage.setItem(getKey(), JSON.stringify(entries));
      return true;
    } catch (e) {
      return false;
    }
  }

  function sort(entries) {
    return [...entries].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.timeSec !== b.timeSec) return a.timeSec - b.timeSec;
      return (a.timestamp || 0) - (b.timestamp || 0);
    });
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.round(sec));
    if (s < 60) return `${s}s`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}m ${rem < 10 ? '0' : ''}${rem}s`;
  }

  function exportCSV(sorted) {
    if (!sorted.length) return false;
    const headers = ['Rank', 'Player Name', 'Language', 'Score (PTS)', 'Correct', 'Total', 'Accuracy (%)', 'Time (Sec)', 'Time Formatted', 'Lifelines Used', 'Lifelines Detail', 'Recorded At'];
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [headers.map(esc).join(',')];
    sorted.forEach((r, idx) => {
      lines.push([
        idx + 1, r.name, (r.lang || 'EN').toUpperCase(), r.score, r.correct, r.total || 10, r.accuracy,
        r.timeSec, formatTime(r.timeSec), r.lifelinesUsed ?? 0,
        r.lifelinesDetail || 'None', r.timestamp ? new Date(r.timestamp).toLocaleString('en-IN') : ''
      ].map(esc).join(','));
    });
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `GMDC_Quiz_Leaderboard_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    return true;
  }

  function exportExcel(sorted) {
    if (!sorted.length) return { ok: false, reason: 'empty' };
    const cfg = window.GMDC_CONFIG || {};
    const filename = `GMDC_Quiz_Leaderboard_${new Date().toISOString().slice(0, 10)}.xlsx`;

    if (window.XLSX && window.XLSX.utils) {
      const rows = sorted.map((r, idx) => ({
        'Rank': idx + 1,
        'Player Name': r.name,
        'Language': (r.lang || 'EN').toUpperCase(),
        'Score (PTS)': r.score,
        'Correct Answers': r.correct,
        'Total Questions': r.total || 10,
        'Accuracy (%)': r.accuracy,
        'Time Taken (Sec)': r.timeSec,
        'Time Formatted': formatTime(r.timeSec),
        'Lifelines Used Count': r.lifelinesUsed ?? 0,
        'Lifelines Detail': r.lifelinesDetail || 'None',
        'Recorded At': r.timestamp ? new Date(r.timestamp).toLocaleString('en-IN') : ''
      }));
      const wb = window.XLSX.utils.book_new();
      const ws = window.XLSX.utils.json_to_sheet(rows);
      ws['!cols'] = [
        { wch: 6 }, { wch: 24 }, { wch: 10 }, { wch: 13 }, { wch: 16 }, { wch: 15 },
        { wch: 14 }, { wch: 16 }, { wch: 15 }, { wch: 18 }, { wch: 30 }, { wch: 22 }
      ];
      window.XLSX.utils.book_append_sheet(wb, ws, 'Leaderboard');

      const summaryRows = [
        { Metric: 'Event Name', Value: cfg.eventTitle || 'GMDC Mineral & Energy Challenge' },
        { Metric: 'Organization', Value: cfg.organization || 'Gujarat Mineral Development Corporation Ltd.' },
        { Metric: 'Export Date', Value: new Date().toLocaleString('en-IN') },
        { Metric: 'Total Participants', Value: sorted.length },
        { Metric: 'Top Player', Value: `${sorted[0].name} (${sorted[0].score} PTS)` },
        { Metric: 'Average Score (PTS)', Value: Math.round(sorted.reduce((s, r) => s + r.score, 0) / sorted.length) },
        { Metric: 'Average Accuracy (%)', Value: Math.round(sorted.reduce((s, r) => s + r.accuracy, 0) / sorted.length) },
        { Metric: 'Average Time Taken', Value: formatTime(Math.round(sorted.reduce((s, r) => s + r.timeSec, 0) / sorted.length)) }
      ];
      const wsSum = window.XLSX.utils.json_to_sheet(summaryRows);
      wsSum['!cols'] = [{ wch: 24 }, { wch: 52 }];
      window.XLSX.utils.book_append_sheet(wb, wsSum, 'Summary');

      window.XLSX.writeFile(wb, filename);
      return { ok: true, mode: 'xlsx', filename };
    }

    exportCSV(sorted);
    return { ok: true, mode: 'csv' };
  }

  return { load, save, sort, formatTime, exportExcel, exportCSV };
})();
