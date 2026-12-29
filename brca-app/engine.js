// BRCA1/2 test öncesi taşıyıcılık olasılığı: v7 hesap motoru (JavaScript).
// Python kaynağı: arifsolmaz/brca deposundaki v7_core.py. Bu dosya onun birebir karşılığıdır;
// tests/karsilastir.mjs iki motorun aynı sonucu verdiğini sınar.
// Araştırma amaçlıdır; klinik karar için tek başına kullanılmaz.
const BRCA = (function () {
  const FAMILY_KEYS = ["fdr_breast_lt40", "fdr_breast_ge40", "sdr_breast_lt40", "sdr_breast_ge40",
    "tdr_breast", "fdr_ovary", "sdr_ovary", "fdr_other"];
  const DX = ["breast", "bilateral", "breast_ovary", "male", "ovarian"];

  function sigmoid(z) {
    if (z >= 0) return 1 / (1 + Math.exp(-z));
    const ez = Math.exp(z);
    return ez / (1 + ez);
  }

  // Python'un round() işlevi gibi: tam yarımda çift sayıya yuvarlar.
  function roundHalfEven(x) {
    const f = Math.floor(x), d = x - f;
    if (d < 0.5) return f;
    if (d > 0.5) return f + 1;
    return f % 2 === 0 ? f : f + 1;
  }

  function isBlank(v) {
    return v === null || v === undefined || ["", "unknown", "none", "bilinmiyor"].includes(String(v).trim().toLowerCase());
  }

  function normalize(raw) {
    const sexRaw = String(raw.sex || "").trim().toUpperCase();
    const dxRaw = String(raw.dx || "breast").trim().toLowerCase();
    if (!DX.includes(dxRaw)) throw new Error("Desteklenmeyen tanı: " + dxRaw);
    let dx, sex;
    if (["M", "MALE", "ERKEK"].includes(sexRaw) && (dxRaw === "breast" || dxRaw === "bilateral")) { dx = "male"; sex = "M"; }
    else if (dxRaw === "male") { dx = "male"; sex = "M"; }
    else { dx = dxRaw; sex = "F"; }

    let age = null;
    if (!(raw.age === null || raw.age === undefined || String(raw.age).trim() === "")) {
      age = Math.max(18, Math.min(95, Number(raw.age)));
      if (Number.isNaN(age)) throw new Error("Yaş sayı olmalı");
    }
    let grade = null;
    if (!isBlank(raw.grade)) {
      grade = String(raw.grade).trim().toLowerCase();
      if (!["g1", "g2", "g3"].includes(grade)) throw new Error("Desteklenmeyen derece: " + raw.grade);
    }
    let tnbc;
    if (dx === "ovarian") tnbc = 0;
    else if (isBlank(raw.tnbc)) tnbc = null;
    else if (typeof raw.tnbc === "number" || typeof raw.tnbc === "boolean") tnbc = Number(raw.tnbc) ? 1 : 0;
    else tnbc = ["1", "true", "yes", "tnbc"].includes(String(raw.tnbc).toLowerCase()) ? 1 : 0;

    const region = (isBlank(raw.region) || String(raw.region).trim().toLowerCase() === "unspecified")
      ? null : String(raw.region).trim().toLowerCase();

    const v = { sex, dx, age, grade, tnbc, region, urg_dec: !!raw.urg_dec, urg_fam: !!raw.urg_fam };
    for (const k of FAMILY_KEYS) v[k] = Math.max(0, Math.min(10, Math.trunc(Number(raw[k] || 0))));
    return v;
  }

  function scoreComplete(age, dx, grade, tnbc, region, fam, m) {
    const c = m.coef;
    let z = m.intercept + c.age * age;
    for (const k of FAMILY_KEYS) z += c[k] * fam[k];
    z += c.tnbc * (dx === "ovarian" ? 0 : tnbc);
    z += c["dx=" + dx] || 0;
    z += c["grade=" + grade] || 0;
    z += c["region=" + region] || 0;
    return { z, pRaw: sigmoid(z), pCal: sigmoid(m.platt.a + m.platt.b * z) };
  }

  // Boş bırakılan alanlar kohort dağılımı üzerinden ortalanır; olası aralık da döner.
  function predict(raw, m) {
    const v = normalize(raw), marg = m.marginalization, blank = [];
    const fam = {};
    for (const k of FAMILY_KEYS) fam[k] = v[k];
    let ageO, gradeO, tnbcO, regO;
    if (v.age === null) { blank.push("age"); ageO = marg.age_by_dx[v.dx].map((it) => [it.age, it.weight]); }
    else ageO = [[v.age, 1]];
    if (v.grade === null) { blank.push("grade"); gradeO = Object.entries(marg.grade_probs).filter((e) => e[1] > 0); }
    else gradeO = [[v.grade, 1]];
    if (v.tnbc === null) { blank.push("tnbc"); tnbcO = [[0, marg.tnbc_probs_breast["0"]], [1, marg.tnbc_probs_breast["1"]]]; }
    else tnbcO = [[v.tnbc, 1]];
    if (v.region === null) { blank.push("region"); regO = Object.entries(marg.region_probs).filter((e) => e[1] > 0); }
    else regO = [[v.region, 1]];

    let W = 0, sCal = 0, sRaw = 0, pMin = Infinity, pMax = -Infinity;
    for (const [a, aw] of ageO) for (const [g, gw] of gradeO) for (const [t, tw] of tnbcO) for (const [r, rw] of regO) {
      const w = aw * gw * tw * rw;
      if (w <= 0) continue;
      const s = scoreComplete(a, v.dx, g, t, r, fam, m);
      W += w; sCal += w * s.pCal; sRaw += w * s.pRaw;
      pMin = Math.min(pMin, s.pCal); pMax = Math.max(pMax, s.pCal);
    }
    W = Math.max(1e-12, W);
    return { inputs: v, pCal: sCal / W, pRaw: sRaw / W, pMin, pMax, blank };
  }

  function points(v, m) {
    const cap2 = (x) => Math.min(2, x);
    const ev = {
      tnbc: v.tnbc === 1 ? 1 : 0,
      grade3: v.grade === "g3" ? 1 : 0,
      fdr_breast_lt40: cap2(v.fdr_breast_lt40), fdr_breast_ge40: cap2(v.fdr_breast_ge40),
      sdr_breast: cap2(v.sdr_breast_lt40 + v.sdr_breast_ge40), tdr_breast: cap2(v.tdr_breast),
      fdr_ovary: cap2(v.fdr_ovary), sdr_ovary: cap2(v.sdr_ovary),
      bilateral: v.dx === "bilateral" ? 1 : 0, breast_ovary: v.dx === "breast_ovary" ? 1 : 0,
      ovarian: v.dx === "ovarian" ? 1 : 0, male: v.dx === "male" ? 1 : 0,
    };
    let total = 0;
    const breakdown = [];
    for (const it of m.points.items) {
      const x = ev[it.key] || 0, c = x * it.points;
      total += c;
      if (c) breakdown.push({ key: it.key, tr: it.tr, count: x, subtotal: c });
    }
    const cuts = m.points.points_cuts;
    return { total, lane: total >= cuts.rapid ? 2 : total >= cuts.fast ? 1 : 0, breakdown };
  }

  // Şerit: 0 olağan sıra, 1 öncelikli, 2 acil. Kural A: kart, model ve Adım 0'ın en yükseği.
  function decide(raw, m) {
    const pred = predict(raw, m), v = pred.inputs, pts = points(v, m), mc = m.points.model_cuts;
    const modelLane = pred.pCal >= mc.rapid ? 2 : pred.pCal >= mc.fast ? 1 : 0;
    let step0 = 0;
    const reasons = [];
    if (v.urg_dec) { step0 = Math.max(step0, 2); reasons.push("urg_dec"); }
    if (v.urg_fam) { step0 = Math.max(step0, 1); reasons.push("urg_fam"); }
    if (v.dx === "ovarian" || v.dx === "breast_ovary") { step0 = Math.max(step0, 1); reasons.push("ovarian"); }
    if (v.dx === "male" || v.sex === "M") { step0 = Math.max(step0, 1); reasons.push("male"); }
    const lane = Math.max(pts.lane, modelLane, step0);
    const brca2 = v.dx === "male" || ((v.dx === "breast" || v.dx === "bilateral") && v.tnbc !== 1) || lane === 0 || pred.pCal < 0.10;
    return {
      inputs: v, pCal: pred.pCal, pMin: pred.pMin, pMax: pred.pMax, blank: pred.blank,
      points: pts, modelLane, step0Lane: step0, step0Reasons: reasons, lane, rapid: lane === 2,
      oneInN: Math.max(1, roundHalfEven(1 / Math.max(pred.pCal, 1e-9))),
      suppressOneInN: v.urg_fam, brca2Prominent: brca2,
    };
  }

  // Modelle gelen 47 sentetik profilin hepsinde sonuç kayıtlı değerle aynı mı?
  function selftest(m, tol) {
    tol = tol || 1e-9;
    let ok = 0;
    for (const c of m.selftest_vectors_v7 || []) {
      const r = predict(c.inputs, m);
      if (Math.abs(r.pCal - c.p_cal) < tol && Math.abs(r.pRaw - c.p_raw) < tol) ok += 1;
    }
    return { ok, n: (m.selftest_vectors_v7 || []).length };
  }

  return { FAMILY_KEYS, normalize, predict, points, decide, selftest };
})();
if (typeof module !== "undefined") module.exports = BRCA;
