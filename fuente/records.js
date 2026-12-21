/* Mejores puntajes del Universo de Juegos.
   Se guardan en la base de datos del artefacto (si está disponible) y,
   además, en este navegador como respaldo. */
(function () {
  const LS = 'universo-records-v1', TOP = 10, KEEP = 15;
  let local = {};
  try { local = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { local = {}; }
  const remote = {};
  let dbp = null;
  const R = { status: 'cargando' };
  function getDb() {
    if (!dbp) {
      const c = window.claude;
      dbp = c && typeof c.use === 'function'
        ? Promise.race([Promise.resolve().then(() => c.use('db')).catch(() => null), new Promise(r => setTimeout(() => r(null), 12000))])
        : Promise.resolve(null);
    }
    return dbp;
  }
  const clean = e => ({ name: String(e.name || 'Jugador').slice(0, 14), score: Math.max(0, Math.round(+e.score || 0)), ch: (+e.ch || 0) | 0, det: String(e.det || '').slice(0, 40), t: +e.t || 0 });
  const top = a => a.slice().sort((x, y) => y.score - x.score || x.t - y.t).slice(0, TOP);
  function saveLocal() { try { localStorage.setItem(LS, JSON.stringify(local)); } catch (e) { } }
  R.list = g => remote[g] || top(local[g] || []);
  R.load = async g => {
    const db = await getDb();
    if (!db) { R.status = 'local'; return; }
    try {
      const s = await db.collection('rec_' + g).orderBy('score', 'desc').limit(KEEP + 10).get();
      const all = s.docs.filter(d => d.exists).map(d => clean(d.data()));
      remote[g] = top(all);
      R.status = 'db';
      if (!s.metadata.fromCache && s.docs.length > KEEP) for (const d of s.docs.slice(KEEP)) { try { await db.collection('rec_' + g).doc(d.id).delete(); } catch (e) { } }
    } catch (e) { if (!remote[g]) R.status = 'local'; }
  };
  /* Agrega un puntaje. Devuelve el puesto (0 = primero) si entra al top, o -1. */
  R.add = (g, entry) => {
    const e = clean(entry);
    if (!e.t) e.t = Date.now();
    if (e.score <= 0) return -1;
    const cur = R.list(g), rank = cur.filter(x => x.score >= e.score).length;
    local[g] = top([...(local[g] || []), e]); saveLocal();
    if (remote[g]) remote[g] = top([...remote[g], e]);
    getDb().then(async db => {
      if (!db) return;
      try { await db.collection('rec_' + g).add(e); await R.load(g); } catch (err) { }
    });
    return rank < TOP ? rank : -1;
  };
  window.RECORDS = R;
})();
