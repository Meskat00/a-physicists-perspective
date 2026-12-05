/* Olympiads data — BdPhO past papers (source: bdpho.org, checked 2026-12-05).
   IMPORTANT: BdPhO publishes past papers as PDF files ONLY. There is no
   per-question HTML text on bdpho.org, so this file lists whole PDF sets,
   never individual questions.
   - Every URL below is a VERBATIM https://admin.bdpho.org/assets/uploads/
     past-paper/<timestamp>_<filename> link, read from bdpho.org's own
     "Open" links (live outlink resolution) or, for 25 rows whose listing
     pages never served a fresh crawl, from the original 2026-12-05
     consolidated browser inventory (same source, same links).
   - NO URL here was constructed or guessed. Filenames keep their literal
     spaces (encoded as %20 by enc() below) and stray spaces.
   - status 'verified' = PDF link verified. 'empty' = table checked, no
     PDFs uploaded yet. 'unchecked' = row exists but its PDF link could
     not be verified (only 16th B Sets 1 & 4: the listing page never
     renders and the old question/1748763652/ link fails to fetch).
   - 237 of 239 rows verified (16th: 21/23). 1st + 17th BdPhO are empty.
   URL pattern: https://www.bdpho.org/past-paper/<edition>/<cat-id>
   where cat-id 4=A, 5=B, 6=C, 7=D. */
(function () {
"use strict";

var CAT_IDS = { A: 4, B: 5, C: 6, D: 7 };
var CATS = ["A", "B", "C", "D"];
var UP = "https://admin.bdpho.org/assets/uploads/past-paper/";

function srcPage(ed, cat) {
  return "https://www.bdpho.org/past-paper/" + ed + "/" + CAT_IDS[cat];
}
function enc(s) { return s.split(" ").join("%20"); }
function U(file) { return UP + enc(file); }
function S(title, kind, pdf, note) {
  return { title: title, kind: kind, pdf: pdf, note: note || null };
}
function round(status, sets, source, note) {
  return { status: status, source: source, sets: sets || [], note: note || null };
}
/* sequential "Question set N" rows from a filename list (N starts at 1) */
function seq(files, kind) {
  return files.map(function (f, i) {
    return S("Question set " + (i + 1), kind || "question", U(f));
  });
}

/* --- Skeleton: every edition 1-17 × category A-D × round, unchecked --- */
var editions = {};
for (var ed = 1; ed <= 17; ed++) {
  var cats = {};
  CATS.forEach(function (c) {
    cats[c] = {
      regional: round("unchecked", [], srcPage(ed, c)),
      national: round("unchecked", [], srcPage(ed, c))
    };
  });
  editions[ed] = { ed: ed, categories: cats };
}
function setRound(ed, cat, rnd, status, sets, note) {
  editions[ed].categories[cat][rnd] = round(status, sets, srcPage(ed, cat), note);
}
function markEmpty(ed, cat) {
  setRound(ed, cat, "regional", "empty", []);
  setRound(ed, cat, "national", "empty", []);
}

/* --- Verified EMPTY (checked 2026-12-05: tables exist, no PDFs yet) --- */
["A", "B", "C", "D"].forEach(function (c) { markEmpty(17, c); });
["A", "B", "C", "D"].forEach(function (c) { markEmpty(1, c); });
markEmpty(12, "D"); markEmpty(11, "D"); markEmpty(10, "D");
markEmpty(9, "D"); markEmpty(8, "D"); markEmpty(7, "D");
markEmpty(6, "A"); markEmpty(6, "D");
markEmpty(5, "A"); markEmpty(5, "D");
markEmpty(4, "A"); markEmpty(4, "B"); markEmpty(4, "D");
markEmpty(3, "D"); markEmpty(2, "D");
/* 13th D has a Selection + Regional round but NO National paper */
setRound(13, "D", "national", "empty", []);

/* --- 16th BdPhO (2026), Regional Round only — 21 of 23 verified --- */
setRound(16, "A", "regional", "verified", [
  S("Question Set 1", "question", U("1766645855_Category A - Question set 1.pdf")),
  S("Question Set 2", "question", U("1767263633_Category A - Question set 2.pdf")),
  S("Question Set 3", "question", U("1767263754_Category A - Question set 3.pdf")),
  S("Question Set 4", "question", U("1767263962_Category-A Question set 4.pdf")),
  S("Question Set 5", "question", U("1767264107_Category-A Question set 5.pdf")),
  S("Question set 6", "question", U("1788765006_Category A - Question set 6.pdf"),
    "এই ফাইলটির টাইমস্ট্যাম্প আলাদা (1788765006)")
]);
/* 16/B: Sets 1 & 4 could NOT be verified — the listing page never renders
   its rows, no uploads/past-paper file surfaced in search, and the old
   question/1748763652/ link fails to fetch. The 4 verified sets are listed;
   the round note says so. */
setRound(16, "B", "regional", "verified", [
  S("Question Set 2", "question", U("1767263654_Category B - Question set 2.pdf")),
  S("Question Set 3", "question", U("1767263776_Category B - Question set 3.pdf")),
  S("Question Set 5", "question", U("1767264133_Category-B Question set 5.pdf")),
  S("Question set 6", "question", U("1788764969_Category B - Question set 6.pdf"))
], "এই পর্বের “Question Set 1” ও “Question Set 4” সেটের PDF লিংক যাচাই করা যায়নি — bdpho.org-এর পাতাটি খোলে না।");
setRound(16, "C", "regional", "verified", [
  S("Question Set 1", "question", U("1766645925_Category C - Question set 1.pdf")),
  S("Question Set 2", "question", U("1767263677_Category C - Question set 2.pdf")),
  S("Question Set 3", "question", U("1767263815_Category C - Question set 3.pdf")),
  S("Question Set 4", "question", U("1767264006_Category-C Question set 4.pdf")),
  S("Question Set 5", "question", U("1767264155_Category-C Question set 5.pdf")),
  S("Question set 6", "question", U("1788764934_Category C - Question set 6.pdf"))
]);
setRound(16, "D", "regional", "verified", [
  S("Question Set 1", "question", U("1766645948_Category D - Question set 1.pdf")),
  S("Question Set 2", "question", U("1767263699_Category D - Question set 2.pdf")),
  S("Question Set 3", "question", U("1767263836_Category D - Question set 3.pdf")),
  S("Question Set 4", "question", U("1767264027_Category-D Question set 4.pdf")),
  /* bdpho.org row is titled "Question Set 6" but its file is "Question set 5.pdf";
     there is no "Set 5" row. Verified live 2026-12-05. */
  S("Question Set 6", "question", U("1767264180_Category-D Question set 5.pdf"),
    "bdpho.org-এ এই সারির শিরোনাম “Question Set 6”, কিন্তু ফাইলটি “Question set 5.pdf”")
]);
setRound(16, "A", "national", "empty", []);
setRound(16, "B", "national", "empty", []);
setRound(16, "C", "national", "empty", []);
setRound(16, "D", "national", "empty", []);

/* --- 15th BdPhO (2025) — 56 verified (14 per category) --- */
function q15sol(cat, n, ts) {
  return S("Solution Question set " + n, "solution",
    U(ts + "_Set-" + n + " Details Solution 2025-Cat-" + cat + ".pdf"));
}
["A", "B", "C", "D"].forEach(function (cat) {
  var q1 = {
    A: "1740148990_Category_A_Set-1.pdf",
    B: "1740149157_Category_B_Set-1.pdf",
    C: "1740149370_Category_C_Set-1.pdf",
    D: "1740149518_Category_D_Set-1.pdf"
  }[cat];
  var qn = {
    A: ["1740149025_Cat-A Set-2.pdf", "1740149046_Cat-A Set-3.pdf", "1740149068_Cat-A Set-4.pdf", "1740149088_Cat-A Set-5.pdf", "1740149109_Cat-A Set-6.pdf"],
    B: ["1740149246_Cat-B Set-2.pdf", "1740149265_Cat-B Set-3.pdf", "1740149285_Cat-B Set-4.pdf", "1740149305_Cat-B Set-5.pdf", "1740149323_Cat-B Set-6.pdf"],
    C: ["1740149388_Cat-C Set-2.pdf", "1740149407_Cat-C Set-3.pdf", "1740149426_Cat-C Set-4.pdf", "1740149447_Cat-C Set-5.pdf", "1740149468_Cat-C Set-6.pdf"],
    D: ["1740149537_Cat-D Set-2.pdf", "1740149563_Cat-D Set-3.pdf", "1740149584_Cat-D Set-4.pdf", "1740149609_Cat-D Set-5.pdf", "1740149631_Cat-D Set-6.pdf"]
  }[cat];
  var solTs = {
    A: ["1795187156", "1795187198", "1795187220", "1795187248", "1795187275", "1795187304"],
    B: ["1795240853", "1795240876", "1795240901", "1795240924", "1795240948", "1795240981"],
    C: ["1795243545", "1795243592", "1795243624", "1795243655", "1795243695", "1795243723"],
    D: ["1795244217", "1795244250", "1795244288", "1795244336", "1795244375", "1795244401"]
  }[cat];
  var sets = [S("Question Set 1", "question", U(q1))];
  qn.forEach(function (f, i) {
    sets.push(S("Question Set " + (i + 2), "question", U(f)));
  });
  solTs.forEach(function (ts, i) { sets.push(q15sol(cat, i + 1, ts)); });
  setRound(15, cat, "regional", "verified", sets);
});
setRound(15, "A", "national", "verified", [
  S("National Round Question", "question", U("1795187682_National round Cat-A.pdf")),
  S("Solution National Question", "solution", U("1795187866_Solution Cat-A 2025 National question.pdf"))
]);
setRound(15, "B", "national", "verified", [
  S("National round question", "question", U("1795241415_National round Cat-B.pdf")),
  S("Solution of National Question", "solution", U("1795241451_Solution Cat-B 2025 National question.pdf"))
]);
setRound(15, "C", "national", "verified", [
  S("National round question", "question", U("1795243883_National round Cat-C.pdf")),
  S("Solution of National question", "solution", U("1795243921_Solution Cat-C 2025 National question.pdf"))
]);
setRound(15, "D", "national", "verified", [
  S("National round question", "question", U("1795244502_National round Cat-D.pdf")),
  S("Solution of National question", "solution", U("1795244576_Solution Cat-D 2025 National question.pdf"))
]);

/* --- 14th BdPhO (2024) — 28 verified (7 per category) --- */
[["A", ["1728713521", "1728713562", "1728713594", "1728713623", "1728713650", "1728713677"], "1740149875"],
 ["B", ["1728713737", "1728713760", "1728713795", "1728714326", "1728714354", "1728714402"], "1740149904"],
 ["C", ["1728714471", "1728714490", "1728714555", "1728714577", "1728714597", "1728714624"], "1740149920"],
 ["D", ["1728714671", "1728714691", "1728714712", "1728714730", "1728714751", "1728714797"], "1740149937"]
].forEach(function (row) {
  var cat = row[0];
  setRound(14, cat, "regional", "verified", row[1].map(function (ts, i) {
    return S("Question set " + (i + 1), "question",
      U(ts + "_Cat-" + cat + " set-" + (i + 1) + ".pdf"));
  }));
  setRound(14, cat, "national", "verified", [
    S("National Round Question", "question",
      U(row[2] + "_National 2024 Cat-" + cat + ".pdf"))
  ]);
});

/* --- 13th BdPhO (2023) — 31 verified --- */
setRound(13, "A", "regional", "verified", seq([
  "1701353129_Regional Round Cat-A set 1.pdf",
  "1701353247_Regional Round Cat-A set 2.pdf",
  "1701353283_Regional Round Cat-A set 3.pdf",
  "1701353308_Regional Round Cat-A set 4.pdf",
  "1701353331_Regional Round Cat-A set 5.pdf",
  "1701353363_Regional Round Cat-A set 6.pdf"
]));
setRound(13, "A", "selection", "verified", [
  S("Selection Round", "question", U("1701353525_Selection Round Category A.pdf"))
]);
setRound(13, "A", "national", "verified", [
  S("National Round Question", "question", U("1707913353_2023 National Cat-A.pdf"))
]);
setRound(13, "B", "selection", "verified", [
  S("Selection Round", "question", U("1701353629_Selection Round Category B.pdf"))
]);
setRound(13, "B", "regional", "verified", [
  "1701353776_Regional Round Cat-B set 1.pdf",
  "1701353796_Regional Round Cat-B set 2.pdf",
  "1701353816_Regional Round Cat-B set 3.pdf",
  "1701353847_Regional Round Cat-B set 4.pdf",
  "1701353870_Regional Round Cat-B set 5.pdf",
  "1701353890_Regional Round Cat-B set 6.pdf"
].map(function (f, i) {
  return S("Question Set " + (i + 1), "question", U(f));
}));
setRound(13, "B", "national", "verified", [
  S("National Round Question", "question", U("1707913383_2023 National Cat-B.pdf"))
]);
setRound(13, "C", "selection", "verified", [
  S("Selection Round", "question", U("1701428704_Selection Round Category C.pdf"))
]);
setRound(13, "C", "regional", "verified", [
  S("Question set 1", "question", U("1701428830_Regional Round Cat-C set 1.pdf")),
  S("Question set 2", "question", U("1701428853_Regional Round Cat-C set 2.pdf")),
  S("Question set 3", "question", U("1701428875_Regional Round Cat-C set 3.pdf")),
  S("Question set 4", "question", U("1701428894_Regional Round Cat-C set 4.pdf")),
  S("Question Set 5", "question", U("1701429194_Regional Round Cat-C set 5.pdf")),
  S("Question Set 6", "question", U("1701429214_Regional Round Cat-C set 6.pdf"))
]);
setRound(13, "C", "national", "verified", [
  S("National Round Question", "question", U("1707913443_2023 National Cat-C.pdf"))
]);
setRound(13, "D", "selection", "verified", [
  S("Selection round", "question", U("1701428725_Selection Round Category D.pdf"))
]);
setRound(13, "D", "regional", "verified", seq([
  "1701494756_Regional round Cat-D set 1.pdf",
  "1701494774_Regional round Cat-D set 2.pdf",
  "1701494796_Regional round Cat-D set 3.pdf",
  "1701494818_Regional round Cat-D set 4.pdf",
  "1701494837_Regional round Cat-D set 5.pdf",
  "1701494856_Regional round Cat-D set 6.pdf"
]));

/* --- 12th BdPhO (2022) — 9 verified (3 per category A–C) --- */
/* Selection + Regional rows have BLANK titles on bdpho.org; labels come
   from the filenames ("Selection Round" / "Regional Round (MCQ)"). */
[["A", "1701495176_Selection Round Cat A.pdf", "1701495289_Regional Round Cat A mcq.pdf", "1707913518_2022 National Cat-A.pdf"],
 ["B", "1701495236_Selection Round Cat B.pdf", "1701495304_Regional Round Cat B mcq.pdf", "1707913536_2022 National Cat-B.pdf"],
 ["C", "1701495250_Selection Round Cat C.pdf", "1701495322_Regional Round Cat C mcq.pdf", "1707913562_2022 National Cat-C.pdf"]
].forEach(function (row) {
  var cat = row[0];
  var blankNote = "bdpho.org-এ এই সারির শিরোনাম খালি; ফাইলের নাম থেকে নেওয়া।";
  setRound(12, cat, "selection", "verified", [
    S("Selection Round", "question", U(row[1]), blankNote)
  ]);
  setRound(12, cat, "regional", "verified", [
    S("Regional Round (MCQ)", "question", U(row[2]), blankNote)
  ]);
  setRound(12, cat, "national", "verified", [
    S("National Round Question", "question", U(row[3]))
  ]);
});

/* --- 11th BdPhO (2021) — 9 verified (3 per category A–C) --- */
[["A", "1701495509_Selection round Category-A.pdf", "1701691010_Regional round Category-A.pdf", "1707913610_2021 National Cat-A.pdf"],
 ["B", "1701495531_Selection round Category-B.pdf", "1701691027_Regional round Category-B.pdf", "1707913627_2021 National Cat-B.pdf"],
 ["C", "1701495546_Selection round Category-C.pdf", "1701691040_Regional round Category-C.pdf", "1707913648_2021 National Cat-C.pdf"]
].forEach(function (row) {
  var cat = row[0];
  var blankNote = "bdpho.org-এ এই সারির শিরোনাম খালি; ফাইলের নাম থেকে নেওয়া।";
  setRound(11, cat, "selection", "verified", [
    S("Selection Round", "question", U(row[1]), blankNote)
  ]);
  setRound(11, cat, "regional", "verified", [
    S("Regional Round", "question", U(row[2]), blankNote)
  ]);
  setRound(11, cat, "national", "verified", [
    S("National Round Question", "question", U(row[3]))
  ]);
});

/* --- 10th BdPhO (2020) — 22 verified (filenames keep their stray spaces) --- */
setRound(10, "A", "regional", "verified", seq([
  "1701691257_Regional round Set 1 Cat-A.pdf",
  "1701691283_Regional round Set 2 Cat- A.pdf",
  "1701691308_Regional round Set 3 Cat- A.pdf",
  "1701691341_Regional round Set 4 Cat-A.pdf",
  "1701691361_Regional round Set 5 Cat-A.pdf",
  "1701691383_Regional round Set 6 Cat- A  .pdf",
  "1701691399_Regional round Set 7 Cat-A .pdf"
]));
setRound(10, "B", "regional", "verified", seq([
  "1701691573_Regional round Set 1 Cat-B.pdf",
  "1701691591_Regional round Set 2 Cat-B.pdf",
  "1701691607_Regional round Set 3 Cat-B.pdf",
  "1701691631_Regional round Set 4 Cat-B.pdf",
  "1701691651_Regional round Set 5 Cat-B.pdf",
  "1701691670_Regional round Set 6 Cat-B .pdf",
  "1701691688_Regional round Set 7 Cat-B .pdf"
]));
setRound(10, "B", "national", "verified", [
  S("National Round Question", "question", U("1707913691_2020 National Cat-B.pdf"))
]);
setRound(10, "C", "regional", "verified", seq([
  "1701691740_Regional round Set 1 Cat-C.pdf",
  "1701691775_Regional round Set 2 Cat-C.pdf",
  "1701691799_Regional round Set 3 Cat-C.pdf",
  "1701701245_Regional round Set 4 Cat- C.pdf",
  "1701701269_Regional round Set 5 Cat-C.pdf",
  "1701701291_Regional round Set 6 Cat-C.pdf",
  "1701701311_Regional round Set 7 Cat-C .pdf"
]));
setRound(10, "A", "national", "empty", []);
setRound(10, "C", "national", "empty", []);

/* --- 9th BdPhO (2019) — 22 verified --- */
setRound(9, "A", "regional", "verified", [
  S("Question set 1", "question", U("1701778769_Regional round set-1.pdf")),
  S("Question set 2", "question", U("1701778790_Regional round set-2.pdf")),
  S("Question set 3", "question", U("1701778808_Regional round set-3.pdf")),
  S("Question set 5", "question", U("1701778846_Regional round set-5.pdf")),
  S("Question set 6", "question", U("1701778869_Regional round set-6.pdf")),
  S("Question set 7", "question", U("1701778889_Regional round set-7.pdf"))
]);
setRound(9, "B", "regional", "verified", seq([
  "1701778975_Regional round set-1.pdf",
  "1701778993_Regional round set-2.pdf",
  "1701779012_Regional round set-3.pdf",
  "1701779038_Regional round set-4.pdf",
  "1701779055_Regional round set-5.pdf",
  "1701779077_Regional round set-6.pdf",
  "1701779097_Regional round set-7.pdf"
]));
/* 9/C lists "Question set 4" TWICE (Sl 1 and Sl 5) with two different
   files — kept in the page's own order, labelled (a) and (b). */
setRound(9, "C", "regional", "verified", [
  S("Question set 4 (a)", "question", U("1701778827_Regional round set-4.pdf"),
    "bdpho.org-এ “Question set 4” শিরোনামে দুটি আলাদা সেট আছে — এটি প্রথমটি (Sl 1)।"),
  S("Question set 1", "question", U("1701779237_Regional round set-1.pdf")),
  S("Question set 2", "question", U("1701779255_Regional round set-2.pdf")),
  S("Question set 3", "question", U("1701779277_Regional round set-3.pdf")),
  S("Question set 4 (b)", "question", U("1701779300_Regional round set-4.pdf"),
    "bdpho.org-এ “Question set 4” শিরোনামে দুটি আলাদা সেট আছে — এটি দ্বিতীয়টি (Sl 5)।"),
  S("Question set 5", "question", U("1701779320_Regional round set-5.pdf")),
  S("Question set 6", "question", U("1701779336_Regional round set-6.pdf")),
  S("Question set 7", "question", U("1701779354_Regional round set-7.pdf"))
]);
setRound(9, "C", "national", "verified", [
  S("National Round Question", "question", U("1707913735_2019 National Cat-C.pdf"))
]);
setRound(9, "A", "national", "empty", []);
setRound(9, "B", "national", "empty", []);

/* --- 8th BdPhO (2018) — 25 verified --- */
setRound(8, "A", "regional", "verified", [
  S("Question set 1", "question", U("1707912514_Regional round Cat-A set-1.pdf")),
  S("Question set 2", "question", U("1707912547_Regional round Cat-A set-2.pdf")),
  S("Question set 3", "question", U("1707912570_Regional round Cat-A set-3.pdf")),
  S("Question set 4", "question", U("1707912595_Regional round Cat-A set-4.pdf")),
  S("Question set 5", "question", U("1707912615_Regional round Cat-A set5.pdf")),
  S("Question set 6", "question", U("1707912634_Regional round Cat-A set-6.pdf")),
  S("Question set 7", "question", U("1707912662_Regional round Cat-A set-7.pdf")),
  S("Question set 8", "question", U("1707912684_Regional round Cat-A set-8.pdf"))
]);
setRound(8, "B", "regional", "verified", [
  S("Question set 1", "question", U("1707912774_Regional round Cat-B set-1.pdf")),
  S("Question set 2", "question", U("1707912796_Regional round Cat-B set-2.pdf")),
  S("Question set 3", "question", U("1707912831_Regional round Cat-B set-3.pdf")),
  S("Question set 4", "question", U("1707912860_Regional round Cat-B set-4.pdf")),
  S("Question set 5", "question", U("1707912880_Regional round Cat-B set-5.pdf")),
  S("Question set 6", "question", U("1707912909_Regional round Cat-B set-6.pdf")),
  /* bdpho.org quirk: the "Question set 7" row links to a file NAMED set-8,
     whose content is identical to the Set 8 file — no distinct Set 7 PDF
     exists. The row keeps its own (live) link. */
  S("Question set 7", "question", U("1707912930_Regional round Cat-B set-8.pdf"),
    "এই সারির লিংকটি Set 8 নামের ফাইলে যায় — Set 7-এর আলাদা কোনো ফাইল নেই।"),
  S("Question set 8", "question", U("1707912962_Regional round Cat-B set-8.pdf"))
]);
setRound(8, "B", "national", "verified", [
  S("National Round Question", "question", U("1707913766_2018 National Cat-B.pdf"))
]);
setRound(8, "C", "regional", "verified", [
  S("Question set 1", "question", U("1707912986_Regional round Cat-C set-1.pdf")),
  S("Question set 2", "question", U("1707913099_Regional round Cat-C set-2.pdf")),
  S("Question set 3", "question", U("1707913030_Regional round Cat-C set-3.pdf")),
  S("Question set 4", "question", U("1707913052_Regional round Cat-C set-4.pdf")),
  S("Question set 5", "question", U("1707913072_Regional round Cat-C set-5.pdf")),
  S("Question set 6", "question", U("1707913125_Regional round Cat-C set-6.pdf")),
  S("Question set 7", "question", U("1707913146_Regional round Cat-C set-7.pdf"))
]);
setRound(8, "C", "national", "verified", [
  S("National Round Question", "question", U("1707913790_2018 National Cat-C.pdf"))
]);
setRound(8, "A", "national", "empty", []);

/* --- 7th–2nd BdPhO: National Round only --- */
[["7", "2017", ["A", "1707913838"], ["B", "1707913860"], ["C", "1707913878"]],
 ["6", "2016", ["B", "1707913922"], ["C", "1707913940"]],
 ["5", "2015", ["B", "1707913995"], ["C", "1707914012"]],
 ["4", "2014", ["C", "1707914042"]],
 ["3", "2013", ["A", "1707914071"], ["B", "1707914087"], ["C", "1707914110"]],
 ["2", "2012", ["A", "1707914145"], ["B", "1707914163"], ["C", "1707914188"]]
].forEach(function (row) {
  var ed = +row[0], year = row[1];
  row.slice(2).forEach(function (pair) {
    /* these editions have a National paper only — the listing page shows
       no Regional rows, so Regional is 'empty', not 'unchecked' */
    setRound(ed, pair[0], "regional", "empty", []);
    setRound(ed, pair[0], "national", "verified", [
      S("National Round Question", "question",
        U(pair[1] + "_" + year + " National Cat-" + pair[0] + ".pdf"))
    ]);
  });
});

window.OLYMPIAD_DATA = {
  meta: {
    sourceName: "bdpho.org",
    sourceNote: "BdPhO-র অতীত প্রশ্নপত্র শুধু PDF আকারে পাওয়া যায় — bdpho.org-এ প্রশ্নভিত্তিক কোনো লেখা নেই, তাই এখানে পুরো সেটের PDF দেখানো হয়।",
    checkedOn: "2026-12-05",
    verifiedPdfCount: 237
  },
  bdpho: {
    id: "bdpho",
    short: "BdPhO",
    name: "Bangladesh Physics Olympiad",
    bn: "বাংলাদেশ পদার্থবিজ্ঞান অলিম্পিয়াড",
    note: "জাতীয় পর্যায়ের নির্বাচনী অলিম্পিয়াড — আঞ্চলিক পর্ব পেরিয়ে জাতীয় পর্ব।",
    editions: editions
  },
  others: [
    {
      id: "ipho",
      short: "IPhO",
      name: "International Physics Olympiad",
      bn: "আন্তর্জাতিক পদার্থবিজ্ঞান অলিম্পিয়াড",
      note: "বিশ্বের সবচেয়ে বড় স্কুল-পর্যায়ের পদার্থবিজ্ঞান প্রতিযোগিতা — ১৯৬৭ সাল থেকে।",
      url: "https://www.ipho-new.org/documentations/",
      urlLabel: "IPhO Secretariat — Past Problems & Solutions (1967–)",
      archiveUrl: null,
      archiveLabel: null
    },
    {
      id: "apho",
      short: "APhO",
      name: "Asian Physics Olympiad",
      bn: "এশীয় পদার্থবিজ্ঞান অলিম্পিয়াড",
      note: "এশিয়া অঞ্চলের বার্ষিক পদার্থবিজ্ঞান অলিম্পিয়াড — ২০০০ সাল থেকে।",
      url: "http://asianphysicsolympiad.org/",
      urlLabel: "অফিসিয়াল সাইট — asianphysicsolympiad.org",
      archiveUrl: "http://hkpho.phys.ust.hk/APhO_2016.html",
      archiveLabel: "Past APhO papers 2000–2017 (HKUST archive)"
    }
  ]
};
})();
