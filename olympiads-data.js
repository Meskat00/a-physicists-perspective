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
   where cat-id 4=A, 5=B, 6=C, 7=D.
   - flipSets: 24 sets (15th BdPhO regional) ALSO have per-question flip-card data, transcribed
     bilingual (English + Bengali) exactly as printed, with KaTeX \(...\) /
     $$...$$ math (DOUBLE backslashes in these JS string literals — see the
     2026-10-29 KaTeX audit rule). Every answer verified against the set's
     official solution PDF and independently re-solved. Key:
     "<edition>|<category>|<round>|<setIndex>". Three questions have answer
     null + trueAnswer (no printed option is correct — solved from first
     principles; see their notes).
   - nationalSets: 4 sets (15th BdPhO national, key "<edition>|<category>") with
     problem/solution cards — written problems, full worked solutions, no
     options, no scoring. */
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
    C: "1740149370_Category_C Set-1.pdf",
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
  ],
  flipSets: {
  "15|A|regional|1": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149025_Cat-A%20Set-2.pdf",
  "questions": [
    {
      "answer": 0,
      "n": 1,
      "notes": "",
      "options": [
        "Decreases (কমে যায়)",
        "Increases (বেড়ে যায়)",
        "Remains the same (অপরিবর্তিত থাকে)",
        "Is zero (শূন্য হয়)",
        "Depends on the object's mass (বস্তুর ভরের উপর নির্ভর করে)"
      ],
      "q_bn": "যদি একটি বস্তু মুক্তভাবে একটি উচ্চতা থেকে পড়ে, তাহলে তার স্থিতি শক্তি",
      "q_en": "If an object falls freely from a height, its gravitational potential energy:",
      "verifiedAgainstSolution": true,
      "why": "ভূ-পৃষ্ঠের সাপেক্ষে \\(h\\) উচ্চতায় বস্তুর মহাকর্ষীয় স্থিতিশক্তি \\(U = mgh\\)। মুক্তভাবে পড়ার সময় উচ্চতা \\(h\\) ক্রমাগত কমতে থাকে, তাই স্থিতিশক্তি গতিশক্তিতে রূপান্তরিত হয় ও কমে যায়।"
    },
    {
      "answer": 3,
      "n": 2,
      "notes": "",
      "options": [
        "\\(15\\ \\text{m/s}\\)",
        "\\(10\\ \\text{m/s}\\)",
        "\\(12\\ \\text{m/s}\\)",
        "\\(20\\ \\text{m/s}\\)",
        "\\(25\\ \\text{m/s}\\)"
      ],
      "q_bn": "একটি গাড়ি \\(3\\ \\text{m/s}^2\\) হারে ত্বরণ প্রাপ্ত হয়। \\(t = 0\\ \\text{s}\\) সময়ে তার গতি \\(5\\ \\text{m/s}\\) হলে 5 সেকেন্ড পর এর বেগ কত হবে?",
      "q_en": "A car accelerates uniformly at a rate of \\(3\\ \\text{m/s}^2\\). Its speed is \\(5\\ \\text{m/s}\\) at \\(t = 0\\) s. What is its velocity after 5 seconds?",
      "verifiedAgainstSolution": true,
      "why": "সুষম ত্বরণে গতির সমীকরণ \\(v = u + at\\)। এখানে \\(u = 5\\ \\text{m/s}\\), \\(a = 3\\ \\text{m/s}^2\\), \\(t = 5\\) s, তাই \\(v = 5 + (3 \\times 5) = 20\\ \\text{m/s}\\)।"
    },
    {
      "answer": 3,
      "n": 3,
      "notes": "",
      "options": [
        "\\(98\\ \\text{J}\\)",
        "\\(-20\\ \\text{J}\\)",
        "\\(20\\ \\text{J}\\)",
        "\\(196\\ \\text{J}\\)",
        "\\(-196\\ \\text{J}\\)"
      ],
      "q_bn": "2 kg ভরের একটি ব্লককে 10 m উচ্চতায় উঠানো হয়। মাধ্যাকর্ষণের বিরুদ্ধে কত কাজ করা হয়? \\(g = 9.8\\ \\text{m/s}^2\\)",
      "q_en": "A block of mass 2 kg is lifted vertically upward by 10 m. What is the work done against gravity? Take \\(g = 9.8\\ \\text{m/s}^2\\).",
      "verifiedAgainstSolution": true,
      "why": "বস্তুটিকে সমবেগে উপরে উঠাতে প্রযুক্ত বাহ্যিক বল \\(F_{ext} = mg\\) খাড়া উপরের দিকে কাজ করে। তাই মাধ্যাকর্ষণের বিরুদ্ধে কৃত কাজ \\(W = F_{ext}h = mgh = 2 \\times 9.8 \\times 10 = 196\\ \\text{J}\\)।"
    },
    {
      "answer": 1,
      "n": 4,
      "notes": "",
      "options": [
        "\\(800\\ \\text{N}\\)",
        "\\(50\\ \\text{N}\\)",
        "\\(8\\ \\text{N}\\)",
        "\\(2\\ \\text{N}\\)",
        "\\(0.5\\ \\text{N}\\)"
      ],
      "q_bn": "\\(F\\) বল একটি বাক্সের ওপর 20 J কাজ করার মাধ্যমে বাক্সটিকে অনুভূমিক বরাবর ঠেলে 40 cm দূরত্বে সরায়। \\(F\\)-এর মান বের কর।",
      "q_en": "A force \\(F\\) does 20 J of work in pushing a box horizontally over a distance of 40 cm. Find the value of \\(F\\).",
      "verifiedAgainstSolution": true,
      "why": "অনুভূমিক দিকে বল ও সরণের দিক একই হলে কৃত কাজ \\(W = F \\cdot d\\), তাই \\(F = \\frac{W}{d} = \\frac{20\\ \\text{J}}{0.40\\ \\text{m}} = 50\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 5,
      "notes": "",
      "options": [
        "The net force on the car is zero because there is no friction. (গাড়ির উপর মোট বল শূন্য কারণ কোনো ঘর্ষণ নেই।)",
        "The engine force is greater than the resistive forces acting on the car. (ইঞ্জিনের বল প্রতিরোধকারী বলের চেয়ে বেশি।)",
        "The engine force is equal to the resistive forces acting on the car. (ইঞ্জিনের বল প্রতিরোধকারী বলের সমান।)",
        "The car is not accelerating, so no forces act on it. (গাড়িটির ত্বরণ নেই, সুতরাং এর উপর কোন বল কাজ করছে না।)",
        "The car is in equilibrium because it is moving at a constant speed. (গাড়ি ভারসাম্যে রয়েছে কারণ এটি ধ্রুব গতিতে চলছে।)"
      ],
      "q_bn": "একটি গাড়ি সোজা রাস্তায় ৬০ কিমি/ঘণ্টা গতিতে স্থির বেগে চলেছে। নিম্নলিখিত কোন বিবৃতিটি গাড়ির উপর কার্যরত বলগুলিকে সবচেয়ে ভালোভাবে ব্যাখ্যা করে?",
      "q_en": "A car is moving at a constant velocity of 60 km/h on a straight road. Which of the following statements best explains the forces acting on the car?",
      "verifiedAgainstSolution": true,
      "why": "গাড়িটি ধ্রুব বেগে গতিশীল থাকায় নিউটনের প্রথম সূত্রানুযায়ী এর ত্বরণ শূন্য (\\(a = 0\\)), অর্থাৎ গাড়ির উপর ক্রিয়াশীল নিট বল \\(F_{net} = 0\\)। বাস্তব রাস্তায় বাতাসের বাধা ও ঘর্ষণ বল উপস্থিত থাকে, তাই ইঞ্জিন কর্তৃক প্রযুক্ত সম্মুখমুখী বল অবশ্যই ঘর্ষণ ও বাধাদানকারী বলের সমান ও বিপরীতমুখী হতে হবে।"
    },
    {
      "answer": 4,
      "n": 6,
      "notes": "",
      "options": [
        "The ball moves at a constant speed because the force of gravity is constant. (বলটি সম দ্রুতিতে চলে কারণ কেবল মাধ্যাকর্ষণ বল ধ্রুব।)",
        "The ball's acceleration increases as it falls due to gravity. (মাধ্যাকর্ষণের কারণে বলটির ত্বরণ বেড়ে যায়।)",
        "The ball slows down due to a net upward force. (একটি লব্ধি ঊর্ধ্বমুখী বলের কারণে বলটি ধীর হয়।)",
        "The ball accelerates at a rate proportional to its mass. (বলটি তার ভরের সমানুপাতিকে ত্বরণ লাভ করে।)",
        "The ball accelerates uniformly because the force of gravity is constant. (বলটি সমত্বরণে পড়ে কারণ মাধ্যাকর্ষণ বল ধ্রুব।)"
      ],
      "q_bn": "একটি বল স্থিরাবস্থা থেকে ফেলা হয়। বায়ু প্রতিরোধ উপেক্ষা করা হয়েছে। বলের গতি সম্পর্কে সঠিক বিবৃতি কোনটি?",
      "q_en": "A ball is dropped from rest. Air resistance is negligible. Which of the following correctly describes the motion of the ball?",
      "verifiedAgainstSolution": true,
      "why": "বাতাসের বাধা না থাকলে বস্তুটির উপর একমাত্র ক্রিয়াশীল বল হলো অভিকর্ষ বল \\(F = mg\\), যা ভূ-পৃষ্ঠের কাছাকাছি একটি ধ্রুব বল। ফলে নিউটনের দ্বিতীয় সূত্রানুযায়ী ত্বরণ \\(a = \\frac{F}{m} = g =\\) ধ্রুবক। সুতরাং বলটি সমত্বরণে নিচে পড়তে থাকে।"
    },
    {
      "answer": 2,
      "n": 7,
      "notes": "",
      "options": [
        "The tension is greater on the heavier block. (ভারী ব্লকের উপর টান বেশী।)",
        "The tension is greater on the lighter block. (হালকা ব্লকের উপর টান বেশী।)",
        "The tension is same on both the blocks. (উভয় ব্লকের উপর টান সমান।)",
        "The tension depends on the velocity with which the blocks move. (ব্লকগুলোর বেগের উপর টান নির্ভর করে।)",
        "The tension depends on the acceleration of the blocks. (ব্লকগুলোর ত্বরণের উপর টান নির্ভর করে।)"
      ],
      "q_bn": "একটি ভারী ব্লক এবং একটি হালকা ব্লক একটি ঘর্ষণবিহীন পুলি দিয়ে সংযুক্ত। দড়ির টান সম্পর্কে কোনটি সঠিক?",
      "q_en": "Two blocks, one heavier than the other, are connected by a string over a frictionless pulley. Which of the following is true about the tension in the string?",
      "verifiedAgainstSolution": true,
      "why": "একটি আদর্শ ভরহীন সুতা একটি ঘর্ষণহীন মসৃণ পুলির উপর দিয়ে অতিক্রম করলে সুতার প্রতিটি বিন্দুতে টান সমান থাকে। তাই ভারী ও হালকা উভয় ব্লকের সাথে সংযুক্ত সুতাটিতে টানের মান হুবহু সমান হবে।"
    },
    {
      "answer": 3,
      "n": 8,
      "notes": "প্রশ্নপত্রের বাংলা অংশে ভুল করে '২ কেজি' ছাপা হয়েছে; ইংরেজি অংশ ও অফিসিয়াল সমাধানে 400 g — তাই 400 g ধরা হয়েছে।",
      "options": [
        "\\(800\\ \\text{m/s}^2\\) to the right",
        "\\(10\\ \\text{m/s}^2\\) to the left",
        "\\(12.5\\ \\text{m/s}^2\\) to the right",
        "\\(5\\ \\text{m/s}^2\\) to the right",
        "\\(25\\ \\text{m/s}^2\\) to the left"
      ],
      "q_bn": "৪০০ গ্রাম ভরের একটি কণার উপর দুইটি বল ক্রিয়াশীল: \\(F_1 = 6\\) N ডানে এবং \\(F_2 = 4\\) N বামে। কণাটির ত্বরণ কত?",
      "q_en": "A particle of mass 400 g is acted upon by two forces, namely, \\(F_1 = 6\\) N to the right and \\(F_2 = 4\\) N to the left. What is the particle's acceleration?",
      "verifiedAgainstSolution": true,
      "why": "কণাটির উপর নিট বল \\(F_{net} = F_1 - F_2 = 6 - 4 = 2\\) N (ডান দিকে)। কণার ভর \\(m = 400\\ \\text{g} = 0.4\\ \\text{kg}\\)। অতএব ত্বরণ \\(a = \\frac{F_{net}}{m} = \\frac{2}{0.4} = 5\\ \\text{m/s}^2\\) (ডান দিকে)।"
    },
    {
      "answer": 0,
      "n": 9,
      "notes": "পঞ্চম বিকল্পটি প্রশ্নপত্রে ইংরেজিতেই 'None of these' ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(-54\\ \\text{J}\\)",
        "\\(+108\\ \\text{J}\\)",
        "\\(-162\\ \\text{J}\\)",
        "\\(+216\\ \\text{J}\\)",
        "None of these"
      ],
      "q_bn": "৩ কেজি ভরের একটি ব্লক একটি রুক্ষ অনুভূমিক পৃষ্ঠে ৬ মিটার/সেকেন্ড গতিতে স্লাইড করছে। এটি ৯ মিটার স্থান অতিক্রম করার পরে স্থিরাবস্থায় চলে আসে। ব্লকের উপর ঘর্ষণ দ্বারা সম্পন্ন কাজ কত?",
      "q_en": "A 3 kg block is sliding on a rough horizontal surface with an initial velocity of 6 m/s. It comes to rest after traveling 9 m. What is the work done by friction on the block?",
      "verifiedAgainstSolution": true,
      "why": "কাজ-শক্তি উপপাদ্য অনুযায়ী, ঘর্ষণ বল দ্বারা কৃত কাজ গতিশক্তির পরিবর্তনের সমান: \\(W_{friction} = \\Delta K = K_f - K_i = 0 - \\frac{1}{2}mv_i^2 = -\\frac{1}{2} \\times 3 \\times 6^2 = -54\\ \\text{J}\\)।"
    },
    {
      "answer": 0,
      "n": 10,
      "notes": "",
      "options": [
        "\\(4\\ \\text{seconds}\\)",
        "\\(5\\ \\text{seconds}\\)",
        "\\(6\\ \\text{seconds}\\)",
        "\\(2\\ \\text{seconds}\\)",
        "\\(3\\ \\text{seconds}\\)"
      ],
      "q_bn": "দুটি গাড়ি দুটি ভিন্ন স্থান থেকে চলতে শুরু করে এবং একে অপরের দিকে সরলরেখায় এগিয়ে যায়, যাদের মধ্যে দূরত্ব ২০০ মিটার। গাড়ি A ডান দিকে ২০ মি/সে গতিতে চলে এবং গাড়ি B বাম দিকে ৩০ মি/সে গতিতে চলে। যদি তারা তাদের গতিবেগ বজায় রাখে, তাহলে তারা কত সময়ে একে অপরের সাথে মিলিত হবে?",
      "q_en": "Two cars start from two different locations separated by 200 m, and head toward one another in a straight line. Car A moves to the right at 20 m/s, and Car B moves to the left at 30 m/s. At what time will they meet if they maintain their velocities?",
      "verifiedAgainstSolution": true,
      "why": "পরস্পরের দিকে অগ্রসর হওয়ায় গাড়ি দুটির আপেক্ষিক দ্রুতি \\(v_{rel} = v_A + v_B = 20 + 30 = 50\\ \\text{m/s}\\)। তাদের মধ্যবর্তী প্রাথমিক দূরত্ব \\(d = 200\\) m, তাই মিলিত হতে প্রয়োজনীয় সময় \\(t = \\frac{d}{v_{rel}} = \\frac{200}{50} = 4\\) s।"
    },
    {
      "answer": 1,
      "n": 11,
      "notes": "",
      "options": [
        "\\(5\\ \\text{seconds}\\)",
        "\\(10\\ \\text{seconds}\\)",
        "\\(15\\ \\text{seconds}\\)",
        "\\(20\\ \\text{seconds}\\)",
        "\\(25\\ \\text{seconds}\\)"
      ],
      "q_bn": "দুটি গাড়ী, A এবং B, একটি সোজা পথ বরাবর একই দিকে চলে। কোন একটি বিশেষ মুহূর্তে গাড়ী দুটি পাশাপাশি অবস্থায় আসে, যখন A এর গতিবেগ ৪০ মি/সে এবং B এর গতিবেগ ৩০ মি/সে। যদি A এর মন্দন ২ \\(\\text{m/s}^2\\) হয়, তাহলে B কতক্ষণ পরে A কে ধরে ফেলবে?",
      "q_en": "Two cars, A and B, move along a straight road in the same direction. Both cars are side-by-side at a particular moment, when car A moves at 40 m/s, and car B moves at 30 m/s. If A decelerates uniformly at \\(2\\ \\text{m/s}^2\\), how long will it take for B to catch up with A?",
      "verifiedAgainstSolution": true,
      "why": "ধরি \\(t = 0\\) মুহূর্তে উভয় গাড়ি একই অবস্থানে (\\(x = 0\\)) ছিল। \\(t\\) সময় পর গাড়ি A-এর সরণ \\(x_A(t) = 40t - t^2\\) এবং গাড়ি B-এর সরণ \\(x_B(t) = 30t\\)। B গাড়িটি A-কে পুনরায় ধরে ফেললে \\(x_A(t) = x_B(t)\\), অর্থাৎ \\(40t - t^2 = 30t\\) থেকে \\(t(t - 10) = 0\\), তাই \\(t = 10\\) s।"
    },
    {
      "answer": 3,
      "n": 12,
      "notes": "প্রশ্নপত্রের বিকল্প (D)-তে ভুল করে 9000 kg/m³ ছাপা হয়েছে; অফিসিয়াল সমাধানে মুদ্রণত্রুটি হিসেবে 900 kg/m³ বলা হয়েছে — তাই 900 kg/m³ ধরা হয়েছে।",
      "options": [
        "\\(1100\\ \\text{kg/m}^3\\)",
        "\\(1000\\ \\text{kg/m}^3\\)",
        "\\(950\\ \\text{kg/m}^3\\)",
        "\\(900\\ \\text{kg/m}^3\\)",
        "\\(850\\ \\text{kg/m}^3\\)"
      ],
      "q_bn": "দুটি তরল A এবং B সমান আয়তনে মেশানো হয়। A-এর ঘনত্ব \\(1000\\ \\text{kg/m}^3\\) এবং B-এর ঘনত্ব \\(800\\ \\text{kg/m}^3\\)। মিশ্রণের ঘনত্ব কত হবে?",
      "q_en": "Two liquids, A and B, are mixed in equal volumes. The density of A is \\(1000\\ \\text{kg/m}^3\\), and the density of B is \\(800\\ \\text{kg/m}^3\\). What is the density of the resulting mixture?",
      "verifiedAgainstSolution": true,
      "why": "উভয় তরলের আয়তন \\(V\\) হলে মোট ভর \\(M = \\rho_A V + \\rho_B V\\) এবং মোট আয়তন \\(V_{total} = 2V\\)। মিশ্রণের ঘনত্ব \\(\\rho_{mix} = \\frac{M}{V_{total}} = \\frac{\\rho_A + \\rho_B}{2} = \\frac{1000 + 800}{2} = 900\\ \\text{kg/m}^3\\)।"
    },
    {
      "answer": 0,
      "n": 13,
      "notes": "",
      "options": [
        "\\(2450\\ \\text{kg/m}^3\\)",
        "\\(1600\\ \\text{kg/m}^3\\)",
        "\\(1700\\ \\text{kg/m}^3\\)",
        "\\(1800\\ \\text{kg/m}^3\\)",
        "\\(1900\\ \\text{kg/m}^3\\)"
      ],
      "q_bn": "একটি ফাঁপা গোলকের বাইরের ব্যাসার্ধ 10 cm এবং ভেতরের ব্যাসার্ধ 8 cm। গোলকের ভর 5 kg। এর ঘনত্ব কত? (\\(\\pi = 3.14\\))",
      "q_en": "A hollow sphere has an outer radius of 10 cm and an inner radius of 8 cm. The mass of the hollow sphere is 5 kg. What is its density? (Take \\(\\pi = 3.14\\))",
      "verifiedAgainstSolution": true,
      "why": "ফাঁপা গোলকের উপাদানের আয়তন \\(V = \\frac{4}{3}\\pi(R_2^3 - R_1^3)\\), যেখানে \\(R_2 = 10\\ \\text{cm} = 0.10\\) m এবং \\(R_1 = 8\\ \\text{cm} = 0.08\\) m। \\(R_2^3 - R_1^3 = 0.001 - 0.000512 = 0.000488\\ \\text{m}^3\\), তাই \\(V \\approx 2.043 \\times 10^{-3}\\ \\text{m}^3\\)। উপাদানের ঘনত্ব \\(\\rho = \\frac{m}{V} = \\frac{5}{2.043 \\times 10^{-3}} \\approx 2447.3\\ \\text{kg/m}^3 \\approx 2450\\ \\text{kg/m}^3\\)।"
    },
    {
      "answer": 1,
      "n": 14,
      "notes": "",
      "options": [
        "\\(\\frac{F}{4}\\)",
        "\\(\\frac{F}{16}\\)",
        "\\(\\frac{F}{2}\\)",
        "\\(\\frac{F}{8}\\)",
        "\\(\\frac{F}{32}\\)"
      ],
      "q_bn": "যদি দুটি অভিন্ন বিন্দু চার্জ শূন্যস্থানে \\(r\\) দূরত্বে স্থাপন করা হয় এবং তাদের মধ্যে বল \\(F\\) হয়, তবে চার্জগুলির মান অর্ধেক করে এবং দূরত্ব দ্বিগুণ করলে বলের কী হবে?",
      "q_en": "If two identical point charges are separated by a distance \\(r\\) in vacuum and the force between them is \\(F\\), what happens to the force if the charges are halved and the distance is doubled?",
      "verifiedAgainstSolution": true,
      "why": "কুলম্বের সূত্র অনুযায়ী \\(F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q^2}{r^2}\\)। চার্জ অর্ধেক (\\(q' = q/2\\)) এবং দূরত্ব দ্বিগুণ (\\(r' = 2r\\)) করা হলে নতুন বল \\(F' = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(q/2)^2}{(2r)^2} = \\frac{1}{16}F\\)।"
    },
    {
      "answer": 4,
      "n": 15,
      "notes": "",
      "options": [
        "\\(F\\)",
        "\\(2F\\)",
        "\\(4F\\)",
        "\\(\\frac{F}{2}\\)",
        "\\(\\frac{F}{4}\\)"
      ],
      "q_bn": "যদি শূন্যস্থানে দুটি চার্জের মধ্যে বল \\(F\\) হয় এবং তাদেরকে 4 আপেক্ষিক পারমিটিভিটি (\\(\\varepsilon_r\\))-এর একটি মাধ্যমের মধ্যে স্থাপন করা হয়, তবে নতুন বল কত হবে?",
      "q_en": "If the force between two charges is \\(F\\) in vacuum, and they are placed in a medium with a relative permittivity (\\(\\varepsilon_r\\)) of 4, what will be the new force?",
      "verifiedAgainstSolution": true,
      "why": "\\(\\varepsilon_r\\) আপেক্ষিক প্রবেশ্যতার মাধ্যমে দুটি আধানের মধ্যকার স্থিরতড়িৎ বল শূন্যস্থানের বলের \\(\\frac{1}{\\varepsilon_r}\\) গুণ হয়ে যায়: \\(F' = \\frac{F}{\\varepsilon_r} = \\frac{F}{4}\\)।"
    },
    {
      "answer": 2,
      "n": 16,
      "notes": "",
      "options": [
        "The force increases and its direction reverses. (বলের মান বৃদ্ধি পাবে এবং এর দিক উল্টে যাবে।)",
        "The force decreases and its direction reverses. (বলের মান হ্রাস পাবে এবং এর দিক উল্টে যাবে।)",
        "The force increases but its direction stays unchanged. (বলের মান বৃদ্ধি পাবে কিন্তু এর দিক অপরিবর্তিত থাকবে।)",
        "The force decreases but its direction stays unchanged. (বলের মান হ্রাস পাবে কিন্তু এর দিক অপরিবর্তিত থাকবে।)",
        "The force stays unchanged in magnitude and direction. (বলের মান ও দিক অপরিবর্তিত থাকবে।)"
      ],
      "q_bn": "দুটি অভিন্ন চার্জ একটি নির্দিষ্ট দূরত্বে স্থাপন করা হয়েছে। একই চিহ্নের একটি তৃতীয় চার্জ তাদের মাঝের রেখাংশের উপর এবং তাদের থেকে সমদূরত্বে স্থাপন করা হল। তৃতীয় চার্জের কারণে মূল চার্জগুলির যে কোনটির উপর বল কীভাবে পরিবর্তিত হবে?",
      "q_en": "Two identical charges are placed at a fixed distance apart. A third charge of the same sign is introduced equidistant from the two charges, on the line segment between them. How does the force on either of the original charges change due to the third charge?",
      "verifiedAgainstSolution": true,
      "why": "ধরি দুটি মূল চার্জ \\(+Q\\) যথাক্রমে \\(x = -d\\) ও \\(x = +d\\) বিন্দুতে অবস্থিত। তৃতীয় চার্জ \\(+q\\) তাদের ঠিক মাঝে \\(x = 0\\)-তে রাখা হলো। \\(x = +d\\)-তে অবস্থিত চার্জটির উপর অপর মূল চার্জের কারণে বিকর্ষণ বল \\(F_1 = \\frac{kQ^2}{(2d)^2}\\) এবং মাঝের চার্জের কারণে বিকর্ষণ বল \\(F_2 = \\frac{kQq}{d^2}\\) — উভয় বলই একই দিকে (\\(+x\\) অক্ষ বরাবর বাইরের দিকে) ক্রিয়া করায় লব্ধি বল \\(F_{net} = F_1 + F_2 > F_1\\) বৃদ্ধি পায় এবং দিক অপরিবর্তিত থাকে।"
    },
    {
      "answer": 4,
      "n": 17,
      "notes": "প্রশ্নপত্রে ১৫ নম্বর প্রশ্নের হুবহু পুনরাবৃত্তি — প্রশ্ন ও বিকল্প দুটোই একই; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(F\\)",
        "\\(2F\\)",
        "\\(4F\\)",
        "\\(\\frac{F}{2}\\)",
        "\\(\\frac{F}{4}\\)"
      ],
      "q_bn": "যদি শূন্যস্থানে দুটি চার্জের মধ্যে বল \\(F\\) হয় এবং তাদেরকে 4 আপেক্ষিক পারমিটিভিটি (\\(\\varepsilon_r\\))-এর একটি মাধ্যমের মধ্যে স্থাপন করা হয়, তবে নতুন বল কত হবে?",
      "q_en": "If the force between two charges is \\(F\\) in vacuum, and they are placed in a medium with a relative permittivity (\\(\\varepsilon_r\\)) of 4, what will be the new force?",
      "verifiedAgainstSolution": true,
      "why": "\\(\\varepsilon_r\\) আপেক্ষিক প্রবেশ্যতার মাধ্যমে স্থিরতড়িৎ বল শূন্যস্থানের বলের \\(\\frac{1}{\\varepsilon_r}\\) গুণ হয়ে যায়: \\(F' = \\frac{F}{\\varepsilon_r} = \\frac{F}{4}\\)।"
    },
    {
      "answer": 4,
      "n": 18,
      "notes": "",
      "options": [
        "\\(32\\ \\text{degrees}\\)",
        "\\(67\\ \\text{degrees}\\)",
        "\\(-32\\ \\text{degrees}\\)",
        "\\(40\\ \\text{degrees}\\)",
        "\\(-40\\ \\text{degrees}\\)"
      ],
      "q_bn": "কোন তাপমাত্রা সেলসিয়াস স্কেইল এবং ফারেনহাইট স্কেইলে সমান?",
      "q_en": "What temperature is the same on a Celsius scale and on a Fahrenheit scale?",
      "verifiedAgainstSolution": true,
      "why": "সেলসিয়াস ও ফারেনহাইট স্কেলের সম্পর্ক \\(\\frac{C}{5} = \\frac{F - 32}{9}\\)। উভয় স্কেলের পাঠ একই হলে \\(C = F = x\\): \\(\\frac{x}{5} = \\frac{x - 32}{9}\\) থেকে \\(9x = 5x - 160\\), অর্থাৎ \\(x = -40\\)। তাই \\(-40^\\circ\\) তাপমাত্রায় উভয় স্কেলের পাঠ সমান হয়।"
    },
    {
      "answer": 2,
      "n": 19,
      "notes": "",
      "options": [
        "\\(72\\)",
        "\\(75\\)",
        "\\(77\\)",
        "\\(78\\)",
        "\\(80\\)"
      ],
      "q_bn": "দুইটি ছাত্রদের গ্রুপের গড় নম্বর যথাক্রমে ৭০ (গ্রুপ ১) এবং ৮০ (গ্রুপ ২)। গ্রুপ ১-এ ১০ জন ছাত্র এবং গ্রুপ ২-এ ২০ জন ছাত্র আছে। এই দুই গ্রুপের যৌথ গড় কত?",
      "q_en": "Two groups of students have average marks of 70 (Group 1) and 80 (Group 2). Group 1 has 10 students, and Group 2 has 20 students. What is the combined mean of the two groups?",
      "verifiedAgainstSolution": true,
      "why": "যৌথ গড়ের সমীকরণ \\(\\bar{X} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}\\)। এখানে \\(n_1 = 10\\), \\(\\bar{x}_1 = 70\\) এবং \\(n_2 = 20\\), \\(\\bar{x}_2 = 80\\)। তাই \\(\\bar{X} = \\frac{(10 \\times 70) + (20 \\times 80)}{10 + 20} = \\frac{2300}{30} \\approx 76.67 \\approx 77\\)।"
    },
    {
      "answer": 2,
      "n": 20,
      "notes": "",
      "options": [
        "\\(W \\le \\frac{5}{12}\\ \\text{ft}\\)",
        "\\(W = 7\\ \\text{ft}\\)",
        "\\(W \\le \\frac{12}{5}\\ \\text{ft}\\)",
        "\\(W \\ge \\frac{12}{5}\\ \\text{ft}\\)",
        "\\(W = \\frac{12}{5}\\ \\text{ft}\\)"
      ],
      "q_bn": "তুমি তোমার মেঝেতে একটি আয়তক্ষেত্র এঁকে সেটি রঙ করতে চাও। তোমার কাছে যে রঙ আছে তা দিয়ে শুধু 12 বর্গফুট ক্ষেত্রফল রঙ করা যায়। আয়তক্ষেত্রটির দৈর্ঘ্য 5 ফুট স্থির করা আছে। এর প্রস্থ \\(W\\) সম্বন্ধে কোনটি সঠিক?",
      "q_en": "You plan to draw a rectangle on your floor and paint it. You only have enough paint to cover an area of 12 square feet. The length of the rectangle is fixed at 5 feet. What is true for its width \\(W\\)?",
      "verifiedAgainstSolution": true,
      "why": "আয়তক্ষেত্রের ক্ষেত্রফল \\(A = L \\times W\\)। যেহেতু রঙ করার জন্য উপলব্ধ ক্ষেত্রফল সর্বোচ্চ 12 sq ft, তাই \\(A \\le 12\\) sq ft থেকে \\(5 \\times W \\le 12\\), অর্থাৎ \\(W \\le \\frac{12}{5}\\) ft।"
    }
  ],
  "set": "bdpho-15a-regional-set2",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187198_Set-2%20Details%20Solution%202025-Cat-A.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF, cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the printed Bengali differs from the English, the solution PDF's version is used and the difference is flagged in notes. All 20 answers verified against the solution PDF and independently re-solved. This set (Rajshahi regional) has five options (A)–(E) per question, unlike the pilot set's four.",
  "title": "15th BdPhO (2025) — Category A, Regional Round, Question Set 2"
},
  "15|A|regional|2": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149046_Cat-A%20Set-3.pdf",
  "questions": [
    {
      "answer": 2,
      "n": 1,
      "notes": "",
      "options": [
        "A book on a shelf (একটি শেলফে রাখা বই)",
        "An extended spring (একটি প্রসারিত স্প্রিং)",
        "A moving car (একটি চলন্ত গাড়ি)",
        "A glass of water (একটি গ্লাসে পানি)",
        "A lamp turned off (একটি বন্ধ বাতি)"
      ],
      "q_bn": "নিচের কোনটির গতি শক্তি আছে?",
      "q_en": "Which of the following objects has kinetic energy?",
      "verifiedAgainstSolution": true,
      "why": "গতির কারণে কোনো বস্তুর মধ্যে যে কাজ করার সামর্থ্য বা শক্তি নিহিত থাকে তাকে গতিশক্তি বলে, \\(K = \\frac{1}{2}mv^2\\)। শেলফে থাকা বই ও প্রসারিত স্প্রিংয়ে স্থিতিশক্তি সঞ্চিত থাকে, কিন্তু চলন্ত গাড়ির বেগ \\(v > 0\\) হওয়ায় এর গতিশক্তি রয়েছে।"
    },
    {
      "answer": 1,
      "n": 2,
      "notes": "",
      "options": [
        "Friction (ঘর্ষণ)",
        "Magnetic force (চৌম্বক বল)",
        "Tension (টেনশন)",
        "Normal reaction force (লম্ব প্রতিক্রিয়া বল)",
        "Push (ধাক্কা)"
      ],
      "q_bn": "নিচের কোনটি একটি অস্পর্শ বল?",
      "q_en": "Which of the following is a non-contact force?",
      "verifiedAgainstSolution": true,
      "why": "দুটি বস্তুর প্রত্যক্ষ ভৌত সংস্পর্শ ছাড়াই দূর থেকে যে বল ক্রিয়া করে তাকে অস্পর্শ বল (non-contact force) বলে। চৌম্বক বল, মহাকর্ষ বল ও স্থিরতড়িৎ বল অস্পর্শ বলের উদাহরণ; ঘর্ষণ, টান ও লম্ব প্রতিক্রিয়া বল স্পর্শ বল।"
    },
    {
      "answer": 0,
      "n": 3,
      "notes": "",
      "options": [
        "is halved (অর্ধেক হবে)",
        "remains the same (অপরিবর্তিত থাকবে)",
        "is doubled (দ্বিগুণ হবে)",
        "is quadrupled (চতুর্গুণ হবে)",
        "becomes zero (শূন্য হবে)"
      ],
      "q_bn": "যদি একটি বস্তুর ভর দ্বিগুণ হয় এবং এর গতিবেগ অর্ধেক হয়, তাহলে তার গতিশক্তির কী পরিবর্তন হবে?",
      "q_en": "What happens to an object's kinetic energy if its mass is doubled while its velocity is halved?",
      "verifiedAgainstSolution": true,
      "why": "গতিশক্তির সূত্র \\(K = \\frac{1}{2}mv^2\\)। নতুন ভর \\(m' = 2m\\) ও নতুন বেগ \\(v' = \\frac{v}{2}\\) হলে \\(K' = \\frac{1}{2}(2m)\\left(\\frac{v}{2}\\right)^2 = \\frac{K}{2}\\) — গতিশক্তি অর্ধেক হয়ে যায়।"
    },
    {
      "answer": 2,
      "n": 4,
      "notes": "",
      "options": [
        "\\(98\\ \\text{J}\\)",
        "\\(196\\ \\text{J}\\)",
        "\\(-196\\ \\text{J}\\)",
        "\\(20\\ \\text{J}\\)",
        "\\(-20\\ \\text{J}\\)"
      ],
      "q_bn": "2 kg ভরের একটি ব্লককে 10 m উচ্চতায় উঠানো হয়। মাধ্যাকর্ষণের বল দ্বারা কত কাজ করা হয়? \\(g = 9.8\\ \\text{m/s}^2\\)",
      "q_en": "A block of mass 2 kg is lifted vertically upward by 10 m. What is the work done by gravity? Take \\(g = 9.8\\ \\text{m/s}^2\\).",
      "verifiedAgainstSolution": true,
      "why": "অভিকর্ষ বল নিচের দিকে ক্রিয়া করে \\((F_g = mg)\\), অথচ সরণ ঘটেছে খাড়া উপরের দিকে; মধ্যবর্তী কোণ \\(\\theta = 180^\\circ\\)। তাই \\(W_g = F_g \\cdot d \\cos 180^\\circ = -mgh = -(2)(9.8)(10) = -196\\ \\text{J}\\)।"
    },
    {
      "answer": 4,
      "n": 5,
      "notes": "সঠিক মান 0.09 J কোনো বিকল্পে নেই; অফিসিয়াল সমাধানে (E)-র 0.9 J-কে 0.09 J-এর সম্ভাব্য মুদ্রণত্রুটি বলা হয়েছে এবং (E)-ই চিহ্নিত উত্তর — তাই (E) ধরা হয়েছে।",
      "options": [
        "\\(900\\ \\text{J}\\)",
        "\\(600\\ \\text{J}\\)",
        "\\(300\\ \\text{J}\\)",
        "\\(3\\ \\text{J}\\)",
        "\\(0.9\\ \\text{J}\\)"
      ],
      "q_bn": "200 kg ভরের একটি বস্তু 3 cm/s বেগে চলছে। এর গতিশক্তি কত?",
      "q_en": "A 200 kg object is moving at 3 cm/s. What is its kinetic energy?",
      "verifiedAgainstSolution": true,
      "why": "\\(v = 3\\ \\text{cm/s} = 0.03\\ \\text{m/s}\\)। গতিশক্তি \\(K = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times 200 \\times (0.03)^2 = 0.09\\ \\text{J}\\)। এই সঠিক মান 0.09 J বিকল্পগুলোর মধ্যে নেই; সমাধানপত্রে (E)-তে ছাপা 0.9 J-কে 0.09 J-এর মুদ্রণত্রুটি হিসেবে চিহ্নিত করে (E)-ই উত্তর ধরা হয়েছে। (বেগ \\(v = 3\\ \\text{m/s}\\) হলে \\(K = 900\\ \\text{J}\\) হতো।)"
    },
    {
      "answer": 3,
      "n": 6,
      "notes": "",
      "options": [
        "\\(50\\ \\text{m}\\)",
        "\\(40\\ \\text{m}\\)",
        "\\(30\\ \\text{m}\\)",
        "\\(20\\ \\text{m}\\)",
        "\\(10\\ \\text{m}\\)"
      ],
      "q_bn": "একটি বল 20 m/s বেগে উলম্বভাবে উপরে নিক্ষেপ করা হয়। এটি কত উচ্চতায় উঠবে? \\(g = 10\\ \\text{m/s}^2\\)",
      "q_en": "A ball is thrown vertically upwards with an initial speed of 20 m/s. How high will it rise? \\(g = 10\\ \\text{m/s}^2\\).",
      "verifiedAgainstSolution": true,
      "why": "সর্বোচ্চ উচ্চতায় বলের শেষ বেগ \\(v = 0\\)। গতির সমীকরণ \\(v^2 = u^2 - 2gh_{\\text{max}}\\) থেকে \\(h_{\\text{max}} = \\frac{u^2}{2g} = \\frac{20^2}{2 \\times 10} = 20\\ \\text{m}\\)।"
    },
    {
      "answer": 1,
      "n": 7,
      "notes": "",
      "options": [
        "\\(10\\ \\text{m/s}\\)",
        "\\(25\\ \\text{m/s}\\)",
        "\\(5\\ \\text{m/s}\\)",
        "\\(15\\ \\text{m/s}\\)",
        "\\(20\\ \\text{m/s}\\)"
      ],
      "q_bn": "10 N বল 5 সেকেন্ড ধরে 2 kg ভরের একটি বস্তুর উপর ক্রিয়া করে। বস্তুটির বেগের পরিবর্তন কত হবে?",
      "q_en": "A force of 10 N acts on a 2 kg object for 5 seconds. What is the change in velocity of the object?",
      "verifiedAgainstSolution": true,
      "why": "বলের ঘাত \\(J = F\\Delta t = m\\Delta v\\)। তাই \\(\\Delta v = \\frac{F\\Delta t}{m} = \\frac{10 \\times 5}{2} = 25\\ \\text{m/s}\\)।"
    },
    {
      "answer": 2,
      "n": 8,
      "notes": "",
      "options": [
        "The applied force is greater than the force of friction. (প্রয়োগিত বল ঘর্ষণের বলের চেয়ে বেশি।)",
        "The net force on the box is nonzero but does not cause acceleration. (বাক্সের উপর লব্ধি বল শূন্য নয়, তবে এটি ত্বরণ সৃষ্টি করে না।)",
        "The applied force is equal to the force of friction. (প্রয়োগিত বল ঘর্ষণের বলের সমান।)",
        "Friction is negligible, so only the applied force acts. (ঘর্ষণ উপেক্ষা করা হয়েছে, তাই কেবল প্রয়োগিত বল কার্যকর।)",
        "The normal reaction force counteracts the friction force completely. (লম্ব প্রতিক্রিয়া বল ঘর্ষণ বলকে প্রতিহত করে।)"
      ],
      "q_bn": "একটি ব্যক্তি একটি \\(m\\) ভরের বাক্সকে একটি স্থির বল \\(F\\) দিয়ে একটি রুক্ষ পৃষ্ঠের উপর ঠেলে দেয়। বাক্সটি সমবেগে চলে। এর কারণ সম্পর্কে কোন বিবৃতি সঠিক?",
      "q_en": "A person pushes a box of mass \\(m\\) with a constant force \\(F\\) across a rough surface. Which statement best explains why the box moves with a constant velocity?",
      "verifiedAgainstSolution": true,
      "why": "সমবেগে চলার অর্থ ত্বরণ \\(a = 0\\)। নিউটনের দ্বিতীয় সূত্র অনুযায়ী লব্ধি বল \\(F_{\\text{net}} = F_{\\text{applied}} - f_k = ma = 0\\) হতে হবে, অর্থাৎ \\(F_{\\text{applied}} = f_k\\) — প্রয়োগিত বল ঘর্ষণ বলের সমান।"
    },
    {
      "answer": 1,
      "n": 9,
      "notes": "",
      "options": [
        "\\(2\\ \\text{m/s}^2\\)",
        "\\(3\\ \\text{m/s}^2\\)",
        "\\(4\\ \\text{m/s}^2\\)",
        "\\(5\\ \\text{m/s}^2\\)",
        "\\(6\\ \\text{m/s}^2\\)"
      ],
      "q_bn": "১০ কেজি ভরের একটি ব্লককে ৫০ নিউটন অনুভূমিক বল দিয়ে ঠেলা হয়। ব্লক এবং পৃষ্ঠের মধ্যে ঘর্ষণ ২০ নিউটন হলে ব্লকের ত্বরণ কত?",
      "q_en": "A 10 kg block is pushed with a horizontal force of 50 N. If the kinetic friction between the block and the surface is 20 N, what is the acceleration of the block?",
      "verifiedAgainstSolution": true,
      "why": "অনুভূমিক দিকে নিট বল \\(F_{\\text{net}} = F_{\\text{applied}} - f_k = 50 - 20 = 30\\ \\text{N}\\)। ত্বরণ \\(a = \\frac{F_{\\text{net}}}{m} = \\frac{30}{10} = 3\\ \\text{m/s}^2\\)।"
    },
    {
      "answer": 3,
      "n": 10,
      "notes": "পঞ্চম বিকল্পটি প্রশ্নপত্রে ইংরেজিতেই 'None of these' ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(80\\ \\text{J}\\)",
        "\\(160\\ \\text{J}\\)",
        "\\(180\\ \\text{J}\\)",
        "\\(250\\ \\text{J}\\)",
        "None of these"
      ],
      "q_bn": "৫ কেজি ভরের একটি বস্তু ২ মিটার/সেকেন্ড গতিতে চলছিল। গতির দিক বরাবর ১০ নিউটনের একটি ধ্রুবক বল ৪ সেকেন্ড ধরে বস্তুর ওপর প্রয়োগ করা হয়। বস্তুটির চূড়ান্ত গতিশক্তি কত হবে?",
      "q_en": "A 5 kg object is moving with a velocity of 2 m/s. A constant force of 10 N is applied in the direction of motion for 4 seconds. What is the final kinetic energy of the object?",
      "verifiedAgainstSolution": true,
      "why": "ত্বরণ \\(a = \\frac{F}{m} = \\frac{10}{5} = 2\\ \\text{m/s}^2\\)। 4 s পর চূড়ান্ত বেগ \\(v = u + at = 2 + (2 \\times 4) = 10\\ \\text{m/s}\\)। চূড়ান্ত গতিশক্তি \\(K_f = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times 5 \\times 100 = 250\\ \\text{J}\\)।"
    },
    {
      "answer": 0,
      "n": 11,
      "notes": "",
      "options": [
        "\\(2\\)",
        "\\(6\\)",
        "\\(9\\)",
        "\\(18\\)",
        "\\(162\\)"
      ],
      "q_bn": "একটি ঘনক আকৃতির বস্তুর প্রতিটি বাহুর দৈর্ঘ্য 3 cm এবং ভর 54 g। ঘনকের উপাদানের ঘনত্ব এবং পানির ঘনত্বের অনুপাত কত?",
      "q_en": "A cube has a side length of 3 cm and a mass of 54 g. What is the ratio between the density of the material of the cube and that of water?",
      "verifiedAgainstSolution": true,
      "why": "ঘনকের আয়তন \\(V = a^3 = (3\\ \\text{cm})^3 = 27\\ \\text{cm}^3\\)। ঘনত্ব \\(\\rho_{\\text{cube}} = \\frac{m}{V} = \\frac{54}{27} = 2\\ \\text{g/cm}^3\\)। পানির ঘনত্ব \\(1\\ \\text{g/cm}^3\\), তাই অনুপাত \\(\\frac{2}{1} = 2\\)।"
    },
    {
      "answer": 3,
      "n": 12,
      "notes": "",
      "options": [
        "\\(6000\\ \\text{kg/m}^3\\)",
        "\\(5000\\ \\text{kg/m}^3\\)",
        "\\(4000\\ \\text{kg/m}^3\\)",
        "\\(3000\\ \\text{kg/m}^3\\)",
        "\\(2000\\ \\text{kg/m}^3\\)"
      ],
      "q_bn": "একটি ধাতব ঘনকের ওজন বাতাসে 600 g এবং পানির নিচে 400 g। ধাতব ঘনকের ঘনত্ব কত? (পানির ঘনত্ব = \\(1000\\ \\text{kg/m}^3\\))",
      "q_en": "A metal cube weighs 600 g in air and 400 g when fully submerged in water. What is the density of the metal? (Density of water = \\(1000\\ \\text{kg/m}^3\\))",
      "verifiedAgainstSolution": true,
      "why": "আর্কিমিডিসের নীতি অনুযায়ী অপসারিত পানির ভর \\(600 - 400 = 200\\ \\text{g}\\)। পানির ঘনত্ব \\(1\\ \\text{g/cm}^3\\) হওয়ায় ঘনকের আয়তন \\(V = 200\\ \\text{cm}^3\\)। ধাতুর ঘনত্ব \\(\\rho = \\frac{600}{200} = 3\\ \\text{g/cm}^3 = 3000\\ \\text{kg/m}^3\\)।"
    },
    {
      "answer": 4,
      "n": 13,
      "notes": "",
      "options": [
        "\\(2.16\\ \\text{N}\\)",
        "\\(1.08\\ \\text{N}\\)",
        "\\(10.8\\ \\text{N}\\)",
        "\\(0.216\\ \\text{N}\\)",
        "\\(21.6\\ \\text{N}\\)"
      ],
      "q_bn": "দুটি বিন্দু চার্জ, \\(q_1=+3\\ \\mu\\text{C}\\) এবং \\(q_2=-2\\ \\mu\\text{C}\\), ৫ সেমি দূরত্বে শূন্যস্থানে স্থাপন করা হয়েছে। তাদের মধ্যে ক্রিয়াশীল বলের মান কত?",
      "q_en": "Two point charges, \\(q_1=+3\\ \\mu\\text{C}\\) and \\(q_2=-2\\ \\mu\\text{C}\\), are placed 5 cm apart in vacuum. What is the magnitude of the force acting between them?",
      "verifiedAgainstSolution": true,
      "why": "কুলম্বের সূত্রে \\(F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}\\)। \\(k \\approx 8.99 \\times 10^9\\), \\(q_1 = 3 \\times 10^{-6}\\ \\text{C}\\), \\(q_2 = 2 \\times 10^{-6}\\ \\text{C}\\), \\(r = 0.05\\ \\text{m}\\) বসিয়ে \\(F = \\frac{(8.99 \\times 10^9)(3 \\times 10^{-6})(2 \\times 10^{-6})}{(0.05)^2} \\approx 21.6\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 14,
      "notes": "",
      "options": [
        "Gravitational attraction (মহাকর্ষজ আকর্ষণ)",
        "Transfer of charge from the rod to the sphere (রড থেকে গোলকে চার্জের স্থানান্তর)",
        "Coulomb interaction (কুলম্ব মিথস্ক্রিয়া)",
        "Ionization of the particles on the sphere's surface (গোলকের পৃষ্ঠে অবস্থিত কণাসমূহের আয়নীকরণ)",
        "Attraction due to magnetic forces (চৌম্বকীয় বলের কারণে আকর্ষণ)"
      ],
      "q_bn": "একটি ধনাত্মক চার্জযুক্ত রড একটি অবিচার্জিত ধাতব গোলকের কাছাকাছি আনা হলে, গোলকের রডের কাছাকাছি পাশটি ঋণাত্মক চার্জযুক্ত হয়ে যায়। এর কারণ কী?",
      "q_en": "When a positively charged rod is brought close to an uncharged metal sphere, the side of the sphere closer to the rod becomes negatively charged. What is the reason for this behavior?",
      "verifiedAgainstSolution": true,
      "why": "ধাতুর মুক্ত ইলেকট্রনগুলো ঋণাত্মক আধানযুক্ত। ধনাত্মক রড কাছে আনলে কুলম্বের স্থিরতড়িৎ বলের কারণে মুক্ত ইলেকট্রনগুলো রডের দিকে আকৃষ্ট হয়ে কাছে সঞ্চিত হয় — রডের নিকটবর্তী প্রান্ত ঋণাত্মক ও দূরবর্তী প্রান্ত ধনাত্মক হয় (তড়িৎ আবেশ)। মূল কারণ কুলম্ব মিথস্ক্রিয়া।"
    },
    {
      "answer": 3,
      "n": 15,
      "notes": "বিকল্প (C), (D) ও (E)-তে প্রশ্নপত্রে শুরুর বন্ধনী ছাড়া 'C)', 'D)', 'E)' ছাপা হয়েছে; বিকল্পের পাঠ অপরিবর্তিত রাখা হয়েছে। এছাড়া (A)–(E) কোনোটিরই বাংলা অনুবাদ ছাপা হয়নি।",
      "options": [
        "It becomes 3 times greater",
        "It becomes 3 times smaller",
        "It becomes 9 times greater",
        "It becomes 9 times smaller",
        "It remains unchanged"
      ],
      "q_bn": "দুটি চার্জের মধ্যে দূরত্ব তিনগুণ বৃদ্ধি করা হলে, তাদের মধ্যে বৈদ্যুতিক বল কীভাবে পরিবর্তিত হবে?",
      "q_en": "If the distance between two charges is tripled, how does the electrostatic force between them change?",
      "verifiedAgainstSolution": true,
      "why": "কুলম্বের সূত্রে \\(F \\propto \\frac{1}{r^2}\\)। দূরত্ব \\(r' = 3r\\) হলে \\(F' = \\frac{F}{9}\\) — বল 9 গুণ কমে যায়।"
    },
    {
      "answer": 2,
      "n": 16,
      "notes": "",
      "options": [
        "Radiation requires a medium and cannot occur in a vacuum. (বিকিরণের জন্য একটি মাধ্যম প্রয়োজন এবং এটি শূন্যস্থানে ঘটতে পারে না।)",
        "Radiation intensity is independent of the temperature of the source. (বিকিরণ উৎসের তাপমাত্রার উপর বিকিরণের তীব্রতা নির্ভর করে না।)",
        "All objects with a temperature above absolute zero emit radiation. (শূন্য কেলভিনের উপরের যে কোন তাপমাত্রায় সকল বস্তু থেকে বিকিরণ ঘটে।)",
        "Radiation is unaffected by the emissivity of the surface. (পৃষ্ঠের নির্গমনের ক্ষমতা দ্বারা বিকিরণ প্রভাবিত হয় না।)",
        "Radiation primarily involves the transfer of heat through molecular collisions. (বিকিরণ প্রধানত অণুর সংঘর্ষের মাধ্যমে তাপ স্থানান্তরের সাথে জড়িত।)"
      ],
      "q_bn": "তাপ বিকিরণ সম্পর্কে নিম্নলিখিতগুলির মধ্যে কোন বিবৃতিটি গুণগত ভাবে সঠিক?",
      "q_en": "Which of the following is a correct qualitative statement about radiative heat transfer?",
      "verifiedAgainstSolution": true,
      "why": "স্টেফান-বোল্টজম্যান সূত্র অনুযায়ী পরম শূন্য (0 K)-এর চেয়ে বেশি তাপমাত্রাবিশিষ্ট যেকোনো বস্তু অবিরাম তড়িৎচৌম্বকীয় তরঙ্গ আকারে শক্তি বিকিরণ করে \\((E \\propto T^4)\\) — বিকিরণের জন্য কোনো মাধ্যমের প্রয়োজন হয় না।"
    },
    {
      "answer": 4,
      "n": 17,
      "notes": "",
      "options": [
        "\\(-200^\\circ\\text{F}\\)",
        "\\(-273^\\circ\\text{F}\\)",
        "\\(-305^\\circ\\text{F}\\)",
        "\\(-396^\\circ\\text{F}\\)",
        "\\(-460^\\circ\\text{F}\\)"
      ],
      "q_bn": "কেলভিন স্কেলে তাপমাত্রা 0 K হলে একে বলা হয় পরম শূন্য। এটি ফারেনহাইট স্কেলে কত হবে?",
      "q_en": "The absolute zero temperature is considered as 0 K. What is its equivalent temperature on the Fahrenheit scale?",
      "verifiedAgainstSolution": true,
      "why": "পরম শূন্য \\(0\\ \\text{K} = -273.15^\\circ\\text{C}\\)। সেলসিয়াস থেকে ফারেনহাইট রূপান্তরের সূত্র \\(F = \\frac{9}{5}C + 32\\) থেকে \\(F = \\frac{9}{5}(-273.15) + 32 = -459.67^\\circ\\text{F} \\approx -460^\\circ\\text{F}\\)।"
    },
    {
      "answer": 0,
      "n": 18,
      "notes": "",
      "options": [
        "\\(3 < x < 17\\)",
        "\\(x \\ge 3\\)",
        "\\(x \\le 17\\)",
        "\\(7 \\le x \\le 10\\)",
        "\\(0 < x < 10\\)"
      ],
      "q_bn": "তিনটি রেখাংশের দৈর্ঘ্য যথাক্রমে ৭ সেমি, ১০ সেমি এবং \\(x\\) সেমি। এই রেখাংশত্রয় একটি ত্রিভুজ তৈরি করতে হলে \\(x\\)-এর মান কী হবে?",
      "q_en": "Three line segments have lengths 7 cm, 10 cm, and \\(x\\) cm. For these segments to form a triangle, what is the range of \\(x\\)?",
      "verifiedAgainstSolution": true,
      "why": "ত্রিভুজের যেকোনো দুই বাহুর দৈর্ঘ্যের সমষ্টি তৃতীয় বাহু অপেক্ষা বৃহত্তর এবং যেকোনো দুই বাহুর দৈর্ঘ্যের অন্তর তৃতীয় বাহু অপেক্ষা ক্ষুদ্রতর: \\(|10 - 7| < x < 10 + 7\\), অর্থাৎ \\(3 < x < 17\\)।"
    },
    {
      "answer": 1,
      "n": 19,
      "notes": "",
      "options": [
        "\\(3\\ \\text{m/s}\\) east",
        "\\(27\\ \\text{m/s}\\) east",
        "\\(30\\ \\text{m/s}\\) east",
        "\\(33\\ \\text{m/s}\\) west",
        "\\(27\\ \\text{m/s}\\) west"
      ],
      "q_bn": "একটি ট্রেন পূর্ব দিকে ৩০ মি/সে সমবেগে চলছে। ট্রেনের ভিতরে একজন যাত্রী ট্রেনের তুলনায় পশ্চিম দিকে ৩ মি/সে গতিতে হাঁটছে। মাটির তুলনায় যাত্রীর গতিবেগ কত হবে?",
      "q_en": "A train moves at a constant velocity of 30 m/s to the east. A passenger walks inside the train at 3 m/s relative to the train, heading west. What is the passenger's velocity relative to the ground?",
      "verifiedAgainstSolution": true,
      "why": "আপেক্ষিক বেগের ভেক্টর যোগ: \\(\\vec{v}_{\\text{passenger, ground}} = \\vec{v}_{\\text{passenger, train}} + \\vec{v}_{\\text{train, ground}}\\)। পূর্ব দিক ধনাত্মক ধরলে \\(v = (-3) + (+30) = +27\\ \\text{m/s}\\) — পূর্ব দিকে 27 m/s।"
    },
    {
      "answer": 4,
      "n": 20,
      "notes": "প্রশ্নপত্রে ২০ নম্বর প্রশ্নটি শুধু ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ নেই; বাংলা পাঠটি অফিসিয়াল সমাধানপত্রের পুনঃউক্তি থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(1000\\)",
        "\\(3600\\)",
        "\\(256\\)",
        "\\(33.3\\)",
        "\\(16.7\\)"
      ],
      "q_bn": "60 km/h দ্রুতিকে মিটার প্রতি সেকেন্ডে প্রকাশ করো।",
      "q_en": "Express the speed 60 km/h in metres per second.",
      "verifiedAgainstSolution": true,
      "why": "\\(v = 60\\ \\text{km/h} = 60 \\times \\frac{1000\\ \\text{m}}{3600\\ \\text{s}} = \\frac{60 \\times 5}{18}\\ \\text{m/s} \\approx 16.7\\ \\text{m/s}\\)।"
    }
  ],
  "set": "bdpho-15a-regional-set3",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187220_Set-3%20Details%20Solution%202025-Cat-A.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Chittagong regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the printed Bengali differs from the English, the solution PDF's version is used and the difference is flagged in notes. All 20 answers verified against the solution PDF and independently re-solved. This set has five options (A)–(E) per question. Q20 is printed in English only; its Bengali is from the solution PDF's restatement.",
  "title": "15th BdPhO (2025) — Category A, Regional Round, Question Set 3"
},
  "15|A|regional|3": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149068_Cat-A%20Set-4.pdf",
  "questions": [
    {
      "answer": 4,
      "n": 1,
      "notes": "ইংরেজি অংশে 'astronaut' আর বাংলা অংশে 'ব্যক্তি' ছাপা হয়েছে; দুটোই যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "1909 N",
        "954 N",
        "720 N",
        "180 N",
        "272 N"
      ],
      "q_bn": "পৃথিবীতে 720 N ওজনবিশিষ্ট একজন ব্যক্তির ওজন মঙ্গলগ্রহে কত হবে? মঙ্গলগ্রহে মহাকর্ষ বলের প্রাবল্য \\(3.7\\ \\text{m/s}^2\\)।",
      "q_en": "What is the weight of an astronaut on the Mars, who has a weight of 720 N on the Earth? The gravitational field strength on the Mars is \\(3.7\\ \\text{m/s}^2\\).",
      "verifiedAgainstSolution": true,
      "why": "পৃথিবীতে ব্যক্তির ভর \\(m = \\frac{W}{g} = \\frac{720}{9.8} \\approx 73.47\\ \\text{kg}\\)। মঙ্গলগ্রহে ওজন \\(W_{Mars} = m g_{Mars} \\approx 73.47 \\times 3.7 \\approx 272\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 2,
      "notes": "",
      "options": [
        "Uniform speed (সুষম গতি)",
        "Uniform deceleration (সুষম মন্দন)",
        "Uniform acceleration (সুষম ত্বরণ)",
        "Zero acceleration (শূন্য ত্বরণ)",
        "Constantly increasing acceleration (সুষমভাবে বর্ধিষ্ণু ত্বরণ)"
      ],
      "q_bn": "বেগ-সময় লেখচিত্রে ঊর্ধ্বগামী একটি সরলরেখা দেখায়। এটি কী বোঝায়?",
      "q_en": "A velocity-time graph shows a straight line sloping upwards from the origin. What does this represent?",
      "verifiedAgainstSolution": true,
      "why": "বেগ-সময় লেখচিত্রের ঢালই ত্বরণ, \\(a = \\frac{dv}{dt}\\)। মূলবিন্দুগামী ঊর্ধ্বমুখী সরলরেখার ঢাল একটি ধ্রুব ধনাত্মক মান, তাই এটি সুষম ত্বরণ নির্দেশ করে।"
    },
    {
      "answer": 1,
      "n": 3,
      "notes": "",
      "options": [
        "575 J/kg",
        "575 kJ/kg",
        "0.575 J/g",
        "92 kJ/kg",
        "1.74 J/g"
      ],
      "q_bn": "230 kJ তাপ ব্যবহার করে একটি পদার্থের 400 g গলিত হয়। ঐ পদার্থের গলনের আপেক্ষিক সুপ্ততাপ কত?",
      "q_en": "A 400 g block of a substance melts using 230 kJ of heat. What is the specific latent heat of fusion of that substance?",
      "verifiedAgainstSolution": true,
      "why": "গলনের সুপ্ততাপের সমীকরণ \\(Q = mL_f\\)। তাই \\(L_f = \\frac{Q}{m} = \\frac{230\\ \\text{kJ}}{0.400\\ \\text{kg}} = 575\\ \\text{kJ/kg}\\)।"
    },
    {
      "answer": 1,
      "n": 4,
      "notes": "",
      "options": [
        "62.5 m",
        "125 m",
        "175 m",
        "225 m",
        "250 m"
      ],
      "q_bn": "একটি গাড়ী সুষমভাবে ত্বরিত হয়ে 10 s সময়ে স্থিতাবস্থা থেকে 25 m/s বেগ অর্জন করে। এই সময়কালে মোট অতিক্রান্ত দূরত্ব কত?",
      "q_en": "A car accelerates uniformly from rest to a speed of 25 m/s in 10 s. What is the total distance covered during this time?",
      "verifiedAgainstSolution": true,
      "why": "সুষম ত্বরণে অতিক্রান্ত দূরত্ব \\(s = \\frac{u+v}{2}t = \\frac{0+25}{2} \\times 10 = 125\\ \\text{m}\\)।"
    },
    {
      "answer": 0,
      "n": 5,
      "notes": "অফিসিয়াল সমাধানপত্রে (C), (D) ও (E) বিকল্পগুলো প্রশ্নপত্রের চেয়ে ভিন্নভাবে পুনঃউক্ত হয়েছে, তবে সঠিক উত্তর (A) দুটোতেই একই; প্রশ্নপত্রের বিকল্পগুলোই যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "Both the spheres have equal positive charges. (উভয় গোলক সমান পরিমাণ ধনাত্মক আধান ধারণ করে।)",
        "Both the spheres have positive charges, but A has more charge than B does. (উভয় গোলক ধনাত্মক আধান ধারণ করে, তবে গোলক B-এর তুলনায় গোলক A বেশী আধান ধারণ করে।)",
        "A is positively charged and B is uncharged. (A ধনাত্মক আধানযুক্ত এবং B আধানবিহীন।)",
        "A is uncharged and B is positively charged. (A আধানবিহীন এবং B ধনাত্মক আধানযুক্ত।)",
        "A is positively charged and B is negatively charged. (A ধনাত্মক আধানযুক্ত এবং B ঋণাত্মক আধানযুক্ত।)"
      ],
      "q_bn": "দুটি একই রকম পরিবাহী গোলক, A এবং B, শুরুতে আধানবিহীন ছিল। গোলক A একটি ধনাত্মক আধানবিশিষ্ট দণ্ডের সংস্পর্শে আসে, এবং তারপর সরে যায়। পরবর্তীতে A এবং B গোলক পরস্পর সংস্পর্শে আসে এবং তারপর বিযুক্ত হয়। এই প্রক্রিয়ার পরে নীচের কোন বক্তব্যটি সত্য?",
      "q_en": "Two identical conducting spheres, A and B, are initially uncharged. Sphere A is brought into contact with a positively charged rod, and then separated from it. Subsequently A and B are brought into contact and then separated. Which of the following statements is correct after this process?",
      "verifiedAgainstSolution": true,
      "why": "ধনাত্মক দণ্ডের সংস্পর্শে গোলক A ধনাত্মক আধান \\(+Q\\) পায়। এরপর অভিন্ন অনাহিত গোলক B-এর সংস্পর্শে এলে মোট ধনাত্মক আধান সমান দুই ভাগে ভাগ হয়ে উভয় গোলকেই \\(+Q/2\\) করে আধান সঞ্চিত হয় — অর্থাৎ উভয় গোলক সমান ধনাত্মক আধান ধারণ করে।"
    },
    {
      "answer": 3,
      "n": 6,
      "notes": "বিকল্পগুলো প্রশ্নপত্রে ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে। অফিসিয়াল সমাধানপত্রে বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে '10 m/s westward' (C) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (D)-এর সমান।",
      "options": [
        "50 m/s east",
        "50 m/s west",
        "10 m/s east",
        "10 m/s west",
        "25 m/s east"
      ],
      "q_bn": "একটি রেলগাড়ী 30 m/s বেগে পূর্বদিকে চলমান। একটি পাখী 20 m/s বেগে পূর্বদিকে উড়ে যায়। রেলগাড়ীটির সাপেক্ষে পাখীটির বেগ কত?",
      "q_en": "A train is moving eastward at 30 m/s. A bird flies eastward at 20m/s. What is the velocity of the bird relative to the train?",
      "verifiedAgainstSolution": true,
      "why": "আপেক্ষিক বেগ \\(v_{bird,train} = v_{bird} - v_{train} = 20 - 30 = -10\\ \\text{m/s}\\)। ঋণাত্মক চিহ্ন বোঝায় ট্রেনের সাপেক্ষে পাখীটি পশ্চিম দিকে 10 m/s বেগে গতিশীল মনে হবে।"
    },
    {
      "answer": 0,
      "n": 7,
      "notes": "",
      "options": [
        "Boiling water in a pot on a stove (চুলার উপর হাঁড়িতে পানির স্ফুটন)",
        "Heat traveling through a copper rod (তামার তারের ভেতর দিয়ে তাপের স্থানান্তর)",
        "Sunlight warming your face (সূর্যালোকে মুখমণ্ডল উষ্ণ হয়ে যাওয়া)",
        "A fan circulating air in a room (পাখার মাধ্যমে একটি কক্ষের বাতাস পরিচলন)",
        "A microwave oven heating a bread (মাইক্রোওয়েভ আভেন-এ একটি পাউরুটি গরম করা)"
      ],
      "q_bn": "কোন ঘটনায় তাপ স্থানান্তরের তিনটি উপায় অর্থাৎ পরিবহন, পরিচলন এবং বিকিরণ বিদ্যমান?",
      "q_en": "Which scenario demonstrates all three modes of heat transfer, namely conduction, convection, and radiation?",
      "verifiedAgainstSolution": true,
      "why": "চুলার আগুনে পাত্রে পানি ফোটানোর ক্ষেত্রে আগুনের শিখা থেকে পাত্রের তলে তাপ আসে মূলত বিকিরণের মাধ্যমে, পাত্রের ধাতব তল দিয়ে ভেতরের পানিতে তাপ সঞ্চালিত হয় পরিবহনের মাধ্যমে, এবং পাত্রের পানির অণুগুলো পরিচলন স্রোতের মাধ্যমে পুরো পাত্রে তাপ ছড়িয়ে দেয়।"
    },
    {
      "answer": 2,
      "n": 8,
      "notes": "অফিসিয়াল সমাধানপত্রে (C) বিকল্প হিসেবে 'পুরো গতিপথে বলটির মোট সরণ শূন্য' পুনঃউক্ত হয়েছে, যা প্রশ্নপত্রের (C) থেকে ভিন্ন; প্রশ্নপত্রের বিকল্পগুলোর মধ্যে একমাত্র সত্য বক্তব্য (C)-ই — সর্বোচ্চ বিন্দুতে বেগ শূন্য কিন্তু ত্বরণ ধ্রুব থাকে — এবং সমাধানের ব্যাখ্যাও ('ত্বরণ সর্বদা ধ্রুব') একেই সমর্থন করে।",
      "options": [
        "The acceleration of the ball is zero at the maximum height. (সর্বাধিক উচ্চতায় বলটির ত্বরণ শূন্য।)",
        "The ball takes more time to rise than to fall. (বলটি উঠতে বেশী সময় নেয়, পড়তে কম সময় নেয়।)",
        "The velocity of the ball is zero at the maximum height, but its acceleration remains constant. (সর্বাধিক উচ্চতায় বলটির বেগ শূন্য, তবে এর ত্বরণ থাকে ধ্রুব।)",
        "The ball's velocity is constant throughout its motion. (বলটির গতি অবস্থায় এর বেগ ধ্রুব থাকে।)",
        "The acceleration of the ball changes direction as the ball starts falling toward the ground. (বলটি যখন উপর থেকে নীচে পড়তে শুরু করে তখন এর ত্বরণের দিক পরিবর্তিত হয়।)"
      ],
      "q_bn": "একটি বলকে ভূমি থেকে উপর দিকে ছুঁড়ে দেওয়া হল। এটি এর সর্বাধিক উচ্চতায় পৌঁছানোর পর আবার ভূমিতে পতিত হয়। বাতাসের প্রতিরোধ গণ্য না করলে, নীচের কোন বাক্যটি এই বলটির গতি সম্বন্ধে সত্য?",
      "q_en": "A ball is thrown vertically upward from the ground. It reaches a maximum height H and then falls back to the ground. Which of the following statements is true about the ball's motion, ignoring air resistance?",
      "verifiedAgainstSolution": true,
      "why": "পুরো গতিপথে বলটির উপর শুধু ওজন কাজ করে, তাই ত্বরণ সর্বদা ধ্রুব এবং নিচের দিকে \\(g\\)। সর্বাধিক উচ্চতায় বেগ মুহূর্তের জন্য শূন্য হলেও ত্বরণ শূন্য হয় না — বেগ শূন্য, ত্বরণ ধ্রুব থাকে।"
    },
    {
      "answer": 4,
      "n": 9,
      "notes": "",
      "options": [
        "5 m/s",
        "1500 m/s",
        "150 m/s",
        "16.7 m/s",
        "15 m/s"
      ],
      "q_bn": "ঘর্ষণবিহীন একটি অনুভূমিক তলের উপর দিয়ে 10 kg ভরের একটি ব্লককে 50 N ধ্রুবমানের একটি বল দ্বারা টেনে নেওয়া হয়। 3 s সময়ে ব্লকটির গতিবেগ কতখানি পরিবর্তিত হয়?",
      "q_en": "A 10 kg block is pulled along a frictionless horizontal surface with a force of 50 N. By how much does the speed of the block change in 3 s?",
      "verifiedAgainstSolution": true,
      "why": "ত্বরণ \\(a = \\frac{F}{m} = \\frac{50}{10} = 5\\ \\text{m/s}^2\\)। 3 s সময়ে বেগের পরিবর্তন \\(\\Delta v = a\\Delta t = 5 \\times 3 = 15\\ \\text{m/s}\\)।"
    },
    {
      "answer": 4,
      "n": 10,
      "notes": "",
      "options": [
        "Zero, because one object is neutral. (শূন্য, কারণ একটি বস্তু আধানবিহীন।)",
        "Infinite, because conductors have free electrons. (অসীম, কারণ পরিবাহীতে মুক্ত ইলেকট্রন আছে।)",
        "Depends on the material of the conductor. (পরিবাহীর উপাদানের উপর নির্ভরশীল।)",
        "Repulsive, because opposite charges attract. (বিকর্ষণ, কারণ বিপরীত আধান পরস্পরকে আকর্ষণ করে।)",
        "Attractive, because the neutral object is polarized. (আকর্ষণ, কারণ আধানবিহীন বস্তুটি মেরুকরণ হয়।)"
      ],
      "q_bn": "ধনাত্মক আধানযুক্ত একটি গোলককে একটি আধানবিহীন পরিবাহী বস্তুর কাছে রাখা হল। এদের মধ্যে বল কেমন?",
      "q_en": "A positively charged sphere is placed near a neutral conducting object. What is the force between them?",
      "verifiedAgainstSolution": true,
      "why": "ধনাত্মক গোলকের কাছে আধানবিহীন পরিবাহী বস্তুটি আবেশের ফলে মেরুকরণ হয় — গোলকের দিকের পৃষ্ঠে ঋণাত্মক আধান জমা হয়, ফলে বস্তু দুটির মধ্যে আকর্ষণ বল কাজ করে।"
    },
    {
      "answer": 3,
      "n": 11,
      "notes": "অফিসিয়াল সমাধানপত্রে (C) হিসেবে 'বাক্সের ওপর নিট বল ধ্রুব এবং অশূন্য' পুনঃউক্ত হয়েছে, যা প্রশ্নপত্রের কোনো বিকল্পে নেই; প্রশ্নপত্রের বিকল্পগুলোর মধ্যে ওই একই সিদ্ধান্তের সমতুল্য সত্য বক্তব্য (D)-ই — প্রযুক্ত বল ঘর্ষণ বলের চেয়ে বড়।",
      "options": [
        "The frictional force decreases gradually as the box continues to move. (বাক্সটি যখন চলতে থাকে, এর উপর ঘর্ষণ বল ক্রমান্বয়ে কমতে থাকে।)",
        "The normal reaction force decreases gradually as the box continues to move. (বাক্সটি যখন চলতে থাকে, এর উপর লম্ব প্রতিক্রিয়া বল ক্রমান্বয়ে কমতে থাকে।)",
        "The applied force is equal to the constant frictional force. (প্রযুক্ত বলটি ধ্রুব ঘর্ষণ বলের সমান।)",
        "The applied force is greater than the constant frictional force. (প্রযুক্ত বলটি ধ্রুব ঘর্ষণ বলের তুলনায় বড়।)",
        "The frictional force cancels out the normal reaction force. (লম্ব প্রতিক্রিয়া বলকে ঘর্ষণ বল বাতিল করে দেয়।)"
      ],
      "q_bn": "একটি অনুভূমিক তলের ওপর একটি বাক্স রাখা আছে। একটি ধ্রুব বল যখন এই বাক্সের উপর অনুভূমিকভাবে প্রয়োগ করা হয়, বাক্সটি ধ্রুব ত্বরণে চলতে থাকে। বাক্সের উপর কার্যকরী বলসমূহ সম্বন্ধে নীচের কোন বাক্যটি সত্য?",
      "q_en": "A box is placed on a horizontal floor. When a constant horizontal force is applied to the box, it moves with a constant acceleration. Which of the following statements is correct about the forces acting on the box?",
      "verifiedAgainstSolution": true,
      "why": "নিউটনের দ্বিতীয় সূত্রে \\(F_{net} = ma\\)। ভর ও ত্বরণ উভয়ই ধ্রুব এবং \\(a \\neq 0\\) হওয়ায় নিট বল অবশ্যই ধ্রুব ও অশূন্য, অর্থাৎ \\(F_{applied} - f_k\\) ধ্রুবক এবং শূন্যের চেয়ে বড় — তাই প্রযুক্ত বল ধ্রুব ঘর্ষণ বলের চেয়ে বড়।"
    },
    {
      "answer": 2,
      "n": 12,
      "notes": "",
      "options": [
        "2:1",
        "1:2",
        "16:1",
        "4:1",
        "8:1"
      ],
      "q_bn": "M এবং 4M ভরের দু'টি বস্তু যথাক্রমে 8V এবং V বেগে চলমান আছে। এদের গতিশক্তির অনুপাত কত?",
      "q_en": "Two objects, one with mass M and the other with mass 4M, are moving with speeds of 8V and V respectively. What is the ratio between their kinetic energies?",
      "verifiedAgainstSolution": true,
      "why": "প্রথম বস্তুর গতিশক্তি \\(K_1 = \\frac{1}{2}M(8V)^2 = 32MV^2\\), দ্বিতীয়টির \\(K_2 = \\frac{1}{2}(4M)V^2 = 2MV^2\\)। অনুপাত \\(\\frac{K_1}{K_2} = \\frac{32}{2} = 16:1\\)।"
    },
    {
      "answer": 1,
      "n": 13,
      "notes": "সঠিক মান \\(1.67 \\times 10^{-10}\\) N কোনো বিকল্পে নেই; অফিসিয়াল সমাধানে (B)-র \\(1.67 \\times 10^{-11}\\) N-কে নিকটতম বিকল্প বলা হয়েছে (ঘাত −10-এর স্থলে −11 মুদ্রণত্রুটি) এবং (B)-ই উত্তর হিসেবে চিহ্নিত — সেই অনুযায়ী (B) ধরা হয়েছে।",
      "options": [
        "\\(1.67 \\times 10^{11}\\ \\text{N}\\)",
        "\\(1.67 \\times 10^{-11}\\ \\text{N}\\)",
        "\\(2.67 \\times 10^{-9}\\ \\text{N}\\)",
        "\\(3.34 \\times 10^{11}\\ \\text{N}\\)",
        "\\(3.34 \\times 10^{-11}\\ \\text{N}\\)"
      ],
      "q_bn": "2 kg এবং 5 kg ভরের দুটি গোলক 2 m দূরত্বে অবস্থিত। এদের মধ্যে মহাকর্ষীয় বল কত?",
      "q_en": "Two spheres of masses 2 kg and 5 kg are separated by a distance of 2 m. What is the gravitational force between them?",
      "verifiedAgainstSolution": true,
      "why": "নিউটনের মহাকর্ষ সূত্রে \\(F = G\\frac{m_1 m_2}{r^2} = (6.674 \\times 10^{-11}) \\times \\frac{2 \\times 5}{2^2} \\approx 1.67 \\times 10^{-10}\\ \\text{N}\\)। সঠিক মান \\(1.67 \\times 10^{-10}\\ \\text{N}\\) কোনো বিকল্পেই নেই; অফিসিয়াল সমাধানে বলা হয়েছে (B)-র \\(1.67 \\times 10^{-11}\\ \\text{N}\\)-ই নিকটতম — \\(-10\\)-এর স্থলে \\(-11\\) মুদ্রণত্রুটি — তাই (B)-ই উত্তর হিসেবে চিহ্নিত।"
    },
    {
      "answer": 3,
      "n": 14,
      "notes": "",
      "options": [
        "17%",
        "20%",
        "83%",
        "100%",
        "120%"
      ],
      "q_bn": "একটি কাঠের ব্লকের ভর 0.6 kg এবং আয়তন 0.0005 m³। ব্লকটিকে পানিতে স্থাপন করলে এর কত অংশ ডুবে থাকবে?",
      "q_en": "A block of wood has a mass of 0.6 kg and a volume of 0.0005 m³. What fraction of the block, when placed in water, will be submerged?",
      "verifiedAgainstSolution": true,
      "why": "ব্লকটির ঘনত্ব \\(\\rho = \\frac{m}{V} = \\frac{0.6}{0.0005} = 1200\\ \\text{kg/m}^3\\), যা পানির ঘনত্ব \\(1000\\ \\text{kg/m}^3\\) অপেক্ষা বেশি। তাই ব্লকটি ভেসে না থেকে পানিতে সম্পূর্ণ নিমজ্জিত হয়ে তলিয়ে যাবে — নিমজ্জিত অংশ 100%।"
    },
    {
      "answer": 1,
      "n": 15,
      "notes": "",
      "options": [
        "90 units",
        "88 units",
        "72 units",
        "60 units",
        "48 units"
      ],
      "q_bn": "একটি থার্মোমিটার পানির হিমাঙ্কে 40 units তাপমাত্রা প্রদর্শন করে, এবং পানির স্ফুটনাঙ্কে 120 units তাপমাত্রা প্রদর্শন করে। 60°C তাপমাত্রা এই থার্মোমিটারে কত প্রদর্শন করবে?",
      "q_en": "A thermometer shows a temperature of 40 units at the freezing point of water, and 120 units at the boiling point. What temperature does 60°C correspond to on this thermometer?",
      "verifiedAgainstSolution": true,
      "why": "থার্মোমিটারের পাঠ নির্ণয়ের রৈখিক সম্পর্ক \\(\\frac{\\theta - 40}{120 - 40} = \\frac{60 - 0}{100 - 0}\\) থেকে \\(\\frac{\\theta - 40}{80} = 0.6\\), অর্থাৎ \\(\\theta - 40 = 48\\), তাই \\(\\theta = 88\\) units।"
    },
    {
      "answer": 0,
      "n": 16,
      "notes": "",
      "options": [
        "23.6 N",
        "19.6 N",
        "24.0 N",
        "15.6 N",
        "16.0 N"
      ],
      "q_bn": "2 m/s² ত্বরণে উপর দিকে চলমান একটি লিফটের ভেতর একটি স্প্রিং-ব্যালেন্সের উপর 2 kg ভরের একটি বস্তু রাখা আছে। এই ব্যালেন্সটি বস্তুর আপাত ওজন কত দেখাবে?",
      "q_en": "A 2 kg object is sitting on a spring balance inside an elevator that accelerates upward at 2 m/s². What is the apparent weight of the object shown by the balance?",
      "verifiedAgainstSolution": true,
      "why": "লিফট \\(a\\) ত্বরণে উপরে উঠলে আপাত ওজন \\(W_{app} = m(g+a) = 2 \\times (9.8 + 2) = 23.6\\ \\text{N}\\)।"
    },
    {
      "answer": 3,
      "n": 17,
      "notes": "",
      "options": [
        "363 K",
        "183 K",
        "162 K",
        "90 K",
        "50 K"
      ],
      "q_bn": "একটি বস্তুর তাপমাত্রার পরিবর্তন 90°C হলে কেলভিনে এই পরিবর্তন কতখানি?",
      "q_en": "If the temperature of an object changes by 90°C, what is the equivalent temperature change in Kelvin?",
      "verifiedAgainstSolution": true,
      "why": "সেলসিয়াস ও কেলভিন স্কেলের প্রতি ডিগ্রির ব্যবধান হুবহু সমান (\\(1^\\circ\\text{C} = 1\\ \\text{K}\\)), তাই তাপমাত্রার পরিবর্তন \\(\\Delta T = 90\\ \\text{K}\\)।"
    },
    {
      "answer": 2,
      "n": 18,
      "notes": "",
      "options": [
        "+4.5 N",
        "-4.5 N",
        "-5.4 N",
        "+5.4 N",
        "+7.2 N"
      ],
      "q_bn": "দুটি বিন্দু আধান, +3μC and -2μC, যথাক্রমে x = 0 m এবং x = 0.1 m অবস্থানে রয়েছে। দ্বিতীয় আধানের উপর কুলম্ব বল কত? বলের সামনে + অথবা – চিহ্ন দ্বারা x-অক্ষ বরাবর বলের দিক বোঝানো হয়েছে।",
      "q_en": "Two point charges, +3μC and -2μC, are placed at x = 0 m and x = 0.1 m respectively. What is the Coulomb force on the second charge? The + or - sign of the force indicates the direction of the force along the x-axis.",
      "verifiedAgainstSolution": true,
      "why": "x = 0-তে অবস্থিত ধনাত্মক আধানটি x = 0.1 m-তে অবস্থিত ঋণাত্মক আধানটিকে নিজের দিকে আকর্ষণ করবে, তাই দ্বিতীয় আধানের উপর বলের দিক ঋণাত্মক x-অক্ষ বরাবর। বলের মান \\(F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2} = \\frac{(9 \\times 10^9)(3 \\times 10^{-6})(2 \\times 10^{-6})}{(0.1)^2} = 5.4\\ \\text{N}\\), দিকসহ \\(-5.4\\ \\text{N}\\)।"
    },
    {
      "answer": 4,
      "n": 19,
      "notes": "",
      "options": [
        "1.0 J",
        "0.2 J",
        "0.1 J",
        "5.0 J",
        "2.5 J"
      ],
      "q_bn": "200 g একটি বস্তু 1 m/s² ত্বরণে স্থিরাবস্থা থেকে সুষমভাবে ত্বরিত হয়। 5s পর এর গতিশক্তি কত?",
      "q_en": "A 200 g object accelerates uniformly from rest at a rate of 1 m/s². What is its kinetic energy 5 second later?",
      "verifiedAgainstSolution": true,
      "why": "5 s পর বেগ \\(v = u + at = 0 + 1 \\times 5 = 5\\ \\text{m/s}\\)। ভর \\(m = 200\\ \\text{g} = 0.2\\ \\text{kg}\\), তাই গতিশক্তি \\(K = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times 0.2 \\times 25 = 2.5\\ \\text{J}\\)।"
    },
    {
      "answer": 0,
      "n": 20,
      "notes": "",
      "options": [
        "480 J",
        "120 J",
        "600 J",
        "150 J",
        "450 J"
      ],
      "q_bn": "ঘর্ষণবিহীন একটি অনুভূমিক তলের উপর দিয়ে 15 kg একটি বাক্সকে 30 N ধ্রুব বল দ্বারা স্থিরাবস্থা থেকে ঠেলে নেওয়া হয়। প্রথম চার সেকেন্ডে বাক্সটির উপর এই বল কী পরিমাণ কাজ করে? ধরে নাও g = 10 m/s²।",
      "q_en": "A 15 kg box is pushed from rest across a frictionless horizontal surface with a constant horizontal force of 30 N. How much work is done by the force on the box in the first four seconds? Assume g = 10 m/s².",
      "verifiedAgainstSolution": true,
      "why": "ত্বরণ \\(a = \\frac{F}{m} = \\frac{30}{15} = 2\\ \\text{m/s}^2\\)। প্রথম 4 s-এ অতিক্রান্ত দূরত্ব \\(s = \\frac{1}{2}at^2 = \\frac{1}{2} \\times 2 \\times 16 = 16\\ \\text{m}\\), তাই কৃত কাজ \\(W = Fs = 30 \\times 16 = 480\\ \\text{J}\\)। (এখানে \\(g\\)-এর মানের প্রয়োজন হয় না।)"
    }
  ],
  "set": "bdpho-15a-regional-set4",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187248_Set-4%20Details%20Solution%202025-Cat-A.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Sylhet regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the printed Bengali differs from the English, the solution PDF's version is used and the difference is flagged in notes. All 20 answers verified against the solution PDF and independently re-solved. This set has five options (A)–(E) per question. For Q5, Q6, Q8 and Q11 the solution PDF restates some options differently from the question paper; the answers below follow the question paper's own options, with the mapping explained in notes.",
  "title": "15th BdPhO (2025) — Category A, Regional Round, Question Set 4"
},
  "15|A|regional|5": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149109_Cat-A%20Set-6.pdf",
  "questions": [
    {
      "answer": 4,
      "n": 1,
      "notes": "",
      "options": [
        "\\(2.9\\ \\text{nN}\\)",
        "\\(1.6\\ \\text{nN}\\)",
        "\\(3.7\\ \\text{nN}\\)",
        "\\(6.8\\ \\text{nN}\\)",
        "\\(9.2\\ \\text{nN}\\)"
      ],
      "q_bn": "একটি ইলেকট্রন এর আধান হলো \\(e = -1.6 \\times 10^{-19}\\ \\text{C}\\)। একটি কাল্পনিক পারমাণবিক নিউক্লিয়াসের চার্জ \\(+40|e|\\)। ইলেকট্রন নিউক্লিয়াস থেকে \\(10^{-9}\\ \\text{m}\\) দূরে অবস্থিত। ইলেকট্রনের উপর বল কত)",
      "q_en": "The charge carried by one electron is \\(e = -1.6 \\times 10^{-19}\\ \\text{C}\\). A hypothetical atomic nucleus has a charge of \\(+40|e|\\). An electron is \\(10^{-9}\\ \\text{m}\\) from the nucleus. What is the force on the electron?",
      "verifiedAgainstSolution": true,
      "why": "কুলম্বের সূত্রে \\(F = \\frac{k|q_1||q_2|}{r^2}\\)। এখানে \\(|q_1| = 1.6 \\times 10^{-19}\\ \\text{C}\\), \\(|q_2| = 40 \\times 1.6 \\times 10^{-19} = 6.4 \\times 10^{-18}\\ \\text{C}\\) ও \\(r = 10^{-9}\\ \\text{m}\\)। তাই \\(F = \\frac{(8.99 \\times 10^9)(1.6 \\times 10^{-19})(6.4 \\times 10^{-18})}{(10^{-9})^2} \\approx 9.2 \\times 10^{-9}\\ \\text{N} = 9.2\\ \\text{nN}\\)।"
    },
    {
      "answer": 3,
      "n": 2,
      "notes": "",
      "options": [
        "expand only if it takes up more than half the plate's surface area (প্লেটের পৃষ্ঠতলের অর্ধেকের বেশি জুড়ে থাকলেই প্রসারিত হবে।)",
        "contract if it takes up less than half the plate's surface area. (প্লেটের পৃষ্ঠতলের অর্ধেকের কম জুড়ে থাকলে সংকুচিত হবে।)",
        "always contract. (সর্বদা সংকুচিত হবে।)",
        "always expand. (সর্বদা প্রসারিত হবে।)",
        "will not change size. (আকার পরিবর্তন করবে না।)"
      ],
      "q_bn": "একটি সমতল ইস্পাত প্লেট বিবেচনা করুন যার কেন্দ্র দিয়ে একটি ছিদ্র রয়েছে। প্লেটের তাপমাত্রা বৃদ্ধি পেলে, গর্তটি:)",
      "q_en": "Consider a flat steel plate with a hole through its center. When the plate's temperature is increased, the hole will:",
      "verifiedAgainstSolution": true,
      "why": "তাপ পেলে কঠিন বস্তুর প্রসারণ ফটোগ্রাফিক বিবর্ধনের মতো ঘটে — বস্তুর যেকোনো দুটি বিন্দুর মধ্যবর্তী দূরত্ব তাপমাত্রার সাথে বাড়ে। তাই প্লেটের ভেতরের গর্তের পরিধি বরাবর ধাতব পরমাণুগুলো বাইরের দিকে সরে যায় এবং গর্তের ব্যাস সর্বদা বৃদ্ধি পায়।"
    },
    {
      "answer": 0,
      "n": 3,
      "notes": "",
      "options": [
        "\\(22\\ \\text{K}\\)",
        "\\(32\\ \\text{K}\\)",
        "\\(40\\ \\text{K}\\)",
        "\\(52\\ \\text{K}\\)",
        "\\(72\\ \\text{K}\\)"
      ],
      "q_bn": "রাতের তাপমাত্রা \\(35^\\circ\\text{F}\\) থেকে দিনের বেলায় \\(75^\\circ\\text{F}\\) পর্যন্ত পরিবর্তিত হয়। কেলভিন স্কেলে তাপমাত্রার পরিবর্তন কত?)",
      "q_en": "The temperature changes from \\(35^\\circ\\text{F}\\) during the night to \\(75^\\circ\\text{F}\\) during the day. What is the temperature change on the Kelvin scale?",
      "verifiedAgainstSolution": true,
      "why": "ফারেনহাইট স্কেলে পরিবর্তন \\(\\Delta T_F = 75 - 35 = 40^\\circ\\text{F}\\)। কেলভিন স্কেলে পরিবর্তন \\(\\Delta T_K = \\frac{5}{9}\\Delta T_F = \\frac{5}{9} \\times 40 \\approx 22.2\\ \\text{K} \\approx 22\\ \\text{K}\\)।"
    },
    {
      "answer": 0,
      "n": 4,
      "notes": "",
      "options": [
        "\\(v^2/(rg)\\)",
        "\\(v^2r/g\\)",
        "\\(v^2g/r\\)",
        "\\(v^2rg\\)",
        "\\(r^2g/v^2\\)"
      ],
      "q_bn": "\\(v\\) হলো গতি, \\(r\\) হলো ব্যাসার্ধ এবং \\(g\\) হলো মাধ্যাকর্ষণজনিত ত্বরণ। নিচের কোনটি মাত্রাহীন?)",
      "q_en": "Given that \\(v\\) is speed, \\(r\\) is the radius and \\(g\\) is the acceleration due to gravity. Which of the following is dimensionless?",
      "verifiedAgainstSolution": true,
      "why": "\\([v] = LT^{-1}\\), \\([r] = L\\), \\([g] = LT^{-2}\\)। তাই \\(\\left[\\frac{v^2}{rg}\\right] = \\frac{(LT^{-1})^2}{L \\cdot LT^{-2}} = 1\\) — মাত্রাহীন।"
    },
    {
      "answer": 4,
      "n": 5,
      "notes": "",
      "options": [
        "Density (ঘনত্ব)",
        "Specific heat (আপেক্ষিক তাপ)",
        "Latent heat (সুপ্ত তাপ)",
        "Mass (ভর)",
        "Thermal Conductivity (তাপ পরিবাহিতা)"
      ],
      "q_bn": "ঠান্ডা দিনে, কাঠের টুকরোর তুলনায় ধাতুর টুকরো স্পর্শে অনেক বেশি ঠান্ডা অনুভূত হয়। নিম্নলিখিত ভৌত বৈশিষ্ট্যগুলির মধ্যে কোনটির পার্থক্য এর কারণ?)",
      "q_en": "On a cold day, a piece of metal feels much colder to the touch than a piece of wood. This is due to the difference in which one of the following physical properties?",
      "verifiedAgainstSolution": true,
      "why": "ধাতু তাপের সুপরিবাহী — এর তাপ পরিবাহিতা কাঠের তুলনায় অনেক বেশি। স্পর্শ করলে হাত থেকে ধাতুর মাধ্যমে অত্যন্ত দ্রুত তাপ পরিবাহিত হয়ে ছড়িয়ে পড়ে, যার ফলে ধাতুটি কাঠের চেয়ে অনেক বেশি ঠান্ডা অনুভূত হয়।"
    },
    {
      "answer": 1,
      "n": 6,
      "notes": "",
      "options": [
        "Conduction (পরিবহন)",
        "Convection (পরিচলন)",
        "Radiation (বিকিরণ)",
        "Temperature inversion (তাপমাত্রা বিপরীতকরণ)",
        "Condensation (ঘনীভবন)"
      ],
      "q_bn": "অণুগুলি এক স্থান থেকে অন্য স্থানে স্থানান্তরের মাধ্যমে তাপ প্রবাহিত হওয়ার প্রক্রিয়াকে বলা হয়:)",
      "q_en": "The process whereby heat flows by the mass movement of molecules from one place to another is referred to as:",
      "verifiedAgainstSolution": true,
      "why": "তরল বা বায়বীয় পদার্থের অণুগুলোর প্রত্যক্ষ চলাচলের মাধ্যমে যে পদ্ধতিতে তাপ উষ্ণতর অংশ থেকে শীতলতর অংশে স্থানান্তরিত হয় তাকে পরিচলন (convection) বলে।"
    },
    {
      "answer": 1,
      "n": 7,
      "notes": "অফিসিয়াল সমাধানপত্রে X, Y-এর বদলে \\(W_1, W_2\\) চিহ্ন ব্যবহার করা হয়েছে — সিদ্ধান্ত \\(\\frac{1}{2}(W_1+W_2)\\) প্রশ্নপত্রের (B)-এর সমান।",
      "options": [
        "\\(\\sqrt{XY}\\)",
        "\\(\\frac{1}{2}(X+Y)\\)",
        "\\(\\frac{1}{2}(X^2+Y^2)\\)",
        "\\(\\sqrt{X^2+Y^2}\\)",
        "\\(\\frac{X^2+Y^2}{X+Y}\\)"
      ],
      "q_bn": "একটি ত্রুটিপূর্ণ পাল্লার বাহু দুটির দৈর্ঘ্য সমান কিন্তু দুটি পাল্লার ওজন এক নয়। একটি বস্তুর ওজন যদি এক পাল্লায় রাখলে \\(X\\) এবং অন্য পাল্লায় রাখলে \\(Y\\) হয়, তাহলে বস্তুটির প্রকৃত ওজন \\(W\\) হবে:)",
      "q_en": "A false balance has equal arms but the weights of the two pans are not the same. An object weighs \\(X\\) when placed in one pan and \\(Y\\) when placed in the other pan, then the actual weight \\(W\\) of the object is equal to:",
      "verifiedAgainstSolution": true,
      "why": "ধরি দুই পাল্লার ওজন \\(w_1\\) ও \\(w_2\\)। বস্তুটি এক পাল্লায় রাখলে \\(W + w_1 = X + w_2\\) এবং অন্য পাল্লায় রাখলে \\(Y + w_1 = W + w_2\\)। দুটি সমীকরণ যোগ করলে \\(2W = X + Y\\), অর্থাৎ \\(W = \\frac{1}{2}(X+Y)\\)।"
    },
    {
      "answer": 2,
      "n": 8,
      "notes": "",
      "options": [
        "Wavelength and Rydberg constant (তরঙ্গদৈর্ঘ্য এবং রিডবার্গ ধ্রুবক)",
        "Relative velocity and relative density (আপেক্ষিক বেগ এবং আপেক্ষিক ঘনত্ব)",
        "wave-number and inverse of length (তরঙ্গ-সংখ্যা এবং দৈর্ঘ্যের বিপরীত)",
        "Time period and acceleration gradient (সময়কাল এবং ত্বরণ গ্রেডিয়েন্ট)",
        "force and impulse (বল এবং ঘাত)"
      ],
      "q_bn": "নিচের কোন জোড়ার একক একই?)",
      "q_en": "Which of the following pairs has the same units?",
      "verifiedAgainstSolution": true,
      "why": "তরঙ্গ-সংখ্যা \\(\\bar{\\nu} = \\frac{1}{\\lambda}\\), যার একক \\(\\text{m}^{-1}\\)। অন্যদিকে দৈর্ঘ্যের বিপরীতের এককও \\(\\frac{1}{\\text{m}} = \\text{m}^{-1}\\)। সুতরাং এই জোড়াটির একক হুবহু একই।"
    },
    {
      "answer": 0,
      "n": 9,
      "notes": "অফিসিয়াল সমাধানপত্রে (E) বিকল্প হিসেবে '1%' ছাপা হয়েছে, প্রশ্নপত্রে (E) '7%' — উত্তর (A) দুটোতেই একই।",
      "options": [
        "6%",
        "3%",
        "10%",
        "5%",
        "7%"
      ],
      "q_bn": "একটি বস্তুর ভর এবং আয়তন যথাক্রমে \\((5.00 \\pm 0.05)\\ \\text{kg}\\) এবং \\((1.00 \\pm 0.05)\\ \\text{m}^3\\) পাওয়া যায়। তাহলে, এর ঘনত্বের সর্বাধিক সম্ভাব্য শতাংশ ত্রুটি হলো :)",
      "q_en": "The mass and volume of a body are found to be \\((5.00 \\pm 0.05)\\ \\text{kg}\\) and \\((1.00 \\pm 0.05)\\ \\text{m}^3\\), respectively. Then, the maximum possible percentage error in its density is:",
      "verifiedAgainstSolution": true,
      "why": "ঘনত্ব \\(\\rho = \\frac{m}{V}\\)। আপেক্ষিক ত্রুটিসমূহের যোগফল: \\(\\frac{\\Delta\\rho}{\\rho} = \\frac{\\Delta m}{m} + \\frac{\\Delta V}{V} = \\frac{0.05}{5.00} + \\frac{0.05}{1.00} = 0.01 + 0.05 = 0.06\\), অর্থাৎ শতকরা ত্রুটি \\(6\\%\\)।"
    },
    {
      "answer": 0,
      "n": 10,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে \\(t\\sqrt{a_1a_2}\\) (A) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (A)-এর সমান।",
      "options": [
        "\\(v = \\sqrt{a_1a_2}t\\)",
        "\\(v = \\frac{(a_1+a_2)t}{2}\\)",
        "\\(v = \\sqrt{\\frac{a_1^2+a_2^2}{a_1+a_2}}t\\)",
        "\\(v = (a_1-a_2)t\\)",
        "\\(v = a_1t\\)"
      ],
      "q_bn": "গাড়ির দৌড়ে, প্রথম গাড়ি \\(A\\) দ্বিতীয় গাড়ি \\(B\\) এর চেয়ে \\(t\\) কম সময় নেয় এবং গাড়ি \\(B\\) এর চেয়ে \\(v\\) বেশি বেগে শেষ বিন্দু অতিক্রম করে। উভয় গাড়িই স্থির অবস্থা থেকে যাত্রা শুরু করে এবং যথাক্রমে \\(a_1\\) এবং \\(a_2\\) ধ্রুব ত্বরণে ভ্রমণ করে। \\(v\\) এর জন্য কোনটি সত্য?)",
      "q_en": "In a car race, the first car \\(A\\) takes a time \\(t\\) less than the second car \\(B\\) at the finish and passes the finishing point with speed \\(v\\) more than that of the car \\(B\\). Assuming that both the cars start from rest and travel with constant acceleration \\(a_1\\) and \\(a_2\\), respectively which one is true for \\(v\\)?",
      "verifiedAgainstSolution": true,
      "why": "ধরি রেসের দূরত্ব \\(d\\)। গাড়ি A-এর জন্য \\(d = \\frac{1}{2}a_1t_1^2\\), বেগ \\(v_1 = a_1t_1 = \\sqrt{2a_1d}\\)। গাড়ি B-এর জন্য \\(v_2 = \\sqrt{2a_2d}\\)। প্রশ্নমতে \\(t = t_2 - t_1 = \\sqrt{2d}\\left(\\frac{1}{\\sqrt{a_2}} - \\frac{1}{\\sqrt{a_1}}\\right)\\) এবং \\(v = v_1 - v_2 = \\sqrt{2d}(\\sqrt{a_1} - \\sqrt{a_2})\\)। অনুপাত নিলে \\(\\frac{v}{t} = \\sqrt{a_1a_2}\\), অর্থাৎ \\(v = t\\sqrt{a_1a_2}\\)।"
    },
    {
      "answer": 1,
      "n": 11,
      "notes": "অফিসিয়াল সমাধানপত্রে (A), (D), (E) বিকল্পগুলো প্রশ্নপত্রের চেয়ে ভিন্ন — সেখানে \\(-c_2/2\\) (B) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (B)-এর সমান।",
      "options": [
        "\\(c_2\\)",
        "\\(-c_2/2\\)",
        "\\(c_2/2\\)",
        "\\(\\frac{c_1}{2x}\\)",
        "\\(\\frac{c_1x}{2}\\)"
      ],
      "q_bn": "একটি কণার অবস্থান \\((x)\\) এর ফাংশন হিসাবে তার বেগ \\(v\\) কে \\(v = \\sqrt{c_1-c_2x}\\) হিসাবে প্রকাশ করা হয়, যেখানে \\(c_1\\) এবং \\(c_2\\) হল ধনাত্মক ধ্রুবক। কণার ত্বরণ হলো :)",
      "q_en": "The velocity \\(v\\) of a particle as a function of its position \\((x)\\) is expressed as \\(v = \\sqrt{c_1-c_2x}\\), where \\(c_1\\) and \\(c_2\\) are positive constants. The acceleration of the particle is:",
      "verifiedAgainstSolution": true,
      "why": "উভয়পক্ষে বর্গ করে \\(v^2 = c_1 - c_2x\\)। \\(x\\)-এর সাপেক্ষে ব্যবকলন করে \\(2v\\frac{dv}{dx} = -c_2\\), অর্থাৎ ত্বরণ \\(a = v\\frac{dv}{dx} = -\\frac{c_2}{2}\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15a-regional-set6-q12-fig.png",
      "n": 12,
      "notes": "অফিসিয়াল সমাধানপত্রে সমস্যাটি 'অর্ধবৃত্ত অতিক্রম' হিসেবে পুনঃউক্ত এবং বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে \\(20/\\pi\\) m/s (B) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (E)-এর সমান। চিত্রে A নিচে, B উপরে এবং ব্যাসার্ধ 20 m — চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(\\frac{10}{\\pi}\\)",
        "\\(\\frac{40}{\\pi}\\)",
        "\\(10\\)",
        "\\(20\\)",
        "\\(\\frac{20}{\\pi}\\)"
      ],
      "q_bn": "একটি ছেলে একটি বৃত্তাকার ট্র্যাকের উপর দিয়ে ১০ মি/সেকেন্ড সুষম দ্রুতিতে দৌড়াচ্ছে। \\(A\\) থেকে \\(B\\) তে ছেলেটির গমনের গড় বেগ (m/s এ) হলো :)",
      "q_en": "A boy is running over a circular track with uniform speed of \\(10\\ \\text{m/s}\\). The average velocity for movement of boy from \\(A\\) to \\(B\\) (in m/s):",
      "verifiedAgainstSolution": true,
      "why": "চিত্রে ব্যাসার্ধ \\(R = 20\\ \\text{m}\\)। অর্ধবৃত্ত পথের দৈর্ঘ্য \\(s = \\pi R\\), সময় \\(t = \\frac{s}{v} = \\frac{\\pi R}{10}\\)। অর্ধবৃত্ত অতিক্রমে শুরুর বিন্দু থেকে শেষ বিন্দুর সরলরৈখিক সরণ হলো বৃত্তের ব্যাস, অর্থাৎ \\(d = 2R = 40\\ \\text{m}\\)। গড় বেগ \\(v_{\\text{avg}} = \\frac{40}{2\\pi} = \\frac{20}{\\pi}\\ \\text{m/s} \\approx 6.37\\ \\text{m/s}\\)।"
    },
    {
      "answer": 2,
      "n": 13,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে \\(\\sqrt{\\pi^2+4}\\) m (B) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (C)-এর সমান।",
      "options": [
        "\\(2\\pi\\)",
        "\\(\\sqrt{2}\\pi\\)",
        "\\(\\sqrt{\\pi^2+4}\\)",
        "\\(\\pi\\)",
        "\\(4\\pi\\)"
      ],
      "q_bn": "১ মিটার ব্যাসার্ধের একটি চাকা একটি অনুভূমিক ভূমিতে সামনের দিকে গড়িয়ে অর্ধেক ঘূর্ণন সম্পন্ন করে। চাকার যে বিন্দুটি প্রথমে ভূমির সংস্পর্শে স্থির অবস্থায় ছিল, তার সরণের মান হলো:)",
      "q_en": "A wheel of radius \\(1\\ \\text{m}\\) rolls forward half a revolution on a horizontal ground. The magnitude of the displacement of the point on the wheel that was initially in contact with the ground and was at rest is:",
      "verifiedAgainstSolution": true,
      "why": "ধরি চাকাটি \\(x\\)-অক্ষ বরাবর গড়িয়ে চলছে। শুরুতে স্পর্শবিন্দুটি ছিল \\((0, 0)\\) অবস্থানে। অর্ধ ঘূর্ণনে চাকার কেন্দ্র আনুভূমিকভাবে \\(\\Delta x = \\pi R\\) দূরত্ব অগ্রসর হয়। স্পর্শবিন্দুটি অর্ধ ঘূর্ণন পর চাকার সর্বোচ্চ বিন্দুতে পৌঁছায়, ফলে তার নতুন উল্লম্ব উচ্চতা \\(\\Delta y = 2R\\)। অতএব মোট সরণ \\(s = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2} = \\sqrt{(\\pi R)^2 + (2R)^2} = R\\sqrt{\\pi^2+4}\\)। \\(R = 1\\ \\text{m}\\) বসালে \\(s = \\sqrt{\\pi^2+4}\\ \\text{m}\\)।"
    },
    {
      "answer": 1,
      "n": 14,
      "notes": "অফিসিয়াল সমাধানপত্রে সমস্যাটি \\(s_1, s_2, t_1, t_2\\) চিহ্নে পুনঃউক্ত এবং বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে \\(\\frac{2s_2}{t_2(2t_1+t_2)}\\) (B) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (B)-এর সমান।",
      "options": [
        "\\(\\frac{a+b}{2\\sqrt{pq}(p+q)}\\)",
        "\\(\\frac{2b}{q(2p+q)}\\)",
        "\\(\\frac{2a}{p(p+2q)}\\)",
        "\\(\\frac{a+b}{(p+q)^2}\\)",
        "\\(\\frac{a+b}{2(p+q)^2}\\)"
      ],
      "q_bn": "একটি কণা স্থির অবস্থা থেকে যাত্রা শুরু করে এবং একটি সরলরেখা বরাবর সুষম ত্বরণে চলমান। এটি পরপর \\(p\\) এবং \\(q\\) সেকেন্ডের সময়কালে \\(a\\) এবং \\(b\\) দূরত্ব অতিক্রম করে। কণার ত্বরণ হলো :)",
      "q_en": "A particle starting from rest and moving with a uniform acceleration along a straight line covers distances \\(a\\) and \\(b\\) in successive intervals of \\(p\\) and \\(q\\) second. The acceleration of the particle is:",
      "verifiedAgainstSolution": true,
      "why": "ত্বরণ \\(\\alpha\\) ধরে প্রথম \\(p\\) সেকেন্ডে \\(a = \\frac{1}{2}\\alpha p^2\\)। মোট সময় \\(p+q\\)-তে মোট দূরত্ব \\(a+b = \\frac{1}{2}\\alpha(p+q)^2\\)। বিয়োগ করে \\(b = \\frac{1}{2}\\alpha q(2p+q)\\), অর্থাৎ \\(\\alpha = \\frac{2b}{q(2p+q)}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15a-regional-set6-q15-fig.png",
      "n": 15,
      "notes": "অফিসিয়াল সমাধানের গাণিতিক হিসাবে \\(1000 \\times \\frac{122.7}{135} \\approx 908.9\\) kg/m³ আসে, কিন্তু সমাধানপত্রে (D) 916 kg/m³ চিহ্নিত করা হয়েছে — বিকল্পগুলোর মধ্যে এটিই সবচেয়ে কাছের মান এবং অফিসিয়াল উত্তর, তাই (D) ধরা হয়েছে। চিত্রটি (U-নল, তেল ও পানি) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(794\\ \\text{kg/m}^3\\)",
        "\\(805\\ \\text{kg/m}^3\\)",
        "\\(945\\ \\text{kg/m}^3\\)",
        "\\(916\\ \\text{kg/m}^3\\)",
        "\\(874\\ \\text{kg/m}^3\\)"
      ],
      "q_bn": "চিত্রে দেখানো ব্যবস্থার জন্য, তেলের ঘনত্ব কত? (\\(d = 12.3\\ \\text{mm}\\), \\(l = 135\\ \\text{mm}\\))",
      "q_en": "For the arrangement shown in the figure, what is the density of oil (\\(d = 12.3\\ \\text{mm}\\), \\(l = 135\\ \\text{mm}\\))?",
      "verifiedAgainstSolution": true,
      "why": "U-নলে তেল ও পানির সংযোগ তলের সমান্তরালে তরলের চাপ সমান: \\(\\rho_{\\text{oil}}gl = \\rho_{\\text{water}}g(l-d)\\), অর্থাৎ \\(\\rho_{\\text{oil}} = \\rho_{\\text{water}}\\frac{l-d}{l} = 1000 \\times \\frac{135-12.3}{135} \\approx 908.9\\ \\text{kg/m}^3\\)। অফিসিয়াল সমাধানপত্রে এই মানকে (D) \\(916\\ \\text{kg/m}^3\\) হিসেবে চিহ্নিত করা হয়েছে — বিকল্পগুলোর মধ্যে এটিই সবচেয়ে কাছের মান, তাই (D)-ই অফিসিয়াল উত্তর।"
    },
    {
      "answer": 2,
      "n": 16,
      "notes": "প্রশ্নপত্রের বাংলা অংশে 'প্রবেশ্যতার এর' ছাপা হয়েছে; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(C/(N.m)\\)",
        "\\(Nm^2/C^2\\)",
        "\\(C^2/(N.m^2)\\)",
        "\\(C^2/(N.m)^2\\)",
        "\\(C^2/(N^2.m)\\)"
      ],
      "q_bn": "শূন্য মাধ্যমে প্রবেশ্যতার এর \\(\\epsilon_0\\) একক হলো:)",
      "q_en": "The unit of permittivity of free space, \\(\\epsilon_0\\) is:",
      "verifiedAgainstSolution": true,
      "why": "কুলম্বের সূত্র \\(F = \\frac{1}{4\\pi\\epsilon_0}\\frac{q^2}{r^2}\\) থেকে পাই \\(\\epsilon_0 = \\frac{q^2}{4\\pi Fr^2}\\), অর্থাৎ \\([\\epsilon_0] = \\frac{\\text{C}^2}{\\text{N} \\cdot \\text{m}^2}\\)।"
    },
    {
      "answer": 3,
      "n": 17,
      "notes": "",
      "options": [
        "\\(4R\\)",
        "\\(8R\\)",
        "\\(12R\\)",
        "\\(6R\\)",
        "\\(3R\\)"
      ],
      "q_bn": "যদি চাঁদের ভর \\(M/81\\) হয়, যেখানে \\(M\\) হল পৃথিবীর ভর। পৃথিবী এবং চাঁদের কেন্দ্রের মধ্যে দূরত্ব \\(60R\\), যেখানে \\(R\\) হল পৃথিবীর ব্যাসার্ধ। পৃথিবী এবং চাঁদের কারণে মহাকর্ষীয় ক্ষেত্র একে অপরকে বাতিল করে এমন বিন্দুর চাঁদের কেন্দ্র থেকে দূরত্ব হলো :)",
      "q_en": "If the mass of moon is \\(M/81\\), where \\(M\\) is the mass of earth. The distance between centres of earth and moon is \\(60R\\), where \\(R\\) is the radius of earth. The distance of the point, where gravitational field due to earth and moon cancel each other, from the centre of moon is:",
      "verifiedAgainstSolution": true,
      "why": "ধরি চাঁদের কেন্দ্র থেকে নিরপেক্ষ বিন্দুর দূরত্ব \\(x\\)। তাহলে পৃথিবীর কেন্দ্র থেকে দূরত্ব হবে \\(60R - x\\)। উভয়ের মহাকর্ষীয় প্রাবল্যের মান সমান হলে \\(\\frac{GM}{(60R-x)^2} = \\frac{G(M/81)}{x^2}\\)। উভয়পক্ষে বর্গমূল নিলে \\(\\frac{1}{60R-x} = \\frac{1}{9x}\\), অর্থাৎ \\(9x = 60R - x\\), তাই \\(x = 6R\\)।"
    },
    {
      "answer": 2,
      "n": 18,
      "notes": "",
      "options": [
        "\\(\\sqrt{Gm/R}\\)",
        "\\(\\sqrt{Gm/(2R)}\\)",
        "\\(\\frac{1}{2}\\sqrt{Gm/R}\\)",
        "\\(\\sqrt{4Gm/R}\\)",
        "\\(\\sqrt{3Gm/(2R)}\\)"
      ],
      "q_bn": "সমান ভরের দুটি কণা তাদের পারস্পরিক মহাকর্ষীয় আকর্ষণের ক্রিয়ায় \\(R\\) ব্যাসার্ধের একটি বৃত্তের পরিধি বরাবর ঘোরে। প্রতিটি কণার বেগ \\(v\\) হলো :)",
      "q_en": "Two particles of equal mass \\(m\\) go round a circle of radius \\(R\\) under the action of their mutual gravitational attraction. The speed of each particle is \\(v\\):",
      "verifiedAgainstSolution": true,
      "why": "কণা দুটি সর্বদা বৃত্তের ব্যাসের দুই বিপরীত প্রান্তে অবস্থান করে, তাই তাদের মধ্যবর্তী দূরত্ব \\(2R\\)। তাদের মধ্যকার মহাকর্ষ বলই কেন্দ্রমুখী বল সরবরাহ করে: \\(\\frac{mv^2}{R} = \\frac{Gm^2}{(2R)^2} = \\frac{Gm^2}{4R^2}\\), অর্থাৎ \\(v^2 = \\frac{Gm}{4R}\\), তাই \\(v = \\frac{1}{2}\\sqrt{Gm/R}\\)।"
    },
    {
      "answer": 2,
      "n": 19,
      "notes": "",
      "options": [
        "\\(8h\\)",
        "\\(6h\\)",
        "\\(3h\\)",
        "\\(5h\\)",
        "\\(4h\\)"
      ],
      "q_bn": "একটি বস্তু স্থির অবস্থা থেকে \\(h\\) দূরত্ব পতনের পর তার বেগ \\(v\\) হয়। এর বেগ দ্বিগুণ হওয়ার জন্য এটিকে নীচে আরও কত দূরত্ব অতিক্রম করতে হবে?)",
      "q_en": "A body falling from the rest has a velocity \\(v\\) after it falls through a height \\(h\\). The distance it has to fall down further for its velocity to become double, will be:",
      "verifiedAgainstSolution": true,
      "why": "স্থির অবস্থা থেকে \\(h\\) উচ্চতা পতনের পর বেগ \\(v^2 = 2gh\\)। বেগ দ্বিগুণ (\\(2v\\)) হতে হলে শুরু থেকে মোট অতিক্রান্ত দূরত্ব \\(H\\) হলে \\((2v)^2 = 2gH\\), অর্থাৎ \\(H = 4h\\)। সুতরাং আরও অতিরিক্ত দূরত্ব অতিক্রম করতে হবে \\(\\Delta h = H - h = 3h\\)।"
    },
    {
      "answer": 1,
      "n": 20,
      "notes": "",
      "options": [
        "\\(2\\pi\\sqrt{\\frac{l}{g}}\\)",
        "\\(2\\pi\\sqrt{\\frac{l}{g-qE/m}}\\)",
        "\\(2\\pi\\sqrt{\\frac{l}{g+qE/m}}\\)",
        "\\(2\\pi\\sqrt{\\frac{lgm^2}{(qE)^2}}\\)",
        "\\(2\\pi\\sqrt{lm/qE}\\)"
      ],
      "q_bn": "\\(m\\) ভরের একটি ছোট গোলক যুক্ত একটি সরল দোলককে \\(l\\) দৈর্ঘ্যের একটি সুতো দিয়ে ঝুলানো হল। গোলকটি একটি ধনাত্মক চার্জ \\(q\\) বহন করে। দোলকটি উল্লম্বভাবে উপরের দিকে কার্যরত \\(E\\) প্রাবল্যের একটি সুষম বৈদ্যুতিক ক্ষেত্রে স্থাপন করা হয়। যদি ক্রিয়াশীল তড়িৎ বল মহাকর্ষ বলের চেয়ে কম হয় তাহলে দোলকটির সময়কাল \\(T\\) কত?)",
      "q_en": "A simple pendulum consists of a small sphere of mass \\(m\\) suspended by a thread of length \\(l\\). The sphere carries a positive charge \\(q\\). The pendulum is placed in a uniform electric field of strength \\(E\\) directed vertically upwards. The period \\(T\\) of the pendulum at which it oscillates, if the electrostatic force acting on here is less than the gravitational force is:",
      "verifiedAgainstSolution": true,
      "why": "ববটির ওপর নিম্নমুখী অভিকর্ষ বল \\(mg\\) এবং ঊর্ধ্বমুখী স্থিরতড়িৎ বল \\(F_e = qE\\) ক্রিয়াশীল। ফলে কার্যকর অভিকর্ষজ ত্বরণ হয় \\(g_{\\text{eff}} = g - \\frac{qE}{m}\\)। সরল দোলকের দোলনকালের সূত্র: \\(T = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}} = 2\\pi\\sqrt{\\frac{l}{g-qE/m}}\\)।"
    }
  ],
  "set": "bdpho-15a-regional-set6",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187304_Set-6%20Details%20Solution%202025-Cat-A.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka-North regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the solution PDF restates options in a different order, the solution's conclusion was mapped by answer text to the question paper's own option and the difference is flagged in notes. Q12 (circular track) and Q15 (U-tube) have figures cropped from the question PDF. All 20 answers verified against the solution PDF and independently re-solved. All 20 questions have 5 options (A–E).",
  "title": "15th BdPhO (2025) — Category A, Regional Round, Question Set 6"
},
  "15|B|regional|0": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149157_Category_B_Set-1.pdf",
  "questions": [
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set1-q1-fig.png",
      "n": 1,
      "notes": "প্রশ্নপত্রে 'follwing' ছাপা হয়েছে; 'following' ধরা হয়েছে। চিত্রটি (ফুটবলের তিনটি গতিপথ) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "3, 2, 1",
        "3, 1, 2",
        "1, 2, 3",
        "all have the same time of flight (সবার বিচরণকাল সমান)",
        "None (কোনটিই নয়)"
      ],
      "q_bn": "নিচের চিত্রে ভূমি থেকে নিক্ষিপ্ত একটি ফুটবলের তিনটি গতিপথ দেখানো হলো। বায়ুর বাধা উপেক্ষা করে, বিচরণকাল অনুসারে গতিপথগুলোকে সর্বোচ্চ থেকে সর্বনিম্ন ক্রমে সাজাও।",
      "q_en": "The following figure shows three paths for a football kicked from ground level. Ignoring the effects of air, rank the paths according to the time of flight, greatest first.",
      "verifiedAgainstSolution": true,
      "why": "বায়ুর বাধা না থাকলে প্রাসের উল্লম্ব গতি স্বাধীন। বিচরণকাল \\(T = \\frac{2u_y}{g}\\) এবং সর্বোচ্চ উচ্চতা \\(H = \\frac{u_y^2}{2g}\\) থেকে \\(u_y = \\sqrt{2gH}\\), তাই \\(T = 2\\sqrt{\\frac{2H}{g}}\\) — শুধু \\(H\\)-এর উপর নির্ভর করে। চিত্রে তিনটি গতিপথই একই সর্বোচ্চ উচ্চতায় পৌঁছায়, তাই তিনটির বিচরণকাল সমান।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set1-q2-fig.png",
      "n": 2,
      "notes": "চিত্রটি (ভরবেগ \\(p\\) বনাম সময় \\(t\\) লেখচিত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(1 > 2 > 3 > 4\\)",
        "\\(1 > 2 > 4 > 3\\)",
        "\\(1 > 3 > 2 = 4\\)",
        "\\(4 > 3 > 2 > 1\\)",
        "\\(3 > 1 > 2 = 4\\)"
      ],
      "q_bn": "পরবর্তী চিত্রটি একটি অক্ষ বরাবর চলমান একটি কণার জন্য রৈখিক ভরবেগের মান \\(p\\) বনাম সময় \\(t\\) লেখচিত্র নির্দেশ করে। অক্ষ বরাবর একটি বল কণাটির উপর কাজ করে। নির্দেশিত চারটি অঞ্চলকে বলের মান অনুসারে সর্বোচ্চ থেকে সর্বনিম্ন ক্রমে সাজাও।",
      "q_en": "The following figure shows the magnitude of the linear momentum \\(p\\) versus time \\(t\\) for a particle moving along an axis. A force directed along the axis acts on the particle. Rank the four regions indicated according to the magnitude of the force, greatest first.",
      "verifiedAgainstSolution": true,
      "why": "বলের মান \\(F = \\left|\\frac{dp}{dt}\\right|\\), অর্থাৎ \\(p\\)-\\(t\\) লেখচিত্রের ঢালের মান। অঞ্চল ১-এ ঢাল সবচেয়ে খাড়া, অঞ্চল ৩-এ মাঝারি ঢাল, অঞ্চল ২ ও ৪-এ রেখা অনুভূমিক (ঢাল শূন্য)। তাই \\(1 > 3 > 2 = 4\\)।"
    },
    {
      "answer": 0,
      "n": 3,
      "notes": "",
      "options": [
        "A",
        "B",
        "C",
        "D",
        "None (কোনটিই নয়)"
      ],
      "q_bn": "একটি নির্দিষ্ট পরিমাণ তাপ \\(Q\\) দ্বারা 1 g উপাদান A কে 1°C, 2 g উপাদান B কে 2°C, 3 g উপাদান C কে 3°C এবং 4 g উপাদান D কে 4°C উষ্ণ করে। কোন উপাদানের আপেক্ষিক তাপ বেশি?",
      "q_en": "A certain amount of heat \\(Q\\) warms up 1 g of material A by 1°C, 2 g of material B by 2°C, 3 g of material C by 3°C and 4 g of material D by 4°C. Which material has the greatest specific heat?",
      "verifiedAgainstSolution": true,
      "why": "আপেক্ষিক তাপ \\(c = \\frac{Q}{m\\Delta T}\\)। সবার জন্য \\(Q\\) সমান, তাই \\(c_A = \\frac{Q}{1 \\times 1} = Q\\), \\(c_B = \\frac{Q}{4}\\), \\(c_C = \\frac{Q}{9}\\), \\(c_D = \\frac{Q}{16}\\)। সবচেয়ে বড় \\(c_A\\), অর্থাৎ A-এর আপেক্ষিক তাপ সর্বাধিক।"
    },
    {
      "answer": 2,
      "n": 4,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো দশমিকে দেওয়া (0.16, 0.34, 0.50, 0.84, 0.68) — সেখানে (A) 0.16 চিহ্নিত, যা প্রশ্নপত্রের (C) 16%-এর সমান।",
      "options": [
        "\\(05\\%\\)",
        "\\(12\\%\\)",
        "\\(16\\%\\)",
        "\\(36\\%\\)",
        "\\(64\\%\\)"
      ],
      "q_bn": "যথাক্রমে \\(m_A\\) ও \\(m_B\\) ভরবিশিষ্ট এবং \\(V_A\\) ও \\(V_B\\) আয়তনবিশিষ্ট দুটি বল A এবং B একটি হালকা সুতার বিপরীত দুই প্রান্তের সাথে সংযুক্ত। একটি পানির পাত্রের উপরে সুতাটিকে একটি মুক্তভাবে গতীয়মান কপিকলে ঝুলানো হয়। কপিকলটিকে এমন ভাবে নামানো হয় যেন বল B পানিতে সম্পূর্ণরূপে নিমজ্জিত হয় এবং বল A পানিতে ভাসতে থাকে। \\(V_A = 1000\\ \\text{cm}^3\\), \\(m_A = 500\\ \\text{g}\\), \\(V_B = 50\\ \\text{cm}^3\\) এবং \\(m_B = 390\\ \\text{g}\\)। A এর আয়তনের কতটুকু অংশ পানিতে নিমজ্জিত?",
      "q_en": "Two balls A and B of masses and volumes \\(m_A\\), \\(V_A\\) and \\(m_B\\), \\(V_B\\), respectively, are attached to the opposite ends of a light thread. The thread is hung over a freely moving pulley above a beaker of water. The pulley is lowered so that ball B is fully submerged and ball A floats on the water. \\(V_A = 1000\\ \\text{cm}^3\\), \\(m_A = 500\\ \\text{g}\\), \\(V_B = 50\\ \\text{cm}^3\\) and \\(m_B = 390\\ \\text{g}\\). What fraction of the volume of A is submerged below the water surface?",
      "verifiedAgainstSolution": true,
      "why": "পানির ঘনত্ব \\(1\\ \\text{g/cm}^3\\)। বল B সম্পূর্ণ নিমজ্জিত: প্লবতা \\(F_{b,B} = 50g\\), তাই সুতার টান \\(T = (390-50)g = 340g\\)। বল A-এর জন্য \\(T + F_{b,A} = 500g\\), তাই \\(F_{b,A} = 160g\\)। নিমজ্জিত আয়তন \\(V_{sub} = 160\\ \\text{cm}^3\\), ভগ্নাংশ \\(\\frac{160}{1000} = 0.16 = 16\\%\\)।"
    },
    {
      "answer": 4,
      "n": 5,
      "notes": "",
      "options": [
        "\\(1.60\\ \\text{m}\\)",
        "\\(0.16\\ \\text{m}\\)",
        "\\(0.48\\ \\text{m}\\)",
        "\\(0.24\\ \\text{m}\\)",
        "\\(0.32\\ \\text{m}\\)"
      ],
      "q_bn": "মুখমণ্ডল দেখার জন্য ব্যবহৃত একটি অবতল দর্পণের ফোকাস দূরত্ব 0.4 m। তোমার ৫ গুণ বিবর্ধিত সোজা প্রতিবিম্ব দেখার জন্য তোমার মুখমণ্ডল থেকে দর্পণের দূরত্ব হতে হবে -",
      "q_en": "A concave mirror for face viewing has a focal length of 0.4 m. The distance at which you hold the mirror from your face in order to see your image upright with a magnification of 5 is:",
      "verifiedAgainstSolution": true,
      "why": "সোজা ও বিবর্ধিত প্রতিবিম্বের ক্ষেত্রে অবতল দর্পণে অবাস্তব প্রতিবিম্ব হয়: বিবর্ধন \\(m = -\\frac{v}{u} = +5\\), তাই \\(v = -5u\\)। দর্পণের সমীকরণ \\(\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{u} - \\frac{1}{5u} = \\frac{4}{5u}\\) থেকে \\(u = \\frac{4f}{5} = \\frac{4 \\times 0.4}{5} = 0.32\\ \\text{m}\\)।"
    },
    {
      "answer": 4,
      "n": 6,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে \\(L' = n^{1/3}L\\), \\(a' = n^{2/3}a\\) (B) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (E)-এর সমান।",
      "options": [
        "\\(n^{1/3}L\\) and \\(n^{4/3}a\\)",
        "\\(n^{2/3}L\\) and \\(n^{1/3}a\\)",
        "\\(n^{4/2}L\\) and \\(n^{1/3}a\\)",
        "\\(n^{4/2}L\\) and \\(n^{-1/3}a\\)",
        "\\(n^{1/3}L\\) and \\(n^{2/3}a\\)"
      ],
      "q_bn": "একটি লাইট বাল্বের ভেতরে \\(L\\) দৈর্ঘ্য এবং \\(a\\) ব্যাসার্ধের একটি নিরেট বেলনাকার ফিলামেন্ট রয়েছে এবং বাল্বটি \\(P\\) ক্ষমতায় শক্তি ব্যয় করে। তোমাকে একই উপাদানের একটি বেলনাকার ফিলামেন্ট ব্যবহার করে এমন একটি নতুন লাইট বাল্ব তৈরি করতে হবে যা একই ভোল্টেজে কাজ করবে এবং একই আলোর বর্ণালী নিঃসৃত করবে, কিন্তু \\(nP\\) ক্ষমতায় শক্তি ব্যয় করবে। নতুন ফিলামেন্টের দৈর্ঘ্য ও ব্যাসার্ধ কত হবে? ধরে নাও যে ফিলামেন্টের তাপমাত্রা তার প্রস্থচ্ছেদের ক্ষেত্রফলজুড়ে প্রায় অভিন্ন; ফিলামেন্টটির প্রান্ত থেকে আলো নিঃসৃত হয় না; এবং পরিচলনের কারণে শক্তির ক্ষয় হয় ন্যূনতম।",
      "q_en": "A light bulb has a solid cylindrical filament of length \\(L\\) and radius \\(a\\), and consumes power \\(P\\). You are to design a new light bulb, using a cylindrical filament of the same material, operating at the same voltage, and emitting the same spectrum of light, which will consume power \\(nP\\). What are the length and radius of the new filament? Assume that the temperature of the filament is approximately uniform across its cross-section; the filament doesn't emit light from the ends; and energy loss due to convection is minimal.",
      "verifiedAgainstSolution": true,
      "why": "একই বর্ণালী মানে পৃষ্ঠের তাপমাত্রা \\(T\\) অপরিবর্তিত। স্টিফানের সূত্রে বিকিরিত ক্ষমতা \\(P \\propto\\) পাশের ক্ষেত্রফল \\(= 2\\pi aL\\), তাই \\(a'L' = n(aL)\\)। একই বিভবে \\(P = \\frac{V^2}{R}\\) ও \\(R \\propto \\frac{L}{a^2}\\) থেকে \\(P \\propto \\frac{a^2}{L}\\), তাই \\(\\frac{a'^2}{L'} = n\\frac{a^2}{L}\\)। দুটি সমীকরণ থেকে \\(a'^3 = n^2 a^3\\), অর্থাৎ \\(a' = n^{2/3}a\\) ও \\(L' = n^{1/3}L\\)।"
    },
    {
      "answer": 0,
      "n": 7,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো মিনিটে দেওয়া — সেখানে (A) 37.2 min চিহ্নিত, যা প্রশ্নপত্রের (A) 0.62 h-এর সমান।",
      "options": [
        "\\(0.62\\ \\text{h}\\)",
        "\\(0.83\\ \\text{h}\\)",
        "\\(0.52\\ \\text{h}\\)",
        "\\(10.40\\ \\text{h}\\)",
        "\\(8.83\\ \\text{h}\\)"
      ],
      "q_bn": "ডেভিস একটি সোজা রাস্তা ধরে 70 km/h বেগে ভাঙাচোরা একটি পিকআপ ট্রাক চালান, এবং 8.4 km দূরত্ব অতিক্রম করার পর ট্রাকের পেট্রোল ফুরিয়ে যাওয়ায় ট্রাকটি থেমে যায়। পরবর্তী 30 মিনিটে ডেভিস ঐ রাস্তা ধরে আরও 2.0 km দূরে একটি পেট্রোল স্টেশনে হেঁটে যান। তাঁর ট্রাক চালানোর শুরু থেকে স্টেশনে তাঁর আগমন পর্যন্ত অতিবাহিত সময় কত?",
      "q_en": "Davis drove a beat-up pickup truck along a straight road for 8.4 km at 70 km/h, at which point the truck runs out of gasoline and stopped. Over the next 30 min, Davis walked another 2.0 km farther along the road to a gasoline station. What is the time interval from the beginning of his drive to his arrival at the station?",
      "verifiedAgainstSolution": true,
      "why": "গাড়ি চালানোর সময় \\(t_1 = \\frac{8.4\\ \\text{km}}{70\\ \\text{km/h}} = 0.12\\ \\text{h} = 7.2\\ \\text{min}\\)। হাঁটার সময় \\(t_2 = 30\\ \\text{min}\\)। মোট সময় \\(7.2 + 30 = 37.2\\ \\text{min} = 0.62\\ \\text{h}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set1-q8-fig.png",
      "n": 8,
      "notes": "চিত্রটি (রোধক বর্তনী) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(0.25\\ \\text{A}\\)",
        "\\(0.50\\ \\text{A}\\)",
        "\\(0.75\\ \\text{A}\\)",
        "\\(1.00\\ \\text{A}\\)",
        "\\(1.25\\ \\text{A}\\)"
      ],
      "q_bn": "নিম্নে দেখানো বর্তনীটি বিবেচনা কর। নীচের কোনটি \\(4\\ \\Omega\\) রোধের মধ্য দিয়ে তড়িৎ প্রবাহ নির্দেশ করে?",
      "q_en": "Consider the circuit shown below. Which of the following ones is the current flowing through the \\(4\\ \\Omega\\) resistor?",
      "verifiedAgainstSolution": true,
      "why": "ডান দিক থেকে: ডান শাখায় \\(1 + 4 + 5 = 10\\ \\Omega\\), যা মাঝের \\(10\\ \\Omega\\)-এর সাথে সমান্তরালে \\(5\\ \\Omega\\)। এর সাথে উপরের \\(3\\ \\Omega\\) ও নিচের \\(2\\ \\Omega\\) শ্রেণিতে \\(10\\ \\Omega\\), যা প্রথম \\(10\\ \\Omega\\)-এর সাথে সমান্তরালে \\(5\\ \\Omega\\)। মোট তুল্য রোধ \\(5 + 5 + 2 = 12\\ \\Omega\\), মূল প্রবাহ \\(I = \\frac{12\\ \\text{V}}{12\\ \\Omega} = 1.0\\ \\text{A}\\)। দুই সমান্তরাল শাখায় দুবার সমান ভাগে বিভক্ত হয়ে \\(4\\ \\Omega\\) রোধে প্রবাহ \\(\\frac{1.0}{4} = 0.25\\ \\text{A}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set1-q9-fig.png",
      "n": 9,
      "notes": "অফিসিয়াল সমাধান চিত্রের সাথে মেলে না: সমাধানে পাত ২-কে \\(2L \\times 2L = 4L^2\\) (বর্গাকার) ধরে সর্বোচ্চ বলা হয়েছে, অথচ ছাপা চিত্রে (প্রশ্নপত্র ও সমাধান—উভয় PDF-এ একই চিত্র) পাত ২ লম্বা-সরু, পাত ৩-ই স্পষ্টত সর্ববৃহৎ; পাত ৪-কে \\(2L \\times 1.5L\\) ধরা হয়েছে যা 'L, 2L বা 3L বাহু' কথাটির সাথেও মেলে না। সমাধানে (E) '2 only' চিহ্নিত, যা প্রশ্নপত্রের কোনো বিকল্পেই নেই (সমাধানের PDF-এ ভিন্ন বিকল্পতালিকা ছাপা হয়েছে)। চিত্রে মাপা ক্ষেত্রফল: পাত ১ \\(2L^2\\), পাত ২ \\(3L^2\\), পাত ৩ \\(6L^2\\) (সর্বোচ্চ), পাত ৪ \\(2L^2\\) — চিত্র অনুযায়ী উত্তর (D) only 3। সমাধান ভুল বলে verifiedAgainstSolution false রাখা হয়েছে।",
      "options": [
        "2 and 3",
        "1 and 4",
        "only 4",
        "only 3",
        "3 and 4"
      ],
      "q_bn": "চিত্রটি \\(L\\), \\(2L\\), বা \\(3L\\) বাহুবিশিষ্ট চারটি আয়তক্ষেত্রাকার ধাতব পাত নির্দেশ করে। পাতগুলো একই উপাদান দ্বারা তৈরি করা হয়, এবং তাদের তাপমাত্রা একই পরিমাণ দ্বারা বৃদ্ধি করা হয়। নিম্নলিখিত পাতগুলোর মধ্যে কোনটির ক্ষেত্রফল সর্বাধিক বৃদ্ধি পাবে?",
      "q_en": "The figure here shows four rectangular metal plates, with sides of \\(L\\), \\(2L\\), or \\(3L\\). They are all made of the same material, and their temperature is to be increased by the same amount. Which of the following plates is/are expected greatest increase in their areas?",
      "verifiedAgainstSolution": false,
      "why": "ক্ষেত্রফল প্রসারণে \\(\\Delta A = \\beta A_0 \\Delta T = 2\\alpha A_0 \\Delta T\\) — অর্থাৎ \\(\\Delta A \\propto A_0\\)। চিত্রে (300 DPI-তে পিক্সেল মেপে যাচাই করা) পাতগুলোর প্রস্থের অনুপাত 1:1:2:2 ও উচ্চতার অনুপাত 2:3:3:1 — পাত ১ \\(L \\times 2L = 2L^2\\), পাত ২ \\(L \\times 3L = 3L^2\\), পাত ৩ \\(2L \\times 3L = 6L^2\\), পাত ৪ \\(2L \\times L = 2L^2\\)। পাত ৩-এর ক্ষেত্রফলই সর্বোচ্চ (পাত ২-এর প্রায় দ্বিগুণ), তাই উত্তর (D) only 3। সতর্কতা: অফিসিয়াল সমাধানে ভিন্ন মাপ ধরা হয়েছে (পাত ২-কে \\(2L \\times 2L = 4L^2\\) বর্গাকার ধরে সর্বোচ্চ বলা হয়েছে, পাত ৪-কে \\(2L \\times 1.5L\\) ধরা হয়েছে) এবং (E) '2 only' চিহ্নিত করা হয়েছে — কিন্তু ছাপা চিত্রে পাত ২ বর্গাকার নয়, পাত ৩-ই সর্ববৃহৎ, এবং '2 only' প্রশ্নপত্রের কোনো বিকল্প নয়। সমাধানটি তার নিজের চিত্রের বিরুদ্ধে ভুল, তাই সমাধানের সাথে মেলানো যায়নি।"
    },
    {
      "answer": 0,
      "n": 10,
      "notes": "অফিসিয়াল সমাধানপত্রে (B)–(E) বিকল্পগুলো ভিন্ন ক্রমে সাজানো — (A) উভয়টিতে একই।",
      "options": [
        "gravitational, weak, electromagnetic, nuclear (মহাকর্ষীয়, দুর্বল, তড়িতচুম্বকীয়, নিউক্লীয়)",
        "gravitational, electromagnetic, weak, nuclear (মহাকর্ষীয়, তড়িতচুম্বকীয়, দুর্বল, নিউক্লীয়)",
        "electromagnetic, weak, gravitational, nuclear (তড়িতচুম্বকীয়, দুর্বল, মহাকর্ষীয়, নিউক্লীয়)",
        "weak, nuclear, gravitational, electromagnetic (দুর্বল, নিউক্লীয়, মহাকর্ষীয়, তড়িতচুম্বকীয়)",
        "nuclear, electromagnetic, weak, gravitational (নিউক্লীয়, তড়িতচুম্বকীয়, দুর্বল, মহাকর্ষীয়)"
      ],
      "q_bn": "তীব্রতা বৃদ্ধির ক্রমানুসারে নিম্নলিখিতগুলোর মধ্যে একটি প্রকৃতির চারটি মৌলিক বলের তালিকা করে। সঠিক অক্ষরটি নির্বাচন কর।",
      "q_en": "One of the following lists the four fundamental forces of nature in order of increasing strength. Choose the correct letter.",
      "verifiedAgainstSolution": true,
      "why": "মৌলিক বলগুলোর আপেক্ষিক তীব্রতা: মহাকর্ষ \\(10^{-38}\\), দুর্বল নিউক্লীয় \\(10^{-13}\\), তড়িতচুম্বকীয় \\(10^{-2}\\), সবল নিউক্লীয় \\(1\\)। তীব্রতা বৃদ্ধির ক্রম: মহাকর্ষ, দুর্বল, তড়িতচুম্বকীয়, নিউক্লীয়।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set1-q11-fig.png",
      "n": 11,
      "notes": "অফিসিয়াল সমাধানপত্রে সমস্যাটি সূত্রের আকারে পুনঃউক্ত — \\(t = \\sqrt{\\frac{2h}{g}} + \\frac{h}{v_s}\\) (A) হিসেবে চিহ্নিত, সংখ্যাসূচক উত্তর দেওয়া নেই; সূত্রটি \\(T = 2.059\\) s-এ প্রয়োগ করলে (\\(v_s \\approx 330\\) m/s) \\(h = 19.60\\) m আসে, যা প্রশ্নপত্রের (B)। চিত্রটি (কূপ, গভীরতা h) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(20.77\\ \\text{m}\\)",
        "\\(19.60\\ \\text{m}\\)",
        "\\(23.564\\ \\text{m}\\)",
        "\\(18.43\\ \\text{m}\\)",
        "\\(39.20\\ \\text{m}\\)"
      ],
      "q_bn": "একটি মুদ্রা একটি ইচ্ছাপূরণ কূপে ফেলে দেওয়া হলো। মুদ্রাটি ছেড়ে দেওয়ার পর থেকে তলদেশে আঘাত করার শব্দ শোনা পর্যন্ত অতিবাহিত সময় \\(T\\) থেকে তুমি কূপের গভীরতা \\(h\\) নির্ধারণ করতে চাও। ধর T = 2.059 s, তাহলে \\(h\\) কত?",
      "q_en": "Consider a coin dropped into a wishing well. You want to determine the depth \\(h\\) of the well from the time \\(T\\) between releasing the coin and hearing it hit the bottom. Suppose T = 2.059 s. What is h?",
      "verifiedAgainstSolution": true,
      "why": "মুদ্রার পতন ও শব্দের ফিরে আসা পরপর ঘটে: \\(t = t_1 + t_2 = \\sqrt{\\frac{2h}{g}} + \\frac{h}{v_s}\\)। \\(T = 2.059\\ \\text{s}\\), \\(g = 9.8\\ \\text{m/s}^2\\) ও শব্দের বেগ \\(v_s \\approx 330\\ \\text{m/s}\\) ধরে \\(h = 19.60\\ \\text{m}\\) হলে \\(t_1 = 2.000\\ \\text{s}\\) ও \\(t_2 = 0.059\\ \\text{s}\\), মোট \\(2.059\\ \\text{s}\\)। (শব্দের সময় উপেক্ষা করলে \\(h = 20.77\\ \\text{m}\\) হতো, কিন্তু 'শব্দ শোনা' বলায় শব্দের ফেরার সময় ধরতে হয় — সমাধানপত্রের সূত্রটিও তাই বলে।)"
    },
    {
      "answer": 2,
      "n": 12,
      "notes": "অফিসিয়াল সমাধানপত্রে (D) ও (E) বিকল্প দুটি ভিন্ন — সেখানে (D) 'অভিসারী লেন্স বাস্তব ও অবাস্তব উভয় প্রতিবিম্ব গঠন করতে পারে' এবং (E) 'অভিসারী লেন্সের ফোকাস দূরত্ব ধনাত্মক'; তবে (C) উভয়টিতে একই এবং সেটিই চিহ্নিত উত্তর।",
      "options": [
        "A ray parallel to the optic axis passes through the focus. (আলোক অক্ষের সমান্তরাল একটি রশ্মি প্রধান ফোকাস দিয়ে যায়।)",
        "A ray originating at the focus is bent parallel to the optic axis. (প্রধান ফোকাস থেকে আগত একটি আলোক রশ্মি আলোক অক্ষের সমান্তরালে গমন করে।)",
        "A ray through the center of the lens is bent parallel to the optic axis. (লেন্সের আলোক কেন্দ্র দিয়ে গমনকারী একটি আলোক রশ্মি আলোক অক্ষের সমান্তরালে গমন করে।)",
        "An object placed at the focus has its image at infinity. (প্রধান ফোকাসে অবস্থানকারী একটি লক্ষ্যবস্তুর প্রতিবিম্ব অসীমে গঠিত হয়।)",
        "An object at infinity has its image at the focus. (অসীমে অবস্থানকারী একটি লক্ষ্যবস্তুর প্রতিবিম্ব প্রধান ফোকাসে গঠিত হয়।)"
      ],
      "q_bn": "নিচের কোনটি আলোকবিজ্ঞানের উত্তল লেন্সের জন্য সত্য নয়?",
      "q_en": "Which of the following is NOT true for a converging lens in optics?",
      "verifiedAgainstSolution": true,
      "why": "পাতলা লেন্সের নিয়ম: আলোক কেন্দ্র দিয়ে যাওয়া রশ্মি দিক পরিবর্তন না করে সোজা বেরিয়ে যায় — সমান্তরাল হওয়ার নিয়মটি প্রধান অক্ষের সমান্তরাল আপতিত রশ্মির ক্ষেত্রে প্রযোজ্য। তাই (C) বিবৃতিটি ভুল। বাকিগুলো সঠিক: সমান্তরাল রশ্মি ফোকাস দিয়ে যায়, ফোকাস থেকে আসা রশ্মি সমান্তরাল হয়, ফোকাসে বস্তুর প্রতিবিম্ব অসীমে এবং অসীমে বস্তুর প্রতিবিম্ব ফোকাসে হয়।"
    },
    {
      "answer": 4,
      "n": 13,
      "notes": "",
      "options": [
        "\\(15.92\\ \\text{m}\\)",
        "\\(\\infty\\)",
        "\\(7.98\\ \\text{m}\\)",
        "\\(7.07\\ \\text{m}\\)",
        "\\(3.99\\ \\text{m}\\)"
      ],
      "q_bn": "একটি উৎস 200 W সুষম ক্ষমতাবিশিষ্ট শব্দ তরঙ্গ নির্গত করে। উৎস থেকে কত দূরত্বে শব্দের তীব্রতা সহ্যক্ষমতার প্রান্তিক মানের ঠিক নীচে থাকবে? ধর \\(I_{threshold} = 1\\ \\text{W/m}^2\\)।",
      "q_en": "A source emits sound waves with a uniform power of 200 W. At what distance will the intensity be just below the threshold of pain? Assume \\(I_{threshold} = 1\\ \\text{W/m}^2\\).",
      "verifiedAgainstSolution": true,
      "why": "গোলকীয় তরঙ্গে \\(r\\) দূরত্বে তীব্রতা \\(I = \\frac{P}{4\\pi r^2}\\)। \\(I = 1\\ \\text{W/m}^2\\) হলে \\(r = \\sqrt{\\frac{200}{4\\pi}} = \\sqrt{\\frac{50}{\\pi}} \\approx 3.99\\ \\text{m}\\)।"
    },
    {
      "answer": 3,
      "n": 14,
      "notes": "অফিসিয়াল সমাধানপত্রে (E) বিকল্পটি 75°C, প্রশ্নপত্রে 90°C; (D) 80°C উভয়টিতে একই এবং সেটিই চিহ্নিত উত্তর।",
      "options": [
        "\\(50^\\circ\\text{C}\\)",
        "\\(60^\\circ\\text{C}\\)",
        "\\(70^\\circ\\text{C}\\)",
        "\\(80^\\circ\\text{C}\\)",
        "\\(90^\\circ\\text{C}\\)"
      ],
      "q_bn": "100 gm এবং 50 gm ভরের দুটি তরলের তাপমাত্রা যথাক্রমে 100° C এবং 60° C, যাদের একসাথে মিশালে মিশ্রণের চূড়ান্ত তাপমাত্রা হয় 90° C। এখন A এবং B এর তাপমাত্রা যদি যথাক্রমে 90° C এবং 50° C হয় তাহলে এদের মিশ্রণের চূড়ান্ত তাপমাত্রা হবে-",
      "q_en": "If two liquids A and B of masses 100 gm and 50 gm and at temperatures 100° C and 60° C respectively are mixed then the temperature of the mixture is 90° C. Now, if A and B at 90° C and 50° C respectively are mixed then the temperature of the mixture is-",
      "verifiedAgainstSolution": true,
      "why": "ক্যালরিমিতির নীতি: বর্জিত তাপ = গৃহীত তাপ। প্রথম মিশ্রণে \\(100 c_A (100-90) = 50 c_B (90-60)\\), তাই \\(c_B = \\frac{2}{3}c_A\\)। দ্বিতীয় মিশ্রণে চূড়ান্ত তাপমাত্রা \\(T_f\\) হলে \\(100 c_A (90 - T_f) = 50 \\times \\frac{2}{3} c_A (T_f - 50)\\), অর্থাৎ \\(3(90 - T_f) = T_f - 50\\), তাই \\(T_f = 80^\\circ\\text{C}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set1-q15-fig.png",
      "n": 15,
      "notes": "অফিসিয়াল সমাধানে (A) চিহ্নিত — '৪ নম্বর জোড়া আকর্ষণ করে, ৫ নম্বর জোড়া বিকর্ষণ করে' — কিন্তু চিত্রে A–B আকর্ষণ ও D–A বিকর্ষণ দেখানো থাকায় B ও D বিপরীতধর্মী, তাই B–D জোড়ার আকর্ষণ করা উচিত; আর নিরপেক্ষ C আহিত D-এর প্রতি আকৃষ্ট হয়, তাই C–D জোড়াও আকর্ষণ করে — স্বাধীন সমাধানে উত্তর (C) উভয়ই আকর্ষণ করে। সমাধানের নিজের চিত্রের সাথেই এর সিদ্ধান্ত সাংঘর্ষিক বলে verifiedAgainstSolution false রাখা হয়েছে। চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "C, D attract but B, D repel each other (C, D পরস্পরকে আকর্ষণ কিন্তু B, D পরস্পরকে বিকর্ষণ করে)",
        "C, D repel but B, D attract each other (C, D পরস্পরকে বিকর্ষণ কিন্তু B, D পরস্পরকে আকর্ষণ করে)",
        "Both C, D and B, D pair attract each other (C, D এবং B, D উভয়ই পরস্পরকে আকর্ষণ করে)",
        "Both C, D and B, D pair repel each other (C, D এবং B, D উভয়ই পরস্পরকে বিকর্ষণ করে)",
        "B, D attract but C, D do not interact (B, D পরস্পরকে আকর্ষণ করে, কিন্তু C, D এর মধ্যে কোন আকর্ষণ বা বিকর্ষণ নাই)"
      ],
      "q_bn": "নিচের চিত্রে পাঁচ জোড়া পাত রয়েছেঃ যেখানে A, B, আর D হলো আহিত প্লাস্টিক পাত এবং C হলো তড়িৎ নিরপেক্ষ কপার পাত। তিন জোড়া পাতের জন্য তাদের মধ্যে স্থির তড়িৎ বল দেখানো রয়েছে। বাকি জোড়াগুলো নিজেদের পাতদ্বয় পরস্পরকে আকর্ষণ নাকি বিকর্ষণ করবে নাকি কোনটাই না?",
      "q_en": "The figure shows five pairs of plates: A, B, and D are charged plastic plates and C is an electrically neutral copper plate. The electrostatic forces between the pairs of plates are shown for three of the pairs. For the remaining two pairs, do the plates repel or attract each other or none?",
      "verifiedAgainstSolution": false,
      "why": "চিত্রে (তীরের দিক যাচাই করা): A–B পরস্পরকে আকর্ষণ করে (তীর পরস্পরের দিকে) — অর্থাৎ A ও B বিপরীতধর্মী আধান; C–A আকর্ষণ করে (নিরপেক্ষ পরিবাহী C যেকোনো আহিত পাতের প্রতি আবেশে আকৃষ্ট হয়); D–A বিকর্ষণ করে (তীর পরস্পর থেকে দূরে) — অর্থাৎ D ও A সমধর্মী। তাই B ও D বিপরীতধর্মী — B–D জোড়া আকর্ষণ করবে; আর নিরপেক্ষ পরিবাহী C আহিত D-এর প্রতি আবেশে আকৃষ্ট হবে — C–D জোড়াও আকর্ষণ করবে। অর্থাৎ উত্তর (C) উভয় জোড়াই আকর্ষণ করে। সতর্কতা: অফিসিয়াল সমাধানে (A) চিহ্নিত — '৪ নম্বর জোড়া আকর্ষণ করে, ৫ নম্বর জোড়া বিকর্ষণ করে' — যা নিজের চিত্রের সাথেই সাংঘর্ষিক (চিত্রে D–A বিকর্ষণ দেখানো আছে, তাই B–D বিকর্ষণ হতে পারে না)। সমাধানটি ভুল, তাই সমাধানের সাথে মেলানো যায়নি।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15b-regional-set1-q16-fig.png",
      "n": 16,
      "notes": "প্রশ্নপত্রে বিকল্পগুলো 'A.' 'B.' … আকারে ছাপা হয়েছে (বন্ধনী ছাড়া); যেমন ছাপা তেমনই রাখা হয়েছে। চিত্রটি (ঘূর্ণায়মান সিলিন্ডারদ্বয়) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(\\omega_f = \\omega_0\\)",
        "\\(\\omega_f = \\omega_0 I_0/I_1\\)",
        "\\(\\omega_f = \\omega_0 I_1/I_0\\)",
        "\\(\\omega_f = \\omega_0 (I_0 + I_1)/I_0\\)",
        "\\(\\omega_f = \\omega_0 I_0/(I_0 + I_1)\\)"
      ],
      "q_bn": "\\(I_0\\) জড়তার ভ্রামক বিশিষ্ট একটি সিলিন্ডার \\(\\omega_0\\) কৌণিক বেগে ঘোরে। \\(I_1\\) জড়তার ভ্রামক বিশিষ্ট দ্বিতীয় একটি সিলিন্ডার, যা শুরুতে ঘূর্ণনশীল অবস্থায় ছিলোনা, প্রথম সিলিন্ডারের উপর পড়ে এবং উভয়ে একসাথে ঘোরা শুরু করে একটি চূড়ান্ত কৌণিক বেগ \\(\\omega_f\\) এ পৌঁছায়। নিচের কোনটি \\(\\omega_f\\) এর জন্য সঠিক?",
      "q_en": "A cylinder with moment of inertia \\(I_0\\) rotates with angular velocity \\(\\omega_0\\). A second cylinder with moment of inertia \\(I_1\\) initially not rotating drops onto the first cylinder and the two reach the same final angular velocity \\(\\omega_f\\). Which of the following is correct for \\(\\omega_f\\)?",
      "verifiedAgainstSolution": true,
      "why": "বহিঃস্থ কোনো টর্ক প্রযুক্ত না হওয়ায় মোট কৌণিক ভরবেগ সংরক্ষিত থাকে: \\(I_0 \\omega_0 + I_1 \\times 0 = (I_0 + I_1)\\omega_f\\)। তাই \\(\\omega_f = \\omega_0 \\frac{I_0}{I_0 + I_1}\\)।"
    },
    {
      "answer": 3,
      "n": 17,
      "notes": "নির্ভুল হিসাবে দূরত্ব 8.16 m আসে; (D)-তে ছাপা 8.14 m নিকটতম বিকল্প এবং অফিসিয়াল সমাধানে চিহ্নিত।",
      "options": [
        "\\(20.40\\ \\text{m}\\)",
        "\\(28.56\\ \\text{m}\\)",
        "\\(16.28\\ \\text{m}\\)",
        "\\(8.14\\ \\text{m}\\)",
        "\\(14.28\\ \\text{m}\\)"
      ],
      "q_bn": "দুটি বলকে লম্বভাবে উপরের দিকে একই সময়ে নিক্ষেপ করা হয়। ধর বলদ্বয়ের আদিবেগ যথাক্রমে \\(v_1=20\\) m/s এবং \\(v_2=24\\) m/s। প্রথম বলটি যখন সর্বোচ্চ উচ্চতায় থাকে তখন বলদ্বয়ের মধ্যকার উল্লম্ব দূরত্ব কত?",
      "q_en": "Two balls are thrown vertically upward at the same time. Suppose that the balls have initial velocities \\(v_1=20\\) m/s and \\(v_2=24\\) m/s, respectively. Find the vertical distance between the two balls when ball one is at its maximum height.",
      "verifiedAgainstSolution": true,
      "why": "প্রথম বলের সর্বোচ্চ উচ্চতায় পৌঁছানোর সময় \\(t = \\frac{v_1}{g} = \\frac{20}{9.8} \\approx 2.04\\ \\text{s}\\)। তখন \\(y_1 = \\frac{v_1^2}{2g} \\approx 20.41\\ \\text{m}\\) ও \\(y_2 = v_2 t - \\frac{1}{2}gt^2 \\approx 28.57\\ \\text{m}\\)। দূরত্ব \\(\\Delta y = y_2 - y_1 \\approx 8.16\\ \\text{m}\\) — বিকল্পগুলোর মধ্যে (D) 8.14 m-ই নিকটতম এবং অফিসিয়াল সমাধানে চিহ্নিত।"
    },
    {
      "answer": 2,
      "n": 18,
      "notes": "",
      "options": [
        "\\(-100^\\circ\\text{C}\\)",
        "\\(-60^\\circ\\text{C}\\)",
        "\\(30^\\circ\\text{C}\\)",
        "\\(400^\\circ\\text{C}\\)",
        "\\(-50^\\circ\\text{C}\\)"
      ],
      "q_bn": "একটি পদার্থের গলনাঙ্ক −40° এবং 360° স্ফুটনাঙ্ক। কোন তাপমাত্রায় এটি তরল থাকবে?",
      "q_en": "A substance has a melting point of −40° C and a boiling point of 360° C. At what temperature would this substance be in its liquid state?",
      "verifiedAgainstSolution": true,
      "why": "তরল অবস্থার জন্য তাপমাত্রা গলনাঙ্কের বেশি ও স্ফুটনাঙ্কের কম হতে হয়: \\(-40^\\circ\\text{C} < T < 360^\\circ\\text{C}\\)। বিকল্পগুলোর মধ্যে শুধু \\(30^\\circ\\text{C}\\)-ই এই সীমার মধ্যে পড়ে।"
    },
    {
      "answer": 1,
      "n": 19,
      "notes": "প্রশ্নপত্রে দুটি বিকল্পেই (B) ছাপা হয়েছে (প্রতিসরণ ও বাষ্পীভবন) এবং কোনো (E) নেই; যেমন ছাপা তেমনই রাখা হয়েছে। সমাধানপত্রে সেগুলো (B) প্রতিসরণ, (C) বাষ্পীভবন, (D) সমবর্তন, (E) প্রতিফলন — (B) প্রতিসরণই চিহ্নিত উত্তর।",
      "options": [
        "Absorption (শোষণ)",
        "Refraction (প্রতিসরণ)",
        "Evaporation (বাষ্পীভবন)",
        "Polarization (পোলারিকরণ)",
        "Reflection (প্রতিফলন)"
      ],
      "q_bn": "একটি পেন্সিলকে গ্লাস ভর্তি পানিতে ডুবিয়ে পাশ থেকে দেখলে মনে হবে তা ভেঙে গিয়েছে। নিচের কোনটির জন্য এমন মনে হয়?",
      "q_en": "Suppose a pencil has been placed in a glass of water. When viewed from the side, the pencil appears to be broken. What process causes this to happen?",
      "verifiedAgainstSolution": true,
      "why": "পানির নিচের পেন্সিল থেকে আসা আলো পানি থেকে বায়ুতে যাওয়ার সময় অভিলম্ব থেকে দূরে বেঁকে যায়। চোখ রশ্মিকে সরলরেখায় পেছনের দিকে প্রসারিত করে দেখে, ফলে পানির নিচের অংশটি প্রকৃত অবস্থানের চেয়ে উপরে মনে হয় — পানির উপর ও নিচের অংশের আপাত অবস্থানের এই পার্থক্যের কারণ আলোর প্রতিসরণ; তাই পেন্সিলটি বাঁকা বা ভাঙা দেখায়।"
    },
    {
      "answer": 1,
      "n": 20,
      "notes": "",
      "options": [
        "Becomes two times (দ্বিগুণ হবে)",
        "Does not change (কোন পরিবর্তন হবে না)",
        "Becomes four times (চারগুণ হবে)",
        "Becomes half (অর্ধেক হবে)",
        "Becomes one fourth (এক চতুর্থাংশ হবে)"
      ],
      "q_bn": "যদি একটি সরল দোলকের কার্যকরী দৈর্ঘ্য চারগুণ এবং ববের ভর অর্ধেক করা হয় তাহলে ঐ স্থানের অভিকর্ষজ ত্বরণের কি পরিবর্তন হবে?",
      "q_en": "If the effective length of a simple pendulum is increased by a factor of four and the mass of the bob is decreased to half, what will happen to the \\(g\\) (acceleration due to gravity)?",
      "verifiedAgainstSolution": true,
      "why": "কোনো স্থানের অভিকর্ষজ ত্বরণ \\(g = \\frac{GM}{R^2}\\) — এটি গ্রহের ভর ও ব্যাসার্ধের উপর নির্ভর করে, দোলকের ববের ভর বা কার্যকরী দৈর্ঘ্যের উপর নয়। দৈর্ঘ্য বদলালে দোলনকাল \\(T = 2\\pi\\sqrt{\\frac{L}{g}}\\) বদলাতে পারে, কিন্তু একই স্থানে \\(g\\) অপরিবর্তিত থাকে।"
    }
  ],
  "set": "bdpho-15b-regional-set1",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795240853_Set-1%20Details%20Solution%202025-Cat-B.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Bogra regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the solution PDF restates options in a different order, the solution's conclusion was mapped by answer text to the question paper's own option and the difference is flagged in notes. Q1 (football paths), Q2 (p-t graph), Q8 (circuit), Q9 (metal plates), Q11 (well), Q15 (plate pairs) and Q16 (cylinders) have figures cropped from the question PDF. Q9 and Q15 could NOT be verified against the official solution (see their notes) - the official solution's figure reading is demonstrably wrong vs its own figure, so both were solved from first principles against the printed figure: Q9 -> (D), Q15 -> (C), recorded with verifiedAgainstSolution false. All other 18 answers verified against the solution PDF and independently re-solved. All 20 questions have 5 options (Q19's labels are misprinted as A, B, B, C, D - see its note).",
  "title": "15th BdPhO (2025) — Category B, Regional Round, Question Set 1"
},
  "15|B|regional|1": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149246_Cat-B%20Set-2.pdf",
  "questions": [
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q1-fig.png",
      "n": 1,
      "notes": "চিত্রটি (বর্গাকার পুলে ভাসমান জাহাজ) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "decreases by \\(fV_s/A\\) (\\(fV_s/A\\) পরিমাণ হ্রাস পায়)",
        "increases by \\(fV_s/A\\) (\\(fV_s/A\\) পরিমাণ বৃদ্ধি পায়)",
        "stays unchanged (অপরিবর্তিত থাকে)",
        "increases by \\((1 - f)V_s/A\\) (\\((1 - f)V_s/A\\) পরিমাণ বৃদ্ধি পায়)",
        "increases by \\(V_s/A(1 - f)\\) (\\(V_s/A(1 - f)\\) পরিমাণ বৃদ্ধি পায়)"
      ],
      "q_bn": "\\(V_s\\) আয়তনের একটি জাহাজ পানি-পূর্ণ একটি বর্গাকার পুলে এমনভাবে ভাসছে যেন জাহাজের ভগ্নাংশ \\(f\\) পানির নীচে থাকে। ধরা যাক পুলের প্রস্থচ্ছেদের পৃষ্ঠের ক্ষেত্রফল \\(A\\)। জাহাজটি ডুবে গেলে পুলের গভীরতা \\(h\\) কতটা পরিবর্তিত হয়?",
      "q_en": "Consider a ship of volume \\(V_s\\) floating in a square pool of water such that a fraction \\(f\\) of the ship is below water. Let the cross-sectional surface area of the pool be \\(A\\). How much does the depth \\(h\\) of the pool change if the ship sinks?",
      "verifiedAgainstSolution": true,
      "why": "ভাসমান অবস্থায় জাহাজ অপসারণ করে \\(fV_s\\) আয়তনের পানি; ডুবে গেলে অপসারণ করে পুরো \\(V_s\\)। অতিরিক্ত অপসারিত আয়তন \\(\\Delta V = V_s - fV_s = (1-f)V_s\\), তাই পানির উচ্চতা বাড়ে \\(\\Delta h = \\frac{(1-f)V_s}{A}\\)।"
    },
    {
      "answer": 2,
      "n": 2,
      "notes": "",
      "options": [
        "\\((10 \\pm 0.3)\\ \\Omega\\)",
        "\\((10 \\pm 2.3)\\ \\Omega\\)",
        "\\((10 \\pm 0.7)\\ \\Omega\\)",
        "\\((10 \\pm 0.03)\\ \\Omega\\)",
        "\\((10 \\pm 0.07)\\ \\Omega\\)"
      ],
      "q_bn": "একটি তারের দুই প্রান্তের বিভব পার্থক্য \\((100 \\pm 5)\\ \\text{V}\\) এবং এর মধ্য দিয়ে চলমান তড়িৎ প্রবাহ \\((10 \\pm 0.2)\\ \\text{A}\\) হলে উক্ত তারের রোধ কত?",
      "q_en": "The voltage across a wire is \\((100 \\pm 5)\\ \\text{V}\\) and the current passing through it is \\((10 \\pm 0.2)\\ \\text{A}\\). What is the resistance of the wire?",
      "verifiedAgainstSolution": true,
      "why": "ওহমের সূত্রে \\(R = \\frac{V}{I} = \\frac{100}{10} = 10\\ \\Omega\\)। ভাগের আপেক্ষিক অনিশ্চয়তা যোগ হয়: \\(\\frac{\\Delta R}{R} = \\frac{5}{100} + \\frac{0.2}{10} = 0.05 + 0.02 = 0.07\\), তাই \\(\\Delta R = 10 \\times 0.07 = 0.7\\ \\Omega\\)। অর্থাৎ \\((10 \\pm 0.7)\\ \\Omega\\)।"
    },
    {
      "answer": 4,
      "n": 3,
      "notes": "",
      "options": [
        "\\([ML^5T^{-2}]\\), \\([L^2]\\)",
        "\\([ML^3T^{-2}]\\), \\([L^2]\\)",
        "\\([ML^3T^{-2}]\\), \\([L^3]\\)",
        "\\([ML^0T^{-2}]\\), \\([L^0]\\)",
        "\\([ML^5T^{-2}]\\), \\([L^3]\\)"
      ],
      "q_bn": "\\(\\left[P + \\frac{a}{V^2}\\right][V - b] = RT\\) সূত্রে ধ্রুবক \\(a\\) এবং \\(b\\) এর মাত্রা কত যেখানে \\(P\\) হল গ্যাসের চাপ এবং \\(V\\) হল গ্যাসের আয়তন।",
      "q_en": "What are the dimensions of the constants a and b in the formula \\(\\left[P + \\frac{a}{V^2}\\right][V - b] = RT\\) where P is the pressure and V is the volume of a gas?",
      "verifiedAgainstSolution": true,
      "why": "\\([V - b]\\) পদে \\(b\\)-এর মাত্রা আয়তনের মাত্রা: \\([b] = [V] = L^3\\)। \\(\\frac{a}{V^2}\\)-এর মাত্রা চাপের মাত্রা: \\([P] = ML^{-1}T^{-2}\\), তাই \\([a] = [P][V]^2 = ML^{-1}T^{-2} \\times L^6 = ML^5T^{-2}\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q4-fig.png",
      "n": 4,
      "notes": "চিত্রটি (ব্যালিস্টিক দোলক) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(28.0\\ \\text{m/s}\\)",
        "\\(23.8\\ \\text{m/s}\\)",
        "\\(3.98\\ \\text{m/s}\\)",
        "\\(719\\ \\text{m/s}\\)",
        "\\(398\\ \\text{m/s}\\)"
      ],
      "q_bn": "চিত্রানুযায়ী একটি \\(10\\ \\text{g}\\) বুলেটকে একটি \\(2\\ \\text{kg}\\) ভরের ব্যালিস্টিক দোলকের দিকে ছোঁড়া হয়েছে। সংঘর্ষের পর বুলেটটি ব্লকটির ভিতরে রয়ে গেল এবং সিস্টেমটি সর্বোচ্চ \\(20\\ \\text{cm}\\) উচ্চতায় ওঠে। বুলেটের আদিবেগ কত?",
      "q_en": "A 10 g bullet is fired into a 2 kg ballistic pendulum as shown in the figure. The bullet remains in the block after the collision and the system rises to a maximum height of 20 cm. What is the initial speed of the bullet?",
      "verifiedAgainstSolution": true,
      "why": "সংঘর্ষের পর দোলন: \\(\\frac{1}{2}(M+m)V^2 = (M+m)gh\\) থেকে \\(V = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 0.20} \\approx 1.98\\ \\text{m/s}\\)। ভরবেগ সংরক্ষণে \\(mv = (M+m)V\\), তাই \\(v = \\frac{2.01}{0.01} \\times 1.98 \\approx 398\\ \\text{m/s}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q5-fig.png",
      "n": 5,
      "notes": "চিত্রটি (১২ V বর্তনী) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(0.300\\ \\text{A}\\)",
        "\\(0.291\\ \\text{A}\\)",
        "\\(0.218\\ \\text{A}\\)",
        "\\(0.654\\ \\text{A}\\)",
        "\\(0.145\\ \\text{A}\\)"
      ],
      "q_bn": "নিম্নে দেখানো বর্তনীতে \\(5\\ \\Omega\\) রোধের মধ্য দিয়ে কি পরিমাণ তড়িৎ প্রবাহ হয় তা বের কর।",
      "q_en": "For the circuit shown, find the amount of current that passes through the 5 Ω resistor.",
      "verifiedAgainstSolution": true,
      "why": "সমান্তরাল সমবায়: \\(R_p = \\frac{5 \\times 15}{5+15} = 3.75\\ \\Omega\\)। মোট রোধ \\(13.75\\ \\Omega\\), মোট প্রবাহ \\(I = \\frac{12}{13.75} \\approx 0.873\\ \\text{A}\\)। কারেন্ট ডিভাইডারে \\(I_5 = 0.873 \\times \\frac{15}{20} \\approx 0.654\\ \\text{A}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q6-fig.png",
      "n": 6,
      "notes": "চিত্রটি (আনত তলে গড়ানো সিলিন্ডার) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "1",
        "\\(\\sqrt{2}\\)",
        "\\(\\sqrt{3}\\)",
        "\\(\\sqrt{\\frac{2}{3}}\\)",
        "2"
      ],
      "q_bn": "\\(h\\) উচ্চতা থেকে \\(r\\) ব্যাসার্ধের একটি সমকোণ বৃত্তাকার সিলিন্ডার একটি আনত তল বরাবর নিচের দিকে গড়িয়ে পড়ে। ভূমিতে পড়ার মুহূর্তে সিলিন্ডারটির দ্রুতি এবং এই একই পথ অনুসরণ করা একটি বিন্দু-বস্তুর দ্রুতির অনুপাত নির্ণয় কর।",
      "q_en": "A right circular cylinder of radius r rolls down an incline from height h. Determine the ratio of its speed at the bottom to the speed of a point object following the same path.",
      "verifiedAgainstSolution": true,
      "why": "বিন্দু-বস্তুর ক্ষেত্রে \\(Mgh = \\frac{1}{2}Mv^2\\), তাই \\(v_{point} = \\sqrt{2gh}\\)। নিরেট সিলিন্ডারের ক্ষেত্রে \\(Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2\\), \\(I = \\frac{1}{2}Mr^2\\) ও \\(v = \\omega r\\) থেকে \\(v_{cyl} = \\sqrt{\\frac{4gh}{3}}\\)। অনুপাত \\(\\frac{v_{cyl}}{v_{point}} = \\sqrt{\\frac{2}{3}}\\)।"
    },
    {
      "answer": 1,
      "n": 7,
      "notes": "প্রশ্নপত্রে (A) বিকল্পটি কমলা রঙে হাইলাইট করা আছে — এটি উত্তর-সংকেত নয়; সমাধানপত্রে (B) 30% চিহ্নিত।",
      "options": [
        "\\(20\\%\\)",
        "\\(30\\%\\)",
        "\\(0.6\\%\\)",
        "\\(16\\%\\)",
        "\\(10\\%\\)"
      ],
      "q_bn": "ধর, একটি তরলের মধ্যে একটি বরফের টুকরোকে রাখা হয়েছে। বরফের আয়তনের কত অংশ তরলের ওপর দেখা যাবে? দেয়া আছে, বরফের এবং তরলের ঘনত্ব যথাক্রমে \\(917\\) এবং \\(1317\\ \\text{kg} \\cdot \\text{m}^{-3}\\)।",
      "q_en": "Suppose an ice-cube is placed in a liquid. What fraction of the volume of the ice-cube is visible? Given that the densities of ice and liquid are, respectively, 917 and 1317 kg·m⁻³.",
      "verifiedAgainstSolution": true,
      "why": "আর্কিমিডিসের নীতি: \\(\\rho_{ice}V = \\rho_{liq}V_{sub}\\), তাই নিমজ্জিত ভগ্নাংশ \\(\\frac{V_{sub}}{V} = \\frac{917}{1317} \\approx 0.696\\)। দৃশ্যমান ভগ্নাংশ \\(1 - 0.696 = 0.304 \\approx 30\\%\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q8-fig.png",
      "n": 8,
      "notes": "চিত্রটি (স্প্রিংয়ে যুক্ত দুটি ভর) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(\\sqrt{2k/m}\\)",
        "\\(\\sqrt{3k/m}\\)",
        "\\(\\sqrt{k/2m}\\)",
        "\\(2\\sqrt{g/l_0}\\)",
        "\\(\\sqrt{g/l_0}\\)"
      ],
      "q_bn": "\\(m_1 = m_2 = m\\) সমান ভরের দু'টি বস্তু হুকের \\(k\\) ধ্রুবকবিশিষ্ট একটি স্প্রিং-এর মাধ্যমে যুক্ত। যদি সাম্যাবস্থায় তাদের দূরত্ব হয় \\(l_0\\) এবং স্প্রিংটি একটি আনুভূমিক ঘর্ষণমুক্ত তলে স্থির থাকে, তবে সিস্টেমটির কম্পন গতির কৌণিক কম্পাঙ্ক নির্ণয় কর।",
      "q_en": "Two equal masses \\(m_1 = m_2 = m\\) are connected by a spring having Hooke's constant \\(k\\). If the equilibrium separation between the masses is \\(l_0\\) and the spring rests on a frictionless horizontal surface, then what is the angular frequency of oscillation?",
      "verifiedAgainstSolution": true,
      "why": "ভরকেন্দ্র স্থির থাকে; স্প্রিংয়ের মধ্যবিন্দু স্থির ধরে প্রতিটি ভর \\(2k\\) ধ্রুবকের অর্ধ-স্প্রিংয়ের সাথে দোলে। তাই \\(\\omega = \\sqrt{\\frac{2k}{m}}\\)। (হ্রাসকৃত ভর \\(\\mu = \\frac{m}{2}\\) দিয়েও একই: \\(\\omega = \\sqrt{\\frac{k}{\\mu}} = \\sqrt{\\frac{2k}{m}}\\)।)"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q9-fig.png",
      "n": 9,
      "notes": "চিত্রটি (কুকুরের ত্বরণ বনাম সময়ের লেখচিত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "E",
        "C, G",
        "A, H",
        "D, H",
        "C, E, G"
      ],
      "q_bn": "একটি কুকুর একটি অক্ষ বরাবর একটি জার্মান শেপার্ড কুকুরকে তাড়া করে এবং নিম্নের ছবিটি কুকুরটির ত্বরণ \\(a(t)\\) বনাম সময়ের লেখচিত্র প্রকাশ করে। চিহ্নিত কোন সময়-কালে কুকুরটি সমবেগে গতিশীল থাকে?",
      "q_en": "The following figure gives the acceleration \\(a(t)\\) of a dog as it chases a German shepherd along an axis. In which of the time periods indicated does the dog move at constant speed?",
      "verifiedAgainstSolution": true,
      "why": "সমবেগে চলতে হলে ত্বরণ শূন্য হতে হয়: \\(a = \\frac{\\Delta v}{\\Delta t} = 0\\)। লেখচিত্রে কেবল E ব্যবধানে \\(a(t) = 0\\) (লেখ সময়-অক্ষের উপর পড়ে আছে)। C ও G-তে ত্বরণ ধ্রুব কিন্তু অশূন্য, তাই দ্রুতি বাড়ছে বা কমছে।"
    },
    {
      "answer": 2,
      "n": 10,
      "notes": "",
      "options": [
        "\\(82.5^\\circ\\text{C}\\)",
        "\\(135^\\circ\\text{C}\\)",
        "\\(230^\\circ\\text{C}\\)",
        "\\(250^\\circ\\text{C}\\)",
        "\\(270^\\circ\\text{C}\\)"
      ],
      "q_bn": "A এবং B রডদু'টোর উপাদানের তাপীয় দৈর্ঘ্য প্রসারণ সহগের অনুপাত \\(\\frac{\\alpha_A}{\\alpha_B} = \\frac{4}{3}\\)। শুরুতে A এবং B উভয় দণ্ডের দৈর্ঘ্য সমান ছিল। A এবং B এর আদি তাপমাত্রা ছিল \\(30^\\circ\\text{C}\\)। এখন A এর তাপমাত্রা বৃদ্ধি করে \\(180^\\circ\\text{C}\\) করা হলো। B এর তাপমাত্রা কত বাড়ালে B এর দৈর্ঘ্য প্রসারণ A এর দৈর্ঘ্য প্রসারণের সমান হবে?",
      "q_en": "The ratio of the temperature-coefficients of linear expansion of materials of two rods A to B is \\(\\frac{\\alpha_A}{\\alpha_B} = \\frac{4}{3}\\). The initial length of both rods is same. The initial temperature of both A and B is 30°C. Now temperature of A is increased to 180° C. To what temperature should B be heated so that the linear expansion of B is the same as that of A?",
      "verifiedAgainstSolution": true,
      "why": "প্রসারণ \\(\\Delta L = L_0 \\alpha \\Delta T\\)। A-এর ক্ষেত্রে \\(\\Delta T_A = 180 - 30 = 150^\\circ\\text{C}\\)। সমান প্রসারণের জন্য \\(\\alpha_B \\Delta T_B = \\alpha_A \\Delta T_A\\), তাই \\(\\Delta T_B = \\frac{4}{3} \\times 150 = 200^\\circ\\text{C}\\)। চূড়ান্ত তাপমাত্রা \\(T_B = 30 + 200 = 230^\\circ\\text{C}\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q11-fig.png",
      "n": 11,
      "notes": "চিত্রটি (অবস্থান বনাম সময়ের লেখচিত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "Never (একবারও না)"
      ],
      "q_bn": "নিম্নের চিত্রটি কোনো একটি কণার \\(x\\) অক্ষ বরাবর অবস্থান বনাম সময়ের লেখ প্রকাশ করে। কণাটি কতবার \\(x = 0\\) বিন্দুকে অতিক্রম করে?",
      "q_en": "The following figure shows a graph of a particle's position along an \\(x\\) axis versus time. How many times does the particle go through the point \\(x = 0\\)?",
      "verifiedAgainstSolution": true,
      "why": "কণা মূলবিন্দু অতিক্রম করে যখনই \\(x\\)-\\(t\\) লেখ \\(t\\)-অক্ষকে ছেদ করে। লেখটি \\(t = 1\\ \\text{s}\\)-এ একবার এবং \\(t = 3\\ \\text{s}\\)-এ আবার অক্ষ ছেদ করে — মোট ২ বার।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q12-fig.png",
      "n": 12,
      "notes": "চিত্রটি (জলতরঙ্গের স্ন্যাপশট) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (A) বিকল্পটি কমলা রঙে হাইলাইট করা আছে — এটি উত্তর-সংকেত নয়; সমাধানপত্রে (C) 1.25 Hz চিহ্নিত।",
      "options": [
        "\\(0.8\\ \\text{Hz}\\)",
        "\\(1\\ \\text{Hz}\\)",
        "\\(1.25\\ \\text{Hz}\\)",
        "\\(1.5\\ \\text{Hz}\\)",
        "\\(2.5\\ \\text{Hz}\\)"
      ],
      "q_bn": "ধর আমরা পানির পৃষ্ঠে একটি অগ্রগামী তরঙ্গকে পর্যবেক্ষণ করছি। \\(t = 0\\) এ পানি পৃষ্ঠের সরণ চিত্রে সলিড রেখা দ্বারা দেখানো হয়েছে। \\(0.2\\ \\text{s}\\) পরে (অর্থাৎ, \\(t = 0.2\\ \\text{s}\\) এ), চিত্রে ড্যাশড লাইন দ্বারা দেখানো একটি তরঙ্গ প্রথমবারের মতো পর্যবেক্ষণ করা হয়। এই তরঙ্গের কম্পাঙ্ক কত?",
      "q_en": "Suppose we observe the wave propagation on a water surface. The displacement of the water surface at t = 0 is shown by the solid line in the figure. After 0.2s (i.e., at t = 0.2s), a wave as shown by the dashed line in the figure is observed for the first time. What is the frequency of this wave?",
      "verifiedAgainstSolution": true,
      "why": "পরপর দুটি শীর্ষের দূরত্বই তরঙ্গদৈর্ঘ্য: \\(\\lambda = 2.0\\ \\text{m}\\)। \\(t = 0\\)-তে শীর্ষ \\(x = 0.5\\ \\text{m}\\)-এ, \\(t = 0.2\\ \\text{s}\\)-এ \\(x = 1.0\\ \\text{m}\\)-এ — সরে গেছে \\(0.5\\ \\text{m} = \\frac{\\lambda}{4}\\)। তাই \\(\\frac{T}{4} = 0.2\\ \\text{s}\\), \\(T = 0.8\\ \\text{s}\\), কম্পাঙ্ক \\(f = \\frac{1}{T} = 1.25\\ \\text{Hz}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q13-fig.png",
      "n": 13,
      "notes": "চিত্রটি (লক্ষ্য ১ ও ২-এর দিকে দুটি গতিপথ) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "The ball thrown toward target 1 gets to its target earlier than the other ball does. (লক্ষ্যমাত্রা 1 এর দিকে নিক্ষেপ করা বলটি অন্য বলের চেয়ে আগে তার লক্ষ্যে পৌঁছে যায়।)",
        "The ball thrown toward target 2 gets to its target earlier than the other ball does. (লক্ষ্যমাত্রা 2 এর দিকে নিক্ষেপ করা বলটি অন্য বলের চেয়ে আগে তার লক্ষ্যে পৌঁছে যায়।)",
        "Both the balls get to their targets simultaneously. (উভয় বল একই সাথে তাদের লক্ষ্যে পৌঁছে যায়।)",
        "Which ball gets to its target earlier depends on the initial speed of the two balls. (কোন বলটি আগে তার লক্ষ্যে পৌঁছাবে তা দুটি বলের আদিবেগের উপর নির্ভর করে।)",
        "Which ball gets to its target earlier depends on the initial directions of the initial velocities of the two balls. (কোন বলটি আগে তার লক্ষ্যে পৌঁছাবে তা দুটি বলের আদিবেগের দিকের উপর নির্ভর করে।)"
      ],
      "q_bn": "ধর বায়ুর প্রতিরোধ নগণ্য, দুটি অভিন্ন বলের গতি বিবেচনা কর যাদের একই সাথে লক্ষ্যমাত্রা 1 এবং 2 এর দিকে একই আদিবেগে নিক্ষেপ করা হয়, যেমন চিত্রে দেখানো হয়েছে। (A) থেকে (E) এর মধ্যে তাদের গতি সম্পর্কে সর্বোত্তম বিবৃতিটি চয়ন কর।",
      "q_en": "Suppose air resistance is negligible, and consider the motion of two identical balls that are simultaneously thrown with the same initial speed toward targets 1 and 2, respectively, as shown in the figure. Choose from (A) through (E) the best statement about their motion.",
      "verifiedAgainstSolution": true,
      "why": "প্রাসের উড্ডয়নকাল \\(T = \\frac{2v_{0y}}{g}\\), আর সর্বোচ্চ উচ্চতা \\(H_{max} = \\frac{v_{0y}^2}{2g}\\) — অর্থাৎ \\(T \\propto \\sqrt{H_{max}}\\)। চিত্রে লক্ষ্য 2-এর গতিপথ অনেক উঁচুতে ওঠে (\\(H_2 > H_1\\)), তাই \\(T_2 > T_1\\) — লক্ষ্য 1-এর বলটি আগে পৌঁছায়।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q14-fig.png",
      "n": 14,
      "notes": "প্রশ্নপত্রে বিকল্পগুলো A–D চারটি চিত্র হিসেবেই ছাপা হয়েছে — কোনো (E) 'None of these' নেই; সমাধানপত্রে (E) যোগ করা হয়েছে। চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "A — \\(\\odot\\) \\(\\odot\\) (উপরে), \\(\\odot\\) \\(\\odot\\) (নিচে): চারটি তারেই পৃষ্ঠার বাইরের দিকে তড়িৎ",
        "B — \\(\\odot\\) \\(\\odot\\) (উপরে), \\(\\otimes\\) \\(\\otimes\\) (নিচে): উপরে বাইরের দিকে, নিচে ভিতরের দিকে তড়িৎ",
        "C — \\(\\otimes\\) \\(\\odot\\) (উপরে), \\(\\odot\\) \\(\\otimes\\) (নিচে)",
        "D — \\(\\odot\\) \\(\\otimes\\) (উপরে), \\(\\otimes\\) \\(\\odot\\) (নিচে)"
      ],
      "q_bn": "একটি তারের মধ্য দিয়ে প্রবাহিত তড়িৎ তারের চারপাশে একটি চৌম্বক ক্ষেত্র তৈরি করে। চিত্রানুযায়ী একই তড়িৎ বহনকারী চারটি তারকে একটি বর্গক্ষেত্রের চার কোণায় রাখা হয়েছে। \\(\\oplus\\) প্রতীকটি পৃষ্ঠার ভিতরের দিকে তার বরাবর তড়িৎ প্রবাহ নির্দেশ করে এবং \\(\\odot\\) প্রতীকটি পৃষ্ঠার বাইরের দিকে তার বরাবর তড়িৎ প্রবাহ নির্দেশ করে। নিচের কোন চিত্রে বর্গক্ষেত্রের কেন্দ্রে চৌম্বক ক্ষেত্রের মান সবচেয়ে বেশি?",
      "q_en": "An electric current flowing through a wire produces a magnetic field around the wire. Four wires carrying identical currents are shown placed at the corners of a square. The symbol ⊕ indicates a current flowing along the wire into the page, and the symbol ⊙ indicates a current flowing along the wire pointing out the page. In which of the diagrams is the magnetic field at the centre of the square greatest?",
      "verifiedAgainstSolution": true,
      "why": "প্রতিটি তার কেন্দ্র থেকে সমান দূরে, প্রতিটি সমান মানের ক্ষেত্র \\(B_0\\) তৈরি করে যার দিক তার-কেন্দ্র সংযোগ রেখার লম্ব। বিন্যাস B-তে চারটি ক্ষেত্রের অনুভূমিক উপাংশ একই দিকে যোগ হয়: \\(B_{net} = 4B_0 \\cos 45^\\circ = 2\\sqrt{2}B_0\\) — সর্বোচ্চ। অন্য বিন্যাসগুলোতে ক্ষেত্রগুলো আংশিক বা সম্পূর্ণ বাতিল হয় (A, C, D-তে লব্ধি শূন্য)।"
    },
    {
      "answer": 4,
      "n": 15,
      "notes": "প্রশ্নপত্রে (A) বিকল্পটি কমলা রঙে হাইলাইট করা আছে — এটি উত্তর-সংকেত নয়; সমাধানপত্রে (E) চিহ্নিত।",
      "options": [
        "\\(\\frac{\\rho_1 x_1 - \\rho_2 x_2}{x_1 - x_2}\\)",
        "\\(\\frac{\\rho_1 x_2 - \\rho_2 x_1}{x_1 - x_2}\\)",
        "\\(\\frac{\\rho_1 x_1 + \\rho_2 x_2}{x_1 - x_2}\\)",
        "\\(\\frac{\\rho_1 x_2 + \\rho_2 x_1}{x_1 + x_2}\\)",
        "\\(\\frac{\\rho_2 x_1 - \\rho_1 x_2}{x_1 - x_2}\\)"
      ],
      "q_bn": "\\(\\rho\\) ঘনত্বের একটি বস্তু এমন একটি স্প্রিং এর সাথে আটকানো আছে, যার প্রসারণ প্রযুক্ত বলের সাথে সমানুপাতিক। স্প্রিংটিকে উল্লম্বভাবে এমন অবস্থায় ধরে রাখা হয় যেন বস্তুটি \\(\\rho_1 (< \\rho)\\) ঘনত্বের তরলে সম্পূর্ণ নিমজ্জিত থাকে, এবং স্প্রিংটির দৈর্ঘ্য \\(x_1\\) পরিমাণ প্রসারিত হয়। যখন এই একই বস্তুকে \\(\\rho_2 (< \\rho_1)\\) ঘনত্বের আরেকটি তরলে সম্পূর্ণরূপে নিমজ্জিত করা হয়, তখন স্প্রিংটির দৈর্ঘ্য \\(x_2\\) পরিমাণ প্রসারিত হয়। নীচের কোনটি দ্বারা \\(\\rho\\) কে দ্বারা প্রকাশ করা যায়?",
      "q_en": "A body with density \\(\\rho\\) is attached to a spring that is known to stretch linearly with the applied force. The spring is held vertically such that the body is fully immersed in a liquid of density \\(\\rho_1 (< \\rho)\\), and the spring stretches by a length \\(x_1\\). When the same body is fully immersed in a liquid of density \\(\\rho_2 (< \\rho_1)\\), the spring stretches by \\(x_2\\). By which of the following can \\(\\rho\\) be expressed?",
      "verifiedAgainstSolution": true,
      "why": "ভারসাম্যে \\(kx = (\\rho - \\rho_{liq})Vg\\)। দুই তরলের জন্য \\(\\frac{x_1}{x_2} = \\frac{\\rho - \\rho_1}{\\rho - \\rho_2}\\)। গুণ করে সাজালে \\(\\rho(x_1 - x_2) = \\rho_2 x_1 - \\rho_1 x_2\\), অর্থাৎ \\(\\rho = \\frac{\\rho_2 x_1 - \\rho_1 x_2}{x_1 - x_2}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q16-fig.png",
      "n": 16,
      "notes": "চিত্রটি (মিটার ব্রিজ) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (A) বিকল্পটি কমলা রঙে হাইলাইট করা আছে — এটি উত্তর-সংকেত নয়; সমাধানপত্রে (C) 60 Ω চিহ্নিত।",
      "options": [
        "\\(10\\ \\Omega\\)",
        "\\(30\\ \\Omega\\)",
        "\\(60\\ \\Omega\\)",
        "\\(80\\ \\Omega\\)",
        "\\(120\\ \\Omega\\)"
      ],
      "q_bn": "নিচের মিটার ব্রিজটি \\(R_1\\) এবং \\(R_2\\) রোধের উপস্থিতিতে J বিন্দুতে সাম্যাবস্থায় থাকে যা A থেকে \\(40\\ \\text{cm}\\) দূরে অবস্থান করে। যখন \\(10\\ \\Omega\\) মানের রোধ \\(R_1\\) রোধের সাথে শ্রেণীতে সংযুক্ত করা হয় তখন সাম্যবিন্দুটি ডানে \\(10\\ \\text{cm}\\) সরে যায়। কত মানের রোধ \\((R_1 + 10\\ \\Omega)\\) এর সাথে সমান্তরালে সংযুক্ত করলে সাম্যবিন্দু আগের জায়গায় চলে আসবে?",
      "q_en": "The following meter bridge with resistances \\(R_1\\) and \\(R_2\\) is balanced at point J, which is 40 cm from A. When a 10 Ω resistor is connected in series with \\(R_1\\) the balance point shifts by 10 cm towards the right. How much resistance is to be connected in parallel with \\((R_1 + 10\\ \\Omega)\\) so that the balance point regains its previous position?",
      "verifiedAgainstSolution": true,
      "why": "সাম্যাবস্থায় \\(\\frac{R_1}{R_2} = \\frac{40}{60} = \\frac{2}{3}\\), তাই \\(R_2 = 1.5R_1\\)। \\(10\\ \\Omega\\) শ্রেণীতে যোগ করলে সাম্যবিন্দু \\(50\\ \\text{cm}\\)-এ যায়: \\(\\frac{R_1+10}{R_2} = 1\\), তাই \\(R_1 = 20\\ \\Omega\\), \\(R_2 = 30\\ \\Omega\\)। বাম ফাঁকে এখন \\(30\\ \\Omega\\); একে \\(20\\ \\Omega\\)-এ ফেরাতে \\(R\\) সমান্তরালে যোগ করলে \\(\\frac{30R}{30+R} = 20\\) থেকে \\(R = 60\\ \\Omega\\)।"
    },
    {
      "answer": 1,
      "n": 17,
      "notes": "প্রশ্নপত্রে (A) বিকল্পটি কমলা রঙে হাইলাইট করা আছে — এটি উত্তর-সংকেত নয়; সমাধানপত্রে (B) 45° চিহ্নিত।",
      "options": [
        "\\(30^\\circ\\)",
        "\\(45^\\circ\\)",
        "\\(297^\\circ\\)",
        "\\(315^\\circ\\)",
        "\\(330^\\circ\\)"
      ],
      "q_bn": "\\(40\\ \\text{m}\\) উঁচু একটি টাওয়ারের শীর্ষ থেকে একটি বলকে অনুভূমি বরাবর নিক্ষেপ করা হয়। বলটি টাওয়ারের পাদদেশ থেকে \\(80\\ \\text{m}\\) দূরে ভূমিকে আঘাত করে। ভূমিকে আঘাত করার ঠিক আগে বলটির বেগ অনুভূমির সাথে কত কোণ তৈরি করে?",
      "q_en": "A ball is thrown horizontally from the top of a tower 40 m high. The ball strikes the ground at a point 80 m from the bottom of the tower. Find the angle that the velocity vector makes with the horizontal just before the ball hits the ground.",
      "verifiedAgainstSolution": true,
      "why": "পতনকাল \\(t\\)-তে \\(h = \\frac{1}{2}gt^2\\) ও পাল্লা \\(x = v_0 t\\)। আঘাতের আগে \\(\\tan \\theta = \\frac{v_y}{v_0} = \\frac{gt^2}{x} = \\frac{2h}{x} = \\frac{80}{80} = 1\\), তাই \\(\\theta = 45^\\circ\\)। (অনুভূমির নিচের দিকে মাপলে এটি \\(315^\\circ\\)-এর সমতুল্য, তবে সূক্ষ্মকোণ হিসেবে \\(45^\\circ\\)-ই বিকল্প।)"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q18-fig.png",
      "n": 18,
      "notes": "চিত্রটি (ফুটবলের তিনটি গতিপথ) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "(1, 2, 3)",
        "(3, 2, 1)",
        "All tie (সবগুলো একই)",
        "None (কোনটিই নয়)",
        "Cannot be determined (জানা সম্ভব নয়)"
      ],
      "q_bn": "নিচের চিত্রে ভূমি থেকে নিক্ষিপ্ত একটি ফুটবলের তিনটি গতিপথ দেখানো হলো। বায়ুর বাধা বিবেচনায় না এনে, আদিবেগের আনুভূমিক উপাংশের মান অনুসারে গতিপথগুলোকে সর্বোচ্চ থেকে সর্বনিম্ন ক্রমে সাজাও।",
      "q_en": "The following figure shows three paths for a football kicked from the ground level. Ignoring the effects of air, rank the paths according to horizontal component of initial velocity, greatest first.",
      "verifiedAgainstSolution": true,
      "why": "তিনটি গতিপথই একই সর্বোচ্চ উচ্চতা \\(H\\)-এ পৌঁছায়, তাই উল্লম্ব উপাংশ \\(v_{0y}\\) ও উড্ডয়নকাল \\(T = \\frac{2v_{0y}}{g}\\) তিনটিরই সমান। অনুভূমিক পাল্লা \\(R = v_{0x}T\\), তাই \\(v_{0x} \\propto R\\)। চিত্রে \\(R_3 > R_2 > R_1\\), অর্থাৎ ক্রম (3, 2, 1)।"
    },
    {
      "answer": 0,
      "n": 19,
      "notes": "প্রশ্নপত্রে বিকল্পগুলো কেবল ইংরেজিতে ছাপা হয়েছে (বাংলা অনুবাদ নেই); সমাধানপত্রে বাংলা যোগ করা হয়েছে।",
      "options": [
        "Only I is true.",
        "Only II is true.",
        "Only III is true.",
        "Only I and II are true.",
        "Only I and III are true."
      ],
      "q_bn": "\\(R\\) ব্যাসার্ধের সিলিন্ডার আকৃতির একটি পরিবাহী কল্পনা কর। অপরিবাহী পদার্থ দিয়ে তৈরি, \\(+q\\) এবং \\(-q\\) চার্জবিশিষ্ট এবং \\(R\\) ব্যাসার্ধের দুটি পাতলা বৃত্তাকার চাকতিকে উল্লেখিত সিলিন্ডারটির দুই প্রান্তে সংযুক্ত করা হলো। নিম্নলিখিত বিবৃতিগুলো বিবেচনা কর। I) পরিবাহক সিলিন্ডারটির মুক্ত ইলেকট্রনগুলো অথবা পরিবাহক ইলেকট্রনগুলো \\(+q\\) এর দিকে তাড়িত হবে। II) সিলিন্ডারটির মধ্য দিয়ে একটি ধ্রুব তড়িৎ প্রবাহিত হবে। III) খুব অল্প সময়ের জন্য সিলিন্ডারটির মধ্য দিয়ে একটি ধ্রুব তড়িৎ প্রবাহিত হবে।",
      "q_en": "Imagine a conductor in a cylindrical shape of radius \\(R\\). Two thin circular discs of radius \\(R\\) made up of non-conducting material, carrying charges \\(+q\\) and \\(-q\\) respectively, are attached to the two ends of this cylinder. Consider the following statements. I) Free or conduction electrons in the conducting cylinder will drift towards \\(+q\\). II) A constant current will be set up through the cylinder. III) A constant current will flow for very short duration of time.",
      "verifiedAgainstSolution": true,
      "why": "ধনাত্মক চাকতির (+q) ক্ষেত্র সিলিন্ডারের ভেতরে +q থেকে −q-এর দিকে নির্দেশ করে; ঋণাত্মক ইলেকট্রন ক্ষেত্রের বিপরীত দিকে, অর্থাৎ +q-এর দিকে টানা হয় — বিবৃতি I সত্য। ইলেকট্রন সরে গিয়ে আধান পুনর্বণ্টন করে এবং ভেতরে বিপরীত ক্ষেত্র তৈরি করে, যা পিকোসেকেন্ডের ভগ্নাংশে বাইরের ক্ষেত্রকে বাতিল করে দেয় — কোনো ধ্রুব প্রবাহ তৈরি হয় না, ক্ষণস্থায়ী প্রবাহও ধ্রুব নয় — II ও III মিথ্যা। তাই কেবল I সত্য।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set2-q20-fig.png",
      "n": 20,
      "notes": "বিকল্পগুলো A–E পাঁচটি x-t লেখচিত্র হিসেবেই ছাপা হয়েছে; চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে। সমাধানপত্রের বিবরণে A ও C লেখচিত্রের বর্ণনা অদলবদল করা হয়েছে (সমাধানে A-কে অনুভূমিক বলা হয়েছে, অথচ প্রশ্নপত্রে C অনুভূমিক) — তবে চিহ্নিত উত্তর B (ঢালবিশিষ্ট সরলরেখা) উভয়টিতে একই।",
      "options": [
        "A — ঊর্ধ্বগামী বক্ররেখা, ঢাল ক্রমশ বাড়ছে (rising curve, slope increasing)",
        "B — নিম্নগামী সরলরেখা, ঢাল ধ্রুব (straight line, constant slope)",
        "C — অনুভূমিক সরলরেখা, ঢাল শূন্য (horizontal line, zero slope)",
        "D — ঊর্ধ্বগামী বক্ররেখা, ঢাল ক্রমশ কমছে (rising curve, slope decreasing)",
        "E — নিম্নগামী বক্ররেখা, ঢালের মান ক্রমশ বাড়ছে (falling curve, slope magnitude increasing)"
      ],
      "q_bn": "এই \\(x\\) বনাম \\(t\\) গ্রাফগুলির মধ্যে কোনটি ধ্রুব গতিতে চলমান বস্তুর প্রতিনিধিত্ব করে?",
      "q_en": "Which one of these \\(x\\) vs. \\(t\\) graphs represents an object moving with constant speed?",
      "verifiedAgainstSolution": true,
      "why": "\\(x\\)-\\(t\\) লেখের ঢালই বেগ: \\(v = \\frac{\\Delta x}{\\Delta t}\\)। ধ্রুব (অশূন্য) দ্রুতির জন্য ঢাল ধ্রুব ও অশূন্য হতে হয় — অর্থাৎ সরলরেখা। কেবল B-ই ঢালবিশিষ্ট সরলরেখা। A ও E বক্ররেখা (ঢাল বদলায়), C অনুভূমিক (ঢাল শূন্য, স্থির বস্তু), D বক্ররেখা।"
    }
  ],
  "set": "bdpho-15b-regional-set2",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795240876_Set-2%20Details%20Solution%202025-Cat-B.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Rajshahi regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the solution PDF restates options in a different order, the solution's conclusion was mapped by answer text to the question paper's own option and the difference is flagged in notes. Q1 (pool), Q4 (ballistic pendulum), Q5 (circuit), Q6 (incline), Q8 (spring), Q9 (a-t graph), Q11 (x-t graph), Q12 (water wave), Q13 (projectile paths), Q14 (four wire diagrams), Q16 (meter bridge), Q18 (football paths) and Q20 (five x-t graphs) have figures cropped from the question PDF. Q14 has only 4 options (A-D diagrams) in the paper - no (E) 'None of these' is printed; Q20's options are the five graphs themselves, described in text. All 20 answers verified against the solution PDF and independently re-solved. All 20 questions have 5 options except Q14 (4 options). Note: in the question PDF the (A) option of Q7, Q12, Q15, Q16, Q17 and Q19 is highlighted orange - this is not an answer key (the solution marks different answers except Q19); flagged in the affected questions' notes.",
  "title": "15th BdPhO (2025) — Category B, Regional Round, Question Set 2"
},
  "15|B|regional|2": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149265_Cat-B%20Set-3.pdf",
  "questions": [
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q1-fig.png",
      "n": 1,
      "notes": "চিত্রটি (রৈখিক ভরবেগ বনাম সময় লেখচিত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "2 and 4"
      ],
      "q_bn": "চিত্রটি একটি অক্ষ বরাবর চলমান একটি কণার জন্য সময় \\(t\\) বনাম রৈখিক ভরবেগের মান \\(p\\) লেখচিত্র নির্দেশ করে। অক্ষ বরাবর একটি বল ঐ কণাটির উপর কাজ করে। কোন (কিংবা, কোন কোন) অংশে কণাটির গতি মন্থর হয়?",
      "q_en": "The following figure gives the magnitude \\(p\\) of the linear momentum versus time \\(t\\) for a particle moving along an axis. A force directed along the axis acts on the particle. In which part(s) is the particle slowing?",
      "verifiedAgainstSolution": true,
      "why": "ভর ধ্রুব হলে \\(p = mv\\); \\(p\\)-এর মান দ্রুতির সমানুপাতিক। অংশ ১-এ \\(p\\) বাড়ছে (ত্বরণশীল), অংশ ২-এ \\(p\\) ধ্রুব (সমদ্রুতি), অংশ ৩-এ \\(p\\) কমে শূন্য হচ্ছে — তাই কেবল অংশ ৩-এ কণাটির গতি মন্থর হয়। অংশ ৪-এ \\(p = 0\\), অর্থাৎ কণাটি স্থির।"
    },
    {
      "answer": 0,
      "n": 2,
      "notes": "ইংরেজি অংশে 'Davis' ছাপা হয়েছে (বাংলায় হ্যারী); প্রশ্ন যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "19.5 km",
        "1052 km",
        "1007 km",
        "47.5 km",
        "77.5 km"
      ],
      "q_bn": "একটি সোজা রাস্তা বরাবর হ্যারী 15 মিনিট ধরে একটি ভাঙাচোরা গাড়ী 70 km/h বেগে চালান। এই অবস্থায় গাড়ীটির পেট্রোল ফুরিয়ে যায় এবং গাড়ীটি থেমে যায়। পরবর্তী 30 মিনিটে হ্যারী ঐ রাস্তা ধরে আরও 2.0 km দূরে একটি পেট্রোল স্টেশনে হেঁটে যান। তার গাড়ী চালানোর শুরু থেকে স্টেশনে তার আগমন পর্যন্ত তার মোট অতিক্রান্ত দূরত্ব কত?",
      "q_en": "Harry drove a beat-up car along a straight road for 15 minutes at 70 km/h, at which point the car ran out of gasoline and stopped. Over the next 30 min, Davis walked another 2.0 km farther along the road to a gasoline station. What is his total displacement from the beginning of his drive to his arrival at the station?",
      "verifiedAgainstSolution": true,
      "why": "গাড়ীতে অতিক্রান্ত দূরত্ব \\(d_1 = 70 \\times \\frac{15}{60} = 17.5\\ \\text{km}\\) এবং হেঁটে \\(d_2 = 2.0\\ \\text{km}\\)। সরলরেখায় মোট সরণ \\(d = d_1 + d_2 = 17.5 + 2.0 = 19.5\\ \\text{km}\\)।"
    },
    {
      "answer": 2,
      "n": 3,
      "notes": "",
      "options": [
        "\\(0.07\\ \\text{cm}^2\\)",
        "\\(0.001\\ \\text{cm}^2\\)",
        "\\(0.302\\ \\text{cm}^2\\)",
        "\\(0.035\\ \\text{cm}^2\\)",
        "\\(0.22\\ \\text{cm}^2\\)"
      ],
      "q_bn": "পরীক্ষাগারের সাধারণ একটি পরীক্ষা বিবেচনা কর যেখানে একটি আয়তক্ষেত্রের দৈর্ঘ্য এবং প্রস্থ পরিমাপ করা হয় যথাক্রমে \\(l = (5.45 \\pm .05)\\ \\text{cm}\\) এবং \\(w = (3.86 \\pm .02)\\ \\text{cm}\\)। আয়তক্ষেত্রটির ক্ষেত্রফলের অনিশ্চয়তা \\(\\Delta A\\) কত হবে?",
      "q_en": "Consider a simple laboratory experiment where the length and width of a rectangle are measured as \\(l = (5.45 \\pm .05)\\ \\text{cm}\\) and \\(w = (3.86 \\pm .02)\\ \\text{cm}\\). What is the uncertainty in the area \\(\\Delta A\\)?",
      "verifiedAgainstSolution": true,
      "why": "গুণ প্রক্রিয়ায় আপেক্ষিক ত্রুটি যোগ হয়: $\\frac{\\Delta A}{A} = \\frac{\\Delta l}{l} + \\frac{\\Delta w}{w} = \\frac{0.05}{5.45} + \\frac{0.02}{3.86} \\approx 0.0144$ ক্ষেত্রফল \\(A = 5.45 \\times 3.86 = 21.037\\ \\text{cm}^2\\), তাই \\(\\Delta A \\approx 21.037 \\times 0.0144 \\approx 0.302\\ \\text{cm}^2\\)।"
    },
    {
      "answer": 2,
      "n": 4,
      "notes": "",
      "options": [
        "\\(5V\\)",
        "\\(-3V\\)",
        "\\(V\\)",
        "\\(-5V\\)",
        "\\(4V\\)"
      ],
      "q_bn": "\\(V_s\\) আয়তনের এবং \\(Q\\) চার্জবিশিষ্ট একটি নিরেট পরিবাহী গোলক একটি চার্জবিহীন ফাঁপা গোলাকার পরিবাহী শেল দ্বারা বেষ্টিত। ধর নিরেট গোলকের পৃষ্ঠ এবং ফাঁপা গোলাকার শেলের বহিঃপৃষ্ঠের মধ্যকার বিভব পার্থক্য \\(V\\)। এখন যদি শেলটিকে \\(-4Q\\) চার্জে চার্জিত করা হয় তাহলে উক্ত পৃষ্ঠদ্বয়ের মধ্যকার নতুন বিভব পার্থক্য কত হবে?",
      "q_en": "A solid conducting sphere having a volume \\(V_s\\) and charge \\(Q\\) is surrounded by an uncharged conducting hollow spherical shell. Let the potential difference between the surface of the solid sphere and that of the outer surface of the hollow shell be \\(V\\). Imagine the shell is now given a charge of \\(-4Q\\). What is the new potential difference between the same two surfaces?",
      "verifiedAgainstSolution": true,
      "why": "গাউসের সূত্রে গোলক ও শেলের মধ্যবর্তী অঞ্চলে তড়িৎক্ষেত্র কেবল ভেতরের আধান \\(Q\\)-এর উপর নির্ভর করে, আর পরিবাহীর ভেতরে ক্ষেত্র শূন্য। শেলের বাইরের \\(-4Q\\) আধান ভেতরে কোনো অতিরিক্ত ক্ষেত্র তৈরি করে না, তাই দুই পৃষ্ঠের বিভব পার্থক্য সম্পূর্ণ অপরিবর্তিত থাকে: \\(V_{\\text{new}} = V\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q5-fig.png",
      "n": 5,
      "notes": "চিত্রটি (দুই তারে ঝুলন্ত পানিভর্তি পাত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "The tension is not affected in either wire. (কোন তারের টান পরিবর্তিত হয় না।)",
        "The tension increases equally in both wires. (উভয় তারের টান সমপরিমাণে বৃদ্ধি পায়।)",
        "The tension increases in the left wire and decreases in the right wire. (বাম তারের টান বৃদ্ধি পায় এবং ডান তারের টান হ্রাস পায়।)",
        "The tension increases in the left wire and stays the same in the right wire. (বাম তারের টান বৃদ্ধি পায় এবং ডান তারের টান অপরিবর্তিত থাকে।)",
        "The tension increases in the left wire and increases by a smaller amount in the right wire. (বাম তারের টান বৃদ্ধি পায় এবং ডান তারের টান তুলনামূলক কম পরিমাণে বৃদ্ধি পায়।)"
      ],
      "q_bn": "চিত্রে প্রদর্শিত উপায়ে একটি বড় পাত্রকে অর্ধেক পানিতে ভরা অবস্থায় তার দ্বারা ঝুলানো হলো। একটি নৌকাকে পাত্রটির মধ্যে সরাসরি বাম তারের নীচে স্থাপন করা হলো। এটি পাত্রের দুপাশে/নীচে স্পর্শ না করে এবং পানি উপচে না ফেলে ভেসে থাকে। এর ফলে তারগুলোর টান-এ কী পরিবর্তন হয়?",
      "q_en": "A trough half-filled with water is suspended by two wires, as shown. The tension is initially the same in each wire. A boat is placed in the trough directly under the left wire. It floats without touching the sides/bottom of the trough or overflowing the water. How does the tension in the wires change as a result?",
      "verifiedAgainstSolution": true,
      "why": "নৌকার ওজন \\(w\\) সরাসরি বাম তারের নীচে কাজ করে। বাম তারের সংযোগবিন্দুর সাপেক্ষে টর্কের ভারসাম্যে ডান তারের টান অপরিবর্তিত থাকে \\((T_R = W_0/2)\\); উল্লম্ব বলের ভারসাম্যে বাম তারের টান \\(w\\) পরিমাণ বৃদ্ধি পায়। অর্থাৎ বাম তারের টান বাড়ে, ডান তারের টান একই থাকে।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q6-fig.png",
      "n": 6,
      "notes": "চিত্রটি (ঝুলন্ত ভরদ্বয় ও তাদের মুক্ত বস্তু রেখাচিত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি নীল রঙে ছাপা হয়েছে; এটি উত্তর-সংকেত নয় (সমাধানে উত্তর (C))।",
      "options": [
        "\\(T_1\\) and \\(T_2\\)",
        "\\(F_1\\) and \\(T_3\\)",
        "\\(T_2\\) and \\(T_3\\)",
        "\\(T_3\\) and \\(F_2\\)",
        "\\(T_1\\) and \\(F_2\\)"
      ],
      "q_bn": "\\(m_1\\) এবং \\(m_2\\) ভরবিশিষ্ট দুটি বস্তু চিত্রে প্রদর্শিত অবস্থায় সিলিং থেকে ঝুলানো আছে। চিত্রে বস্তুদ্বয়ের মুক্ত বস্তু রেখাচিত্রও দেখানো হলো। বস্তুদ্বয়ের উপর ক্রিয়াশীল মহাকর্ষীয় বল যথাক্রমে \\(F_1 = m_1g\\) এবং \\(F_2 = m_2g\\)। নিম্নের কোনটি নিউটনের তৃতীয় সূত্রের একটি ক্রিয়া-প্রতিক্রিয়া জোড়া?",
      "q_en": "Two objects of masses \\(m_1\\) and \\(m_2\\) are hanging from the ceiling as shown. Free body diagrams of the two objects are also shown. \\(F_1 = m_1g\\) and \\(F_2 = m_2g\\) are the gravitational forces acting on the two objects. Which of the following represents an action and reaction pair according to Newton's third law?",
      "verifiedAgainstSolution": true,
      "why": "তৃতীয় সূত্রের বলজোড়া ভিন্ন দুটি বস্তুর উপর ক্রিয়া করে, মান সমান ও দিক বিপরীত। একই বস্তুর উপর ক্রিয়াশীল ওজন ও টান জোড়া নয়। সংযোগকারী তারের দুই প্রান্তে \\(m_1\\)-এর উপর নিচের দিকে \\(T_2\\) এবং \\(m_2\\)-এর উপর উপরের দিকে \\(T_3\\) ক্রিয়া করে — এরাই ক্রিয়া-প্রতিক্রিয়া জোড়া।"
    },
    {
      "answer": 3,
      "n": 7,
      "notes": "",
      "options": [
        "The truck's kinetic energy is larger by a factor of 10. (ট্রাকের গতিশক্তি ১০ গুণ বেশি।)",
        "The truck's kinetic energy is larger by a factor of 100. (ট্রাকের গতিশক্তি ১০০ গুণ বেশি।)",
        "They have the same kinetic energy. (তাদের গতিশক্তি সমান।)",
        "The car's kinetic energy is larger by a factor of 10. (গাড়ির গতিশক্তি ১০ গুণ বেশি।)",
        "The car's kinetic energy is larger by a factor of 100. (গাড়ির গতিশক্তি ১০০ গুণ বেশি।)"
      ],
      "q_bn": "একটি গাড়ি এবং একটি ট্রাকের ভরবেগ সমান। গাড়িটির তুলনায় ট্রাকটি দশগুণ ভারী। তাদের গতিশক্তি তুলনা কর।",
      "q_en": "A car and a truck have the same momentum. The truck weighs ten times as much as the car. Compare their kinetic energies.",
      "verifiedAgainstSolution": true,
      "why": "ভরবেগ \\(p\\) ও ভর \\(m\\)-এর সাথে গতিশক্তি \\(K = \\frac{p^2}{2m}\\)। ভরবেগ সমান হলে \\(K \\propto \\frac{1}{m}\\)। \\(m_{\\text{truck}} = 10\\, m_{\\text{car}}\\) হওয়ায় \\(\\frac{K_{\\text{car}}}{K_{\\text{truck}}} = 10\\) — গাড়ির গতিশক্তি ট্রাকের ১০ গুণ বেশি।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q8-fig.png",
      "n": 8,
      "notes": "চিত্রটি (অপটিক্যাল ফাইবারে আলোর প্রতিফলন) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "29000",
        "119000",
        "45000",
        "57000",
        "84000"
      ],
      "q_bn": "চিত্রে দেখানো অপটিক্যাল ফাইবারের দৈর্ঘ্য \\(L = 2\\ \\text{m}\\) এবং ব্যাস \\(d = 20\\ \\mu\\text{m}\\)। ফাইবারের উপাদানের প্রতিসরণাঙ্ক 1.31। যদি একটি আলোকরশ্মি অপটিক্যাল ফাইবারের একপ্রান্তে \\(\\theta_1 = 40^\\circ\\) কোণে আপতিত হয়, তবে অপর প্রান্ত দিয়ে নিঃসৃত হওয়ার আগে এর মোট প্রতিফলন সংখ্যা নীচের কোনটির কাছাকাছি হবে?",
      "q_en": "The optical fiber in the figure is \\(L = 2\\ \\text{m}\\) long and has a diameter of \\(d = 20\\ \\mu\\text{m}\\). The refractive index of the material of the fiber is 1.31. If a ray of light is incident on one end of the fiber at angle \\(\\theta_1 = 40^\\circ\\), which of the following is close to the number of reflections it makes before emerging from the other end?",
      "verifiedAgainstSolution": true,
      "why": "স্নেলের সূত্রে \\(\\sin\\theta_2 = \\frac{\\sin 40^\\circ}{1.31} \\approx 0.4907\\), অর্থাৎ \\(\\theta_2 \\approx 29.4^\\circ\\)। দুই ধারাবাহিক প্রতিফলনের মধ্যে রশ্মি অনুভূমিক দিকে অগ্রসর হয় \\(\\Delta x = \\frac{d}{\\tan\\theta_2}\\); মোট প্রতিফলন $N \\approx \\frac{L}{\\Delta x} = \\frac{L \\tan\\theta_2}{d} = \\frac{2 \\times 0.563}{20 \\times 10^{-6}} \\approx 56300 \\approx 57000$"
    },
    {
      "answer": 4,
      "n": 9,
      "notes": "",
      "options": [
        "\\(\\frac{\\rho E v}{\\pi R^2}\\)",
        "\\(\\frac{E v}{\\pi R^2 \\rho}\\)",
        "\\(\\frac{\\pi R^2 \\rho v}{E}\\)",
        "\\(\\frac{E \\rho \\pi R^2}{v}\\)",
        "\\(\\pi R^2 \\rho E v\\)"
      ],
      "q_bn": "একটি বেলনাকার লম্বা অপরিবাহক দণ্ডের ব্যাসার্ধ \\(R\\) এবং এটির সুষম আয়তন আধান ঘনত্ব \\(\\rho\\)। একটি সুষম বাহ্যিক তড়িৎক্ষেত্র \\(E\\) এর অক্ষ বরাবর ক্রিয়ারত। দণ্ডটি এর অক্ষ বরাবর \\(v\\) দ্রুতিতে গতিশীল। দণ্ডটিতে একক দৈর্ঘ্যে প্রাপ্ত ক্ষমতার মান কত?",
      "q_en": "A long, insulating cylindrical rod has radius \\(R\\) and carries a uniform volume charge density \\(\\rho\\). A uniform external electric field \\(E\\) exists in the direction of its axis. The rod moves in the direction of its axis at speed \\(v\\). What is the power per unit length \\(P\\) delivered to the rod?",
      "verifiedAgainstSolution": true,
      "why": "একক দৈর্ঘ্যের আধান \\(q = \\rho \\pi R^2\\); ক্ষেত্র \\(E\\)-এর কারণে একক দৈর্ঘ্যে বল \\(F = qE = \\pi R^2 \\rho E\\); ক্ষমতা \\(P = Fv = \\pi R^2 \\rho E v\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q10-fig.png",
      "n": 10,
      "notes": "চিত্রটি (তিনটি প্রাসের গতিপথ) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি নীল রঙে ছাপা হয়েছে; এটি উত্তর-সংকেত নয় (সমাধানে উত্তর (B))।",
      "options": [
        "(1, 2, 3)",
        "(3, 2, 1)",
        "There is no way to know (জানার উপায় নেই)",
        "All tie (সবগুলো একই)",
        "None of these (এর কোনটিই নয়)"
      ],
      "q_bn": "নিচের চিত্রে ভূমি থেকে নিক্ষিপ্ত একটি ফুটবলের তিনটি গতিপথ দেখানো হলো। বায়ুর বাধা বিবেচনায় না এনে, গতিপথগুলোকে সর্বোচ্চ থেকে সর্বনিম্ন আদিবেগের ক্রমানুসারে সাজাও।",
      "q_en": "The following figure shows three paths for a football kicked from the ground level. Ignoring the effects of air, rank the paths according to initial speed, greatest first.",
      "verifiedAgainstSolution": true,
      "why": "তিন পথের সর্বোচ্চ উচ্চতা \\(H\\) সমান; \\(H = \\frac{v_{0y}^2}{2g}\\) থেকে তিন ক্ষেত্রেই উল্লম্ব আদিবেগ সমান। পাল্লা \\(R = v_{0x} T\\) এবং \\(R_3 > R_2 > R_1\\) হওয়ায় \\(v_{0x,3} > v_{0x,2} > v_{0x,1}\\)। মোট আদিবেগ \\(v_0 = \\sqrt{v_{0x}^2 + v_{0y}^2}\\), তাই ক্রম (3, 2, 1)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q11-fig.png",
      "n": 11,
      "notes": "চিত্রটি (তিনটি বল-সময় লেখচিত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি নীল রঙে ছাপা হয়েছে; এটি উত্তর-সংকেত নয় — উত্তরটি সমাধানের ক্ষেত্রফল-হিসাব ও স্বতন্ত্র সমাধানে যাচাই করা হয়েছে।",
      "options": [
        "All are same (সব সমান)",
        "(a, b, c)",
        "(c, b, a)",
        "(b, a, c)",
        "(a = b, c)"
      ],
      "q_bn": "ভিন্ন ভিন্ন পরিস্থিতিতে সংঘর্ষে জড়িত কোনো একটি বস্তুর উপর আরোপিত বলের মান বনাম সময়ের লেখচিত্র নীচে দেখানো হলো। বস্তুটির উপর প্রয়োগকৃত ঘাতবলের মান অনুসারে নিচের লেখচিত্রগুলোকে সর্বোচ্চ থেকে সর্বনিম্ন ক্রমানুসারে সাজাও।",
      "q_en": "Following are graphs of force-magnitude versus time for a body involved in a collision in different situations. Rank the graphs according to the magnitude of the impulse on the body, greatest first.",
      "verifiedAgainstSolution": true,
      "why": "ঘাত = \\(F\\)–\\(t\\) লেখচিত্রের অধীনস্থ ক্ষেত্রফল: \\(J_a = 2F_0 \\times 6t_0 = 12F_0t_0\\), \\(J_b = 4F_0 \\times 3t_0 = 12F_0t_0\\), \\(J_c = \\frac{1}{2} \\times 2F_0 \\times 12t_0 = 12F_0t_0\\) — তিন ক্ষেত্রেই সমান, তাই সবগুলো সমান।"
    },
    {
      "answer": 0,
      "n": 12,
      "notes": "",
      "options": [
        "200 km",
        "1000 km",
        "40000 km",
        "20000000 km",
        "40000000 km"
      ],
      "q_bn": "একটি 1 m লম্বা এবং 1 g ভরের তামার তারের রোধ 0.15 Ω। 1000 kg ভরের এবং 6000 Ω রোধের একই উপাদানের তারের দৈর্ঘ্য কত?",
      "q_en": "The resistance of a copper wire 1 m long with a mass of 1 g is 0.15 Ω. What is the length of a wire of the same material with a mass of 1000 kg and a resistance of 6000 Ω?",
      "verifiedAgainstSolution": true,
      "why": "একই উপাদান হওয়ায় ঘনত্ব ও আপেক্ষিক রোধ একই। \\(R = \\frac{\\rho L}{A}\\) ও \\(m = dAL\\) থেকে \\(L^2 = \\frac{Rm}{\\rho d}\\), অর্থাৎ \\(L \\propto \\sqrt{Rm}\\)। $\\frac{L_2}{L_1} = \\sqrt{\\frac{6000}{0.15} \\times \\frac{1000\\ \\text{kg}}{10^{-3}\\ \\text{kg}}} = \\sqrt{4 \\times 10^{10}} = 2 \\times 10^5$ তাই \\(L_2 = 2 \\times 10^5\\ \\text{m} = 200\\ \\text{km}\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q13-fig.png",
      "n": 13,
      "notes": "চিত্রটি (কাঁচের ঘনকে আলোর পার্শ্ব সরণ) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (B) ও (C) বিকল্প দুটি হুবহু একইভাবে ছাপা হয়েছে (\\(d = \\frac{ni}{x}(1-n)\\)); সমাধানপত্রেও একই — যেমন ছাপা তেমনই রাখা হয়েছে। প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি নীল রঙে ছাপা হয়েছে; এটি উত্তর-সংকেত নয় (সমাধানে উত্তর (E))।",
      "options": [
        "\\(d = \\frac{n}{xi}(1-i)\\)",
        "\\(d = \\frac{ni}{x}(1-n)\\)",
        "\\(d = \\frac{ni}{x}(1-n)\\)",
        "\\(d = \\frac{n}{xi}(n-1)\\)",
        "\\(d = \\frac{ix}{n}(n-1)\\)"
      ],
      "q_bn": "নিচের চিত্রের ন্যায় একটি আলোক রশ্মি \\(x\\) বাহুবিশিষ্ট কাঁচের ঘনকের মধ্যে প্রবেশ করে, যার প্রতিসরণাঙ্ক \\(n\\)। নিচের কোনটি \\(x\\), \\(n\\), এবং আপতন কোণ \\(i\\) সাপেক্ষে পার্শ্ব সরণ \\(d\\) এর সঠিক রাশি (আপতন কোণকে অতি ক্ষুদ্র বিবেচনা করে)?",
      "q_en": "The following figure shows a ray of light entering the cube of glass of side \\(x\\), with a refractive index \\(n\\). Which of the following is the correct expression for the lateral displacement \\(d\\) of the ray, in terms of \\(x\\), \\(n\\), and the angle of incidence, \\(i\\) (assuming \\(i\\) to be very small)?",
      "verifiedAgainstSolution": true,
      "why": "সমান্তরাল স্ল্যাবে পার্শ্ব সরণ \\(d = \\frac{x \\sin(i-r)}{\\cos r}\\); ক্ষুদ্র \\(i\\)-তে \\(\\cos r \\approx 1\\) ও \\(\\sin(i-r) \\approx i - r\\), আর স্নেলের সূত্রে \\(r \\approx \\frac{i}{n}\\)। তাই $d \\approx x(i - r) = x\\left(i - \\frac{i}{n}\\right) = \\frac{ix}{n}(n-1)$"
    },
    {
      "answer": 4,
      "n": 14,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি নীল রঙে ছাপা হয়েছে; এটি উত্তর-সংকেত নয় (সমাধানে উত্তর (E))।",
      "options": [
        "35 N",
        "43 N",
        "115 N",
        "320 N",
        "420 N"
      ],
      "q_bn": "একটি বসার ঘরের মেঝে 3.5 m এবং 4.2 m মাত্রার, এবং উচ্চতা 2.4 m। 1.0 atm বাতাসের চাপে কক্ষের মধ্যকার বাতাসের ওজন কত? 1.0 atm চাপে বাতাসের ঘনত্ব \\(1.21\\ \\text{Kg.m}^{-3}\\)।",
      "q_en": "A living room has floor dimensions of 3.5 m and 4.2 m and a height of 2.4 m. How much does the air in the room weigh when the air pressure is 1.0 atm? The air-density at 1.0 atm is \\(1.21\\ \\text{Kg.m}^{-3}\\).",
      "verifiedAgainstSolution": true,
      "why": "আয়তন \\(V = 3.5 \\times 4.2 \\times 2.4 = 35.28\\ \\text{m}^3\\); বাতাসের ভর \\(m = \\rho V = 1.21 \\times 35.28 \\approx 42.69\\ \\text{kg}\\); ওজন \\(W = mg \\approx 42.69 \\times 9.8 \\approx 418\\ \\text{N} \\approx 420\\ \\text{N}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q15-fig.png",
      "n": 15,
      "notes": "চিত্রটি (গাড়ির উপর গামলায় বল) প্রশ্নপত্র থেকে নেওয়া হয়েছে। চিত্রে গাড়ির বেগ \\(v_0\\) লেখা থাকলেও প্রশ্নের পাঠে তা \\(v_a\\); পাঠ অনুযায়ী \\(v_a\\) ধরা হয়েছে।",
      "options": [
        "\\(v_b - v_a\\)",
        "\\(\\frac{M_c v_a - m v_b}{M_c + m}\\)",
        "\\(v_a - \\frac{m}{M_c} v_b\\)",
        "\\(v_a - \\frac{m}{M_c + m} v_b\\)",
        "The answer depends on the coefficient of friction between the ball and bowl. (বল এবং বাটির মধ্যকার ঘর্ষণ সহগের উপর উত্তর নির্ভর করে।)"
      ],
      "q_bn": "একটি চাকাযুক্ত গাড়ির সাথে সংযুক্ত একটি গামলার মধ্যে \\(m\\) ভরের একটি বল গড়াচ্ছে। চিত্রানুসারে গামলাটি ও গাড়িটি একই সাথে গতিশীল এবং তাদের সমন্বিত ভর \\(M_c\\)। শুরুতে গাড়িটি \\(v_a\\) বেগে ভূমির সাপেক্ষে ডানদিকে গতিশীল হয়, যখন বলটি গাড়িটির সাপেক্ষে স্থির থাকে। এরপর বলটি গামলার তলদেশের দিকে পিছলে পড়তে থাকে। ঠিক যখন বলটি গামলার তলায় পৌঁছায়, তখন গাড়ির সাপেক্ষে এটি \\(v_b\\) বেগে গতিশীল থাকলে, সেই মুহূর্তে গাড়িটি ভূমির সাপেক্ষে কত বেগে গতিশীল থাকবে?",
      "q_en": "A ball of mass \\(m\\) rolls in a bowl bolted on a cart. The bowl and cart move together and have a combined mass \\(M_c\\), as shown in the figure. Initially the cart moves to the right with speed \\(v_a\\) with respect to the ground, while the ball is at rest with respect to the cart. The ball then slides down to the bottom of the bowl. When it reaches the bottom of the bowl, it moves with horizontal velocity \\(v_b\\) with respect to the cart. At this instant, how fast is the cart moving with respect to the ground?",
      "verifiedAgainstSolution": true,
      "why": "অনুভূমিক দিকে কোনো বাহ্যিক বল নেই, তাই অনুভূমিক ভরবেগ সংরক্ষিত: $(M_c + m)v_a = (M_c + m)v_c + m v_b$ অর্থাৎ $v_c = v_a - \\frac{m}{M_c + m} v_b$"
    },
    {
      "answer": 1,
      "n": 16,
      "notes": "",
      "options": [
        "708 N",
        "588 N",
        "468 N",
        "0 N",
        "388 N"
      ],
      "q_bn": "60 kg ভরের একজন ভদ্রলোক একটি লিফটে আছেন। লিফটটি যখন উপরের দিকে 2 m/s সুষম বেগে গতিশীল থাকে তখন লিফটের মেঝে কর্তৃক ভদ্রলোকটির উপর আরোপিত বল কত?",
      "q_en": "A man whose mass is 60 kg is in an elevator. What is the force the floor exerts on the man when the elevator goes up with a uniform speed of 2 m/s?",
      "verifiedAgainstSolution": true,
      "why": "সুষম বেগে ত্বরণ শূন্য \\((a = 0)\\); নিউটনের দ্বিতীয় সূত্রে \\(N - mg = ma = 0\\), তাই \\(N = mg = 60 \\times 9.8 = 588\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 17,
      "notes": "",
      "options": [
        "\\(\\frac{Fx}{v}\\)",
        "\\(\\frac{Fx}{2v}\\)",
        "\\(Ft\\)",
        "\\(\\frac{Ft}{2}\\)",
        "\\(2Ft\\)"
      ],
      "q_bn": "একটি ট্রাক শুরুতে \\(v\\) বেগে চলছে। ট্রাকটিকে থামানোর জন্য ড্রাইভার ব্রেক চাপে। ব্রেকটি ট্রাকের ওপর ধ্রুবক বল \\(F\\) প্রয়োগ করে। ট্রাকটি থেমে যাওয়ার আগ পর্যন্ত \\(x\\) দূরত্ব অতিক্রম করে এবং থামতে \\(t\\) সময় লাগে। নিচের কোনটি ট্রাকের প্রাথমিক ভরবেগ (অর্থাৎ ড্রাইভার ব্রেক করা শুরু করার আগের ভরবেগ)-এর সমান হবে?",
      "q_en": "A truck is initially moving at velocity \\(v\\). The driver presses the brake in order to slow the truck to a stop. The brake applies a constant force \\(F\\) to the truck. The truck rolls a distance \\(x\\) before coming to a stop, and the time it takes to stop is \\(t\\). Which of the following expressions is equal to the initial momentum of the truck (i.e. the momentum before the driver starts braking)?",
      "verifiedAgainstSolution": true,
      "why": "ঘাত-ভরবেগ উপপাদ্যে বলের ঘাত ভরবেগের পরিবর্তনের সমান: \\(J = Ft = \\Delta p = p_{\\text{initial}} - p_{\\text{final}}\\)। ট্রাকটি থেমে যায় \\((p_{\\text{final}} = 0)\\), তাই প্রাথমিক ভরবেগ \\(p_{\\text{initial}} = Ft\\)।"
    },
    {
      "answer": 4,
      "n": 18,
      "notes": "",
      "options": [
        "Measurements of the orbit of a test mass around the objects (বস্তুদ্বয়ের চারদিকে একটি পরোক্ষ ভরের কক্ষপথ পরিমাপ)",
        "Measurements of the forces applied on the objects by a uniform gravitational field (সুষম একটি অভিকর্ষজ ক্ষেত্র দ্বারা বস্তুদ্বয়ের ওপর আরোপিত বল পরিমাপ)",
        "Measurements of the tidal forces applied by the objects to a liquid body (বস্তুদ্বয় কর্তৃক তরলের ওপর আরোপিত টাইডাল বলের মান পরিমাপ)",
        "Observation of the behavior of the objects as they float in water (পানিতে ভাসমান অবস্থায় বস্তুদ্বয়ের প্রকৃতি পর্যবেক্ষণ)",
        "Measurements of the times taken by the objects to roll down an inclined plane (একটি আনত তল দিয়ে বস্তুদ্বয়ের গড়িয়ে পড়ার সময়কাল পরিমাপ)"
      ],
      "q_bn": "নিচের কোনটি ব্যবহার করে একটি নিরেট বলকে একই ব্যাসার্ধ ও ভরের একটি ফাঁপা গোলক থেকে আলাদা করা যাবে?",
      "q_en": "Which of the following can be used to distinguish a solid ball from a hollow sphere of the same radius and mass?",
      "verifiedAgainstSolution": true,
      "why": "শেল উপপাদ্যে বাইরের মহাকর্ষীয় প্রভাবে (কক্ষপথ, টাইডাল বল) দুটিই অভিন্ন আচরণ করে; পানিতে প্লবতাও একই। কিন্তু ভর-বণ্টন ভিন্ন হওয়ায় জড়তার ভ্রামক ভিন্ন: \\(I_{\\text{solid}} = \\frac{2}{5}MR^2\\), \\(I_{\\text{hollow}} = \\frac{2}{3}MR^2\\)। আনত তলে গড়িয়ে পড়ার ত্বরণ \\(a = \\frac{g \\sin\\theta}{1 + I/MR^2}\\) — নিরেট বল দ্রুত গড়ায়, তাই গড়িয়ে পড়ার সময় মেপে তাদের আলাদা করা যায়।"
    },
    {
      "answer": 0,
      "n": 19,
      "notes": "",
      "options": [
        "\\(3 \\times 10^8\\ \\text{ms}^{-1}\\)",
        "\\(2 \\times 10^8\\ \\text{ms}^{-1}\\)",
        "\\(3 \\times 10^6\\ \\text{ms}^{-1}\\)",
        "\\(1.5 \\times 10^8\\ \\text{ms}^{-1}\\)",
        "\\(2 \\times 10^3\\ \\text{ms}^{-1}\\)"
      ],
      "q_bn": "একটি রাডার সংকেত একটি গ্রহের দিকে পাঠানো হয় এবং তার প্রতিধ্বনি 7 minutes পরে পাওয়া যায়। যদি গ্রহটি এবং পৃথিবীর মধ্যকার দূরত্ব \\(6.3 \\times 10^{10}\\ \\text{m}\\) হয়, তবে সংকেতের দ্রুতি কত?",
      "q_en": "A RADAR signal is beamed towards a planet and its echo is received 7 minutes later. If the distance between the planet and the Earth is \\(6.3 \\times 10^{10}\\ \\text{m}\\), what is the speed of the signal?",
      "verifiedAgainstSolution": true,
      "why": "প্রতিধ্বনির জন্য সংকেত পৃথিবী থেকে গ্রহে গিয়ে আবার ফিরে আসে; মোট দূরত্ব \\(d = 2 \\times 6.3 \\times 10^{10} = 1.26 \\times 10^{11}\\ \\text{m}\\), সময় \\(t = 7\\ \\text{min} = 420\\ \\text{s}\\); দ্রুতি $c = \\frac{d}{t} = \\frac{1.26 \\times 10^{11}}{420} = 3 \\times 10^8\\ \\text{m/s}$"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set3-q20-fig.png",
      "n": 20,
      "notes": "চিত্রটি (চারটি আয়তক্ষেত্রাকার ধাতব পাত) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি নীল রঙে ছাপা হয়েছে; এটি উত্তর-সংকেত নয় (সমাধানে উত্তর (B))।",
      "options": [
        "1 and 2",
        "2 and 3",
        "3 and 4",
        "1 and 4",
        "Only 3"
      ],
      "q_bn": "\\(L\\), \\(2L\\), বা \\(3L\\) বাহুবিশিষ্ট চারটি আয়তক্ষেত্রাকার ধাতব পাত দেখানো আছে নীচের চিত্রে। পাতগুলো একই উপাদান দ্বারা তৈরি, এবং তাদের তাপমাত্রা একই পরিমাণে বৃদ্ধি করা হয়। নিম্নলিখিত পাতগুলোর মধ্যে কোনটির (বা কোন কোনটির) উল্লম্ব উচ্চতা সর্বাধিক বৃদ্ধি পাবে?",
      "q_en": "Four rectangular metal plates, with sides of lengths \\(L\\), \\(2L\\), or \\(3L\\), are shown in the figure. They are all made of the same material, and their temperature is to be increased by the same amount. Which of the following plates is/are expected to have the greatest increase in their vertical heights?",
      "verifiedAgainstSolution": true,
      "why": "উল্লম্ব দিকে তাপীয় প্রসারণ \\(\\Delta h = h_0 \\alpha \\Delta T\\); একই উপাদান ও একই \\(\\Delta T\\)-তে \\(\\Delta h \\propto h_0\\)। চিত্রে পাত (1)-এর উচ্চতা \\(2L\\), (2)-এর \\(3L\\), (3)-এর \\(3L\\), (4)-এর \\(L\\) — পাত (2) ও (3)-এর আদি উচ্চতা সর্বাধিক, তাই এদের উচ্চতা সবচেয়ে বেশি বাড়ে।"
    }
  ],
  "set": "bdpho-15b-regional-set3",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795240901_Set-3%20Details%20Solution%202025-Cat-B.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Chittagong regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). The solution PDF's option lists match the question paper's option lists in order and content for all 20 questions, so each answer was verified by matching the solution's marked answer text to the paper's option and independently re-solved. Q1 (p-t graph), Q5 (trough), Q6 (hanging masses), Q8 (optical fiber), Q10 (projectile paths), Q11 (F-t graphs), Q13 (glass cube), Q15 (bowl on cart) and Q20 (metal plates) have figures cropped from the question PDF. All 20 questions have 5 options. Note: in the question PDF the (A) option letter of Q6, Q10, Q11, Q13, Q14 and Q20 is printed in blue - this is not an answer key (the solution marks (C), (B), (A), (E), (E) and (B) respectively); flagged in the affected questions' notes.",
  "title": "15th BdPhO (2025) — Category B, Regional Round, Question Set 3"
},
  "15|B|regional|3": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149285_Cat-B%20Set-4.pdf",
  "questions": [
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q1-fig.png",
      "n": 1,
      "notes": "সরকারি সমাধানপত্র (A) 2 volt চিহ্নিত করেছে, কিন্তু ছাপা চিত্রের তিনটি ব্যাটারিতেই লম্বা (ধনাত্মক) প্লেট B-পাশের সংযোগবিন্দুর (J2) দিকে; চিত্রের উপর ভিত্তি করে মিলম্যান বিশ্লেষণে V_A - V_B = -(1+2+3)/3 = -2 volt, অর্থাৎ বিকল্প (B)। চিত্রভিত্তিক উত্তরটি এখানে verifiedAgainstSolution: false সহ রাখা হয়েছে; সিদ্ধান্তের সম্পূর্ণ ব্যাখ্যা why-তে দেওয়া আছে।",
      "options": [
        "2 volt",
        "–2 volt",
        "3 volt",
        "–3 volt",
        "0 volt"
      ],
      "q_bn": "(প্রদত্ত বর্তনীতে \\(V_A - V_B\\) নির্ণয় কর।)",
      "q_en": "In the given circuit determine \\(V_A - V_B\\).",
      "verifiedAgainstSolution": false,
      "why": "চিত্রের তিনটি শাখার প্রতিটিতে ব্যাটারির লম্বা প্লেট (ধনাত্মক প্রান্ত) J2-এর দিকে, অর্থাৎ B-পাশের সংযোগবিন্দুর দিকে। J1 ও J2 বিন্দুর মধ্যে মিলম্যান উপপাদ্য প্রয়োগ করে, \\(V_{J1} - V_{J2} = -\\frac{1 + 2 + 3}{3} = -2\\ \\text{V}\\)। A ও B প্রান্ত খোলা থাকায় 15 Ω ও 5 Ω রোধে কোনো তড়িৎ প্রবাহ হয় না, তাই \\(V_A = V_{J1}\\) ও \\(V_B = V_{J2}\\), অর্থাৎ \\(V_A - V_B = -2\\ \\text{V}\\) — বিকল্প (B)। (সরকারি সমাধানপত্র (A) 2 volt চিহ্নিত করেছে, ধরে নিয়ে যে উচ্চ বিভব J1-এর দিকে; চিত্রের ব্যাটারি-চিহ্নের সাথে এই ধারণা মেলে না — ব্যাটারির লম্বা প্লেটই ধনাত্মক প্রান্ত, আর চিত্রে তা J2-এর দিকে।)"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q2-fig.png",
      "n": 2,
      "notes": "চিত্রটি (সুতা দিয়ে ঝুলন্ত আংশিক নিমজ্জিত দণ্ড) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(\\frac{3}{4}\\)",
        "\\(\\frac{1}{3}\\)",
        "\\(\\frac{3}{2}\\)",
        "\\(\\frac{1}{2}\\)",
        "\\(\\frac{4}{3}\\)"
      ],
      "q_bn": "(\\(2a\\) দৈর্ঘ্যের একটি সুষম দণ্ড, আংশিকভাবে একটি তরলে নিমজ্জিত হয়ে ভাসছে, এটির এক প্রান্ত একটি সুতা দ্বারা বেঁধে রাখা, সুতার অন্য প্রান্তটি একটি নির্দিষ্ট বিন্দু A এর সাথে চিত্রের ন্যায় সংযুক্ত। তরলের ঘনত্ব দণ্ডের ঘনত্বের 4/3 গুণ। দণ্ডটির দৈর্ঘ্যের কত অংশ তরলের মধ্যে নিমজ্জিত থাকবে?)",
      "q_en": "A uniform rod, of length \\(2a\\), floats partly immersed in a liquid, being supported by a string fastened to one of its ends, the other end of the string being attached to a fixed point A, as shown in figure. The density of the liquid is a factor \\(\\frac{4}{3}\\) times that of the rod. What fraction of the rod's length will be submerged in liquid?",
      "verifiedAgainstSolution": true,
      "why": "নিমজ্জিত দৈর্ঘ্য \\(x\\) ধরলে প্লবতা \\(F_b = \\frac{4}{3}\\rho Sxg\\) এবং দণ্ডের ওজন \\(W = 2aS\\rho g\\)। দণ্ডের নিচের প্রান্ত (O) সাপেক্ষে টর্কের ভারসাম্য থেকে \\(\\frac{4}{3}x\\left(2a - \\frac{x}{2}\\right) = 2a^2\\), অর্থাৎ \\(x^2 - 4ax + 3a^2 = 0\\)। সমাধানে \\(x = a\\) (যেহেতু \\(x \\le 2a\\))। নিমজ্জিত ভগ্নাংশ \\(\\frac{x}{2a} = \\frac{1}{2}\\) — বিকল্প (D)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q3-fig.png",
      "n": 3,
      "notes": "চিত্রটি (সমান সর্বোচ্চ উচ্চতার তিনটি গতিপথ) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "(3, 1, 2)",
        "(3, 2, 1)",
        "(1, 2, 3)",
        "all tie (সবগুলো একই)",
        "None"
      ],
      "q_bn": "(নিচের চিত্রে ভূমি থেকে নিক্ষিপ্ত একটি ফুটবলের তিনটি গতিপথ দেখানো হলো। বায়ুর বাধা উপেক্ষা করে, আদিবেগের উল্লম্ব উপাংশের মান অনুসারে গতিপথগুলোকে সর্বোচ্চ থেকে সর্বনিম্ন ক্রমে সাজাও।)",
      "q_en": "The following figure shows three paths for a football kicked from ground level. Ignoring the effects of air, rank the paths according to initial vertical velocity component, greatest first.",
      "verifiedAgainstSolution": true,
      "why": "সর্বোচ্চ উচ্চতা \\(H = \\frac{v_{0y}^2}{2g}\\) কেবল আদি উল্লম্ব বেগের উপর নির্ভর করে; চিত্রের ড্যাশড রেখা দেখায় তিন পথের \\(H\\) সমান, তাই \\(v_{0y,1} = v_{0y,2} = v_{0y,3}\\) — সবগুলো একই।"
    },
    {
      "answer": 2,
      "n": 4,
      "notes": "",
      "options": [
        "20.0 cm",
        "−33.3 cm",
        "33.3 cm",
        "−25.0 cm",
        "100.0 cm"
      ],
      "q_bn": "(৫৫ বছর বয়সী একজন মহিলার দৃষ্টির নিকটতম বিন্দু 100 cm। 25 cm সামনের স্বাভাবিক নিকট দূরত্বের কোনো একটি বস্তুকে পরিষ্কার ভাবে দেখতে হলে কত ফোকাস দূরত্বের লেন্স ব্যবহার করা উচিত বের কর।)",
      "q_en": "A 55 year old woman has a near point of 100 cm. Find the focal length of the lens that should be used for clear vision of an object at the normal near point of 25 cm?",
      "verifiedAgainstSolution": true,
      "why": "লেন্সকে \\(u = -25\\ \\text{cm}\\)-এ রাখা বস্তুর অবাস্তব প্রতিবিম্ব \\(v = -100\\ \\text{cm}\\)-এ তৈরি করতে হবে: \\(\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = -\\frac{1}{100} + \\frac{1}{25} = \\frac{3}{100}\\ \\text{cm}^{-1}\\), তাই \\(f = +\\frac{100}{3}\\ \\text{cm} \\approx +33.3\\ \\text{cm}\\) (উত্তল লেন্স) — বিকল্প (C)।"
    },
    {
      "answer": 0,
      "n": 5,
      "notes": "",
      "options": [
        "Zero",
        "11",
        "22",
        "33",
        "44"
      ],
      "q_bn": "(২৫ একক মানের একটি ভেক্টরের সাথে ২০ একক মানের আরেকটি ভেক্টরকে যোগ করা হয়। এই যোগফলের মান হতে পারেনা …)",
      "q_en": "A vector of magnitude 20 is added to a vector of magnitude 25. The magnitude of this sum cannot be …",
      "verifiedAgainstSolution": true,
      "why": "ত্রিভুজ অসমতায় \\(|A - B| \\le R \\le A + B\\), অর্থাৎ \\(|25 - 20| \\le R \\le 25 + 20\\), তাই \\(5 \\le R \\le 45\\)। \\(0 < 5\\) হওয়ায় লব্ধির মান কখনোই শূন্য হতে পারে না — বিকল্প (A)।"
    },
    {
      "answer": 0,
      "n": 6,
      "notes": "",
      "options": [
        "17 km/h",
        "10 km/h",
        "14 km/h",
        "20 km/h",
        "7 km/h"
      ],
      "q_bn": "(ডোনাল্ড একটি সোজা রাস্তা ধরে 70 km/h বেগে ভাঙাচোরা একটি পিকআপ ট্রাক চালান, এবং 8.4 km দূরত্ব অতিক্রম করার পর ট্রাকের পেট্রোল ফুরিয়ে যাওয়ায় ট্রাকটি থেমে যায়। পরবর্তী 30 মিনিটে ডোনাল্ড ঐ রাস্তা ধরে আরও 2.0 km দূরে একটি পেট্রোল স্টেশনে হেঁটে যান। তাঁর ট্রাক চালানোর শুরু থেকে স্টেশনে তাঁর আগমন পর্যন্ত অতিবাহিত সময়ের মধ্যে তাঁর গড় বেগ কত?)",
      "q_en": "Donald drove a beat-up pickup truck along a straight road for 8.4 km at 70 km/h, at which point the truck runs out of gasoline and stopped. Over the next 30 min, Donald walked another 2.0 km farther along the road to a gasoline station. What is his average velocity from the beginning of his drive to his arrival at the station?",
      "verifiedAgainstSolution": true,
      "why": "ট্রাক চালানোর সময় \\(t_1 = \\frac{8.4}{70} = 0.12\\ \\text{h}\\), হাঁটার সময় \\(t_2 = 30\\ \\text{min} = 0.50\\ \\text{h}\\); মোট সময় \\(0.62\\ \\text{h}\\), মোট সরণ \\(8.4 + 2.0 = 10.4\\ \\text{km}\\)। গড় বেগ \\(v_{\\text{avg}} = \\frac{10.4}{0.62} \\approx 16.77 \\approx 17\\ \\text{km/h}\\) — বিকল্প (A)।"
    },
    {
      "answer": 1,
      "n": 7,
      "notes": "",
      "options": [
        "The total momentum in the \\(x\\) direction after the collision equals the initial momentum of ball 1. (সংঘর্ষের পর \\(x\\) বরাবর বস্তুদ্বয়ের মোট ভরবেগ বল ১ এর আদি ভরবেগের সমান।)",
        "The total kinetic energy after the collision equals the initial kinetic energy of ball 1. (সংঘর্ষের পরে বস্তুদ্বয়ের মোট গতিশক্তি বল ১ এর আদি গতিশক্তির সমান।)",
        "The momentum of the two balls in the \\(y\\) direction after the collision adds to zero. (সংঘর্ষের পর \\(y\\) বরাবর বস্তুদ্বয়ের মোট ভরবেগের যোগফল শূন্য।)",
        "The speed of the center of mass of the two balls after the collision is equal to half the initial speed of ball 1. (সংঘর্ষের পর বস্তুদ্বয়ের ভরকেন্দ্রের বেগ বল ১ এর আদি বেগের অর্ধেক।)",
        "The balls cannot both be at rest after the collision. (সংঘর্ষের পর উভয় বস্তু স্থির থাকতে পারবে না।)"
      ],
      "q_bn": "(বল ১ ধনাত্মক \\(x\\) দিকে অগ্রসর হয়ে অপর একটি সমান ভরের স্থির বল ২ কে আঘাত করে। নিম্নলিখিত কোনটি ছাড়া বাকিগুলো সংঘর্ষের পর অবশ্যই সত্য হবে?)",
      "q_en": "Ball 1 traveling in the positive \\(x\\) direction strikes an equally massive ball 2 that is originally at rest. With the exception of which of the following must all the rest be true after the collision?",
      "verifiedAgainstSolution": true,
      "why": "বাহ্যিক বলের অনুপস্থিতিতে যেকোনো সংঘর্ষে মোট রৈখিক ভরবেগ সংরক্ষিত থাকে, তাই (A), (C) ও (D) সর্বদাই সত্য; মোট আদি ভরবেগ \\(mv_1 \\ne 0\\) হওয়ায় (E)-ও সর্বদা সত্য। কিন্তু মোট গতিশক্তি কেবল সম্পূর্ণ স্থিতিস্থাপক সংঘর্ষেই সংরক্ষিত হয় — অস্থিতিস্থাপক সংঘর্ষে তা হ্রাস পায়, তাই (B) অবশ্যই সত্য হবে এমন কোনো নিশ্চয়তা নেই।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q8-fig.png",
      "n": 8,
      "notes": "চিত্রটি (পেঙ্গুইন) প্রশ্নপত্র থেকে নেওয়া হয়েছে। (E) বিকল্পে ইংরেজি অংশে 5 m/s² এবং বাংলা অংশে 1 m/s² ছাপা হয়েছে — প্রশ্নপত্রে যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "The elevator was moving upward with a constant speed of 5 m/s. (লিফটটি উপরের দিকে 5 m/s সমদ্রুতিতে গতিশীল ছিল।)",
        "The elevator was moving downward with a constant speed of 5 m/s. (লিফটটি নিচের দিকে 5 m/s সমদ্রুতিতে গতিশীল ছিল।)",
        "The elevator was accelerating upward at 1 m/s². (লিফটটি উপরের দিকে 1 m/s² হারে ত্বরিত ছিল।)",
        "The elevator was accelerating upward at 5 m/s². (লিফটটি উপরের দিকে 5 m/s² হারে ত্বরিত ছিল।)",
        "The elevator was accelerating downward at 5 m/s². (লিফটটি নীচের দিকে 1 m/s² হারে ত্বরিত ছিল।)"
      ],
      "q_bn": "(একটি পেঙ্গুইনের ওজন 50 N। একদিন সে একটি লিফটের প্ল্যাটফর্ম স্কেলে দাঁড়িয়ে ছিল এবং প্ল্যাটফর্ম স্কেল থেকে দেখতে পেল যে 55 N এর একটি অভিলম্বিক প্রতিক্রিয়া বল তার পায়ের ওপর কাজ করছে। নিচের কোনটি সত্য? ধরে নাও \\(g = 10\\ \\text{m/s}^2\\))",
      "q_en": "A penguin weighs 50 N. One day he was standing on a platform scale in an elevator and found from the platform scale that a normal force of 55 N was acting on his feet. Which of the following is true? Assume that \\(g = 10\\ \\text{m/s}^2\\).",
      "verifiedAgainstSolution": true,
      "why": "পেঙ্গুইনের ভর \\(m = \\frac{W}{g} = \\frac{50}{10} = 5\\ \\text{kg}\\); উল্লম্ব গতির সমীকরণ \\(N - mg = ma\\) থেকে \\(55 - 50 = 5a\\), অর্থাৎ \\(a = +1\\ \\text{m/s}^2\\) — লিফটটি \\(1\\ \\text{m/s}^2\\) ত্বরণে উপরের দিকে ত্বরান্বিত হচ্ছে, বিকল্প (C)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q9-fig.png",
      "n": 9,
      "notes": "চিত্রটি (ব্যাস D-এর গোলকের উপর পুঁতি) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(v = \\sqrt{2gD}\\)",
        "\\(v = \\sqrt{4gD/5}\\)",
        "\\(v = \\sqrt{2gD/3}\\)",
        "\\(v = \\sqrt{gD/2}\\)",
        "\\(v = \\sqrt{gD/3}\\)"
      ],
      "q_bn": "(চিত্রানুযায়ী \\(D\\) ব্যাসের একটি ঘর্ষণহীন কাঁচের গোলকের উপরে একটি ছোট পুঁতি স্থাপন করা হয়েছে। পুঁতিটিকে একটি হালকা ধাক্কা দেওয়া হয় এবং গোলক বরাবর নিচের দিকে পিছলে যেতে শুরু করে। পুঁতিটি যে বিন্দুতে গোলকটি থেকে আলাদা হয়ে যায়, সেই বিন্দুতে পুঁতির বেগ \\(v\\) নির্ণয় কর।)",
      "q_en": "A small bead is placed on the top of a frictionless glass sphere of diameter \\(D\\) as shown. The bead is given a slight push and starts sliding down along the sphere. Find the speed \\(v\\) of the bead at the point at which the bead leaves the sphere.",
      "verifiedAgainstSolution": true,
      "why": "গোলকের ব্যাসার্ধ \\(R = D/2\\); শীর্ষবিন্দু থেকে উল্লম্ব কোণ \\(\\theta\\) হলে শক্তির সংরক্ষণশীলতায় \\(v^2 = 2gR(1 - \\cos\\theta)\\); বিচ্ছিন্ন হওয়ার মুহূর্তে \\(N = 0\\) হওয়ায় \\(mg\\cos\\theta = \\frac{mv^2}{R} = 2mg(1-\\cos\\theta)\\), অর্থাৎ \\(\\cos\\theta = \\frac{2}{3}\\)। তাই \\(v = \\sqrt{2gR\\left(1-\\frac{2}{3}\\right)} = \\sqrt{\\frac{2}{3}gR} = \\sqrt{\\frac{gD}{3}}\\) — বিকল্প (E)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q10-fig.png",
      "n": 10,
      "notes": "চিত্রটি (স্ল্যাবের উপর গোলক) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "begin spinning clockwise while its center of mass accelerates to the right. (ঘড়ির কাঁটার দিকে ঘুরতে শুরু করবে এবং এর ভরকেন্দ্রের ত্বরণ হবে ডানদিকে।)",
        "begin spinning counterclockwise while its center of mass accelerates to the left. (ঘড়ির কাঁটার বিপরীত দিকে ঘুরতে শুরু করবে এবং এর ভরকেন্দ্রের ত্বরণ হবে বামদিকে।)",
        "begin spinning clockwise while its center of mass accelerates to the left. (ঘড়ির কাঁটার দিকে ঘুরতে শুরু করবে এবং এর ভরকেন্দ্রের ত্বরণ হবে বামদিকে।)",
        "begin spinning counterclockwise while its center of mass accelerates to the right. (ঘড়ির কাঁটার বিপরীত দিকে ঘুরতে শুরু করবে এবং এর ভরকেন্দ্রের ত্বরণ ডানদিকে হবে।)",
        "not spin, while its center of mass accelerates to the right. (ঘুরবে না, যখন কিনা এর ভর কেন্দ্র ডানদিকে ত্বরান্বিত হয়।)"
      ],
      "q_bn": "(একটি আয়তক্ষেত্রাকার স্ল্যাব একটি ঘর্ষণহীন পৃষ্ঠের উপর স্থাপিত। স্ল্যাবের উপর একটি গোলক স্থাপিত। গোলক এবং স্ল্যাবের মধ্যে পর্যাপ্ত ঘর্ষণ রয়েছে যাতে করে গোলকটি স্ল্যাবের সাপেক্ষে পিছলে যায় না। স্ল্যাব এবং গোলক উভয়ই প্রাথমিকভাবে স্থির ছিল এমন সময়ে ডান অভিমুখে একটি বল স্ল্যাবের ওপর প্রয়োগ করা হয়। গোলকটি তারপর …)",
      "q_en": "A rectangular slab sits on a frictionless surface. A sphere sits on the slab. There is sufficient friction between the sphere and the slab such that the sphere will not slip relative to the slab. A force to the right is applied to the slab, with both the slab and the sphere initially at rest. The sphere will then …",
      "verifiedAgainstSolution": true,
      "why": "স্ল্যাব ডানদিকে ত্বরান্বিত হলে গোলকের স্পর্শবিন্দু স্ল্যাবের সাপেক্ষে পেছনে পিছলাতে চায়, তাই ঘর্ষণ বল \\(f_s\\) স্পর্শবিন্দুতে ডানদিকে প্রযুক্ত হয় — ভরকেন্দ্রের ত্বরণ ডানদিকে। ভরকেন্দ্রের সাপেক্ষে টর্ক \\(\\vec{\\tau} = \\vec{r} \\times \\vec{f}_s = (-R\\hat{j}) \\times (f_s\\hat{i}) = +Rf_s\\hat{k}\\), যা ঘড়ির কাঁটার বিপরীত দিকে ঘূর্ণন তৈরি করে — বিকল্প (D)।"
    },
    {
      "answer": 0,
      "n": 11,
      "notes": "",
      "options": [
        "\\([T]\\)",
        "\\([ML^{3/2}T]\\)",
        "\\([L^2T^{-1}]\\)",
        "\\(MT^{-4}\\)",
        "\\([T^{-1}]\\)"
      ],
      "q_bn": "(যদি \\(P\\), \\(\\rho\\) এবং \\(E\\) যথাক্রমে একটি বুদবুদের চাপ, ঘনত্ব এবং শক্তি হয়, তবে \\(P^{-5/6}\\rho^{1/2}E^{1/3}\\) রাশিটির মাত্রা কত?)",
      "q_en": "If \\(P\\), \\(\\rho\\) and \\(E\\) are the pressure, density and energy of a bubble, respectively, then what is the dimension of the quantity \\(P^{-5/6} \\rho^{1/2} E^{1/3}\\)?",
      "verifiedAgainstSolution": true,
      "why": "মৌলিক মাত্রা: \\([P] = ML^{-1}T^{-2}\\), \\([\\rho] = ML^{-3}\\), \\([E] = ML^2T^{-2}\\)। সূচক গণনায় M: \\(-\\frac{5}{6}+\\frac{1}{2}+\\frac{1}{3} = 0\\); L: \\(\\frac{5}{6}-\\frac{3}{2}+\\frac{2}{3} = 0\\); T: \\(\\frac{10}{6}-\\frac{2}{3} = 1\\)। তাই রাশিটির মাত্রা \\([T]\\) — বিকল্প (A)।"
    },
    {
      "answer": 0,
      "n": 12,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি বেগুনি রঙে ছাপা হয়েছে; রঙ উত্তর-সংকেত নয় — উত্তরটি সমাধানের হিসাব ও স্বতন্ত্র সমাধানে যাচাই করা হয়েছে।",
      "options": [
        "6.4 s",
        "7.6 s",
        "245/38 s",
        "245/32 s",
        "2/3 s"
      ],
      "q_bn": "(রেল লাইনের ঠিক পাশে দাঁড়িয়ে থাকা ব্যক্তির দিকে একটি ট্রেন \\(v = 108\\) km/h বেগে এগিয়ে যাচ্ছে। ট্রেনটি 7.0 s ধরে হুইসেল বাজাল। এই ব্যক্তি কতক্ষণ ধরে হুইসেল শুনবে? ধর, হুইসেল শেষ না হওয়া পর্যন্ত ট্রেনটি ব্যক্তির কাছে পৌঁছায় না বা তাকে অতিক্রম করে না। বাতাসে শব্দের গতি 350 m/s।)",
      "q_en": "A train is moving at a speed of \\(v = 108\\) km/h toward a person standing just next to the rails. The train blows a whistle for 7.0 s. What is the time duration for which the whistle is heard by this person? Assume that the train does not reach or cross the person until the end of the whistle. Speed of sound in air is 350 m/s",
      "verifiedAgainstSolution": true,
      "why": "ট্রেনের বেগ \\(v_s = 108\\ \\text{km/h} = 30\\ \\text{m/s}\\), শব্দের দ্রুতি \\(v = 350\\ \\text{m/s}\\), হুইসেলের স্থায়িত্ব \\(T_0 = 7.0\\ \\text{s}\\)। ডপলার ক্রিয়ায় শোনার সময়কাল \\(\\Delta t = T_0\\left(1 - \\frac{v_s}{v}\\right) = 7.0 \\times \\frac{350-30}{350} = 7.0 \\times \\frac{32}{35} = 6.4\\ \\text{s}\\) — বিকল্প (A)।"
    },
    {
      "answer": 4,
      "n": 13,
      "notes": "",
      "options": [
        "both remain the same. (উভয়ই অপরিবর্তিত থাকবে)",
        "increases, and remains the same. (বৃদ্ধি পাবে এবং অপরিবর্তিত থাকবে)",
        "decreases, and increases. (হ্রাস পাবে এবং বৃদ্ধি পাবে)",
        "decreases, and remains the same. (হ্রাস পাবে এবং অপরিবর্তিত থাকবে)",
        "remains the same, and increases. (অপরিবর্তিত থাকবে এবং বাড়বে)"
      ],
      "q_bn": "(স্থির অবস্থায় থাকা একটি বলকে একটি আনত তলের উপর থেকে ছেড়ে দেয়া হলো, এবং সেটি তখন তলের ওপর দিয়ে স্থিতিস্থাপকভাবে বাউন্স করে পড়তে থাকে। বলটি যখন আনত তল বরাবর নিচের দিকে অগ্রসর হতে থাকে, তখন পর পর দুটি বাউন্সের মধ্যকার সময় এবং দূরত্ব যথাক্রমে …)",
      "q_en": "A ball is released from rest atop an inclined plane and bounces elastically down the plane. As the ball progresses down the plane, the time and the distance between each collision will …",
      "verifiedAgainstSolution": true,
      "why": "লম্ব দিকে অভিকর্ষজ ত্বরণ \\(g\\cos\\theta\\) ধ্রুব এবং স্থিতিস্থাপক বাউন্সে লম্ব বেগের মান অপরিবর্তিত থাকে, তাই বাউন্সদ্বয়ের মধ্যবর্তী সময় \\(\\Delta t = \\frac{2|v_y|}{g\\cos\\theta}\\) প্রতিবার একই থাকে। সমান্তরাল দিকে \\(g\\sin\\theta\\) ত্বরণ থাকায় প্রতি সমান সময় ব্যবধানে বলের নিচের দিকের সরণ বাড়ে — সময় ব্যবধান একই থাকে, কিন্তু বাউন্সগুলোর মধ্যবর্তী দূরত্ব বৃদ্ধি পায় — বিকল্প (E)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q14-fig.png",
      "n": 14,
      "notes": "চিত্রটি (ঘনকের ধার বরাবর বাঁকানো তার) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "parallel to the x axis. (x অক্ষের সমান্তরাল)",
        "parallel to the y axis. (y অক্ষের সমান্তরাল)",
        "parallel to the z axis. (z অক্ষের সমান্তরাল)",
        "in the xy-plane, at 45° with the x-axis (xy-তলে, x-অক্ষের সাথে 45° কোণে)",
        "undefined, because the field will be zero (অসংজ্ঞায়িত, কারণ চৌম্বক ক্ষেত্রের প্রাবল্য শূন্য হবে)"
      ],
      "q_bn": "(নিচে দেখানো আকৃতিতে একটি তড়িৎ বহনকারী তারকে বাঁকানো হয়। তড়িৎ প্রবাহের দিক চিত্রটিতে দেখানো আছে। ঘনক আকৃতিটির কেন্দ্র P-তে চৌম্বক ক্ষেত্রের দিক হবে …)",
      "q_en": "A current carrying wire is bent into the shape shown in the figure. The direction of current is shown in the figure. The direction of the magnetic field at the center P of the cubical shape will be …",
      "verifiedAgainstSolution": true,
      "why": "বায়ো-সাভার্ট সূত্রে উপরের অর্ধাংশের (\\(z > 0\\)) ও নিচের অর্ধাংশের (\\(z < 0\\)) কারেন্ট উপাংশগুলোর প্রতিসাম্যে \\(z\\)-অক্ষ বরাবর চৌম্বক ক্ষেত্রের উপাংশগুলো পরস্পরকে প্রশমিত করে (\\(B_z = 0\\)) — লব্ধি ক্ষেত্র সম্পূর্ণরূপে \\(xy\\)-তলে থাকে। তারের বিন্যাস \\(x\\) ও \\(y\\) অক্ষদ্বয়ের প্রতি সমমিতভাবে বিন্যস্ত থাকায় কেন্দ্র P-তে \\(B_x = B_y\\), তাই লব্ধি ক্ষেত্র \\(x\\)-অক্ষের সাথে \\(\\theta = \\arctan(B_y/B_x) = \\arctan(1) = 45^\\circ\\) কোণ উৎপন্ন করে — বিকল্প (D)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q15-fig.png",
      "n": 15,
      "notes": "চিত্রটি (অবতল দর্পণ, ফোকাস F ও বস্তু O) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "I",
        "II",
        "III",
        "IV",
        "V"
      ],
      "q_bn": "(পাশের চিত্রটিতে একটি গোলীয় অবতল দর্পণ দেখানো হয়েছে, যেখানে এর ফোকাস বিন্দু \\(F\\) এবং একটি লক্ষ্যবস্তুর অবস্থান \\(O\\) নির্দেশিত আছে। কোন বিন্দুতে বস্তুটির প্রতিবিম্ব গঠিত হবে?)",
      "q_en": "A spherical concave mirror is shown in the adjacent figure, with its focal point \\(F\\) and the location of an object \\(O\\) indicated. At which point will the image be located?",
      "verifiedAgainstSolution": true,
      "why": "চিত্রে বস্তুটি অবতল দর্পণের মেরু ও ফোকাস \\(F\\)-এর মাঝখানে। এই অবস্থানে প্রতিফলিত রশ্মিগুলো বাস্তবে সামনে মিলিত হয় না; তারা অপসারী হয়। প্রতিফলিত রশ্মিগুলোকে দর্পণের পেছনে পিছনদিকে বাড়ালে তাদের বর্ধিত অংশ একটি বিন্দুতে মিলিত হয় — প্রতিবিম্বটি অবাস্তব, সোজা ও বিবর্ধিত, এবং দর্পণের পেছনের সেই অবস্থানই চিহ্নিত বিন্দু V — বিকল্প (E)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q16-fig.png",
      "n": 16,
      "notes": "চিত্রটি (তিনটি কেন্দ্রীয় বলের গতিপথ I, II, III) প্রশ্নপত্র থেকে নেওয়া হয়েছে। (D) বিকল্পে ইংরেজি অংশে 'II' এবং বাংলা অংশে 'I' ছাপা হয়েছে — প্রশ্নপত্রে যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "I represents the trajectory of Halley's Comet and II, of the alpha particle. (I হ্যালির ধূমকেতুর গতিপথ এবং II আলফা কণার গতিপথ নির্দেশ করে।)",
        "I represents the trajectory of Halley's Comet and III, of the alpha particle. (I হ্যালির ধূমকেতুর গতিপথ এবং III আলফা কণার গতিপথ নির্দেশ করে।)",
        "II represents the trajectory of Halley's Comet and III, of the alpha particle. (II হ্যালির ধূমকেতুর গতিপথ এবং III আলফা কণার গতিপথ নির্দেশ করে।)",
        "III represents the trajectory of Halley's Comet and II, of the alpha particle. (III হ্যালির ধূমকেতুর গতিপথ এবং I আলফা কণার গতিপথ নির্দেশ করে।)",
        "II represents both the trajectories. (II দু'টো গতিপথই নির্দেশ করে।)"
      ],
      "q_bn": "((1) সূর্যের কাছাকাছি হ্যালির ধূমকেতু এবং (2) একটি নিউক্লিয়াস দ্বারা বিক্ষিপ্ত একটি আলফা কণা — এই দুইয়ের গতিপথ বিবেচনা কর। নীচের চিত্রগুলোতে বিন্দু দিয়ে সূর্য/নিউক্লিয়াসকে বোঝানো হয়েছে, এবং তীরযুক্ত বক্ররেখা দিয়ে ধূমকেতুর/আলফা কণার গতিপথকে বোঝানো হয়েছে। এই দুই গতিপথ সম্পর্কে সঠিক বিবৃতি হলো …)",
      "q_en": "Consider the paths of (1) Halley's Comet near the sun, and (2) an alpha particle scattered by a nucleus. In the figures shown in the diagram, the dots represent the Sun/nucleus, and the curves with arrows mark the paths of the comet/alpha particle schematically. The correct statement about the trajectories is …",
      "verifiedAgainstSolution": true,
      "why": "কেন্দ্রীয় বলের ক্ষেত্রে বলের দিক কেন্দ্রের সঙ্গে কণার অবস্থান-রেখা বরাবর হয়। সূর্যের মহাকর্ষীয় বল আকর্ষণধর্মী, তাই ধূমকেতুর বেগের দিক ক্রমে সূর্যের দিকে বাঁকে — আকর্ষণধর্মী পথ II হ্যালির ধূমকেতুর। বিপরীতে, ধনাত্মক নিউক্লিয়াস ও ধনাত্মক আলফা কণার মধ্যে কুলম্ব বল বিকর্ষণধর্মী; আলফা কণার পথ নিউক্লিয়াস থেকে দূরে বেঁকে যায় — বিকর্ষণধর্মী পথ III আলফা কণার (I সর্পিল পথ কোনো কেপলার কক্ষপথ নয়) — বিকল্প (C)।"
    },
    {
      "answer": 3,
      "n": 17,
      "notes": "",
      "options": [
        "650 N",
        "400 N",
        "588 N",
        "768 N",
        "880 N"
      ],
      "q_bn": "(60 kg ভরের একজন লোক একটি লিফটে আছে। যখন লিফট \\(3\\ \\text{m/s}^2\\) ত্বরণে উপরের দিকে ওঠে, তখন লিফটের মেঝে লোকটির উপর কত বল প্রয়োগ করে?)",
      "q_en": "A man whose mass is 60 kg is in an elevator. What is the force the floor exerts on the man when the elevator goes up and accelerates at \\(3\\ \\text{m/s}^2\\)?",
      "verifiedAgainstSolution": true,
      "why": "লোকটির ভর \\(m = 60\\ \\text{kg}\\), লিফটের ঊর্ধ্বমুখী ত্বরণ \\(a = 3\\ \\text{m/s}^2\\), অভিকর্ষজ ত্বরণ \\(g = 9.8\\ \\text{m/s}^2\\)। মেঝে কর্তৃক প্রযুক্ত প্রতিক্রিয়া বল \\(N\\): \\(N - mg = ma \\Rightarrow N = m(g + a) = 60 \\times (9.8 + 3) = 60 \\times 12.8 = 768\\ \\text{N}\\) — বিকল্প (D)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q18-fig.png",
      "n": 18,
      "notes": "চিত্রটি (বল বনাম সময় লেখচিত্র) প্রশ্নপত্র থেকে নেওয়া হয়েছে। প্রশ্নপত্রে (A) বিকল্পের অক্ষরটি বেগুনি রঙে ছাপা হয়েছে; এটি উত্তর-সংকেত নয় — উত্তরটি সমাধানের ক্ষেত্রফল-হিসাব ও স্বতন্ত্র সমাধানে যাচাই করা হয়েছে।",
      "options": [
        "0 m/s",
        "0.5 m/s",
        "1.0 m/s",
        "1.5 m/s",
        "2.0 m/s"
      ],
      "q_bn": "(\\(m = 25\\) kg ভরের একটি সুটকেসকে একটি পরিবাহক বেল্ট \\(v = 1.5\\) m/s বেগে সামনের দিকে নিয়ে যায়, কিন্তু ত্রুটিপূর্ণ নিয়ন্ত্রণ ইউনিটের কারণে, \\(t = 0\\) s সময়ে বৈদ্যুতিক মোটরটি অনিয়মিত আচরণ শুরু করে এবং সময়ের পরিবর্তনের সাথে সুটকেসের ওপর লেখচিত্র অনুযায়ী সামনের দিকে বল প্রয়োগ করে। \\(t = 6\\) s সময়ে সুটকেসের বেগের মান কত?)",
      "q_en": "A conveyor belt transports a suitcase of mass \\(m = 25\\) kg at a velocity of \\(v = 1.5\\) m/s forward, when suddenly at \\(t = 0\\) s, due to a faulty control unit, the electric motor behaves erratic and as a function of time provides the following force on the suitcase along the forward direction. What is the magnitude of the velocity of the suitcase at \\(t = 6\\) s?",
      "verifiedAgainstSolution": true,
      "why": "ভরবেগ-ঘাত উপপাদ্যে \\(J = \\int_0^6 F(t)\\,dt = m(v_f - v_i)\\)। \\(F\\)–\\(t\\) লেখচিত্রের ক্ষেত্রফল: ধনাত্মক অংশ \\(A_+ = \\frac{2+1}{2} \\times 75 = +112.5\\ \\text{N} \\cdot \\text{s}\\); ঋণাত্মক অংশ \\(A_- = \\frac{4+1}{2} \\times (-50) = -125\\ \\text{N} \\cdot \\text{s}\\)। মোট ঘাত \\(J = 112.5 - 125 = -12.5\\ \\text{N} \\cdot \\text{s}\\), তাই \\(\\Delta v = \\frac{J}{m} = \\frac{-12.5}{25} = -0.5\\ \\text{m/s}\\) এবং \\(v_f = 1.5 - 0.5 = 1.0\\ \\text{m/s}\\) — বিকল্প (C)।"
    },
    {
      "answer": 4,
      "n": 19,
      "notes": "",
      "options": [
        "Both the balls move toward east. (উভয় বল পূর্বদিকে গতিশীল হয়।)",
        "The 3.0 kg ball moves toward west at 15 m/s. (3.0 kg ভরের বলটি 15 m/s বেগে পশ্চিম দিকে গতিশীল হয়।)",
        "The 2.0 kg ball moves toward north at 10 m/s. (2.0 kg ভরের বলটি 10 m/s বেগে উত্তর দিকে গতিশীল হয়।)",
        "The 3.0 kg ball is at rest. (3.0 kg ভরের বলটি স্থির থাকে।)",
        "The 2.0 kg ball moves toward south at 15 m/s. (2.0 kg ভরের বলটি 15 m/s বেগে দক্ষিণ দিকে গতিশীল হয়।)"
      ],
      "q_bn": "(10 m/s বেগে পূর্বদিকে গতিশীল 3.0 kg ভরের একটি বল, 15 m/s বেগে পশ্চিম দিকে গতিশীল 2.0 kg ভরের আরেকটি বলের সাথে স্থিতিস্থাপকভাবে সংঘর্ষ করে। সংঘর্ষের পর নিচের কোন বিবৃতিটি সত্য হতে পারে?)",
      "q_en": "A 3.0 kg ball moving at 10 m/s east collides elastically with a 2.0 kg ball moving 15 m/s west. Which of the following statements could be true after the collision?",
      "verifiedAgainstSolution": true,
      "why": "মোট প্রাথমিক ভরবেগ (পূর্বদিককে ধনাত্মক ধরে) \\(P_{\\text{total}} = (3.0)(+10) + (2.0)(-15) = 30 - 30 = 0\\) — ল্যাবরেটরি ফ্রেমটিই ভরকেন্দ্র ফ্রেম। মোট প্রাথমিক গতিশক্তি \\(K_i = \\frac{1}{2}(3.0)(10)^2 + \\frac{1}{2}(2.0)(15)^2 = 150 + 225 = 375\\ \\text{J}\\)। স্থিতিস্থাপক সংঘর্ষের পর \\(|\\vec{p}_1'| = |\\vec{p}_2'| = p'\\) এবং \\(\\frac{p'^2}{2(3.0)} + \\frac{p'^2}{2(2.0)} = 375\\) থেকে \\(p' = 30\\ \\text{kg} \\cdot \\text{m/s}\\); তাই \\(v_1' = 10\\ \\text{m/s}\\), \\(v_2' = 15\\ \\text{m/s}\\)। দ্বিমাত্রিক সংঘর্ষে বল ২ দক্ষিণ দিকে 15 m/s দ্রুতিতে এবং বল ১ উত্তর দিকে 10 m/s দ্রুতিতে ছিটকে যেতে পারে — ভরবেগ শূন্য ও গতিশক্তি 375 J সম্পূর্ণ সংরক্ষিত থাকে — বিকল্প (E)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set4-q20-fig.png",
      "n": 20,
      "notes": "চিত্রটি (H উচ্চতার ব্লক, h গভীরতায় নিমজ্জিত) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "4.5 cm",
        "4.0 cm",
        "3.7 cm",
        "3.6 cm",
        "3.5 cm"
      ],
      "q_bn": "(চিত্র অনুযায়ী, \\(\\rho = 800\\ \\text{kg} \\cdot \\text{m}^{-3}\\) ঘনত্বের একটি ব্লক \\(\\rho_f = 1200\\ \\text{kg} \\cdot \\text{m}^{-3}\\) ঘনত্বের একটি তরলে ভেসে আছে। ব্লকের উচ্চতা \\(H = 6.0\\) cm; ব্লকটির গভীরতার কতখানি পরিমাণ \\(h\\) নিমজ্জিত থাকে?)",
      "q_en": "A block of density \\(\\rho = 800\\ \\text{kg} \\cdot \\text{m}^{-3}\\) floats in a fluid of density \\(\\rho_f = 1200\\ \\text{kg} \\cdot \\text{m}^{-3}\\), as shown in the figure. The block has a height \\(H = 6.0\\) cm; by what depth \\(h\\) is the block submerged?",
      "verifiedAgainstSolution": true,
      "why": "ভাসমান অবস্থায় ব্লকের ওজন অপসারিত তরলের ওজনের সমান: \\(AH\\rho g = Ah\\rho_f g\\), তাই \\(h = \\frac{\\rho}{\\rho_f}H = \\frac{800}{1200} \\times 6.0\\ \\text{cm} = \\frac{2}{3} \\times 6.0\\ \\text{cm} = 4.0\\ \\text{cm}\\) — বিকল্প (B)।"
    }
  ],
  "set": "bdpho-15b-regional-set4",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795240924_Set-4%20Details%20Solution%202025-Cat-B.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Sylhet regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). The solution PDF's option lists match the question paper's option lists in order and in English content for all 20 questions (the solution restates some options in English only; the Bengali parentheticals are transcribed from the question paper), so each answer was verified by matching the solution's marked answer text to the paper's option and independently re-solved. Q1 (circuit), Q2 (rod), Q3 (projectile paths), Q8 (penguin), Q9 (bead on sphere), Q10 (sphere on slab), Q14 (cubical wire), Q15 (concave mirror), Q16 (trajectories), Q18 (F-t graph) and Q20 (floating block) have figures cropped from the question PDF. All 20 questions have 5 options. EXCEPTION - Q1: the official solution marks (A) 2 volt, but the printed figure draws all three batteries with the long (positive) plate toward the B-side junction, so Millman/nodal analysis of the figure as printed gives V_A - V_B = -2 volt (B); the figure-based answer is recorded with verifiedAgainstSolution false and the full caveat in Q1's notes and why. Note: in the question PDF the (A) option letter of Q12 and Q18 is printed in purple - this is not an answer key (the answers were verified by the solution's working and independent re-solving); flagged in the affected questions' notes. Print quirks, transcribed exactly as printed: Q8 (E) gives 5 m/s² in English but 1 m/s² in Bengali; Q16 (D) gives 'II' in English but 'I' in Bengali.",
  "title": "15th BdPhO (2025) — Category B, Regional Round, Question Set 4"
},
  "15|B|regional|4": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149305_Cat-B%20Set-5.pdf",
  "questions": [
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q1-fig.png",
      "n": 1,
      "notes": "প্রশ্নপত্রে বিকল্পগুলো আলাদা (A)–(E) সারি হিসেবে ছাপা নেই — পাঁচটি গ্রাফই বিকল্প; সমাধানপত্রে এগুলো 'Graph (a)'–'Graph (e)' হিসেবে তালিকাভুক্ত। চিত্রটিতে পাঁচটি গ্রাফই আছে।",
      "options": [
        "Graph (a)",
        "Graph (b)",
        "Graph (c)",
        "Graph (d)",
        "Graph (e)"
      ],
      "q_bn": "একটি গাড়ি \\(x\\)-অক্ষ বরাবর ক্রমবর্ধমান গতিতে চালানো হচ্ছে। এটি জানা নেই যে গাড়িটি বাম দিকে নাকি ডান দিকে যাচ্ছে। নিচের কোন গ্রাফটি গাড়ির গতিবিধিকে সবচেয়ে ভালোভাবে উপস্থাপন করে?",
      "q_en": "A car is being driven along the x-axis with increasing speed. It is not known whether the direction is to the left or the right. Which of the following graphs best represents the car's motion?",
      "verifiedAgainstSolution": true,
      "why": "অবস্থান বনাম সময় (\\(x\\) বনাম \\(t\\)) লেখচিত্রের স্পর্শকের ঢালের মানই বস্তুর দ্রুতি: \\(\\text{Speed} = \\left|\\frac{dx}{dt}\\right|\\)। ক্রমবর্ধমান দ্রুতির ক্ষেত্রে সময়ের সাথে সাথে ঢালের মান ক্রমাগত বাড়তে হবে, অর্থাৎ লেখচিত্রটি ক্রমশ খাড়া হতে হবে। গ্রাফ (a): শুরুতে কম ঢালু কিন্তু সময়ের সাথে সাথে ক্রমশ অধিকতর খাড়া নিম্নমুখী হচ্ছে, অর্থাৎ \\(\\left|\\frac{dx}{dt}\\right|\\) ক্রমাগত বাড়ছে — বাম দিকে ক্রমবর্ধমান গতিতে চলমান গাড়ির নির্দেশক। গ্রাফ (b) ও (e) সরলরেখা, অর্থাৎ ধ্রুব দ্রুতি; গ্রাফ (c) ও (d) সময়ের সাথে সাথে সমতল হয়ে আসছে, অর্থাৎ দ্রুতি হ্রাস পাচ্ছে।"
    },
    {
      "answer": 2,
      "n": 2,
      "notes": "",
      "options": [
        "0",
        "18",
        "37",
        "64",
        "100"
      ],
      "q_bn": "২০ এবং ৪০ একক দৈর্ঘ্যের ভেক্টর যোগ করা হচ্ছে। নিচের কোনটি সম্ভাব্য লব্ধির মান হতে পারে?",
      "q_en": "Vectors of lengths 20 and 40 units are being added. Which of the following choices could be a possible resultant magnitude?",
      "verifiedAgainstSolution": true,
      "why": "দুটি ভেক্টরের লব্ধির সর্বনিম্ন মান ঘটে যখন তারা বিপরীতমুখী, আর সর্বোচ্চ মান ঘটে যখন তারা একই দিকে থাকে: \\(|B - A| \\le R \\le B + A\\)। এখানে \\(|40 - 20| \\le R \\le 40 + 20\\), অর্থাৎ \\(20 \\le R \\le 60\\)। বিকল্পগুলোর মধ্যে শুধু 37 এই সীমার ভেতরে; অন্যগুলো হয় সর্বনিম্নের চেয়ে ছোট, নয় সর্বোচ্চের চেয়ে বড়।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q3-fig.png",
      "n": 3,
      "notes": "প্রশ্নপত্রে এই প্রশ্নের মাত্র ৪টি বিকল্প (A)–(D)। চিত্রটিতে তিনটি গতিপথ (a), (b), (c) ও সর্বোচ্চ উচ্চতা \\(h\\) দেখানো হয়েছে।",
      "options": [
        "(a)",
        "(b)",
        "(c)",
        "all the same time"
      ],
      "q_bn": "নিম্নের চিত্রে প্রদত্ত তিনটি কিকের মধ্যে কোনটি সবচেয়ে বেশি সময় বাতাসে থাকে? তারা সকলেই একই সর্বাধিক উচ্চতা \\(h\\)-এ পৌঁছায়। বায়ুর প্রতিরোধ উপেক্ষা কর।",
      "q_en": "Which of the three kicks in the following figure is in the air for the longest time? They all reach the same maximum height h. Ignore air resistance.",
      "verifiedAgainstSolution": true,
      "why": "বায়ুর বাধা না থাকলে প্রাসের উল্লম্ব গতি স্বাধীনভাবে চলে। সর্বোচ্চ উচ্চতা \\(h = \\frac{v_{0y}^2}{2g}\\) থেকে \\(v_{0y} = \\sqrt{2gh}\\)। আরোহণ ও অবতরণে সমান সময় লাগায় মোট উড্ডয়নকাল \\(T = \\frac{2v_{0y}}{g} = 2\\sqrt{\\frac{2h}{g}}\\) — কেবল \\(h\\)-এর উপর নির্ভর করে। তিনটি কিকের সর্বোচ্চ উচ্চতা একই, তাই তাদের \\(v_{0y}\\) এবং মোট উড্ডয়নকালও একই; অনুভূমিক পাল্লা এখানে প্রাসঙ্গিক নয়।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q4-fig.png",
      "n": 4,
      "notes": "চিত্রটিতে (বাক্স, দেয়াল, \\(\\vec{F}\\), \\(\\vec{F}_N\\), \\(\\vec{F}_{fr}\\), \\(m\\vec{g}\\)) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "100 N",
        "80 N",
        "50 N",
        "20 N",
        "8 N"
      ],
      "q_bn": "তুমি একটি বাক্সকে অমসৃণ দেয়ালের বিপরীতে চেপে ধরে রাখতে পারো (নিচের চিত্রে দেখানো হয়েছে) এবং জোরে অনুভূমিকভাবে চাপ প্রয়োগ করে এটিকে নিচে পিছলে পড়া থেকে রোধ করতে পারো। যদি স্থিতিক ঘর্ষণ গুণাঙ্ক \\(\\mu_s = 0.40\\) এবং বাক্সের ওজন \\(mg = 20\\ \\text{N}\\) হয়, তাহলে বাক্সটিকে নিচে পড়া থেকে বিরত রাখার জন্য প্রয়োজনীয় সর্বনিম্ন বল \\(F\\) কত?",
      "q_en": "You can hold a box against a rough wall (as shown in the following figure) and prevent it from slipping down by pressing hard horizontally. If \\(\\mu_s = 0.40\\) and \\(mg = 20\\ \\text{N}\\), what minimum force \\(F\\) will keep the box from falling?",
      "verifiedAgainstSolution": true,
      "why": "অনুভূমিক সাম্যাবস্থায় দেয়াল কর্তৃক প্রদত্ত অভিলম্ব প্রতিক্রিয়া বল \\(F_N = F\\)। দেয়াল এবং বাক্সের মধ্যে সর্বাধিক উপলব্ধ স্থিত ঘর্ষণ বল \\(f_{s,\\max} = \\mu_s F_N = \\mu_s F\\)। বাক্সটিকে পিছলে পড়া থেকে রোধ করতে উল্লম্ব ঘর্ষণ বলকে ওজনের সমান হতে হবে: \\(f_s = mg \\le \\mu_s F\\), অর্থাৎ \\(F \\ge \\frac{mg}{\\mu_s} = \\frac{20\\ \\text{N}}{0.40} = 50\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 5,
      "notes": "",
      "options": [
        "is standing still. (স্থির অবস্থায় থাকবে।)",
        "is moving upward at constant velocity. (ধ্রুব গতিতে উপরে উঠছে।)",
        "is accelerating upward. (উপরে উঠতে ত্বরান্বিত হচ্ছে।)",
        "is moving downward at constant velocity. (ধ্রুব বেগে নিচে নেমে যাচ্ছে।)",
        "is accelerating downward. (নিচে নেমে আসতে ত্বরান্বিত হচ্ছে।)"
      ],
      "q_bn": "একজন ব্যক্তি একটি লিফটে একটি পাল্লায় দাঁড়িয়ে আছেন। তার আপাত ওজন সবচেয়ে বেশি হবে যখন লিফটটি",
      "q_en": "A person stands on a scale in an elevator. His apparent weight will be the greatest when the elevator …",
      "verifiedAgainstSolution": true,
      "why": "লিফটের স্কেল দ্বারা প্রদর্শিত আপাত ওজন হলো ব্যক্তির ওপর মেঝের অভিলম্ব প্রতিক্রিয়া বল \\(N\\): \\(N - mg = ma\\), অর্থাৎ \\(N = m(g + a)\\), যেখানে \\(a\\) ঊর্ধ্বমুখী ত্বরণ। স্থির থাকলে বা সমবেগে উঠলে/নামলে (\\(a = 0\\)): \\(N = mg\\); নিচে নামতে ত্বরান্বিত হলে (\\(a < 0\\)): \\(N = m(g - |a|) < mg\\); উপরে উঠতে ত্বরান্বিত হলে (\\(a > 0\\)): \\(N = m(g + a) > mg\\)। অতএব লিফটটি যখন ঊর্ধ্বমুখী ত্বরান্বিত হয় তখন আপাত ওজন সর্বাধিক হয়।"
    },
    {
      "answer": 0,
      "n": 6,
      "notes": "",
      "options": [
        "\\(s_{MS} = 1.52\\ s_{ES}\\)",
        "\\(s_{MS} = 3.04\\ s_{ES}\\)",
        "\\(s_{MS} = 4.56\\ s_{ES}\\)",
        "\\(s_{MS} = 0.76\\ s_{ES}\\)",
        "\\(s_{MS} = 0.66\\ s_{ES}\\)"
      ],
      "q_bn": "কেপলার লক্ষ্য করেছিলেন যে মঙ্গল গ্রহের বছর প্রায় ৬৮৭ পৃথিবীর দিন, যা (৬৮৭ ÷ ৩৬৫) = ১.৮৮ পৃথিবীর বছর সমান। পৃথিবী-সূর্য দূরত্ব (\\(s_{ES}\\)) কে রেফারেন্স হিসেবে ব্যবহার করে, মঙ্গল গ্রহের সূর্য থেকে গড় দূরত্ব (\\(s_{MS}\\)) নির্ণয় করুন।",
      "q_en": "Kepler observed that Mars' year is about 687 Earth days, which is equal to (687 ÷ 365) = 1.88 Earth years. Using the Earth-Sun distance (\\(s_{ES}\\)) as a reference, find the average distance of Mars from the Sun (\\(s_{MS}\\)).",
      "verifiedAgainstSolution": true,
      "why": "কেপলারের তৃতীয় সূত্র অনুসারে পর্যায়কালের বর্গ দূরত্বের ঘনের সমানুপাতিক: \\(\\left(\\frac{s_{MS}}{s_{ES}}\\right)^3 = \\left(\\frac{T_M}{T_E}\\right)^2\\)। \\(T_M/T_E = 1.88\\) দেওয়া আছে: \\(\\frac{s_{MS}}{s_{ES}} = (1.88)^{2/3} = (1.88^2)^{1/3} = (3.5344)^{1/3} \\approx 1.52\\), অর্থাৎ \\(s_{MS} = 1.52\\ s_{ES}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q7-fig.png",
      "n": 7,
      "notes": "চিত্রটিতে (টেবিল, চাকতি \\(M\\), ব্যাসার্ধ \\(R\\), ঝুলন্ত ভর \\(m\\)) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(\\left(\\frac{mgR}{M}\\right)^{1/2}\\)",
        "\\(\\left(\\frac{mgR}{M}\\right)^{1/3}\\)",
        "\\(\\left(\\frac{MgR}{m}\\right)^{-1/2}\\)",
        "\\(\\frac{mgR}{M}\\)",
        "\\(\\left(\\frac{MgR}{m}\\right)^{1/2}\\)"
      ],
      "q_bn": "একটি সমতল চাকতি (ভর \\(M\\)) একটি বৃত্তাকার পথে একটি ঘর্ষণহীন এয়ার হকি টেবিলের উপর ঘোরানো হচ্ছে, এবং এটি একটি ভরহীন দড়ি দ্বারা এই কক্ষপথে ধারণ করা হয়েছে, যা একটি ঝুলন্ত ভরের (ভর \\(m\\)) সাথে কেন্দ্রীয় ছিদ্রের মাধ্যমে সংযুক্ত যেমন নিচের চিত্রে দেখানো হয়েছে। চাকতিটির গতি কত হবে?",
      "q_en": "A flat puck (mass \\(M\\)) is revolved in a circle on a frictionless air hockey table top, and is held in this orbit by a massless cord which is connected to a dangling mass (mass \\(m\\)) through a central hole as shown in the following figure. What is the speed of the puck?",
      "verifiedAgainstSolution": true,
      "why": "ঝুলন্ত ভর \\(m\\)-এর উল্লম্ব ভারসাম্যে তারের টান \\(T = mg\\)। ঘর্ষণহীন অনুভূমিক তলে \\(R\\) ব্যাসার্ধের বৃত্তাকার পথে ঘূর্ণনরত \\(M\\) ভরের চাকতির জন্য প্রয়োজনীয় কেন্দ্রমুখী বল প্রদান করে এই টান: \\(T = \\frac{Mv^2}{R}\\)। টানের মান সমীকৃত করে \\(\\frac{Mv^2}{R} = mg\\), অর্থাৎ \\(v = \\left(\\frac{mgR}{M}\\right)^{1/2}\\)।"
    },
    {
      "answer": 2,
      "n": 8,
      "notes": "",
      "options": [
        "\\(\\sqrt{2}\\)",
        "2",
        "4",
        "8",
        "16"
      ],
      "q_bn": "যখন তোমার গাড়ির গতি দ্বিগুণ হয়, তখন এর গতিশক্তি কতগুণ বাড়বে?",
      "q_en": "When the speed of your car is doubled, by what factor does its kinetic energy increase?",
      "verifiedAgainstSolution": true,
      "why": "গতিশক্তি \\(K = \\frac{1}{2}mv^2\\), অর্থাৎ \\(K \\propto v^2\\)। গতি দ্বিগুণ করলে (\\(v' = 2v\\)): \\(K' = \\frac{1}{2}m(2v)^2 = 4 \\times \\frac{1}{2}mv^2 = 4K\\)। সুতরাং গতিশক্তি ৪ গুণ বৃদ্ধি পাবে।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q9-fig.png",
      "n": 9,
      "notes": "চিত্রটিতে (আর্কিমিডিসের মূর্তি, \\(\\vec{F}\\), \\(\\vec{F}_B\\), \\(m\\vec{g}\\)) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "200 N",
        "690 N",
        "300 N",
        "390 N",
        "185 N"
      ],
      "q_bn": "একটি 70 kg পুরাতন মূর্তি সমুদ্রের তলায় পড়ে রয়েছে। এর আয়তন \\(3.0 \\times 10^4\\ \\text{cm}^3\\)। এটি তুলতে (ত্বরণ ছাড়া) কতটুকু বল প্রয়োজন? সাগরের পানির ঘনত্ব \\(1.025 \\times 10^3\\ \\text{kg/m}^3\\)।",
      "q_en": "A 70 kg ancient statue lies at the bottom of the sea. Its volume is \\(3.0 \\times 10^4\\ \\text{cm}^3\\). How much force is needed to lift it (without acceleration)? Density of seawater is \\(1.025 \\times 10^3\\ \\text{kg/m}^3\\).",
      "verifiedAgainstSolution": true,
      "why": "মূর্তির আয়তন \\(V = 3.0 \\times 10^4\\ \\text{cm}^3 = 3.0 \\times 10^{-2}\\ \\text{m}^3 = 0.03\\ \\text{m}^3\\)। মূর্তির প্রকৃত ওজন (\\(g = 9.8\\ \\text{m/s}^2\\) ধরে) \\(W = mg = 70 \\times 9.8 = 686\\ \\text{N}\\)। সমুদ্রের পানি কর্তৃক প্রযুক্ত ঊর্ধ্বমুখী প্লবতা বল \\(F_B = \\rho_{sea}Vg = (1.025 \\times 10^3) \\times 0.03 \\times 9.8 \\approx 301\\ \\text{N}\\)। ত্বরণহীনভাবে তুলতে প্রয়োজনীয় নিট ঊর্ধ্বমুখী বল \\(F = W - F_B = 686 - 301 \\approx 385\\ \\text{N} \\approx 390\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 10,
      "notes": "",
      "options": [
        "32.5 kW/m²",
        "126 kW/m²",
        "63 kW/m²",
        "63 W/m²",
        "32.5 W/m²"
      ],
      "q_bn": "পৃথিবীর মধ্য দিয়ে চলতে থাকা একটি ভূকম্পনের P তরঙ্গের তীব্রতা এবং উৎস থেকে 100 km দূরে তা শনাক্ত করার পর তার মান \\(1.0 \\times 10^6\\ \\text{W/m}^2\\)। যদি তরঙ্গটি উৎস থেকে 400 km দূরে শনাক্ত করা হয়, তবে সেই তরঙ্গের তীব্রতা কী হবে?",
      "q_en": "The intensity of an earthquake P wave traveling through the Earth and detected 100 km from the source is \\(1.0 \\times 10^6\\ \\text{W/m}^2\\). What is the intensity of that wave if detected 400 km from the source?",
      "verifiedAgainstSolution": true,
      "why": "একটি ত্রিমাত্রিক মাধ্যমে সুষমভাবে বিস্তৃত গোলীয় তরঙ্গের তীব্রতা দূরত্বের বর্গের ব্যস্তানুপাতিক: \\(I \\propto \\frac{1}{r^2}\\), অর্থাৎ \\(\\frac{I_2}{I_1} = \\left(\\frac{r_1}{r_2}\\right)^2\\)। \\(I_2 = 1.0 \\times 10^6 \\times \\left(\\frac{100}{400}\\right)^2 = \\frac{10^6}{16} = 62500\\ \\text{W/m}^2 = 62.5\\ \\text{kW/m}^2 \\approx 63\\ \\text{kW/m}^2\\)।"
    },
    {
      "answer": 1,
      "n": 11,
      "notes": "প্রশ্নপত্রে এই প্রশ্নের মাত্র ৪টি বিকল্প (A)–(D)।",
      "options": [
        "310 N",
        "679 N",
        "980 N",
        "524 N"
      ],
      "q_bn": "একটি পিয়ানো তারের দৈর্ঘ্য 1.10 m এবং ভর 9.00 g। যদি তারটি 131 Hz মৌলিক কম্পাঙ্কে কম্পন করতে হয়, তবে তারের উপর কতটুকু টান থাকতে হবে?",
      "q_en": "A piano string 1.10 m long has mass 9.00 g. How much tension must the string be under if it is to vibrate at a fundamental frequency of 131 Hz?",
      "verifiedAgainstSolution": true,
      "why": "তারের রৈখিক ভর ঘনত্ব \\(\\mu = \\frac{m}{L} = \\frac{9.00 \\times 10^{-3}\\ \\text{kg}}{1.10\\ \\text{m}}\\)। উভয় প্রান্তে আবদ্ধ তারের মৌলিক কম্পাঙ্ক \\(f = \\frac{v}{2L} = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}\\), অর্থাৎ \\(T = 4L^2 f^2 \\mu = 4Lmf^2\\)। মান বসিয়ে \\(T = 4 \\times 1.10 \\times (9.00 \\times 10^{-3}) \\times (131)^2 \\approx 679.6\\ \\text{N} \\approx 679\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 12,
      "notes": "",
      "options": [
        "\\(P_B = \\frac{1}{2}P_A\\)",
        "\\(P_B = 2P_A\\)",
        "\\(P_B = \\frac{1}{4}P_A\\)",
        "\\(P_B = 4P_A\\)",
        "\\(P_B = P_A\\)"
      ],
      "q_bn": "দুটি অভিন্ন বোতল একই তাপমাত্রায় একই গ্যাস ধারণ করে। যদি বোতল B-র আয়তন বোতল A-র চেয়ে দ্বিগুণ হয় এবং বোতল B তে গ্যাসের মোল সংখ্যা বোতল A-র চেয়ে অর্ধেক হয়, তবে বোতল B তে চাপ কীভাবে বোতল A তে চাপের সাথে তুলনীয় হবে?",
      "q_en": "Two identical bottles at the same temperature contain the same gas. If bottle B has twice the volume and contains half the number of moles of gas as bottle A, how does the pressure in B compare with the pressure in A?",
      "verifiedAgainstSolution": true,
      "why": "আদর্শ গ্যাস সমীকরণ \\(PV = nRT\\), অর্থাৎ \\(P = \\frac{nRT}{V}\\)। উভয় ক্ষেত্রে তাপমাত্রা \\(T\\) একই। বোতল B-এর জন্য \\(V_B = 2V_A\\) ও \\(n_B = \\frac{1}{2}n_A\\): \\(P_B = \\frac{n_B RT}{V_B} = \\frac{(n_A/2)RT}{2V_A} = \\frac{1}{4}\\frac{n_A RT}{V_A} = \\frac{1}{4}P_A\\)।"
    },
    {
      "answer": 0,
      "n": 13,
      "notes": "প্রশ্নপত্রের ইংরেজি বাক্যটি 'Which statement about the force on a charged particle placed in a magnetic field are true?' হিসেবেই ছাপা হয়েছে; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "A magnetic force is exerted only if the particle is moving. (চুম্বকীয় বল শুধুমাত্র তখনই প্রয়োগ হয় যদি কণা চলমান থাকে।)",
        "The force is a maximum if the particle is moving in the direction of the field. (বলটি সর্বাধিক হয় যদি কণা ক্ষেত্রের দিক বরাবর চলমান থাকে।)",
        "The force causes the particle to gain kinetic energy. (বলটি কণাকে গতিশক্তি অর্জন করতে বাধ্য করে।)",
        "The direction of the force is along the magnetic field. (বলটির দিক চুম্বকীয় ক্ষেত্রের বরাবর হয়।)",
        "A magnetic field always exerts a force on a charged particle. (একটি চুম্বকীয় ক্ষেত্র সবসময় একটি চার্জিত কণার উপর বল প্রয়োগ করে।)"
      ],
      "q_bn": "একটি চুম্বকীয় ক্ষেত্রের মধ্যে রাখা চার্জিত কণার উপর বল সম্পর্কিত কোন বক্তব্যগুলো সত্য?",
      "q_en": "Which statement about the force on a charged particle placed in a magnetic field are true?",
      "verifiedAgainstSolution": true,
      "why": "চৌম্বক ক্ষেত্রে গতিশীল আধানের উপর প্রযুক্ত লরেঞ্জ চৌম্বক বল \\(\\vec{F} = q(\\vec{v} \\times \\vec{B})\\), অর্থাৎ \\(F = |q|vB\\sin\\theta\\)। কণা স্থির থাকলে (\\(v = 0\\)) চৌম্বক বল শূন্য হয় — তাই কণা গতিশীল থাকলেই কেবল চৌম্বক বল প্রযুক্ত হতে পারে। ক্ষেত্রের সমান্তরালে চললে (\\(\\theta = 0^\\circ\\)) বল শূন্য হয়, সর্বাধিক নয়; চৌম্বক বল বেগের দিকে সর্বদা লম্ব হওয়ায় এটি কোনো কাজ করে না (\\(W = 0\\)), ফলে গতিশক্তি ধ্রুব থাকে। অতএব কেবল বিবৃতি (A) সত্য।"
    },
    {
      "answer": 3,
      "n": 14,
      "notes": "",
      "options": [
        "\\(Q = 0, \\Delta U = 0, W > 0\\)",
        "\\(Q > 0, \\Delta U = 0, W < 0\\)",
        "\\(Q = 0, \\Delta U > 0, W > 0\\)",
        "\\(Q > 0, \\Delta U = 0, W > 0\\)",
        "\\(Q = 0, \\Delta U < 0, W < 0\\)"
      ],
      "q_bn": "একটি আদর্শ গ্যাস একটি সমোষ্ণ সম্প্রসারণে A অবস্থা থেকে B অবস্থায় যায়। এই প্রক্রিয়ায়,",
      "q_en": "An ideal gas undergoes an isothermal expansion from state A to state B. In this process, …",
      "verifiedAgainstSolution": true,
      "why": "সমোষ্ণ (isothermal) প্রক্রিয়ায় তাপমাত্রা ধ্রুব থাকে (\\(\\Delta T = 0\\)। আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি কেবল তাপমাত্রার ফাংশন, তাই \\(\\Delta U = nC_V \\Delta T = 0\\)। সম্প্রসারণে আয়তন বৃদ্ধি পায় (\\(\\Delta V > 0\\)), ফলে গ্যাস দ্বারা সম্পাদিত কাজ ধনাত্মক: \\(W = \\int P\\,dV > 0\\)। তাপগতিবিদ্যার প্রথম সূত্রানুযায়ী \\(Q = \\Delta U + W = 0 + W = W > 0\\), অর্থাৎ গ্যাসটিতে তাপ শোষিত হয়।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q15-fig.png",
      "n": 15,
      "notes": "প্রশ্নপত্রে এই প্রশ্নের মাত্র ৩টি বিকল্প (A)–(C)। চিত্রটিতে (1) Series ও (2) Parallel বিন্যাস এবং 12 V ব্যাটারি দেখানো হয়েছে।",
      "options": [
        "Series",
        "Parallel",
        "Same in both configuration"
      ],
      "q_bn": "নিচের চিত্রে প্রদত্ত আলোক বাল্বগুলি অভিন্ন। কোন বিন্যাসটি বেশি আলো উৎপন্ন করে?",
      "q_en": "The lightbulbs in the following figure are identical. Which configuration produces more light?",
      "verifiedAgainstSolution": true,
      "why": "ধরি প্রতিটি বাল্বের রোধ \\(R\\) এবং উৎসের বিভব \\(V = 12\\ \\text{V}\\)। উৎপন্ন আলোর পরিমাণ মোট ব্যবহৃত বৈদ্যুতিক ক্ষমতার সমানুপাতিক। শ্রেণী সংযোগে তুল্য রোধ \\(R_{series} = 2R\\), মোট ক্ষমতা \\(P_{series} = \\frac{V^2}{2R}\\)। সমান্তরাল সংযোগে তুল্য রোধ \\(R_{parallel} = \\frac{R}{2}\\), মোট ক্ষমতা \\(P_{parallel} = \\frac{V^2}{R/2} = \\frac{2V^2}{R} = 4P_{series}\\)। সমান্তরাল সংযোগে শ্রেণী সংযোগের তুলনায় ৪ গুণ বেশি ক্ষমতা খরচ হওয়ায় অনেক বেশি আলো উৎপন্ন হবে।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q16-fig.png",
      "n": 16,
      "notes": "চিত্রটিতে (তিনটি স্তর 1, 2, 3, প্রতিসরণ ও অভিলম্বের ড্যাশড রেখা) প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "\\(n_1 > n_2 > n_3\\)",
        "\\(n_3 > n_2 > n_1\\)",
        "\\(n_2 > n_3 > n_1\\)",
        "\\(n_1 > n_3 > n_2\\)",
        "\\(n_2 > n_1 > n_3\\)"
      ],
      "q_bn": "সমান্তরাল আলোক রশ্মি মাধ্যম ১ থেকে মাধ্যম ২ এবং তারপরে মাধ্যম ৩ এ চলে যায়, যেমনটি নিচের চিত্রে দেখানো হয়েছে। আমরা এই মাধ্যমগুলোর প্রতিসরাঙ্কের আপেক্ষিক মান সম্পর্কে কী বলতে পারি?",
      "q_en": "Parallel light rays cross interfaces from medium 1 into medium 2 and then into medium 3 as shown in the following figure. What can we say about the relative sizes of the indices of refraction of these media?",
      "verifiedAgainstSolution": true,
      "why": "স্নেলের সূত্র অনুসারে সমান্তরাল বিভেদতলের জন্য \\(n\\sin\\theta = \\text{ধ্রুবক}\\), যেখানে \\(\\theta\\) অভিলম্বের সাথে রশ্মির কোণ। মাধ্যম ১ থেকে ২-এ প্রবেশের সময় রশ্মিটি অভিলম্বের দিকে বেঁকে যায় (\\(\\theta_2 < \\theta_1\\)), যা নির্দেশ করে \\(n_2 > n_1\\)। মাধ্যম ২ থেকে ৩-এ প্রবেশের সময় রশ্মিটি অভিলম্ব থেকে দূরে সরে যায় (\\(\\theta_3 > \\theta_2\\)), অর্থাৎ \\(n_2 > n_3\\)। চিত্র পর্যবেক্ষণ করলে দেখা যায় মাধ্যম ৩-এ রশ্মিটি মাধ্যম ১-এর চেয়েও অভিলম্ব থেকে অধিক দূরে বেঁকে গেছে (\\(\\theta_3 > \\theta_1\\)), অর্থাৎ \\(n_1 > n_3\\)। সুতরাং \\(n_2 > n_1 > n_3\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q17-fig.png",
      "n": 17,
      "notes": "প্রশ্নপত্রে এই প্রশ্নের মাত্র ৩টি বিকল্প (A)–(C)। চিত্রটিতে A, B, C তিনটি রেখার Q বনাম V গ্রাফ দেখানো হয়েছে।",
      "options": [
        "A",
        "B",
        "C"
      ],
      "q_bn": "নিচের চিত্রে তিনটি ধারক, A, B, এবং C এর জন্য চার্জের বিপরীতে ভোল্টেজের গ্রাফ দেখানো হয়েছে। কোনটির ধারকত্ব সবচেয়ে বেশি?",
      "q_en": "Graphs for charge versus voltage are shown in the following figure for three capacitors, A, B, and C. Which has the greatest capacitance?",
      "verifiedAgainstSolution": true,
      "why": "ধারকত্বের সংজ্ঞা \\(Q = CV\\), অর্থাৎ \\(C = \\frac{Q}{V}\\)। Q বনাম V লেখচিত্রের মূলবিন্দুগামী সরলরেখার ঢাল সরাসরি ধারকত্ব \\(C\\) প্রকাশ করে। প্রদত্ত চিত্রে রেখা A-এর ঢাল সবচেয়ে বেশি, রেখা B-এর মাঝারি এবং রেখা C-এর ঢাল সবচেয়ে কম। অতএব ধারক A-এর ধারকত্ব সর্বাধিক।"
    },
    {
      "answer": 0,
      "n": 18,
      "notes": "প্রশ্নপত্রে কোনো চিত্র ছাপা নেই — শুধু '[Hint: Draw a figure]' ইঙ্গিত আছে; তাই কোনো fig নেই।",
      "options": [
        "\\(E = 0, V \\ne 0\\)",
        "\\(E = 0, V = 0\\)",
        "\\(E \\ne 0, V \\ne 0\\)",
        "\\(E \\ne 0, V = 0\\)",
        "\\(E = V\\), regardless of the value."
      ],
      "q_bn": "চারটি অভিন্ন বিন্দু চার্জ একটি বর্গক্ষেত্রের কোণায় স্থাপন করা হয়েছে [ইঙ্গিত: একটি চিত্র আঁকো]। বর্গক্ষেত্রের কেন্দ্রস্থলে বৈদ্যুতিক ক্ষেত্র \\(E\\) এবং বিভব \\(V\\) কী হবে?",
      "q_en": "Four identical point charges are arranged at the corners of a square [Hint: Draw a figure]. The electric field \\(E\\) and potential \\(V\\) at the center of the square are …",
      "verifiedAgainstSolution": true,
      "why": "ধরি প্রতিটি কোণায় স্থাপিত আধান \\(+q\\) এবং কেন্দ্র থেকে প্রতিটি কোণার দূরত্ব \\(r\\)। তড়িৎ ক্ষেত্র \\(\\vec{E}\\) একটি ভেক্টর রাশি। প্রতিসাম্যের কারণে কর্ণ বরাবর বিপরীত কোণায় অবস্থিত সমান দুটি চার্জ কেন্দ্রে সমান ও বিপরীতমুখী তড়িৎ ক্ষেত্র তৈরি করে, ফলে বিপরীত জোড়াগুলো পরস্পরকে নাকচ করে দেয়: \\(\\vec{E}_{net} = \\vec{E}_1 + \\vec{E}_2 + \\vec{E}_3 + \\vec{E}_4 = 0\\), অর্থাৎ \\(E = 0\\)। তড়িৎ বিভব \\(V\\) একটি স্কেলার রাশি — চারটি সমজাতীয় ধনাত্মক চার্জের স্কেলার বিভব কেন্দ্রে সরাসরি যোগ হয়: \\(V_{net} = 4 \\times \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r} = \\frac{q}{\\pi\\varepsilon_0 r} \\ne 0\\)। অতএব \\(E = 0\\) এবং \\(V \\ne 0\\)।"
    },
    {
      "answer": 2,
      "n": 19,
      "notes": "প্রশ্নপত্রে এই প্রশ্নের মাত্র ৪টি বিকল্প (A)–(D)।",
      "options": [
        "The charge will begin to move. (চার্জটি চলতে শুরু করবে।)",
        "The charge will feel a force. (চার্জটি একটি বল অনুভব করবে।)",
        "The charge will remain at rest. (চার্জটি স্থির অবস্থায় থাকবে।)",
        "None of the above. (উপরের কোনটিই নয়।)"
      ],
      "q_bn": "একটি ঋণাত্মক চার্জ একটি চুম্বকের কাছাকাছি স্থির অবস্থায় রাখা হয়েছে। চার্জটির কী হবে?",
      "q_en": "A negative charge is placed at rest near a magnet. What will happen to the charge?",
      "verifiedAgainstSolution": true,
      "why": "একটি স্থির চৌম্বক ক্ষেত্র \\(\\vec{B}\\)-তে \\(q\\) আধানবিশিষ্ট কোনো কণার উপর প্রযুক্ত চৌম্বক বল \\(\\vec{F} = q(\\vec{v} \\times \\vec{B})\\)। যেহেতু চার্জটি স্থির অবস্থায় রাখা হয়েছে (\\(v = 0\\)), তাই \\(\\vec{F} = 0\\)। চৌম্বক ক্ষেত্র স্থির চার্জের ওপর কোনো বল প্রয়োগ করতে পারে না, ফলে কোনো নিট বল ক্রিয়া না করায় নিউটনের প্রথম সূত্রানুযায়ী চার্জটি স্থির অবস্থায় থাকবে।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set5-q20-fig.png",
      "n": 20,
      "notes": "প্রশ্নপত্রে এই প্রশ্নের মাত্র ৩টি বিকল্প (A)–(C)। চিত্রটিতে (a) ও (b) দুটি বিন্যাস, তারের নম্বর, প্রবাহের দিক (⊗/⊙) ও কেন্দ্রের ক্ষেত্রের তীর দেখানো হয়েছে।",
      "options": [
        "b",
        "a",
        "All tie"
      ],
      "q_bn": "নিচের চিত্রে চারটি দীর্ঘ সমান্তরাল তার দেখানো হয়েছে, যেগুলো পৃষ্ঠার ভিতর বা বাইরের দিকে সমান মানের তড়িৎপ্রবাহ বহন করছে। কোন বিন্যাসে বর্গাকার ক্ষেত্রের কেন্দ্রে চৌম্বক ক্ষেত্রের মান বেশি হবে?",
      "q_en": "The following figure shows four long parallel wires which carry equal currents into or out of the page as shown. In which configuration is the magnetic field greater at the center of the square?",
      "verifiedAgainstSolution": true,
      "why": "কেন্দ্র থেকে চারটি তারই সমদূরত্বে এবং তাদের প্রবাহের মান সমান, তাই প্রতিটি তারের চৌম্বক ক্ষেত্রের মান কেন্দ্রে সমান (\\(B_0\\) ধরি)। ডানহাতের নিয়ম দিয়ে ক্ষেত্রগুলোর দিক নির্ণয় করে ভেক্টর যোগ করতে হবে। বিন্যাস (b)-তে বিপরীত অবস্থানের তারগুলোর ক্ষেত্র পরস্পরকে বাতিল করে, ফলে লব্ধি ক্ষেত্র শূন্য। বিন্যাস (a)-তে উল্লম্ব উপাংশগুলো বাতিল হলেও অনুভূমিক উপাংশগুলো একই দিকে যোগ হয়; লব্ধির মান \\(2\\sqrt{2}B_0 > 0\\)। তাই কেন্দ্রের ক্ষেত্র (a)-তে বেশি।"
    }
  ],
  "set": "bdpho-15b-regional-set5",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795240948_Set-5%20Details%20Solution%202025-Cat-B.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka-South regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). The solution PDF's option lists match the question paper's option lists in order and in English content for all 20 questions (the solution restates some options in English only; the Bengali parentheticals are transcribed from the question paper), so each answer was verified by matching the solution's marked answer text to the paper's option and independently re-solved. Q1 (x-t graphs), Q3 (projectile trajectories), Q4 (box against wall), Q7 (puck on table), Q9 (statue), Q15 (series vs parallel bulbs), Q16 (refraction through three media), Q17 (Q-V graph) and Q20 (four wires) have figures cropped from the question PDF. Option counts: 5 options for Q1, Q2, Q4-Q10, Q12-Q14, Q16 and Q18; 4 options for Q3, Q11 and Q19; 3 options for Q15, Q17 and Q20. Q18 has no printed figure in the paper (only the '[Hint: Draw a figure]' instruction), so no fig is attached. No coloured option letters were observed in the question PDF.",
  "title": "15th BdPhO (2025) — Category B, Regional Round, Question Set 5"
},
  "15|B|regional|5": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149323_Cat-B%20Set-6.pdf",
  "questions": [
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set6-q1-fig.png",
      "n": 1,
      "notes": "",
      "options": [
        "The ball in case (i) reaches the ground in a shorter time than in case (ii) because the ball falls down without losing mechanical energy. (বলটি (ii)-এর তুলনায় (i)-এ কম সময়ে ভূমিতে পৌঁছায় কারণ বলটি যান্ত্রিক শক্তি হারায় না।)",
        "The ball in case (ii) reaches the ground in a shorter time than in case (i) because the ball falls down with rotational energy only. (বলটি (i)-এর তুলনায় (ii)-এ কম সময়ে ভূমিতে পৌঁছায় কারণ বলটি শুধুমাত্র ঘূর্ণনশক্তি নিয়ে নীচে অগ্রসর হয়।)",
        "Both the balls reach the ground at the same time because of conservation of energy. The heights of the starting points in both cases are the same. (শক্তির নিত্যতার কারণে দুই ক্ষেত্রেই বলটি একই সময়ে ভূমিতে পৌঁছায়।)",
        "The ball in case (i) reaches the ground in a shorter time than in case (ii) because all of the potential energy of the ball is converted only into translational kinetic energy without being converted into rotational energy. (বলটি (ii)-এর তুলনায় (i)-এ কম সময়ে ভূমিতে পৌঁছায় কারণ বলটির বিভব শক্তি ঘূর্ণনশক্তিতে রূপান্তরিত না হয়ে শুধুমাত্র রৈখিক গতিশক্তিতে রূপান্তরিত হয়।)"
      ],
      "q_bn": "একটি বল একটি ঢালের ওপর স্থাপিত হয় এবং নীচের দিকে নামতে শুরু করে। দুটি ভিন্ন অবস্থায় বলটির গতি বিবেচনা কর: (i) ঘর্ষণহীন তলের ওপর দিয়ে বলটি না গড়িয়ে স্লাইড করে নেমে যায়। (ii) ঘর্ষণযুক্ত তলের ওপর দিয়ে বলটি স্লাইড না করে গড়িয়ে নেমে যায়। বলটি ভূমিতে পৌঁছাতে প্রয়োজনীয় সময়ের বিষয়ে নীচের কোনটি সঠিক?",
      "q_en": "A ball is placed at the top of an inclined plane as shown in the figure, and starts moving down. Consider the motion of the ball in the following two cases: (i) The ball slides down without rolling on a frictionless plane. (ii) The ball rolls down without sliding on a plane with friction. Which of the following is the best statement about the time taken for the ball to reach the ground?",
      "verifiedAgainstSolution": true,
      "why": "উচ্চতা \\(h\\) থেকে নামার সময় বিভব শক্তি গতিশক্তিতে রূপান্তরিত হয়। ক্ষেত্র (i)-এ (ঘর্ষণহীন স্লাইডিং) সমস্ত বিভব শক্তি কেবল রৈখিক গতিশক্তিতে যায়: \\(mgh = \\frac{1}{2}mv_1^2\\), তাই \\(v_1 = \\sqrt{2gh}\\) ও ত্বরণ \\(a_1 = g\\sin\\theta\\)। ক্ষেত্র (ii)-এ (বিশুদ্ধ গড়ান) বিভব শক্তির একাংশ ঘূর্ণন গতিশক্তিতে ব্যয় হয়: \\(mgh = \\frac{1}{2}mv_2^2\\left(1 + \\frac{I}{mR^2}\\right)\\), তাই \\(v_2 < v_1\\) ও \\(a_2 = \\frac{g\\sin\\theta}{1 + I/mR^2} < a_1\\)। ক্ষেত্র (i)-এ ত্বরণ ও গতিবেগ উভয়ই বেশি, তাই (i)-এর বলটি কম সময়ে ভূমিতে পৌঁছায় — কারণ এর সমগ্র বিভব শক্তি ঘূর্ণন শক্তিতে না গিয়ে সম্পূর্ণরূপে রৈখিক গতিশক্তিতে রূপান্তরিত হয়।"
    },
    {
      "answer": 1,
      "n": 2,
      "notes": "",
      "options": [
        "\\(768\\ \\text{N}\\)",
        "\\(0\\ \\text{N}\\)",
        "\\(588\\ \\text{N}\\)",
        "\\(600\\ \\text{N}\\)",
        "\\(1176\\ \\text{N}\\)"
      ],
      "q_bn": "60 kg ভরের এক ব্যক্তি এলেভেটরে আছেন। এলেভেটরের দড়ি যদি ছিঁড়ে যায় এবং মুক্তভাবে পড়ে, তাহলে এর মেঝে ঐ ব্যক্তির ওপর কি বল প্রয়োগ করবে?",
      "q_en": "A man whose mass is 60 kg is in an elevator. What is the force the floor exerts on the man if the cable breaks and the elevator falls freely?",
      "verifiedAgainstSolution": true,
      "why": "দড়ি ছিঁড়ে যাওয়ার পর এলেভেটর এবং এর ভেতরের ব্যক্তি উভয়েই একই অভিকর্ষজ ত্বরণ \\(g\\) নিয়ে নিচে পড়ে। ফলে ব্যক্তির সঙ্গে মেঝের কোনো চাপ বা সংস্পর্শ বল থাকে না। নিচের দিককে ধনাত্মক ধরলে ব্যক্তির ওপর নিউটনের দ্বিতীয় সূত্র: \\(mg - N = ma\\)। মুক্তপতনে \\(a = g\\), তাই \\(N = m(g - a) = 0\\ \\text{N}\\) — স্কেলের পাঠ তথা আপাত ওজন শূন্য; ব্যক্তিটি ওজনহীনতা অনুভব করবেন।"
    },
    {
      "answer": 2,
      "n": 3,
      "notes": "",
      "options": [
        "\\(600\\ \\text{J}\\)",
        "\\(1200\\ \\text{J}\\)",
        "\\(2600\\ \\text{J}\\)",
        "\\(2800\\ \\text{J}\\)",
        "\\(3400\\ \\text{J}\\)"
      ],
      "q_bn": "3.0 kg একটি ভর 40 m/s বেগে ডানদিকে অগ্রসর হয়ে 20 m/s বেগে ডানদিকে চলমান একটি 2.0 kg ভরের সাথে ধাক্কা খায় এবং লেগে থাকে। ধাক্কার পর এই সিস্টেমের গতিশক্তি কোনটির সবচেয়ে কাছাকাছি?",
      "q_en": "A 3.0 kg mass moving at 40 m/s to the right collides with and sticks to a 2.0 kg mass traveling at 20 m/s to the right. Which one is closest to the kinetic energy of the system after the collision?",
      "verifiedAgainstSolution": true,
      "why": "রৈখিক ভরবেগের সংরক্ষণশীলতা অনুসারে যৌথ বস্তুর চূড়ান্ত বেগ \\(V\\): \\(m_1v_1 + m_2v_2 = (m_1 + m_2)V\\), অর্থাৎ \\((3.0)(40) + (2.0)(20) = 5.0V\\), তাই \\(V = 32\\ \\text{m/s}\\)। সংঘর্ষের পর যৌথ ব্যবস্থার মোট গতিশক্তি: $K_f = \\frac{1}{2}(m_1 + m_2)V^2 = \\frac{1}{2}(5.0)(32)^2 = 2560\\ \\text{J} \\approx 2600\\ \\text{J}$"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set6-q4-fig.png",
      "n": 4,
      "notes": "",
      "options": [
        "all switches closed (সব চাবি বন্ধ)",
        "\\(S_1\\) open and all others closed (\\(S_1\\) খোলা এবং অন্য সব বন্ধ)",
        "\\(S_1\\) and \\(S_2\\) open and all others closed (\\(S_1\\) ও \\(S_2\\) খোলা এবং অন্য সব বন্ধ)",
        "\\(\\sigma_2\\), \\(\\sigma_3\\) open and all others closed (\\(\\sigma_2\\), \\(\\sigma_3\\) খোলা এবং অন্য সব বন্ধ)",
        "None (কোনটিই না)"
      ],
      "q_bn": "চিত্রের বর্তনীটিতে প্রতিটি কোষের তড়িচ্চালক বল 5.0 V এবং অভ্যন্তরীণ রোধ 5.0 Ω। বাহ্যিক রোধগুলোও 5.0 Ω। চাবিগুলোর কি সজ্জার জন্য সবচেয়ে বেশী তড়িৎ প্রবাহ পাওয়া যায়?",
      "q_en": "In the circuit shown, each of the three cells supplies an emf of 5.0 V and has an internal resistance of 5.0 Ω. The external resistors also have a resistance of 5.0 Ω each. What arrangement of switches gives the maximum current?",
      "verifiedAgainstSolution": true,
      "why": "ধরি \\(n\\) সংখ্যক কোষ সমান্তরালে যুক্ত (অর্থাৎ \\(S_1, S_2, S_3\\)-এর মধ্যে \\(n\\)টি বন্ধ) এবং \\(m\\) সংখ্যক বাহ্যিক রোধ সমান্তরালে যুক্ত (\\(\\sigma_1, \\sigma_2, \\sigma_3\\)-এর মধ্যে \\(m\\)টি বন্ধ)। \\(n\\)টি অভিন্ন কোষ সমান্তরালে থাকলে তুল্য তড়িচ্চালক বল \\(E_{eq} = 5.0\\ \\text{V}\\) এবং তুল্য অভ্যন্তরীণ রোধ \\(r_{eq} = \\frac{5.0}{n}\\ \\Omega\\)। \\(m\\)টি রোধ সমান্তরালে থাকলে তুল্য লোড রোধ \\(R_{eq} = \\frac{5.0}{m}\\ \\Omega\\)। বর্তনীতে মোট তড়িৎ প্রবাহ: $I = \\frac{E_{eq}}{R_{eq} + r_{eq}} = \\frac{5.0}{5.0/m + 5.0/n} = \\frac{mn}{m + n}$ প্রবাহ \\(I\\) সর্বোচ্চ করতে \\(\\frac{1}{m} + \\frac{1}{n}\\) সর্বনিম্ন হতে হবে, যার জন্য \\(m = 3\\) এবং \\(n = 3\\), অর্থাৎ সমস্ত সুইচ বন্ধ রাখতে হবে: \\(I_{max} = \\frac{9}{6} = 1.5\\ \\text{A}\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15b-regional-set6-q5-fig.png",
      "n": 5,
      "notes": "",
      "options": [
        "\\(0.5\\ \\text{A}, 0.5\\ \\text{A}\\)",
        "\\(0.5\\ \\text{A}, 0\\ \\text{A}\\)",
        "\\(1.5\\ \\text{A}, 0.5\\ \\text{A}\\)",
        "\\(0\\ \\text{A}, 0.5\\ \\text{A}\\)",
        "\\(1.25\\ \\text{A}, 0.75\\ \\text{A}\\)"
      ],
      "q_bn": "\\(R_1\\) এবং \\(R_2\\)-এর মধ্য দিয়ে তড়িৎ প্রবাহ কত?",
      "q_en": "What are the electric currents flowing through \\(R_1\\) and \\(R_2\\)?",
      "verifiedAgainstSolution": true,
      "why": "নোডাল বিশ্লেষণ করি। ধরি দুটি ব্যাটারির মধ্যবর্তী সংযোগ নোডের বিভব \\(V_0 = 10\\ \\text{V}\\)। বামদিকের ব্যাটারির ধনাত্মক প্রান্ত মধ্যবর্তী নোডে এবং ঋণাত্মক প্রান্ত বামদিকের তারে যুক্ত, ফলে শীর্ষ তারের বিভব \\(V_{top} = 10 - 10 = 0\\ \\text{V}\\)। \\(R_1\\) রোধের নিচের প্রান্ত সরাসরি মধ্যবর্তী নোডে যুক্ত: $\\Delta V_1 = 10\\ \\text{V} - 0\\ \\text{V} = 10\\ \\text{V} \\Rightarrow I_1 = \\frac{10\\ \\text{V}}{20\\ \\Omega} = 0.5\\ \\text{A}$ ডানদিকের ব্যাটারির ধনাত্মক প্রান্ত মধ্যবর্তী নোডে (10 V) এবং ঋণাত্মক প্রান্ত \\(R_2\\)-এর নিচের প্রান্তে যুক্ত, ফলে \\(R_2\\)-এর নিচের প্রান্তের বিভব \\(10 - 10 = 0\\ \\text{V}\\)। অতএব \\(R_2\\)-এর উভয় প্রান্তের বিভবই 0 V, অর্থাৎ \\(\\Delta V_2 = 0\\), তাই \\(I_2 = 0\\ \\text{A}\\)। সুতরাং \\(R_1\\) ও \\(R_2\\)-এর মধ্য দিয়ে প্রবাহ যথাক্রমে 0.5 A এবং 0 A।"
    },
    {
      "answer": 4,
      "n": 6,
      "notes": "",
      "options": [
        "\\(0.01\\)",
        "\\(0.07\\)",
        "\\(0.1\\)",
        "\\(0.11\\)",
        "\\(0.31\\)"
      ],
      "q_bn": "একটি ঘনকের ঘনত্ব পরিমাপের ক্ষেত্রে ভর এবং ধারের দৈর্ঘ্য যথাক্রমে (10.00 ± 0.10) kg এবং (0.10 ± 0.01) m মাপা হয়। ঘনত্ব পরিমাপের আপেক্ষিক ত্রুটি হবে …",
      "q_en": "In the density measurement of a cube, the mass and edge length are measured as \\((10.00 \\pm 0.10)\\) kg and \\((0.10 \\pm 0.01)\\) m, respectively. The relative error in the measurement of density is …",
      "verifiedAgainstSolution": true,
      "why": "ঘনকের ঘনত্ব \\(\\rho = \\frac{M}{V} = \\frac{M}{L^3}\\)। আপেক্ষিক ত্রুটি নির্ণয়ের সূত্র: $\\frac{\\Delta\\rho}{\\rho} = \\frac{\\Delta M}{M} + 3\\frac{\\Delta L}{L}$ প্রদত্ত মান বসিয়ে পাই: \\(\\frac{\\Delta M}{M} = \\frac{0.10}{10.00} = 0.01\\) এবং \\(\\frac{\\Delta L}{L} = \\frac{0.01}{0.10} = 0.10\\), তাই $\\frac{\\Delta\\rho}{\\rho} = 0.01 + 3(0.10) = 0.01 + 0.30 = 0.31$"
    },
    {
      "answer": 1,
      "n": 7,
      "notes": "",
      "options": [
        "\\(2\\sqrt{\\frac{k}{p}}\\)",
        "\\(2\\sqrt{\\frac{p}{k}}\\)",
        "\\(\\sqrt{\\frac{p}{k}}\\)",
        "\\(\\sqrt{\\frac{2p}{k}}\\)",
        "\\(3\\sqrt{\\frac{p}{k}}\\)"
      ],
      "q_bn": "একটি কণা \\(F = kt\\) বলের প্রভাবে চলমান। এখানে \\(t\\) দিয়ে সময় বোঝায় এবং \\(k\\) একটি ধ্রুবক। যদি \\(t = 0\\) সময়ে কণাটির রৈখিক ভরবেগ হয় \\(p\\) তাহলে কোন সময়ে এর ভরবেগ হবে \\(3p\\)?",
      "q_en": "A particle is moving under the action of a force \\(F = kt\\). Here \\(t\\) represents time and \\(k\\) is some constant. If at \\(t = 0\\) the linear momentum of the particle is \\(p\\) then find the time after which the linear momentum of the particle will become \\(3p\\).",
      "verifiedAgainstSolution": true,
      "why": "নিউটনের দ্বিতীয় সূত্রানুযায়ী ভরবেগের পরিবর্তনের হার প্রযুক্ত বলের সমান: $\\frac{dp}{dt} = F = kt \\Rightarrow dp = kt\\,dt$ উভয়পাশে সমাকলন করে পাই: $\\int_{p}^{3p} dp = \\int_{0}^{t} kt\\,dt \\Rightarrow 3p - p = \\frac{1}{2}kt^2$ অর্থাৎ \\(2p = \\frac{1}{2}kt^2\\), তাই \\(t^2 = \\frac{4p}{k}\\), অর্থাৎ \\(t = 2\\sqrt{\\frac{p}{k}}\\)।"
    },
    {
      "answer": 0,
      "n": 8,
      "notes": "",
      "options": [
        "throughout decreases (আগাগোড়াই কমতে থাকে)",
        "throughout increases (আগাগোড়াই বাড়তে থাকে)",
        "decreases upto f (\\(f\\) পর্যন্ত কমে)",
        "first decreases then increases (প্রথমে কমে তারপর বাড়ে)",
        "first increases then decreases (প্রথমে বাড়ে তারপর কমে)"
      ],
      "q_bn": "\\(R\\) বক্রতার ব্যাসার্ধের একটি উত্তল দর্পণ থেকে \\(2R\\)-এর তুলনায় অনেক বেশী দূরত্ব থেকে একটি বস্তুকে দর্পণটির কাছে সরিয়ে আনা হয়। বস্তু এবং বিম্বের মধ্যকার দূরত্ব …",
      "q_en": "From a distance much greater than \\(2R\\) (\\(R\\) = Radius of curvature), a real object is brought close to a convex mirror. The distance between the object and the image …",
      "verifiedAgainstSolution": true,
      "why": "উত্তল দর্পণের ফোকাস দূরত্ব \\(f = R/2\\)। দর্পণ থেকে বস্তুর দূরত্ব \\(u > 0\\) হলে দর্পণের সাধারণ সমীকরণ: $\\frac{1}{-v} + \\frac{1}{u} = \\frac{1}{-f} \\Rightarrow v = \\frac{uf}{u + f}$ যেখানে \\(v\\) হলো দর্পণের পেছনে অবাস্তব প্রতিবিম্বের দূরত্ব। বাস্তব বস্তু ও অবাস্তব প্রতিবিম্বের মধ্যকার মোট দূরত্ব: $D(u) = u + v = u + \\frac{uf}{u + f}$ \\(u\\)-এর সাপেক্ষে ব্যবকলন করে পাই: $\\frac{dD}{du} = 1 + \\frac{f^2}{(u + f)^2} > 0$ যেহেতু সব \\(u > 0\\)-এর জন্য \\(\\frac{dD}{du} > 0\\), তাই বস্তুকে দর্পণের কাছে আনলে (\\(u\\) কমলে) বস্তু ও প্রতিবিম্বের মধ্যকার দূরত্ব \\(D(u)\\) ক্রমাগত কমতে থাকে (আগাগোড়াই কমতে থাকে)।"
    },
    {
      "answer": 3,
      "n": 9,
      "notes": "",
      "options": [
        "\\(9f/2\\)",
        "\\(5f/2\\)",
        "\\(4f\\)",
        "\\(3f/2\\)",
        "\\(3f/4\\)"
      ],
      "q_bn": "একটি অবতল দর্পণের ফোকাস দূরত্ব \\(f\\); একটি বস্তু এবং এর দ্বিগুণ আকারের বাস্তব বিম্বের মধ্যে দূরত্ব কোনটি?",
      "q_en": "The focal length of a concave mirror is \\(f\\); what is the separation between an object and its doubly magnified real image by this mirror?",
      "verifiedAgainstSolution": true,
      "why": "অবতল দর্পণে বাস্তব বিম্বের ক্ষেত্রে রৈখিক বিবর্ধন ঋণাত্মক: $m = -\\frac{v}{u} = -2 \\Rightarrow v = 2u$ দর্পণ সমীকরণে বসিয়ে পাই: $\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f} \\Rightarrow \\frac{1}{u} + \\frac{1}{2u} = \\frac{1}{f} \\Rightarrow \\frac{3}{2u} = \\frac{1}{f} \\Rightarrow u = \\frac{3f}{2}$ প্রতিবিম্বের দূরত্ব \\(v = 2u = 3f\\)। বস্তু এবং বিম্বের মধ্যকার পারস্পরিক দূরত্ব: $\\Delta x = |v - u| = 3f - \\frac{3f}{2} = \\frac{3f}{2}$"
    },
    {
      "answer": 4,
      "n": 10,
      "notes": "",
      "options": [
        "\\(C > A\\) and \\(C > B\\)",
        "\\(C\\) cannot be less than the smallest among \\(A\\) and \\(B\\)",
        "\\(C > A + B\\)",
        "\\(C = |A - B|\\)",
        "\\(C\\) may be equal to \\(A\\)"
      ],
      "q_bn": "\\(\\vec{A} + \\vec{B} = \\vec{C}\\) হলে, এই ভেক্টরগুলোর মান সম্বন্ধে সঠিক বিবৃতিটি বেছে নাও।",
      "q_en": "Given that \\(\\vec{A} + \\vec{B} = \\vec{C}\\), select the correct statement about the magnitudes of these vectors.",
      "verifiedAgainstSolution": true,
      "why": "দুটি ভেক্টরের লব্ধির মান: $C = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$ যদি ভেক্টরদ্বয়ের মধ্যবর্তী কোণ \\(\\theta = 120^\\circ\\) হয় এবং \\(A = B\\) হয়, তবে: $C = \\sqrt{A^2 + A^2 + 2A^2\\left(-\\frac{1}{2}\\right)} = \\sqrt{A^2} = A$ অর্থাৎ \\(C\\) এবং \\(A\\)-এর মান সমান হওয়া সম্পূর্ণ সম্ভব। সুতরাং বিবৃতি (E) সত্য।"
    },
    {
      "answer": 2,
      "n": 11,
      "notes": "",
      "options": [
        "\\(4U_0\\)",
        "\\(2U_0\\)",
        "\\(U_0\\)",
        "\\(U_0/2\\)",
        "\\(U_0/4\\)"
      ],
      "q_bn": "একটি স্প্রিং তার অপ্রসারিত দৈর্ঘ্যের দ্বিগুণ দৈর্ঘ্যে প্রসারিত হলে তার বিভব শক্তি \\(U_0\\) হয়। যদি স্প্রিংটিকে কেটে সমান দু'ভাগে ভাগ করা হয় এবং প্রতি অর্ধ-স্প্রিংকে তার অপ্রসারিত দৈর্ঘ্যের দ্বিগুণ দৈর্ঘ্যে প্রসারিত করা হয়, তা হলে এই দু'টি স্প্রিং-এর মধ্যে সঞ্চিত মোট বিভব শক্তি হবে …",
      "q_en": "A spring stretched to double its unstretched length has a potential energy \\(U_0\\). If the spring is cut in half, and each half spring is stretched to double its unstretched length, then the total potential energy stored in the two half springs will be …",
      "verifiedAgainstSolution": true,
      "why": "ধরি মূল স্প্রিংটির অপ্রসারিত দৈর্ঘ্য \\(L_0\\) এবং স্প্রিং ধ্রুবক \\(k\\)। দ্বিগুণ দৈর্ঘ্যে প্রসারিত করলে প্রসারণ \\(x = 2L_0 - L_0 = L_0\\)। সঞ্চিত বিভব শক্তি: $U_0 = \\frac{1}{2}kL_0^2$ স্প্রিংটিকে সমান দুই ভাগে কাটলে প্রতিটি অর্ধাংশের অপ্রসারিত দৈর্ঘ্য হয় \\(L_0' = \\frac{L_0}{2}\\) এবং স্প্রিং ধ্রুবক দ্বিগুণ হয়: \\(k' = 2k\\)। প্রতিটি অর্ধ-স্প্রিংকে তার অপ্রসারিত দৈর্ঘ্যের দ্বিগুণে প্রসারিত করলে তাদের প্রসারণ হয় \\(x' = L_0' = \\frac{L_0}{2}\\)। একটি অর্ধ-স্প্রিং-এ সঞ্চিত শক্তি: $U_{half} = \\frac{1}{2}k'(x')^2 = \\frac{1}{2}(2k)\\left(\\frac{L_0}{2}\\right)^2 = \\frac{1}{4}kL_0^2 = \\frac{U_0}{2}$ দুটি অর্ধ-স্প্রিং-এ সঞ্চিত মোট বিভব শক্তি: $U_{total} = 2 \\times U_{half} = 2 \\times \\frac{U_0}{2} = U_0$"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15b-regional-set6-q12-fig.png",
      "n": 12,
      "notes": "",
      "options": [
        "\\(0\\)",
        "\\(1\\ \\text{kg} \\cdot \\text{m/s}\\)",
        "\\(2\\ \\text{kg} \\cdot \\text{m/s}\\)",
        "\\(3\\ \\text{kg} \\cdot \\text{m/s}\\)",
        "\\(4\\ \\text{kg} \\cdot \\text{m/s}\\)"
      ],
      "q_bn": "\\(x\\)-অক্ষ বরাবর চলমান একটি কণার ওপর কার্যকরী সময়-নির্ভর একটি বলের একটি লেখচিত্র দেখানো আছে। কণাটির ওপর প্রযুক্ত মোট ঘাত কত?",
      "q_en": "The figure shows a plot of a time dependent force \\(F_x(t)\\) acting on a particle in motion along the \\(x\\)-axis. What is the total impulse delivered to the particle?",
      "verifiedAgainstSolution": true,
      "why": "বলের ঘাত (Impulse) হলো \\(F\\)–\\(t\\) লেখচিত্রের অধীনস্থ ক্ষেত্রফল: $J = \\int F_x(t)\\,dt$ প্রদত্ত লেখচিত্রটি একটি ত্রিভুজ যার ভূমি \\(t = 0\\) থেকে \\(t = 2\\ \\text{s}\\) এবং শীর্ষের উচ্চতা \\(F_{max} = 2\\ \\text{N}\\)। অতএব মোট ঘাত: $J = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 2\\ \\text{s} \\times 2\\ \\text{N} = 2\\ \\text{N} \\cdot \\text{s} = 2\\ \\text{kg} \\cdot \\text{m/s}$"
    },
    {
      "answer": 2,
      "n": 13,
      "notes": "",
      "options": [
        "\\(0\\)",
        "\\(1/4\\)",
        "\\(1/3\\)",
        "\\(1/2\\)",
        "\\(2/3\\)"
      ],
      "q_bn": "এক মাত্রিক একটি সংঘর্ষে \\(m\\) ভরের একটি স্থির কণাকে \\(2m\\) ভরের একটি কণা আঘাত করে। সংঘর্ষের পর যদি কণাদ্বয় এক সাথে লেগে থাকে, তবে আদি গতিশক্তির কত অংশ এই সংঘর্ষে হারিয়ে যায়?",
      "q_en": "In a one-dimensional collision a particle of mass \\(2m\\) collides with a particle of mass \\(m\\) at rest. If the particles stick together after the collision, what fraction of the initial kinetic energy is lost in the collision?",
      "verifiedAgainstSolution": true,
      "why": "সংঘর্ষের পূর্বে ব্যবস্থাটির আদি গতিশক্তি: $K_i = \\frac{1}{2}(2m)v^2 = mv^2$ সম্পূর্ণ অস্থিতিস্থাপক সংঘর্ষে ভরবেগের সংরক্ষণশীলতা: $(2m)v = (2m + m)V \\Rightarrow V = \\frac{2}{3}v$ সংঘর্ষের পর চূড়ান্ত গতিশক্তি: $K_f = \\frac{1}{2}(3m)V^2 = \\frac{1}{2}(3m)\\left(\\frac{2}{3}v\\right)^2 = \\frac{2}{3}mv^2 = \\frac{2}{3}K_i$ হারিয়ে যাওয়া গতিশক্তির ভগ্নাংশ: $\\frac{\\Delta K}{K_i} = \\frac{K_i - K_f}{K_i} = 1 - \\frac{2}{3} = \\frac{1}{3}$"
    },
    {
      "answer": 3,
      "n": 14,
      "notes": "",
      "options": [
        "independent of \\(M\\)",
        "proportional to \\(\\sqrt{m}\\)",
        "linear in \\(R\\)",
        "proportional to \\(R^{3/2}\\)",
        "proportional to \\(R^2\\)"
      ],
      "q_bn": "\\(M\\) ভরের একটি গ্রহের চারপাশে \\(R\\) ব্যাসার্ধের একটি বৃত্তাকার কক্ষপথে \\(m\\) ভরের একটি উপগ্রহ ঘুরছে। একটি পূর্ণ আবর্তনের জন্য প্রয়োজনীয় সময় …",
      "q_en": "A satellite of mass \\(m\\) orbits a planet of mass \\(M\\) in a circular orbit of radius \\(R\\). The time required for one revolution is …",
      "verifiedAgainstSolution": true,
      "why": "বৃত্তাকার কক্ষপথে আবর্তনের জন্য প্রয়োজনীয় কেন্দ্রমুখী বল মহাকর্ষ বল দ্বারা সরবরাহকৃত হয়: $\\frac{GMm}{R^2} = m\\omega^2 R = m\\left(\\frac{2\\pi}{T}\\right)^2 R$ পর্যায়কালের জন্য সমাধান করে পাই: $T^2 = \\frac{4\\pi^2}{GM}R^3 \\Rightarrow T = \\frac{2\\pi}{\\sqrt{GM}}R^{3/2}$ সুতরাং পূর্ণ আবর্তনের সময় \\(T \\propto R^{3/2}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15b-regional-set6-q15-fig.png",
      "n": 15,
      "notes": "",
      "options": [
        "5.0 cm to the right of the second lens",
        "13.3 cm to the right of the second lens",
        "infinitely far to the right of the second lens",
        "13.3 cm to the left of the second lens",
        "8.0 cm to the right of the second lens"
      ],
      "q_bn": "চিত্রানুযায়ী, 20 cm এবং 10 cm ফোকাল দূরত্ববিশিষ্ট দু'টি পাতলা লেন্সের প্রথমটি থেকে 40 cm দূরে একটি বস্তুকে রাখা আছে। লেন্সদু'টি পরস্পর থেকে 30 cm দূরত্বে অবস্থিত। লেন্সদ্বয় দ্বারা সৃষ্ট বিম্বটি কোথায় অবস্থিত?",
      "q_en": "An object is located 40 cm from the first of two thin converging lenses of focal lengths 20 cm and 10 cm, respectively, as shown in the figure. The lenses are separated by 30 cm. Where is the final image formed by the two-lens system located?",
      "verifiedAgainstSolution": true,
      "why": "প্রথম লেন্সের জন্য (\\(f_1 = +20\\ \\text{cm}\\), \\(u_1 = -40\\ \\text{cm}\\)): $\\frac{1}{v_1} - \\frac{1}{u_1} = \\frac{1}{f_1} \\Rightarrow \\frac{1}{v_1} - \\frac{1}{-40} = \\frac{1}{20} \\Rightarrow \\frac{1}{v_1} = \\frac{1}{40} \\Rightarrow v_1 = +40\\ \\text{cm}$ অর্থাৎ প্রথম লেন্স দ্বারা প্রতিবিম্বটি প্রথম লেন্সের 40 cm ডানে গঠিত হওয়ার কথা। যেহেতু দ্বিতীয় লেন্সটি প্রথম লেন্স থেকে 30 cm দূরে অবস্থিত, তাই এই রশ্মিগুলো দ্বিতীয় লেন্সের \\(40 - 30 = 10\\ \\text{cm}\\) ডানে মিলিত হওয়ার চেষ্টা করে। এটি দ্বিতীয় লেন্সের জন্য অবাস্তব লক্ষ্যবস্তু (virtual object) হিসেবে কাজ করে: \\(u_2 = +10\\ \\text{cm}\\), \\(f_2 = +10\\ \\text{cm}\\)। দ্বিতীয় লেন্সের জন্য লেন্স সূত্র প্রয়োগ করে পাই: $\\frac{1}{v_2} - \\frac{1}{u_2} = \\frac{1}{f_2} \\Rightarrow \\frac{1}{v_2} - \\frac{1}{10} = \\frac{1}{10} \\Rightarrow \\frac{1}{v_2} = \\frac{1}{5} \\Rightarrow v_2 = +5.0\\ \\text{cm}$ সুতরাং চূড়ান্ত প্রতিবিম্বটি দ্বিতীয় লেন্সের 5.0 cm ডানে গঠিত হবে।"
    },
    {
      "answer": 0,
      "n": 16,
      "notes": "প্রশ্নপত্রের বাংলা বাক্যে 'with n = 1' অংশটি ইংরেজিতেই ছাপা হয়েছে; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(6.0\\ \\text{eV}\\)",
        "\\(6.8\\ \\text{eV}\\)",
        "\\(12.1\\ \\text{eV}\\)",
        "\\(13.6\\ \\text{eV}\\)",
        "\\(24.2\\ \\text{eV}\\)"
      ],
      "q_bn": "পজিট্রনিয়াম হল একটি ইলেকট্রন এবং একটি পজিট্রনের সমন্বয়ে গঠিত একটি অণু। এটি হাইড্রোজেন অণুর মতই, কিন্তু প্রোটনটি পজিট্রন দ্বারা প্রতিস্থাপিত। একটি পজিট্রনিয়াম \\(n = 3\\) থেকে with \\(n = 1\\) অবস্থায় স্থানান্তরিত হলে, এতে নিঃসৃত ফোটনের শক্তির সবচেয়ে কাছাকাছি হল …",
      "q_en": "A positronium is an atom formed by an electron and a positron (antielectron). It is similar to the hydrogen atom, with the positron replacing the proton. If a positronium atom makes a transition from the state with \\(n = 3\\) to a state with \\(n = 1\\), the energy of the photon emitted in this transition is closest to …",
      "verifiedAgainstSolution": true,
      "why": "পজিট্রনিয়ামে সমান ভরের দুটি কণা (ইলেকট্রন ও পজিট্রন, ভর \\(m_e\\)) থাকায় এর কার্যকর হ্রাসকৃত ভর (reduced mass): $\\mu = \\frac{m_e \\cdot m_e}{m_e + m_e} = \\frac{m_e}{2}$ বোর পরমাণু মডেল অনুসারে শক্তিস্তর হ্রাসকৃত ভরের সমানুপাতিক (\\(E_n \\propto \\mu\\))। হাইড্রোজেন পরমাণুর তুলনায় পজিট্রনিয়ামের শক্তিস্তরগুলোর মান ঠিক অর্ধেক: $E_n = \\frac{1}{2}E_{n,H} = -\\frac{13.6\\ \\text{eV}}{2n^2} = -\\frac{6.8\\ \\text{eV}}{n^2}$ \\(n = 3\\) থেকে \\(n = 1\\) স্তরে স্থানান্তরের ফলে নিঃসৃত ফোটনের শক্তি: $\\Delta E = 6.8\\ \\text{eV}\\left(1 - \\frac{1}{3^2}\\right) = 6.8 \\times \\frac{8}{9} \\approx 6.04\\ \\text{eV} \\approx 6.0\\ \\text{eV}$"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15b-regional-set6-q17-fig.png",
      "n": 17,
      "notes": "",
      "options": [
        "\\(a > b > c\\)",
        "\\(c > b > a\\)",
        "All tie",
        "\\(a = c > b\\)",
        "\\(b > a = c\\)"
      ],
      "q_bn": "চিত্রে তিনটি নলাকার তামার পরিবাহীর প্রস্থচ্ছেদের ক্ষেত্রফল এবং দৈর্ঘ্য দেখানো রয়েছে। একই বিভব পার্থক্য \\(V\\) তাদের দৈর্ঘ্যের দুইপ্রান্তে প্রযুক্ত হলে, তাদের মধ্য দিয়ে প্রবাহিত তড়িৎপ্রবাহের মান অনুসারে পরিবাহীগুলোকে সর্বোচ্চ থেকে সর্বনিম্ন ক্রমে সাজাও।",
      "q_en": "The figure shows three cylindrical copper conductors along with their face areas and lengths. Rank them according to the current through them, greatest first, when the same potential difference \\(V\\) is applied across their lengths.",
      "verifiedAgainstSolution": true,
      "why": "তামার তৈরি হওয়ায় প্রতিটি পরিবাহীর আপেক্ষিক রোধ \\(\\rho\\) সমান। ওহমের সূত্রানুযায়ী তড়িৎ প্রবাহ: $I = \\frac{V}{R} = \\frac{V}{\\rho L / A} = \\frac{VA}{\\rho L} \\Rightarrow I \\propto \\frac{A}{L}$ প্রতিটি পরিবাহীর জন্য \\(\\frac{A}{L}\\) অনুপাত বের করি: পরিবাহী (a): \\(\\frac{A}{L} = 1.0\\frac{A}{L}\\); পরিবাহী (b): \\(\\frac{A/2}{1.5L} = \\frac{1}{3}\\frac{A}{L} \\approx 0.33\\frac{A}{L}\\); পরিবাহী (c): \\(\\frac{A/2}{L/2} = 1.0\\frac{A}{L}\\)। দেখা যাচ্ছে যে (a) এবং (c)-এর অনুপাত সমান এবং (b)-এর চেয়ে বড়। অতএব প্রবাহের ক্রম: \\(a = c > b\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15b-regional-set6-q18-fig.png",
      "n": 18,
      "notes": "",
      "options": [
        "upper: \\(10\\ \\text{m/s}^2\\); lower: 0",
        "upper: \\(10\\ \\text{m/s}^2\\); lower: \\(10\\ \\text{m/s}^2\\)",
        "upper: \\(20\\ \\text{m/s}^2\\); lower: \\(10\\ \\text{m/s}^2\\)",
        "upper: \\(30\\ \\text{m/s}^2\\); lower: \\(10\\ \\text{m/s}^2\\)",
        "upper: \\(30\\ \\text{m/s}^2\\); lower: 0"
      ],
      "q_bn": "দুটি ভরবিহীন স্থিতিস্থাপক দড়ি দ্বারা দুটি ব্লককে সিলিং-এর সাথে ঝুলানো হয়েছে। উপরের এবং নীচের ব্লক দুটির ভর যথাক্রমে \\(m_1 = 2\\) kg এবং \\(m_2 = 4\\) kg। যদি হঠাৎ করে উপরের দড়িটিকে উপরের ব্লকের ঠিক উপরে কাটা হয়, তাহলে উপরের ব্লকটি পড়ার মুহূর্তে দুটি ব্লকের ত্বরণ কত হবে?",
      "q_en": "Two blocks are suspended, by two massless elastic strings, from the ceiling. The masses of the upper and lower blocks are \\(m_1 = 2\\) kg and \\(m_2 = 4\\) kg respectively. If the upper string is suddenly cut just above the upper block, what are the accelerations of the two blocks at the moment when the top block begins to fall?",
      "verifiedAgainstSolution": true,
      "why": "দড়ি কাটার পূর্বে সাম্যাবস্থায়: নিচের স্থিতিস্থাপক দড়ির টান \\(T_2 = m_2g = 4 \\times 10 = 40\\ \\text{N}\\)। উপরের দড়ির টান \\(T_1 = (m_1 + m_2)g = (2 + 4) \\times 10 = 60\\ \\text{N}\\)। যেহেতু সংযোগকারী দড়িটি স্থিতিস্থাপক (elastic), তাই উপরের দড়ি কাটার ঠিক মুহূর্তে নিচের দড়ির প্রসারণ তাৎক্ষণিকভাবে পরিবর্তিত হতে পারে না। ফলে কাটার সাথে সাথেই \\(T_2 = 40\\ \\text{N}\\) বজায় থাকে। ১. নিচের ব্লক (\\(m_2\\)): ঊর্ধ্বমুখী টান \\(T_2 = 40\\ \\text{N}\\) এবং নিম্নমুখী ওজন \\(m_2g = 40\\ \\text{N}\\)। ফলে নেট বল শূন্য এবং ত্বরণ: $a_2 = \\frac{T_2 - m_2g}{m_2} = 0$ ২. উপরের ব্লক (\\(m_1\\)): উপরের টান \\(T_1 = 0\\) হয়ে যায়। নিচের দিকে ক্রিয়াশীল বল হলো এর নিজস্ব ওজন \\(m_1g = 20\\ \\text{N}\\) এবং নিচের দড়ির নিম্নমুখী টান \\(T_2 = 40\\ \\text{N}\\)। মোট নিম্নমুখী বল: $F_{net,1} = m_1g + T_2 = 20\\ \\text{N} + 40\\ \\text{N} = 60\\ \\text{N}$ অতএব তাৎক্ষণিক ত্বরণ: $a_1 = \\frac{F_{net,1}}{m_1} = \\frac{60\\ \\text{N}}{2\\ \\text{kg}} = 30\\ \\text{m/s}^2$"
    },
    {
      "answer": 4,
      "n": 19,
      "notes": "",
      "options": [
        "\\(B > 2B_0\\)",
        "\\(B = 2B_0\\)",
        "\\(B_0 < B < 2B_0\\)",
        "\\(B = B_0\\)",
        "\\(B < B_0\\)"
      ],
      "q_bn": "বাতাসে ভরা এবং পানিতে নিমজ্জিত একটি বেলুন \\(h\\) গভীরতায় \\(B_0\\) প্লবতা বল অনুভব করে। বেলুনটিকে \\(2h\\) গভীরতায় নিয়ে যাওয়া হলে, সেখানে এটি \\(B\\) প্লবতা বল অনুভব করে। ধরে নাও যে পানি অসংকোচনীয় এবং বেলুন ও বায়ু সংকোচনযোগ্য। কোনটি সঠিক?",
      "q_en": "A balloon filled with air and submerged in water at a depth \\(h\\) experiences a buoyant force \\(B_0\\). The balloon is moved to a depth of \\(2h\\), where it experiences a buoyant force \\(B\\). Assume that water is incompressible and the balloon and air are compressible. Which one is correct?",
      "verifiedAgainstSolution": true,
      "why": "আর্কিমিডিসের নীতি অনুসারে প্লাবতা বল অপসারিত পানির ওজনের সমান: $B = \\rho_{water} V_{balloon} g$ যেহেতু পানি অসংকোচনীয়, তাই গভীরতা বৃদ্ধির সাথে সাথে পানির ঘনত্ব \\(\\rho_{water}\\) অপরিবর্তিত থাকে। কিন্তু গভীরতা \\(h\\) থেকে বৃদ্ধি পেয়ে \\(2h\\) হলে পানির হাইড্রোস্ট্যাটিক চাপ বৃদ্ধি পায় (\\(P_{2h} > P_h\\))। বেলুন এবং এর ভেতরের বাতাস সংকোচনযোগ্য হওয়ায় বৃহত্তর পারিপার্শ্বিক চাপের কারণে বেলুনের আয়তন হ্রাস পায়: $V(2h) < V(h)$ আয়তন কমে যাওয়ায় অপসারিত পানির পরিমাণও হ্রাস পায়, যার ফলে প্লাবতা বল পূর্বের চেয়ে কমে যায়: $B < B_0$"
    },
    {
      "answer": 1,
      "n": 20,
      "notes": "",
      "options": [
        "\\(0.78\\ \\text{J}\\)",
        "\\(1.57\\ \\text{J}\\)",
        "\\(0.20\\ \\text{J}\\)",
        "\\(3.14\\ \\text{J}\\)",
        "\\(0.39\\ \\text{J}\\)"
      ],
      "q_bn": "হুকের সূত্র মেনে চলে এমন একটি হালকা স্প্রিং-এ যখন একটি 4.0 kg ভরকে উল্লম্বভাবে ঝুলানো হয়, তখন স্প্রিংটি 2.0 cm প্রসারিত হয়। স্প্রিংটিকে তার ভারসাম্য অবস্থান থেকে 4.0 cm প্রসারিত করতে একটি বাহ্যিক বলকে কত কাজ করতে হবে?",
      "q_en": "When a 4.0 kg mass is hung vertically on a light spring that obeys Hooke's law, the spring stretches by 2.0 cm. How much work must an external agent do to stretch the spring by 4.0 cm from its equilibrium position?",
      "verifiedAgainstSolution": true,
      "why": "4.0 kg ভরের প্রভাবে স্প্রিংটির সাম্যাবস্থার প্রসারণ \\(x_1 = 2.0\\ \\text{cm} = 0.02\\ \\text{m}\\)। হুকের সূত্রানুযায়ী স্প্রিং ধ্রুবক: $k = \\frac{mg}{x_1} = \\frac{4.0\\ \\text{kg} \\times 9.8\\ \\text{m/s}^2}{0.02\\ \\text{m}} = \\frac{39.2}{0.02} = 1960\\ \\text{N/m}$ ভারসাম্য অবস্থান থেকে স্প্রিংটিকে অতিরিক্ত \\(x_2 = 4.0\\ \\text{cm} = 0.04\\ \\text{m}\\) প্রসারিত করতে বাহ্যিক বল দ্বারা কৃত কাজ: $W = \\frac{1}{2}kx_2^2 = \\frac{1}{2} \\times 1960\\ \\text{N/m} \\times (0.04\\ \\text{m})^2 = 980 \\times 0.0016 = 1.568\\ \\text{J} \\approx 1.57\\ \\text{J}$"
    }
  ],
  "set": "bdpho-15b-regional-set6",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795240981_Set-6%20Details%20Solution%202025-Cat-B.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka-North regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). The solution PDF's option lists match the question paper's option lists in order and in English content for all 20 questions, so each answer was verified by matching the solution's marked answer text to the paper's option and independently re-solved. Q1 (ball on incline), Q4 (switches/cells/resistors circuit), Q5 (two-battery circuit), Q12 (F-t graph), Q15 (two converging lenses), Q17 (three cylindrical conductors) and Q18 (two suspended masses) have figures cropped from the question PDF. Option counts: 4 options for Q1; 5 options for Q2-Q20. Q16's Bengali sentence prints 'with n = 1' in English, as printed. The (i)/(ii) labels of Q1 are printed in red in the question paper; no coloured option letters were observed.",
  "title": "15th BdPhO (2025) — Category B, Regional Round, Question Set 6"
},
  "15|C|regional|0": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149370_Category_C%20Set-1.pdf",
  "questions": [
    {
      "answer": 3,
      "n": 1,
      "notes": "",
      "options": [
        "\\(\\frac{a}{b}\\), negative x-direction (\\(\\frac{a}{b}\\), ঋণাত্মক x-অক্ষের দিকে)",
        "\\(\\frac{c}{a}\\), positive x-direction (\\(\\frac{c}{a}\\), ধনাত্মক x-অক্ষের দিকে)",
        "\\(\\frac{c}{ab^2}\\), negative x-direction (\\(\\frac{c}{ab^2}\\), ঋণাত্মক x-অক্ষের দিকে)",
        "\\(\\frac{c}{b}\\), negative x-direction (\\(\\frac{c}{b}\\), ঋণাত্মক x-অক্ষের দিকে)",
        "None (কোনটিই নয়)"
      ],
      "q_bn": "\\(\\psi(x, t) = Ae^{-a(bx+ct)^2}\\) একটি গাউসিয়ান তরঙ্গ নির্দেশ করে। এই তরঙ্গ অগ্রসরের দ্রুতি এবং দিক কোনটি?",
      "q_en": "A Gaussian wave has the form \\(\\psi(x, t) = Ae^{-a(bx+ct)^2}\\). What is the speed and direction of propagation of the wave?",
      "verifiedAgainstSolution": true,
      "why": "তরঙ্গটিকে \\(\\psi = Ae^{-ab^2\\left(x + \\frac{c}{b}t\\right)^2}\\) আকারে লিখলে দেখা যায় \\(x\\) আর \\(t\\) শুধু \\(x + vt\\) সমন্বয়ে আছে, যেখানে \\(v = \\frac{c}{b}\\)। তাই এটি ঋণাত্মক \\(x\\)-অক্ষের দিকে যাওয়া তরঙ্গ; দ্রুতি \\(\\frac{c}{b}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q2-fig.png",
      "n": 2,
      "notes": "",
      "options": [
        "\\(\\frac{2nD\\lambda}{a(\\mu-1)}\\)",
        "\\(\\frac{nD\\lambda}{a(\\mu-1)}\\)",
        "\\(\\frac{D\\lambda}{a(\\mu-1)}\\)",
        "\\(\\frac{n\\lambda}{(\\mu-1)}\\)",
        "\\(\\frac{2na\\lambda}{D(\\mu-1)}\\)"
      ],
      "q_bn": "চিত্রটি ইয়ং-এর দ্বি-চিড় পরীক্ষার একটি স্থাপন দেখায়। এটি লক্ষ্য করা যায় যে যখন \\(t\\) পুরুত্ব এবং \\(\\mu\\) প্রতিসরণাঙ্কের একটি পাতলা স্বচ্ছ শীট যেকোনো একটি স্লিটের সামনে রাখা হয়, তখন কেন্দ্রীয় চরমটি \\(n\\) ডোরা প্রস্থের সমান দূরত্ব সরে যায়। ব্যবহৃত আলোর তরঙ্গদৈর্ঘ্য \\(\\lambda\\) হলে, \\(t\\) হবে:",
      "q_en": "The figure shows a Young's double slit experimental setup. It is observed that when a thin transparent sheet of thickness \\(t\\) and refractive index \\(\\mu\\) is put in front of one of the slits, the central maximum gets shifted by a distance equal to \\(n\\) fringe widths. If the wavelength of light used is \\(\\lambda\\), then \\(t\\) will be:",
      "verifiedAgainstSolution": true,
      "why": "শীটের জন্য ওই স্লিটের আলো \\((\\mu - 1)t\\) অতিরিক্ত পথ পায়, ফলে কেন্দ্রীয় চরম সরে যায় \\(\\Delta y = \\frac{(\\mu - 1)tD}{a}\\)। ডোরার প্রস্থ \\(\\beta = \\frac{\\lambda D}{a}\\)। \\(\\Delta y = n\\beta\\) বসালে \\((\\mu - 1)t = n\\lambda\\), অর্থাৎ \\(t = \\frac{n\\lambda}{\\mu - 1}\\)।"
    },
    {
      "answer": 1,
      "n": 3,
      "notes": "",
      "options": [
        "\\(40\\ \\text{m}\\)",
        "\\(80\\ \\text{m}\\)",
        "\\(20\\ \\text{m}\\)",
        "\\(60\\ \\text{m}\\)",
        "\\(30\\ \\text{m}\\)"
      ],
      "q_bn": "একটি সুতা দু'প্রান্তে আটকানো আছে এবং এটি ৪র্থ সুরে কম্পনরত। সংশ্লিষ্ট স্থির তরঙ্গের সমীকরণ হল \\(Y = 0.3\\sin(0.157x)\\cos(200\\pi t)\\)। সুতাটির দৈর্ঘ্য হল: (সব রাশি SI এককে দেওয়া আছে।)",
      "q_en": "A string is clamped at both the ends and it is vibrating in its 4th harmonic. The equation of the corresponding stationary wave is \\(Y = 0.3\\sin(0.157x)\\cos(200\\pi t)\\). The length of the string is: (All quantities are in SI units.)",
      "verifiedAgainstSolution": true,
      "why": "দু'প্রান্ত আটকানো সুতায় \\(n\\)-তম সুরের জন্য \\(L = \\frac{n\\lambda}{2}\\), তাই ৪র্থ সুরে \\(L = 2\\lambda\\)। \\(\\sin(0.157x)\\) কে \\(\\sin(kx)\\) এর সাথে মেলালে \\(k = 0.157\\ \\text{m}^{-1}\\), অর্থাৎ \\(\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{0.157} \\approx 40\\ \\text{m}\\)। তাহলে \\(L = 2\\lambda \\approx 80\\ \\text{m}\\)।"
    },
    {
      "answer": 4,
      "n": 4,
      "notes": "প্রশ্নপত্রের ইংরেজি অংশে y = 2 mm আর বাংলা অংশে y = 2 cm ছাপা হয়েছে; প্রশ্নপত্রের নির্দেশ অনুযায়ী (দুই সংস্করণে অমিল হলে বাংলা অংশের তথ্য ব্যবহার করতে হয়) বাংলা অংশের 2 cm ধরা হয়েছে — অফিসিয়াল সমাধানও একই মান ব্যবহার করে 20000 Å দিয়েছে।",
      "options": [
        "\\(4000\\ \\text{Å}\\)",
        "\\(5000\\ \\text{Å}\\)",
        "\\(10000\\ \\text{Å}\\)",
        "\\(5 \\times 10^{-7}\\ \\text{Å}\\)",
        "\\(20000\\ \\text{Å}\\)"
      ],
      "q_bn": "একটি ইয়ং এর দ্বি-চিড় পরীক্ষা বিবেচনা কর যেখানে দুটি চিড়ের মধ্যকার দূরত্ব \\(d = 0.1\\ \\text{mm}\\)। যখন পর্দাটি \\(l = 1\\ \\text{m}\\) দূরত্বে থাকে, প্রথম চরমটি কেন্দ্রীয় চরম থেকে \\(y = 2\\ \\text{cm}\\) বিচ্যুত হয়, আলোটির তরঙ্গদৈর্ঘ্য কত?",
      "q_en": "Consider a Young's double slit experiment where the two slits are spaced \\(d = 0.1\\ \\text{mm}\\) apart. If when the screen is at a distance \\(l = 1\\ \\text{m}\\), the first bright maximum is displaced \\(y = 2\\ \\text{mm}\\) from the central maximum, what is the wavelength of the light?",
      "verifiedAgainstSolution": true,
      "why": "প্রশ্নপত্রের ইংরেজি অংশে \\(y = 2\\ \\text{mm}\\) আর বাংলা অংশে \\(y = 2\\ \\text{cm}\\) দেওয়া আছে; প্রশ্নপত্রের নির্দেশ অনুযায়ী বাংলা অংশের মানই ধরতে হয়। প্রথম উজ্জ্বল ডোরার জন্য \\(y = \\frac{\\lambda l}{d}\\), কাজেই \\(\\lambda = \\frac{yd}{l} = \\frac{(2 \\times 10^{-2})(10^{-4})}{1} = 2 \\times 10^{-6}\\ \\text{m} = 20000\\ \\text{Å}\\)। (\\(y = 2\\ \\text{mm}\\) ধরলে উত্তর হতো \\(2000\\ \\text{Å}\\), যেটা অপশনে নেই।)"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q5-fig.png",
      "n": 5,
      "notes": "",
      "options": [
        "\\(\\left(\\frac{-\\mu_0 I_1 I_2}{2\\pi x}\\right) \\hat{x}\\)",
        "\\(\\left(\\frac{\\mu_0 I_1 I_2}{2\\pi x}\\right) \\hat{x}\\)",
        "\\(\\left(\\frac{-\\mu_0 I_1 I_2}{\\pi x}\\right) \\hat{x}\\)",
        "\\(\\left(\\frac{\\mu_0 I_1 I_2}{\\pi x}\\right) \\hat{x}\\)",
        "\\(\\left(\\frac{\\mu_0 \\pi I_1 I_2}{x}\\right) \\hat{x}\\)"
      ],
      "q_bn": "\\(x = 10\\ \\text{cm}\\) দূরত্ব দ্বারা পৃথক করা দুটি সমান্তরাল পরিবাহী নীচে দেখানো চিত্রের মত একই দিকে \\(I_1 = 1.5\\ \\text{Amps}\\) এবং \\(I_2 = 2.0\\ \\text{Amps}\\) বিদ্যুৎ পরিবহন করে। প্রথমটি দ্বারা দ্বিতীয় পরিবাহীর উপর প্রতি একক দৈর্ঘ্যে কত বল প্রয়োগ করা হয়?",
      "q_en": "Two parallel conductors separated by a distance \\(x = 10\\ \\text{cm}\\) carry currents \\(I_1 = 1.5\\ \\text{Amps}\\) and \\(I_2 = 2.0\\ \\text{Amps}\\) in the same direction as shown below. What is the force per unit length exerted on the second conductor by the first?",
      "verifiedAgainstSolution": true,
      "why": "একই দিকে প্রবাহিত সমান্তরাল তড়িৎ প্রবাহ পরস্পরকে আকর্ষণ করে। প্রতি একক দৈর্ঘ্যে বলের মান \\(\\frac{\\mu_0 I_1 I_2}{2\\pi x}\\)। দ্বিতীয় পরিবাহীটা প্রথমটার \\(+x\\) দিকে আছে, তাই আকর্ষণ বল তাকে প্রথমটার দিকে, অর্থাৎ \\(-\\hat{x}\\) দিকে টানে। সুতরাং \\(\\mathbf{F}/\\ell = \\left(\\frac{-\\mu_0 I_1 I_2}{2\\pi x}\\right)\\hat{x}\\)।"
    },
    {
      "answer": 2,
      "n": 6,
      "notes": "এই প্রশ্নে মাত্র ৪টি বিকল্প (A–D) ছাপা হয়েছে।",
      "options": [
        "\\(c\\)",
        "\\(\\frac{1}{\\sqrt{2}}c\\)",
        "\\(\\frac{\\sqrt{3}}{2}c\\)",
        "\\(\\frac{\\sqrt{2}}{3}c\\)"
      ],
      "q_bn": "একটি ২ মিটার দৈর্ঘ্যের কাঠিকে পরীক্ষাগারের কাঠামোতে ১ মিটার দৈর্ঘ্যের দেখতে হলে কাঠিটিকে তার অক্ষ বরাবর কত দ্রুত গতিশীল হতে হবে?",
      "q_en": "How fast must a 2 m stick be moving along its axis if its length is observed to be 1 m from the laboratory frame?",
      "verifiedAgainstSolution": true,
      "why": "দৈর্ঘ্য সংকোচন থেকে \\(L = L_0\\sqrt{1 - v^2/c^2}\\), তাই \\(1 = 2\\sqrt{1 - v^2/c^2}\\), অর্থাৎ \\(1 - \\frac{v^2}{c^2} = \\frac{1}{4}\\)। এখান থেকে \\(v = \\frac{\\sqrt{3}}{2}c\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q7-fig.png",
      "n": 7,
      "notes": "",
      "options": [
        "\\((1.00, 1.00)\\)",
        "\\((1.37, 0.37)\\)",
        "\\((0.37, 1.37)\\)",
        "\\((1.37, 1.37)\\)",
        "\\((0.37, 0.37)\\)"
      ],
      "q_bn": "আদর্শ কার্তেসীয় স্থানাঙ্কে \\(P = (1.0\\ \\text{m}, 1.0\\ \\text{m})\\) দ্বারা একটি কণার অবস্থান প্রকাশ করা হয়। \\(30^{\\circ}\\) কোণে ঘুরানো একটি কাঠামোর সাপেক্ষে এই কণাটির অবস্থান কত?",
      "q_en": "The position of a particle is given by \\(P = (1.0\\ \\text{m}, 1.0\\ \\text{m})\\) in standard Cartesian coordinates. What is the position of this particle with respect to a frame rotated by \\(30^{\\circ}\\)?",
      "verifiedAgainstSolution": true,
      "why": "অক্ষগুলোকে \\(\\theta = 30^{\\circ}\\) ঘড়ির কাঁটার উল্টো দিকে ঘোরালে নতুন স্থানাঙ্ক হয় \\(x'_1 = x\\cos\\theta + y\\sin\\theta = 0.866 + 0.5 = 1.37\\) আর \\(x'_2 = -x\\sin\\theta + y\\cos\\theta = -0.5 + 0.866 = 0.37\\)। তাই অবস্থান \\((1.37, 0.37)\\)।"
    },
    {
      "answer": 2,
      "n": 8,
      "notes": "",
      "options": [
        "\\(40^{\\circ}\\text{C}\\)",
        "\\(45^{\\circ}\\text{C}\\)",
        "\\(50^{\\circ}\\text{C}\\)",
        "\\(55^{\\circ}\\text{C}\\)",
        "\\(35^{\\circ}\\text{C}\\)"
      ],
      "q_bn": "পরীক্ষাগারে, একই তরলের দুটি ভিন্ন পরিমাণ মিশ্রিত করা হয়। উষ্ণ নমুনার ভর (\\(m_1\\)) শীতল নমুনার ভরের (\\(m_2\\)) দ্বিগুণ। উষ্ণ নমুনার প্রাথমিক তাপমাত্রা (\\(T_1\\)) অন্য নমুনার প্রাথমিক তাপমাত্রা \\(T_2 = 30^{\\circ}\\) এর দ্বিগুণ। সাম্য তাপমাত্রা বের কর।",
      "q_en": "Two different quantities of the same fluid are mixed in the laboratory. The mass (\\(m_1\\)) of the hotter sample is twice that (\\(m_2\\)) of the cooler one. The initial temperature of the hotter sample (\\(T_1\\)) is also twice the other initial temperature \\(T_2 = 30^{\\circ}\\text{C}\\). Find the equilibrium temperature.",
      "verifiedAgainstSolution": true,
      "why": "\\(T_1 = 2 \\times 30 = 60^{\\circ}\\text{C}\\) এবং \\(m_1 = 2m_2\\)। তরল একই, তাই আপেক্ষিক তাপ সমান, ফলে \\(T_f = \\frac{m_1T_1 + m_2T_2}{m_1 + m_2} = \\frac{2(60) + 1(30)}{3} = 50^{\\circ}\\text{C}\\)।"
    },
    {
      "answer": 4,
      "n": 9,
      "notes": "প্রশ্নপত্রে γ-এর মান দেওয়া নেই; অফিসিয়াল সমাধান গ্যাসটিকে এক পরমাণুক ধরে γ = 5/3 ব্যবহার করেছে, সেই অনুযায়ীই উত্তর 0.63 T₀।",
      "options": [
        "rises to \\(1.59\\ T_0\\) (বৃদ্ধি পেয়ে \\(1.59\\ T_0\\) হয়)",
        "remains constant (একই থাকে)",
        "rises to \\(2\\ T_0\\) (বৃদ্ধি পেয়ে \\(2\\ T_0\\) হয়)",
        "falls to \\(0.5\\ T_0\\) (হ্রাস পেয়ে \\(0.5\\ T_0\\) হয়)",
        "falls to \\(0.63\\ T_0\\) (হ্রাস পেয়ে \\(0.63\\ T_0\\) হয়)"
      ],
      "q_bn": "যদি একটি আদর্শ গ্যাসের রুদ্ধতাপীয় প্রসারণে গ্যাসের আয়তন \\(V_0\\) এর দ্বিগুণ হয়ে \\(2V_0\\) হয়, তবে তাপমাত্রার ক্ষেত্রে কি ঘটবে?",
      "q_en": "In an ideal gas adiabatic expansion, if the volume of the gas doubles from \\(V_0\\) to \\(2V_0\\), then what happens to the temperature \\(T_0\\)?",
      "verifiedAgainstSolution": true,
      "why": "রুদ্ধতাপীয় প্রক্রিয়ায় \\(TV^{\\gamma-1} = \\) ধ্রুবক। গ্যাসটি এক পরমাণুক ধরে \\(\\gamma = \\frac{5}{3}\\) হলে \\(T = T_0\\left(\\frac{V_0}{2V_0}\\right)^{2/3} = T_0 2^{-2/3} \\approx 0.63\\,T_0\\), মানে গ্যাস ঠান্ডা হয়ে \\(0.63\\,T_0\\) হয়।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q10-fig.png",
      "n": 10,
      "notes": "",
      "options": [
        "\\(\\sin\\theta = 2\\mu\\)",
        "\\(\\sin\\theta/2 = \\mu/2\\)",
        "\\(\\tan\\theta/2 = \\mu\\)",
        "\\(\\tan\\theta = 2\\mu\\)",
        "\\(\\tan\\theta/2 = 2\\mu\\)"
      ],
      "q_bn": "নীচে দেখানো চিহ্নটি একটি ঘর্ষণহীন কব্জা দ্বারা সংযুক্ত দুটি সুষম পা নিয়ে গঠিত। ভূমি এবং পায়ের মধ্যে ঘর্ষণ গুণাঙ্ক হল \\(\\mu\\)। নিচের কোনটি \\(\\theta\\)-এর সর্বাধিক মান দেয় যেন চিহ্নটি ভাঁজ হয়ে গুটিয়ে না যায়?",
      "q_en": "The sign shown below consists of two uniform legs attached by a frictionless hinge. The coefficient of friction between the ground and the legs is \\(\\mu\\). Which of the following gives the maximum value of \\(\\theta\\) such that the sign will not collapse?",
      "verifiedAgainstSolution": true,
      "why": "একটা পা (ভর \\(m\\), দৈর্ঘ্য \\(L\\)) আলাদা করে নিই। প্রতিসাম্যের কারণে hinge-এ উল্লম্ব বল শূন্য, তাই পায়ের গোড়ায় normal বল \\(N = mg\\), আর hinge-এর বল পুরোপুরি অনুভূমিক এবং তা গোড়ার ঘর্ষণ বল \\(f\\)-এর সমান। Hinge-এর সাপেক্ষে টর্ক নিলে \\(NL\\sin\\frac{\\theta}{2} - mg\\frac{L}{2}\\sin\\frac{\\theta}{2} - fL\\cos\\frac{\\theta}{2} = 0\\), যা থেকে \\(f = \\frac{mg}{2}\\tan\\frac{\\theta}{2}\\)। চিহ্ন না ভাঙতে হলে \\(f \\le \\mu N = \\mu mg\\), অর্থাৎ \\(\\tan\\frac{\\theta}{2} \\le 2\\mu\\)। তাই \\(\\theta\\)-এর সর্বাধিক মান \\(\\tan\\frac{\\theta}{2} = 2\\mu\\) থেকে আসে।"
    },
    {
      "answer": 2,
      "n": 11,
      "notes": "",
      "options": [
        "\\(2.76\\ \\text{eV}\\)",
        "\\(4.76\\ \\text{eV}\\)",
        "\\(2.29\\ \\text{eV}\\)",
        "\\(0.47\\ \\text{eV}\\)",
        "\\(1.00\\ \\text{eV}\\)"
      ],
      "q_bn": "\\(4500\\ \\text{Å}\\) তরঙ্গদৈর্ঘ্যের আলো একটি Na পৃষ্ঠের উপর আপতিত হয় যার জন্য ফটোইলেকট্রনের সূচন তরঙ্গদৈর্ঘ্য হল \\(5420\\ \\text{Å}\\)। নিম্নের কোনটি সোডিয়ামের কার্য অপেক্ষক?",
      "q_en": "Light of wavelength \\(4500\\ \\text{Å}\\) is incident on a Na surface for which the threshold wavelength of the photoelectrons is \\(5420\\ \\text{Å}\\). Which of the following one is the work function of sodium?",
      "verifiedAgainstSolution": true,
      "why": "কার্য অপেক্ষক নির্ধারিত হয় সূচন তরঙ্গদৈর্ঘ্য দিয়ে: \\(\\phi = \\frac{hc}{\\lambda_0} = \\frac{12400\\ \\text{eV Å}}{5420\\ \\text{Å}} \\approx 2.29\\ \\text{eV}\\)। (আপতিত আলোর \\(4500\\ \\text{Å}\\) এখানে লাগে না।)"
    },
    {
      "answer": 3,
      "n": 12,
      "notes": "",
      "options": [
        "There is no photocurrent unless \\(v > v_0\\). (\\(v > v_0\\) ছাড়া কোনো ফটোকারেন্ট পাওয়া যায় না।)",
        "\\(v_0\\) is characteristic of the cathode material. (\\(v_0\\) ক্যাথোড উপাদানের বৈশিষ্ট্য।)",
        "Above the threshold frequency, the flux of electrons per second increases as the intensity of incident light. (সূচন কম্পাংকের উপরে, আপতিত আলোর তীব্রতার সাথে প্রতি সেকেন্ডে ইলেকট্রনের ফ্লাক্স বৃদ্ধি পায়।)",
        "The stopping potential \\(V_0\\) is proportional to \\(v^2\\). (নিবৃত্তি বিভব \\(V_0\\), \\(v^2\\) এর সমানুপাতিক।)",
        "The stopping potential is independent of the intensity. (নিবৃত্তি বিভব তীব্রতার উপর নির্ভরশীল নয়।)"
      ],
      "q_bn": "ফটোতড়িৎ ক্রিয়ার ক্ষেত্রে, তড়িৎচৌম্বকীয় বিকিরণ একটি ধাতুর পৃষ্ঠের উপর আপতিত হয়। নিচের কোনটি ফটোতড়িৎ ক্রিয়া সম্পর্কে একটি সত্য বিবৃতি নয়?",
      "q_en": "In the photoelectric effect, electromagnetic radiation is incident upon the surface of a metal. Which of the following is not a true statement about the photoelectric effect?",
      "verifiedAgainstSolution": true,
      "why": "আইনস্টাইনের সমীকরণ \\(eV_0 = h\\nu - \\phi\\) থেকে দেখা যায় নিবৃত্তি বিভব \\(\\nu\\)-এর সাথে রৈখিকভাবে বদলায়, \\(\\nu^2\\)-এর সাথে নয়। তাই (D) ভুল বিবৃতি। বাকি চারটা ঠিক: সূচন কম্পাঙ্ক \\(\\nu_0\\) আছে এবং তা ক্যাথোডের পদার্থের উপর নির্ভর করে, তীব্রতা বাড়লে ফটোইলেকট্রনের সংখ্যা বাড়ে, আর নিবৃত্তি বিভব তীব্রতার উপর নির্ভর করে না।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q13-fig.png",
      "n": 13,
      "notes": "",
      "options": [
        "\\(0.01\\ \\text{A}\\)",
        "\\(0.1\\ \\text{A}\\)",
        "\\(0.02\\ \\text{A}\\)",
        "\\(0.2\\ \\text{A}\\)",
        "\\(0.04\\ \\text{A}\\)"
      ],
      "q_bn": "নিম্নোক্ত \\(100\\ \\Omega\\) রোধের মধ্য দিয়ে তড়িৎ প্রবাহের মান কত? (সম্মুখী ঝোঁক বিশিষ্ট ডায়োডের রোধ \\(50\\ \\Omega\\))",
      "q_en": "What is the value of current through the following \\(100\\ \\Omega\\) resistor (Resistance of forward biased diode is \\(50\\ \\Omega\\))?",
      "verifiedAgainstSolution": true,
      "why": "ব্যাটারি এমন দিকে বিদ্যুৎ চালায় যে শুধু উপরের diode-টা forward-biased হয়। মাঝেরটা reverse-biased, তাই ওই শাখায় কোনো কারেন্ট যায় না। তাহলে কারেন্টের পথে সিরিজে আছে \\(100\\ \\Omega\\) রোধ, diode (\\(50\\ \\Omega\\)) আর \\(150\\ \\Omega\\) রোধ, মোট \\(R = 100 + 50 + 150 = 300\\ \\Omega\\)। তাই \\(I = \\frac{6}{300} = 0.02\\ \\text{A}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q14-fig.png",
      "n": 14,
      "notes": "",
      "options": [
        "\\(\\frac{0.5C_0\\kappa_1\\kappa_2}{\\kappa_1+\\kappa_2}\\)",
        "\\(\\frac{C_0\\kappa_1\\kappa_2}{\\kappa_1+\\kappa_2}\\)",
        "\\((\\kappa_1+\\kappa_2)C_0\\)",
        "\\(\\frac{2C_0\\kappa_1\\kappa_2}{\\kappa_1+\\kappa_2}\\)",
        "\\(\\frac{(\\kappa_1+\\kappa_2)C_0}{2}\\)"
      ],
      "q_bn": "\\(d\\) দূরত্বে থাকা \\(L^2\\) ক্ষেত্রফল বিশিষ্ট দুটি বর্গাকার ধাতব পাত দ্বারা একটি ধারক তৈরি করা হয়। পাতের মধ্যবর্তী স্থানের অর্ধেক \\(\\kappa_1\\) পরাবৈদ্যুতিক ধ্রুবক বিশিষ্ট একটি পদার্থ দিয়ে পূর্ণ। বাকি অর্ধেক \\(\\kappa_2\\) ধ্রুবক বিশিষ্ট অন্য একটি পদার্থে পূর্ণ। শূন্যস্থানে ধারকত্ব \\(C_0\\) ধরে ডিভাইসের ধারকত্ব নির্ণয় কর।",
      "q_en": "A capacitor is constructed from two square metal plates of area \\(L^2\\) separated by a distance \\(d\\). One half of the space between the plates is filled with a substance of dielectric constant (\\(\\kappa_1\\)). The other half is filled with another substance with constant (\\(\\kappa_2\\)). Calculate the capacitance of the device assuming that the free space capacitance is \\(C_0\\).",
      "verifiedAgainstSolution": true,
      "why": "দুটি dielectric পাতের মধ্যবর্তী দূরত্ব \\(d\\) বরাবর পাশাপাশি আছে, তাই প্রতিটির পুরুত্ব \\(d/2\\) এবং এরা সিরিজে দুটি ধারকের মতো কাজ করে। \\(C_0 = \\frac{\\epsilon_0 L^2}{d}\\) ধরলে \\(C_1 = \\frac{\\kappa_1\\epsilon_0 L^2}{d/2} = 2\\kappa_1 C_0\\) আর \\(C_2 = 2\\kappa_2 C_0\\)। সিরিজে \\(C = \\frac{C_1C_2}{C_1+C_2} = \\frac{2C_0\\kappa_1\\kappa_2}{\\kappa_1+\\kappa_2}\\)।"
    },
    {
      "answer": 1,
      "n": 15,
      "notes": "",
      "options": [
        "\\(m\\dot{\\phi}\\)",
        "\\(mr^2\\dot{\\phi}\\)",
        "\\(mr^2\\)",
        "\\(mr^3\\dot{\\phi}\\)",
        "\\(mr\\dot{\\phi}^2\\)"
      ],
      "q_bn": "ধর xy সমতলে \\(m\\) ভরের একটি কণার অবস্থান হল \\(\\boldsymbol{r} = (x, y, z) = (r\\cos(\\phi), r\\sin(\\phi), 0)\\)। এখানে, \\(r\\) এবং \\(\\phi\\) হল সময় \\(t\\) এর অপেক্ষক। নিচের কোনটি \\(\\boldsymbol{l}\\) এর z-উপাংশ, যেখানে \\(\\boldsymbol{l}\\) কণাটির কৌণিক ভরবেগ?",
      "q_en": "Suppose the position of a particle of mass \\(m\\) on the xy plane is \\(\\boldsymbol{r} = (x, y, z) = (r\\cos(\\phi), r\\sin(\\phi), 0)\\). Here, \\(r\\) and \\(\\phi\\) are functions of time \\(t\\). Which of the following is the z-component of \\(\\boldsymbol{l}\\), where \\(\\boldsymbol{l}\\) is the angular momentum of the particle?",
      "verifiedAgainstSolution": true,
      "why": "বেগের উপাংশ \\(\\dot{x} = \\dot{r}\\cos\\phi - r\\dot{\\phi}\\sin\\phi\\) আর \\(\\dot{y} = \\dot{r}\\sin\\phi + r\\dot{\\phi}\\cos\\phi\\)। তাহলে \\(l_z = m(x\\dot{y} - y\\dot{x}) = mr^2\\dot{\\phi}\\)।"
    },
    {
      "answer": 0,
      "n": 16,
      "notes": "প্রশ্নপত্রে বিকল্পগুলো A.–E. আকারে (বন্ধনী ছাড়া) ছাপা হয়েছে।",
      "options": [
        "\\([M^0L^1T^0], [M^0L^1T^{-3}], [M^0L^1T^{-1}], [M^0L^0T^{-3}]\\)",
        "\\([M^2L^1T^0], [M^0L^1T^{-3}], [M^0L^1T^{-1}], [M^0L^0T^{-3}]\\)",
        "\\([M^0L^1T^2], [M^0L^1T^{-3}], [M^2L^1T^{-1}], [M^0L^0T^{-3}]\\)",
        "\\([M^0L^1T^0], [M^0L^1T^{-2}], [M^0L^1T^{-1}], [M^0L^2T^{-3}]\\)",
        "\\([M^0L^1T^0], [M^0L^2T^{-3}], [M^0L^1T^{-1}], [M^0L^0T^{-3}]\\)"
      ],
      "q_bn": "\\(t\\) এর অপেক্ষক হিসেবে একটি বস্তুর বেগের সমীকরণ হলো \\(v(t) = \\frac{\\alpha}{t} + \\beta t^2 + \\gamma e^{-\\sigma t^3}\\)। \\(\\alpha, \\beta, \\gamma, \\sigma\\) এর মাত্রাগুলো কি কি?",
      "q_en": "The velocity of a body as a function of time, \\(t\\) is given by the equation \\(v(t) = \\frac{\\alpha}{t} + \\beta t^2 + \\gamma e^{-\\sigma t^3}\\). What are the dimensions of \\(\\alpha, \\beta, \\gamma, \\sigma\\)?",
      "verifiedAgainstSolution": true,
      "why": "\\(v(t)\\)-এর প্রতিটি পদের মাত্রা \\(LT^{-1}\\), আর exponential-এর ভেতরের রাশি মাত্রাহীন হতে হবে। \\(\\frac{\\alpha}{t}\\) থেকে \\([\\alpha] = LT^{-1} \\cdot T = L\\)। \\(\\beta t^2\\) থেকে \\([\\beta] = LT^{-3}\\)। \\(\\gamma e^{(\\cdot)}\\) থেকে \\([\\gamma] = LT^{-1}\\)। আর \\(\\sigma t^3\\) মাত্রাহীন, তাই \\([\\sigma] = T^{-3}\\)। এটা (A)-এর সাথে মেলে।"
    },
    {
      "answer": 3,
      "n": 17,
      "notes": "",
      "options": [
        "\\(L\\)",
        "\\(L^3\\)",
        "\\(1/L^2\\)",
        "\\(1/L\\)",
        "\\(L^2\\)"
      ],
      "q_bn": "একটি সলিনয়েডের মোট পাক সংখ্যা এবং প্রস্থচ্ছেদের ক্ষেত্রফল নির্দিষ্ট। তবে, পাকের মধ্যকার দূরত্ব নিয়ন্ত্রণের মাধ্যমে এর দৈর্ঘ্য \\(L\\) পরিবর্তন করা হয়। সলিনয়েডের আবেশাঙ্ক ..... এর সমানুপাতিক।",
      "q_en": "The total number of turns and cross-section area in a solenoid is fixed. However, its length \\(L\\) is varied by adjusting the separation between windings. The inductance of solenoid will be proportional to:",
      "verifiedAgainstSolution": true,
      "why": "সলিনয়েডের আবেশাঙ্ক \\(L_{\\text{ind}} = \\frac{\\mu_0 N^2 A}{L}\\)। \\(N\\) আর \\(A\\) ধ্রুব হলে \\(L_{\\text{ind}} \\propto \\frac{1}{L}\\)।"
    },
    {
      "answer": 2,
      "n": 18,
      "notes": "",
      "options": [
        "\\(120\\pi\\ \\text{Hz}\\)",
        "\\(21600\\ \\text{Hz}\\)",
        "\\(60\\ \\text{Hz}\\)",
        "\\(3400\\ \\text{Hz}\\)",
        "\\(60\\pi\\ \\text{Hz}\\)"
      ],
      "q_bn": "রোধ \\(R = 50\\ \\text{ohm}\\) এবং ভোল্টেজ উৎস V বিশিষ্ট একটি সাধারণ AC বর্তনীতে, জেনারেটরের রৈখিক কম্পাঙ্ক বের কর যদি \\(t = \\frac{1}{720}\\ \\text{s}\\) সময়ে \\(V = 0.50V_m\\) হয়। (ধর \\(t = 0\\) তে \\(V = 0\\)।)",
      "q_en": "In a simple AC circuit involving only a resistor \\(R = 50\\ \\text{ohm}\\) and a voltage source V, find the linear frequency of the generator if \\(V = 0.50V_m\\) at time \\(t = \\frac{1}{720}\\ \\text{s}\\). (Assume \\(V = 0\\) at \\(t = 0\\) also.)",
      "verifiedAgainstSolution": true,
      "why": "\\(t = 0\\) তে \\(V = 0\\), তাই উৎসটা \\(V = V_m\\sin\\omega t\\)। \\(t = \\frac{1}{720}\\ \\text{s}\\)-এ \\(\\sin\\omega t = 0.5\\), প্রথমবারের জন্য \\(\\omega t = \\frac{\\pi}{6}\\), ফলে \\(\\omega = \\frac{\\pi}{6} \\times 720 = 120\\pi\\ \\text{rad/s}\\)। তাহলে \\(f = \\frac{\\omega}{2\\pi} = 60\\ \\text{Hz}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q19-fig.png",
      "n": 19,
      "notes": "",
      "options": [
        "\\(\\frac{\\omega}{2}\\)",
        "\\(\\omega\\)",
        "\\(\\sqrt{2}\\omega\\)",
        "\\(2\\omega\\)",
        "\\(4\\omega\\)"
      ],
      "q_bn": "একটি হালকা, সুষম, আদর্শ স্প্রিং এর এক প্রান্ত আটকানো হয়েছে। যদি একটি ভর অন্য প্রান্তে সংযুক্ত থাকে, তাহলে সিস্টেমটি কৌণিক কম্পাঙ্ক \\(\\omega\\) সহ দোদুল্যমান হয়। এখন ধর স্প্রিংটির অন্য প্রান্তও আটকানো হয়, তারপর একে অর্ধেকে কাটা হয়। ভরটি দুটি অর্ধ স্প্রিং এর মধ্যে সংযুক্ত করা হয়। দোলনের নতুন কৌণিক কম্পাঙ্ক হলো",
      "q_en": "A light, uniform, ideal spring is fixed at one end. If a mass is attached to the other end, the system oscillates with angular frequency \\(\\omega\\). Now suppose the spring is fixed at the other end, then cut in half. The mass is attached between the two half springs. The new angular frequency of oscillations is",
      "verifiedAgainstSolution": true,
      "why": "\\(k\\) ধ্রুবকের স্প্রিং আর ভর \\(m\\) হলে \\(\\omega = \\sqrt{k/m}\\)। স্প্রিং অর্ধেক করে কাটলে প্রতিটি অংশের ধ্রুবক দ্বিগুণ, মানে \\(2k\\)। ভরটা এমন দুটি স্প্রিংয়ের মাঝে বসানো, যাদের দূরের প্রান্ত দুটি আটকানো, তাই এরা parallel-এ কাজ করে এবং \\(k_{\\text{eff}} = 2k + 2k = 4k\\)। তাই \\(\\omega' = \\sqrt{\\frac{4k}{m}} = 2\\omega\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set1-q20-fig.png",
      "n": 20,
      "notes": "",
      "options": [
        "\\(k = k_1 + k_2\\) and \\(l = \\frac{l_1l_2}{l_1+l_2}\\)",
        "\\(k = k_1 + k_2\\) and \\(l = \\frac{l_1k_1+l_2k_2}{k_1+k_2}\\)",
        "\\(k = k_1 + k_2\\) and \\(l = \\frac{l_1k_2+l_2k_1}{k_1+k_2}\\)",
        "\\(k = \\frac{l_1k_1+l_2k_2}{l_1+l_2}\\) and \\(l = \\frac{l_1k_1+l_2k_2}{k_1+k_2}\\)",
        "\\(k = \\frac{l_1k_2+l_2k_1}{l_1+l_2}\\) and \\(l = \\frac{l_1k_2+l_2k_1}{k_1+k_2}\\)"
      ],
      "q_bn": "\\(\\boldsymbol{l_1}\\) সাম্যাবস্থার দৈর্ঘ্য এবং \\(\\boldsymbol{k_1}\\) স্প্রিং ধ্রুবক বিশিষ্ট একটি স্প্রিংকে \\(\\boldsymbol{l_2}\\) সাম্যাবস্থার দৈর্ঘ্য এবং \\(\\boldsymbol{k_2}\\) স্প্রিং ধ্রুবক বিশিষ্ট একটি স্প্রিং এর সাথে সমান্তরালে রাখা হয়। উভয় প্রান্তে F বল প্রয়োগ করা হয়। স্প্রিংদ্বয়ের এই সমবায় \\(\\boldsymbol{k}\\) স্প্রিং ধ্রুবক এবং \\(\\boldsymbol{l}\\) সাম্যাবস্থার দৈর্ঘ্য বিশিষ্ট একটি একক স্প্রিং এর মত কাজ করে যেখানে,",
      "q_en": "A spring of relaxed length \\(\\boldsymbol{l_1}\\) and spring constant \\(\\boldsymbol{k_1}\\) is placed 'in parallel' with a spring of relaxed length \\(\\boldsymbol{l_2}\\) and spring constant \\(\\boldsymbol{k_2}\\). A force F is applied to each end. The combination of the springs acts like a single spring with spring constant \\(\\boldsymbol{k}\\) and relaxed length \\(\\boldsymbol{l}\\) where,",
      "verifiedAgainstSolution": true,
      "why": "Parallel-এ স্প্রিং দুটির দৈর্ঘ্য সমান (\\(l\\)) থাকে আর বল যোগ হয়: \\(F = k_1(l-l_1) + k_2(l-l_2) = (k_1+k_2)l - (k_1l_1+k_2l_2)\\)। তাই সম্মিলিত স্প্রিং ধ্রুবক \\(k = k_1 + k_2\\), আর সাম্যাবস্থায় \\(F = 0\\), অর্থাৎ \\(l = \\frac{k_1l_1+k_2l_2}{k_1+k_2}\\)।"
    }
  ],
  "set": "bdpho-15c-regional-set1",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243545_Set-1%20Details%20Solution%202025-Cat-C.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Bogra regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q2 (Young's setup), Q5 (parallel conductors), Q7 (rotated frame), Q10 (A-frame sign), Q13 (diode circuit), Q14 (dielectric capacitor), Q19 (half springs) and Q20 (parallel springs) have figures cropped from the question PDF at 300 DPI. Q6 has only 4 options (A-D); all other questions have 5 options. NOTE: olympiads-data.js lists the question PDF as 1740149370_Category_C_Set-1.pdf (underscore before Set-1), which returns HTTP 404; the working URL uses a space (1740149370_Category_C%20Set-1.pdf) as linked from the live bdpho.org listing — the live site link needs fixing.",
  "title": "15th BdPhO (2025) — Category C, Regional Round, Question Set 1"
},
  "15|C|regional|1": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149388_Cat-C%20Set-2.pdf",
  "questions": [
    {
      "answer": 3,
      "n": 1,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের লেবেলটি কমলা রঙে ছাপা হয়েছে; রং উত্তর-সংকেত নয় — অফিসিয়াল সমাধানে উত্তর (D)।",
      "options": [
        "\\(\\frac{45}{32}MR^2\\)",
        "\\(\\frac{7}{6}MR^2\\)",
        "\\(\\frac{8}{5}MR^2\\)",
        "\\(\\frac{5}{2}MR^2\\)",
        "\\(\\frac{15}{8}MR^2\\)"
      ],
      "q_bn": "একটি \\(2R\\) ব্যাসার্ধের সুষম সমতলীয় চাকতির কেন্দ্রে \\(R\\) ব্যাসার্ধের একটি ছিদ্র করা হয়েছে। এর ফলে প্রাপ্ত এনুলাসটিকে এর ব্যাস বরাবর অর্ধবিভক্ত করা হলো। এই অবশিষ্ট আকৃতির ভর \\(M\\)। মূল চাকতির ঘূর্ণন প্রতিসাম্য অক্ষের সাপেক্ষে এই আকৃতিটির জড়তার ভ্রামক কত?",
      "q_en": "A flat uniform disk of radius \\(2R\\) has a hole of radius \\(R\\) removed from the center. The resulting annulus is then cut in half along the diameter. The remaining shape has mass \\(M\\). What is the moment of inertia of this shape, about the axis of rotational symmetry of the original disk?",
      "verifiedAgainstSolution": true,
      "why": "পুরো এনুলাসের (বাইরের ব্যাসার্ধ \\(2R\\), ভেতরের \\(R\\)) ভর \\(2M\\) হলে কেন্দ্রীয় অক্ষের সাপেক্ষে জড়তার ভ্রামক \\(\\frac{1}{2}(2M)\\left[R^2 + (2R)^2\\right] = 5MR^2\\)। ব্যাস বরাবর কাটলে দুটি সমান অর্ধেক পাই, যাদের অক্ষ থেকে দূরত্বের বণ্টন একই, তাই প্রতিটির ভ্রামক এর অর্ধেক: \\(I = \\frac{5}{2}MR^2\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set2-q2-fig.png",
      "n": 2,
      "notes": "প্রশ্নের মূল পাঠে প্রিজমের প্রতিসরাঙ্ক \\(n\\) লেখা, চিত্রে \\(n_r\\); বিকল্পগুলোতে \\(n_r\\) ব্যবহৃত হয়েছে।",
      "options": [
        "\\(\\left(\\frac{n_r}{n_i} + 1\\right)\\alpha\\)",
        "\\(\\left(\\frac{n_r}{n_i} - 1\\right)\\alpha\\)",
        "\\(\\left(\\frac{n_i}{n_r} - 1\\right)\\alpha\\)",
        "\\(\\left(\\frac{n_i}{n_r} + 1\\right)\\alpha\\)",
        "\\((n_r - 1)\\alpha\\)"
      ],
      "q_bn": "\\(\\alpha\\) প্রিজম কোণ বিশিষ্ট একটি প্রিজমের উপর আলো প্রায় অভিলম্বিক আপতন কোণে আপতিত হয়। প্রিজমটি \\(n\\) প্রতিসরাঙ্ক বিশিষ্ট উপাদান দিয়ে তৈরি এবং আলোটি \\(n_i\\) প্রতিসরাঙ্কের মাধ্যম থেকে আপতিত হয় এবং একই মাধ্যমে নির্গত হয়। ক্ষুদ্র কোণের সন্নিকর্ষ ব্যবহার করে বিচ্যুতি কোণ বের কর।",
      "q_en": "Light is incident at near normal incidence angle on a prism of apex angle \\(\\alpha\\). The prism is made of a substance of refractive index \\(n\\), and the light comes from and returns to medium \\(n_i\\). Find the angle of deviation using the small angle approximation.",
      "verifiedAgainstSolution": true,
      "why": "পাতলা প্রিজম আর প্রায় অভিলম্বিক আপতনের জন্য বিচ্যুতি \\(\\delta = (n_{rel} - 1)\\alpha\\), যেখানে \\(n_{rel}\\) হলো চারপাশের মাধ্যমের সাপেক্ষে প্রিজমের প্রতিসরাঙ্ক। এখানে \\(n_{rel} = \\frac{n_r}{n_i}\\), তাই \\(\\delta = \\left(\\frac{n_r}{n_i} - 1\\right)\\alpha\\)।"
    },
    {
      "answer": 2,
      "n": 3,
      "notes": "",
      "options": [
        "\\(3.002\\ \\text{Å}\\)",
        "\\(2.980\\ \\text{Å}\\)",
        "\\(3.007\\ \\text{Å}\\)",
        "\\(2.933\\ \\text{Å}\\)",
        "\\(3.07\\ \\text{Å}\\)"
      ],
      "q_bn": "\\(3.00\\ \\text{Å}\\) তরঙ্গদৈর্ঘ্যের এক্স-রে একটি পদার্থের উপর আপতিত হল। কম্পটন ক্রিয়ার দরুন, \\(45.0^{\\circ}\\) কোণে প্রাপ্ত বিক্ষিপ্ত এক্স-রেগুলোর একটি ভিন্ন তরঙ্গদৈর্ঘ্য রয়েছে। বিক্ষিপ্ত তরঙ্গদৈর্ঘ্যটি বের কর।",
      "q_en": "X-rays of wavelength \\(3.00\\ \\text{Å}\\) are incident on a substance. The scattered X-rays observed at \\(45.0^{\\circ}\\) have a different wavelength due to the Compton effect. Find the scattered wavelength.",
      "verifiedAgainstSolution": true,
      "why": "কম্পটন শিফট \\(\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta) = 0.02426\\ \\text{Å} \\times (1 - \\cos 45^{\\circ}) \\approx 0.0071\\ \\text{Å}\\)। তাই \\(\\lambda' = 3.00 + 0.0071 \\approx 3.007\\ \\text{Å}\\)।"
    },
    {
      "answer": 4,
      "n": 4,
      "notes": "",
      "options": [
        "\\(r_{\\mu} = r_H\\)",
        "\\(r_{\\mu} = 207r_H\\)",
        "\\(r_{\\mu} = 207^2r_H\\)",
        "\\(r_{\\mu} = \\frac{r_H}{207^2}\\)",
        "\\(r_{\\mu} = \\frac{r_H}{207}\\)"
      ],
      "q_bn": "\\(\\mu\\)-মেসনের আধান ইলেকট্রনের আধানের সমান, কিন্তু এর ভর বৃহত্তর যা হলো \\(m_{\\mu} = 207\\ m_e\\)। হাইড্রোজেন-সদৃশ পরমাণুর ব্যাসার্ধের তুলনায় \\(\\mu^-\\) দ্বারা প্রদক্ষিণরত \\(Ze\\) আধানের নিউক্লিয়াস বিশিষ্ট একটি \\(\\mu\\)-মেসোনিক পরমাণুর ব্যাসার্ধ বোর তত্ত্ব ব্যবহার করে বের কর।",
      "q_en": "The \\(\\mu\\)-meson has the same charge as the electron, but a greater mass \\(m_{\\mu} = 207\\ m_e\\). Use Bohr theory to find the radius of a \\(\\mu\\)-mesonic atom with nucleus of charge \\(Ze\\) orbited by the \\(\\mu^-\\) as compared to the radius of the hydrogen-like atom.",
      "verifiedAgainstSolution": true,
      "why": "বোর তত্ত্বে ব্যাসার্ধ \\(r_n = \\frac{4\\pi\\epsilon_0 \\hbar^2 n^2}{Ze^2 m}\\) — একই \\(n\\) আর \\(Z\\)-এর জন্য এটি প্রদক্ষিণকারী কণার ভরের ব্যস্তানুপাতিক। তাই \\(r_{\\mu} = r_H \\frac{m_e}{m_{\\mu}} = \\frac{r_H}{207}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set2-q5-fig.png",
      "n": 5,
      "notes": "",
      "options": [
        "\\(1\\)",
        "\\(\\frac{k_1}{k_2}\\)",
        "\\(\\frac{k_2}{k_1}\\)",
        "\\(\\left(\\frac{k_1}{k_2}\\right)^2\\)",
        "\\(\\left(\\frac{k_2}{k_1}\\right)^2\\)"
      ],
      "q_bn": "চিত্রানুযায়ী \\(k_1\\) এবং \\(k_2\\) স্প্রিং ধ্রুবক বিশিষ্ট দুটি স্প্রিং শ্রেণি সমবায়ে সংযুক্ত এবং প্রসারিত। তাদের বিভব শক্তির অনুপাত, \\(U_1/U_2\\) কত?",
      "q_en": "Two springs of spring constants \\(k_1\\) and \\(k_2\\), respectively, are connected in series and stretched, as shown below. What is the ratio of their potential energies, \\(U_1/U_2\\)?",
      "verifiedAgainstSolution": true,
      "why": "শ্রেণি সমবায়ে দুটি স্প্রিংয়ে একই বল \\(F\\) কাজ করে, আর প্রতিটিতে জমা শক্তি \\(U = \\frac{F^2}{2k}\\)। তাই \\(\\frac{U_1}{U_2} = \\frac{1/k_1}{1/k_2} = \\frac{k_2}{k_1}\\)।"
    },
    {
      "answer": 3,
      "n": 6,
      "notes": "",
      "options": [
        "\\(\\psi(x, t) = A \\sin 2\\pi \\left(\\frac{tx^3}{a} + \\frac{t}{b}\\right)^2\\)",
        "\\(\\psi(z, t) = Ae^{-i(kz - \\omega t)}\\)",
        "\\(\\psi(r, t) = \\left(\\frac{A}{r}\\right) \\cos k(r \\mp vt)\\)",
        "both (B) and (C) ((B) ও (C) উভয়টি)",
        "None (কোনোটিই নয়)"
      ],
      "q_bn": "নিম্নের কোনটি কোন-কোনটি অগ্রগামী তরঙ্গকে প্রকাশ করে?",
      "q_en": "Which of the following one represent(s) traveling wave(s)?",
      "verifiedAgainstSolution": true,
      "why": "অগ্রগামী তরঙ্গ হতে হলে \\(x\\) আর \\(t\\)-কে \\(f(x \\mp vt)\\) আকারে থাকতে হয়। (A)-তে \\(\\left(\\frac{tx^3}{a} + \\frac{t}{b}\\right)^2\\) এই আকারে লেখা যায় না, তাই এটি অগ্রগামী তরঙ্গ নয়। (B) হলো সমতল তরঙ্গ \\(e^{-i(kz - \\omega t)}\\), আর (C) \\(\\frac{A}{r}\\cos k(r \\mp vt)\\) হলো বাইরের দিকে বা ভেতরের দিকে চলা গোলীয় তরঙ্গ। তাই (B) আর (C) দুটোই অগ্রগামী তরঙ্গ।"
    },
    {
      "answer": 1,
      "n": 7,
      "notes": "",
      "options": [
        "\\(5\\ \\text{N}\\)",
        "\\(4\\ \\text{N}\\)",
        "\\(3\\ \\text{N}\\)",
        "\\(2\\ \\text{N}\\)",
        "\\(1\\ \\text{N}\\)"
      ],
      "q_bn": "\\(m = 1\\ \\text{kg}\\) ভরের একটি বস্তু একমাত্রিকভাবে গতিশীল এবং এর অবস্থানের সাথে সময়ের সম্পর্কের রূপ হলো: \\(x = 2t^2 + t + 2\\) যেখানে \\(x\\) মিটার এককে অবস্থান এবং \\(t\\) সেকেন্ড এককে সময় নির্দেশ করে। নিম্নের কোনটি বস্তুর উপর ক্রিয়াশীল বলকে প্রকাশ করে?",
      "q_en": "An object of mass \\(m = 1\\ \\text{kg}\\) is set in motion in one dimension and has a position time relationship of the form: \\(x = 2t^2 + t + 2\\), where \\(x\\) is the position in meters and \\(t\\) is the time in seconds. Which of the following represents the force acting on the object?",
      "verifiedAgainstSolution": true,
      "why": "অবস্থানের প্রথম অন্তরক বেগ এবং দ্বিতীয় অন্তরক ত্বরণ দেয়: \\(v = \\frac{dx}{dt} = 4t + 1\\), \\(a = \\frac{d^2x}{dt^2} = 4\\ \\text{m/s}^2\\)। নিউটনের দ্বিতীয় সূত্র থেকে \\(F = ma = (1\\ \\text{kg})(4\\ \\text{m/s}^2) = 4\\ \\text{N}\\)।"
    },
    {
      "answer": 2,
      "n": 8,
      "notes": "অফিসিয়াল সমাধান স্পষ্ট করে যে λ ঘনত্বগুলো ল্যাব ফ্রেমের মান — তাই নিট আধান শূন্য।",
      "options": [
        "\\(\\frac{\\lambda}{2\\pi\\epsilon_0 r}\\)",
        "\\(\\frac{\\lambda}{2\\pi\\epsilon_0 r}\\frac{v^2}{c^2}\\)",
        "\\(0\\)",
        "\\(\\frac{\\lambda}{2\\pi\\epsilon_0 r}\\frac{v}{c}\\)",
        "\\(\\frac{\\lambda}{2\\pi\\epsilon_0 r}\\frac{v}{\\sqrt{1-\\left(\\frac{v}{c}\\right)^2}}\\)"
      ],
      "q_bn": "\\(z\\) অক্ষের উপর একটি অসীম দৈর্ঘ্যের তার স্থির থাকা \\(\\lambda\\) রৈখিক আধান ঘনত্ব বিশিষ্ট ধনাত্মক আধান এবং \\(z\\) অক্ষের দিকে \\(v\\) দ্রুতিতে গতিশীল \\(-\\lambda\\) রৈখিক আধান ঘনত্ব বিশিষ্ট ঋণাত্মক আধান দ্বারা গঠিত। তারের বাইরের বিন্দুগুলোতে তড়িৎ ক্ষেত্র \\(E\\) (মান) নির্ণয় কর।",
      "q_en": "An infinitely long wire on the \\(z\\) axis is composed of positive charges with linear charge density \\(\\lambda\\) which are at rest, and negative charges with linear charge density \\(-\\lambda\\) moving with speed \\(v\\) in the \\(z\\) direction. Determine the electric field \\(E\\) (magnitude) at points outside the wire.",
      "verifiedAgainstSolution": true,
      "why": "আধান ঘনত্বগুলো ল্যাবের ফ্রেমের মান হিসেবে দেওয়া: স্থির \\(+\\lambda\\) আর চলমান \\(-\\lambda\\)। তাই ল্যাবে প্রতি একক দৈর্ঘ্যে মোট আধান \\(\\lambda - \\lambda = 0\\)। গাউসের সূত্র অনুযায়ী তারের বাইরে তড়িৎ ক্ষেত্র শূন্য (চলমান আধানের কারণে শুধু চৌম্বকক্ষেত্র থাকে), তাই \\(E = 0\\)।"
    },
    {
      "answer": 3,
      "n": 9,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের লেবেলটি কমলা রঙে ছাপা হয়েছে; রং উত্তর-সংকেত নয়। অফিসিয়াল সমাধান ধরে নেয় তারটি xy-সমতলে x-অক্ষের সাথে +45° কোণে আছে, তাই বল −k̂ দিকে; −45° হলে উত্তর (A) হতো।",
      "options": [
        "\\(70.7\\ \\hat{k}\\ \\text{N}\\)",
        "\\(141.4\\ \\hat{k}\\ \\text{N}\\)",
        "\\(-141.4\\ \\hat{k}\\ \\text{N}\\)",
        "\\(-70.7\\ \\hat{k}\\ \\text{N}\\)",
        "\\(0\\)"
      ],
      "q_bn": "\\(x\\) অক্ষের দিকে \\(100\\ \\text{Tesla}\\) সুষম চৌম্বকক্ষেত্র বিশিষ্ট একটি অঞ্চলে \\(100\\ \\text{cm}\\) দৈর্ঘ্যের একটি তারের মধ্য দিয়ে \\(1.0\\ \\text{Amp}\\) তড়িৎ প্রবাহিত হয়। তারটি \\(x\\) অক্ষের সাথে \\(\\theta = 45^{\\circ}\\) কোণ তৈরি করলে তারের উপর প্রযুক্ত চৌম্বক বল কত?",
      "q_en": "A wire \\(100\\ \\text{cm}\\) in length carries a current of \\(1.0\\ \\text{Amp}\\) in a region where a uniform magnetic field has a magnitude of \\(100\\ \\text{Tesla}\\) in the \\(x\\)-direction. What is the magnetic force on the wire if \\(\\theta = 45^{\\circ}\\) is the angle between the wire and the \\(x\\) axis?",
      "verifiedAgainstSolution": true,
      "why": "বলের মান \\(F = ILB\\sin\\theta = (1.0\\ \\text{A})(1.0\\ \\text{m})(100\\ \\text{T})\\sin 45^{\\circ} = 70.7\\ \\text{N}\\)। বলটি তার ও চৌম্বকক্ষেত্র উভয়ের লম্ব, তাই এর দিক \\(\\pm\\hat{k}\\)। \\(xy\\)-সমতলে \\(x\\)-অক্ষের সাথে তারটি \\(+45^{\\circ}\\) কোণে আছে ধরলে \\(\\vec{L} \\times \\vec{B} \\propto -\\sin 45^{\\circ}\\hat{k}\\), অর্থাৎ \\(\\vec{F} = -70.7\\hat{k}\\ \\text{N}\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15c-regional-set2-q10-fig.png",
      "n": 10,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের লেবেলটি কমলা রঙে ছাপা হয়েছে; রং উত্তর-সংকেত নয় — অফিসিয়াল সমাধানে উত্তর (E)।",
      "options": [
        "\\(0\\ \\text{N}\\)",
        "\\(808\\ \\text{N}\\)",
        "\\(720\\ \\text{N}\\)",
        "\\(500\\ \\text{N}\\)",
        "\\(231\\ \\text{N}\\)"
      ],
      "q_bn": "চিত্রানুযায়ী \\(10\\ \\text{m}\\) দৈর্ঘ্য এবং \\(200\\ \\text{N}\\) ওজনের একটি অনুভূমিক বীম একটি দেয়ালের সাথে আটকানো আছে। দূরের প্রান্তটি একটি দড়ি দ্বারা সংযুক্ত আছে যা বীমের সাথে \\(60^{\\circ}\\) কোণ তৈরি করে। \\(500\\ \\text{N}\\) ওজনের একজন ব্যক্তি দেয়াল থেকে \\(2\\ \\text{m}\\) দূরে দাঁড়িয়ে আছে। তারের মধ্যে টান কত?",
      "q_en": "A horizontal beam of length \\(10\\ \\text{m}\\) and weight \\(200\\ \\text{N}\\) is attached to a wall as shown. The far end is supported by a cable which makes an angle of \\(60^{\\circ}\\) with the beam. A \\(500\\ \\text{N}\\) person stands \\(2\\ \\text{m}\\) from the wall. What is the tension in the cable?",
      "verifiedAgainstSolution": true,
      "why": "দেয়ালের hinge-এর সাপেক্ষে torque নিই। দূরের প্রান্তে (\\(10\\ \\text{m}\\) দূরে) দড়ির টানের উল্লম্ব উপাংশ \\(T\\sin 60^{\\circ}\\)। সাম্যাবস্থায় \\(T\\sin 60^{\\circ} \\times 10 = 200 \\times 5 + 500 \\times 2 = 2000\\ \\text{N m}\\)। তাই \\(T = \\frac{2000}{10 \\times 0.866} \\approx 231\\ \\text{N}\\)।"
    },
    {
      "answer": 0,
      "n": 11,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের লেবেলটি কমলা রঙে ছাপা হয়েছে; রং উত্তর-সংকেত নয় — অফিসিয়াল সমাধানে উত্তর (A)।",
      "options": [
        "\\(\\left(\\frac{1}{6} - \\frac{\\pi}{32}\\right)ML^2\\)",
        "\\(\\left(\\frac{1}{12} - \\frac{\\pi}{64}\\right)ML^2\\)",
        "\\(\\left(\\frac{\\pi}{24} - \\frac{1}{3\\pi}\\right)ML^2\\)",
        "\\(\\left(\\frac{1}{2\\pi} - \\frac{1}{16}\\right)ML^2\\)",
        "\\(\\left(\\frac{1}{2\\pi} - \\frac{1}{8}\\right)ML^2\\)"
      ],
      "q_bn": "\\(M\\) ভর এবং \\(L\\) বাহুবিশিষ্ট একটি সমতলীয় সুষম বর্গক্ষেত্র বিবেচনা কর। এই বর্গক্ষেত্র থেকে একটি বৃত্ত এমনভাবে কাট যার ব্যাস বর্গক্ষেত্রের বাহুর দৈর্ঘ্যের সমান এবং কেন্দ্র বর্গক্ষেত্রের কেন্দ্রে অবস্থিত। বর্গক্ষেত্রের তলের সাথে অভিলম্বিক এবং এর কেন্দ্রগামী একটি অক্ষের সাপেক্ষে অবশিষ্ট অংশের জড়তার ভ্রামক কত?",
      "q_en": "Consider a flat uniform square of mass \\(M\\) and side length \\(L\\). Cut a circle out of the square that has a diameter equal to the length of the side of the square, with the same center as the square. What is the moment of inertia of the remaining shape about an axis through the center and perpendicular to the plane of the square?",
      "verifiedAgainstSolution": true,
      "why": "বর্গক্ষেত্রের কেন্দ্রগামী লম্ব অক্ষের সাপেক্ষে \\(I_{sq} = \\frac{ML^2}{6}\\)। কেটে নেওয়া বৃত্তের ব্যাস \\(L\\), তাই ক্ষেত্রফল \\(\\frac{\\pi L^2}{4}\\) আর ভর \\(m_c = \\frac{\\pi}{4}M\\)। এর জড়তার ভ্রামক \\(\\frac{1}{2}m_c\\left(\\frac{L}{2}\\right)^2 = \\frac{\\pi ML^2}{32}\\)। তাই অবশিষ্ট অংশের \\(I = \\frac{ML^2}{6} - \\frac{\\pi ML^2}{32} = \\left(\\frac{1}{6} - \\frac{\\pi}{32}\\right)ML^2\\)।"
    },
    {
      "answer": 4,
      "n": 12,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের লেবেলটি কমলা রঙে ছাপা হয়েছে; রং উত্তর-সংকেত নয় — অফিসিয়াল সমাধানে উত্তর (E)।",
      "options": [
        "\\(0\\)",
        "\\(\\mu_0 I/2\\pi r\\)",
        "\\(\\mu_0 I/r\\)",
        "\\(\\mu_0 I/\\pi r\\)",
        "\\(\\mu_0 I/2r\\)"
      ],
      "q_bn": "\\(I\\) তড়িৎবাহী \\(r\\) ব্যাসার্ধের একটি বৃত্তাকার রিং এর কেন্দ্রে চৌম্বকক্ষেত্র কত?",
      "q_en": "What is the magnetic field at the center of a circular ring of radius \\(r\\) that carries current \\(I\\)?",
      "verifiedAgainstSolution": true,
      "why": "Biot-Savart সূত্র অনুযায়ী রিংয়ের প্রতিটি অংশ \\(dl\\) কেন্দ্রগামী রেখার সাথে লম্ব, তাই \\(B = \\frac{\\mu_0 I}{4\\pi r^2}\\oint dl = \\frac{\\mu_0 I}{4\\pi r^2} \\cdot 2\\pi r = \\frac{\\mu_0 I}{2r}\\)।"
    },
    {
      "answer": 0,
      "n": 13,
      "notes": "",
      "options": [
        "2.5",
        "0.5",
        "0.7",
        "1.4",
        "1"
      ],
      "q_bn": "একই আয়তনের তিনটি ঘনাকার ব্লক যথাক্রমে কাঠ, স্টাইরোফোম এবং প্লাস্টিক দিয়ে তৈরি। প্লাস্টিক ব্লককে পানিতে রাখলে এর আয়তনের অর্ধেক ডুবে যায়। যদি কাঠের ব্লকটির উপরে প্লাস্টিকের ব্লক দিয়ে পানিতে রাখা হয়, তবে কাঠের ব্লকটি সম্পূর্ণরূপে নিমজ্জিত হয়। একইভাবে, যদি স্টাইরোফোম ব্লকটির উপরে প্লাস্টিকের ব্লক দিয়ে তেলে স্থাপন করা হয়, তবে স্টাইরোফোম ব্লকটি সম্পূর্ণরূপে নিমজ্জিত হয়। তেলের ঘনত্ব পানির 0.7 গুণ। কাঠের ঘনত্ব এবং স্টাইরোফোমের ঘনত্বের অনুপাত, \\(\\rho_w/\\rho_s\\) কত?",
      "q_en": "Three cubical blocks of the same volume are made out of wood, styrofoam, and plastic. When the plastic block is placed in water, half of its volume is submerged. If the wooden block is placed in water with the plastic block on top, the wooden block is just fully submerged. Similarly, if the styrofoam block is placed in oil with the plastic block on top, the styrofoam block is just fully submerged. The density of oil is 0.7 times that of the water. What is the ratio of the density of wood to the density of styrofoam, \\(\\rho_w/\\rho_s\\)?",
      "verifiedAgainstSolution": true,
      "why": "পানির ঘনত্ব \\(\\rho_0\\) ধরি। প্লাস্টিক অর্ধেক ডোবে, তাই \\(\\rho_p = 0.5\\rho_0\\)। উপরে প্লাস্টিক নিয়ে কাঠ ঠিক সম্পূর্ণ ডোবে, তাই \\((\\rho_w + \\rho_p)V = \\rho_0 V\\) থেকে \\(\\rho_w = 0.5\\rho_0\\)। উপরে প্লাস্টিক নিয়ে স্টাইরোফোম তেলে (\\(0.7\\rho_0\\)) ঠিক সম্পূর্ণ ডোবে, তাই \\(\\rho_s + \\rho_p = 0.7\\rho_0\\) থেকে \\(\\rho_s = 0.2\\rho_0\\)। অতএব \\(\\frac{\\rho_w}{\\rho_s} = \\frac{0.5}{0.2} = 2.5\\)।"
    },
    {
      "answer": 0,
      "n": 14,
      "notes": "",
      "options": [
        "\\(-knr^{n-2}\\vec{r}\\)",
        "\\(-knr^{n-1}\\vec{r}\\)",
        "\\(+knr^{n-2}\\vec{r}\\)",
        "\\(+knr^{n-1}\\vec{r}\\)",
        "\\(+knr^{n}\\vec{r}\\)"
      ],
      "q_bn": "\\(U = kr^n\\) বিভব শক্তির জন্য ভেক্টর বল নির্ণয় কর।",
      "q_en": "Calculate the vector force due to a potential energy \\(U = kr^n\\).",
      "verifiedAgainstSolution": true,
      "why": "যেহেতু \\(U = kr^n\\) শুধু দূরত্ব \\(r\\)-এর উপর নির্ভর করে, তাই এর gradient রেডিয়াল: \\(\\nabla U = \\frac{dU}{dr}\\hat{r}\\)। অন্তরক নিলে এবং \\(\\hat{r} = \\vec{r}/r\\) ব্যবহার করলে \\(\\vec{F} = -\\nabla U = -knr^{n-1}\\hat{r} = -knr^{n-2}\\vec{r}\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set2-q15-fig.png",
      "n": 15,
      "notes": "",
      "options": [
        "\\(g\\)",
        "\\(133g\\)",
        "\\(5g\\)",
        "\\(2g\\)",
        "\\(266g\\)"
      ],
      "q_bn": "ধর একজন ব্যক্তি \\(202\\ \\text{m}\\) উঁচু একটি দালান থেকে লাফিয়ে \\(2\\ \\text{m}\\) পুরুত্বের কুশনের/বালিশের ওপর পড়ে। যদি কুশনগুলো চ্যাপ্টা হয়ে \\(0.5\\ \\text{m}\\) পুরু হয়ে যায়, তাহলে ঐ ব্যক্তির মন্দন কত?",
      "q_en": "Suppose that a man jumps off a building \\(202\\ \\text{m}\\) high onto cushions having a total thickness of \\(2\\ \\text{m}\\). If the cushions are crushed to a thickness of \\(0.5\\ \\text{m}\\), what is the man's acceleration as he slows down?",
      "verifiedAgainstSolution": true,
      "why": "লোকটি \\(202 - 2 = 200\\ \\text{m}\\) মুক্তভাবে পড়ে, তাই কুশনের উপরে পৌঁছানোর সময় \\(v^2 = 2g(200) = 400g\\)। এরপর কুশন \\(2\\ \\text{m}\\) থেকে \\(0.5\\ \\text{m}\\) চাপা পড়তে পড়তে সে থামে, অর্থাৎ \\(1.5\\ \\text{m}\\) দূরত্বে। মন্দন \\(a = \\frac{v^2}{2d} = \\frac{400g}{2(1.5)} \\approx 133g\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set2-q16-fig.png",
      "n": 16,
      "notes": "বিকল্পগুলো A–E পাঁচটি পথের চিত্র হিসেবেই ছাপা হয়েছে; চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "A — বক্ররেখাটি প্রথমে বাম দিকে যায়, তারপর তীক্ষ্ণভাবে ঘুরে নিচে-ডানে নামে (curve goes left first, then turns sharply down-right)",
        "B — বক্ররেখাটি উপরে উঠে ডানে বেঁকে যায়, S-আকৃতির (curve rises and bends right, S-shaped)",
        "C — মসৃণ পরাবৃত্ত: উপরে-ডানে উঠে শীর্ষে পৌঁছে নিচে নামে (smooth parabola rising up-right, peaking, then descending)",
        "D — ছোট চূড়া, তারপর সরলরেখায় নিচে-ডানে নিচের-ডান কোণে নামে (small hump, then straight diagonal down to the bottom-right corner)",
        "E — মৃদু চূড়া, ডান দেয়ালের মাঝামাঝি গিয়ে শেষ হয় (gentle hump ending at the right wall, mid-height)"
      ],
      "q_bn": "একটি বাক্সের ভেতরে অবস্থিত একটি কণার কথা ভাবো, যেখানে অভিকর্ষ কাজ করে নীচের দিকে, চিত্রে যেমন দেখানো আছে। কণাটির একটি আদিবেগ আছে, এবং বাক্সটির একটি ধ্রুব ত্বরণ আছে ডানদিকে। নীচের কোনটি বাক্সটির ফ্রেমে কণার অতিক্রান্ত একটি সম্ভাব্য পথ?",
      "q_en": "Consider a particle in a box where the force of gravity is down as shown in the figure. The particle has an initial velocity as shown, and the box has a constant acceleration to the right. In the frame of the box, which of the following is a possible path followed by the particle?",
      "verifiedAgainstSolution": true,
      "why": "বাক্সের অজড় (non-inertial) ফ্রেমে কণার উপর নিচের দিকে অভিকর্ষজ ত্বরণ \\(\\vec{g}\\) এবং বাম দিকে একটি কাল্পনিক (pseudo) ত্বরণ কাজ করে (কারণ বাক্সটি ডানদিকে ধ্রুব ত্বরণে চলছে)। ফলে কণাটির লব্ধি ত্বরণ ধ্রুব এবং নিচে-বামের দিকে ক্রিয়াশীল। ধ্রুব ত্বরণের অধীনে কণাটির গতিপথ অবশ্যই একটি মসৃণ পরাবৃত্ত হবে, যার অবতলতা সর্বদা নিচে-বামের দিকে থাকবে এবং বক্রতার দিক কখনো বদলাবে না। কণাটি উপরে-ডানে আদিবেগ নিয়ে যাত্রা শুরু করে প্রথমে সর্বোচ্চ উচ্চতায় পৌঁছায়, এরপর ডানদিকের সর্বোচ্চ বিন্দু ঘুরে নিচে-বামের দিকে নেমে আসে — যা কেবল (C) চিত্রে সঠিকভাবে দেখানো হয়েছে। (A), (B) ও (D) চিত্রে পথের বক্রতার দিক পরিবর্তিত হয়েছে (inflection point রয়েছে), যা ধ্রুব ত্বরণে অসম্ভব; আর (E) চিত্রে কেবল নিচের দিকে অভিকর্ষের প্রভাব দেখা যাচ্ছে, বামদিকের কাল্পনিক ত্বরণের কোনো প্রভাব নেই।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set2-q17-fig.png",
      "n": 17,
      "notes": "",
      "options": [
        "\\(2\\)",
        "\\(3\\)",
        "\\(1\\)",
        "\\(\\sqrt{2}\\)",
        "\\(\\sqrt{3}\\)"
      ],
      "q_bn": "একটি বস্তু একটি নক্ষত্রের চারিদিকে একটি উপবৃত্তাকার পথে ঘোরে। অপসূর এবং অনুসূর অবস্থানে নক্ষত্র থেকে দূরত্ব যথাক্রমে \\(2a\\) এবং \\(a\\); অপসূর এবং অনুসূর অবস্থানে বস্তুর বেগের অনুপাত বের কর।",
      "q_en": "An object orbits a star in an elliptical orbit. The distance at aphelion is \\(2a\\) and the distance at perihelion is \\(a\\). Determine the ratio of the object's speed at perihelion to that at aphelion.",
      "verifiedAgainstSolution": true,
      "why": "নক্ষত্রের সাপেক্ষে কৌণিক ভরবেগ সংরক্ষিত, আর অনুসূর ও অপসূরে বেগ ব্যাসার্ধের সাথে লম্ব, তাই \\(v_p r_p = v_a r_a\\)। তাহলে \\(\\frac{v_p}{v_a} = \\frac{r_a}{r_p} = \\frac{2a}{a} = 2\\)।"
    },
    {
      "answer": 1,
      "n": 18,
      "notes": "এই প্রশ্নে মাত্র 4টি বিকল্প (A–D) ছাপা হয়েছে।",
      "options": [
        "The behavior of waves in regularly spaced lattices known as constructive interference (নিয়মিত ল্যাটিসে তরঙ্গের আচরণ, যাকে গঠনমূলক ব্যতিচার বলে)",
        "The generation of a voltage when a current carrying conductor is placed in a magnetic field (একটি চৌম্বকক্ষেত্রে কোন বিদ্যুৎবাহী পরিবাহী স্থাপন করায় সৃষ্ট বিভব পার্থক্য)",
        "The consequences of Coulomb's inverse square law (কুলম্বের সূত্রের ফলাফল)",
        "A substance's electric susceptibility (একটি পদার্থের বৈদ্যুতিক সংবেদনশীলতা)"
      ],
      "q_bn": "নীচের কোনটির সাথে হল এফেক্ট সংশ্লিষ্ট?",
      "q_en": "Which of the following does the Hall effect relate to?",
      "verifiedAgainstSolution": true,
      "why": "হল এফেক্ট হলো এমন ঘটনা যেখানে কারেন্টবাহী পরিবাহীকে কারেন্টের লম্ব চৌম্বকক্ষেত্রে রাখলে এর দুই পাশে বিভব পার্থক্য (Hall voltage) তৈরি হয়। এটাই (B)।"
    },
    {
      "answer": 3,
      "n": 19,
      "notes": "",
      "options": [
        "\\(\\sqrt{\\frac{3kT}{m}}\\)",
        "\\(\\sqrt{\\frac{kT}{m}}\\)",
        "\\(\\sqrt{\\frac{2kT}{\\pi m}}\\)",
        "\\(\\sqrt{\\frac{8kT}{\\pi m}}\\)",
        "\\(\\sqrt{\\frac{2kT}{m}}\\)"
      ],
      "q_bn": "\\(T\\) তাপমাত্রায় \\(m\\) ভরের কণাসম্বলিত একটি সিস্টেম/ব্যবস্থা বিবেচনা কর, যেটি ম্যাক্সওয়েল-বোলজম্যান পরিসংখ্যান মেনে চলে। কণাগুলোর গড় বেগ কত?",
      "q_en": "Consider a system of particles, each of mass \\(m\\), at temperature \\(T\\), which follow the classical Maxwell-Boltzmann statistics. What is the average speed of the particles?",
      "verifiedAgainstSolution": true,
      "why": "Maxwell-Boltzmann দ্রুতি বণ্টন \\(f(v) = 4\\pi\\left(\\frac{m}{2\\pi kT}\\right)^{3/2}v^2 e^{-mv^2/(2kT)}\\)। এই বণ্টনের প্রথম moment থেকে গড় দ্রুতি পাই: \\(\\langle v \\rangle = \\int_0^{\\infty} v f(v)\\, dv = \\sqrt{\\frac{8kT}{\\pi m}}\\)। এটি rms দ্রুতি \\(\\sqrt{3kT/m}\\) এবং সবচেয়ে সম্ভাব্য দ্রুতি \\(\\sqrt{2kT/m}\\) থেকে আলাদা।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15c-regional-set2-q20-fig.png",
      "n": 20,
      "notes": "(C) বিকল্প −16cos(πt) এবং (E) বিকল্প 16cos(πt+π) গাণিতিকভাবে অভিন্ন ফাংশন; অফিসিয়াল সমাধানে (E) চিহ্নিত করা হয়েছে।",
      "options": [
        "\\(x = 16\\cos(\\pi t)\\)",
        "\\(x = -16\\cos(\\pi t + \\pi)\\)",
        "\\(x = -16\\cos\\left(\\frac{\\pi t}{2}\\right)\\)",
        "\\(x = -16\\cos(2\\pi t + \\pi)\\)",
        "\\(x = 16\\cos(\\pi t + \\pi)\\)"
      ],
      "q_bn": "একটি স্প্রিং এর সাথে যুক্ত \\(100\\ \\text{g}\\) একটি ভর একটি ঘর্ষণহীন অনুভূমিক টেবিলে সরল ছন্দিত গতিতে চলে \\(16\\ \\text{cm}\\) বিস্তারে এবং \\(2\\ \\text{s}\\) পর্যায়কাল নিয়ে। ধরে নাও যে \\(t = 0\\ \\text{s}\\) সময়ে স্থির ভরটিকে \\(x = -16\\ \\text{cm}\\) থেকে ছেড়ে দেওয়া হল, নীচের কোনটি সময়ের সাথে ভরের সরণ প্রকাশ করে?",
      "q_en": "A \\(100\\ \\text{g}\\) mass attached to a spring moves on a horizontal frictionless table in simple harmonic motion with amplitude \\(16\\ \\text{cm}\\) and period \\(2\\ \\text{s}\\). Assuming that the mass is released from rest at \\(t = 0\\ \\text{s}\\) and \\(x = -16\\ \\text{cm}\\), which of the following one is the displacement as a function of time?",
      "verifiedAgainstSolution": true,
      "why": "কৌণিক কম্পাঙ্ক \\(\\omega = \\frac{2\\pi}{T} = \\pi\\ \\text{rad/s}\\)। ভরটা \\(x = -16\\ \\text{cm}\\)-এ স্থির অবস্থা থেকে শুরু করে, তাই \\(x = -A\\cos\\omega t = -16\\cos(\\pi t)\\)। এটা \\(16\\cos(\\pi t + \\pi)\\)-এর সমান, মানে (E)।"
    }
  ],
  "set": "bdpho-15c-regional-set2",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243592_Set-2%20Details%20Solution%202025-Cat-C.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Rajshahi regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q2 (prism), Q5 (springs in series), Q10 (beam and cable), Q15 (building and cushion), Q16 (particle in a box — stem figure plus all five path diagrams), Q17 (elliptical orbit) and Q20 (spring-mass on a table) have figures cropped from the question PDF at 300 DPI. Q18 has only 4 options (A–D); all other questions have 5 options.",
  "title": "15th BdPhO (2025) — Category C, Regional Round, Question Set 2"
},
  "15|C|regional|2": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149407_Cat-C%20Set-3.pdf",
  "questions": [
    {
      "answer": 3,
      "n": 1,
      "notes": "",
      "options": [
        "Maxwell's equations (ম্যাক্সওয়েলের সমীকরণ)",
        "Neither Maxwell's equations nor Newton's laws (ম্যাক্সওয়েলের সমীকরণ বা নিউটনের সূত্র কোনটিই নয়)",
        "Both Maxwell's equations and Newton's laws (ম্যাক্সওয়েলের সমীকরণ এবং নিউটনের সূত্র উভয়ই)",
        "Newton's laws (নিউটনের সূত্র)"
      ],
      "q_bn": "১৯০০ এর দশকের প্রথম দিকে পদার্থবিজ্ঞানের দুটি প্রধান তত্ত্ব ছিল ম্যাক্সওয়েলের সমীকরণ এবং নিউটনের সূত্র। একটি ল্যাব প্রসঙ্গ কাঠামো থেকে একটি চলমান প্রসঙ্গ কাঠামোতে রূপান্তরটি গ্যালিলিয়ান রূপান্তর দ্বারা সম্পন্ন হত। এই রূপান্তর সমীকরণের অধীনে প্রধান তত্ত্বগুলোর মধ্যে কোনটি অপরিবর্তনীয়?",
      "q_en": "By the early 1900's the two major theories of physics were Maxwell's equations and Newton's laws. The transformation from a lab reference frame to a moving reference frame was done by the Galilean transformation. Which of the major theories is invariant under these transformation equations?",
      "verifiedAgainstSolution": true,
      "why": "গ্যালিলিয়ান রূপান্তর \\(x' = x - vt\\)-এ নিউটনের সূত্রের রূপ বদলায় না, কারণ ত্বরণ আর বল অপরিবর্তিত থাকে। কিন্তু ম্যাক্সওয়েলের সমীকরণ এই রূপান্তরে অপরিবর্তিত থাকে না, কারণ এগুলো আলোর দ্রুতি \\(c\\)-কে একটি নির্দিষ্ট মান বলে, যা সব গ্যালিলিয়ান ফ্রেমে সত্য হতে পারে না (এগুলো আসলে লোরেনৎস রূপান্তরে অপরিবর্তিত)। তাই শুধু নিউটনের সূত্রই অপরিবর্তনীয়।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q2-fig.png",
      "n": 2,
      "notes": "",
      "options": [
        "\\(1.5 \\times 10^6\\ \\text{N/m}^2\\)",
        "\\(2.0 \\times 10^8\\ \\text{N/m}^2\\)",
        "\\(2.2 \\times 10^9\\ \\text{N/m}^2\\)",
        "\\(2.4 \\times 10^{10}\\ \\text{N/m}^2\\)",
        "\\(4.2 \\times 10^{10}\\ \\text{N/m}^2\\)"
      ],
      "q_bn": "2.54 cm ব্যাসের একটি ভরহীন তারকে 18.0 m ব্যবধানে অবস্থিত দুটি গাছের সাথে অনুভূমিকভাবে বাঁধা হয়। একজন টাইটরোপ ওয়াকার তারের কেন্দ্রে দাঁড়িয়ে আছে, যাতে তারটিতে 7300 N টান তৈরি হয়। তারটি প্রসারিত হয় এবং অনুভূমিকের সাথে 1.50° কোণ তৈরি করে। তারের উপাদানের ইয়ং গুণাঙ্ক কত?",
      "q_en": "A massless cable of diameter 2.54 cm is tied horizontally between two trees 18.0 m apart. A tightrope walker stands at the center of the cable, giving it a tension of 7300 N. The cable stretches and makes an angle of 1.50° with the horizontal. What is the Young's modulus of the material of the cable?",
      "verifiedAgainstSolution": true,
      "why": "তারের প্রতিটি অর্ধেকের অনুভূমিক দৈর্ঘ্য 9.0 m এবং অনুভূমিকের সাথে কোণ \\(\\theta = 1.50^\\circ\\), তাই প্রসারিত দৈর্ঘ্য \\(2 \\times \\frac{9.0}{\\cos\\theta}\\) আর আদি দৈর্ঘ্য 18.0 m। বিকৃতি \\(\\frac{\\Delta L}{L} = \\frac{1}{\\cos 1.5^\\circ} - 1 = 3.43 \\times 10^{-4}\\)। প্রস্থচ্ছেদের ক্ষেত্রফল \\(A = \\pi(1.27 \\times 10^{-2})^2 = 5.07 \\times 10^{-4}\\ \\text{m}^2\\), তাই পীড়ন \\(\\frac{7300}{5.07 \\times 10^{-4}} = 1.44 \\times 10^7\\ \\text{Pa}\\)। অতএব \\(Y = \\frac{\\text{stress}}{\\text{strain}} \\approx 4.2 \\times 10^{10}\\ \\text{N/m}^2\\)।"
    },
    {
      "answer": 0,
      "n": 3,
      "notes": "প্রশ্নপত্রে (A) ও (C) বিকল্প দুটি হুবহু একইভাবে ছাপা হয়েছে (\\(\\frac{\\mu_0 R\\rho v}{2}\\)); অফিসিয়াল সমাধানে (A) চিহ্নিত করা হয়েছে এবং টীকায় বলা হয়েছে দুটির যেকোনোটাই ঠিক।",
      "options": [
        "\\(\\frac{\\mu_0 R\\rho v}{2}\\)",
        "\\(\\frac{\\mu_0 R\\rho v}{4}\\)",
        "\\(\\frac{\\mu_0 R\\rho v}{2}\\)",
        "\\(\\frac{\\pi R^2 \\rho E}{2}\\)",
        "\\(\\frac{R\\rho E v}{2}\\)"
      ],
      "q_bn": "একটি বেলনাকার লম্বা অপরিবাহী দণ্ডের ব্যাসার্ধ \\(R\\) এবং এটির সুষম আয়তন আধান ঘনত্ব \\(\\rho\\)। একটি সুষম বাহ্যিক তড়িৎক্ষেত্র \\(E\\) এর অক্ষ বরাবর ক্রিয়ারত। দণ্ডটি এর অক্ষ বরাবর \\(v\\) দ্রুতিতে গতিশীল। দণ্ডের পৃষ্ঠে চৌম্বক ক্ষেত্র \\(B\\) কত?",
      "q_en": "A long, insulating cylindrical rod has a radius \\(R\\) and carries a uniform volume charge density \\(\\rho\\). A uniform external electric field \\(E\\) exists in the direction of its axis. The rod moves in the direction of its axis at speed \\(v\\). What is the magnetic field \\(B\\) at the surface of the rod?",
      "verifiedAgainstSolution": true,
      "why": "চলমান আধানযুক্ত দণ্ডটা অক্ষ বরাবর একটা কারেন্ট \\(I = \\rho(\\pi R^2)v\\)-এর মতো কাজ করে। অ্যাম্পিয়ারের সূত্র থেকে পৃষ্ঠে ক্ষেত্র \\(B = \\frac{\\mu_0 I}{2\\pi R} = \\frac{\\mu_0 \\rho \\pi R^2 v}{2\\pi R} = \\frac{\\mu_0 R\\rho v}{2}\\)। অক্ষ বরাবর বাহ্যিক ক্ষেত্র \\(E\\) এতে কোনো পরিবর্তন আনে না।"
    },
    {
      "answer": 1,
      "n": 4,
      "notes": "",
      "options": [
        "\\(\\frac{\\mu_0 I}{2R}\\)",
        "\\(\\frac{\\mu_0 I}{2\\pi R}\\)",
        "\\(\\frac{\\mu_0 I}{\\pi}\\)",
        "\\(\\frac{\\mu_0 I R}{2Q}\\)",
        "\\(\\frac{\\mu_0 I}{QR}\\)"
      ],
      "q_bn": "একটি সমান্তরাল পাত ধারক \\(R\\) ব্যাসার্ধের দুটি চাকতি দ্বারা গঠিত, যাদের মধ্যকার দূরত্ব \\(d \\ll R\\)। ধারকটি \\(Q\\) আধান বহন করে এবং একটি ক্ষুদ্র, ধ্রুবক তড়িৎ প্রবাহ \\(I\\) দ্বারা চার্জিত হয়। ধারকটির প্রান্তের ঠিক অভ্যন্তরে চৌম্বক ক্ষেত্র \\(B\\) কত?",
      "q_en": "A parallel plate capacitor consists of two discs of radius \\(R\\) separated by a distance \\(d \\ll R\\). The capacitor carries charge \\(Q\\), and is being charged by a small, constant current \\(I\\). What is the magnetic field \\(B\\) just inside the edge of the capacitor?",
      "verifiedAgainstSolution": true,
      "why": "প্লেটের সাথে সমাক্ষ, প্রান্তের ঠিক ভেতরে \\(R\\) ব্যাসার্ধের বৃত্তে ম্যাক্সওয়েলের সূত্র প্রয়োগ করি। প্লেটের মাঝে conduction current শূন্য, আর বৃত্তের ভেতর দিয়ে displacement current হলো \\(I\\)। তাই \\(B(2\\pi R) = \\mu_0 I\\), অর্থাৎ \\(B = \\frac{\\mu_0 I}{2\\pi R}\\)।"
    },
    {
      "answer": 1,
      "n": 5,
      "notes": "বিকল্পগুলো প্রশ্নপত্রে ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "170 neutrons",
        "390 neutrons",
        "640 neutrons",
        "570 neutrons",
        "300 neutrons"
      ],
      "q_bn": "\\(10^8\\) নিউট্রনের একটি সংক্ষিপ্ত পালস শূন্যস্থানের মধ্য দিয়ে একটি লক্ষ্যবস্তুতে নিক্ষেপ করা হয়। যদি নিউট্রন-গুচ্ছটি \\(v = 2200\\) m/s গতিতে ভ্রমণ করে এবং একটি নিউট্রনের অর্ধ-জীবন 880 s হয়, তাহলে লক্ষ্যের দিকে 11 m দূরত্ব ভ্রমণ করার সময় কতগুলো নিউট্রন ক্ষয় হবে?",
      "q_en": "A short pulse of \\(10^8\\) neutrons is fired through a vacuum at a target. If the bunch of neutrons is travelling at a speed \\(v = 2200\\) m/s and the half-life of a neutron is 880 s, how many neutrons will decay whilst travelling a distance of 11 m towards the target?",
      "verifiedAgainstSolution": true,
      "why": "উড়ে যাওয়ার সময় \\(t = \\frac{11}{2200} = 5 \\times 10^{-3}\\ \\text{s}\\)। ক্ষয় ধ্রুবক \\(\\lambda = \\frac{\\ln 2}{880} = 7.88 \\times 10^{-4}\\ \\text{s}^{-1}\\), তাই \\(\\lambda t = 3.94 \\times 10^{-6} \\ll 1\\)। ক্ষয় হওয়া নিউট্রনের সংখ্যা \\(N \\approx N_0 \\lambda t = 10^8 \\times 3.94 \\times 10^{-6} \\approx 394 \\approx 390\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q6-fig.png",
      "n": 6,
      "notes": "প্রশ্নপত্রে পঞ্চম বিকল্পটির লেবেল (E)-র বদলে ভুল করে (D) ছাপা হয়েছে; বিকল্পগুলো ক্রমানুসারে রাখা হয়েছে।",
      "options": [
        "\\(7\\ \\text{mA}\\)",
        "\\(9\\ \\text{mA}\\)",
        "\\(10\\ \\text{mA}\\)",
        "\\(15\\ \\text{mA}\\)",
        "\\(17\\ \\text{mA}\\)"
      ],
      "q_bn": "বর্তনীর জেনার ডায়োডের বিমুখী ব্রেকডাউন বিভব হল 5.6 V। জেনার ডায়োডের মধ্য দিয়ে তড়িৎ প্রবাহ \\(I_z\\) কত?",
      "q_en": "The reverse breakdown voltage of the Zener diode in the given circuit is 5.6 V. What is the current \\(I_z\\) through the Zener diode?",
      "verifiedAgainstSolution": true,
      "why": "ডায়োড না থাকলে 800 Ω-এর দুই প্রান্তে ভোল্টেজ হতো \\(9 \\times \\frac{800}{1000} = 7.2\\ \\text{V}\\), যা 5.6 V-এর চেয়ে বেশি। তাই জেনার breakdown-এ থাকে এবং 5.6 V ধরে রাখে। 200 Ω-এর মধ্য দিয়ে কারেন্ট \\(\\frac{9 - 5.6}{200} = 17\\ \\text{mA}\\)। লোডে যায় \\(\\frac{5.6}{800} = 7\\ \\text{mA}\\), তাই \\(I_z = 17 - 7 = 10\\ \\text{mA}\\)।"
    },
    {
      "answer": 4,
      "n": 7,
      "notes": "",
      "options": [
        "\\((348.8 \\pm 0.5)\\ \\text{m/s}\\)",
        "\\((348.8 \\pm 0.8)\\ \\text{m/s}\\)",
        "\\((349 \\pm 8)\\ \\text{m/s}\\)",
        "\\((349 \\pm 15)\\ \\text{m/s}\\)",
        "\\((349 \\pm 19)\\ \\text{m/s}\\)"
      ],
      "q_bn": "শব্দের দ্রুতি নির্ণয় করার জন্য একটি পরীক্ষায়, একজন ছাত্র একটি শব্দ তরঙ্গের অতিক্রান্ত দূরত্ব (75.0 ± 2.0) cm পরিমাপ করে এবং বের করে যে এই দূরত্ব অতিক্রম করতে শব্দ তরঙ্গের সময় লাগে (2.15 ± 0.10) ms। ধর অনিশ্চয়তাগুলি গাউসিয়ান। শব্দের গণনাকৃত দ্রুতি হওয়া উচিত",
      "q_en": "In an experiment to determine the speed of sound, a student measured the distance that a sound wave traveled to be \\((75.0 \\pm 2.0)\\) cm, and found the time it took the sound wave to travel this distance to be \\((2.15 \\pm 0.10)\\) ms. Assume the uncertainties are Gaussian. The computed speed of sound should be recorded as",
      "verifiedAgainstSolution": true,
      "why": "দ্রুতি \\(v = \\frac{d}{t} = \\frac{0.750}{2.15 \\times 10^{-3}} = 348.8\\ \\text{m/s}\\)। আপেক্ষিক অনিশ্চয়তা quadrature-এ যোগ হয়: \\(\\frac{\\delta v}{v} = \\sqrt{\\left(\\frac{2.0}{75.0}\\right)^2 + \\left(\\frac{0.10}{2.15}\\right)^2} = 0.0536\\)। তাই \\(\\delta v = 0.0536 \\times 348.8 \\approx 19\\ \\text{m/s}\\), মানে ফলাফল \\((349 \\pm 19)\\ \\text{m/s}\\)।"
    },
    {
      "answer": 3,
      "n": 8,
      "notes": "",
      "options": [
        "\\(\\frac{IQd}{2\\pi R}\\)",
        "\\(\\frac{\\epsilon_0 \\pi R^2}{IQd}\\)",
        "\\(\\epsilon_0 \\pi R^2 Qd\\)",
        "\\(\\frac{IQd}{\\epsilon_0 \\pi R^2}\\)",
        "\\(\\frac{\\pi R^2}{2\\epsilon_0 d}\\)"
      ],
      "q_bn": "একটি সমান্তরাল পাত ধারক \\(R\\) ব্যাসার্ধের দুটি চাকতি, যাদের মধ্যকার দূরত্ব \\(d \\ll R\\), নিয়ে গঠিত। ধারকটি \\(Q\\) আধান বহন করে এবং একটি ক্ষুদ্র, ধ্রুবক তড়িৎ প্রবাহ \\(I\\) দ্বারা চার্জিত হয়। ধারকে প্রাপ্ত ক্ষমতা \\(P\\) কত?",
      "q_en": "A parallel plate capacitor consists of two discs of radius \\(R\\) separated by a distance \\(d \\ll R\\). The capacitor carries charge \\(Q\\), and is being charged by a small, constant current \\(I\\). What is the power \\(P\\) delivered to the capacitor?",
      "verifiedAgainstSolution": true,
      "why": "সমান্তরাল পাত ধারকের ক্ষেত্রফল \\(A = \\pi R^2\\), তাই এর ধারকত্ব \\(C = \\frac{\\epsilon_0 A}{d} = \\frac{\\epsilon_0 \\pi R^2}{d}\\)। ধারকে বিভব পার্থক্য \\(V = Q/C\\)। সুতরাং চার্জ করার সময় সরবরাহকৃত ক্ষমতা \\(P = VI = \\frac{Q}{C}I = \\frac{IQd}{\\epsilon_0 \\pi R^2}\\)।"
    },
    {
      "answer": 2,
      "n": 9,
      "notes": "অফিসিয়াল সমাধানের টীকায় বলা হয়েছে প্রশ্নে অর্ধ-জীবনের একক শুধু 's' ছাপা হয়েছে; কিন্তু প্রশ্নপত্রে ইংরেজি ও বাংলা উভয় অংশেই '1.523 μs' ছাপা আছে — তাই 1.523 μs ধরেই সমাধান করা হয়েছে।",
      "options": [
        "\\(8.0\\ \\text{mT}\\)",
        "\\(6.25\\ \\text{mT}\\)",
        "\\(4.85\\ \\text{mT}\\)",
        "\\(7.20\\ \\text{mT}\\)",
        "\\(2.06\\ \\text{mT}\\)"
      ],
      "q_bn": "মিউনের একটি বীম একটি সুষম চৌম্বক ক্ষেত্র দ্বারা একটি বৃত্তাকার কক্ষপথে থাকে। তড়িৎচুম্বকীয় বিকিরণের কারণে শক্তির ক্ষয়কে অগ্রাহ্য কর। মিউনের ভর হল \\(1.88 \\times 10^{-28}\\) Kg, এর চার্জ হল \\(-1.602 \\times 10^{-19}\\) C, এবং এর অর্ধ-জীবন হল 1.523 μs। মিউনের দ্রুতি আলোর দ্রুতির চেয়ে অনেক কম। দেখা যায় যে প্রতিটি পূর্ণ কক্ষপথ পরিক্রমের সময় অর্ধেক মিউন ক্ষয়প্রাপ্ত হয়। চৌম্বক ক্ষেত্রের মান কত?",
      "q_en": "A beam of muons is maintained in a circular orbit by a uniform magnetic field. Neglect energy loss due to electromagnetic radiation. The mass of the muon is \\(1.88 \\times 10^{-28}\\) Kg, its charge is \\(-1.602 \\times 10^{-19}\\) C, and its half-life is 1.523 μs. The speed of the muons is much less than the speed of light. It is found that half of the muons decay during each full orbit. What is the magnitude of the magnetic field?",
      "verifiedAgainstSolution": true,
      "why": "চৌম্বক বল বৃত্তাকার গতির জন্য প্রয়োজনীয় বল জোগায়, তাই \\(\\omega = \\frac{qB}{m}\\) আর পর্যায়কাল \\(T = \\frac{2\\pi m}{qB}\\)। প্রতিটি পূর্ণ কক্ষপথে অর্ধেক মিউন ক্ষয় হয়, মানে পর্যায়কাল অর্ধ-জীবনের সমান। তাহলে \\(B = \\frac{2\\pi m}{qT_{1/2}} = \\frac{2\\pi(1.88 \\times 10^{-28})}{(1.602 \\times 10^{-19})(1.523 \\times 10^{-6})} \\approx 4.85 \\times 10^{-3}\\ \\text{T} = 4.85\\ \\text{mT}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q10-fig.png",
      "n": 10,
      "notes": "",
      "options": [
        "\\(30^\\circ\\)",
        "\\(60^\\circ\\)",
        "\\(23^\\circ\\)",
        "\\(47^\\circ\\)",
        "\\(70^\\circ\\)"
      ],
      "q_bn": "\\(\\alpha = 60^\\circ\\) প্রিজম কোণ বিশিষ্ট একটি প্রিজমের উপর আলো \\(\\theta_{i1} = 30^\\circ\\) কোণে আপতিত হয়। প্রিজমটি \\(n_r = 1.5\\) প্রতিসরণাঙ্কের একটি উপাদান দিয়ে তৈরি এবং এটি শূন্যস্থান দ্বারা বেষ্টিত। প্রিজমের মধ্য দিয়ে যাওয়ার কারণে আলোর কার্যকর বিচ্যুতি কোণ নির্ণয় কর।",
      "q_en": "Light is incident on a prism of apex angle \\(\\alpha = 60^\\circ\\) at angle of incidence \\(\\theta_{i1} = 30^\\circ\\). The prism is made of a substance of refractive index \\(n_r = 1.5\\) and is surrounded by a near vacuum. Determine the net angle of deviation of the light due to passage through the prism.",
      "verifiedAgainstSolution": true,
      "why": "প্রথম তলে \\(\\sin\\theta_{r1} = \\frac{\\sin 30^\\circ}{1.5} = 0.3333\\), তাই \\(\\theta_{r1} = 19.47^\\circ\\)। প্রিজমের ভেতরে \\(\\theta_{i2} = \\alpha - \\theta_{r1} = 60^\\circ - 19.47^\\circ = 40.53^\\circ\\)। দ্বিতীয় তলে \\(\\sin\\theta_t = 1.5\\sin 40.53^\\circ = 0.975\\), অর্থাৎ \\(\\theta_t \\approx 77.0^\\circ\\)। বিচ্যুতি \\(\\delta = \\theta_{i1} + \\theta_t - \\alpha = 30^\\circ + 77.0^\\circ - 60^\\circ \\approx 47^\\circ\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q11-fig.png",
      "n": 11,
      "notes": "",
      "options": [
        "\\(t_u/5\\)",
        "\\(t_u/\\sqrt{5}\\)",
        "\\(\\sqrt{5}\\,t_u\\)",
        "\\(2t_u\\)",
        "\\(5t_u\\)"
      ],
      "q_bn": "র‍্যাম্পের উপর একটি ব্লককে র‍্যাম্প বরাবর ঊর্ধ্বমুখী একটি আদিবেগ \\(v_0\\) দেওয়া হয়। এটি \\(t_u\\) সময়ের জন্য উপরের দিকে স্লাইড করে কিছু দূরত্ব অতিক্রম করে, এবং তারপর এটি \\(t_d\\) সময় ধরে নিচের দিকে স্লাইড করে তার আদি অবস্থানে ফিরে আসে। \\(t_u\\) এর সাপেক্ষে \\(t_d\\) কি হবে? র‍্যাম্পের উচ্চতা তার দৈর্ঘ্যের 0.6 গুণ এবং ব্লক ও র‍্যাম্পের মধ্যে গতি-ঘর্ষণ গুণাঙ্ক হল 0.5।",
      "q_en": "A block on a ramp is given an initial velocity \\(v_0\\) upward along the ramp. It slides up the ramp over a duration \\(t_u\\), traveling some distance, and then slides downward for a time \\(t_d\\) until it returns to its original position. What is \\(t_d\\) in terms of \\(t_u\\)? The height of the incline is 0.6 times its length and the coefficient of kinetic friction between the block and the incline is 0.5.",
      "verifiedAgainstSolution": true,
      "why": "\\(\\sin\\theta = 0.6\\), \\(\\cos\\theta = 0.8\\), \\(\\mu = 0.5\\)। উপরে ওঠার সময় মন্দন \\(a_u = g(\\sin\\theta + \\mu\\cos\\theta) = g(0.6 + 0.4) = g\\), আর নামার সময় ত্বরণ \\(a_d = g(\\sin\\theta - \\mu\\cos\\theta) = g(0.6 - 0.4) = 0.2g\\)। ব্লক দুই দিকেই একই দূরত্ব \\(d\\) যায়, তাই \\(\\frac{1}{2}a_u t_u^2 = \\frac{1}{2}a_d t_d^2\\) এবং \\(\\frac{t_d}{t_u} = \\sqrt{\\frac{a_u}{a_d}} = \\sqrt{5}\\)। অতএব \\(t_d = \\sqrt{5}\\,t_u\\)।"
    },
    {
      "answer": 1,
      "n": 12,
      "notes": "",
      "options": [
        "The energy eigenvalue is proportional to \\(\\frac{1}{n^2}\\). (শক্তির আইগেনমান \\(\\frac{1}{n^2}\\) এর সমানুপাতিক।)",
        "The energy eigenvalue depends on \\(l(l + 1)\\). (শক্তির আইগেনমান \\(l(l + 1)\\) এর উপর নির্ভরশীল।)",
        "The energy eigenvalue is proportional to \\(\\mu\\). (শক্তির আইগেনমান \\(\\mu\\) এর সমানুপাতিক।)",
        "For large values of Z, the energy can have magnitude keV. (Z এর বড় মানের জন্য, শক্তির মান keV হতে পারে।)",
        "The radius of the electron orbit is proportional to \\(n^2\\). (ইলেকট্রনের কক্ষপথের ব্যাসার্ধ \\(n^2\\) এর সমানুপাতিক।)"
      ],
      "q_bn": "\\(Ze\\) নিউক্লিয়ার আধান এবং \\(\\mu\\) কার্যকর ভরবিশিষ্ট হাইড্রোজেন-সদৃশ পরমাণুর বোর তত্ত্ব সম্পর্কে নিচের কোন বিবৃতিটি সত্য নয়? [\\(n\\) হল প্রধান কোয়ান্টাম সংখ্যা এবং \\(l\\) হল কৌণিক ভরবেগ কোয়ান্টাম সংখ্যা।]",
      "q_en": "Which of the following is NOT a true statement about the Bohr theory of the hydrogen-like atom with nuclear charge \\(Ze\\) and reduced mass \\(\\mu\\)? [\\(n\\) is the principal quantum number and \\(l\\) is the angular momentum quantum number.]",
      "verifiedAgainstSolution": true,
      "why": "বোর তত্ত্বে \\(E_n = -\\frac{\\mu Z^2 e^4}{2(4\\pi\\epsilon_0)^2 \\hbar^2 n^2}\\), অর্থাৎ শক্তি শুধু \\(n\\)-এর উপর নির্ভর করে, \\(l\\)-এর উপর নয়। তাই (B) ভুল বিবৃতি। (A) আর (C) সূত্র থেকেই আসে, (D) ঠিক কারণ \\(E \\propto Z^2\\) (প্রায় \\(13.6Z^2\\) eV, যা \\(Z \\gtrsim 9\\)-এ keV পর্যন্ত পৌঁছায়), আর (E) \\(r \\propto n^2\\) ঠিক।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q13-fig.png",
      "n": 13,
      "notes": "",
      "options": [
        "\\(\\frac{1}{3}(\\pi Gm\\sigma)\\)",
        "\\(\\frac{2}{3}\\pi Gm\\sigma\\)",
        "\\(\\frac{1}{\\sqrt{2}}\\pi Gm\\sigma\\)",
        "\\(\\frac{3}{4}\\pi Gm\\sigma\\)",
        "\\(\\pi Gm\\sigma\\)"
      ],
      "q_bn": "\\(m\\) ভরের একটি কণাকে একটি অর্ধগোলাকার শেলের কেন্দ্রে রাখা হয় যার ব্যাসার্ধ \\(R\\) এবং ভরের ক্ষেত্রঘনত্ব \\(\\sigma\\)। কণাটির উপর শেলের প্রয়োগকৃত মহাকর্ষীয় বল কত?",
      "q_en": "A particle of mass \\(m\\) is placed at the center of a hemispherical shell of radius \\(R\\) and surface density of mass \\(\\sigma\\). What is the gravitational force of the shell on the particle?",
      "verifiedAgainstSolution": true,
      "why": "অর্ধগোলককে অক্ষ থেকে polar কোণ \\(\\theta\\)-এ ছোট ছোট রিংয়ে ভাগ করি। একটা রিংয়ের ভর \\(dM = \\sigma\\, 2\\pi R^2 \\sin\\theta\\, d\\theta\\), আর এর সব বিন্দু কণা থেকে \\(R\\) দূরত্বে, তাই শুধু অক্ষ বরাবর উপাংশটি টেকে: \\(dF = \\frac{Gm\\,dM}{R^2}\\cos\\theta = 2\\pi Gm\\sigma \\sin\\theta\\cos\\theta\\, d\\theta\\)। 0 থেকে \\(\\pi/2\\) পর্যন্ত integrate করলে \\(F = 2\\pi Gm\\sigma \\cdot \\frac{1}{2} = \\pi Gm\\sigma\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q14-fig.png",
      "n": 14,
      "notes": "প্রশ্নপত্রে (A) বিকল্পের লেবেলটি নীল রঙে ছাপা হয়েছে; রং উত্তর-সংকেত নয় — অফিসিয়াল সমাধানে উত্তর (B)।",
      "options": [
        "\\(\\omega R\\)",
        "\\(2\\omega R\\sin(|\\theta|/2)\\)",
        "\\(\\sqrt{2}\\,\\omega R\\sin(|\\theta|/2)\\)",
        "\\(2\\omega R\\sin(|\\theta|)\\)",
        "\\(\\omega R\\sin(|\\theta|/2)\\)"
      ],
      "q_bn": "\\(R\\) ব্যাসার্ধের একটি চাকা পিছলে না গিয়ে \\(\\omega\\) কৌণিক বেগে ঘূর্ণায়মান। চিত্রানুযায়ী উল্লম্বের সাপেক্ষে একটি কোণে চাকার উপর অবস্থিত A বিন্দুর ক্ষেত্রে, ভূমির সাপেক্ষে তার বেগের মান কত?",
      "q_en": "A wheel of radius \\(R\\) is rolling without slipping with angular velocity \\(\\omega\\). For point A on the wheel at an angle with respect to the vertical, as shown in the figure, what is the magnitude of its velocity with respect to the ground?",
      "verifiedAgainstSolution": true,
      "why": "পিছলে না গিয়ে গড়ানোর সময় স্পর্শ বিন্দুটা তাৎক্ষণিক ঘূর্ণন কেন্দ্র, তাই স্পর্শ বিন্দু থেকে \\(d\\) দূরত্বের কোনো বিন্দুর দ্রুতি \\(\\omega d\\)। A বিন্দুটা কেন্দ্রের উল্লম্বের সাথে \\(\\theta\\) কোণে রিমের উপর, আর স্পর্শ বিন্দু ওই উল্লম্বের নিচের প্রান্তে, তাই এদের মধ্যকার জ্যা \\(d = 2R\\sin\\frac{|\\theta|}{2}\\)। অতএব \\(v = 2\\omega R\\sin\\frac{|\\theta|}{2}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q15-fig.png",
      "n": 15,
      "notes": "",
      "options": [
        "At all times between 2 s and 4 s (2 s এবং 4 s এর মধ্যবর্তী সকল সময়ে)",
        "At 4 s only (শুধুমাত্র 4 s এ)",
        "At all times between 4 s and 22 s (4 s এবং 22 s এর মধ্যবর্তী সকল সময়ে)",
        "At 22 s only (শুধুমাত্র 22 s এ)",
        "At all times between 22 s and 24 s (22 s এবং 24 s এর মধ্যবর্তী সকল সময়ে)"
      ],
      "q_bn": "একজন শিক্ষার্থী একটি স্থির লিফটে উঠে বাথরুম স্কেলে দাঁড়ায়। লিফট তারপর ভবনের উপর থেকে নীচ পর্যন্ত ভ্রমণ করে। শিক্ষার্থী স্কেলের পাঠ সময়ের একটি অপেক্ষক হিসাবে নথিবদ্ধ করে। কোন সময়ে শিক্ষার্থীর সর্বোচ্চ নিম্নগামী বেগ থাকে?",
      "q_en": "A student steps onto a stationary elevator and stands on a bathroom scale. The elevator then travels from the top of the building to the bottom. The student records the reading on the scale as a function of time. At what time(s) does the student have maximum downward velocity?",
      "verifiedAgainstSolution": true,
      "why": "লিফট স্থির অবস্থা থেকে শুরু করে। স্কেলের পাঠ প্রকৃত ওজনের চেয়ে কম হলে (2 s থেকে 4 s-এ 60 kg) লিফট নিচের দিকে ত্বরিত হচ্ছে, তাই ওই সময় নিম্নগামী দ্রুতি বাড়ে। 4 s থেকে 22 s পর্যন্ত পাঠ প্রকৃত ওজনের সমান (80 kg), মানে ত্বরণ শূন্য এবং দ্রুতি ধ্রুব থাকে। 22 s থেকে 24 s-এ পাঠ বেশি (100 kg), তাই লিফট মন্দিত হয়ে থেমে যায়। তাই সর্বোচ্চ নিম্নগামী দ্রুতি 4 s আর 22 s-এর মধ্যবর্তী সব সময়েই থাকে।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q16-fig.png",
      "n": 16,
      "notes": "প্রশ্নপত্রে 'সূচন কম্পাঙ্ক' লেখা হলেও মানটি তরঙ্গদৈর্ঘ্যে দেওয়া (2756 Å); যেমন ছাপা তেমনই রাখা হয়েছে। প্রশ্নপত্রে (A) বিকল্পের লেবেলটি নীল রঙে ছাপা হয়েছে; রং উত্তর-সংকেত নয় — অফিসিয়াল সমাধানেও উত্তর (A)।",
      "options": [
        "\\(2.79\\ \\text{eV}\\)",
        "\\(11.89\\ \\text{eV}\\)",
        "\\(11.76\\ \\text{eV}\\)",
        "\\(4.50\\ \\text{eV}\\)",
        "\\(7.29\\ \\text{eV}\\)"
      ],
      "q_bn": "একটি ধাতব তলে ফোটোতড়িৎ ক্রিয়ায় সূচন কম্পাঙ্ক 2756 Å। 1700 Å তরঙ্গদৈর্ঘ্যের আলো ঐ পাতের উপর আপতিত হলে, ফোটোইলেকট্রনসমূহের সর্বোচ্চ গতিশক্তি নির্ণয় কর।",
      "q_en": "The threshold wavelength for photoelectric effect on a metal surface is 2756 Å. Determine the maximum kinetic energy of the photoelectrons if light of wavelength 1700 Å is incident on the surface.",
      "verifiedAgainstSolution": true,
      "why": "ফোটনের শক্তি \\(hc/\\lambda\\) এবং ধাতু থেকে ইলেকট্রন বের করতে ন্যূনতম শক্তি \\(hc/\\lambda_0\\) লাগে। তাই \\(K_{\\max} = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)\\)। এখানে \\(hc \\approx 1240\\ \\text{eV nm}\\), 1700 Å = 170 nm এবং 2756 Å = 275.6 nm। অতএব \\(K_{\\max} = 1240\\left(\\frac{1}{170} - \\frac{1}{275.6}\\right)\\ \\text{eV} \\approx 2.79\\ \\text{eV}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q17-fig.png",
      "n": 17,
      "notes": "",
      "options": [
        "\\(-\\frac{e^2 \\ln(2)}{2\\pi\\epsilon_0 s}\\)",
        "\\(0\\)",
        "\\(-\\frac{e^2}{4\\pi\\epsilon_0 s}\\)",
        "\\(\\infty\\)",
        "\\(\\frac{e^2}{4\\pi\\epsilon_0 s}\\)"
      ],
      "q_bn": "একটি অসীম এক-মাত্রিক আয়নিক শিকলের প্রতি আয়নের জন্য বিভব শক্তি বের কর যেখানে শিকলে থাকা প্রতিটি আয়নের আধানের মান \\(e\\) এবং পাশাপাশি দুটি আয়ন বিপরীত চিহ্নের আধানযুক্ত। ধর পাশাপাশি দুটি আয়নের মধ্যকার দূরত্ব \\(s\\)।",
      "q_en": "Find the potential energy per ion for an infinite one-dimensional ionic string of charges of magnitude \\(e\\) and alternating sign. Let the distance between adjacent ions be \\(s\\).",
      "verifiedAgainstSolution": true,
      "why": "একটা আয়নকে মূলবিন্দুতে ধরি। দুই পাশে \\(s, 2s, 3s, \\dots\\) দূরত্বের প্রতিবেশী আয়নগুলোর চিহ্ন একটা একটা করে পাল্টায়, তাই \\(U = \\frac{e^2}{4\\pi\\epsilon_0} \\cdot 2\\left(-\\frac{1}{s} + \\frac{1}{2s} - \\frac{1}{3s} + \\dots\\right) = -\\frac{2e^2}{4\\pi\\epsilon_0 s}\\ln 2 = -\\frac{e^2 \\ln 2}{2\\pi\\epsilon_0 s}\\), যেখানে \\(1 - \\frac{1}{2} + \\frac{1}{3} - \\cdots = \\ln 2\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q18-fig.png",
      "n": 18,
      "notes": "",
      "options": [
        "\\(0\\ \\text{mV}\\)",
        "\\(4\\ \\text{mV}\\)",
        "\\(8\\ \\text{mV}\\)",
        "\\(12\\ \\text{mV}\\)",
        "\\(16\\ \\text{mV}\\)"
      ],
      "q_bn": "\\(z\\)-অক্ষ বরাবর 0.1 T একটি সুষম চৌম্বক ক্ষেত্রের উপস্থিতিতে একটি 2 cm বাহুবিশিষ্ট ঘনক \\(y\\)-অক্ষ বরাবর 6 m/s দ্রুতিতে গতিশীল। \\(x\\)-অক্ষের সাথে লম্বভাবে থাকা দুটি তলের মধ্যকার বৈদ্যুতিক বিভব পার্থক্য কত?",
      "q_en": "A cube of sides 2 cm is moving along the \\(y\\)-direction with a speed of 6 m/s in the presence of uniform magnetic field of 0.1 T along the \\(z\\)-direction. What is the electric potential difference between the two planes perpendicular to the \\(x\\)-axis?",
      "verifiedAgainstSolution": true,
      "why": "ল্যাবের ফ্রেমে ঘনকের ভেতরের আধানগুলোর উপর \\(q\\vec{v} \\times \\vec{B}\\) বল কাজ করে। \\(\\vec{v} = v\\,\\hat{y}\\) আর \\(\\vec{B} = B\\,\\hat{z}\\) হলে \\(\\vec{v} \\times \\vec{B} = vB\\,\\hat{x}\\), তাই ঘনকের ভেতরে \\(x\\) বরাবর একটা তড়িৎ ক্ষেত্র \\(E = vB = 6 \\times 0.1 = 0.6\\ \\text{V/m}\\) তৈরি হয়। \\(x\\)-অক্ষের সাথে লম্ব দুটি তলের (যাদের দূরত্ব 2 cm) মধ্যে বিভব পার্থক্য \\(\\Delta V = E\\,d = 0.6 \\times 0.02 = 12\\ \\text{mV}\\)।"
    },
    {
      "answer": 4,
      "n": 19,
      "notes": "",
      "options": [
        "\\(E_A > E_B\\) and \\(L_A > L_B\\)",
        "\\(E_A > E_B\\) and \\(L_A < L_B\\)",
        "\\(E_A = E_B\\) and \\(L_A > L_B\\)",
        "\\(E_A < E_B\\) and \\(L_A < L_B\\)",
        "\\(E_A < E_B\\) and \\(L_A > L_B\\)"
      ],
      "q_bn": "দুটি গ্রহ A এবং B এর ভরের মধ্যে সম্পর্ক হল \\(m_A = 2m_B\\)। তারা উভয়ই একটি নক্ষত্রকে কেন্দ্র করে দুটি ভিন্ন বৃত্তাকার কক্ষপথে ঘোরে, যেখানে তাদের কক্ষপথের ব্যাসার্ধের সম্পর্ক হল \\(r_A = 3r_B\\)। ধর গ্রহ \\(i\\) এর গতিশক্তি এবং কৌণিক ভরবেগের মান যথাক্রমে \\(E_i\\) এবং \\(L_i\\)। নিম্নের কোনটি সত্য?",
      "q_en": "Two planets A and B have masses \\(m_A = 2m_B\\). They orbit a star in circular orbits of radii \\(r_A = 3r_B\\). Let \\(E_i\\) and \\(L_i\\) respectively be the kinetic energy and the magnitude of the angular momentum of planet \\(i\\). Which of the following is true?",
      "verifiedAgainstSolution": true,
      "why": "বৃত্তাকার কক্ষপথে \\(v^2 = \\frac{GM}{r}\\), তাই \\(E = \\frac{1}{2}mv^2 = \\frac{GMm}{2r}\\) আর \\(L = mvr = m\\sqrt{GMr}\\)। তাহলে \\(\\frac{E_A}{E_B} = \\frac{m_A}{m_B} \\cdot \\frac{r_B}{r_A} = 2 \\cdot \\frac{1}{3} < 1\\) এবং \\(\\frac{L_A}{L_B} = \\frac{m_A}{m_B}\\sqrt{\\frac{r_A}{r_B}} = 2\\sqrt{3} > 1\\)। অর্থাৎ \\(E_A < E_B\\) এবং \\(L_A > L_B\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set3-q20-fig.png",
      "n": 20,
      "notes": "বিকল্পগুলো (A)–(D) চারটি T–t লেখচিত্র হিসেবেই ছাপা হয়েছে; চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "A — দুটি রেখাই 60°C থেকে নামে, B রেখা A-র উপরে থাকে (both curves decay from 60°C, curve B stays above curve A)",
        "B — একটিমাত্র রেখা, 'A and B' লেখা (a single curve labelled 'A and B')",
        "C — B রেখা খাড়াভাবে নেমে সমতল হয়, A রেখা ধীরে নেমে তাকে ছেদ করে (curve B drops steeply then flattens, curve A decays gradually and crosses it)",
        "D — দুটি রেখাই নামে, A রেখা B-র উপরে থাকে (both curves decay, curve A stays above curve B)"
      ],
      "q_bn": "দুটি একই রকম বীকার A এবং B এর মধ্যে \\(60^\\circ\\)C তাপমাত্রার দুটি ভিন্ন তরল রাখা হলো এবং তাদের ঠাণ্ডা হতে দেওয়া হলো। A বীকারের তরলের ঘনত্ব \\(8 \\times 10^2\\) kg/m³ এবং আপেক্ষিক তাপ 2000 J kg⁻¹ K⁻¹, অন্যদিকে B বীকারের তরলের ঘনত্ব \\(10^3\\) kg/m³ এবং আপেক্ষিক তাপ 4000 J kg⁻¹ K⁻¹। নিম্নের কোনটি তাদের তাপমাত্রা বনাম সময়ের সঠিক লেখচিত্র প্রকাশ করে? (ধর উভয় বীকারের নিঃসরণ ক্ষমতা সমান।)",
      "q_en": "Two identical beakers A and B contain equal volumes of two different liquids at \\(60^\\circ\\text{C}\\) each and are left to cool down. The liquid in A has density of \\(8 \\times 10^2\\ \\text{kg/m}^3\\) and specific heat of \\(2000\\ \\text{J kg}^{-1}\\text{ K}^{-1}\\) while the liquid in B has density of \\(10^3\\ \\text{kg/m}^3\\) and specific heat of \\(4000\\ \\text{J kg}^{-1}\\text{ K}^{-1}\\). Which of the following best describes their temperature versus time graph schematically? (assume the emissivity of both the beakers to be the same).",
      "verifiedAgainstSolution": true,
      "why": "বীকার দুটি একই রকম এবং নিঃসরণ ক্ষমতা সমান, তাই একই তাপমাত্রায় দুটিই একই হারে তাপ হারায়। A-এর তরলের তাপধারণ ক্ষমতা \\(\\rho c V = (800)(2000)V = 1.6 \\times 10^6 V\\) আর B-এর \\((1000)(4000)V = 4 \\times 10^6 V\\)। B-এর তাপধারণ ক্ষমতা বেশি, তাই একই তাপ হারালে এর তাপমাত্রা ধীরে কমে। B-এর রেখা A-এর উপরে থাকে এবং দুটোই ঘরের তাপমাত্রার দিকে নামে, যা লেখচিত্র (A)।"
    }
  ],
  "set": "bdpho-15c-regional-set3",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243624_Set-3%20Details%20Solution%202025-Cat-C.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Chittagong regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q2 (tightrope walker), Q6 (Zener circuit), Q10 (prism), Q11 (ramp), Q13 (hemispherical shell), Q14 (rolling wheel), Q15 (elevator scale graph), Q16 (photoelectric effect), Q17 (ionic string), Q18 (cube in magnetic field) and Q20 (cooling curves — all four graph options) have figures cropped from the question PDF at 300 DPI. Q1 has only 4 options (A–D) and Q20 has only 4 options (A–D); all other questions have 5 options.",
  "title": "15th BdPhO (2025) — Category C, Regional Round, Question Set 3"
},
  "15|C|regional|3": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149426_Cat-C%20Set-4.pdf",
  "questions": [
    {
      "answer": 4,
      "n": 1,
      "notes": "",
      "options": [
        "\\(P_0\\)",
        "\\(\\frac{P_0}{2}\\)",
        "\\(\\frac{P_0}{4}\\)",
        "\\(\\frac{P_0}{8}\\)",
        "\\(\\frac{P_0}{16}\\)"
      ],
      "q_bn": "প্রতি ঘনমিটারে \\(n\\) ফোঁটা-সংখ্যা ঘনত্ব এবং \\(r_0\\) ব্যাসার্ধ বিশিষ্ট বৃষ্টির ফোঁটা \\(v_0\\) গতিতে ভূমিতে আঘাত করে। বৃষ্টির ফলে ভূমিতে চাপ হয় \\(P_0\\)। সংখ্যা ঘনত্ব দ্বিগুণ হলে, ফোঁটার ব্যাসার্ধ অর্ধেক হলে, এবং দ্রুতি অর্ধেক হলে, নতুন চাপ হবে ...",
      "q_en": "Raindrops with a number density of \\(n\\) drops per cubic meter and radius \\(r_0\\) hit the ground with a speed \\(v_0\\). The resulting pressure on the ground from the rain is \\(P_0\\). If the number density is doubled, the drop radius is halved, and the speed is halved, the new pressure will be ...",
      "verifiedAgainstSolution": true,
      "why": "চাপ হলো একক ক্ষেত্রফলে প্রতি সেকেন্ডে ভরবেগের পরিবর্তন। প্রতি সেকেন্ডে একক ক্ষেত্রফলে \\(nv\\) সংখ্যক ফোঁটা পড়ে, প্রতিটির ভরবেগ \\(mv\\) এবং \\(m \\propto r^3\\), তাই \\(P \\propto n r^3 v^2\\)। \\(n \\to 2n\\), \\(r \\to r/2\\), \\(v \\to v/2\\) হলে নতুন চাপ \\(P_0 \\times 2 \\times \\frac{1}{8} \\times \\frac{1}{4} = \\frac{P_0}{16}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q2-fig.png",
      "n": 2,
      "notes": "",
      "options": [
        "\\(v' = c\\) at \\(\\theta = 120^\\circ\\)",
        "\\(v' = c\\) at \\(\\theta = 60^\\circ\\)",
        "\\(v' = 0.92c\\) at \\(\\theta = 109^\\circ\\)",
        "\\(v' = 0.92c\\) at \\(\\theta = 71^\\circ\\)",
        "\\(v' = 0.5c\\) at \\(\\theta = 30^\\circ\\)"
      ],
      "q_bn": "একটি জড় ফ্রেম \\(K'\\) জড় সিস্টেম \\(K\\) এর সাপেক্ষে \\(0.8\\ c\\) বেগ নিয়ে \\(xx'\\) অক্ষ বরাবর চলছে। \\(K\\)-ফ্রেমে একটি কণার বেগ \\(\\boldsymbol{v} = (0.5, \\sqrt{3}/2)c\\); \\(K'\\)-ফ্রেমে কণাটির বেগ কত?",
      "q_en": "An inertial frame \\(K'\\) is moving with a velocity \\(0.8\\ c\\) relative to the inertial frame \\(K\\) along the \\(xx'\\) axes. A particle in \\(K\\) has velocity \\(\\boldsymbol{v} = (0.5, \\sqrt{3}/2)c\\); what is the velocity of the particle in \\(K'\\)?",
      "verifiedAgainstSolution": true,
      "why": "আপেক্ষিক বেগ রূপান্তর ব্যবহার করি, \\(u = 0.8c\\)। \\(v'_x = \\frac{v_x - u}{1 - uv_x/c^2} = \\frac{0.5 - 0.8}{1 - 0.4}c = -0.5c\\)। \\(\\gamma = \\frac{1}{0.6}\\) বলে \\(v'_y = \\frac{v_y}{\\gamma(1 - uv_x/c^2)} = \\frac{\\sqrt{3}/2}{1}c = \\frac{\\sqrt{3}}{2}c\\)। তাই \\(v' = \\sqrt{0.25 + 0.75}\\,c = c\\) এবং \\(\\tan\\theta = \\frac{\\sqrt{3}/2}{-0.5}\\) থেকে \\(\\theta = 120^\\circ\\)।"
    },
    {
      "answer": 2,
      "n": 3,
      "notes": "বিকল্প (A), (B) ও (C)-তে 'উচিৎ' এবং (D)-তে 'উচিত' ছাপা হয়েছে; (B)-র বাংলা বাক্যে 'উচিৎ' ও 'উচিত' দুটোই আছে — যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "Skydiver A should hunch her body in order to increase the gravitational force acting on her. (স্কাইডাইভার A-এর উচিৎ তার শরীরকে কুঁজো করা যাতে তার উপর ক্রিয়াশীল মহাকর্ষীয় বল বৃদ্ধি পায়।)",
        "Skydiver A should stretch out her body in order to increase the gravitational force acting on her. (স্কাইডাইভার A-এর উচিৎ তার শরীরকে প্রসারিত করা উচিত যাতে তার উপর ক্রিয়াশীল মহাকর্ষীয় বল বৃদ্ধি পায়।)",
        "Skydiver A should hunch her body in order to reduce the air resistance acting on her. (স্কাইডাইভার A-এর উচিৎ তার শরীরকে কুঁজো করা যাতে তার উপর ক্রিয়ারত বায়ুর প্রতিরোধ হ্রাস পায়।)",
        "Skydiver A should stretch out her body in order to reduce the air resistance acting on her. (স্কাইডাইভার A-এর উচিত তার শরীরকে প্রসারিত করা যাতে তার উপর ক্রিয়ারত বায়ুর প্রতিরোধ হ্রাস পায়।)",
        "There is nothing A can do about this. (এ বিষয়ে স্কাইডাইভার A-এর কিছু করার নেই।)"
      ],
      "q_bn": "ধর একদল লোক স্কাইডাইভিং স্টান্ট প্রদর্শনের উদ্দেশ্যে মুক্তভাবে নিচের দিকে পড়ছে। এই স্কাইডাইভাররা একটি বিমান থেকে আলাদা ভাবে লাফিয়ে পড়ে এবং পরে আকাশে একসাথে মিলিত হয়। এখানে, আমরা বিবেচনা করি যে, স্কাইডাইভার B শুরুতে স্কাইডাইভার A এর তুলনায় নিচে ছিল। স্কাইডাইভার B এর সাথে মিলিত হতে চাইলে স্কাইডাইভার A কী করতে পারে?",
      "q_en": "Suppose a group of individuals who are freely falling down performs a skydiving stunt. These skydivers jump off an aircraft individually and meet together in the sky. Here, we consider that skydiver B was initially below skydiver A. What can skydiver A do if she wants to catch up with skydiver B?",
      "verifiedAgainstSolution": true,
      "why": "শরীরের আকার যাই হোক, মহাকর্ষীয় ত্বরণ দুজনেরই সমান, তাই পতনের গতি বদলানোর একমাত্র উপায় বায়ুর বাধা। A পিছনে আছে, তাকে দ্রুত পড়তে হবে, অর্থাৎ তার প্রান্তিক বেগ (terminal speed) বেশি দরকার, যার মানে বাধা কম। শরীর কুঁজো করলে উন্মুক্ত ক্ষেত্রফল কমে এবং বায়ুর বাধা কমে, আর প্রসারিত করলে বাধা বাড়ে। তাই A-র উচিত শরীর কুঁজো করে বায়ুর বাধা কমানো।"
    },
    {
      "answer": 0,
      "n": 4,
      "notes": "স্বাভাবিক কম্পাঙ্কে অনুনাদ হয় না — উলম্ব ঝাঁকি প্যারামেট্রিক চালনা, তাই সর্বোচ্চ বিস্তার হয় \\(2\\nu_0\\)-তে; অফিসিয়াল সমাধানও (A) দিয়েছে।",
      "options": [
        "\\(\\nu = \\frac{1}{2\\pi}\\sqrt{4g/L}\\)",
        "\\(\\nu = \\frac{1}{2\\pi}\\sqrt{\\frac{2g}{L}}\\)",
        "\\(\\nu = \\frac{1}{2\\pi}\\sqrt{\\frac{g}{L}}\\)",
        "\\(\\nu = \\frac{1}{2\\pi}\\sqrt{\\frac{g}{4L}}\\)",
        "There will be no significant effect of the value of \\(\\nu\\) on the pendulum amplitude. (দোলকের বিস্তারের উপর \\(\\nu\\)-এর কোনো উল্লেখযোগ্য প্রভাব থাকবে না।)"
      ],
      "q_bn": "\\(L\\) দৈর্ঘ্যের একটি দোলক একটি বাক্সের ভিতরে দোদুল্যমান। একজন ব্যক্তি বাক্সটিকে তুলে উলম্ব বরাবর \\(\\nu\\) কম্পাঙ্কে এবং একটি নির্দিষ্ট বিস্তারে একটি নির্দিষ্ট সময়ের জন্য হালকাভাবে ঝাঁকি দেয়। ফলশ্রুতিতে দোলকের বিস্তার সর্বোচ্চ হয় যখন \\(\\nu\\) হয় ...",
      "q_en": "A pendulum of length \\(L\\) oscillates inside a box. A person picks up the box and gently shakes it vertically with frequency \\(\\nu\\) and a fixed amplitude for a fixed time. The resulting amplitude of the pendulum is maximum when \\(\\nu\\) satisfies ...",
      "verifiedAgainstSolution": true,
      "why": "বাক্স উলম্বভাবে ঝাঁকালে কার্যকর \\(g\\) দোলাচ্ছে, ফলে দোলকটি প্যারামেট্রিকভাবে চালিত হয়: \\(\\ddot{\\theta} + \\frac{g + a(t)}{L}\\theta = 0\\)। চালনা কম্পাঙ্ক স্বাভাবিক কম্পাঙ্কের দ্বিগুণ হলে বিস্তার সবচেয়ে দ্রুত বাড়ে, তাই \\(\\nu = 2\\nu_0 = 2 \\cdot \\frac{1}{2\\pi}\\sqrt{\\frac{g}{L}} = \\frac{1}{2\\pi}\\sqrt{\\frac{4g}{L}}\\)। শুধু \\(\\nu_0\\) কম্পাঙ্কে ঝাঁকালে কাজ হয় না, কারণ উলম্ব ঝাঁকি বব-কে পাশে ঠেলে না।"
    },
    {
      "answer": 2,
      "n": 5,
      "notes": "প্রশ্নপত্রে (E) বিকল্পের শেষে একটি অতিরিক্ত 'D' অক্ষর ছাপা হয়েছে (\\(\\tau = 1/\\lambda^2 D\\)); অফিসিয়াল সমাধানে তা নেই।",
      "options": [
        "\\(\\tau = \\lambda\\)",
        "\\(\\tau = \\lambda / \\ln(2)\\)",
        "\\(\\tau = 1/\\lambda\\)",
        "\\(\\tau = \\ln(2) / \\lambda\\)",
        "\\(\\tau = 1/\\lambda^2 D\\)"
      ],
      "q_bn": "তেজস্ক্রিয় ক্ষয়ের তত্ত্ব অনুযায়ী গড় আয়ু \\(\\tau\\) এর সাথে ক্ষয় ধ্রুবক \\(\\lambda\\) কে সম্পর্কিত কর।",
      "q_en": "Relate the mean life \\(\\tau\\) to the decay constant \\(\\lambda\\) in the theory of radioactive decay.",
      "verifiedAgainstSolution": true,
      "why": "নিউক্লিয়াসের সংখ্যা \\(N = N_0 e^{-\\lambda t}\\) নিয়মে কমে, আর গড় আয়ু হলো গড় জীবনকাল: $\\tau = \\frac{\\int_0^\\infty t\\lambda e^{-\\lambda t}\\,dt}{\\int_0^\\infty \\lambda e^{-\\lambda t}\\,dt} = \\frac{1}{\\lambda}$ (অর্ধায়ু \\(\\ln 2/\\lambda = 0.693\\,\\tau\\), যা আলাদা রাশি।)"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q6-fig.png",
      "n": 6,
      "notes": "",
      "options": [
        "\\(4 : 1\\)",
        "\\(2 : 1\\)",
        "\\(1 : 1\\)",
        "\\(1 : 2\\)",
        "\\(1 : 4\\)"
      ],
      "q_bn": "একই দৈর্ঘ্যের এবং একই উপাদানের কিন্তু ভিন্ন ব্যাসার্ধ \\(r\\) এবং \\(2r\\) এর দু'টি তার A এবং B কে সংযুক্ত করে \\(2L\\) দৈর্ঘ্যের একটি তার তৈরি করা হয়। এটি এমন কম্পাঙ্কে কম্পনরত যেন তারদ্বয়ের সংযোগস্থানে নিঃস্পন্দ বিন্দু তৈরি হয়। যদি A এবং B তারের সুস্পন্দ বিন্দুর সংখ্যা যথাক্রমে \\(p\\) এবং \\(q\\) হয়, তাহলে তাদের অনুপাত \\(p : q\\) হবে ...",
      "q_en": "A wire of length \\(2L\\) is made by joining two wires A and B of same length but different radii \\(r\\) and \\(2r\\) and made of the same material. It is vibrating at a frequency such that the joint of the two wires forms a node. If the number of antinodes in wire A is \\(p\\) and that in B is \\(q\\) then the ratio \\(p : q\\) is ...",
      "verifiedAgainstSolution": true,
      "why": "দুই তারে টান সমান এবং উপাদানও এক, তাই রৈখিক ঘনত্ব \\(\\mu \\propto r^2\\), ফলে তরঙ্গের দ্রুতি \\(v = \\sqrt{T/\\mu} \\propto 1/r\\)। কম্পাঙ্ক \\(f\\) সমান, তাই \\(\\lambda = v/f \\propto 1/r\\)। প্রতিটি তারের দৈর্ঘ্য \\(L\\) এবং দুই প্রান্তে নিঃস্পন্দ বিন্দু, তাই সুস্পন্দ বিন্দুর সংখ্যা \\(L/(\\lambda/2) \\propto r\\)। অতএব \\(p : q = r : 2r = 1 : 2\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q7-fig.png",
      "n": 7,
      "notes": "",
      "options": [
        "\\(\\left(\\frac{-\\mu_0 I}{12a}\\right) \\hat{z}\\)",
        "\\(\\left(\\frac{\\mu_0 I}{12a}\\right) \\hat{z}\\)",
        "\\(\\left(\\frac{-\\mu_0 I}{6a}\\right) \\hat{z}\\)",
        "\\(\\left(\\frac{\\mu_0 I}{4a}\\right) \\hat{z}\\)",
        "\\(\\left(\\frac{-\\mu_0 I}{4a}\\right) \\hat{z}\\)"
      ],
      "q_bn": "চিত্রানুযায়ী দুটি তারকে \\(a\\) ব্যাসার্ধের অর্ধবৃত্তাকারে বাঁকানো হলো। যদি উপরের অর্ধাংশের রোধ \\(2R\\) এবং নিচের অর্ধাংশের রোধ \\(R\\) হয় তাহলে নিচের কোনটি \\(I\\) তড়িৎ প্রবাহের জন্য প্রদত্ত বৃত্তের কেন্দ্রে চৌম্বক ক্ষেত্র নির্দেশ করে? এখানে এই কাগজের পৃষ্ঠটি থেকে বাইরের দিককে বোঝানো হয় \\(\\hat{z}\\) দ্বারা।",
      "q_en": "Two wires are bent into semicircles of radius \\(a\\) as shown. If the upper half has resistance \\(2R\\) and the lower half has resistance \\(R\\), then which of the following one is the magnetic field at the center of the circle in terms of the current \\(I\\)? Here \\(\\hat{z}\\) represents the direction out of the plane of this paper.",
      "verifiedAgainstSolution": true,
      "why": "অর্ধবৃত্ত দুটি সমান্তরালে আছে, তাই তড়িৎ প্রবাহ রোধের ব্যস্তানুপাতে ভাগ হয়: \\(2R\\) দিয়ে \\(I_{up} = I/3\\) এবং \\(R\\) দিয়ে \\(I_{down} = 2I/3\\)। \\(a\\) ব্যাসার্ধের একটি অর্ধবৃত্ত কেন্দ্রে \\(B = \\frac{\\mu_0 i}{4a}\\) ক্ষেত্র দেয়। উপরের প্রবাহ ঘড়ির কাঁটার দিকে (ক্ষেত্র কাগজের ভিতরে) আর নিচেরটা ঘড়ির কাঁটার বিপরীতে (ক্ষেত্র কাগজের বাইরে), তাই $B = \\frac{\\mu_0}{4a}\\left(\\frac{2I}{3} - \\frac{I}{3}\\right) = \\frac{\\mu_0 I}{12a},$ দিক \\(+\\hat{z}\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q8-fig.png",
      "n": 8,
      "notes": "",
      "options": [
        "\\(25\\ \\text{m}\\)",
        "\\(45\\ \\text{m}\\)",
        "\\(75\\ \\text{m}\\)",
        "\\(90\\ \\text{m}\\)",
        "\\(100\\ \\text{m}\\)"
      ],
      "q_bn": "একজন শিক্ষার্থী একটি স্থির লিফটে উঠে বাথরুম স্কেলে দাঁড়িয়ে আছে। লিফট তারপর ভবনের উপর থেকে নীচের দিকে ভ্রমণ করে। শিক্ষার্থী সময়ের একটি অপেক্ষক হিসাবে স্কেলের পাঠ নথিবদ্ধ করে। ভবনটির উচ্চতা কত?",
      "q_en": "A student steps onto a stationary elevator and stands on a bathroom scale. The elevator then travels from the top of the building to the bottom. The student records the reading on the scale as a function of time. How tall is the building?",
      "verifiedAgainstSolution": true,
      "why": "স্বাভাবিক পাঠ 80 kg। 2 s থেকে 4 s পর্যন্ত পাঠ 60 kg, তাই লিফট নিচের দিকে ত্বরিত হয় \\(a = \\frac{80-60}{80}g = \\frac{g}{4} \\approx 2.45\\ \\text{m/s}^2\\) দিয়ে এবং \\(v = a\\Delta t = 4.9\\ \\text{m/s}\\) পায়, অতিক্রান্ত দূরত্ব \\(\\frac{1}{2} \\times 2.45 \\times 2^2 = 4.9\\ \\text{m}\\)। 4 s থেকে 22 s পাঠ 80 kg, অর্থাৎ ধ্রুব বেগে চলে, দূরত্ব \\(18 \\times 4.9 = 88.2\\ \\text{m}\\)। 22 s থেকে 24 s পাঠ 100 kg, অর্থাৎ সমান মানের মন্দন, দূরত্ব আরও 4.9 m। মোট \\(4.9 + 88.2 + 4.9 \\approx 98\\ \\text{m}\\), অর্থাৎ প্রায় 100 m।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q9-fig.png",
      "n": 9,
      "notes": "এখানে কর্মদক্ষতা বলতে \\(e = W/Q_C\\) ধরা হয়েছে (অফিসিয়াল সমাধানের সংজ্ঞা অনুযায়ী); কার্নো ইঞ্জিনের দক্ষতা \\(1 - T_C/T_H\\) এখানে প্রযোজ্য নয়।",
      "options": [
        "\\(e = 1 - \\frac{T_C}{T_H}\\)",
        "\\(e = 1 - \\frac{T_H}{T_C}\\)",
        "\\(e = 1 + \\frac{T_C}{T_H}\\)",
        "\\(e = \\frac{T_H}{T_C} - 1\\)",
        "\\(e = \\frac{T_C}{T_H} - 1\\)"
      ],
      "q_bn": "চিত্রে দেখানো কার্নো-রেফ্রিজারেশন চক্রটির কর্মদক্ষতা বের কর।",
      "q_en": "Determine the efficiency for the Carnot refrigeration cycle shown in the figure.",
      "verifiedAgainstSolution": true,
      "why": "রেফ্রিজারেটরের কাজের জিনিস হলো ঠান্ডা আধার থেকে তোলা তাপ \\(Q_C\\), আর খরচ হলো কাজ \\(W\\)। কার্নো সম্পর্ক \\(\\frac{Q_H}{T_H} = \\frac{Q_C}{T_C}\\) এবং \\(W = Q_H - Q_C\\) থেকে $e = \\frac{W}{Q_C} = \\frac{T_H}{T_C} - 1$"
    },
    {
      "answer": 0,
      "n": 10,
      "notes": "প্রশ্নপত্রে (C) বিকল্পের লেবেলটি ছোট হাতের 'c' দিয়ে ছাপা হয়েছে; অফিসিয়াল সমাধানে তা বড় হাতের (C)।",
      "options": [
        "\\(4^\\circ\\text{C}\\)",
        "\\(11^\\circ\\text{C}\\)",
        "\\(12^\\circ\\text{C}\\)",
        "\\(15^\\circ\\text{C}\\)",
        "\\(17^\\circ\\text{C}\\)"
      ],
      "q_bn": "\\(P = 0.01\\ \\sin [1000t - 3x]\\ \\text{Nm}^{-2}\\) সমীকরণ দ্বারা প্রকাশিত চাপ তরঙ্গটি একটি কম্পনশীল ব্লেড দ্বারা উৎপাদিত শব্দের সাথে সংশ্লিষ্ট এমন একটি দিনে যেদিন বায়ুমণ্ডলের তাপমাত্রা \\(0^\\circ\\text{C}\\)। অন্য একটি দিনে যখন তাপমাত্রা \\(T\\) হয়, একই ব্লেড দ্বারা উৎপাদিত এবং একই কম্পাঙ্কের শব্দের গতি \\(336\\ \\text{m/s}\\) পাওয়া যায়। \\(T\\) এর আনুমানিক মান কত?",
      "q_en": "The pressure wave, \\(P = 0.01\\ \\sin [1000t - 3x]\\ \\text{Nm}^{-2}\\), corresponds to the sound produced by a vibrating blade on a day when the atmospheric temperature is \\(0^\\circ\\text{C}\\). On some other day when the temperature is \\(T\\), the speed of sound produced by the same blade and at the same frequency is found to be \\(336\\ \\text{m/s}\\). What is the approximate value of \\(T\\)?",
      "verifiedAgainstSolution": true,
      "why": "\\(P = 0.01\\sin(1000t - 3x)\\) থেকে \\(\\omega = 1000\\ \\text{rad/s}\\) এবং \\(k = 3\\ \\text{m}^{-1}\\), তাই \\(0^\\circ\\text{C}\\) এ দ্রুতি \\(v_0 = \\frac{\\omega}{k} = 333.3\\ \\text{m/s}\\)। \\(v \\propto \\sqrt{T}\\) হওয়ায় \\(\\frac{T}{273.15} = \\left(\\frac{336}{333.3}\\right)^2 = 1.0161\\), ফলে \\(T = 277.5\\ \\text{K} \\approx 4.4^\\circ\\text{C}\\), যা \\(4^\\circ\\text{C}\\) এর সবচেয়ে কাছে।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q11-fig.png",
      "n": 11,
      "notes": "",
      "options": [
        "Damped motion (দমিত গতি)",
        "Lissajous figure (লিসাজাস চিত্র)",
        "Bifurcation diagram (বাইফারকেশন ডায়াগ্রাম)",
        "Simple harmonic motion (সরল ছন্দিত গতি)",
        "Gravitational motion (\\(g\\) = constant) (মহাকর্ষীয় গতি (\\(g\\) = ধ্রুবক))"
      ],
      "q_bn": "দশা স্থান কক্ষপথের পরামিতিক লেখচিত্রের মাধ্যমে অনেক চিরায়ত বলবিদ্যার সমস্যা এবং ব্যবকলনীয় সমীকরণ সচরাচর উপস্থাপন করা হয়। পাশের চিত্রটি চিহ্নিত কর।",
      "q_en": "It is common to represent many classical mechanics problems and/or differential equations through parametric plots of phase space orbits. Identify the adjacent figure.",
      "verifiedAgainstSolution": true,
      "why": "কক্ষপথটি একটি বদ্ধ বক্ররেখা যা নিজেকে ছেদ করে, আটের মতো আকার এবং \\(x\\), \\(y\\) এর কম্পাঙ্ক অসমান। এটি Lissajous চিত্র। দমিত গতি হলে ভিতরের দিকে সর্পিল হত, সরল ছন্দিত গতিতে হয় উপবৃত্ত, আর ধ্রুব \\(g\\) তে হয় অধিবৃত্ত।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q12-fig.png",
      "n": 12,
      "notes": "",
      "options": [
        "\\(98.0\\ \\text{N}\\)",
        "\\(0\\ \\text{N}\\)",
        "\\(71.4\\ \\text{N}\\)",
        "\\(87.3\\ \\text{N}\\)",
        "\\(40.7\\ \\text{N}\\)"
      ],
      "q_bn": "পদার্থবিজ্ঞানের ল্যাবে একটি ঘর্ষণহীন টেবিলের ওপর একটি পুলির সাথে দুটি বস্তু 2 এবং 3 সারিবদ্ধভাবে বসানো আছে। তারা একটি ভরহীন দড়ি দিয়ে সংযুক্ত থাকে, এবং আরেকটি ওজনহীন দড়ি দ্বারা তৃতীয় ভর 1 এর সাথে সংযুক্ত থাকে। পুলিটি ওজনহীন এবং ঘর্ষণহীন। ভরগুলো হলো \\(m_1 = 10\\ \\text{kg}\\), \\(m_2 = 15\\ \\text{kg}\\), এবং \\(m_3 = 20\\ \\text{kg}\\)। \\(50\\ \\text{N}\\) এর সমান একটি বল F বস্তু 3 এর বিপরীত প্রান্তে প্রয়োগ করা হয়। টান \\(T_2\\) এর মান কত?",
      "q_en": "Two bodies 2 and 3 are in line with a pulley on a frictionless table in the physics lab. They are connected with a weightless rope, and are connected to a third mass 1 by another weightless rope. The pulley is weightless and frictionless. The masses are \\(m_1 = 10\\ \\text{kg}\\), \\(m_2 = 15\\ \\text{kg}\\), and \\(m_3 = 20\\ \\text{kg}\\). A force F, equal to \\(50\\ \\text{N}\\), is applied at the opposite end of body 3. What is tension \\(T_2\\)?",
      "verifiedAgainstSolution": true,
      "why": "ঝুলন্ত ভর \\(m_1\\) সিস্টেমকে পুলির দিকে টানে \\(m_1 g = 98\\ \\text{N}\\) বল দিয়ে, আর \\(F = 50\\ \\text{N}\\) টানে উল্টো দিকে। নিট বল পুলির দিকে \\(98 - 50 = 48\\ \\text{N}\\), তাই ত্বরণ \\(a = \\frac{48}{10 + 15 + 20} = 1.07\\ \\text{m/s}^2\\) ওই দিকে। বস্তু 3 এর ওপর \\(T_2\\) পুলির দিকে এবং \\(F\\) উল্টো দিকে টানে, আর বস্তুটি পুলির দিকে ত্বরিত হয়, তাই \\(T_2 - F = m_3 a\\) এবং \\(T_2 = 50 + 20 \\times 1.07 \\approx 71.4\\ \\text{N}\\)।"
    },
    {
      "answer": 4,
      "n": 13,
      "notes": "",
      "options": [
        "\\(\\sqrt{d/2a_0}\\)",
        "\\(\\sqrt{d/a_0}\\)",
        "\\(\\sqrt{2d/a_0}\\)",
        "\\(\\sqrt{3d/a_0}\\)",
        "\\(2\\sqrt{d/a_0}\\)"
      ],
      "q_bn": "একটি গাড়ির সর্বোচ্চ ত্বরণ \\(a_0\\) এবং সর্বনিম্ন ত্বরণ \\(-a_0\\)। গাড়িটি স্থির অবস্থা থেকে যাত্রা শুরু করে আবার \\(d\\) দূরত্ব পরে স্থির অবস্থায় আসার জন্য সর্বনিম্ন অতিক্রান্ত সময় হলো-)",
      "q_en": "A car has a maximum acceleration of \\(a_0\\) and a minimum acceleration of \\(-a_0\\). The shortest possible time for the car to begin at rest, then arrive at rest at a point a distance \\(d\\) away is",
      "verifiedAgainstSolution": true,
      "why": "সবচেয়ে কম সময় লাগে যদি অর্ধেক পথ \\(a_0\\) ত্বরণে এবং বাকি অর্ধেক \\(-a_0\\) ত্বরণে যাওয়া হয়। অর্ধেক পথে \\(\\frac{d}{2} = \\frac{1}{2}a_0 t_1^2\\), তাই \\(t_1 = \\sqrt{d/a_0}\\) এবং মোট সময় \\(2t_1 = 2\\sqrt{d/a_0}\\)।"
    },
    {
      "answer": 4,
      "n": 14,
      "notes": "",
      "options": [
        "\\(3.3\\ \\text{years}\\)",
        "\\(6.7\\ \\text{years}\\)",
        "\\(7.7\\ \\text{years}\\)",
        "\\(12.5\\ \\text{years}\\)",
        "\\(13.3\\ \\text{years}\\)"
      ],
      "q_bn": "একটি মহাকাশযান ২০৫০ সালে জনকে নিয়ে \\(1.50 \\times 10^8\\ \\text{m/s}\\) বেগে যাত্রা করে। জনের যমজ ভাই জেইমসকে পৃথিবীতে রেখে জন ২৫ আলোকবর্ষ দূরের একটি নক্ষত্রে যায় এবং পৌঁছানোর সাথে সাথেই আবার ফিরতি পথে যাত্রা করে। পৃথিবীতে ফিরে আসার পর দু'জনের বয়সের পার্থক্য কত হয়?",
      "q_en": "A spaceship travelling at \\(1.50 \\times 10^8\\ \\text{m/s}\\) leaves the Earth in the year 2050 with John on board. John leaves his twin brother James behind on Earth and goes off to a star 25 light-years away. Upon arrival, he immediately returns. On return, what is the difference in their ages?",
      "verifiedAgainstSolution": true,
      "why": "দ্রুতি \\(v = 1.5 \\times 10^8\\ \\text{m/s} = 0.5c\\), তাই পৃথিবীর ফ্রেমে 50 আলোকবর্ষ যেতে লাগে \\(\\frac{50}{0.5} = 100\\) বছর। জনের ঘড়ি ধীর চলে \\(\\sqrt{1 - 0.25} = 0.866\\) গুণ, তাই তার বয়স বাড়ে 86.6 বছর। পার্থক্য \\(100 - 86.6 = 13.4\\) বছর, যা অপশন (E) 13.3 বছরের সাথে মেলে।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q15-fig.png",
      "n": 15,
      "notes": "ইংরেজি বাক্যে 'trying' এর বদলে 'tring' ছাপা হয়েছে; যেমন ছাপা তেমনই রাখা হয়েছে। সর্বনিম্ন বলের জন্য বলের দিক অনুভূমিক নয় — ব্যাসের লম্ব দিকে প্রয়োগ করতে হয়, তাই উত্তর (C), (A) নয়।",
      "options": [
        "\\(\\frac{\\sqrt{2Rh-h^2}}{R-h}G\\)",
        "\\(\\frac{\\sqrt{2Rh-h^2}}{2R-h}G\\)",
        "\\(\\frac{\\sqrt{2Rh-h^2}}{2R}G\\)",
        "\\(\\frac{\\sqrt{2Rh-h^2}}{R}G\\)",
        "\\(\\frac{\\sqrt{Rh-h^2}}{2R}G\\)"
      ],
      "q_bn": "একটি বেলনাকৃতি বস্তুর ব্যাসার্ধ R এবং ওজন G। তুমি চেষ্টা করছ এটিকে \\(h < R\\) উচ্চতার একটি ধাপের ওপর দিয়ে গড়িয়ে নিতে। এর জন্য সর্বনিম্ন প্রয়োজনীয় বলের পরিমাণ হল ...",
      "q_en": "A cylinder has a radius R and weight G. You are tring to roll it over a step of height \\(h < R\\). The minimum force needed to roll the cylinder over is ...",
      "verifiedAgainstSolution": true,
      "why": "ওপরে ওঠার মুহূর্তে মাটির প্রতিক্রিয়া বল শূন্য, তাই সিলিণ্ডার ধাপের কোণা বরাবর ভারসাম্যে থাকে। ওজন কেন্দ্রে ক্রিয়া করে, কোণা থেকে এর অনুভূমিক দূরত্ব \\(\\sqrt{R^2 - (R-h)^2} = \\sqrt{2Rh - h^2}\\), তাই টর্ক \\(G\\sqrt{2Rh - h^2}\\)। বলের বাহুর দৈর্ঘ্য সবচেয়ে বেশি হলে বল সবচেয়ে কম লাগে, আর সেটি হলো ব্যাস \\(2R\\) (কোণার ঠিক বিপরীত বিন্দুতে, ওই ব্যাসের লম্ব দিকে)। তখন \\(F \\cdot 2R = G\\sqrt{2Rh - h^2}\\), তাই $F_{min} = \\frac{\\sqrt{2Rh - h^2}}{2R}G$"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q16-fig.png",
      "n": 16,
      "notes": "",
      "options": [
        "\\(3/5\\)",
        "\\(3/4\\)",
        "\\(2/3\\)",
        "\\(8/9\\)",
        "\\(4/5\\)"
      ],
      "q_bn": "\\(\\rho_0 = 800\\ \\text{kg/m}^3\\) ঘনত্বের এবং \\(3.0\\ \\text{cm}\\) পুরুত্বের একটি তেলের স্তর ভাসছে \\(\\rho_w = 1000\\ \\text{kg/m}^3\\) ঘনত্বের পানির ওপর। নিরেট একটি সিলিণ্ডার এমন ভাবে ভাসছে যে এর ১/৩ অংশ পানির ভেতরে, ১/৩ অংশ তেলের ভেতরে, এবং ১/৩ অংশ বাতাসে থাকে। বাড়তি তেল ঢালা হল যতক্ষণ পর্যন্ত না সিলিণ্ডারটি শুধুমাত্র তেলের ভেতরে ভাসে। সিলিণ্ডারের কত ভগ্নাংশ তেলের ভেতরে থাকে?",
      "q_en": "A \\(3.0\\ \\text{cm}\\) thick layer of oil with density \\(\\rho_0 = 800\\ \\text{kg/m}^3\\) is floating above water that has density \\(\\rho_w = 1000\\ \\text{kg/m}^3\\). A solid cylinder is floating so that 1/3 is in the water, 1/3 is in the oil, and 1/3 is in the air. Additional oil is added until the cylinder is floating only in oil. What fraction of the cylinder is in the oil?",
      "verifiedAgainstSolution": true,
      "why": "শুরুতে সিলিণ্ডার (প্রস্থচ্ছেদ \\(A\\), দৈর্ঘ্য \\(L\\)) এর \\(\\frac{1}{3}\\) পানিতে, \\(\\frac{1}{3}\\) তেলে, তাই \\(\\rho_c L = \\frac{1}{3}\\rho_w L + \\frac{1}{3}\\rho_o L\\), ফলে \\(\\rho_c = \\frac{1000 + 800}{3} = 600\\ \\text{kg/m}^3\\)। শুধু তেলে ভাসলে \\(\\rho_c = f\\rho_o\\), তাই \\(f = \\frac{600}{800} = \\frac{3}{4}\\)। তেলের পুরুত্ব (3.0 cm) এখানে ভগ্নাংশে প্রভাব ফেলে না।"
    },
    {
      "answer": 3,
      "n": 17,
      "notes": "",
      "options": [
        "\\(1/2\\)",
        "\\(2/3\\)",
        "\\(5/48\\)",
        "\\(5/27\\)",
        "\\(27/5\\)"
      ],
      "q_bn": "হাইড্রোজেনের বর্ণালীতে Lyman-\\(\\alpha\\) বিকিরণ এবং Balmer-\\(\\alpha\\) বিকিরণের তরঙ্গদৈর্ঘ্যের অনুপাত হল ...",
      "q_en": "In the hydrogen spectrum, the ratio of the wavelengths for Lyman-\\(\\alpha\\) radiation to Balmer-\\(\\alpha\\) radiation is ...",
      "verifiedAgainstSolution": true,
      "why": "হাইড্রোজেনের জন্য \\(\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)\\)। Lyman-\\(\\alpha\\) (2 → 1) এ পাই \\(\\frac{1}{\\lambda_L} = R \\cdot \\frac{3}{4}\\), আর Balmer-\\(\\alpha\\) (3 → 2) এ \\(\\frac{1}{\\lambda_B} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36}\\)। তাই $\\frac{\\lambda_L}{\\lambda_B} = \\frac{5/36}{3/4} = \\frac{5}{27}$"
    },
    {
      "answer": 4,
      "n": 18,
      "notes": "",
      "options": [
        "Decreases by a factor of 81. (কমে ৮১ ভাগের ১ ভাগ হয়।)",
        "Decreases by a factor of 9. (কমে ৯ ভাগের ১ ভাগ হয়।)",
        "Increases by a factor of 9. (বেড়ে ৯ গুণ হয়।)",
        "Increases by a factor of 27. (বেড়ে ২৭ গুণ হয়।)",
        "Increases by a factor of 81. (বেড়ে ৮১ গুণ হয়।)"
      ],
      "q_bn": "একটি কৃষ্ণবস্তুর তাপমাত্রা যদি ৩ গুণ হয়, তবে একক সময়ে একক ক্ষেত্রফলের মধ্য দিয়ে বিকিরিত শক্তির কি ঘটে?",
      "q_en": "If the absolute temperature of a blackbody is increased by a factor of 3, which of the following does the energy radiated per second per unit area do?",
      "verifiedAgainstSolution": true,
      "why": "Stefan–Boltzmann সূত্র অনুযায়ী একক ক্ষেত্রফল থেকে বিকিরিত ক্ষমতা \\(\\propto T^4\\), তাই তাপমাত্রা ৩ গুণ হলে এটি \\(3^4 = 81\\) গুণ হয়। অর্থাৎ বেড়ে ৮১ গুণ হয়।"
    },
    {
      "answer": 3,
      "n": 19,
      "notes": "",
      "options": [
        "deflected in the \\(+y\\)-direction (+y বরাবর বিক্ষিপ্ত হত)",
        "deflected in the \\(-y\\)-direction (-y বরাবর বিক্ষিপ্ত হত)",
        "deflected in the \\(+x\\)-direction (+x বরাবর বিক্ষিপ্ত হত)",
        "deflected in the \\(-x\\)-direction (-x বরাবর বিক্ষিপ্ত হত)",
        "undeflected (বিক্ষিপ্ত হত না)"
      ],
      "q_bn": "\\(V\\) বিভব পার্থক্যে ত্বরিত হয়ে একটি প্রোটন \\(z\\) বরাবর অগ্রসর হয়। এর পর প্রোটনটি এমন একটি স্থান অতিক্রম করে যেখানে \\(x\\) বরাবর একটি সুষম বৈদ্যুতিক ক্ষেত্র \\(E\\) এবং \\(y\\) বরাবর একটি সুষম চৌম্বক ক্ষেত্র \\(B\\) আছে। \\(2V\\) বিভব পার্থক্যে যদি পরীক্ষণটি আবার করা হত তাহলে প্রোটনটি ...",
      "q_en": "A proton moves in the \\(+z\\)-direction after being accelerated from rest through a potential difference \\(V\\). The proton then passes through a region with a uniform electric field \\(E\\) in the \\(+x\\)-direction and a uniform magnetic field \\(B\\) in the \\(+y\\)-direction, but the proton's trajectory is not affected. If the experiment were repeated using a potential difference of \\(2V\\), the proton would then be ...",
      "verifiedAgainstSolution": true,
      "why": "\\(V\\) বিভবে ত্বরিত হয়ে \\(v = \\sqrt{2eV/m}\\)। প্রোটন অবিক্ষিপ্ত থাকে মানে \\(eE = evB\\), অর্থাৎ \\(v = E/B\\)। চৌম্বক বল \\(e\\,\\boldsymbol{v} \\times \\boldsymbol{B} = ev(\\hat{z} \\times \\hat{y})B = -evB\\,\\hat{x}\\), যা বৈদ্যুতিক বল \\(+eE\\,\\hat{x}\\) এর বিপরীত। \\(2V\\) হলে দ্রুতি \\(\\sqrt{2}\\,v\\) হয়, ফলে চৌম্বক বল \\(evB\\) বাড়ে কিন্তু \\(eE\\) একই থাকে। চৌম্বক বল জিতে যায়, তাই প্রোটন \\(-x\\) বরাবর বিক্ষিপ্ত হয়।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set4-q20-fig.png",
      "n": 20,
      "notes": "ইংরেজি বাক্যে 'below' এর বদলে 'bellow' ছাপা হয়েছে; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(\\frac{E_0}{K}\\)",
        "\\(\\frac{E_0}{K\\epsilon_0}\\)",
        "\\(E_0\\)",
        "\\(K\\epsilon_0 E_0\\)",
        "\\(KE_0\\)"
      ],
      "q_bn": "ডাই-ইলেকট্রিক ধ্রুবক \\(K\\) এবং পারমিটিভিটি \\(\\epsilon = K\\epsilon_0\\) সম্পন্ন একটি ডাই-ইলেকট্রিকের একটি ফলক \\(E_0\\) সুষম বৈদ্যুতিক প্রাবল্যের মধ্যে রাখা হল। বৈদ্যুতিক ক্ষেত্রটি ফলকের সাথে লম্ব, চিত্রের মত। বস্তুটির ভেতরে বৈদ্যুতিক প্রাবল্যের মান হল ...",
      "q_en": "An infinite slab of insulating material with dielectric constant \\(K\\) and permittivity \\(\\epsilon = K\\epsilon_0\\) is placed in a uniform electric field of magnitude \\(E_0\\). The field is perpendicular to the surface of the material, as shown in the figure bellow. The magnitude of the electric field inside the material is ...",
      "verifiedAgainstSolution": true,
      "why": "ক্ষেত্রটি ফলকের তলের সাথে লম্ব, তাই তলের ওপর মুক্ত আধান না থাকায় সরণ \\(D = \\epsilon E\\) তল পার হওয়ার সময় অবিচ্ছিন্ন থাকে। বাইরে \\(D = \\epsilon_0 E_0\\) এবং ভিতরে \\(D = K\\epsilon_0 E\\), তাই $E = \\frac{E_0}{K}$"
    }
  ],
  "set": "bdpho-15c-regional-set4",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243655_Set-4%20Details%20Solution%202025-Cat-C.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Sylhet regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q2 (relativistic frames), Q6 (joined wires), Q7 (semicircular wires), Q8 (elevator scale graph), Q9 (Carnot refrigeration cycle), Q11 (Lissajous figure), Q12 (pulley system), Q15 (cylinder over a step), Q16 (oil/water cylinder) and Q20 (dielectric slab) have figures cropped from the question PDF at 300 DPI. All questions have 5 options (A–E).",
  "title": "15th BdPhO (2025) — Category C, Regional Round, Question Set 4"
},
  "15|C|regional|4": {
  "questionCount": 15,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149447_Cat-C%20Set-5.pdf",
  "questions": [
    {
      "answer": 3,
      "n": 1,
      "notes": "",
      "options": [
        "\\(\\left(A^2 + B^2 + \\frac{AB}{\\sqrt{2}}\\right)\\)",
        "\\(A + B\\)",
        "\\((A^2 + B^2 + AB)^{1/2}\\)",
        "\\((A^2 + B^2 + \\sqrt{2}AB)^{1/2}\\)",
        "\\(\\sqrt{A^2 + B^2}\\)"
      ],
      "q_bn": "যদি \\(|\\vec{A} \\times \\vec{B}| = \\vec{A} \\cdot \\vec{B}\\) হয় তাহলে \\(|\\vec{A} + \\vec{B}|\\) এর মান হলো:",
      "q_en": "If \\(|\\vec{A} \\times \\vec{B}| = \\vec{A} \\cdot \\vec{B}\\) then the value of \\(|\\vec{A} + \\vec{B}|\\) is:",
      "verifiedAgainstSolution": true,
      "why": "\\(|\\vec{A} \\times \\vec{B}| = AB \\sin \\theta\\) এবং \\(\\vec{A} \\cdot \\vec{B} = AB \\cos \\theta\\)। সমান হলে \\(\\tan \\theta = 1\\), অর্থাৎ \\(\\theta = 45^\\circ\\)। তখন $|\\vec{A} + \\vec{B}|^2 = A^2 + B^2 + 2AB \\cos 45^\\circ = A^2 + B^2 + \\sqrt{2}AB$ তাই উত্তর (D)।"
    },
    {
      "answer": 2,
      "n": 2,
      "notes": "",
      "options": [
        "\\(2R\\)",
        "\\(R/2\\)",
        "\\(R/3\\)",
        "\\(R\\)",
        "\\(R/5\\)"
      ],
      "q_bn": "\\(m\\) ভরের একটি কণা \\(M\\) ভরের এবং \\(R\\) ব্যাসার্ধের একটি গ্রহের উপরিভাগ থেকে \\(v = \\sqrt{GM/2R}\\) বেগে উপরের দিকে নিক্ষেপ করা হয়। কণাটি গ্রহের পৃষ্ঠ থেকে উপরের দিকে সর্বোচ্চ যে উচ্চতা অর্জন করে তা হলো:",
      "q_en": "A particle of mass \\(m\\) is fired upwards from the surface of a planet of mass \\(M\\) and radius \\(R\\) with a velocity \\(v = \\sqrt{GM/2R}\\). The maximum height above the planet's surface that the particle attains is:",
      "verifiedAgainstSolution": true,
      "why": "পৃষ্ঠ থেকে সর্বোচ্চ বিন্দু পর্যন্ত শক্তির সংরক্ষণ: $\\frac{1}{2}mv^2 - \\frac{GMm}{R} = -\\frac{GMm}{r}$ \\(v^2 = \\frac{GM}{2R}\\) বসালে \\(r = \\frac{4R}{3}\\), তাই পৃষ্ঠ থেকে উচ্চতা \\(h = r - R = \\frac{R}{3}\\)।"
    },
    {
      "answer": 3,
      "n": 3,
      "notes": "",
      "options": [
        "\\(1/8\\)",
        "\\(1/4\\)",
        "\\(1/16\\)",
        "\\(1/3\\)",
        "\\(2/3\\)"
      ],
      "q_bn": "একটি তেজস্ক্রিয় নিউক্লাইডের অর্ধায়ু হলো ৬০ ঘণ্টা। আদি সক্রিয়তার যে ভগ্নাংশ যা ১০৫ ঘণ্টা পরে অবশিষ্ট থাকবে তা হলো:",
      "q_en": "The half-life of a radioactive nuclide is 60 hours. The fraction of original activity that will remain after 105 hours would be:",
      "verifiedAgainstSolution": true,
      "why": "অর্ধায়ুর সংখ্যা \\(\\frac{105}{60} = 1.75\\), তাই অবশিষ্ট ভগ্নাংশ \\(2^{-1.75} \\approx 0.297 \\approx \\frac{1}{3}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set5-q4-fig.png",
      "n": 4,
      "notes": "",
      "options": [
        "\\(R/13\\)",
        "\\(\\frac{5R}{52}\\)",
        "\\(3R/26\\)",
        "\\(7R/52\\)",
        "\\(2R/13\\)"
      ],
      "q_bn": "চিত্রে দেখানো \\(R\\)-ব্যাসার্ধের একটি সুষম বৃত্তাকার ডিস্ক থেকে \\(R/2\\) ব্যাসার্ধের একটি বৃত্তাকার গর্ত কেটে তৈরী করা হলো। একই সুষম ঘনত্বের \\(R/4\\) ব্যাসার্ধের একটি ছোট ডিস্ক গর্তের ভিতরে দৃঢ়ভাবে সংযুক্ত করা হলো। পুরো সিস্টেমের ভরকেন্দ্র মূলবিন্দু থেকে \\(d\\) দূরত্বে অবস্থিত। \\(d\\) এর মান হলো:",
      "q_en": "A circular hole with radius \\(R/2\\) is carved from a uniform circular disk of radius \\(R\\). A smaller disk with a radius \\(R/4\\) with the same uniform density is then connected rigidly inside the hole, as shown in the figure. The center of mass of the whole system is located at a distance \\(d\\) from the origin. The value of \\(d\\) is:",
      "verifiedAgainstSolution": true,
      "why": "পূর্ণ ডিস্কের ভর একক ধরি, \\(M_0 = 1\\)। গর্তের ব্যাসার্ধ \\(R/2\\) বলে এর ভর \\(\\frac{1}{4}\\), কেন্দ্র \\(x = -\\frac{R}{2}\\)-এ। ছোট ডিস্কের ব্যাসার্ধ \\(R/4\\) বলে ভর \\(\\frac{1}{16}\\), চিত্র অনুযায়ী কেন্দ্র \\(x = -\\frac{R}{4}\\)-এ। ভরকেন্দ্র $d = \\frac{\\frac{R}{8} - \\frac{R}{64}}{1 - \\frac{1}{4} + \\frac{1}{16}} = \\frac{7R/64}{13/16} = \\frac{7R}{52}$ মূলবিন্দুর ডান দিকে।"
    },
    {
      "answer": 2,
      "n": 5,
      "notes": "",
      "options": [
        "\\(2\\mu\\text{F}, 16\\mu\\text{F}\\)",
        "\\(4\\mu\\text{F}, 14\\mu\\text{F}\\)",
        "\\(12\\mu\\text{F}, 6\\mu\\text{F}\\)",
        "\\(10\\mu\\text{F}, 8\\mu\\text{F}\\)",
        "\\(15\\mu\\text{F}, 3\\mu\\text{F}\\)"
      ],
      "q_bn": "দুটি ধারক \\(C_1\\) এবং \\(C_2\\) সমান্তরালভাবে সংযুক্ত থাকলে তাদের সমতুল্য ধারকত্ব \\(18\\ \\mu\\text{F}\\) এবং তারা শ্রেণিতে সংযুক্ত থাকলে তাদের সমতুল্য ধারকত্ব \\(4\\ \\mu\\text{F}\\) হয়। ধারকদ্বয়ের স্বতন্ত্র ধারকত্ব কি?",
      "q_en": "Two capacitors \\(C_1\\) and \\(C_2\\) are connected in parallel and their combined equivalent capacitance is measured as \\(18\\mu\\text{F}\\). When they are combined in series their equivalent capacitance is \\(4\\mu\\text{F}\\). What are the individual capacitances?",
      "verifiedAgainstSolution": true,
      "why": "সমান্তরালে \\(C_1 + C_2 = 18\\ \\mu\\text{F}\\) এবং শ্রেণিতে \\(\\frac{C_1 C_2}{C_1 + C_2} = 4\\), তাই \\(C_1 C_2 = 72\\)। যোগফল 18 আর গুণফল 72 এমন দুটি সংখ্যা \\(C^2 - 18C + 72 = 0\\) এর মূল, অর্থাৎ \\(C = 12\\) এবং \\(6\\ \\mu\\text{F}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set5-q6-fig.png",
      "n": 6,
      "notes": "বিকল্প (A) ও (D) প্রশ্নপত্রে একই ছাপা হয়েছে (\\(\\frac{\\omega M}{M+2m}\\)); অফিসিয়াল সমাধান (A) দিয়েছে। সমাধানে ডিস্কটিকে বলয় ধরা হয়েছে (\\(I = Mr^2\\)), নিরেট ডিস্কের \\(I = \\frac{1}{2}Mr^2\\) নয় — নিরেট ডিস্ক ধরলে উত্তর \\(\\frac{\\omega M}{M+4m}\\) হতো, যা কোনো বিকল্পে নেই।",
      "options": [
        "\\(\\frac{\\omega M}{M+2m}\\)",
        "\\(\\frac{\\omega(M-4m)}{M+m}\\)",
        "\\(\\frac{\\omega(M+4m)}{M}\\)",
        "\\(\\frac{\\omega M}{M+2m}\\)",
        "\\(\\frac{\\omega m}{M+2m}\\)"
      ],
      "q_bn": "\\(M\\) ভরের এবং \\(r\\) ব্যাসার্ধের একটি সুষম বৃত্তাকার চাকতি (ডিস্ক) ধ্রুব কৌণিক বেগ \\(\\omega\\)-তে বলয়ের অক্ষের চারপাশে ঘুরছে। দুটি বস্তু, প্রতিটি \\(m\\) ভরের, বলয়ের ব্যাসের বিপরীত প্রান্তে আলতোভাবে বসিয়ে দেয়া হলো। চাকতিটি যে নতুন কৌণিক বেগ \\(\\omega'\\) নিয়ে ঘুরবে তা হলো:",
      "q_en": "A flat uniform disk of mass \\(M\\) and radius \\(r\\) is rotating about its axis with a constant angular velocity \\(\\omega\\). Two objects, each of mass \\(m\\), are now attached gently to the opposite ends of a diameter of the ring while the disk was spinning. The disk will now be rotating with a new angular velocity \\(\\omega'\\) equal to:",
      "verifiedAgainstSolution": true,
      "why": "অক্ষের সাপেক্ষে বাহ্যিক টর্ক নেই, তাই কৌণিক ভরবেগ সংরক্ষিত: \\(I\\omega = I'\\omega'\\)। অফিসিয়াল সমাধানে ডিস্কটিকে বলয় ধরা হয়েছে, তাই \\(I = Mr^2\\) এবং কিনারায় দুটি ভর বসালে \\(I' = Mr^2 + 2mr^2\\)। অতএব $\\omega' = \\frac{\\omega M}{M + 2m}$"
    },
    {
      "answer": 3,
      "n": 7,
      "notes": "প্রশ্নপত্রে (C) বিকল্পের লেবেলটি ছোট হাতের 'c' দিয়ে ছাপা হয়েছে; অফিসিয়াল সমাধানে তা বড় হাতের (C)।",
      "options": [
        "\\(13.6\\ \\text{eV}\\)",
        "\\(25.2\\ \\text{eV}\\)",
        "\\(3.4\\ \\text{eV}\\)",
        "\\(6.8\\text{eV}\\)",
        "\\(20.4\\ \\text{eV}\\)"
      ],
      "q_bn": "হাইড্রোজেন পরমাণুর আয়োনাইজেশন শক্তি \\(13.6\\ \\text{eV}\\) ( ইলেকট্রন ভোল্ট) হলে, একটি পজিট্রন ও একটি ইলেকট্রনের সমন্বয়ে গঠিত পজিট্রোনিয়ামের আয়োনাইজেশন শক্তি কত?",
      "q_en": "If the ionization energy of Hydrogen is 13.6 eV (electron volt), what is the ionization energy of positronium made out of an electron and a positron?",
      "verifiedAgainstSolution": true,
      "why": "বাঁধন শক্তি ব্যবস্থার reduced mass এর সমানুপাতিক। হাইড্রোজেনের জন্য \\(\\mu \\approx m_e\\), আর পজিট্রোনিয়ামের জন্য \\(\\mu = \\frac{m_e m_e}{m_e + m_e} = \\frac{m_e}{2}\\)। তাই আয়োনাইজেশন শক্তি 13.6 eV এর অর্ধেক, অর্থাৎ 6.8 eV।"
    },
    {
      "answer": 0,
      "n": 8,
      "notes": "",
      "options": [
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\sin 2L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\sin L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\cos 2L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\cos L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\sin \\frac{L}{2}\\)"
      ],
      "q_bn": "পৃথিবীর ( যার ব্যাসার্ধ \\(R\\)) ঘূর্ণনের ( ঘূর্ণনকাল \\(T\\)) কারণে স্থির অবস্থায় সরল দোলকের ববটি উলম্ব না থেকে \\(L\\) অক্ষাংশে যে কোণে বিচ্যুত থাকে তার মান হল",
      "q_en": "Due to the rotation of the Earth (Radius \\(R\\) and period of rotation \\(T\\)), the bob of a pendulum at rest is not exactly vertical but at latitude \\(L\\) it rather deflects at an angle",
      "verifiedAgainstSolution": true,
      "why": "\\(L\\) অক্ষাংশে অপকেন্দ্র ত্বরণ \\(\\omega^2 R \\cos L\\), যেখানে \\(\\omega = \\frac{2\\pi}{T}\\)। মহাকর্ষের (ব্যাসার্ধ বরাবর) লম্ব উপাংশ \\(\\omega^2 R \\cos L \\sin L\\), যা ওলন রেখাকে ছোট কোণ $\\alpha \\approx \\frac{\\omega^2 R \\sin L \\cos L}{g} = \\frac{2\\pi^2 R}{gT^2} \\sin 2L$ দিয়ে বিচ্যুত করে।"
    },
    {
      "answer": 2,
      "n": 9,
      "notes": "কঠোরভাবে সঠিক উত্তর \\(f = \\sqrt{f_1^2 + f_2^2}\\), যা ছাপা বিকল্পগুলোর মধ্যে নেই; অফিসিয়াল সমাধান (C) দিয়েছে কারণ শুধু (C)-তেই \\(f_1^2 + f_2^2\\) আছে।",
      "options": [
        "\\(\\frac{f_1 f_2}{(f_1^2+f_2^2)^{1/2}}\\)",
        "\\(\\frac{f_1 f_2}{(f_1+f_2)}\\)",
        "\\(\\frac{(f_1^2+f_2^2)}{(f_1 f_2)^{1/2}}\\)",
        "\\(\\frac{f_1 f_2}{\\sqrt{(f_1+f_2)}}\\)",
        "\\(f_1 + f_2\\)"
      ],
      "q_bn": "ঘর্ষণহীন আনুভূমিক একটি তলে চলমান একটি ব্লকের দু'পাশে দু'টি স্প্রিং আলাদাভাবে লাগালে ব্লকটি \\(f_1\\) এবং \\(f_2\\) কম্পাংকে স্পন্দন করে তবে স্প্রিং দু'টি ব্লকের দু'পাশে একই সাথে লাগালে যে কম্পাংকে স্পন্দন করবে তা হলো :",
      "q_en": "Two springs are joined to the two sides of a block of mass \\(m\\) side by side which can move horizontally on a frictionless surface. Let \\(f_1\\) and \\(f_2\\) are the frequencies at which the block would oscillate if connected to springs 1 or 2 then the oscillation frequency of the block is given by",
      "verifiedAgainstSolution": true,
      "why": "ব্লকের দুই পাশে দুটি স্প্রিং থাকলে দুটিই একসাথে বল দেয়, তাই স্প্রিং ধ্রুবক যোগ হয়: \\(k = k_1 + k_2\\)। \\(f \\propto \\sqrt{k}\\) বলে \\(f^2 = f_1^2 + f_2^2\\), অর্থাৎ কঠোরভাবে \\(f = \\sqrt{f_1^2 + f_2^2}\\) — যা ছাপা বিকল্পগুলোর মধ্যে নেই। অফিসিয়াল সমাধান (C) দিয়েছে, কারণ শুধু (C)-তেই \\(f_1^2 + f_2^2\\) আছে, তাই সেটিই সবচেয়ে কাছাকাছি।"
    },
    {
      "answer": 2,
      "n": 10,
      "notes": "",
      "options": [
        "\\(g_0\\left(1 - \\frac{R}{D}\\right)\\)",
        "\\(\\frac{g_0}{2}\\)",
        "\\(g_0\\left(1 - \\frac{D}{R}\\right)\\)",
        "\\(g_0\\left(1 - \\frac{D^2}{R^2}\\right)\\)",
        "\\(g_0\\left(1 - \\frac{D^{3/2}}{R^{3/2}}\\right)\\)"
      ],
      "q_bn": "একটি উল্লম্বভাবে খোঁড়া খনির \\(D\\) গভীরতায় পাওয়া \\(g\\) এর মান, পৃথিবীপৃষ্ঠে পাওয়া মান \\(g_0\\) ও পৃথিবীর ব্যাসার্ধ \\(R\\) এর সাপেক্ষে প্রকাশ করলে তা হবে:",
      "q_en": "At the bottom of a vertical mine shaft dug to depth \\(D\\), the measured value of \\(g\\) will be given in terms of the surface value \\(g_0\\) and the radius of earth \\(R\\)",
      "verifiedAgainstSolution": true,
      "why": "পৃথিবীর ভিতরে শুধু \\(r = R - D\\) ব্যাসার্ধের গোলকটি আকর্ষণ করে, আর সুষম ঘনত্বে \\(g \\propto r\\)। তাই $g = g_0 \\frac{R-D}{R} = g_0\\left(1 - \\frac{D}{R}\\right)$"
    },
    {
      "answer": 3,
      "n": 11,
      "notes": "",
      "options": [
        "\\(\\sin \\theta\\)",
        "\\(\\sin 2\\theta\\)",
        "\\(\\tan \\theta\\)",
        "\\(\\frac{1}{2} \\tan \\theta\\)",
        "\\(\\tan 2\\theta\\)"
      ],
      "q_bn": "একটি রিং একটি আনত তল বরাবর গড়িয়ে পড়ছে এবং একই গতি বজায় রেখে একটি ব্লকও ঐ আনত তল বেয়ে নেমে আসছে, তলটি ভূমির সাথে \\(\\theta\\) কোণে আনত রয়েছে। তল ও ব্লকটির মাঝে গতি ঘর্ষণ গুণাংকের মান :",
      "q_en": "A ring rolls down a plane surface, keeping pace with a block sliding the same plane with an angle of inclination \\(\\theta\\). The coefficient of kinetic friction between the block and the plane is given by",
      "verifiedAgainstSolution": true,
      "why": "রিং (সব ভর \\(r\\) ব্যাসার্ধে) পিছলানো ছাড়া গড়ালে \\(a = \\frac{g \\sin \\theta}{1 + I/mr^2} = \\frac{g \\sin \\theta}{2}\\)। পিছলে নামা ব্লকের জন্য \\(a = g(\\sin \\theta - \\mu \\cos \\theta)\\)। সমান গতিতে নামা মানে ত্বরণ সমান: \\(\\frac{\\sin \\theta}{2} = \\sin \\theta - \\mu \\cos \\theta\\), তাই $\\mu = \\frac{1}{2} \\tan \\theta$"
    },
    {
      "answer": 1,
      "n": 12,
      "notes": "",
      "options": [
        "\\(\\frac{E}{1+c^2 m}\\)",
        "\\(\\frac{E^2}{E+\\frac{1}{2}c^2 m}\\)",
        "\\(\\frac{E^2}{E+c^2 m}\\)",
        "\\(\\frac{E^2}{c^2 m}\\)",
        "\\(\\frac{(mc^2)^2}{E}\\)"
      ],
      "q_bn": "\\(E\\) শক্তির একটি ফোটন কণা স্থির অবস্থায় থাকা একটি মুক্ত ইলেকট্রনকে আঘাত করলে এর পরবর্তীতে ইলেকট্রনের সর্বোচ্চ গতিশক্তির মান হবে,",
      "q_en": "When a photon of energy \\(E\\) scatters from a free electron at rest, the maximum kinetic energy of the electron after the collision is given by",
      "verifiedAgainstSolution": true,
      "why": "Compton বিক্ষেপণে ইলেকট্রন ফোটনের হারানো শক্তি পায়, \\(K = E - E'\\), যেখানে $E' = \\frac{E}{1 + \\frac{E}{mc^2}(1 - \\cos \\phi)}$ তাই $K = \\frac{E^2 (1 - \\cos \\phi)}{mc^2 + E(1 - \\cos \\phi)}$ যা \\(\\phi = 180^\\circ\\) (পিছনে বিক্ষেপণ) এ সর্বোচ্চ: $K_{max} = \\frac{E^2}{E + \\frac{1}{2}mc^2}$"
    },
    {
      "answer": 4,
      "n": 13,
      "notes": "",
      "options": [
        "\\(\\frac{\\mu_0 I x}{\\pi D^2}\\)",
        "\\(\\frac{\\mu_0 I}{2\\pi D}\\)",
        "\\(\\frac{\\mu_0 I D}{\\pi(x^2-D^2)}\\)",
        "\\(\\frac{\\mu_0 I}{2\\pi x}\\)",
        "\\(\\frac{\\mu_0 I x}{\\pi(x^2-D^2)}\\)"
      ],
      "q_bn": "অসীম ও সমান্তরাল দু'টি তারে, যাদের মাঝে দূরত্ব \\(2D\\), একই দিকে \\(I\\) পরিমাণ বিদ্যুৎ প্রবাহিত হচ্ছে। তার দু'টি যে তলে অবস্থান করে তাতে অবস্থিত কোনো বিন্দুর দূরত্ব তারগুলির মাঝামাঝি কোনো সমান্তরাল রেখা হতে \\(x\\) হলে, সেই বিন্দুতে চৌম্বক ক্ষেত্রের মান হবে :",
      "q_en": "Two long infinite parallel wires at a distance \\(2D\\) apart carry equal current \\(I\\) in the same direction. If a point lying on the plane containing the two wires is at a distance \\(x\\) from the midline between wires, the magnetic field there is given by",
      "verifiedAgainstSolution": true,
      "why": "তার দুটিকে \\(x = \\pm D\\)-এ ধরি এবং \\(|x| > D\\), অর্থাৎ বাইরের একটি বিন্দু নিই। দুটি ক্ষেত্র একই দিকে, তাই $B = \\frac{\\mu_0 I}{2\\pi}\\left(\\frac{1}{x-D} + \\frac{1}{x+D}\\right) = \\frac{\\mu_0 I x}{\\pi(x^2 - D^2)}$ (তার দুটির মাঝখানে ক্ষেত্র দুটি বিয়োগ হয়, তখন মান \\(\\frac{\\mu_0 I x}{\\pi(D^2 - x^2)}\\)।)"
    },
    {
      "answer": 4,
      "n": 14,
      "notes": "প্রশ্নপত্রে ইংরেজি বাক্যটি একটি খোলা বন্ধনী দিয়ে শুরু হয়েছে ('(The force ...'); যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(\\frac{1}{x^{3/2}}\\)",
        "\\(\\frac{1}{x^{1/2}}\\)",
        "\\(\\frac{1}{x}\\)",
        "\\(\\frac{1}{x^3}\\)",
        "\\(\\frac{1}{x^2}\\)"
      ],
      "q_bn": "\\(x\\)-অক্ষ বরাবর চলমান একটি কণার উপর প্রযুক্ত বলের মান \\(F(x) = \\frac{k}{(x+l)^2} - \\frac{k}{(x-l)^2}\\), কণাটির স্থিতিশক্তি \\(U(x)\\) এবং \\(x >> l\\) হলে, \\(U(x)\\) কার সমানুপাতিক :",
      "q_en": "(The force on a particle moving along the \\(x\\) axis is given by \\(F(x) = \\frac{k}{(x+l)^2} - \\frac{k}{(x-l)^2}\\). If the potential energy of the particle is given by \\(U(x)\\) and \\(x >> l\\), then \\(U(x)\\) is proportional to:)",
      "verifiedAgainstSolution": true,
      "why": "\\(x >> l\\) এর জন্য বিস্তার করি: $\\frac{k}{(x+l)^2} \\approx \\frac{k}{x^2}\\left(1 - \\frac{2l}{x}\\right), \\quad \\frac{k}{(x-l)^2} \\approx \\frac{k}{x^2}\\left(1 + \\frac{2l}{x}\\right)$ তাই \\(F \\approx -\\frac{4kl}{x^3}\\)। তখন $U = -\\int F\\,dx = -\\frac{2kl}{x^2}, \\quad \\text{অর্থাৎ} \\quad U \\propto \\frac{1}{x^2}$"
    },
    {
      "answer": 1,
      "n": 15,
      "notes": "",
      "options": [
        "\\(1/\\sqrt{2}\\)",
        "\\(3/4\\)",
        "\\(1/6\\)",
        "\\(\\sqrt{3}/2\\)",
        "\\(1/2\\)"
      ],
      "q_bn": "ইয়ং-এর দ্বি-চির পরীক্ষায় দুটি চির সমানভাবে আলোকিত। পর্দার একটি বিন্দুতে চির দুইটি থেকে আগত তরঙ্গ দুইটির মধ্যে পথের পার্থক্য হলো \\(\\lambda/6\\) এবং তীব্রতা হলো \\(I\\)। সর্বোচ্চ তীব্রতা \\(I_0\\) হলে, \\(I/I_0\\) এর মান হলো:",
      "q_en": "In Young's double-slit experiment two slits are equally illuminated. The intensity at a point on the screen is given by \\(I\\) where the path difference between the waves coming from the two slits is \\(\\lambda/6\\). If \\(I_0\\) denotes the maximum intensity then \\(I/I_0\\) is equal to:",
      "verifiedAgainstSolution": true,
      "why": "পথ পার্থক্য \\(\\lambda/6\\) হলে দশা পার্থক্য \\(\\delta = \\frac{2\\pi}{\\lambda} \\cdot \\frac{\\lambda}{6} = \\frac{\\pi}{3}\\)। দুটি সমান উৎসের জন্য $I = I_0 \\cos^2\\frac{\\delta}{2} = I_0 \\cos^2\\frac{\\pi}{6} = \\frac{3}{4}I_0$ তাই \\(\\frac{I}{I_0} = \\frac{3}{4}\\)।"
    }
  ],
  "set": "bdpho-15c-regional-set5",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243695_Set-5%20Details%20Solution%202025-Cat-C.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka-South regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 15 answers verified against the solution PDF and independently re-solved. Q4 (center of mass of disk with hole) and Q6 (spinning disk with two masses) have figures cropped from the question PDF at 300 DPI. All questions have 5 options (A–E).",
  "title": "15th BdPhO (2025) — Category C, Regional Round, Question Set 5"
},
  "15|C|regional|5": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149468_Cat-C%20Set-6.pdf",
  "questions": [
    {
      "answer": 1,
      "n": 1,
      "notes": "",
      "options": [
        "\\(kq/r^2\\)",
        "\\(0\\)",
        "\\(5kq/r^2\\)",
        "\\(5kq/r^2 \\cos(2\\pi/5)\\)",
        "\\(kq/r^2 \\cos(2\\pi/5)\\)"
      ],
      "q_bn": "q মানের পাঁচটি ধনাত্মক চার্জ r ব্যাসার্ধের একটি বৃত্তের পরিধির চারপাশে প্রতিসমভাবে সাজানো আছে। বৃত্তের কেন্দ্রে তড়িৎ ক্ষেত্রের মান কত?",
      "q_en": "Five positive charges of magnitude \\(q\\) are arranged symmetrically around the circumference of a circle of radius \\(r\\). What is the magnitude of the electric field at the center of the circle? \\(k = \\frac{1}{4\\pi\\epsilon_0}\\)",
      "verifiedAgainstSolution": true,
      "why": "পাঁচটি সমান চার্জ প্রতিসমভাবে বসানো, তাই কেন্দ্রে পাঁচটি ক্ষেত্র ভেক্টরের মান সমান এবং পরস্পরের মধ্যে কোণ \\(72^\\circ\\)। এরকম ভেক্টরের যোগফল শূন্য হয়, তাই \\(E = 0\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q2-fig.png",
      "n": 2,
      "notes": "",
      "options": [
        "\\(2Q\\)",
        "\\(Q\\)",
        "\\(0\\)",
        "\\(-Q\\)",
        "\\(-2Q\\)"
      ],
      "q_bn": "চিত্রানুযায়ী কোনো একটি ধনাত্মক চার্জ Q কে অসীম গ্রাউন্ডেড পরিবাহী সমতলের উপরে L দূরত্বে অবস্থিত। সমতলে মোট আবিষ্ট চার্জ কত?",
      "q_en": "A positive charge Q is located at a distance L above an infinite grounded conducting plane, as shown in the figure. What is the total charge induced on the plane?",
      "verifiedAgainstSolution": true,
      "why": "প্রতিবিম্ব পদ্ধতিতে গ্রাউন্ডেড তলটি এমনভাবে আচরণ করে যেন তার \\(L\\) নিচে \\(-Q\\) প্রতিবিম্ব চার্জ আছে। \\(Q\\) থেকে আসা সব ক্ষেত্ররেখা তলে শেষ হয় (তলটি অসীম), তাই আবিষ্ট চার্জ পুরো \\(-Q\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q3-fig.png",
      "n": 3,
      "notes": "বিকল্পগুলো A–E পাঁচটি চৌম্বক ক্ষেত্ররেখার চিত্র হিসেবেই ছাপা হয়েছে; চিত্রে মূল চিত্রটিও (দুটি দণ্ডচুম্বক) আছে; চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "options": [
        "A — ক্ষেত্ররেখাগুলো দুই মেরুকে সংযুক্ত করে এবং দুই পাশে ছড়িয়ে যায় (field lines connect the two poles, spreading out on both sides)",
        "B — দুই মেরু থেকে রেখাগুলো বাইরের দিকে বেঁকে ছড়িয়ে যায়, মাঝখানে স্পষ্ট ফাঁক আছে (lines bend outward from both poles, with a clear gap in the middle)",
        "C — দুই মেরু থেকে সরলরেখাগুলো ছেদ করে যায় (straight lines crossing from both poles)",
        "D — উপরে খিলান আকারে রেখাগুলো দুই মেরুকে যুক্ত করে, নিচে ছড়িয়ে যায় (arched lines connect the two poles above, spreading below)",
        "E — প্রতিটি মেরুকে ঘিরে দুটি সমকেন্দ্রিক বৃত্ত (two concentric circles around each pole)"
      ],
      "q_bn": "পাশের চিত্রের মত, লম্বা দুটি অভিন্ন দণ্ডচুম্বক একটি কাগজের টুকরোর নীচে স্থাপিত আছে। কাগজের ওপর লোহার গুঁড়ো ছড়িয়ে রাখা আছে। যখন উত্তরমেরুদ্বয় কাছাকাছি আসে এবং কাগজটিকে স্পর্শ করে, লোহার গুঁড়োগুলো একটি প্যাটার্ন তৈরি করে যা চৌম্বকক্ষেত্রকে দেখায়। নীচের কোনটি এই প্যাটার্নটি সবচেয়ে ভালো ভাবে দেখায়?",
      "q_en": "Two long, identical bar magnets are placed under a horizontal piece of paper, as shown in the adjacent figure. The paper is covered with iron filings. When the two north poles are a small distance apart and touching the paper, the iron filings move into a pattern that shows the magnetic field lines. Which of the following best illustrates the resulting pattern?",
      "verifiedAgainstSolution": true,
      "why": "ক্ষেত্ররেখা প্রতিটি উত্তর মেরু থেকে বের হয়, আর সমমেরু একে অপরকে বিকর্ষণ করে বলে দুই মেরুর রেখাগুলো একে অপরকে ঠেলে সরিয়ে দেয় এবং মাঝখানে যুক্ত হয় না। (B) চিত্রে দুই দিকের রেখা বাইরের দিকে বেঁকে ছড়িয়ে যাচ্ছে এবং মাঝে স্পষ্ট ফাঁক আছে।"
    },
    {
      "answer": 4,
      "n": 4,
      "notes": "",
      "options": [
        "\\(W_i = W_a\\)",
        "\\(0 = W_i < W_a\\)",
        "\\(0 < W_i < W_a\\)",
        "\\(0 = W_a < W_i\\)",
        "\\(0 < W_a < W_i\\)"
      ],
      "q_bn": "আদর্শ একটি একপরমাণুক গ্যাসের আয়তন বৃদ্ধি পেয়ে দ্বিগুণ হয়। প্রক্রিয়াটি সমোষ্ণ হলে গ্যাস দ্বারা কৃত \\(W_i\\) কাজ হয়। প্রক্রিয়াটি রুদ্ধতাপীয় হলে গ্যাস দ্বারা কৃত \\(W_a\\) কাজ হয়। নীচের কোনটি সঠিক?",
      "q_en": "An ideal monatomic gas expands quasi-statically to twice its volume. If the process is isothermal, the work done by the gas is \\(W_i\\). If the process is adiabatic, the work done by the gas is \\(W_a\\). Which of the following is true?",
      "verifiedAgainstSolution": true,
      "why": "সমোষ্ণ প্রক্রিয়ায় \\(W_i = nRT \\ln 2 = 0.693\\ nRT\\)। একপরমাণুক গ্যাসের রুদ্ধতাপীয় প্রক্রিয়ায় (\\(\\gamma = 5/3\\)) \\(T_2 = T \\cdot 2^{-2/3} = 0.63\\ T\\), তাই \\(W_a = \\frac{nR(T - T_2)}{\\gamma - 1} = \\frac{3}{2}nRT(0.37) = 0.55\\ nRT\\)। অতএব \\(0 < W_a < W_i\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q5-fig.png",
      "n": 5,
      "notes": "",
      "options": [
        "\\(\\sqrt{\\frac{1}{3}gL}\\)",
        "\\(\\sqrt{gL}\\)",
        "\\(\\sqrt{3gL}\\)",
        "\\(\\sqrt{12gL}\\)",
        "\\(12\\sqrt{gL}\\)"
      ],
      "q_bn": "চিত্রানুযায়ী M ভর এবং L দৈর্ঘ্যের একটি চিকণ, সুষম দণ্ড উল্লম্বভাবে একটি ঘর্ষণহীন কীলকের সাথে যুক্ত আছে, এবং এটি ভূমিতে পতিত হয়। দণ্ডটি কি গতিতে ভূমিকে আঘাত করে?",
      "q_en": "A thin uniform rod of mass M and length L is positioned vertically above an anchored frictionless pivot point, as shown in the adjacent figure, and then allowed to fall to the ground. With what speed does the free end of the rod strike the ground?",
      "verifiedAgainstSolution": true,
      "why": "শক্তির সংরক্ষণ: ভরকেন্দ্র \\(\\frac{L}{2}\\) নামে, তাই \\(Mg\\frac{L}{2} = \\frac{1}{2}I\\omega^2\\) এবং \\(I = \\frac{1}{3}ML^2\\)। এ থেকে \\(\\omega^2 = \\frac{3g}{L}\\), আর মুক্ত প্রান্ত ভূমিতে আঘাত করে \\(v = \\omega L = \\sqrt{3gL}\\) গতিতে।"
    },
    {
      "answer": 0,
      "n": 6,
      "notes": "",
      "options": [
        "\\(I_0/8\\)",
        "\\(0\\)",
        "\\(I_0/4\\)",
        "\\(I_0/2\\)",
        "\\(I_0/\\sqrt{2}\\)"
      ],
      "q_bn": "\\(I_0\\) তীব্রতার অসমবর্তিত আলো তিনটি সমবর্তনকারী ছাঁকনি (ফিল্টার)-এর মধ্য দিয়ে পার হয়। দ্বিতীয় ফিল্টারটি প্রথম ফিল্টারের সাপেক্ষে \\(45^\\circ\\) কোণে আছে, এবং তৃতীয় ফিল্টারটি প্রথম ফিল্টারের সাপেক্ষে \\(90^\\circ\\) কোণে আছে। তৃতীয় ফিল্টারের মধ্য দিয়ে যে আলো বের হয় তার তীব্রতা কত?",
      "q_en": "Unpolarized light of intensity \\(I_0\\) is incident on a series of three polarizing filters. The axis of the second filter is oriented at \\(45^\\circ\\) to that of the first filter, while the axis of the third filter is oriented at \\(90^\\circ\\) to that of the first filter. What is the intensity of the light transmitted through the third filter?",
      "verifiedAgainstSolution": true,
      "why": "প্রথম ফিল্টার অসমবর্তিত আলোর অর্ধেক পার করে: \\(\\frac{I_0}{2}\\)। দ্বিতীয়টি (\\(45^\\circ\\)) পার করে \\(\\frac{I_0}{2}\\cos^2 45^\\circ = \\frac{I_0}{4}\\)। তৃতীয়টি দ্বিতীয়টির সাথে \\(45^\\circ\\) কোণে, তাই পার করে \\(\\frac{I_0}{4}\\cos^2 45^\\circ = \\frac{I_0}{8}\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q7-fig.png",
      "n": 7,
      "notes": "",
      "options": [
        "\\(0\\)",
        "\\(g/2\\)",
        "\\(g\\)",
        "\\(\\sqrt{2}g\\)",
        "\\(2g\\)"
      ],
      "q_bn": "একটি স্প্রিং দ্বারা দুটি অভিন্ন ব্লক যুক্ত আছে। ছাদের সাথে সংযুক্ত একটি দড়ি দিয়ে এরা স্থিরাবস্থায় ঝুলন্ত আছে। দড়িটি হঠাৎ ছিঁড়ে যায়। দড়িটি ছেঁড়ার পর মুহূর্তে উপরের ব্লকটির নিম্নমুখী ত্বরণ কত হয়?",
      "q_en": "Two identical blocks are connected by a spring. The combination is suspended, at rest, with a string attached to the ceiling, as shown in the figure. The string breaks suddenly. What is the downward acceleration of the upper block immediately after the string breaks?",
      "verifiedAgainstSolution": true,
      "why": "দড়ি ছেঁড়ার আগে স্প্রিং প্রসারিত এবং নিচের ব্লকটিকে ধরে রাখতে উপরের ব্লকের ওপর নিচের দিকে \\(mg\\) বল দেয়। স্প্রিং বল তাৎক্ষণিকভাবে বদলায় না। দড়ি ছেঁড়ার ঠিক পরে উপরের ব্লকের ওপর ওজন \\(mg\\) এবং স্প্রিং টান \\(mg\\), দুটোই নিচের দিকে, তাই \\(a = \\frac{2mg}{m} = 2g\\)।"
    },
    {
      "answer": 3,
      "n": 8,
      "notes": "",
      "options": [
        "\\(\\frac{1}{2}c\\)",
        "\\(\\frac{2}{3}c\\)",
        "\\(\\frac{5}{6}c\\)",
        "\\(\\frac{10}{11}c\\)",
        "\\(c\\)"
      ],
      "q_bn": "পানিভর্তি একটি নল ল্যাব-ফ্রেমের সাপেক্ষে \\(\\frac{1}{2}c\\) বেগে চলমান, এবং একই দিকে অগ্রসরমান আলো এর মধ্যে ঢোকে। ল্যাব-ফ্রেমের সাপেক্ষে আলোর গতি কত পানিতে?",
      "q_en": "A tube of water is traveling at \\(\\frac{1}{2}c\\) relative to the lab frame when a beam of light traveling in the same direction as the tube enters it. What is the speed of light in the water relative to the lab frame? The index of refraction of water is 4/3.",
      "verifiedAgainstSolution": true,
      "why": "পানির নিজস্ব ফ্রেমে আলোর দ্রুতি \\(\\frac{c}{n} = \\frac{3c}{4}\\)। নলের বেগ \\(v = \\frac{c}{2}\\) আপেক্ষিক সূত্রে যোগ করলে \\(u = \\frac{c/n + v}{1 + v/(nc)} = \\frac{\\frac{3c}{4} + \\frac{c}{2}}{1 + \\frac{1}{2} \\cdot \\frac{3}{4}} = \\frac{\\frac{5c}{4}}{\\frac{11}{8}} = \\frac{10}{11}c\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q9-fig.png",
      "n": 9,
      "notes": "",
      "options": [
        "\\(0\\)",
        "\\(\\frac{\\mu_0 I\\theta}{(2\\pi)^2 R}\\)",
        "\\(\\frac{\\mu_0 I\\theta}{4\\pi R}\\)",
        "\\(\\frac{\\mu_0 I\\theta}{4\\pi R^2}\\)",
        "\\(\\frac{\\mu_0 I}{2\\theta R^2}\\)"
      ],
      "q_bn": "একটি তারের একটি অংশকে \\(R\\) ব্যাসার্ধ এবং \\(\\theta\\) কোণবিশিষ্ট বৃত্তচাপের আকৃতিতে বাঁকানো আছে, যেমন চিত্রে দেখানো আছে। এর কেন্দ্রতে রয়েছে \\(P\\) বিন্দু। তারের মধ্য দিয়ে \\(I\\) কারেন্ট প্রবাহিত হয়। \\(P\\) বিন্দুতে চৌম্বক ক্ষেত্রের মান কত?",
      "q_en": "A segment of wire is bent into an arc of radius \\(R\\) and subtended angle \\(\\theta\\), as shown in the figure. Point \\(P\\) is at the center of the circular segment. The wire carries current \\(I\\). What is the magnitude of the magnetic field at \\(P\\)?",
      "verifiedAgainstSolution": true,
      "why": "সোজা অংশ দুটি \\(P\\) বিন্দুগামী রেখা বরাবর, তাই \\(d\\vec{l} \\times \\hat{r} = 0\\) এবং তাদের অবদান শূন্য। শুধু চাপটি অবদান রাখে: \\(B = \\frac{\\mu_0 I \\theta R}{4\\pi R^2} = \\frac{\\mu_0 I\\theta}{4\\pi R}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q10-fig.png",
      "n": 10,
      "notes": "",
      "options": [
        "\\(\\frac{1}{2}\\)",
        "\\(\\frac{1}{\\sqrt{2}}\\)",
        "\\(1\\)",
        "\\(\\sqrt{2}\\)",
        "\\(2\\)"
      ],
      "q_bn": "k স্প্রিং-ধ্রুবকবিশিষ্ট দুটি অভিন্ন তারের সাথে অভিন্ন ভরের দুটি ব্লক যুক্ত আছে, চিত্রানুযায়ী। সমান্তরালে সংযুক্ত স্প্রিং-এর কম্পনের দোলনকাল এবং শ্রেণীতে সংযুক্ত স্প্রিং-এর কম্পনের দোলনকালের অনুপাত হবে -",
      "q_en": "Two identical springs with spring constant k are connected to identical blocks of mass M, as shown in the figures. The ratio of the period for the springs connected in parallel (Figure 1) to the period for the springs connected in series (Figure 2) is",
      "verifiedAgainstSolution": true,
      "why": "সমান্তরালে \\(k_{eff} = 2k\\) এবং শ্রেণীতে \\(k_{eff} = \\frac{k}{2}\\)। \\(T = 2\\pi\\sqrt{\\frac{M}{k_{eff}}}\\) হওয়ায় অনুপাত \\(\\frac{T_{par}}{T_{ser}} = \\sqrt{\\frac{k/2}{2k}} = \\frac{1}{2}\\)।"
    },
    {
      "answer": 0,
      "n": 11,
      "notes": "প্রশ্নপত্রে এই প্রশ্নটি (প্রশ্ন ও বিকল্প) শুধু ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; বাংলা পাঠটি অফিসিয়াল সমাধান পত্রের পুনর্লিখন থেকে নেওয়া হয়েছে।",
      "options": [
        "Mass of the moon",
        "Mass of the planet",
        "Minimum speed of the moon",
        "Period of the orbit",
        "Semimajor axis of the orbit"
      ],
      "q_bn": "একজন জ্যোতির্বিজ্ঞানী একটি গ্রহকে প্রদক্ষিণরত একটি অতি ক্ষুদ্র চাঁদ পর্যবেক্ষণ করেন এবং গ্রহের কেন্দ্র থেকে চাঁদটির সর্বনিম্ন ও সর্বোচ্চ দূরত্ব এবং চাঁদের সর্বোচ্চ কক্ষীয় দ্রুতি পরিমাপ করেন। এই পরিমাপ থেকে নীচের কোনটি নির্ণয় করা সম্ভব নয়?",
      "q_en": "An astronomer observes a very small moon orbiting a planet and measures the moon's minimum and maximum distances from the planet's center and the moon's maximum orbital speed. Which of the following CANNOT be calculated from these measurements?",
      "verifiedAgainstSolution": true,
      "why": "\\(r_{min}\\) ও \\(r_{max}\\) থেকে অর্ধ-মুখ্য অক্ষ \\(a = \\frac{r_{min} + r_{max}}{2}\\) পাওয়া যায়। সর্বোচ্চ দ্রুতি হয় \\(r_{min}\\)-এ, আর vis-viva সমীকরণ \\(v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)\\) থেকে \\(GM\\) এবং তাই গ্রহের ভর বের হয়। কেপলারের তৃতীয় সূত্র থেকে পর্যায়কাল, আর কৌণিক ভরবেগের সংরক্ষণ \\(v_{min} r_{max} = v_{max} r_{min}\\) থেকে সর্বনিম্ন দ্রুতি পাওয়া যায়। কক্ষপথ চাঁদের ভরের ওপর নির্ভর করে না (এটি খুব ছোট), তাই চাঁদের ভর বের করা যাবে না।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q12-fig.png",
      "n": 12,
      "notes": "",
      "options": [
        "\\(\\frac{1}{2}MR^2\\)",
        "\\(\\frac{3}{4}MR^2\\)",
        "\\(\\frac{7}{8}MR^2\\)",
        "\\(MR^2\\)",
        "\\(\\frac{7}{4}MR^2\\)"
      ],
      "q_bn": "চিত্রে দেখানো বেলনটির ভর M এবং ব্যাসার্ধ R, এবং এর ঘনত্ব ব্যাসার্ধের ওপর নির্ভর করে। H উচ্চতার একটি ঢালু তল বরাবর বেলনটি স্থিরাবস্থা থেকে শুরু করে পিছলে না গিয়ে গড়িয়ে পড়তে থাকে। তলের পাদদেশে বেলনটির রৈখিক গতি \\((8gH/7)^{1/2}\\)। নীচের কোনটি বেলনটির জড়তার ভ্রামক?",
      "q_en": "The cylinder shown in the diagram, with mass \\(M\\) and radius \\(R\\), has a radially dependent density. The cylinder starts from rest and rolls without slipping down an inclined plane of height \\(H\\). At the bottom of the plane its translational speed is \\(\\left(\\frac{8gH}{7}\\right)^{1/2}\\). Which of the following is the rotational inertia of the cylinder?",
      "verifiedAgainstSolution": true,
      "why": "শক্তির সংরক্ষণ: \\(MgH = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2\\), যেখানে \\(v^2 = \\frac{8gH}{7}\\) এবং \\(\\omega = \\frac{v}{R}\\)। রৈখিক অংশ \\(\\frac{1}{2}M \\cdot \\frac{8gH}{7} = \\frac{4MgH}{7}\\), বাকি থাকে \\(\\frac{3MgH}{7} = \\frac{1}{2}\\frac{I}{R^2} \\cdot \\frac{8gH}{7}\\)। তাই \\(I = \\frac{3}{4}MR^2\\)।"
    },
    {
      "answer": 3,
      "n": 13,
      "notes": "",
      "options": [
        "\\(\\frac{1}{2}kT\\)",
        "\\(kT\\)",
        "\\(\\frac{3}{2}kT\\)",
        "\\(3kT\\)",
        "\\(6kT\\)"
      ],
      "q_bn": "ত্রিমাত্রিক একটি ছন্দিত গতির দোলক T তাপমাত্রার একটি তাপীয় আধারের সাথে তাপীয় সাম্যাবস্থায় আছে। দোলকটির গড় মোট শক্তি -",
      "q_en": "A three-dimensional harmonic oscillator is in thermal equilibrium with a temperature reservoir at temperature \\(T\\). The average total energy of the oscillator is -",
      "verifiedAgainstSolution": true,
      "why": "সমবিভাজন নীতি অনুযায়ী শক্তিতে প্রতিটি বর্গীয় পদের গড় \\(\\frac{1}{2}kT\\)। ত্রিমাত্রিক দোলকে ৩টি গতিশক্তির আর ৩টি স্থিতিশক্তির বর্গীয় পদ আছে, তাই \\(\\langle E \\rangle = 6 \\times \\frac{1}{2}kT = 3kT\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q14-fig.png",
      "n": 14,
      "notes": "",
      "options": [
        "\\(600\\ \\text{kJ}\\)",
        "\\(300\\ \\text{kJ}\\)",
        "\\(0\\)",
        "\\(-300\\ \\text{kJ}\\)",
        "\\(-600\\ \\text{kJ}\\)"
      ],
      "q_bn": "একটি নির্দিষ্ট পরিমাণ আদর্শ গ্যাস চিত্রে দেখানো P-V diagram-এর ABCA পুনরাবৃত্তিক প্রক্রিয়া সম্পন্ন করে। এরকম একটি সাইকেলের A থেকে শুরু করে A-তে শেষ করতে গ্যাসটি দ্বারা কৃত কাজের কাছাকাছি হবে -",
      "q_en": "A constant amount of an ideal gas undergoes the cyclic process ABCA in the P-V diagram shown. The path BC is isothermal. The work done by the gas during one complete cycle, beginning and ending at A, is most nearly -",
      "verifiedAgainstSolution": true,
      "why": "লেখচিত্র থেকে \\(A = (2\\ \\text{m}^3, 200\\ \\text{kPa})\\) এবং \\(C = (2, 500)\\)। BC সমোষ্ণ, তাই \\(P_B V_B = P_C V_C\\) থেকে \\(V_B = \\frac{500 \\times 2}{200} = 5\\ \\text{m}^3\\)। \\(A \\to B\\) (সমচাপ) এ কাজ \\(200 \\times (5 - 2) = 600\\ \\text{kJ}\\)। \\(B \\to C\\) (সমোষ্ণ সংকোচন) এ \\(W = P_C V_C \\ln\\frac{V_C}{V_B} = 1000 \\ln\\frac{2}{5} = -916\\ \\text{kJ}\\)। \\(C \\to A\\)-তে আয়তন ধ্রুব, তাই \\(W = 0\\)। মোট কাজ \\(600 - 916 \\approx -316\\ \\text{kJ}\\), যা \\(-300\\ \\text{kJ}\\)-এর সবচেয়ে কাছে।"
    },
    {
      "answer": 2,
      "n": 15,
      "notes": "",
      "options": [
        "\\(\\frac{7}{8}\\)",
        "\\(\\sqrt{\\frac{7}{8}}\\)",
        "\\(\\sqrt{\\frac{8}{7}}\\)",
        "\\(\\left(\\frac{8}{7}\\right)^2\\)",
        "\\(\\ln\\left(\\frac{8}{7}\\right)\\)"
      ],
      "q_bn": "\\(O_2\\) (আণবিক ভর 32 u) এবং \\(N_2\\) (আণবিক ভর 28 u) গ্যাসের একটি মিশ্রণ একটি নির্দিষ্ট তাপমাত্রায় আছে। অণুদ্বয়ের মূল-গড়-বর্গবেগের অনুপাত \\(\\frac{v_{rms}(N_2)}{v_{rms}(O_2)}\\) কত?",
      "q_en": "A gaseous mixture of \\(O_2\\) (molecular mass 32 u) and \\(N_2\\) (molecular mass 28 u) is maintained at constant temperature. What is the ratio \\(\\frac{v_{rms}(N_2)}{v_{rms}(O_2)}\\) of the root-mean-square speeds of the molecules?",
      "verifiedAgainstSolution": true,
      "why": "একই তাপমাত্রায় \\(v_{rms} = \\sqrt{\\frac{3kT}{m}} \\propto \\frac{1}{\\sqrt{m}}\\)। তাই \\(\\frac{v_{rms}(N_2)}{v_{rms}(O_2)} = \\sqrt{\\frac{m_{O_2}}{m_{N_2}}} = \\sqrt{\\frac{32}{28}} = \\sqrt{\\frac{8}{7}}\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q16-fig.png",
      "n": 16,
      "notes": "",
      "options": [
        "\\(0.6\\ mg\\)",
        "\\(1.6\\ mg\\)",
        "\\(2.6\\ mg\\)",
        "\\(3.6\\ mg\\)",
        "\\(5.36\\ mg\\)"
      ],
      "q_bn": "ভরহীন ও L দৈর্ঘ্যবিশিষ্ট একটি দণ্ডের এক প্রান্তে m ভরের একটি বস্তু যুক্ত আছে। দণ্ডের অন্য প্রান্ত একটি ঘর্ষণহীন কীলকের সাথে সংযুক্ত। কীলক থেকে 0.8 L উচ্চতায় বস্তুটিকে উঠানো হয়, যেমন চিত্রে দেখানো আছে। বস্তুটিকে স্থিরাবস্থা থেকে ছেড়ে দেয়ার পর এটি যখন আনুভূমিক হয় তখন দণ্ডটিতে টান কত?",
      "q_en": "An object of mass m is attached to the end of a massless rod of length \\(L\\). The other end of the rod is attached to a frictionless pivot. The object is raised so that its height is \\(0.8L\\) above the pivot, as shown in the figure. After the object is released from rest, what is the tension in the rod when it is horizontal?",
      "verifiedAgainstSolution": true,
      "why": "শুরু (কীলকের \\(0.8L\\) উপরে) থেকে আনুভূমিক অবস্থান (উচ্চতা 0) পর্যন্ত বস্তুটি \\(0.8L\\) নামে, তাই \\(\\frac{1}{2}mv^2 = mg(0.8L)\\) এবং \\(v^2 = 1.6\\ gL\\)। আনুভূমিক অবস্থানে ওজন স্পর্শকীয় দিকে, তাই কেন্দ্রমুখী বল একা টানই জোগায়: \\(T = \\frac{mv^2}{L} = 1.6\\ mg\\)।"
    },
    {
      "answer": 4,
      "n": 17,
      "notes": "",
      "options": [
        "\\(P_0\\)",
        "\\(\\frac{P_0}{2}\\)",
        "\\(\\frac{P_0}{4}\\)",
        "\\(\\frac{P_0}{8}\\)",
        "\\(\\frac{P_0}{16}\\)"
      ],
      "q_bn": "প্রতি ঘনমিটারে n ফোঁটা সংখ্যা ঘনত্ব এবং \\(r_0\\) ব্যাসার্ধ বিশিষ্ট বৃষ্টির ফোঁটা \\(v_0\\) গতিতে ভূমিতে আঘাত করে। বৃষ্টির ফলে ভূমিতে চাপ হয় \\(P_0\\)। সংখ্যা ঘনত্ব দ্বিগুণ হলে, ফোঁটার ব্যাসার্ধ অর্ধেক হয়, এবং দ্রুতি অর্ধেক হয়, নতুন চাপ হবে -",
      "q_en": "Raindrops with a number density of n drops per cubic meter and radius \\(r_0\\) hit the ground with a speed \\(v_0\\). The resulting pressure on the ground from the rain is \\(P_0\\). If the number density is doubled, the drop radius is halved, and the speed is halved, the new pressure will be",
      "verifiedAgainstSolution": true,
      "why": "চাপ মানে একক ক্ষেত্রফলে প্রতি সেকেন্ডে প্রদত্ত ভরবেগ। প্রতি সেকেন্ডে একক ক্ষেত্রফলে \\(nv\\) সংখ্যক ফোঁটা আসে, প্রতিটির ভরবেগ \\(mv\\) এবং \\(m \\propto r^3\\), তাই \\(P \\propto nr^3v^2\\)। \\(n \\to 2n\\), \\(r \\to \\frac{r}{2}\\), \\(v \\to \\frac{v}{2}\\) হলে \\(P = P_0 \\times 2 \\times \\frac{1}{8} \\times \\frac{1}{4} = \\frac{P_0}{16}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15c-regional-set6-q18-fig.png",
      "n": 18,
      "notes": "",
      "options": [
        "\\(\\frac{1}{2}\\ln 2\\)",
        "\\(\\ln 2\\)",
        "\\(2\\ln 2\\)",
        "\\(\\frac{2}{\\ln 2}\\)",
        "\\(\\frac{1}{2\\ln 2}\\)"
      ],
      "q_bn": "একটি 20 Henry আবেশক এবং কুণ্ডলী একটি 10 ohm রোধের সাথে চিত্রে দেখানো উপায়ে সংযুক্ত করা হয়েছে। যে সময়ে রোধ জুড়ে শক্তির অপচয়ের হার (জুলের তাপ) আবেশকে চৌম্বক শক্তি সঞ্চিত হওয়ার হারের সমান, তা হল)",
      "q_en": "A 20 Henry inductor and coil is connected to a 10 ohm resistance in series as shown in figure. The time at which rate of dissipation of energy (Joule's heat) across resistance is equal to the rate at which magnetic energy is stored in the inductor, is -",
      "verifiedAgainstSolution": true,
      "why": "বর্তনীতে প্রবাহ \\(i = I_0\\left(1 - e^{-t/\\tau}\\right)\\) নিয়মে বাড়ে, যেখানে \\(\\tau = \\frac{L}{R} = \\frac{20}{10} = 2\\ \\text{s}\\)। জুল তাপের হার \\(i^2R\\) এবং চৌম্বক শক্তি সঞ্চয়ের হার \\(Li\\frac{di}{dt}\\)। এদের সমান ধরলে \\(iR = L\\frac{di}{dt}\\), অর্থাৎ \\(I_0R\\left(1 - e^{-t/\\tau}\\right) = I_0Re^{-t/\\tau}\\)। তাই \\(e^{-t/\\tau} = \\frac{1}{2}\\) এবং \\(t = \\tau \\ln 2 = 2\\ln 2\\)।"
    },
    {
      "answer": 4,
      "n": 19,
      "notes": "",
      "options": [
        "Stays the same (একই থাকে)",
        "Increase by a factor of 2 (2 গুণ বৃদ্ধি পায়)",
        "Decrease by a factor of 2 (2 গুণ হ্রাস পায়)",
        "Decrease by a factor of \\(\\sqrt{2}\\) (\\(\\sqrt{2}\\) গুণ হ্রাস পায়)",
        "Increase by a factor of \\(\\sqrt{2}\\) (\\(\\sqrt{2}\\) গুণ বৃদ্ধি পায়)"
      ],
      "q_bn": "একটি গ্যাসে শব্দের অগ্রসর হওয়ার প্রকৃতিকে রুদ্ধতাপীয় হিসাবে মডেল করা যেতে পারে। তিন স্বাধীনতার মাত্রা বিশিষ্ট একটি আদর্শ গ্যাসের জন্য, ধ্রুবক ঘনত্বে চাপ দ্বিগুণ করা হলে শব্দের দ্রুতির কীরূপ পরিবর্তন হয়?",
      "q_en": "The propagation of sound in a gas may be modeled as adiabatic in nature. For a three degree of freedom ideal gas, by what factor does the sound speed change when the pressure is doubled at constant density?",
      "verifiedAgainstSolution": true,
      "why": "শব্দের দ্রুতি \\(v = \\sqrt{\\frac{\\gamma P}{\\rho}}\\)। ঘনত্ব ধ্রুব রেখে চাপ দ্বিগুণ করলে \\(v\\) হয় \\(\\sqrt{2}\\) গুণ (\\(\\gamma = \\frac{5}{3}\\) বদলায় না)। অর্থাৎ দ্রুতি \\(\\sqrt{2}\\) গুণ বৃদ্ধি পায়।"
    },
    {
      "answer": 0,
      "n": 20,
      "notes": "",
      "options": [
        "\\((c/n + v)/(1 + v/cn)\\)",
        "\\(c/n + v\\)",
        "\\(c/n\\)",
        "\\((c/n - v)/(1 - v/cn)\\)",
        "\\(c\\)"
      ],
      "q_bn": "ফিজুর সনাতনীয় পরীক্ষণে, বিশেষ আপেক্ষিকতার তত্ত্ব যাচাই করার জন্য কোনো একটি গতিশীল \\(n\\) প্রতিসরণাঙ্ক বিশিষ্ট তরলের মধ্যে আলোর দ্রুতি পরিমাপ করা হলো। যদি তরলের দ্রুতি \\(v\\) হয় তবে পরীক্ষাগার কাঠামোতে আলোর দ্রুতি কত?",
      "q_en": "In the classic Fizeau experiment to verify the special theory of relativity the speed of light in a moving liquid of refractive index \\(n\\) is measured. If the speed of the liquid is \\(v\\), then what is the measured speed of light in the laboratory frame?",
      "verifiedAgainstSolution": true,
      "why": "তরলের নিজস্ব ফ্রেমে আলোর দ্রুতি \\(\\frac{c}{n}\\)। ল্যাবরেটরি থেকে তরলকে \\(v\\) বেগে চলতে দেখা যায়, তাই আপেক্ষিক বেগ যোগ করে \\(u = \\frac{c/n + v}{1 + \\frac{(c/n)v}{c^2}} = \\frac{c/n + v}{1 + v/(cn)}\\)।"
    }
  ],
  "set": "bdpho-15c-regional-set6",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243723_Set-6%20Details%20Solution%202025-Cat-C.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka-North regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q2 (charge above grounded plane), Q3 (two bar magnets — stem figure + all five field-line option diagrams), Q5 (falling rod), Q7 (blocks and spring), Q9 (current arc), Q10 (parallel vs series springs — Figure 1 and Figure 2), Q12 (rolling cylinder), Q14 (P-V cycle), Q16 (pendulum) and Q18 (RL circuit) have figures cropped from the question PDF at 300 DPI. Q11 is printed in English only (question and options); its Bengali text is taken from the official solution PDF's restatement. All questions have 5 options (A–E).",
  "title": "15th BdPhO (2025) — Category C, Regional Round, Question Set 6"
},
  "15|D|regional|0": {
  "set": "bdpho-15d-regional-set1",
  "title": "15th BdPhO (2025) — Category D, Regional Round, Question Set 1",
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149518_Category_D_Set-1.pdf",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244217_Set-1%20Details%20Solution%202025-Cat-D.pdf",
  "questionCount": 20,
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Bogra regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q3 (conical pendulum), Q5 (fish / Snell's window), Q9 (four I-V graphs as options), Q10 (charge triangle), Q11 (capacitor circuit) and Q12 (floating cylinder) have figures cropped from the question PDF at 300 DPI. Q9 has only 4 options (A-D); all other questions have 5 options (A-E). The question-PDF URL with an underscore (Category_D_Set-1.pdf) returned a real PDF, so no URL correction was needed.",
  "questions": [
    {
      "n": 1,
      "q_en": "Three vectors are given by \\(\\vec{A} = 6\\hat{\\imath} - 8\\hat{\\jmath}\\), \\(\\vec{B} = -8\\hat{\\imath} + 3\\hat{\\jmath}\\) and \\(\\vec{C} = 26\\hat{\\imath} + 19\\hat{\\jmath}\\). The possible values of \\(a\\) and \\(b\\) such that \\(a\\vec{A} + b\\vec{B} + \\vec{C} = 0\\) are given by:",
      "q_bn": "তিনটি ভেক্টর \\(\\vec{A} = 6\\hat{\\imath} - 8\\hat{\\jmath}\\), \\(\\vec{B} = -8\\hat{\\imath} + 3\\hat{\\jmath}\\) এবং \\(\\vec{C} = 26\\hat{\\imath} + 19\\hat{\\jmath}\\) দেওয়া আছে। \\(a\\) এবং \\(b\\) এর কোন মানের জন্য \\(a\\vec{A} + b\\vec{B} + \\vec{C} = 0\\) সত্য?",
      "options": [
        "\\(a = 7, b = 5\\)",
        "\\(a = 5, b = 7\\)",
        "\\(a = 5, b = 8\\)",
        "\\(a = 3, b = 7\\)",
        "\\(a = 6, b = -8\\)"
      ],
      "answer": 1,
      "why": "ভেক্টর যোগফল শূন্য হতে হলে \\(x\\) ও \\(y\\)—দুই উপাংশই শূন্য হতে হবে। \\(x\\)-উপাংশ: \\(6a - 8b + 26 = 0\\), অর্থাৎ \\(3a - 4b = -13\\)। \\(y\\)-উপাংশ: \\(-8a + 3b + 19 = 0\\), অর্থাৎ \\(8a - 3b = 19\\)। সমাধানে \\(a = 5\\), \\(b = 7\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 2,
      "q_en": "A machine gun fires bullets of mass 40 g each with a velocity of 1200 m/s on the average. The man holding the gun can exert a maximum force of 144 N on the gun. How many bullets can he fire per second at most with the gun held firmly in his hands?",
      "q_bn": "একটি মেশিনগান গড়ে ১২০০ মি/সেকেন্ড বেগে প্রতিটি ৪০ গ্রাম ভরের বুলেট নিক্ষেপ করে। বন্দুকটি ধরে থাকা লোকটি বন্দুকটিতে সর্বাধিক ১৪৪ N শক্তি প্রয়োগ করতে পারে। বন্দুকটি শক্তভাবে ধরে রেখে সে প্রতি সেকেন্ডে সর্বোচ্চ কতটি গুলি চালাতে পারে?",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 2,
      "why": "প্রতিটি বুলেটের ভরবেগ \\(p = mv = 0.040 \\times 1200 = 48\\ \\text{kg m/s}\\)। প্রতি সেকেন্ডে \\(n\\)টি গুলি ছুড়লে পশ্চাৎ বল \\(F = 48n\\ \\text{N}\\)। সর্বোচ্চ ১৪৪ N হলে \\(n = \\frac{144}{48} = 3\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 3,
      "q_en": "A ball of mass \\(m = 0.5\\ \\text{kg}\\) is attached to the end of a string of length \\(L = 0.5\\ \\text{m}\\). The ball is rotated in a horizontal circular path about the vertical axis. The maximum tension that the string can bear is 324 N. The maximum possible value of the angular velocity of the ball in radians/s is:",
      "q_bn": "\\(m = 0.5\\ \\text{kg}\\) ভরবিশিষ্ট একটি বল \\(L = 0.5\\ \\text{m}\\) দৈর্ঘ্যের একটি দড়ির শেষ প্রান্তের সাথে সংযুক্ত। বলটি উল্লম্ব অক্ষের সাপেক্ষে একটি অনুভূমিক বৃত্তাকার পথে ঘোরানো হয়। দড়িটি যে সর্বোচ্চ টান সহ্য করতে পারে তা হল ৩২৪ N। রেডিয়ানে বলের কৌণিক বেগের সর্বাধিক সম্ভাব্য মান হল:",
      "options": [
        "6",
        "9",
        "18",
        "27",
        "36"
      ],
      "answer": 4,
      "why": "দড়ি উল্লম্বের সঙ্গে \\(\\theta\\) কোণ করলে বৃত্তের ব্যাসার্ধ \\(r = L\\sin\\theta\\)। টানের অনুভূমিক উপাংশ কেন্দ্রমুখী বল দেয়: \\(T\\sin\\theta = m\\omega^2 r = m\\omega^2 L\\sin\\theta\\), অর্থাৎ \\(T = m\\omega^2 L\\)। সর্বোচ্চ টানে \\(\\omega = \\sqrt{\\frac{T_{\\text{max}}}{mL}} = \\sqrt{\\frac{324}{0.5 \\times 0.5}} = 36\\ \\text{rad/s}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set1-q3-fig.png"
    },
    {
      "n": 4,
      "q_en": "A body is moved along a straight line by a machine delivering a constant power. To which of the following the distance moved by the body in time \\(t\\) is proportional to?",
      "q_bn": "একটি বস্তু সরল রেখায় একটি যন্ত্র দ্বারা গতিশীল করা হল যা স্থির ক্ষমতা প্রদান করে। \\(t\\) সময়ে বস্তুটির অতিক্রান্ত দূরত্ব নিম্নের কোনটির সমানুপাতিক?",
      "options": [
        "\\(t^{3/4}\\)",
        "\\(t^{3/2}\\)",
        "\\(t^{1/4}\\)",
        "\\(t^{1/2}\\)",
        "\\(t\\)"
      ],
      "answer": 1,
      "why": "স্থির ক্ষমতা \\(P\\) হলে \\(t\\) সময়ে যন্ত্রের কাজ \\(Pt\\)। কার্য-শক্তি উপপাদ্য থেকে \\(Pt = \\frac{1}{2}mv^2\\), তাই \\(v \\propto t^{1/2}\\)। দূরত্ব \\(x = \\int_0^t v\\,dt \\propto t^{3/2}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 5,
      "q_en": "A fish looking up through the water sees the outside world contained in a circular horizon. If the refractive index of water is 4/3, and the fish is 12 cm below the surface, the radius of the circle in cm is:",
      "q_bn": "একটি মাছ পানির মধ্যে দিয়ে উপরের দিকে তাকিয়ে একটি বৃত্তাকার দিগন্তে থাকা বাইরের জগতকে দেখতে পায়। যদি জলের প্রতিসরাংক ৪/৩ হয় এবং মাছটি পানির পৃষ্ঠের ১২ সেমি নীচে থাকে, সেন্টিমিটারে বৃত্তটির ব্যাসার্ধ হল",
      "options": [
        "\\(36/\\sqrt{7}\\)",
        "\\(4\\sqrt{5}\\)",
        "\\(36/\\sqrt{5}\\)",
        "\\(36\\sqrt{5}\\)",
        "\\(36\\sqrt{7}\\)"
      ],
      "answer": 0,
      "why": "দৃশ্যমান বৃত্তের কিনারায় পানির ভেতরের রশ্মি পৃষ্ঠে সংকট কোণে আপতিত হয়। স্নেলের সূত্র থেকে \\(\\sin\\theta_c = \\frac{1}{4/3} = \\frac{3}{4}\\), তাই \\(\\tan\\theta_c = \\frac{3}{\\sqrt{7}}\\)। মাছটি \\(h = 12\\ \\text{cm}\\) গভীরে, তাই \\(R = h\\tan\\theta_c = 12 \\times \\frac{3}{\\sqrt{7}} = \\frac{36}{\\sqrt{7}}\\) cm।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set1-q5-fig.png"
    },
    {
      "n": 6,
      "q_en": "A radioactive nucleus (initial mass number \\(A\\) and atomic number \\(Z\\)) emits 3 \\(\\alpha\\) particle and 2 positrons. The ratio of the number of neutrons to the number of protons in the final nucleus will be:",
      "q_bn": "একটি তেজস্ক্রিয় নিউক্লিয়াস (প্রাথমিক ভরসংখ্যা \\(A\\) এবং পারমাণবিক সংখ্যা \\(Z\\)) ৩টি \\(\\alpha\\) কণা এবং ২টি পজিট্রন নির্গত করে। চূড়ান্ত নিউক্লিয়াসে প্রোটনের সংখ্যার সাথে নিউট্রনের সংখ্যার অনুপাত হবে:",
      "options": [
        "\\(\\frac{A-Z-8}{Z-4}\\)",
        "\\(\\frac{A-Z-4}{Z-8}\\)",
        "\\(\\frac{A-Z-12}{Z-4}\\)",
        "\\(\\frac{A-Z-4}{Z-2}\\)",
        "\\(\\frac{A-Z-12}{Z-8}\\)"
      ],
      "answer": 1,
      "why": "একটি \\(\\alpha\\) কণায় দুটি প্রোটন ও দুটি নিউট্রন থাকে, ফলে প্রতিবার \\(A\\) চার এবং \\(Z\\) দুই কমে। পজিট্রন নির্গমনে \\(A\\) অপরিবর্তিত থাকে, কিন্তু \\(Z\\) এক কমে। অতএব \\(A' = A - 12\\), \\(Z' = Z - 6 - 2 = Z - 8\\)। চূড়ান্ত নিউট্রন সংখ্যা \\(N' = A' - Z' = A - Z - 4\\)। অনুপাত \\(\\frac{A-Z-4}{Z-8}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 7,
      "q_en": "If elements with principal quantum number \\(n > 4\\) were not allowed in nature, the number of possible elements would be:",
      "q_bn": "যদি প্রধান কোয়ান্টাম সংখ্যা \\(n > 4\\) সহ উপাদানগুলি প্রকৃতিতে অনুমোদিত না হয় তবে সম্ভাব্য উপাদানগুলির সংখ্যা হবে:",
      "options": [
        "4",
        "16",
        "32",
        "56",
        "60"
      ],
      "answer": 4,
      "why": "প্রধান কোয়ান্টাম সংখ্যা \\(n\\)-এর একটি কক্ষে \\(n^2\\)টি অরবিটাল থাকে এবং প্রতিটি অরবিটালে বিপরীত স্পিনের দুটি ইলেকট্রন থাকতে পারে। তাই কক্ষটির ধারণক্ষমতা \\(2n^2\\)। \\(n > 4\\) না থাকলে সর্বোচ্চ ইলেকট্রন সংখ্যা \\(\\sum_{n=1}^{4} 2n^2 = 2(1 + 4 + 9 + 16) = 60\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 8,
      "q_en": "If the temperature of the Sun were to increase from \\(T\\) to \\(2T\\) and its radius from \\(R\\) to \\(2R\\), then the ratio of the radiant energy received on the Earth after the change to the radiant energy received before the change is:",
      "q_bn": "যদি সূর্যের তাপমাত্রা \\(T\\) থেকে \\(2T\\) এবং এর ব্যাসার্ধ \\(R\\) থেকে \\(2R\\) পর্যন্ত বৃদ্ধি পায়, তবে পরিবর্তনের আগে প্রাপ্ত নির্গত শক্তির সাথে পরিবর্তনের পরে পৃথিবীতে প্রাপ্ত নির্গত শক্তির অনুপাত হল:",
      "options": [
        "4",
        "16",
        "32",
        "64",
        "128"
      ],
      "answer": 3,
      "why": "স্টেফান–বোল্টজমান সূত্র অনুযায়ী সূর্যের বিকিরিত মোট ক্ষমতা \\(P = 4\\pi R^2\\sigma T^4 \\propto R^2 T^4\\)। পৃথিবীর দূরত্ব ও সূর্যালোক আটকানোর ক্ষেত্রফল অপরিবর্তিত, তাই পৃথিবীতে প্রাপ্ত শক্তির হারও একই অনুপাতে বদলাবে। ব্যাসার্ধ ও তাপমাত্রা উভয়ই দ্বিগুণ হলে অনুপাত \\(2^2 \\times 2^4 = 64\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 9,
      "q_en": "Photoelectric effect experiments are performed using three different metal plates \\(p\\), \\(q\\) and \\(r\\) having work functions \\(\\phi_p = 2.0\\ \\text{eV}\\), \\(\\phi_q = 2.5\\ \\text{eV}\\) and \\(\\phi_r = 3.0\\ \\text{eV}\\), respectively. A light beam having a mixture of three different wavelengths 550 nm, 450 nm and 350 nm with equal intensities illuminates each of the plates. The correct \\(I-V\\) graph for the experiment is [Take \\(hc = 1240\\ \\text{eV.nm}\\)]:",
      "q_bn": "আলোক-তড়িৎ ক্রিয়ার পরীক্ষণে যথাক্রমে \\(\\phi_p = 2.0\\ \\text{eV}\\), \\(\\phi_q = 2.5\\ \\text{eV}\\) এবং \\(\\phi_r = 3.0\\ \\text{eV}\\) কার্য-অপেক্ষক বিশিষ্ট তিনটি ভিন্ন ধাতব প্লেট \\(p\\), \\(q\\) এবং \\(r\\) ব্যবহার করা হয়। আপতিত আলো তিনটি ভিন্ন তরঙ্গদৈর্ঘ্য 550 nm, 450 nm এবং 350 nm এর সমান তীব্রতার মিশ্রণ। এই আলোক রশ্মি দ্বারা প্রতিটি প্লেটকে আলোকিত করে। পরীক্ষার জন্য সঠিক \\(I-V\\) লেখচিত্রটি হলো [\\(hc = 1240\\ \\text{eV.nm}\\) নাও]:",
      "options": [
        "A — সম্পৃক্ত প্রবাহ \\(p > q > r\\); নিবৃত্ত বিভবের মান \\(p\\)-এর সবচেয়ে বেশি, \\(r\\)-এর সবচেয়ে কম (saturation \\(p > q > r\\), stopping potential largest for \\(p\\))",
        "B — তিনটির সম্পৃক্ত প্রবাহ সমান; নিবৃত্ত বিভবের মান \\(p\\)-এর সবচেয়ে বেশি, \\(r\\)-এর সবচেয়ে কম (same saturation current; stopping potential largest for \\(p\\))",
        "C — সম্পৃক্ত প্রবাহ \\(r > q > p\\); নিবৃত্ত বিভবের মান \\(p\\)-এর সবচেয়ে বেশি, \\(r\\)-এর সবচেয়ে কম (saturation \\(r > q > p\\), stopping potential largest for \\(p\\))",
        "D — তিনটির সম্পৃক্ত প্রবাহ সমান; নিবৃত্ত বিভবের মান \\(r\\)-এর সবচেয়ে বেশি, \\(p\\)-এর সবচেয়ে কম (same saturation current; stopping potential largest for \\(r\\))"
      ],
      "answer": 0,
      "why": "ফোটনের শক্তি \\(E_\\gamma = hc/\\lambda\\)। \\(E_{550} = \\frac{1240}{550} = 2.25\\ \\text{eV}\\), \\(E_{450} = 2.76\\ \\text{eV}\\), \\(E_{350} = 3.54\\ \\text{eV}\\)। \\(E_\\gamma \\geq \\phi\\) হলেই ফটোইলেকট্রন নির্গত হয়। তাই \\(p\\) তিনটি উপাদানেই, \\(q\\) শুধু 450 ও 350 nm-এ এবং \\(r\\) শুধু 350 nm-এ নির্গত করে। ফলে সম্পৃক্ত প্রবাহের ক্রম \\(I_{s,p} > I_{s,q} > I_{s,r}\\)। সর্বোচ্চ গতিশক্তি নির্ধারণ করে 350 nm ফোটন; তাই \\(eV_s = E_{350} - \\phi\\) থেকে নিবৃত্ত বিভবের মান যথাক্রমে 1.54, 1.04, 0.54 V। অতএব \\(p\\)-এর সম্পৃক্ত প্রবাহ সর্বাধিক ও কাট-অফ সবচেয়ে ঋণাত্মক, এরপর \\(q\\), তারপর \\(r\\) — এটি লেখচিত্র (A)।",
      "verifiedAgainstSolution": true,
      "notes": "বিকল্পগুলো A–D চারটি I–V লেখচিত্র হিসেবেই ছাপা হয়েছে — কোনো (E) বিকল্প নেই; চিত্রটি প্রশ্নপত্র থেকে নেওয়া হয়েছে।",
      "fig": "olympiads-figs/bdpho-15d-regional-set1-q9-fig.png"
    },
    {
      "n": 10,
      "q_en": "Three charges \\(Q\\), \\(+q\\) and \\(+q\\) are placed at the three vertices of a right-angled isosceles triangle as shown. The net electrostatic potential energy of the charge configuration is zero. The value of \\(Q\\) in terms of \\(q\\) is given by:",
      "q_bn": "তিনটি চার্জ \\(Q\\), \\(+q\\) এবং \\(+q\\) একটি সমকোণী সমদ্বিবাহু ত্রিভুজের তিনটি শীর্ষবিন্দুতে দেখানো হয়েছে। চার্জ কনফিগারেশনের মোট স্থির তড়িৎ বিভব শক্তি শূন্য। \\(q\\) এর পরিপ্রেক্ষিতে \\(Q\\) এর মান হলো",
      "options": [
        "\\(-q/(1 + \\sqrt{2})\\)",
        "\\(-2q/(2 + \\sqrt{2})\\)",
        "\\(-2q\\)",
        "\\(-q/\\sqrt{2}\\)",
        "\\(-\\sqrt{2}\\,q\\)"
      ],
      "answer": 1,
      "why": "সমকোণটি একটি \\(+q\\) চার্জের এবং দুইটি লম্ব বাহুর দৈর্ঘ্য \\(a\\)। ফলে ঐ \\(+q\\) থেকে \\(Q\\) ও অন্য \\(+q\\)-এর দূরত্ব \\(a\\), আর \\(Q\\) ও অন্য \\(+q\\)-এর দূরত্ব \\(\\sqrt{2}a\\)। তিন জোড়া চার্জের বিভব শক্তি যোগ করলে \\(U = \\frac{kq^2}{a} + \\frac{kQq}{a} + \\frac{kQq}{\\sqrt{2}a} = 0\\)। \\(kq/a\\) দিয়ে ভাগ করে পাই \\(q + Q(1 + 1/\\sqrt{2}) = 0\\), তাই \\(Q = -\\frac{2q}{2 + \\sqrt{2}}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set1-q10-fig.png"
    },
    {
      "n": 11,
      "q_en": "The figure shows two identical parallel-plate capacitors \\(A\\) and \\(B\\) each of capacitance \\(C\\) connected to a battery with the switch \\(S\\) closed. The switch is now opened and the free space between the plates of the capacitors is filled with a dielectric constant 3. The ratio of the total electrostatic potential energy stored in the two capacitors before and after the introduction of the dielectric is:",
      "q_bn": "চিত্রে প্রদর্শিত দুটি অভিন্ন সমান্তরাল-পাত ধারক \\(A\\) এবং \\(B\\) প্রতিটির ধারকত্ব \\(C\\)। এর সাথে একটি ব্যাটারির এবং একটি বন্ধ সুইচ \\(S\\) সংযুক্ত আছে। সুইচটি খোলা হলো এবং ধারকদ্বয়ের পাতের মধ্যের ফাঁকা স্থান একটি পদার্থ যার পরাবৈদ্যুতিক ধ্রুবক ৩ দ্বারা পূর্ণ করা হয়েছে। পরাবৈদ্যুতিক পদার্থ প্রবর্তনের আগে এবং পরে দুটি ধারকের সঞ্চিত মোট স্থির তড়িৎ বিভব শক্তির অনুপাত হল:",
      "options": [
        "\\(3/5\\)",
        "\\(1/4\\)",
        "\\(1/\\sqrt{2}\\)",
        "\\(2/3\\)",
        "\\(1/\\sqrt{3}\\)"
      ],
      "answer": 0,
      "why": "সুইচ খোলার পর \\(A\\) ব্যাটারির সঙ্গে যুক্ত থাকে, তাই এর বিভব \\(V\\) স্থির থাকে। \\(B\\) বিচ্ছিন্ন হয়ে যায় বলে এর চার্জ প্রাথমিক মান \\(CV\\)-তেই স্থির থাকে। পরাবৈদ্যুতিক পদার্থ ঢোকানোর আগে দুই ধারকের শক্তি \\(U = \\frac{1}{2}CV^2 + \\frac{1}{2}CV^2 = CV^2\\)। \\(K = 3\\) পদার্থ ঢোকালে উভয় ধারকের ধারকত্ব \\(3C\\) হয়। \\(A\\)-এর জন্য বিভব স্থির: \\(U_A' = \\frac{1}{2}(3C)V^2 = \\frac{3}{2}CV^2\\)। \\(B\\)-এর জন্য চার্জ স্থির: \\(U_B' = \\frac{(CV)^2}{2(3C)} = \\frac{1}{6}CV^2\\)। অতএব \\(U' = \\frac{5}{3}CV^2\\) এবং চাওয়া আগে:পরে অনুপাত \\(U/U' = \\frac{3}{5}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set1-q11-fig.png"
    },
    {
      "n": 12,
      "q_en": "A homogeneous solid cylinder of length \\(L\\) with \\((L < H/2)\\) and cross-sectional area \\(A/5\\) is immersed such that it floats with its axis vertical at the liquid-liquid interface with a length \\(L/4\\) in the denser liquid (of density \\(2d\\)) as shown in the figure. The lower-density liquid (density \\(d\\)) is open to the atmosphere having a pressure \\(P_0\\). Then the density \\(D\\) of the solid is given by:",
      "q_bn": "\\((L < H/2)\\) দৈর্ঘ্যের এবং \\(A/5\\) প্রস্থচ্ছেদের ক্ষেত্রফলবিশিষ্ট একটি সমসত্ত্ব কঠিন সিলিন্ডারকে এমনভাবে নিমজ্জিত করা হয় যে এটি ঘনতর তরলে (ঘনত্ব \\(2d\\)) \\(L/4\\) দৈর্ঘ্য নিমজ্জিত থেকে তরল-তরল পৃষ্ঠতলের উপর উল্লম্ব অক্ষ বরাবর সাথে ভাসতে থাকে যা চিত্রে দেখানো হয়েছে। নিম্ন-ঘনত্বের তরল (ঘনত্ব \\(d\\)) এর উপর বায়ুমণ্ডলে \\(P_0\\) চাপ প্রযুক্ত। কঠিনের ঘনত্ব \\(D\\) হলো:",
      "options": [
        "\\(\\frac{5}{4}d\\)",
        "\\(\\frac{4}{5}d\\)",
        "\\(4d\\)",
        "\\(3d\\)",
        "\\(\\frac{5}{2}d\\)"
      ],
      "answer": 0,
      "why": "ভাসমান সাম্যাবস্থায় সিলিন্ডারের ওজন দুই তরলে নিমজ্জিত অংশের মোট প্লবতা বলের সমান। প্রস্থচ্ছেদ \\(A/5\\); ঘনত্ব \\(2d\\) তরলে নিমজ্জিত দৈর্ঘ্য \\(L/4\\), আর ঘনত্ব \\(d\\) তরলে নিমজ্জিত দৈর্ঘ্য \\(3L/4\\)। বায়ুমণ্ডলীয় চাপের অবদান দুই পাশে সমান হওয়ায় বাদ যায়। তাই \\(D\\frac{A}{5}Lg = (2d)\\frac{A}{5}\\frac{L}{4}g + d\\frac{A}{5}\\frac{3L}{4}g\\), অর্থাৎ \\(D = 2d\\cdot\\frac{1}{4} + d\\cdot\\frac{3}{4} = \\frac{5d}{4}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set1-q12-fig.png"
    },
    {
      "n": 13,
      "q_en": "Suppose that in a hypothetical atom having one electron, the electron is attracted to the nucleus by a hypothetical force that varies as \\(F \\sim k/r\\) instead of the usual Coulomb force \\(F_c \\sim k_e/r^2\\). Then solving this atom following the Bohr model, we get the radius of the \\(n\\)-th orbit is \\(r_n\\) and the kinetic energy of the electron is \\(K_n\\) varies with the principal quantum number as:",
      "q_bn": "ধর যে একটি কাল্পনিক পরমাণুতে একটি ইলেকট্রন আছে, এবং ইলেকট্রনটি একটি কাল্পনিক বলের দ্বারা নিউক্লিয়াসের দিকে আকৃষ্ট হয় যা স্বাভাবিক কুলম্ব বল \\(F_c \\sim k_e/r^2\\) এর পরিবর্তে \\(F \\sim k/r\\) হিসাবে পরিবর্তিত হয়। বোর মডেল অনুসরণ করে এই পরমাণুর সমাধান করে, আমরা পাই \\(n\\)-তম কক্ষপথের ব্যাসার্ধ \\(r_n\\) এবং ইলেকট্রনের গতিশক্তি \\(K_n\\) প্রধান কোয়ান্টাম সংখ্যার সাথে যেভাবে পরিবর্তিত হয় তা হলো",
      "options": [
        "\\(r_n \\propto n^2, K_n \\propto \\frac{1}{n^2}\\)",
        "\\(r_n \\propto n, K_n \\propto \\frac{1}{n}\\)",
        "\\(r_n \\propto n^2, K_n \\propto \\frac{1}{n}\\)",
        "\\(r_n \\propto n, K_n\\) independent of \\(n\\) (\\(K_n\\) \\(n\\)-এর উপর নির্ভরশীল না)",
        "\\(r_n \\propto n, K_n \\propto \\frac{1}{n^2}\\)"
      ],
      "answer": 3,
      "why": "বৃত্তাকার কক্ষপথে আকর্ষণ বল কেন্দ্রমুখী বল জোগায়। \\(F = k/r\\) হলে \\(\\frac{mv^2}{r} = \\frac{k}{r}\\), অর্থাৎ \\(v^2 = \\frac{k}{m}\\), যা কক্ষপথের ওপর নির্ভর করে না। তাই \\(K_n = \\frac{1}{2}mv^2 = k/2\\)-ও \\(n\\)-এর ওপর নির্ভরশীল নয়। বোরের কৌণিক ভরবেগের শর্ত \\(mvr_n = n\\hbar\\) থেকে \\(r_n = \\frac{n\\hbar}{mv} \\propto n\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 14,
      "q_en": "A spear of rest mass \\(m\\) is thrown by your friend at a very high speed. As it passes, you measure its length at one-half its normal length. From this measurement, you conclude that the moving spear's total energy must be:",
      "q_bn": "\\(m\\) স্থির ভরের একটি বর্শা তোমার বন্ধু খুব উচ্চ গতিতে নিক্ষেপ করলো। এটি অতিক্রম করার সময়ে তুমি এর দৈর্ঘ্য তার স্বাভাবিক দৈর্ঘ্যের অর্ধেকে পরিমাপ করলে। এই পরিমাপ থেকে বলা যায় যে চলমান বর্শাটির মোট শক্তি হবে:",
      "options": [
        "\\(mc^2\\)",
        "\\(mc^2/2\\)",
        "\\(\\sqrt{2}mc^2\\)",
        "\\(2mc^2\\)",
        "\\(2mc^2/3\\)"
      ],
      "answer": 3,
      "why": "দৈর্ঘ্য সংকোচনের সূত্রে পর্যবেক্ষিত দৈর্ঘ্য \\(L\\) এবং প্রকৃত (স্থির) দৈর্ঘ্য \\(L_0\\)-এর সম্পর্ক \\(L = \\frac{L_0}{\\gamma}\\), যেখানে \\(\\gamma\\) লরেঞ্জ গুণক। \\(L = L_0/2\\) হওয়ায় \\(\\gamma = 2\\)। স্থির ভর \\(m\\)-এর বর্শাটির মোট আপেক্ষিক শক্তি \\(E = \\gamma mc^2\\), তাই \\(E = 2mc^2\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 15,
      "q_en": "Two coherent monochromatic light beams of intensities \\(I\\) and \\(4I\\) are superposed. Due to interference, the maximum and the minimum possible intensities of the resulting fringe pattern are:",
      "q_bn": "\\(I\\) এবং \\(4I\\) তীব্রতার দুটি সুসংগত একবর্ণী আলোক উপরিপাতন করা হয়েছে। ব্যতিচারের ফলে ফ্রিঞ্জ প্যাটার্নের সর্বাধিক এবং সর্বনিম্ন সম্ভাব্য তীব্রতা হল:",
      "options": [
        "\\(5I, I\\)",
        "\\(5I, 3I\\)",
        "\\(9I, I\\)",
        "\\(9I, 3I\\)",
        "\\(9I, 5I\\)"
      ],
      "answer": 2,
      "why": "তীব্রতা বিস্তারের বর্গের সমানুপাতিক, তাই দুটি আলোর বিস্তার \\(\\sqrt{I}\\) ও \\(\\sqrt{4I} = 2\\sqrt{I}\\)-এর সমানুপাতিক। গঠনমূলক ব্যতিচারে বিস্তার যোগ হয়, আর ধ্বংসাত্মক ব্যতিচারে বিয়োগ হয়: \\(I_{\\text{max}} = (\\sqrt{I} + 2\\sqrt{I})^2 = 9I\\), \\(I_{\\text{min}} = (2\\sqrt{I} - \\sqrt{I})^2 = I\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 16,
      "q_en": "When a rubber band is stretched a distance \\(x\\), it exerts a restoring force \\(F = ax + bx^2\\), where \\(a\\) and \\(b\\) are constants. The work done in stretching this rubber band from \\(x = 0\\) to \\(x = L\\) is:",
      "q_bn": "যখন একটি রাবার ব্যান্ড \\(x\\) দূরত্ব পর্যন্ত টানা হয় তখন এটি একটি পুণঃস্থাপক বল প্রয়োগ করে যার মান \\(F = ax + bx^2\\) দ্বারা প্রদত্ত যেখানে \\(a\\) এবং \\(b\\) ধ্রুবক। রাবার ব্যান্ডটি \\(x = 0\\) থেকে \\(x = L\\) পর্যন্ত টানা হলে কৃত কাজের পরিমান হল:",
      "options": [
        "\\(aL^2 + bL^3\\)",
        "\\(aL + bL^2\\)",
        "\\(aL^2/2 + bL^3/3\\)",
        "\\(a + 2bL\\)",
        "\\(aL^2/2 + 2bL^3/3\\)"
      ],
      "answer": 2,
      "why": "বল-প্রসারণ লেখচিত্রের নিচের ক্ষেত্রফলই প্রসারণ ঘটাতে কৃত কাজ। তাই \\(W = \\int_0^L F(x)\\,dx = \\int_0^L (ax + bx^2)\\,dx = \\left[\\frac{ax^2}{2} + \\frac{bx^3}{3}\\right]_0^L = \\frac{aL^2}{2} + \\frac{bL^3}{3}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 17,
      "q_en": "Charge \\(Q\\) is on the y-axis a distance \\(a\\) from the origin and charge \\(q\\) is on the x-axis a distance \\(l\\) from the origin. The value of \\(l\\) for which the x-component of the Coulomb force on \\(q\\) is the greatest is:",
      "q_bn": "একটি \\(Q\\) চার্জ \\(y\\)-অক্ষের উপর মূলবিন্দু থেকে \\(a\\) দূরত্বে অবস্থিত এবং \\(q\\) চার্জ \\(x\\)-অক্ষের উপর মূলবিন্দু থেকে \\(l\\) দূরত্বে অবস্থিত। \\(l\\) এর যে মানের জন্য \\(q\\) চার্জের উপর প্রযুক্ত কুলম্ব বলের \\(x\\)-উপাংশ সর্বোচ্চ হবে:",
      "options": [
        "\\(a/2\\)",
        "\\(a\\)",
        "\\(\\sqrt{2}a\\)",
        "\\(a/3\\)",
        "\\(a/\\sqrt{2}\\)"
      ],
      "answer": 4,
      "why": "চার্জ দুটির দূরত্ব \\(r = \\sqrt{a^2 + l^2}\\)। কুলম্ব বলের \\(x\\)-উপাংশের মান \\(|F_x| = k|Qq|\\frac{l}{(a^2 + l^2)^{3/2}}\\)। ধ্রুবক গুণক বাদ দিয়ে \\(l\\)-এর সাপেক্ষে অন্তরক নিলে \\(\\frac{d}{dl}\\left[\\frac{l}{(a^2+l^2)^{3/2}}\\right] = \\frac{a^2 - 2l^2}{(a^2+l^2)^{5/2}}\\)। শূন্যের সমাধান \\(l = a/\\sqrt{2}\\)। \\(l = 0\\) এবং \\(l \\to \\infty\\)-এ উপাংশের মান শূন্যের দিকে যায়, তাই এই স্থির বিন্দুতেই মান সর্বোচ্চ।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 18,
      "q_en": "A 0.50-kg mass is attached to a spring negligible mass and of spring constant 20 N/m along a horizontal, frictionless surface. The object oscillates in simple harmonic motion and has a speed of 1.5 m/s at the equilibrium position. What is the total energy of the system?",
      "q_bn": "একটি ০.৫০-kg ভরের একটি অনুভূমিক ঘর্ষণবিহীন তলের উপর একটি ২০ N/m স্প্রিং ধ্রুবক বিশিষ্ট নগণ্য ভরের একটি স্প্রিং এর মাধ্যমে আন্দোলিত করা হলো। সাম্যাবস্থানে এর গতিবেগ ১.৫ m/s। সিস্টেমের মোট শক্তি কত?",
      "options": [
        "0.27 J",
        "0.56 J",
        "0.65 J",
        "1.1 J",
        "0.76 J"
      ],
      "answer": 1,
      "why": "সাম্যাবস্থানে স্প্রিংয়ের প্রসারণ বা সংকোচন শূন্য, তাই স্প্রিংয়ের স্থিতিশক্তি শূন্য। ঐ মুহূর্তের মোট যান্ত্রিক শক্তি পুরোপুরি ভরের গতিশক্তি: \\(E = \\frac{1}{2}mv^2 = \\frac{1}{2}(0.50)(1.5)^2 = 0.5625\\ \\text{J} \\approx 0.56\\ \\text{J}\\)। বেগ দেওয়া থাকায় স্প্রিং ধ্রুবকের মান গণনায় প্রয়োজন হয় না।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 19,
      "q_en": "The fundamental frequency of the cylindrical wire of a sonometer is \\(f\\). If the tension is made 3 times and length and diameter are also increased 3 times, what is the new frequency?",
      "q_bn": "একটি সনোমিটারের নলাকার তারের মৌলিক কম্পাঙ্ক \\(f\\)। যদি টান ৩ গুণ বৃদ্ধি করা হয় এবং দৈর্ঘ্য এবং ব্যাসও ৩ গুণ বৃদ্ধি করা হয়, তবে নতুন কম্পাঙ্ক কত?",
      "options": [
        "\\(f/(3\\sqrt{3})\\)",
        "\\(3f\\)",
        "\\(f\\sqrt{3}\\)",
        "\\(f/\\sqrt{3}\\)",
        "\\(f/3\\)"
      ],
      "answer": 0,
      "why": "টানযুক্ত তারের মৌলিক কম্পাঙ্ক \\(f = \\frac{1}{2L}\\sqrt{T/\\mu}\\), যেখানে \\(\\mu\\) একক দৈর্ঘ্যের ভর। একই উপাদানের জন্য \\(\\mu = \\rho\\pi d^2/4 \\propto d^2\\); তাই ব্যাস তিন গুণ হলে \\(\\mu' = 9\\mu\\)। তিনটি পরিবর্তন একসঙ্গে বসালে \\(\\frac{f'}{f} = \\frac{1}{3}\\sqrt{\\frac{3}{9}} = \\frac{1}{3\\sqrt{3}}\\)। অতএব নতুন কম্পাঙ্ক \\(f' = f/(3\\sqrt{3})\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 20,
      "q_en": "A 1.0-mol of an ideal gas is kept at 0.0°C during an expansion from 3.0 L to 10.0 L. How much energy transfer by heat occurs between the gas and its surroundings in this process?",
      "q_bn": "১ মোল আদর্শ গ্যাস 0.0°C তাপমাত্রায় ৩.০ লিটার থেকে ১০.০ লিটার পর্যন্ত আয়তন বৃদ্ধিপ্রাপ্ত হল। এই প্রক্রিয়ায় গ্যাস ও পারিপার্শ্বিকের মধ্যে কত তাপের আদান-প্রদান ঘটলো?",
      "options": [
        "2.0 kJ",
        "0",
        "1 kJ",
        "2.7 kJ",
        "25 J"
      ],
      "answer": 3,
      "why": "আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি শুধু তাপমাত্রার ওপর নির্ভর করে। প্রক্রিয়াটি সমোষ্ণ, তাই \\(\\Delta U = 0\\) এবং প্রথম সূত্র থেকে শোষিত তাপ \\(Q\\) গ্যাসের করা কাজ \\(W\\)-এর সমান। সমোষ্ণ প্রত্যাবর্তী প্রসারণে \\(P = nRT/V\\), সুতরাং \\(Q = W = \\int_{V_1}^{V_2} P\\,dV = nRT\\ln\\frac{V_2}{V_1}\\)। \\(n = 1.0\\ \\text{mol}\\), \\(T = 273\\ \\text{K}\\), \\(V_2/V_1 = 10/3\\) এবং \\(R = 8.314\\ \\text{J/(mol K)}\\) বসালে \\(Q = (1)(8.314)(273)\\ln(10/3) \\approx 2.73 \\times 10^3\\ \\text{J} = 2.7\\ \\text{kJ}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    }
  ]
},
  "15|D|regional|1": {
  "set": "bdpho-15d-regional-set2",
  "title": "15th BdPhO (2025) — Category D, Regional Round, Question Set 2",
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149537_Cat-D%20Set-2.pdf",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244250_Set-2%20Details%20Solution%202025-Cat-D.pdf",
  "questionCount": 20,
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Rajshahi regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q9 (resistor ladder), Q10 (four springs), Q12 (ball in shell), Q14 (magnetic-field region), Q15 (rotating U-tube), Q16 (rotating rod), Q17 (three inductors) and Q20 (hanging string) have figures cropped from the question PDF at 300 DPI. All questions have 5 options (A-E). Q11: options (B) and (D) are printed identically in both the question paper and the solution PDF; the correct answer (C) is unique. Q14: the question paper's stem says 'minimum value of B required' but all options are velocities; the solution PDF restates the question as 'minimum speed required' and its marked answer (B) matches that reading.",
  "questions": [
    {
      "n": 1,
      "q_en": "The \\(x\\)-component of a vector \\(\\vec{A}\\) in the \\(xy\\)-plane is half as large as the magnitude of the vector i.e. \\(A_x = |\\vec{A}|/2\\). What is the value of its \\(y\\)-component?",
      "q_bn": "\\(xy\\) তলে অবস্থিত একটি ভেক্টর \\(\\vec{A}\\) এর \\(x\\)-উপাংশের মান, এর মানের অর্ধেক অর্থাৎ \\(A_x = A/2 = |\\vec{A}|/2\\)। ভেক্টর \\(\\vec{A}\\) এর \\(y\\)-উপাংশের মান কত?",
      "options": [
        "\\(A/2\\)",
        "\\(2A\\)",
        "\\(\\sqrt{3}A/2\\)",
        "\\(3A/4\\)",
        "\\(\\sqrt{3}A/\\sqrt{2}\\)"
      ],
      "answer": 2,
      "why": "ভেক্টরের মান ও উপাংশের সম্পর্ক \\(A^2 = A_x^2 + A_y^2\\)। এখানে \\(A_x = A/2\\), তাই \\(A_y^2 = A^2 - \\frac{A^2}{4} = \\frac{3A^2}{4}\\), অর্থাৎ \\(|A_y| = \\frac{\\sqrt{3}A}{2}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 2,
      "q_en": "When an ideal diatomic gas is heated at constant pressure, the fraction of the heat energy supplied which increases the internal energy of the gas is:",
      "q_bn": "একটি আদর্শ দ্বি-পরমাণুক গ্যাস ধ্রুবক চাপে উত্তপ্ত করা হয়। সরবরাহ করা তাপ শক্তির ভগ্নাংশ যা গ্যাসের অভ্যন্তরীণ শক্তি বৃদ্ধি করে:",
      "options": [
        "\\(\\frac{2}{5}\\)",
        "\\(\\frac{3}{5}\\)",
        "\\(\\frac{3}{7}\\)",
        "\\(\\frac{5}{7}\\)",
        "\\(\\frac{7}{15}\\)"
      ],
      "answer": 3,
      "why": "ধ্রুব চাপে গ্যাসকে \\(\\Delta T\\) উত্তপ্ত করতে সরবরাহ করা তাপ \\(Q = nC_p\\Delta T\\) এবং অভ্যন্তরীণ শক্তির বৃদ্ধি \\(\\Delta U = nC_V\\Delta T\\)। তাই \\(\\frac{\\Delta U}{Q} = \\frac{C_V}{C_p} = \\frac{1}{\\gamma}\\)। আদর্শ দ্বি-পরমাণুক গ্যাসের জন্য \\(\\gamma = 7/5\\) (কম্পন উপেক্ষা করলে), তাই ভগ্নাংশটি \\(\\frac{5}{7}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 3,
      "q_en": "A cable that can support a load \\(W\\) is cut into two equal parts. The maximum load that either part can support is:",
      "q_bn": "একটি তার যা \\(W\\) লোড বহন করতে পারে তা দুটি সমান অংশে কাটা হলো। উভয়ের যে কোনো অংশ বহন করতে পারে এমন সর্বাধিক লোড হলো:",
      "options": [
        "\\(W/4\\)",
        "\\(W/2\\)",
        "\\(W\\)",
        "\\(2W\\)",
        "\\(W/3\\)"
      ],
      "answer": 2,
      "why": "তার ছিঁড়বে যখন এর প্রস্থচ্ছেদের ওপর টান বল উপাদানটির সর্বোচ্চ সহনীয় বল অতিক্রম করবে। এই সর্বোচ্চ বল নির্ভর করে উপাদানের ভাঙন পীড়ন এবং তারের প্রস্থচ্ছেদের ক্ষেত্রফলের ওপর; দৈর্ঘ্যের ওপর নয়। তারটিকে অর্ধেক করলে দৈর্ঘ্য কমে, কিন্তু উপাদান ও প্রস্থচ্ছেদ অপরিবর্তিত থাকে। তাই প্রতিটি অর্ধেক অংশের সর্বোচ্চ বহনক্ষমতাও আগের মতোই \\(W\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 4,
      "q_en": "An ideal gas sample of mass \\(m\\), molecular mass \\(M\\) and the ratio of specific heats \\(C_P/C_V = \\gamma\\) is moving in a thermally insulated container. The gas molecules, along with the container, are moving with a net average velocity \\(v\\). The container is suddenly brought to rest. Assuming no heat is lost to the surroundings and no work is done on the environment, find the increase in temperature of the gas:",
      "q_bn": "একটি আদর্শ গ্যাসের নমুনার ভর \\(m\\), আণবিক ভর \\(M\\) এবং আপেক্ষিক তাপের অনুপাত \\(C_P/C_V = \\gamma\\)। এটি একটি তাপ নিরোধক পাত্রে আছে। গ্যাসের অণুগুলো পাত্রটির সাথে একই মোট গড় বেগ \\(v\\) তে চলছে। পাত্রটি হঠাৎ থামানো হলো। ধর যে পারিপার্শ্বিকের সাথে কোনো তাপশক্তি নষ্ট হয় না এবং পারিপার্শ্বিকের উপর কোনো কাজ করা হয় না। গ্যাসের তাপমাত্রা বৃদ্ধি হলো:",
      "options": [
        "\\(\\frac{(\\gamma-1)Mv^2}{2\\gamma R}\\)",
        "\\(\\frac{\\gamma Mv^2}{2R}\\)",
        "\\(\\frac{(\\gamma-1)Mv^2}{2R}\\)",
        "\\(\\frac{(\\gamma-1)Mv^2}{2(\\gamma+1)}\\)",
        "\\((\\gamma-1)Mv^2\\frac{R}{2}\\)"
      ],
      "answer": 2,
      "why": "পাত্রসহ গ্যাসের প্রাথমিক সমবেগজনিত গতিশক্তি \\(\\frac{1}{2}mv^2\\)। পাত্রটি তাপ-নিরোধক হওয়ায় পরিবেশের সঙ্গে তাপ বিনিময় হয় না, আর দেওয়া শর্তে পরিবেশের ওপর কাজও হয় না। ফলে এই গতিশক্তি গ্যাসের অভ্যন্তরীণ শক্তি বৃদ্ধিতে রূপান্তরিত হয়: \\(\\frac{1}{2}mv^2 = nC_V\\Delta T\\)। এখানে মোল সংখ্যা \\(n = m/M\\) এবং আদর্শ গ্যাসের জন্য \\(C_V = R/(\\gamma-1)\\)। তাই \\(\\Delta T = \\frac{(\\gamma-1)Mv^2}{2R}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 5,
      "q_en": "A rod of length \\(l\\) lies in the \\(xz\\)-plane of a coordinate system. If the angle between the rod and the \\(x\\)-axis is \\(\\theta\\), the length of the rod \\(l'\\) as seen by an observer moving with velocity \\(v\\) along the \\(x\\)-axis is:",
      "q_bn": "\\(l\\) দৈর্ঘ্যের একটি দণ্ড একটি স্থানাঙ্ক ব্যবস্থায় \\(xz\\)-তলে অবস্থিত। যদি দণ্ড এবং \\(x\\)-অক্ষের মধ্যবর্তী কোণ \\(\\theta\\) হয়, তাহলে \\(x\\)-অক্ষ বরাবর \\(v\\) বেগের সাথে চলমান একজন পর্যবেক্ষকের দ্বারা পরিমাপকৃত দণ্ড এর দৈর্ঘ্য \\(l'\\) হলো:",
      "options": [
        "\\(l\\sqrt{1-\\frac{v^2}{c^2}}\\)",
        "\\(\\frac{l}{\\sqrt{1-\\frac{v^2}{c^2}}}\\)",
        "\\(l\\cos\\theta\\sqrt{1-\\frac{v^2}{c^2}}\\)",
        "\\(l\\sqrt{1-\\cos^2\\theta\\frac{v^2}{c^2}}\\)",
        "\\(l\\cos\\theta\\left(1-\\frac{v^2}{c^2}\\right)\\)"
      ],
      "answer": 3,
      "why": "বিশেষ আপেক্ষিকতায় গতির দিক বরাবর দৈর্ঘ্য লরেঞ্জ সংকোচনের শিকার হয়, কিন্তু গতির লম্ব উপাংশ অপরিবর্তিত থাকে। দণ্ডের নিজস্ব স্থির কাঠামোতে \\(x\\)-দিকের দৈর্ঘ্য-উপাংশ \\(l\\cos\\theta\\) চলমান পর্যবেক্ষকের কাছে হয় \\(l\\cos\\theta\\sqrt{1-v^2/c^2}\\); লম্ব উপাংশ \\(l\\sin\\theta\\) একই থাকে। পিথাগোরাসের উপপাদ্য থেকে \\(l' = \\sqrt{l^2\\cos^2\\theta\\left(1-\\frac{v^2}{c^2}\\right) + l^2\\sin^2\\theta} = l\\sqrt{1-\\cos^2\\theta\\frac{v^2}{c^2}}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 6,
      "q_en": "In Young's double-slit experiment, the slit separation is doubled. To keep the number of bright fringes per unit width on the screen constant, the slit-to-screen distance \\(D\\) must be changed to:",
      "q_bn": "ইয়ং এর দ্বি-চির পরীক্ষায় চির-দ্বয়ের মধ্যবর্তী দূরত্ব দ্বিগুণ করা হল। পর্দার প্রতি একক দৈর্ঘ্যে উজ্জ্বল ডোরার সংখ্যা স্থির রাখতে চির থেকে পর্দার দূরত্ব \\(D\\) কে পরিবর্তন করতে হবে:",
      "options": [
        "\\(D/2\\)",
        "\\(\\sqrt{2}D\\)",
        "\\(2D\\)",
        "\\(D/\\sqrt{2}\\)",
        "\\(D/\\sqrt{3}\\)"
      ],
      "answer": 2,
      "why": "ইয়ং-এর দ্বি-চির পরীক্ষায় উজ্জ্বল ডোরার প্রস্থ \\(\\beta = \\frac{\\lambda D}{d}\\), যেখানে \\(\\lambda\\) তরঙ্গদৈর্ঘ্য, \\(D\\) পর্দার দূরত্ব এবং \\(d\\) চিরদ্বয়ের ব্যবধান। একক প্রস্থে ডোরার সংখ্যা \\(1/\\beta\\); সুতরাং সেটি স্থির রাখতে \\(d/D\\)-এর অনুপাত স্থির রাখতে হবে। \\(d\\) দ্বিগুণ করা হলে \\(D\\)-কেও দ্বিগুণ করতে হবে, অর্থাৎ নতুন দূরত্ব \\(2D\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 7,
      "q_en": "Suppose the solar system has been scaled down such that the average distance between the Earth and the Sun is half of its current value, and their radii are also halved. What will be the period of the Earth around the Sun? Assume that the density of the object does not change.",
      "q_bn": "ধর সৌরজগতকে এমনভাবে ছোট করা হয়েছে যে পৃথিবী এবং সূর্যের মধ্যে গড় দূরত্ব তার বর্তমান মানের অর্ধেক এবং তাদের ব্যাসার্ধও অর্ধেক হয়ে গেছে। সূর্যকে ঘিরে পৃথিবীর সময়কাল কত হবে? ধর যে বস্তুর ঘনত্ব পরিবর্তন হয় না।",
      "options": [
        "\\((1/4)\\) year",
        "\\((1/16)\\) year",
        "1 year",
        "2 years",
        "\\((1/64)\\) year"
      ],
      "answer": 2,
      "why": "ঘনত্ব অপরিবর্তিত থাকলে সূর্যের ভর তার আয়তনের সমানুপাতিক, অর্থাৎ \\(M \\propto R^3\\)। সূর্যের ব্যাসার্ধ অর্ধেক হওয়ায় নতুন ভর \\(M' = M/8\\)। একই সঙ্গে পৃথিবী-সূর্যের দূরত্ব \\(r' = r/2\\)। কেপলারের তৃতীয় সূত্রে \\(T^2 \\propto r^3/M\\)। তাই \\(\\frac{T'^2}{T^2} = \\frac{(1/2)^3}{1/8} = 1\\), অর্থাৎ পর্যায়কাল ১ বছরই থাকে।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 8,
      "q_en": "A particle has a total relativistic energy of 10 Joule and a relativistic momentum of 8 Joule/\\(c\\), where \\(c\\) = speed of light in free space. What is the rest mass of this particle in units of Joule/\\(c^2\\)?",
      "q_bn": "একটি কণার মোট আপেক্ষিক শক্তি হল 10 Joule এবং এর আপেক্ষিক ভরবেগ হল 8 Joule/\\(c\\), যেখানে \\(c\\) = শূন্য মাধ্যমে আলোর বেগ। Joule/\\(c^2\\) এর এককে কণাটির স্থির/নিশ্চল ভরের মান কত?",
      "options": [
        "10",
        "6",
        "8",
        "4/3",
        "3"
      ],
      "answer": 1,
      "why": "আপেক্ষিক শক্তি ও ভরবেগের মধ্যে সম্পর্ক \\(E^2 = (pc)^2 + (m_0c^2)^2\\)। এখানে \\(E = 10\\) J এবং \\(p = 8\\) J/\\(c\\), তাই \\(pc = 8\\) J। \\((m_0c^2)^2 = 10^2 - 8^2 = 36\\), অর্থাৎ \\(m_0c^2 = 6\\) J, তাই \\(m_0 = 6\\) J/\\(c^2\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 9,
      "q_en": "As shown in the figure, an infinite number of resistors all equal and having a value of 1 \\(\\Omega\\) are connected as a ladder. The equivalent resistance between the endpoints \\(a\\) and point \\(b\\) is:",
      "q_bn": "চিত্রে প্রদর্শিত অসীম সংখ্যক সমান এবং ১ \\(\\Omega\\) মান বিশিষ্ট রোধ একটি মই হিসাবে সংযুক্ত। শেষবিন্দু \\(a\\) এবং \\(b\\) এর মধ্যে সমতুল্য রোধ হলো:",
      "options": [
        "\\(1.0\\ \\Omega\\)",
        "\\(\\frac{1+\\sqrt{3}}{2}\\ \\Omega\\)",
        "\\(\\frac{1+\\sqrt{2}}{2}\\ \\Omega\\)",
        "\\(\\sqrt{3}\\ \\Omega\\)",
        "\\(\\frac{1+\\sqrt{5}}{2}\\ \\Omega\\)"
      ],
      "answer": 4,
      "why": "অসীম মইটির সমতুল্য রোধ ধরি \\(R\\)। প্রথম ধাপের পর বাকি মইটি আবার আগের মতোই অসীম মই; তাই পুনরাবৃত্ত গঠন ব্যবহার করা যায়। চিত্রের প্রথম ধাপে একটি \\(1\\ \\Omega\\) রোধ পরের মই-অংশের সমতুল্য রোধের সঙ্গে শ্রেণিতে, আর সেই শাখাটি আরেকটি \\(1\\ \\Omega\\) রোধের সঙ্গে সমান্তরালে আছে। তাই \\(R = 1 + \\frac{1\\cdot R}{1+R}\\)। উভয় পাশে \\(1+R\\) দিয়ে গুণ করলে \\(R^2 - R - 1 = 0\\)। রোধ ধনাত্মক হওয়ায় ধনাত্মক মূল নিতে হবে: \\(R = \\frac{1+\\sqrt{5}}{2}\\ \\Omega\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q9-fig.png"
    },
    {
      "n": 10,
      "q_en": "Four identical springs, with a spring constant \\(k\\), are mounted on three rigid vertical thin plates, as shown in the figure. At the equilibrium position, the separation between the plates is \\(d\\). The external plates are pushed horizontally to compress the whole assembly. Assume that the masses of the springs and the plates can be ignored and that the displacement of the external plates is small. The effective spring constant of the assembly is:",
      "q_bn": "চিত্রে দেখানো স্প্রিং ধ্রুবক \\(k\\) বিশিষ্ট চারটি অভিন্ন স্প্রিং তিনটি অনমনীয় উল্লম্ব পাতলা পাতের উপর আটকানো আছে। সাম্যাবস্থায় পাতগুলির মধ্যে দূরত্ব \\(d\\)। বাইরের পাত দুইটি দ্বারা পুরো ব্যবস্থাকে সংকুচিত করার জন্য অনুভূমিকভাবে ধাক্কা দেওয়া হলো। স্প্রিং এবং পাতগুলির ভর উপেক্ষা করা যেতে পারে এবং বাইরের পাতদ্বয়ের সরণ ছোট। সমাবেশের কার্যকরী স্প্রিং ধ্রুবক হলো:",
      "options": [
        "\\(k/2\\)",
        "\\(k/\\sqrt{2}\\)",
        "\\(k\\)",
        "\\(\\sqrt{2}k\\)",
        "\\(2k\\)"
      ],
      "answer": 0,
      "why": "প্রতিটি তির্যক স্প্রিং অনুভূমিকের সঙ্গে \\(45^\\circ\\) কোণে আছে। বাইরের পাতদ্বয়কে মোট \\(\\delta\\) পরিমাণ কাছে আনলে, প্রতিসাম্যের কারণে মাঝের পাতটি \\(\\delta/2\\) সরবে; ফলে প্রতিটি ফাঁকের প্রস্থ কমবে \\(\\delta/2\\)। ঐ ফাঁকের প্রতিটি স্প্রিংয়ের দৈর্ঘ্য পরিবর্তন \\(x = \\frac{\\delta}{2}\\cos 45^\\circ\\)। একটি স্প্রিংয়ের স্থিতিস্থাপক বল \\(kx\\); এর অনুভূমিক উপাংশ \\(kx\\cos 45^\\circ = k\\frac{\\delta}{2}\\cos^2 45^\\circ = \\frac{k\\delta}{4}\\)। একই ফাঁকের দুটি স্প্রিং সমান্তরালে থাকায় তাদের মোট বল \\(\\frac{k\\delta}{2}\\), অর্থাৎ ঐ ফাঁকের অনুভূমিক কার্যকর ধ্রুবক \\(k\\)। উভয় ফাঁক শ্রেণিতে যুক্ত হওয়ায় \\(\\frac{1}{k_{\\text{eff}}} = \\frac{1}{k} + \\frac{1}{k}\\), তাই \\(k_{\\text{eff}} = \\frac{k}{2}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q10-fig.png"
    },
    {
      "n": 11,
      "q_en": "Two tennis balls \\(A\\) and \\(B\\) with the same mass, move with respective velocities \\(u_A\\) and \\(u_B\\) along the \\(+x\\)-axis. \\(B\\) is located to the right of \\(A\\) in the \\(+x\\) direction and \\(u_A > u_B\\), so that \\(A\\) will hit \\(B\\), but \\(A\\) will not cross \\(B\\). After the collision, the final velocities of \\(A\\) and \\(B\\) are \\(v_A\\) and \\(v_B\\), respectively. Some energy may be converted to thermal energy or sound during the process. What is the possible range of values of \\(v_A\\)? Ignore all external forces acting on \\(A\\) and \\(B\\).",
      "q_bn": "দুটি একই ভরের টেনিস বল \\(A\\) এবং \\(B\\), \\(+x\\)-অক্ষ বরাবর \\(u_A\\) এবং \\(u_B\\) বেগে চলমান। \\(B\\), \\(+x\\) অক্ষের উপর \\(A\\) এর ডানদিকে অবস্থিত এবং \\(u_A > u_B\\), যাতে \\(A\\), \\(B\\) কে আঘাত করবে, কিন্তু \\(A\\), \\(B\\) কে অতিক্রম করবে না। সংঘর্ষের পরে, \\(A\\) এবং \\(B\\) এর চূড়ান্ত বেগ যথাক্রমে \\(v_A\\) এবং \\(v_B\\) হলো। প্রক্রিয়া চলাকালীন কিছু শক্তি তাপ শক্তি বা শব্দে রূপান্তরিত হতে পারে। \\(v_A\\) এর মানের সম্ভাব্য পরিসর কত? \\(A\\) এবং \\(B\\) এর উপর সমস্ত বাহ্যিক বল উপেক্ষা কর।",
      "options": [
        "\\(0 < v_A < u_B\\)",
        "\\(u_A \\le v_A \\le \\frac{u_A+u_B}{2}\\)",
        "\\(u_B \\le v_A \\le \\frac{u_A+u_B}{2}\\)",
        "\\(u_A \\le v_A \\le \\frac{u_A+u_B}{2}\\)",
        "\\(\\frac{u_A-u_B}{2} \\le v_A \\le \\frac{u_A+u_B}{2}\\)"
      ],
      "answer": 2,
      "why": "বাহ্যিক বল নেই বলে সংঘর্ষে ভরবেগ সংরক্ষিত। সমান ভরের জন্য \\(v_A + v_B = u_A + u_B\\)। সংঘর্ষের স্থিতিস্থাপকতার সহগ \\(e\\) হলে একমাত্রিক সংঘর্ষে আপেক্ষিক বেগের সম্পর্ক থেকে \\(v_A = \\frac{(1-e)u_A + (1+e)u_B}{2}\\), যেখানে \\(0 \\le e \\le 1\\)। সম্পূর্ণ স্থিতিস্থাপক সীমায় \\(e = 1\\), ফলে \\(v_A = u_B\\); সম্পূর্ণ অস্থিতিস্থাপক সীমায় \\(e = 0\\), ফলে \\(v_A = \\frac{u_A+u_B}{2}\\)। মাঝামাঝি স্থিতিস্থাপকতার জন্য \\(v_A\\) এই দুই সীমার মধ্যে থাকে।",
      "verifiedAgainstSolution": true,
      "notes": "প্রশ্নপত্রে (B) ও (D) বিকল্প দুটি অভিন্নভাবে ছাপা হয়েছে — উভয়েই \\(u_A \\le v_A \\le (u_A+u_B)/2\\); অফিসিয়াল সমাধানপত্রেও একইভাবে ছাপা আছে। সঠিক উত্তর (C) অনন্য, তাই উত্তর নির্ণয়ে কোনো অস্পষ্টতা নেই।"
    },
    {
      "n": 12,
      "q_en": "A ball of radius \\(R\\) and mass \\(m\\) is put inside a cylindrical shell of the same mass and radius \\(2R\\). The system was initially at rest on a horizontal frictionless surface. When the ball is released inside the shell, it moves along the shell and eventually stops at the bottom of the shell. What is the horizontal displacement \\(a\\), does the shell move from its initial contact point with the surface?",
      "q_bn": "ব্যাসার্ধ \\(R\\) এবং ভর \\(m\\) এর একটি বল একই ভর এবং ব্যাসার্ধ \\(2R\\) এর একটি নলাকার শেলের ভিতরে রাখা হয়। সিস্টেমটি প্রাথমিকভাবে একটি অনুভূমিক ঘর্ষণহীন পৃষ্ঠে স্থির ছিল। বলটি যখন শেলের ভিতরে ছেড়ে দেওয়া হয়, তখন এটি শেল বরাবর চলে যায় এবং শেষ পর্যন্ত শেলের নীচে থেমে যায়। শেলটি পৃষ্ঠের সাথে তার প্রাথমিক স্পর্শবিন্দু থেকে শেলটির অনুভূমিক স্থানচ্যুতি \\(a\\) কত?",
      "options": [
        "\\(R\\)",
        "\\(R/2\\)",
        "\\(R/4\\)",
        "\\(3R/8\\)",
        "\\(R/8\\)"
      ],
      "answer": 1,
      "why": "পৃষ্ঠটি ঘর্ষণহীন বলে সিস্টেমের ওপর কোনো বাহ্যিক অনুভূমিক বল নেই; তাই অনুভূমিক দিকে ভরকেন্দ্রের অবস্থান অপরিবর্তিত থাকে। শেলের কেন্দ্রের তুলনায় বলের কেন্দ্র শুরুতে বামদিকে \\(R\\) দূরে: শেলের ব্যাসার্ধ \\(2R\\), আর বলের ব্যাসার্ধ \\(R\\)। বলটি শেষে শেলের একেবারে নিচে এলে তার কেন্দ্র শেলের কেন্দ্রের ঠিক নিচে, অর্থাৎ অনুভূমিক আপেক্ষিক সরণ \\(R\\)। শেলটি বিপরীত দিকে \\(a\\) সরলে বলের ভূমির তুলনায় সরণ হবে \\(R - a\\)। দুইটির ভর সমান, তাই ভরকেন্দ্র স্থির থাকার শর্ত \\(m(R-a) - ma = 0\\), অর্থাৎ \\(a = \\frac{R}{2}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q12-fig.png"
    },
    {
      "n": 13,
      "q_en": "During an adiabatic process, an ideal gas's pressure is proportional to the cube of its absolute temperature. The ratio of the specific heats i.e. \\(\\gamma = C_P/C_V\\) of the gas is:",
      "q_bn": "একটি রুদ্ধতাপীয় প্রক্রিয়া চলাকালীন একটি আদর্শ গ্যাসের চাপ তার পরম তাপমাত্রার ঘনকের সমানুপাতিক। গ্যাসের আপেক্ষিক তাপের অনুপাত \\(\\gamma = C_P/C_V\\) হলো:",
      "options": [
        "\\(\\frac{7}{3}\\)",
        "\\(\\frac{4}{3}\\)",
        "\\(\\frac{5}{3}\\)",
        "\\(2\\)",
        "\\(\\frac{3}{2}\\)"
      ],
      "answer": 4,
      "why": "আদর্শ গ্যাসের রুদ্ধতাপীয় প্রক্রিয়ায় \\(PV^\\gamma = \\) ধ্রুবক এবং \\(PV = nRT\\)। \\(V = nRT/P\\) বসালে \\(P^{1-\\gamma}T^\\gamma = \\) ধ্রুবক, সুতরাং \\(P \\propto T^{\\gamma/(\\gamma-1)}\\)। প্রশ্নে \\(P \\propto T^3\\), তাই \\(\\frac{\\gamma}{\\gamma-1} = 3\\)। সমাধান করলে \\(\\gamma = 3\\gamma - 3\\), অর্থাৎ \\(\\gamma = \\frac{3}{2}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 14,
      "q_en": "A particle of mass \\(m\\) and charge \\(q\\) moves with a constant velocity \\(v\\) along the positive \\(x\\)-direction. It enters a region containing a uniform magnetic field \\(B\\) directed along the negative \\(z\\) direction, extending from \\(x = a\\) to \\(x = b\\). The minimum value of \\(B\\) required so that the particle can just enter the region \\(x > b\\) is:",
      "q_bn": "\\(m\\) ভর এবং \\(q\\) আধান বিশিষ্ট একটি কণা ধনাত্মক \\(x\\)-দিক বরাবর \\(v\\) ধ্রুব বেগ নিয়ে চলমান। এটি \\(x = a\\) থেকে \\(x = b\\) পর্যন্ত বিস্তারিত, ঋণাত্মক \\(z\\) দিক বরাবর কার্যকর একটি সুষম চৌম্বক ক্ষেত্র \\(B\\) যুক্ত একটি স্থানে প্রবেশ করে। \\(B\\) এর যে ন্যূনতম মানের জন্য কণাটি \\(x > b\\) অঞ্চলে প্রবেশ করতে পারে তা হলো:",
      "options": [
        "\\(\\frac{q(b-a)B}{2m}\\)",
        "\\(\\frac{q(b-a)B}{m}\\)",
        "\\(\\frac{qB}{m}\\frac{ab}{a+b}\\)",
        "\\(\\frac{qbB}{2m}\\)",
        "\\(\\frac{qaB}{2m}\\)"
      ],
      "answer": 1,
      "why": "চৌম্বক বল বেগের লম্ব হওয়ায় কণাটি ক্ষেত্রের মধ্যে বৃত্তাকার পথে চলে। চৌম্বক বল ও কেন্দ্রাভিমুখী বল সমান করলে কক্ষের ব্যাসার্ধ \\(r = \\frac{mv}{qB}\\)। কণাটি \\(x = a\\)-তে ক্ষেত্রের মধ্যে ঢোকে। \\(x > b\\) অঞ্চলে পৌঁছানোর ঠিক সীমায় তার বৃত্তাকার পথের সর্বাধিক \\(x\\)-স্থানাঙ্ক হবে \\(b\\); তাই ব্যাসার্ধকে অন্তত \\(b - a\\) হতে হবে। সর্বনিম্ন বেগে \\(r = b - a\\), ফলে \\(\\frac{mv_{\\text{min}}}{qB} = b - a\\), অর্থাৎ \\(v_{\\text{min}} = \\frac{q(b-a)B}{m}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "প্রশ্নপত্রের মূল পাঠে 'minimum value of B required' ছাপা হয়েছে, কিন্তু বিকল্পগুলো সবই বেগের রাশিমালা; অফিসিয়াল সমাধানপত্রে প্রশ্নটি 'minimum speed required' হিসেবে পুনর্মুদ্রিত হয়েছে এবং উত্তর (B) সেই অনুযায়ী মিলেছে। প্রশ্নপত্রের মূল পাঠ যেমন ছাপা তেমনই রাখা হয়েছে।",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q14-fig.png"
    },
    {
      "n": 15,
      "q_en": "A U tube is rotated about one of its limbs with an angular velocity \\(\\omega\\) as shown in the figure. Find the difference in height \\(H\\) of the liquid (of density \\(\\rho\\)) level, where the diameter of the tube \\(d \\ll L\\).",
      "q_bn": "একটি U টিউবকে তার একটি বাহুর সাপেক্ষে কৌণিক বেগ \\(\\omega\\) দিয়ে ঘোরানো হয় যেমনটি চিত্রে দেখানো হয়েছে। তরল (ঘনত্ব \\(\\rho\\) এর) স্তরের উচ্চতার পার্থক্য \\(H\\) বের কর যেখানে টিউবের ব্যাস \\(d \\ll L\\)।",
      "options": [
        "\\(\\frac{g}{\\omega^2}\\)",
        "\\(\\frac{\\omega^2 L^2}{2g}\\)",
        "\\(\\frac{L}{2}\\)",
        "\\(\\frac{\\omega}{\\sqrt{g}}L^{3/2}\\)",
        "\\(\\frac{\\sqrt{gL}}{\\omega}\\)"
      ],
      "answer": 1,
      "why": "ঘূর্ণনের অক্ষ বরাবর বাম বাহুকে \\(x = 0\\) ধরি; অন্য বাহুটি অক্ষ থেকে \\(L\\) দূরে। ঘূর্ণায়মান তরলের \\(x\\) দূরত্বে কেন্দ্রমুখী ত্বরণ \\(\\omega^2 x\\) হওয়ায় অনুভূমিক তরলস্তম্ভে চাপের নতিমাত্রা \\(\\frac{dP}{dx} = \\rho\\omega^2 x\\)। দুই বাহুর মধ্যে চাপের পার্থক্য তাই \\(\\Delta P = \\int_0^L \\rho\\omega^2 x\\,dx = \\frac{1}{2}\\rho\\omega^2 L^2\\)। এই চাপের পার্থক্য দুই তরলস্তম্ভের উচ্চতার পার্থক্য \\(H\\)-এর হাইড্রোস্ট্যাটিক চাপ \\(\\rho gH\\)-এর সমান। অতএব \\(H = \\frac{\\omega^2 L^2}{2g}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q15-fig.png"
    },
    {
      "n": 16,
      "q_en": "Two particles, each of mass \\(m\\) and charge \\(q\\), are attached to the two ends of a light rod of length \\(2R\\). The rod is rotated at a constant angular speed \\(\\omega\\) about a perpendicular axis passing through its center. The ratio of the magnitudes of the magnetic moment of the system to its angular momentum about the center of the rod is:",
      "q_bn": "\\(m\\) ভরের এবং \\(q\\) চার্জ যুক্ত দুটি কণা \\(2R\\) দৈর্ঘ্যের একটি হালকা দণ্ডের দুই প্রান্তের সাথে সংযুক্ত। দণ্ডটি এর কেন্দ্রের মধ্য দিয়ে যাওয়া একটি লম্ব অক্ষের সাপেক্ষে একটি ধ্রুবক কৌণিক গতি \\(\\omega\\) তে ঘোরানো হয়। সম্পূর্ণ ব্যবস্থাটির চৌম্বক ভ্রামক এবং কৌণিক ভরবেগের অনুপাত হলো:",
      "options": [
        "\\(\\frac{q}{m}\\)",
        "\\(\\frac{q}{2m}\\)",
        "\\(\\frac{2q}{m}\\)",
        "\\(\\frac{q}{\\pi m}\\)",
        "\\(q\\omega R^2/\\hbar\\)"
      ],
      "answer": 1,
      "why": "প্রতিটি চার্জ \\(R\\) ব্যাসার্ধের বৃত্তে এক পূর্ণ চক্কর দিতে সময় নেয় \\(2\\pi/\\omega\\)। তাই একেকটি আবর্তিত চার্জের সমতুল্য তড়িৎ প্রবাহ \\(I = \\frac{q\\omega}{2\\pi}\\) এবং এর কক্ষীয় ক্ষেত্রফল \\(\\pi R^2\\)। একটি চার্জের চৌম্বক ভ্রামকের মান \\(\\mu_1 = I\\pi R^2 = \\frac{q\\omega R^2}{2}\\)। দুই চার্জের ভ্রামক একই দিকে, তাই মোট \\(\\mu = q\\omega R^2\\)। দণ্ডের কেন্দ্র ঘিরে দুই কণার কৌণিক ভরবেগের মান \\(L = 2(mR^2\\omega) = 2mR^2\\omega\\)। ফলে \\(\\frac{\\mu}{L} = \\frac{q\\omega R^2}{2mR^2\\omega} = \\frac{q}{2m}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q16-fig.png"
    },
    {
      "n": 17,
      "q_en": "Three identical inductors, each of inductance 3H are connected as shown in the figure. The inductance between A and D is:",
      "q_bn": "প্রতিটি 3H আবেশ গুণাঙ্ক বিশিষ্ট তিনটি অভিন্ন আবেশক চিত্রে দেখানো হিসাবে সংযুক্ত। A এবং D এর মধ্যে কার্যকরী আবেশ গুণাঙ্ক হলো:",
      "options": [
        "3.33 H",
        "3 H",
        "9 H",
        "1 H",
        "0.66 H"
      ],
      "answer": 3,
      "why": "চিত্রের সংযোগ-তারগুলো অনুসরণ করলে, প্রথম ও দ্বিতীয় আবেশকের মধ্যবর্তী সংযোগবিন্দুটি \\(D\\)-এর একই নোডে এবং দ্বিতীয় ও তৃতীয়টির সংযোগবিন্দুটি \\(A\\)-এর একই নোডে থাকে। ফলে প্রতিটি \\(3\\) H আবেশকই একই দুই প্রান্ত \\(A\\) ও \\(D\\)-এর মধ্যে যুক্ত — তিনটি আবেশক সমান্তরালে। সমান আবেশক সমান্তরালে যুক্ত হলে \\(\\frac{1}{L_{\\text{eq}}} = \\frac{1}{3} + \\frac{1}{3} + \\frac{1}{3} = 1\\ \\text{H}^{-1}\\), অর্থাৎ \\(L_{\\text{eq}} = 1\\) H।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q17-fig.png"
    },
    {
      "n": 18,
      "q_en": "A thin bi-convex lens is in contact with a thin bi-concave lens. The magnitude of the ratio of their focal lengths i.e. \\(|f_{CV}|/|f_{CC}| = 2/3\\). The equivalent focal length of the combination is 30 cm. What are their focal lengths in centimeters?",
      "q_bn": "একটি পাতলা দ্বি-উত্তল লেন্স একটি পাতলা দ্বি-অবতল লেন্সের সংস্পর্শে আছে। তাদের ফোকাস দূরত্বের অনুপাতের পরম মান \\(|f_{CV}|/|f_{CC}| = 2/3\\)। লেন্স-সমন্বয়ের সমতুল্য ফোকাস দূরত্ব ৩০ সেমি। সেন্টিমিটারে লেন্স দুইটির ফোকাস দূরত্ব কত?",
      "options": [
        "-15 cm, 10 cm",
        "10 cm, 15 cm",
        "75 cm, 50 cm",
        "-75 cm, 50 cm",
        "10 cm, -15 cm"
      ],
      "answer": 4,
      "why": "সংস্পর্শে থাকা পাতলা লেন্সগুলোর জন্য ক্ষমতা যোগ হয়: \\(\\frac{1}{f} = \\frac{1}{f_{CV}} + \\frac{1}{f_{CC}}\\)। দ্বি-উত্তল লেন্সের ফোকাস দূরত্ব ধনাত্মক, আর দ্বি-অবতল লেন্সেরটি ঋণাত্মক। ধরি \\(f_{CV} = x\\); অনুপাত থেকে \\(|f_{CC}| = \\frac{3}{2}x\\), অর্থাৎ \\(f_{CC} = -\\frac{3}{2}x\\)। সমতুল্য ফোকাস দূরত্ব \\(f = 30\\) cm বসালে \\(\\frac{1}{30} = \\frac{1}{x} - \\frac{1}{(3/2)x} = \\frac{1}{x} - \\frac{2}{3x} = \\frac{1}{3x}\\)। অতএব \\(x = 10\\) cm এবং \\(f_{CC} = -15\\) cm।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 19,
      "q_en": "The gain in potential energy of an object of mass \\(m\\) raised from the surface of the Earth to a height equal to the radius of the Earth is given by:",
      "q_bn": "পৃথিবী-পৃষ্ঠ থেকে পৃথিবীর ব্যাসার্ধের সমান উচ্চতায় উত্থাপিত \\(m\\) ভরের বস্তুর স্থিতি শক্তির বৃদ্ধি হলো:",
      "options": [
        "\\(mgR/2\\)",
        "\\(2mgR\\)",
        "\\(3mgR/2\\)",
        "\\(mgR\\)",
        "\\(mgR/4\\)"
      ],
      "answer": 0,
      "why": "মহাকর্ষীয় বিভব শক্তি পৃথিবীর কেন্দ্র থেকে \\(r\\) দূরত্বে \\(U(r) = -\\frac{GMm}{r}\\)। বস্তুটিকে পৃষ্ঠ থেকে \\(R\\) উচ্চতায় তুললে কেন্দ্র থেকে দূরত্ব \\(R\\) থেকে \\(2R\\) হয়। তাই শক্তির বৃদ্ধি \\(\\Delta U = U_f - U_i = -\\frac{GMm}{2R} + \\frac{GMm}{R} = \\frac{GMm}{2R}\\)। পৃথিবীপৃষ্ঠে \\(g = \\frac{GM}{R^2}\\), সুতরাং \\(\\frac{GMm}{2R} = \\frac{mgR}{2}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 20,
      "q_en": "A uniform string of length 20 m is suspended vertically from a rigid support. A short wave pulse is introduced at its lowest end. It starts moving up the string. The time taken to reach the support is: (take \\(g = 10\\ \\text{m/s}^2\\))",
      "q_bn": "২০ মিটার দৈর্ঘ্যের একটি সুষম দড়ি একটি অনমনীয় অবলম্বন থেকে উল্লম্বভাবে ঝুলানো হলো। একটি সংক্ষিপ্ত তরঙ্গ পালস এর সর্বনিম্ন প্রান্ত থেকে পাঠানো হলো। এটা দড়ি বরাবর উপরের দিকে প্রবাহিত হয়। দড়ির সর্বোচ্চ প্রান্তে যেতে এর সময় লাগে: (ধর \\(g = 10\\ \\text{m/s}^2\\))",
      "options": [
        "\\(2\\sqrt{2}\\ \\text{s}\\)",
        "\\(\\sqrt{2}\\ \\text{s}\\)",
        "\\(\\pi\\sqrt{2}\\ \\text{s}\\)",
        "\\(2\\ \\text{s}\\)",
        "\\(5\\ \\text{s}\\)"
      ],
      "answer": 0,
      "why": "ঝুলন্ত দড়ির নিচের প্রান্ত থেকে \\(x\\) উচ্চতায় কল্পিত ছেদে, ছেদের নিচে থাকা দড়ির ওজনই টান দেয়। একক দৈর্ঘ্যের ভর \\(\\mu\\) হলে \\(T = \\mu xg\\)। তাই তরঙ্গের স্থানীয় বেগ \\(v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{gx}\\)। পুরো দৈর্ঘ্য \\(L\\) অতিক্রমে \\(t = \\int_0^L \\frac{dx}{v(x)} = \\int_0^L \\frac{dx}{\\sqrt{gx}} = 2\\sqrt{\\frac{L}{g}} = 2\\sqrt{\\frac{20}{10}} = 2\\sqrt{2}\\) s।",
      "verifiedAgainstSolution": true,
      "notes": "",
      "fig": "olympiads-figs/bdpho-15d-regional-set2-q20-fig.png"
    }
  ]
},
  "15|D|regional|2": {
  "set": "bdpho-15d-regional-set3",
  "title": "15th BdPhO (2025) — Category D, Regional Round, Question Set 3",
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149563_Cat-D%20Set-3.pdf",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244288_Set-3%20Details%20Solution%202025-Cat-D.pdf",
  "questionCount": 20,
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Chittagong regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. No figures in this set — all 20 questions are text-only. All questions have 5 options (A-E). Q4: the fifth option's label is misprinted as '(C)' in the question paper ('(E)' in the solution PDF); option order and values are identical. Q9: the Bengali stem omits the 60° angle (English + solution include it). Q11 and Q16: options are printed in English only in the question paper (Bengali translations appear only in the solution PDF's restatement). Q12: the computed transmission (≈5.1×10⁻⁷) matches no option exactly; the official solution marks the nearest option (D) 5.6×10⁻⁷.",
  "questions": [
    {
      "n": 1,
      "q_en": "A source of sound moves with a speed of 20 m/s towards an observer moving toward the source at a speed of 10 m/s. The frequency of the source is 500 Hz, and the speed of sound is 340 m/s. What frequency does the observer hear?",
      "q_bn": "একটি শব্দ উৎস 20m/s বেগে এগিয়ে যাচ্ছে একজন পর্যবেক্ষকের দিকে, যিনি 10m/s বেগে উৎসের দিকে এগিয়ে যাচ্ছেন। উৎসের কম্পাঙ্ক 500Hz এবং শব্দের বেগ 340m/s হলে পর্যবেক্ষক কত কম্পাঙ্কের শব্দ শুনবেন?",
      "options": [
        "\\(575\\ \\text{Hz}\\)",
        "\\(486\\ \\text{Hz}\\)",
        "\\(516\\ \\text{Hz}\\)",
        "\\(458\\ \\text{Hz}\\)",
        "\\(547\\ \\text{Hz}\\)"
      ],
      "answer": 4,
      "why": "ডপলার সূত্রে পর্যবেক্ষক ও উৎস পরস্পরের দিকে এগিয়ে এলে \\(f' = f\\frac{v+v_o}{v-v_s}\\)। এখানে \\(f = 500\\ \\text{Hz}\\), \\(v = 340\\ \\text{m/s}\\), \\(v_o = 10\\ \\text{m/s}\\), \\(v_s = 20\\ \\text{m/s}\\)। তাই \\(f' = 500 \\times \\frac{340+10}{340-20} = 500 \\times \\frac{350}{320} \\approx 547\\ \\text{Hz}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 2,
      "q_en": "Two large, parallel, conducting plates are placed 0.5 m apart and carry equal but opposite charges. The surface charge density on each plate is ±2 μC/m². What is the electric field between the plates?",
      "q_bn": "দুটি বড়, সমান্তরাল, পরিবাহী পাত 0.5 m দূরত্বে অবস্থিত এবং সমান কিন্তু বিপরীত আধান বহন করে। প্রতিটি পাতে আধানের ঘনত্ব ±2 μC/m²। পাতদুটির মধ্যবর্তী স্থানে বিদ্যুৎ ক্ষেত্রের প্রাবল্য কত হবে?",
      "options": [
        "\\(8.0 \\times 10^6\\ \\text{N/C}\\)",
        "\\(4.0 \\times 10^6\\ \\text{N/C}\\)",
        "\\(2.2 \\times 10^5\\ \\text{N/C}\\)",
        "\\(4.4 \\times 10^5\\ \\text{N/C}\\)",
        "\\(5.0 \\times 10^5\\ \\text{N/C}\\)"
      ],
      "answer": 2,
      "why": "একটি আহিত পরিবাহী পাতের এক পাশে ক্ষেত্র \\(\\frac{\\sigma}{2\\epsilon_0}\\)। সমান ও বিপরীত আধানবিশিষ্ট দুটি পাতের মধ্যবর্তী অঞ্চলে দুটি পাতের ক্ষেত্র একই দিকে যোগ হয়, তাই \\(E = \\frac{\\sigma}{\\epsilon_0}\\)। \\(\\sigma = 2.0 \\times 10^{-6}\\ \\text{C/m}^2\\) বসালে \\(E = \\frac{2.0 \\times 10^{-6}}{8.854 \\times 10^{-12}} \\approx 2.26 \\times 10^5\\ \\text{N/C} \\approx 2.2 \\times 10^5\\ \\text{N/C}\\)। পাতের মধ্যবর্তী দূরত্বের (0.5 m) উপর ক্ষেত্র নির্ভর করে না।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 3,
      "q_en": "A 1.5-cm wide rectangular conductor with a current of 5 A flowing through it is placed in a perpendicular magnetic field of B=0.4 T. The conductor has a thickness of 2 mm, and the charge carrier density is 5.0×10²⁸ m⁻³. What is the Hall voltage (V_H) across the conductor?",
      "q_bn": "1.5-cm চওড়া একটি আয়তাকার পরিবাহীতে 5 A কারেন্ট প্রবাহিত হচ্ছে এবং এটি একটি চৌম্বক ক্ষেত্রের মধ্যে লম্বভাবে রাখা হয়েছে, যেখানে B=0.4 T। পরিবাহীটির পুরুত্ব 2 mm এবং চার্জ বাহক ঘনত্ব 5.0×10²⁸ m⁻³ হলে এর দুইপাশের মধ্যে হল ভোল্টেজ (V_H) কত?",
      "options": [
        "\\(0.125\\ \\mu\\text{V}\\)",
        "\\(0.0167\\ \\mu\\text{V}\\)",
        "\\(0.033\\ \\mu\\text{V}\\)",
        "\\(0.25\\ \\mu\\text{V}\\)",
        "\\(0.425\\ \\mu\\text{V}\\)"
      ],
      "answer": 0,
      "why": "হল ভোল্টেজ \\(V_H = \\frac{IB}{nqt}\\), যেখানে \\(t\\) চৌম্বক ক্ষেত্রের সমান্তরাল পুরুত্ব। মান বসালে \\(V_H = \\frac{5 \\times 0.4}{(5.0 \\times 10^{28})(1.6 \\times 10^{-19})(2.0 \\times 10^{-3})} = \\frac{2.0}{1.6 \\times 10^7} = 1.25 \\times 10^{-7}\\ \\text{V} = 0.125\\ \\mu\\text{V}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 4,
      "q_en": "A coil with 100 turns and 1 cm diameter is placed in a magnetic field of strength B = 0.5 T such that its axis is parallel to B. If the magnetic field changes uniformly from 0.5 T to 0.0 T in 2.0 seconds, calculate the EMF induced in the coil.",
      "q_bn": "100 পাক বিশিষ্ট এবং 1 cm ব্যাসের একটি কুণ্ডলীকে B=0.5 T শক্তির একটি চৌম্বক ক্ষেত্রের মধ্যে এমন ভাবে রাখা হয় যে এর অক্ষ থাকে B-এর সাথে সমান্তরাল। যদি চৌম্বক ক্ষেত্রটি 0.5 T থেকে 0.0 T তে 2 সেকেন্ডে সুষমভাবে পরিবর্তিত হয়, তাহলে কুণ্ডলীর মধ্যে আবিষ্ট তড়িৎচালক বল বের কর।",
      "options": [
        "\\(0.62\\ \\text{mV}\\)",
        "\\(1.96\\ \\text{mV}\\)",
        "\\(7.85\\ \\text{mV}\\)",
        "\\(78.5\\ \\mu\\text{V}\\)",
        "\\(19.6\\ \\mu\\text{V}\\)"
      ],
      "answer": 1,
      "why": "ফ্যারাডের সূত্রে \\(\\mathcal{E} = N\\frac{\\Delta\\Phi_B}{\\Delta t} = NA\\frac{\\Delta B}{\\Delta t}\\)। কুণ্ডলীর ব্যাসার্ধ \\(r = 0.5\\ \\text{cm} = 5.0 \\times 10^{-3}\\ \\text{m}\\), তাই \\(A = \\pi r^2 \\approx 7.854 \\times 10^{-5}\\ \\text{m}^2\\)। \\(\\frac{\\Delta B}{\\Delta t} = \\frac{0.5}{2.0} = 0.25\\ \\text{T/s}\\)। তাই \\(\\mathcal{E} = 100 \\times 7.854 \\times 10^{-5} \\times 0.25 \\approx 1.96 \\times 10^{-3}\\ \\text{V} = 1.96\\ \\text{mV}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "প্রশ্নপত্রে পঞ্চম বিকল্পটির লেবেল ভুল করে '(C)' ছাপা হয়েছে; অফিসিয়াল সমাধানপত্রে এটি '(E)'। বিকল্পের ক্রম ও মান অভিন্ন, তাই উত্তর নির্ণয়ে কোনো অস্পষ্টতা নেই।"
    },
    {
      "n": 5,
      "q_en": "A non-conducting spherical shell with inner radius R₁ and outer radius R₂ has a uniform charge density ρ. What is the electric flux through a spherical Gaussian surface that is concentric with the shell and has a radius r, where R₁ < r < R₂?",
      "q_bn": "R₁ অভ্যন্তরীণ ব্যাসার্ধ এবং R₂ বাইরের ব্যাসার্ধবিশিষ্ট একটি অপরিবাহী গোলকীয় খোলসে একটি সুষম আধান ঘনত্ব ρ রয়েছে। এই খোলসের সাথে সমকেন্দ্রিক এবং r ব্যাসার্ধবিশিষ্ট একটি গাউসিয়ান তলের মধ্য দিয়ে বৈদ্যুতিক ফ্লাক্স কত, যেখানে R₁ < r < R₂?",
      "options": [
        "\\(\\rho 4\\pi r^3/3\\epsilon_0\\)",
        "\\(\\rho 4\\pi(r^3 - R_1^3)/3\\epsilon_0\\)",
        "\\(\\rho 4\\pi(R_2^3 - R_1^3)/3\\epsilon_0\\)",
        "\\(\\rho 4\\pi(R_2^3 - r^3)/3\\epsilon_0\\)",
        "\\(0\\)"
      ],
      "answer": 1,
      "why": "গাউসের সূত্রে \\(\\Phi = \\frac{Q_{\\text{enc}}}{\\epsilon_0}\\)। গাউসিয়ান তলটি \\(R_1 < r < R_2\\) অঞ্চলে থাকায় আবদ্ধ আধান শুধু \\(R_1\\) থেকে \\(r\\) পর্যন্ত খোলসের অংশের আধান: \\(Q_{\\text{enc}} = \\rho \\cdot \\frac{4\\pi}{3}(r^3 - R_1^3)\\)। তাই \\(\\Phi = \\frac{\\rho 4\\pi(r^3 - R_1^3)}{3\\epsilon_0}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 6,
      "q_en": "A series LCR circuit is connected to an AC source V(t) = 200 V sin (500 t). The circuit contains a resistor with resistance 50 Ω, an inductor with inductance 0.2 H, and a capacitor with capacitance 20 μF. If the steady-state current through the circuit is I(t) = I₀ sin (500 t + φ), find the phase angle φ.",
      "q_bn": "একটি সিরিজ LCR বর্তনী একটি AC উৎস V(t) = 200 V sin (500 t) -এর সাথে সংযুক্ত। বর্তনীটিতে 50 Ω রোধের একটি রোধক, 0.2 H একটি আবেশক, এবং 20 μF ধারকত্বের একটি ধারক আছে। বর্তনীর মধ্য দিয়ে স্থির অবস্থার কারেন্ট যদি হয় I(t)= I₀ sin(500 t + φ), তবে দশা কোণ φ বের কর।",
      "options": [
        "\\(-45^\\circ\\)",
        "\\(45^\\circ\\)",
        "\\(-53.1^\\circ\\)",
        "\\(53.1^\\circ\\)",
        "\\(0^\\circ\\)"
      ],
      "answer": 4,
      "why": "কৌণিক কম্পাঙ্ক \\(\\omega = 500\\ \\text{rad/s}\\)। আবেশী রিঅ্যাক্ট্যান্স \\(X_L = \\omega L = 500 \\times 0.2 = 100\\ \\Omega\\) এবং ধারকীয় রিঅ্যাক্ট্যান্স \\(X_C = \\frac{1}{\\omega C} = \\frac{1}{500 \\times 20 \\times 10^{-6}} = 100\\ \\Omega\\)। \\(X_L = X_C\\) হওয়ায় বর্তনীটি অনুনাদে আছে, নিট রিঅ্যাক্ট্যান্স শূন্য, তাই \\(\\tan\\phi = \\frac{X_L - X_C}{R} = 0\\), অর্থাৎ \\(\\phi = 0^\\circ\\) — কারেন্ট ভোল্টেজের সাথে সমদশায় থাকে।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 7,
      "q_en": "A rectangular current loop of dimensions 0.1 m × 0.2 m carries a 5.0 A current, and is placed in a uniform magnetic field of B = 0.3 T. The plane of the loop makes an angle of 30° with the magnetic field. What is the torque on the loop?",
      "q_bn": "0.1m × 0.2 m আয়তক্ষেত্রাকার একটি কারেন্ট লুপে 5.0 A বিদ্যুৎ প্রবাহিত হচ্ছে, যা একটি সুষম চৌম্বক ক্ষেত্রে B = 0.3 T-তে অবস্থিত। লুপের তলটি চৌম্বক ক্ষেত্রের প্রাবল্যের সাথে 30° কোণ তৈরি করে। লুপের উপর টর্ক নির্ণয় কর।",
      "options": [
        "\\(0.025\\ \\text{Nm}\\)",
        "\\(0.15\\ \\text{Nm}\\)",
        "\\(0.25\\ \\text{Nm}\\)",
        "\\(0.30\\ \\text{Nm}\\)",
        "\\(0.35\\ \\text{Nm}\\)"
      ],
      "answer": 0,
      "why": "লুপের উপর টর্ক \\(\\tau = IAB\\sin\\theta\\), যেখানে \\(\\theta\\) লুপের অভিলম্ব ও চৌম্বক ক্ষেত্রের মধ্যবর্তী কোণ। তলটি ক্ষেত্রের সাথে \\(30^\\circ\\) কোণ করায় \\(\\theta = 90^\\circ - 30^\\circ = 60^\\circ\\)। ক্ষেত্রফল \\(A = 0.1 \\times 0.2 = 0.02\\ \\text{m}^2\\)। তাই \\(\\tau = 5.0 \\times 0.02 \\times 0.3 \\times \\sin 60^\\circ \\approx 0.026\\ \\text{Nm} \\approx 0.025\\ \\text{Nm}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 8,
      "q_en": "A point charge of Q = 5.0 μC is located at the center of a cube with sides a = 2.0 cm. What is the electric flux through each face of the cube?",
      "q_bn": "a = 2.0 cm দৈর্ঘ্যের বাহুসংবলিত একটি ঘনকের কেন্দ্রে একটি বিন্দু চার্জ Q = 5.0 μC অবস্থিত। ঘনকের প্রতিটি পৃষ্ঠের মধ্য দিয়ে বৈদ্যুতিক ফ্লাক্স কত?",
      "options": [
        "\\(2.08 \\times 10^{-3}\\ \\text{Nm}^2/\\text{C}\\)",
        "\\(7.4 \\times 10^{-18}\\ \\text{Nm}^2/\\text{C}\\)",
        "\\(1.25 \\times 10^{-2}\\ \\text{Nm}^2/\\text{C}\\)",
        "\\(1.41 \\times 10^9\\ \\text{Nm}^2/\\text{C}\\)",
        "\\(9.4 \\times 10^4\\ \\text{Nm}^2/\\text{C}\\)"
      ],
      "answer": 4,
      "why": "গাউসের সূত্রে ঘনকের মোট ফ্লাক্স \\(\\Phi_{\\text{total}} = \\frac{Q}{\\epsilon_0}\\)। চার্জটি কেন্দ্রে থাকায় প্রতিসাম্যের কারণে মোট ফ্লাক্স ৬টি পৃষ্ঠে সমানভাবে ভাগ হয়: \\(\\Phi_{\\text{face}} = \\frac{Q}{6\\epsilon_0} = \\frac{5.0 \\times 10^{-6}}{6 \\times 8.854 \\times 10^{-12}} \\approx 9.41 \\times 10^4\\ \\text{Nm}^2/\\text{C}\\)। বাহুর দৈর্ঘ্য ফ্লাক্সকে প্রভাবিত করে না।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 9,
      "q_en": "A proton moves with a velocity of v = 2.0 × 10⁶ m/s in a direction that makes an angle of 60° with a uniform magnetic field of B = 0.5 T at a particular moment. What is the deflecting force felt by the proton at that moment?",
      "q_bn": "একটি প্রোটন (q=1.6×10⁻¹⁹ C) v=2.0×10⁶ m/s বেগে একটি অভিন্ন চৌম্বক ক্ষেত্র B=0.5 T-এ চলাচল করছে। প্রোটনের উপর বলের মান নির্ণয় করুন।",
      "options": [
        "\\(3.2 \\times 10^{-13}\\ \\text{N}\\)",
        "\\(2.4 \\times 10^{-13}\\ \\text{N}\\)",
        "\\(1.6 \\times 10^{-13}\\ \\text{N}\\)",
        "\\(1.4 \\times 10^{-13}\\ \\text{N}\\)",
        "\\(0.8 \\times 10^{-13}\\ \\text{N}\\)"
      ],
      "answer": 3,
      "why": "লরেঞ্জ বলের মান \\(F = qvB\\sin\\theta\\)। প্রোটনের চার্জ \\(q = 1.6 \\times 10^{-19}\\ \\text{C}\\), \\(v = 2.0 \\times 10^6\\ \\text{m/s}\\), \\(B = 0.5\\ \\text{T}\\), \\(\\theta = 60^\\circ\\)। তাই \\(F = (1.6 \\times 10^{-19})(2.0 \\times 10^6)(0.5)\\sin 60^\\circ \\approx 1.39 \\times 10^{-13}\\ \\text{N} \\approx 1.4 \\times 10^{-13}\\ \\text{N}\\)।",
      "verifiedAgainstSolution": true,
      "notes": "প্রশ্নপত্রের বাংলা অংশে 60° কোণের উল্লেখ ছাপা হয়নি; ইংরেজি অংশ ও অফিসিয়াল সমাধানপত্রে (বাংলা পুনর্মুদ্রণসহ) 60° দেওয়া আছে — তাই 60° ধরা হয়েছে।"
    },
    {
      "n": 10,
      "q_en": "Five moles of an ideal gas expands isothermally from an initial volume of 2.0 L to a final volume of 8.0 L at a temperature of 27°C. Calculate the change in entropy (ΔS) of the gas during the process.",
      "q_bn": "একটি আদর্শ গ্যাসের পাঁচ মোল ধ্রুব তাপমাত্রা 27°C-তে 2.0 L আয়তন থেকে 8.0 L আয়তনে সম্প্রসারিত হয়। এই প্রক্রিয়ায় গ্যাসটির এন্ট্রপির পরিবর্তন (ΔS) বের কর।",
      "options": [
        "\\(2.31\\ \\text{J/K}\\)",
        "\\(11.53\\ \\text{J/K}\\)",
        "\\(13.38\\ \\text{J/K}\\)",
        "\\(166.3\\ \\text{J/K}\\)",
        "\\(57.63\\ \\text{J/K}\\)"
      ],
      "answer": 4,
      "why": "সমোষ্ণ প্রক্রিয়ায় অভ্যন্তরীণ শক্তির পরিবর্তন শূন্য, তাই শোষিত তাপ কৃত কাজের সমান। এন্ট্রপির পরিবর্তন \\(\\Delta S = nR\\ln\\frac{V_2}{V_1}\\)। \\(n = 5\\), \\(\\frac{V_2}{V_1} = \\frac{8.0}{2.0} = 4\\) বসালে \\(\\Delta S = 5 \\times 8.314 \\times \\ln 4 \\approx 41.57 \\times 1.3863 \\approx 57.63\\ \\text{J/K}\\)। তাপমাত্রা (27°C) হিসেবে কেটে যায়।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 11,
      "q_en": "Which of the following is not an evidence of the corpuscular form of light?",
      "q_bn": "নীচের কোনটি আলোর কণাতত্ত্বের প্রমাণ নয়?",
      "options": [
        "Photoelectric Effect",
        "Compton Scattering",
        "Blackbody Radiation",
        "X-ray diffraction",
        "Bremsstrahlung"
      ],
      "answer": 3,
      "why": "ফটোইলেকট্রিক ক্রিয়া, কম্পটন বিক্ষেপণ, কৃষ্ণবস্তুর বিকিরণ ও ব্রেমস্ট্রালুং — সবই আলোর কণা (ফোটন) ধারণার প্রমাণ। কিন্তু এক্স-রে ব্যাবর্তন (ব্র্যাগের সূত্র \\(2d\\sin\\theta = n\\lambda\\)) একটি ব্যতিচারজনিত ঘটনা, যা আলোর তরঙ্গধর্মের প্রমাণ — কণাতত্ত্বের নয়।",
      "verifiedAgainstSolution": true,
      "notes": "প্রশ্নপত্রে বিকল্পগুলো শুধু ইংরেজিতে ছাপা হয়েছে; অফিসিয়াল সমাধানপত্রের পুনর্মুদ্রণে বাংলা অনুবাদ দেওয়া আছে।"
    },
    {
      "n": 12,
      "q_en": "An electron of energy 3.0 eV approaches a potential barrier of height 5.0 eV and thickness 1.0 nm. Calculate the transmission probability of the particle through the barrier.",
      "q_bn": "3.0 eV শক্তির একটি ইলেকট্রন 5.0eV উচ্চতার এবং 1.0 nm পুরুত্বের একটি বিভব বাধার দিকে এগিয়ে যায়। কণার বাধা অতিক্রমের সম্ভাবনা বের কর।",
      "options": [
        "\\(1.2 \\times 10^{-5}\\)",
        "\\(2.4 \\times 10^{-3}\\)",
        "\\(7.5 \\times 10^{-4}\\)",
        "\\(5.6 \\times 10^{-7}\\)",
        "\\(7.3 \\times 10^{-7}\\)"
      ],
      "answer": 3,
      "why": "টানেলিং আসন্নায়নে প্রবেশ্যতা \\(T \\approx e^{-2\\kappa L}\\), যেখানে \\(\\kappa = \\frac{\\sqrt{2m(V_0-E)}}{\\hbar}\\)। \\(V_0 - E = 2.0\\ \\text{eV}\\) হলে \\(\\kappa \\approx 7.25\\ \\text{nm}^{-1}\\), তাই \\(2\\kappa L \\approx 14.5\\) এবং \\(T \\approx e^{-14.5} \\approx 5.1 \\times 10^{-7}\\) — বিকল্পগুলোর মধ্যে (D) \\(5.6 \\times 10^{-7}\\)-এর সবচেয়ে কাছাকাছি।",
      "verifiedAgainstSolution": true,
      "notes": "হিসেবের মান (≈5.1×10⁻⁷) কোনো বিকল্পের সঙ্গে হুবহু মেলে না; অফিসিয়াল সমাধানও নিকটতম বিকল্প (D) 5.6×10⁻⁷-কেই উত্তর ধরেছে।"
    },
    {
      "n": 13,
      "q_en": "A hydrogen atom in the n = 3 state transitions to the n = 1 state by emitting a photon. What is the wavelength of the emitted photon?",
      "q_bn": "n = 3 অবস্থায় থাকা একটি হাইড্রোজেন পরমাণু একটি ফোটন নির্গত করে n = 1 অবস্থায় আসে। নির্গত ফোটনের তরঙ্গদৈর্ঘ্য কত?",
      "options": [
        "\\(\\lambda = 121.6\\ \\text{nm}\\)",
        "\\(\\lambda = 112.6\\ \\text{nm}\\)",
        "\\(\\lambda = 102.6\\ \\text{nm}\\)",
        "\\(\\lambda = 82.8\\ \\text{nm}\\)",
        "\\(\\lambda = 75.6\\ \\text{nm}\\)"
      ],
      "answer": 2,
      "why": "হাইড্রোজেনের শক্তিস্তর \\(E_n = -\\frac{13.6}{n^2}\\ \\text{eV}\\)। \\(n = 3\\) থেকে \\(n = 1\\)-এ রূপান্তরে নির্গত ফোটনের শক্তি \\(\\Delta E = 13.6\\left(\\frac{1}{1^2} - \\frac{1}{3^2}\\right) = 13.6 \\times \\frac{8}{9} \\approx 12.09\\ \\text{eV}\\)। তরঙ্গদৈর্ঘ্য \\(\\lambda = \\frac{hc}{\\Delta E} = \\frac{1240}{12.09} \\approx 102.6\\ \\text{nm}\\) (লাইম্যান-β)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 14,
      "q_en": "A wire is stretched by a force F, and its length increases by x. If the same force is applied to another wire of the same material but with half the radius and twice the length, what will be the increase in length of the second wire?",
      "q_bn": "একটি তারকে একটি বল F দিয়ে টানা হয়, এবং তার দৈর্ঘ্য x পরিমাণ বৃদ্ধি পায়। একই পদার্থের তৈরি একটি ভিন্ন তারের উপর একই বল প্রয়োগ করা হয় যার ব্যাসার্ধ প্রথম তারের ব্যাসার্ধের অর্ধেক এবং দৈর্ঘ্য দ্বিগুণ। দ্বিতীয় তারের দৈর্ঘ্য কতটুকু বৃদ্ধি পাবে?",
      "options": [
        "\\(x\\)",
        "\\(4x\\)",
        "\\(2x\\)",
        "\\(8x\\)",
        "\\(x/4\\)"
      ],
      "answer": 3,
      "why": "ইয়ং-এর গুণাঙ্ক থেকে দৈর্ঘ্য বৃদ্ধি \\(x = \\frac{FL}{AY} = \\frac{FL}{\\pi r^2 Y}\\)। দ্বিতীয় তারে \\(L' = 2L\\) ও \\(r' = r/2\\) হলে \\(A' = A/4\\), তাই \\(x' = \\frac{F(2L)}{(A/4)Y} = 8\\frac{FL}{AY} = 8x\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 15,
      "q_en": "A ball of mass m moving with velocity v collides elastically with a stationary ball of mass 2m. What is the final velocity of the smaller ball?",
      "q_bn": "m ভর বিশিষ্ট এবং v বেগে চলমান একটি বলের সাথে 2m ভর বিশিষ্ট একটি স্থির বলের স্থিতিস্থাপক সংঘর্ষ হয়। ছোট বলের চূড়ান্ত বেগ কত?",
      "options": [
        "\\(-v/3\\)",
        "\\(v/3\\)",
        "\\(2v/3\\)",
        "\\(-2v/3\\)",
        "\\(0\\)"
      ],
      "answer": 0,
      "why": "একমাত্রিক স্থিতিস্থাপক সংঘর্ষে \\(v_1' = \\frac{m_1 - m_2}{m_1 + m_2}u_1 + \\frac{2m_2}{m_1 + m_2}u_2\\)। এখানে \\(m_1 = m\\), \\(m_2 = 2m\\), \\(u_1 = v\\), \\(u_2 = 0\\)। তাই \\(v_1' = \\frac{m - 2m}{m + 2m}v = -\\frac{v}{3}\\)। ঋণাত্মক চিহ্ন নির্দেশ করে ছোট বলটি প্রাথমিক বেগের এক-তৃতীয়াংশ নিয়ে বিপরীত দিকে ফিরে আসে।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 16,
      "q_en": "A passenger inside a train moving with velocity v throws a ball vertically upward with velocity u. Ignoring air resistance, what is the path of the ball as seen from an observer standing outside?",
      "q_bn": "একটি ট্রেন v বেগে চলমান। ট্রেন থেকে একজন ব্যক্তি u বেগে উল্লম্বভাবে একটি বল ছুঁড়েছে। বাইরের একজন পর্যবেক্ষকের কাছে বলটির গতিপথ কেমন দেখাবে?",
      "options": [
        "Straight Line",
        "Parabola",
        "Hyperbola",
        "Ellipse",
        "None of these"
      ],
      "answer": 1,
      "why": "বাইরের পর্যবেক্ষকের কাঠামোতে বলটির অনুভূমিক বেগ \\(v\\) ধ্রুব থাকে (\\(x = vt\\)) এবং উল্লম্ব দিকে \\(y = ut - \\frac{1}{2}gt^2\\)। \\(t = x/v\\) বসালে \\(y = \\frac{u}{v}x - \\frac{g}{2v^2}x^2\\) — \\(x\\)-এর দ্বিঘাত রাশি, অর্থাৎ নিচের দিকে উন্মুক্ত একটি অধিবৃত্ত (parabola)।",
      "verifiedAgainstSolution": true,
      "notes": "প্রশ্নপত্রে বিকল্পগুলো শুধু ইংরেজিতে ছাপা হয়েছে; অফিসিয়াল সমাধানপত্রের পুনর্মুদ্রণে বাংলা অনুবাদ দেওয়া আছে।"
    },
    {
      "n": 17,
      "q_en": "Ice at 0°C melts into water at 0°C. The mass of ice is 0.5 kg. Latent heat of fusion of ice is 334,000 J/kg. Find the change in entropy in the process.",
      "q_bn": "0°C তাপমাত্রার 0.5 kg বরফ গলে পানিতে পরিণত হয়। বরফের গলনের সুপ্ত তাপ L=334,000 J/kg। এই প্রক্রিয়ায় এন্ট্রপির পরিবর্তন কত?",
      "options": [
        "\\(485\\ \\text{J/K}\\)",
        "\\(557\\ \\text{J/K}\\)",
        "\\(612\\ \\text{J/K}\\)",
        "\\(675\\ \\text{J/K}\\)",
        "\\(700\\ \\text{J/K}\\)"
      ],
      "answer": 2,
      "why": "গলন সমোষ্ণ প্রক্রিয়া (\\(T = 0^\\circ\\text{C} = 273.15\\ \\text{K}\\))। শোষিত তাপ \\(Q = mL = 0.5 \\times 334{,}000 = 167{,}000\\ \\text{J}\\)। এন্ট্রপির পরিবর্তন \\(\\Delta S = \\frac{Q}{T} = \\frac{167{,}000}{273.15} \\approx 611.4\\ \\text{J/K} \\approx 612\\ \\text{J/K}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 18,
      "q_en": "A solenoid is 0.5 m long and has 1000 turns carrying a current of 3.0 A. Find the magnetic field inside the solenoid.",
      "q_bn": "একটি সলিনয়েডের দৈর্ঘ্য 0.5 m, এবং এর মোট 1000 টি পাকের ভেতর দিয়ে 3.0 A বিদ্যুৎ প্রবাহিত হয়। সলিনয়েডের অভ্যন্তরের চৌম্বক ক্ষেত্রের মান নির্ণয় করুন।",
      "options": [
        "\\(7.5 \\times 10^{-3}\\ \\text{T}\\)",
        "\\(6.0 \\times 10^{-3}\\ \\text{T}\\)",
        "\\(9.0 \\times 10^{-3}\\ \\text{T}\\)",
        "\\(4.0 \\times 10^{-3}\\ \\text{T}\\)",
        "\\(5.0 \\times 10^{-3}\\ \\text{T}\\)"
      ],
      "answer": 0,
      "why": "আদর্শ সলিনয়েডের ভেতরে \\(B = \\mu_0 nI\\), যেখানে একক দৈর্ঘ্যে পাকসংখ্যা \\(n = \\frac{N}{L} = \\frac{1000}{0.5} = 2000\\ \\text{m}^{-1}\\)। তাই \\(B = (4\\pi \\times 10^{-7}) \\times 2000 \\times 3.0 = 2.4\\pi \\times 10^{-3} \\approx 7.54 \\times 10^{-3}\\ \\text{T} \\approx 7.5 \\times 10^{-3}\\ \\text{T}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 19,
      "q_en": "A capacitor of capacitance C is connected to a battery of voltage V. If the separation between the plates is doubled while the capacitor remains connected to the battery, what happens to the energy stored in the capacitor?",
      "q_bn": "C ধারকত্বের একটি ধারক V বিভবের একটি ব্যাটারির সাথে সংযুক্ত। ধারকের পাতদুটোর মধ্যে দূরত্ব যদি দ্বিগুণ করা হয় এবং ব্যাটারিতে সংযুক্ত থাকা অবস্থায়, তবে ধারকে সঞ্চিত শক্তির কী হবে?",
      "options": [
        "It remains the same (একই থাকে)",
        "It is doubled (দ্বিগুণ হয়)",
        "It is halved (অর্ধেক হয়)",
        "It becomes one-fourth (এক-চতুর্থাংশ হয়)",
        "It increases four times (চারগুণ বৃদ্ধি পায়)"
      ],
      "answer": 2,
      "why": "সমান্তরাল পাত ধারকের ধারকত্ব \\(C = \\frac{\\epsilon_0 A}{d}\\)। দূরত্ব দ্বিগুণ (\\(d \\to 2d\\)) করলে \\(C' = C/2\\)। ব্যাটারির সাথে সংযুক্ত থাকায় বিভব \\(V\\) ধ্রুব থাকে, আর সঞ্চিত শক্তি \\(U = \\frac{1}{2}CV^2\\)। তাই \\(U' = \\frac{1}{2}\\frac{C}{2}V^2 = \\frac{U}{2}\\) — শক্তি অর্ধেক হয়ে যায়।",
      "verifiedAgainstSolution": true,
      "notes": ""
    },
    {
      "n": 20,
      "q_en": "A small spherical droplet of radius r is divided into n smaller droplets of equal size. If the surface tension of the liquid is S, what is the ratio of the final surface energy to the initial surface energy?",
      "q_bn": "r ব্যাসার্ধের একটি ছোট গোলাকার ফোঁটা n সংখ্যক সমান আকারের ছোট ফোঁটায় বিভক্ত হয়। যদি তরলের পৃষ্ঠটান S হয়, তবে চূড়ান্ত পৃষ্ঠশক্তি এবং প্রাথমিক পৃষ্ঠশক্তির অনুপাত কত?",
      "options": [
        "\\(n^{2/3}\\)",
        "\\(n^{1/3}\\)",
        "\\(n\\)",
        "\\(n^{4/3}\\)",
        "\\(1/n\\)"
      ],
      "answer": 1,
      "why": "আয়তন সংরক্ষণ থেকে \\(\\frac{4}{3}\\pi r^3 = n \\cdot \\frac{4}{3}\\pi r'^3\\), তাই ছোট ফোঁটার ব্যাসার্ধ \\(r' = \\frac{r}{n^{1/3}}\\)। পৃষ্ঠশক্তি \\(U = S \\times\\) ক্ষেত্রফল। প্রাথমিক \\(U_i = S(4\\pi r^2)\\); চূড়ান্ত \\(U_f = nS(4\\pi r'^2) = 4\\pi S n \\cdot \\frac{r^2}{n^{2/3}} = (4\\pi r^2 S)n^{1/3}\\)। তাই \\(\\frac{U_f}{U_i} = n^{1/3}\\)।",
      "verifiedAgainstSolution": true,
      "notes": ""
    }
  ]
},
  "15|D|regional|3": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149584_Cat-D%20Set-4.pdf",
  "questions": [
    {
      "answer": 3,
      "n": 1,
      "notes": "",
      "options": [
        "\\(\\left(A^2 + B^2 + \\frac{AB}{\\sqrt{3}}\\right)^{1/2}\\)",
        "\\(A + B\\)",
        "\\(\\left(A^2 + B^2 + \\sqrt{3}AB\\right)^{1/2}\\)",
        "\\(\\left(A^2 + B^2 + AB\\right)^{1/2}\\)",
        "\\(\\sqrt{A^2 + B^2}\\)"
      ],
      "q_bn": "যদি \\(|\\vec{A} \\times \\vec{B}| = \\sqrt{3} \\vec{A}\\cdot\\vec{B}\\) হয় তাহলে \\(|\\vec{A} + \\vec{B}|\\) এর মান হলো:",
      "q_en": "If \\(|\\vec{A} \\times \\vec{B}| = \\sqrt{3} \\vec{A}\\cdot\\vec{B}\\) then the value of \\(|\\vec{A} + \\vec{B}|\\) is:",
      "verifiedAgainstSolution": true,
      "why": "\\(|\\vec{A} \\times \\vec{B}| = AB\\sin\\theta\\), \\(\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta\\)। শর্ত থেকে \\(\\tan\\theta = \\sqrt{3}\\), অর্থাৎ \\(\\theta = 60^\\circ\\)। তাই \\(|\\vec{A} + \\vec{B}|^2 = A^2 + B^2 + 2AB\\cos 60^\\circ = A^2 + B^2 + AB\\)।"
    },
    {
      "answer": 1,
      "n": 2,
      "notes": "",
      "options": [
        "\\(1/\\sqrt{2}\\)",
        "\\(3/4\\)",
        "\\(1/6\\)",
        "\\(\\sqrt{3}/2\\)",
        "\\(1/2\\)"
      ],
      "q_bn": "ইয়ং-এর দ্বি-চির পরীক্ষায় দুটি চির সমানভাবে আলোকিত। পর্দার একটি বিন্দুতে চির দুইটি থেকে আগত তরঙ্গ দুইটির মধ্যে পথের পার্থক্য হলো \\(\\lambda/6\\) এবং তীব্রতা হলো \\(I\\)। সর্বোচ্চ তীব্রতা \\(I_0\\) হলে, \\(I/I_0\\) এর মান হলো:",
      "q_en": "In Young's double-slit experiment two slits are equally illuminated. The intensity at a point on the screen is given by \\(I\\) where the path difference between the waves coming from the two slits is \\(\\lambda/6\\). If \\(I_0\\) denotes the maximum intensity then \\(I/I_0\\) is equal to:",
      "verifiedAgainstSolution": true,
      "why": "পথ-পার্থক্য \\(\\Delta x\\) হলে দশা-পার্থক্য \\(\\delta = \\frac{2\\pi\\Delta x}{\\lambda} = \\frac{\\pi}{3}\\)। তীব্রতা \\(I = I_0\\cos^2\\frac{\\delta}{2} = I_0\\cos^2\\frac{\\pi}{6} = \\frac{3}{4}I_0\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q3-fig.png",
      "n": 3,
      "notes": "",
      "options": [
        "\\(4\\sqrt{2GM/a}\\)",
        "\\(\\sqrt{8\\sqrt{2}GM/a}\\)",
        "\\(\\sqrt{4GM/a}\\)",
        "\\(\\sqrt{4\\sqrt{2}GM/a}\\)",
        "\\(\\sqrt{2GM/a}\\)"
      ],
      "q_bn": "চারটি সমান ভর (প্রত্যেকের ভর \\(M\\)), \\(a\\) পার্শ্ব-দৈর্ঘ্যের একটি বর্গের চারটি কোণায় স্থাপন করা হয়। বর্গক্ষেত্রের কেন্দ্র O থেকে কোনো বস্তুর মুক্তিবেগ হলো:",
      "q_en": "Four equal masses (each of mass \\(M\\)) are placed at the corners of a square of side \\(a\\). The escape velocity of a body from the center O of the square is:",
      "verifiedAgainstSolution": true,
      "why": "কেন্দ্র থেকে যেকোনো শীর্ষের দূরত্ব \\(r = \\frac{a}{\\sqrt{2}}\\)। চারটি ভরের বিভব যোগ হয়: \\(V_O = -\\frac{4GM}{r} = -\\frac{4\\sqrt{2}GM}{a}\\)। মুক্তির শর্ত \\(\\frac{1}{2}mv_{esc}^2 + mV_O = 0\\) থেকে \\(v_{esc} = \\sqrt{-2V_O} = \\sqrt{\\frac{8\\sqrt{2}GM}{a}}\\)।"
    },
    {
      "answer": 2,
      "n": 4,
      "notes": "",
      "options": [
        "\\(2R\\)",
        "\\(R/2\\)",
        "\\(R/3\\)",
        "\\(R\\)",
        "\\(R/5\\)"
      ],
      "q_bn": "\\(m\\) ভরের একটি কণা \\(M\\) ভরের এবং \\(R\\) ব্যাসার্ধের একটি গ্রহের উপরিভাগ থেকে \\(v = \\sqrt{GM/2R}\\) বেগে উপরের দিকে নিক্ষেপ করা হয়। কণাটি গ্রহের পৃষ্ঠ থেকে উপরের দিকে সর্বোচ্চ যে উচ্চতা অর্জন করে তা হলো:",
      "q_en": "A particle of mass \\(m\\) is fired upwards from the surface of a planet of mass \\(M\\) and radius \\(R\\) with a velocity \\(v = \\sqrt{GM/2R}\\). The maximum height above the planet's surface that the particle attains is:",
      "verifiedAgainstSolution": true,
      "why": "সর্বোচ্চ বিন্দুতে বেগ শূন্য। শক্তির সংরক্ষণ: \\(\\frac{1}{2}mv^2 - \\frac{GMm}{R} = -\\frac{GMm}{r}\\)। \\(v^2 = \\frac{GM}{2R}\\) বসিয়ে \\(r = \\frac{4R}{3}\\), তাই উচ্চতা \\(h = r - R = \\frac{R}{3}\\)।"
    },
    {
      "answer": 1,
      "n": 5,
      "notes": "",
      "options": [
        "zero",
        "\\(\\frac{mv^3}{4\\sqrt{2}g}\\)",
        "\\(\\frac{mv^3}{2g}\\)",
        "\\(m\\sqrt{gh^3}\\)",
        "\\(mvh\\)"
      ],
      "q_bn": "\\(m\\) ভরের একটি কণা অনুভূমিকের সাথে \\(45^\\circ\\) কোণ তৈরি \\(v\\) বেগে নিক্ষেপ করা হয়। কণাটি যখন তার সর্বোচ্চ উচ্চতায় থাকে তখন অভিক্ষেপ বিন্দুর সাপেক্ষে প্রক্ষিপ্ত কণাটির কৌণিক ভরবেগের মান হলো:",
      "q_en": "A particle of mass \\(m\\) is projected with a velocity \\(v\\) making an angle of \\(45^\\circ\\) with the horizontal. The magnitude of the angular momentum of the projectile about the point of projection when the particle is at its maximum height is:",
      "verifiedAgainstSolution": true,
      "why": "সর্বোচ্চ বিন্দুতে অনুভূমিক বেগ \\(v_x = v\\cos 45^\\circ = \\frac{v}{\\sqrt{2}}\\) এবং উচ্চতা \\(h = \\frac{(v\\sin 45^\\circ)^2}{2g} = \\frac{v^2}{4g}\\)। অভিক্ষেপ বিন্দুর সাপেক্ষে কৌণিক ভরবেগ \\(L = m h v_x = \\frac{mv^3}{4\\sqrt{2}g}\\)।"
    },
    {
      "answer": 2,
      "n": 6,
      "notes": "",
      "options": [
        "\\(\\frac{2}{3\\sqrt{2}}\\)",
        "\\(1/2\\)",
        "\\(\\frac{1}{2\\sqrt{2}}\\)",
        "\\(2/3\\)",
        "\\(1/\\sqrt{2}\\)"
      ],
      "q_bn": "একটি তেজস্ক্রিয় নিউক্লাইডের অর্ধায়ু হলো ১০০ ঘণ্টা। আদি সক্রিয়তার যে ভগ্নাংশ যা ১৫০ ঘণ্টা পরে অবশিষ্ট থাকবে তা হলো:",
      "q_en": "The half-life of a radioactive nuclide is 100 hours. The fraction of original activity that will remain after 150 hours would be:",
      "verifiedAgainstSolution": true,
      "why": "অতিবাহিত অর্ধায়ুর সংখ্যা \\(n = \\frac{150}{100} = 1.5\\)। অবশিষ্ট ভগ্নাংশ \\(\\left(\\frac{1}{2}\\right)^n = 2^{-1.5} = \\frac{1}{2\\sqrt{2}}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q7-fig.png",
      "n": 7,
      "notes": "",
      "options": [
        "\\(R/13\\)",
        "\\(5R/52\\)",
        "\\(3R/26\\)",
        "\\(7R/52\\)",
        "\\(2R/13\\)"
      ],
      "q_bn": "চিত্রে দেখানো \\(R\\)-ব্যাসার্ধের একটি সুষম বৃত্তাকার ডিস্ক থেকে \\(R/2\\) ব্যাসার্ধের একটি বৃত্তাকার গর্ত কেটে তৈরি করা হলো। একই সুষম ঘনত্বের \\(R/4\\) ব্যাসার্ধের একটি ছোট ডিস্ক গর্তের ভিতরে দৃঢ়ভাবে সংযুক্ত করা হলো। পুরো সিস্টেমের ভরকেন্দ্র মূলবিন্দু থেকে \\(d\\) দূরত্বে অবস্থিত। \\(d\\) এর মান হলো:",
      "q_en": "A circular hole with radius \\(R/2\\) is carved from a uniform circular disk of radius \\(R\\). A smaller disk with a radius \\(R/4\\) with the same uniform density is then connected rigidly inside the hole, as shown in the figure. The center of mass of the whole system is located at a distance \\(d\\) from the origin. The value of \\(d\\) is:",
      "verifiedAgainstSolution": true,
      "why": "সম্পূর্ণ ডিস্কের ভর \\(M_0\\), গর্তের ভর \\(-M_0/4\\) (কেন্দ্র \\(x = -R/2\\)), ছোট ডিস্কের ভর \\(M_0/16\\) (কেন্দ্র \\(x = -R/4\\), চিত্র অনুযায়ী)। ভরকেন্দ্র $x_{cm} = \\frac{0 - (M_0/4)(-R/2) + (M_0/16)(-R/4)}{M_0 - M_0/4 + M_0/16} = \\frac{R/8 - R/64}{13/16} = \\frac{7R}{52}$ ধনাত্মক চিহ্ন মানে মূলবিন্দুর ডানদিকে।"
    },
    {
      "answer": 2,
      "n": 8,
      "notes": "",
      "options": [
        "\\(1\\ \\mu\\text{F},\\ 8\\ \\mu\\text{F}\\)",
        "\\(2\\ \\mu\\text{F},\\ 7\\ \\mu\\text{F}\\)",
        "\\(6\\ \\mu\\text{F},\\ 3\\ \\mu\\text{F}\\)",
        "\\(5\\ \\mu\\text{F},\\ 4\\ \\mu\\text{F}\\)",
        "\\(8\\ \\mu\\text{F},\\ 6\\ \\mu\\text{F}\\)"
      ],
      "q_bn": "দুটি ধারক \\(C_1\\) এবং \\(C_2\\) সমান্তরালভাবে সংযুক্ত থাকলে তাদের সমতুল্য ধারকত্ব \\(9\\ \\mu\\text{F}\\) এবং তারা শ্রেণিতে সংযুক্ত থাকলে তাদের সমতুল্য ধারকত্ব \\(2\\ \\mu\\text{F}\\) হয়। ধারকদ্বয়ের স্বতন্ত্র ধারকত্ব কি?",
      "q_en": "Two capacitors \\(C_1\\) and \\(C_2\\) are connected in parallel and their combined equivalent capacitance is measured as \\(9\\ \\mu\\text{F}\\). When they are combined in series their equivalent capacitance is \\(2\\ \\mu\\text{F}\\). What are the individual capacitances?",
      "verifiedAgainstSolution": true,
      "why": "সমান্তরালে \\(C_1 + C_2 = 9\\ \\mu\\text{F}\\), শ্রেণিতে \\(\\frac{C_1C_2}{C_1+C_2} = 2\\ \\mu\\text{F}\\) থেকে \\(C_1C_2 = 18\\)। তাই \\(C^2 - 9C + 18 = 0\\), মূল \\(6\\ \\mu\\text{F}\\) ও \\(3\\ \\mu\\text{F}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q9-fig.png",
      "n": 9,
      "notes": "",
      "options": [
        "\\(\\frac{\\omega M}{M+m}\\)",
        "\\(\\frac{\\omega(M-2m)}{M+2m}\\)",
        "\\(\\frac{\\omega(M+2m)}{M}\\)",
        "\\(\\frac{\\omega M}{M+2m}\\)",
        "\\(\\frac{\\omega m}{M+2m}\\)"
      ],
      "q_bn": "\\(M\\) ভরের এবং \\(r\\) ব্যাসার্ধের একটি পাতলা বৃত্তাকার বলয় (রিং) ধ্রুব কৌণিক বেগ \\(\\omega\\)-তে বলয়ের অক্ষের চারপাশে ঘুরছে। দুটি বস্তু, প্রতিটি \\(m\\) ভরের, বলয়ের ব্যাসের বিপরীত প্রান্তে আলতোভাবে সংযুক্ত করা হলো। বলয়টি এখন যে নতুন কৌণিক বেগ \\(\\omega'\\) নিয়ে ঘুরছে তা হলো:",
      "q_en": "A thin circular ring of mass \\(M\\) and radius \\(r\\) is rotating about its axis with a constant angular velocity \\(\\omega\\). Two objects, each of mass \\(m\\), are attached gently to the opposite ends of a diameter of the ring. The ring now rotates with a new angular velocity \\(\\omega'\\) equal to:",
      "verifiedAgainstSolution": true,
      "why": "বাহ্যিক টর্ক নেই, তাই কৌণিক ভরবেগ সংরক্ষিত: \\(I\\omega = I'\\omega'\\)। বলয়ের \\(I = Mr^2\\), দুটি বস্তু যোগে \\(I' = Mr^2 + 2mr^2 = (M+2m)r^2\\)। তাই \\(\\omega' = \\frac{M\\omega}{M+2m}\\)।"
    },
    {
      "answer": 2,
      "n": 10,
      "notes": "",
      "options": [
        "\\(1/\\sqrt{r}\\)",
        "\\(1/r\\)",
        "\\(\\sqrt{r}\\)",
        "\\(r\\)",
        "\\(r^2\\)"
      ],
      "q_bn": "একটি হাইড্রোজেন পরমাণুতে ইলেকট্রনের কৌণিক ভরবেগ নিম্নের কোনটির সমানুপাতিক? (\\(r\\) হলো কক্ষপথের ব্যাসার্ধ।)",
      "q_en": "The angular momentum of the electron in the hydrogen atom is proportional to which of the following? (\\(r\\) is the radius of the orbit)",
      "verifiedAgainstSolution": true,
      "why": "বোর মডেলে কুলম্ব আকর্ষণই কেন্দ্রাভিমুখী বল: \\(\\frac{mv^2}{r} = \\frac{ke^2}{r^2}\\), তাই \\(v \\propto r^{-1/2}\\)। কৌণিক ভরবেগ \\(L = mvr \\propto r\\cdot r^{-1/2} = \\sqrt{r}\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q11-fig.png",
      "n": 11,
      "notes": "প্রশ্নপত্রে অজানা ভরটি ভুল করে m₁ (ইংরেজি অংশে শুধু m) লেখা হয়েছে; আসলে জানতে চাওয়া হয়েছে m₂-এর মান — অফিসিয়াল সমাধানেও বলা হয়েছে 'অজানা ভর m₂ = m₁/3'।",
      "options": [
        "\\(m_1/3\\)",
        "\\(m_1/2\\)",
        "\\(m_1\\)",
        "\\(2m_1\\)",
        "\\(3m_1\\)"
      ],
      "q_bn": "চিত্রে দেখানো \\(m_1\\) ভরের একটি ব্লক একটি দীর্ঘ ঘর্ষণহীন টেবিলে স্থির আছে। টেবিলটি একটি দেয়ালকে স্পর্শ করছে। \\(m_2\\) ভরের একটি ব্লক ২, ব্লক ১ এবং দেয়ালের মধ্যে স্থাপন করা হয়েছে এবং \\(u\\) গতিতে বাম দিকে সরে যাচ্ছে। ব্লক ২ একবার ব্লক ১ এর সাথে এবং একবার দেয়ালের সাথে সংঘর্ষের পরে, উভয় ব্লক একই বেগে গতিশীল হয়। সমস্ত সংঘর্ষ স্থিতিস্থাপক ধরা হলে \\(m_1\\) এর মান হলো:",
      "q_en": "A block of mass \\(m_1\\) is at rest on a long frictionless table that is touching a wall, as shown in the figure. Block 2 of mass \\(m_2\\) is placed between block 1 and the wall and is moving to the left at a speed \\(u\\). After block 2 has collided once with block 1 and once with the wall, both blocks move with the same velocity. Assume all collisions are elastic. The value of \\(m\\) is:",
      "verifiedAgainstSolution": true,
      "why": "বামদিক ধনাত্মক ধরে স্থিতিস্থাপক সংঘর্ষে \\(v_1 = \\frac{2m_2}{m_1+m_2}u\\), \\(v_2 = \\frac{m_2-m_1}{m_1+m_2}u\\)। দেয়ালে ফিরতে \\(m_2 < m_1\\) হতে হবে; দেয়ালে ধাক্কার পর ব্লক ২-এর দ্রুতি \\(\\frac{m_1-m_2}{m_1+m_2}u\\)। দুই ব্লকের বেগ সমান হলে \\(\\frac{m_1-m_2}{m_1+m_2} = \\frac{2m_2}{m_1+m_2}\\), অর্থাৎ \\(m_1 = 3m_2\\), তাই \\(m_2 = \\frac{m_1}{3}\\)।"
    },
    {
      "answer": 1,
      "n": 12,
      "notes": "",
      "options": [
        "\\(2\\)",
        "\\(6\\)",
        "\\(32\\)",
        "\\(16\\)",
        "\\(8\\)"
      ],
      "q_bn": "হাইড্রোজেন পরমাণু ভূমি অবস্থা থেকে প্রধান কোয়ান্টাম সংখ্যা \\(n\\) = ৪ এর উত্তেজিত অবস্থায় আনা হলো। ধরে নাও যে বর্ণালী রেখাগুলো কোনো ক্ষেত্র দ্বারা বিভক্ত হয় না। নিঃসরণ বর্ণালী রেখার সংখ্যা হবে:",
      "q_en": "A hydrogen atom is excited from the ground state to another state with the principal quantum number \\(n\\) equal to 4. Consider that the spectral lines are not split by any fields. The number of spectral lines in the emission spectra will be:",
      "verifiedAgainstSolution": true,
      "why": "\\(n = 4\\) থেকে নিম্ন স্তরে সম্ভাব্য স্থানান্তর: \\(4\\to3\\), \\(4\\to2\\), \\(4\\to1\\), \\(3\\to2\\), \\(3\\to1\\), \\(2\\to1\\) — মোট \\(\\binom{4}{2} = 6\\)টি রেখা।"
    },
    {
      "answer": 1,
      "n": 13,
      "notes": "",
      "options": [
        "\\(4r_E^2 R^2 \\sigma \\frac{T^4}{r^2}\\)",
        "\\(\\pi r_E^2 R^2 \\sigma \\frac{T^4}{r^2}\\)",
        "\\(r_E^2 R^2 \\sigma \\frac{T^4}{4\\pi r^2}\\)",
        "\\(R^2 r^2 \\sigma \\frac{T^4}{r_E^2}\\)",
        "\\(4\\pi r_E^2 \\sigma R^2 \\frac{T^4}{r^2}\\)"
      ],
      "q_bn": "সূর্যকে \\(T\\) তাপমাত্রার এবং \\(R\\) ব্যাসার্ধের একটি গোলাকার বস্তু বলে ধরে নাও। সূর্য থেকে \\(r\\) দূরত্বে অবস্থিত পৃথিবীতে মোট বিকিরিত ক্ষমতা হলো, যেখানে \\(r_E\\) হল পৃথিবীর ব্যাসার্ধ এবং \\(\\sigma\\) হলো স্টিফান-বোলজম্যান ধ্রুবক:",
      "q_en": "Assume the Sun to be a spherical body of radius \\(R\\) at a temperature \\(T\\). The total radiant power incident on the Earth, which is situated a distance \\(r\\) away from the Sun is: (where \\(r_E\\) is the radius of the Earth and \\(\\sigma\\) is the Stefan-Boltzmann constant):",
      "verifiedAgainstSolution": true,
      "why": "সূর্যের মোট বিকিরিত ক্ষমতা \\(P = 4\\pi R^2\\sigma T^4\\)। \\(r\\) দূরত্বে তীব্রতা \\(\\frac{P}{4\\pi r^2} = \\frac{\\sigma T^4 R^2}{r^2}\\)। পৃথিবী তার বৃত্তাকার প্রস্থচ্ছেদ \\(\\pi r_E^2\\) দিয়ে আটকায়, তাই আপতিত ক্ষমতা \\(\\pi r_E^2 R^2\\sigma\\frac{T^4}{r^2}\\)।"
    },
    {
      "answer": 2,
      "n": 14,
      "notes": "",
      "options": [
        "\\((R_1/R_2)^{1/2}\\)",
        "\\(R_2/R_1\\)",
        "\\((R_1/R_2)^2\\)",
        "\\(R_1/R_2\\)",
        "\\(\\sqrt{R_2/R_1}\\)"
      ],
      "q_bn": "সমান চার্জযুক্ত দুটি কণা \\(X\\) এবং \\(Y\\) একই বিভব পার্থক্যের মাধ্যমে ত্বরিত হওয়ার পর একটি অভিন্ন চৌম্বক ক্ষেত্রের অঞ্চলে প্রবেশ করে এবং যথাক্রমে \\(R_1\\) এবং \\(R_2\\) ব্যাসার্ধের বৃত্তাকার পথে চলে। \\(X\\) এবং \\(Y\\) এর ভরের অনুপাত হলো :",
      "q_en": "Two particles \\(X\\) and \\(Y\\) having equal charges after being accelerated through the same potential difference, enter a region of uniform magnetic field. They describe circular paths of radii \\(R_1\\) and \\(R_2\\), respectively. The ratio of the mass of \\(X\\) to that of \\(Y\\) is:",
      "verifiedAgainstSolution": true,
      "why": "ত্বরণে অর্জিত গতিশক্তি \\(qV = \\frac{1}{2}mv^2\\), চৌম্বক ক্ষেত্রে \\(R = \\frac{mv}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}\\)। একই \\(V\\), \\(B\\) ও আধানে \\(R^2 \\propto m\\), তাই \\(\\frac{m_X}{m_Y} = \\left(\\frac{R_1}{R_2}\\right)^2\\)।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q15-fig.png",
      "n": 15,
      "notes": "",
      "options": [
        "\\(\\rho V - M\\)",
        "\\(\\sqrt{\\rho VM} - M\\)",
        "\\(M^2/\\rho V - M\\)",
        "\\(M^2/\\rho V\\)",
        "\\(\\frac{(\\rho V)^2}{M} - M\\)"
      ],
      "q_bn": "\\(M\\) ভরের এবং \\(V\\) আয়তনের একটি জাহাজ \\(\\rho\\) ঘনত্বের পানিতে ভাসমান। জাহাজের ঘনত্ব সুষম ধরে নাও। জাহাজের প্রস্থচ্ছেদ আয়তক্ষেত্রাকার। জাহাজটিকে উল্টে যাওয়া থেকে রক্ষা করার জন্য, জাহাজের নীচে \\(m\\) ভরের একটি পাতলা স্তর স্থাপন করা হয়। \\(m\\) এর সর্বনিম্ন মান কত?",
      "q_en": "Consider a ship of mass \\(M\\) and volume \\(V\\) floating in water of density \\(\\rho\\). Assume its density is uniform and its horizontal and vertical cross sections are rectangular. To prevent the ship from overturning, a thin layer of mass \\(m\\) is placed at the bottom floor of the ship. What is the minimum value of \\(m\\)?",
      "verifiedAgainstSolution": true,
      "why": "ভিত্তির ক্ষেত্রফল \\(A\\), উচ্চতা \\(H\\) হলে \\(V = AH\\)। নিমজ্জিত গভীরতা \\(d = \\frac{M+m}{\\rho A}\\), প্লবতা কেন্দ্র তলা থেকে \\(d/2\\) উচ্চতায়। যৌথ ভরকেন্দ্র \\(z_{cm} = \\frac{MH}{2(M+m)}\\)। না-উল্টানোর সীমায় \\(z_{cm} \\le d/2\\) থেকে \\((M+m)^2 \\ge \\rho VM\\), অর্থাৎ \\(m_{min} = \\sqrt{\\rho VM} - M\\)।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q16-fig.png",
      "n": 16,
      "notes": "",
      "options": [
        "\\(\\frac{\\mu_0 I}{24}\\frac{b-a}{ab}\\)",
        "\\(\\frac{\\mu_0 I}{4\\pi}\\frac{b-a}{ab}\\)",
        "\\(\\frac{\\mu_0 I}{\\pi ab}\\left[2(b-a) + \\frac{\\pi(a+b)}{3}\\right]\\)",
        "\\(\\frac{\\mu_0 I}{4\\pi}\\frac{b-a}{2ab}\\)",
        "\\(\\frac{\\mu_0 I}{4\\pi}\\frac{b-a}{(b+a)^2}\\)"
      ],
      "q_bn": "চিত্রে দেখানো \\(ABCD\\) লুপে তড়িৎ প্রবাহ \\(I\\) এর জন্য মূলবিন্দু \\(O\\)-তে চৌম্বক ক্ষেত্র (\\(B\\)) এর মান হলো:",
      "q_en": "The magnitude of the magnetic field (\\(B\\)) due to the current \\(I\\) in the loop \\(ABCD\\) at the origin \\(O\\) as shown in the figure is:",
      "verifiedAgainstSolution": true,
      "why": "সরল অংশ \\(AB\\) ও \\(CD\\) ব্যাসার্ধ বরাবর, তাই \\(O\\)-তে তাদের ক্ষেত্র শূন্য। বৃত্তচাপের কেন্দ্রে ক্ষেত্র \\(B = \\frac{\\mu_0 I\\theta}{4\\pi r}\\), কেন্দ্রীয় কোণ \\(\\theta = \\frac{\\pi}{6}\\), দুই চাপের প্রবাহ বিপরীত দিকে: $B = \\frac{\\mu_0 I}{4\\pi}\\cdot\\frac{\\pi}{6}\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = \\frac{\\mu_0 I}{24}\\frac{b-a}{ab}$"
    },
    {
      "answer": 4,
      "n": 17,
      "notes": "",
      "options": [
        "\\(\\sqrt{2}(E_0 I_0)\\)",
        "\\(E_0 I_0/\\sqrt{2}\\)",
        "\\(E_0 I_0\\)",
        "\\(E_0 I_0/2\\)",
        "zero"
      ],
      "q_bn": "একটি AC বর্তনীতে প্রযুক্ত ভোল্টেজ হলো \\(E = E_0 \\sin \\omega t\\)। বর্তনীতে প্রাপ্ত তড়িৎ প্রবাহ হলো \\(I = I_0 \\sin(\\omega t - \\pi/2)\\)। বর্তনীতে ব্যয় হওয়া গড় ক্ষমতা হলো :",
      "q_en": "In an AC circuit, the voltage applied is \\(E = E_0 \\sin \\omega t\\). The resulting current in the circuit is \\(I = I_0 \\sin(\\omega t - \\pi/2)\\). The average power consumption in the circuit is:",
      "verifiedAgainstSolution": true,
      "why": "দশা-পার্থক্য \\(\\phi = \\frac{\\pi}{2}\\)। গড় ক্ষমতা \\(P_{avg} = V_{rms}I_{rms}\\cos\\phi = \\frac{E_0I_0}{2}\\cos\\frac{\\pi}{2} = 0\\)।"
    },
    {
      "answer": 4,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q18-fig.png",
      "n": 18,
      "notes": "",
      "options": [
        "\\(\\frac{5}{2}R + 2r\\)",
        "\\(2(R+r)\\)",
        "\\(2r + 4R\\)",
        "\\(\\frac{8R(R+r)}{3R+r}\\)",
        "\\(\\frac{2Rr}{R+r}\\)"
      ],
      "q_bn": "চিত্রে দেখানো বৈদ্যুতিক বর্তনীতে \\(P\\) এবং \\(Q\\) বিন্দুর মধ্যে তুল্যরোধ হলো:",
      "q_en": "The effective resistance between points \\(P\\) and \\(Q\\) of the electrical circuit shown in the figure is:",
      "verifiedAgainstSolution": true,
      "why": "বাম-ডান প্রতিসাম্যের কারণে উল্লম্ব অক্ষের তিনটি নোডের বিভব \\((V_P+V_Q)/2\\), তাই উল্লম্ব \\(2R\\) রোধগুলো দিয়ে কোনো প্রবাহ যায় না। বাম পাশে \\(r\\), \\(2R\\), \\(2R\\) সমান্তরাল: \\(R_{left} = r \\parallel 2R \\parallel 2R = \\frac{Rr}{R+r}\\)। ডান পাশও একই, শ্রেণিতে: \\(R_{PQ} = \\frac{2Rr}{R+r}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15d-regional-set4-q19-fig.png",
      "n": 19,
      "notes": "",
      "options": [
        "\\(10\\ \\text{cm}\\)",
        "\\(15\\ \\text{cm}\\)",
        "\\(20\\ \\text{cm}\\)",
        "\\(30\\ \\text{cm}\\)",
        "\\(40\\ \\text{cm}\\)"
      ],
      "q_bn": "একটি গোলাকার সমতল-উত্তল লেন্সের ব্যাস ৬ সেমি এবং কেন্দ্রে পুরুত্ব ৩ মিমি। যদি লেন্সের উপাদানে আলোর গতি \\(2 \\times 10^8\\) m/s হয়, তাহলে লেন্সের ফোকাল দৈর্ঘ্য হলো: \\(c = 3 \\times 10^8\\) m/s",
      "q_en": "The diameter of a spherical plano-convex lens is 6 cm and the thickness at the center is 3 mm. If the speed of light in the material of the lens is \\(2 \\times 10^8\\) m/s, then the focal length of the lens is (\\(c = 3 \\times 10^8\\) m/s):",
      "verifiedAgainstSolution": true,
      "why": "উত্তল পৃষ্ঠের অর্ধ-জ্যা \\(h = 3\\) cm, সাজিটা \\(s = 3\\) mm = 0.3 cm। \\(h^2 + (R-s)^2 = R^2\\) থেকে \\(R = \\frac{h^2+s^2}{2s} = 15.15\\) cm। প্রতিসরাঙ্ক \\(n = \\frac{c}{v} = 1.5\\)। লেন্সমেকার সূত্রে \\(\\frac{1}{f} = \\frac{n-1}{R}\\), তাই \\(f = \\frac{15.15}{0.5} \\approx 30\\) cm।"
    },
    {
      "answer": 1,
      "n": 20,
      "notes": "",
      "options": [
        "\\(c\\frac{\\Delta m}{M+\\Delta m}\\)",
        "\\(c\\sqrt{\\frac{2\\Delta m}{M}}\\)",
        "\\(c\\sqrt{\\frac{\\Delta m}{M}}\\)",
        "\\(c\\sqrt{\\frac{\\Delta m}{M+\\Delta m}}\\)",
        "\\(c\\frac{2\\Delta m}{M}\\)"
      ],
      "q_bn": "\\(M + \\Delta m\\) ভরের একটি নিউক্লিয়াস স্থির অবস্থায় আছে। এটি \\(M/2\\) সমান ভরের দুটি বিভাজিত নিউক্লিয়াসে পরিণত হয়। মুক্ত স্থানে আলোর গতিবেগ \\(c\\) হলে বিভাজিত নিউক্লিয়াসদ্বয়ের বেগ হলো:",
      "q_en": "A nucleus of mass \\(M + \\Delta m\\) is at rest and decays into two daughter nuclei of equal mass \\(M/2\\). The speed of light in free space is \\(c\\). The speed of a daughter nuclei is:",
      "verifiedAgainstSolution": true,
      "why": "ভর-ত্রুটির মুক্ত শক্তি \\(\\Delta m c^2\\) দুই কন্যার মোট গতিশক্তিতে রূপান্তরিত হয়: \\(\\Delta m c^2 = 2\\times\\frac{1}{2}\\left(\\frac{M}{2}\\right)v^2 = \\frac{Mv^2}{2}\\)। তাই \\(v = c\\sqrt{\\frac{2\\Delta m}{M}}\\)।"
    }
  ],
  "set": "bdpho-15d-regional-set4",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244336_Set-4%20Details%20Solution%202025-Cat-D.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Sylhet regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 answers verified against the solution PDF and independently re-solved. Q3 (four masses at square corners), Q7 (disk with hole and small disk), Q9 (rotating ring with two masses), Q11 (blocks and wall), Q15 (ship with ballast layer), Q16 (current loop ABCD), Q18 (resistor network) and Q19 (plano-convex lens) have figures cropped from the question PDF at 300 DPI. All questions have 5 options (A-E). Q11: the printed question mislabels the unknown mass as m1 (English prints bare m); the intended unknown is m2 and the official solution confirms m2 = m1/3.",
  "title": "15th BdPhO (2025) — Category D, Regional Round, Question Set 4"
},
  "15|D|regional|5": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149631_Cat-D%20Set-6.pdf",
  "questions": [
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15d-regional-set6-q1-fig.png",
      "n": 1,
      "notes": "প্রশ্নপত্রের বাংলা বাক্যে 'অভিলম্বের সাথে সাথে' ছাপা হয়েছে (একটি 'সাথে' অতিরিক্ত); যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(40.3^\\circ\\)",
        "\\(49.7^\\circ\\)",
        "\\(30.3^\\circ\\)",
        "\\(26.4^\\circ\\)",
        "\\(13.6^\\circ\\)"
      ],
      "q_bn": "চিত্রে দেখানো একটি ত্রিকোণাকার কাচের প্রিজম (n = 1.6) একটি তরলে (n = 1.1) নিমজ্জিত করা আছে। একটি পাতলা আলোক রশ্মি AB মুখের উপর আপতিত যা অভিলম্বের সাথে সাথে \\(20^\\circ\\) কোণ তৈরি করে। AC মুখ থেকে নির্গত রশ্মি AC পৃষ্ঠের সাথে যে কোণ \\(\\phi\\) তৈরি করে তা হলো :)",
      "q_en": "A triangular glass prism (n = 1.6) is immersed in a liquid (n = 1.1) as shown in the figure. A thin ray of light is incident as shown on face AB making an angle of \\(20^\\circ\\) with the normal. The angle \\(\\phi\\) that the ray emerging from AC makes with the surface AC is:",
      "verifiedAgainstSolution": true,
      "why": "প্রিজমের শীর্ষকোণ \\(A = 40^\\circ\\), তাই প্রথম পৃষ্ঠে স্নেলের সূত্র থেকে \\(\\sin r_1 = \\frac{1.1 \\sin 20^\\circ}{1.6} \\approx 0.2351\\), অর্থাৎ \\(r_1 \\approx 13.6^\\circ\\)। ভেতরে \\(r_2 = A - r_1 = 26.4^\\circ\\)। AC তলে \\(1.6 \\sin 26.4^\\circ = 1.1 \\sin e\\) থেকে \\(e \\approx 40.3^\\circ\\) (অভিলম্বের সাথে)। পৃষ্ঠের সাথে কোণ \\(\\phi = 90^\\circ - e = 49.7^\\circ\\)।"
    },
    {
      "answer": 0,
      "n": 2,
      "notes": "",
      "options": [
        "\\(mg/\\alpha\\)",
        "\\(v_B/2\\)",
        "\\(gT^2\\alpha/m\\)",
        "\\(gT\\)",
        "\\(g\\sqrt{m/\\alpha}\\)"
      ],
      "q_bn": "একটি রকেটের প্রাথমিক ভর \\(m\\) এবং জ্বালানি পোড়ানোর হার \\(\\alpha = -dm/dt\\)। এটি একটি সময় \\(T\\) পরে তার জ্বালানি পুড়িয়ে ফেলে এবং একটি চূড়ান্ত পোড়ানোর বেগ \\(v_B\\) অর্জন করে। রকেটের জ্বালানি পোড়ানোর পরপরই রকেটটি উপরের দিকে যে সর্বনিম্ন বেগ অর্জন করে তা হলো :)",
      "q_en": "A rocket has an initial mass of \\(m\\) and a burn rate of \\(\\alpha = -dm/dt\\). It burns out its fuel after a time \\(T\\) attaining a burn-out velocity \\(v_B\\). The minimum exhaust velocity that will allow the rocket to just lift off immediately after firing is:",
      "verifiedAgainstSolution": true,
      "why": "জ্বালানি নির্গমনের হার \\(\\alpha\\) ও নির্গমন বেগ \\(v_e\\) হলে থ্রাস্ট \\(F = \\alpha v_e\\)। উড্ডয়নের সীমায় থ্রাস্ট ওজনের সমান: \\(\\alpha v_e = mg\\), তাই \\(v_e = \\frac{mg}{\\alpha}\\)। জ্বালানি শেষের সময় বা বার্ন-আউট বেগের প্রয়োজন নেই।"
    },
    {
      "answer": 1,
      "n": 3,
      "notes": "",
      "options": [
        "\\(\\eta/2\\)",
        "\\(\\eta\\)",
        "\\(\\eta/3\\)",
        "\\(2\\eta\\)",
        "\\(4\\eta\\)"
      ],
      "q_bn": "\\(T_1\\) এবং \\(T_2\\) তাপমাত্রার মধ্যে কাজ করা একটি আদর্শ তাপ ইঞ্জিনের দক্ষতা \\(\\eta\\)। উৎস এবং সিঙ্কের তাপমাত্রা দ্বিগুণ করলে নতুন দক্ষতা হবে:)",
      "q_en": "An ideal heat engine working between temperatures \\(T_1\\) and \\(T_2\\) has an efficiency \\(\\eta\\). The new efficiency if both the source and sink temperature are doubled, will be:",
      "verifiedAgainstSolution": true,
      "why": "কার্নো দক্ষতা \\(\\eta = 1 - \\frac{T_2}{T_1}\\)। উভয় তাপমাত্রা দ্বিগুণ করলে অনুপাত অপরিবর্তিত থাকে: \\(\\eta' = 1 - \\frac{2T_2}{2T_1} = \\eta\\)।"
    },
    {
      "answer": 1,
      "n": 4,
      "notes": "",
      "options": [
        "\\(\\sqrt{E} = |\\sqrt{E_1} - \\sqrt{E_2}|\\)",
        "\\(\\sqrt{E} = \\sqrt{E_1} + \\sqrt{E_2}\\)",
        "\\(E = E_1 + E_2\\)",
        "\\(E^2 = E_1^2 + E_2^2\\)",
        "\\(E = |E_1 - E_2|\\)"
      ],
      "q_bn": "একটি বস্তু সরল ছন্দিত গতি সম্পাদন করছে। এর সরণ \\(x\\) এ এর বিভবশক্তি \\(E_1\\) এবং সরণ \\(y\\) এ এর বিভবশক্তি \\(E_2\\)। সরণ \\((x + y)\\) এ এর বিভবশক্তি \\(E\\) হলে \\(E\\) নিম্নলিখিত কোন সম্পর্ক দ্বারা নির্ধারিত হয়?)",
      "q_en": "A body is executing simple harmonic motion. At a displacement \\(x\\) its potential energy is \\(E_1\\) and at a displacement \\(y\\) its potential energy is \\(E_2\\). The potential energy \\(E\\) at displacement \\((x + y)\\) is given by the relation:",
      "verifiedAgainstSolution": true,
      "why": "সরল ছন্দিত গতিতে \\(U = \\frac{1}{2}kx^2\\), তাই \\(\\sqrt{E_1} = \\sqrt{\\frac{k}{2}}x\\) ও \\(\\sqrt{E_2} = \\sqrt{\\frac{k}{2}}y\\)। সরণ \\((x+y)\\)-এ \\(\\sqrt{E} = \\sqrt{\\frac{k}{2}}(x+y) = \\sqrt{E_1} + \\sqrt{E_2}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15d-regional-set6-q5-fig.png",
      "n": 5,
      "notes": "",
      "options": [
        "\\(\\frac{\\mu_0}{4\\pi} \\frac{M}{d^3}\\)",
        "\\(\\frac{\\mu_0}{4\\pi} \\frac{\\sqrt{2}M}{d^3}\\)",
        "\\(\\frac{\\mu_0}{4\\pi} \\frac{2\\sqrt{2}M}{d^3}\\)",
        "\\(\\frac{\\mu_0}{4\\pi} \\frac{2M}{d^3}\\)",
        "\\(\\frac{\\mu_0}{4\\pi} \\frac{M}{2d^3}\\)"
      ],
      "q_bn": "সমান দ্বিমেরু ভ্রামক \\(M\\) বিশিষ্ট দুটি ছোট চুম্বক তাদের কেন্দ্রে লম্বভাবে সংযুক্ত করা হয়েছে। সমকোণের দ্বিখণ্ডকের উপর কেন্দ্র থেকে \\(d\\) দূরত্বে চৌম্বক ক্ষেত্রের মান হলো :)",
      "q_en": "Two short magnets of equal dipole moments \\(M\\) are fastened perpendicularly at their center. The magnitude of the magnetic field at a distance \\(d\\) from the center on the bisector of the right angle is:",
      "verifiedAgainstSolution": true,
      "why": "দ্বিখণ্ডকের উপর বিন্দুটি প্রতিটি চুম্বকের অক্ষের সাথে \\(\\theta = 45^\\circ\\) কোণে। প্রতিটির অরীয় উপাংশ \\(B_r = \\frac{\\mu_0}{4\\pi}\\frac{2M \\cos 45^\\circ}{d^3}\\) একই দিকে যোগ হয়: \\(B_{r,\\text{total}} = \\frac{\\mu_0}{4\\pi}\\frac{2\\sqrt{2}M}{d^3}\\)। স্পর্শকীয় উপাংশ দুটি বিপরীতমুখী হয়ে বাতিল হয়।"
    },
    {
      "answer": 3,
      "n": 6,
      "notes": "দ্বিতীয় বিকল্পটি প্রশ্নপত্রে '1 N and 1N' ছাপা হয়েছে (দ্বিতীয় 1N-এ ফাঁকা নেই); যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "2 N and 2 N",
        "1 N and 1N",
        "1 N and 3 N",
        "1 N and 4 N",
        "2 N and 1 N"
      ],
      "q_bn": "নিম্নলিখিত বলগুলির কোন জোড়া কখনই 2N এর লব্ধি বল তৈরি করবে না?)",
      "q_en": "Which pair of the following forces will never give a resultant force of 2 N?",
      "verifiedAgainstSolution": true,
      "why": "দুটি বলের লব্ধির মান \\(|F_1 - F_2| \\le R \\le F_1 + F_2\\) সীমার মধ্যে থাকে। (A) 0–4 N, (B) 0–2 N, (C) 2–4 N, (E) 1–3 N — সবগুলোতেই 2 N আছে। কিন্তু (D) 1 N ও 4 N-এর ক্ষেত্রে \\(3 \\le R \\le 5\\) N, তাই 2 N কখনো পাওয়া যায় না।"
    },
    {
      "answer": 2,
      "n": 7,
      "notes": "",
      "options": [
        "\\(\\sigma_i \\propto R_i\\)",
        "\\(\\sigma_i \\propto R_i^2\\)",
        "\\(\\sigma_i \\propto 1/R_i\\)",
        "\\(\\sigma_i \\propto 1/R_i^2\\)",
        "\\(\\sigma_i \\ln R_i\\)"
      ],
      "q_bn": "\\(R_1\\) এবং \\(R_2\\) ব্যাসার্ধের দুটি গোলাকার পরিবাহীতে যথাক্রমে চার্জ \\(Q_1\\) এবং \\(Q_2\\) আছে। তাদের সংস্পর্শে আনা হয় এবং পৃথক করা হয়। দুটি গোলকের পৃষ্ঠের চার্জ ঘনত্ব \\(\\sigma_i, i = 1,2\\) পরিবর্তিত হয় :)",
      "q_en": "Two spherical conductors of radii \\(R_1\\) and \\(R_2\\) and charges \\(Q_1\\) and \\(Q_2\\), respectively, are brought in contact and separated. The surface charge densities \\(\\sigma_i, i = 1,2\\) on the two spheres vary as:",
      "verifiedAgainstSolution": true,
      "why": "সংস্পর্শের পর দুটি পরিবাহীর বিভব সমান হয়। \\(V_i = \\frac{kQ_i}{R_i}\\) ও \\(Q_i = 4\\pi R_i^2 \\sigma_i\\) থেকে \\(V_i = \\frac{\\sigma_i R_i}{\\epsilon_0}\\)। বিভব একই বলে \\(\\sigma_i = \\frac{\\epsilon_0 V}{R_i}\\), অর্থাৎ \\(\\sigma_i \\propto \\frac{1}{R_i}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15d-regional-set6-q8-fig.png",
      "n": 8,
      "notes": "",
      "options": [
        "\\(1\\ \\text{atm}\\)",
        "\\(\\frac{4}{5}\\ \\text{atm}\\)",
        "\\(\\frac{4}{3}\\ \\text{atm}\\)",
        "\\(\\frac{3}{4}\\ \\text{atm}\\)",
        "\\(\\frac{3}{2}\\ \\text{atm}\\)"
      ],
      "q_bn": "সমান আয়তনের দুটি গোলাকার পাত্র একটি সরু নল দ্বারা সংযুক্ত। যন্ত্রটিতে এক বায়ুমণ্ডল এর চাপে এবং 300K তাপমাত্রায় একটি আদর্শ গ্যাস রয়েছে। এখন যদি একটি পাত্রকে 600K স্থির তাপমাত্রার স্নানে এবং অন্যটিকে 300K স্থির তাপমাত্রার স্নানে ডুবানো হয়, তাহলে সাধারণ চাপ হবে:)",
      "q_en": "Two spherical vessel of equal volume, are connected by a narrow tube. The apparatus contains an ideal gas at one atmosphere and 300K. Now if one vessel is immersed in a bath of constant temperature 600K and the other in a bath of constant temperature 300K. Then the common pressure will be:",
      "verifiedAgainstSolution": true,
      "why": "প্রতিটি পাত্রের আয়তন \\(V\\) ধরলে মোট মোল সংখ্যা অপরিবর্তিত: শুরুতে \\(n = \\frac{2P_0 V}{R(300)}\\), শেষে \\(n = \\frac{PV}{R(600)} + \\frac{PV}{R(300)}\\)। সমান করলে \\(\\frac{2P_0}{300} = P\\left(\\frac{1}{600} + \\frac{1}{300}\\right) = \\frac{3P}{600}\\), তাই \\(P = \\frac{4}{3}P_0 = \\frac{4}{3}\\) atm।"
    },
    {
      "answer": 1,
      "fig": "olympiads-figs/bdpho-15d-regional-set6-q9-fig.png",
      "n": 9,
      "notes": "",
      "options": [
        "Greater deviation (বৃহত্তর বিচ্যুতি)",
        "Same deviation (একই বিচ্যুতি)",
        "No deviation (কোনো বিচ্যুতি নেই)",
        "Less deviation (কম বিচ্যুতি)",
        "Total internal reflection (পূর্ণ অভ্যন্তরীণ প্রতিফলন)"
      ],
      "q_bn": "একটি সমবাহু প্রিজম P-তে একটি নির্দিষ্ট আলোক রশ্মির ন্যূনতম বিচ্যুতি হয়। চিত্রে দেখানো ভাবে একই আকৃতি এবং উপাদানের অতিরিক্ত দুটি প্রিজম Q এবং R কে P-তে যুক্ত করা হয়েছে। রশ্মিটির ক্ষেত্রে যা হবে :)",
      "q_en": "A given ray of light suffers minimum deviation in an equilateral prism P. Additional prisms Q and R of identical shape and material are now joined to P as shown in the figure. The ray will suffer:",
      "verifiedAgainstSolution": true,
      "why": "P, Q ও R একই উপাদানের হওয়ায় তাদের প্রতিসরাঙ্ক সমান; তাই যুক্ত প্রিজমগুলোর মধ্যবর্তী তলে রশ্মির প্রতিসরণ হয় না — যৌগিক ব্যবস্থাটি আলোকীয়ভাবে একটিই বস্তু। বাইরের দুই তল মূল প্রিজম P-এর সংশ্লিষ্ট তলের সমান্তরাল, তাই আপতন ও নির্গমনের কোণ আগের মতোই থাকে এবং ন্যূনতম বিচ্যুতিও একই থাকে।"
    },
    {
      "answer": 1,
      "n": 10,
      "notes": "",
      "options": [
        "8 fermi",
        "6 fermi",
        "5 fermi",
        "4 fermi",
        "9 fermi"
      ],
      "q_bn": "যদি \\(^{27}_{13}\\mathrm{Al}\\) নিউক্লিয়াস এর ব্যাসার্ধ ৩.৬ ফার্মি হয়, তাহলে \\(^{125}_{52}\\mathrm{Te}\\) এর ব্যাসার্ধ প্রায় সমান:)",
      "q_en": "If the radius of \\(^{27}_{13}\\mathrm{Al}\\) nucleus is estimated at 3.6 fermi then the radius of \\(^{125}_{52}\\mathrm{Te}\\) is nearly equal to:",
      "verifiedAgainstSolution": true,
      "why": "নিউক্লিয়াসের ব্যাসার্ধ \\(R = r_0 A^{1/3}\\)। অনুপাত নিলে \\(R_{\\text{Te}} = 3.6\\left(\\frac{125}{27}\\right)^{1/3} = 3.6 \\times \\frac{5}{3} = 6.0\\) fm।"
    },
    {
      "answer": 3,
      "n": 11,
      "notes": "",
      "options": [
        "\\(1/n\\)",
        "\\(1/n^2\\)",
        "\\(1/n^{3/2}\\)",
        "\\(1/n^3\\)",
        "\\(1/n^4\\)"
      ],
      "q_bn": "একটি হাইড্রোজেন পরমাণুতে, ইলেকট্রন প্রধান কোয়ান্টাম সংখ্যা \\(n\\) এর একটি স্তর থেকে প্রধান কোয়ান্টাম সংখ্যা \\(n - 1\\) এর অন্য স্তরে স্থানান্তর হয়, যেখানে \\(n \\gg 1\\)। নির্গত বিকিরণের কম্পাঙ্ক যার সমানুপাতিক তা হলো:)",
      "q_en": "In a hydrogen atom, the electron makes a transition from a level with principal quantum number \\(n\\) to another level with principal quantum number \\(n - 1\\), with \\(n \\gg 1\\). The frequency of the emitted radiation is proportional to:",
      "verifiedAgainstSolution": true,
      "why": "হাইড্রোজেনের \\(n\\)-তম স্তর \\(E_n = -13.6/n^2\\) eV। \\(n\\) থেকে \\(n-1\\) স্তরে আসায় \\(\\Delta E = 13.6\\left[\\frac{1}{(n-1)^2} - \\frac{1}{n^2}\\right] = 13.6\\frac{2n-1}{n^2(n-1)^2}\\)। \\(n \\gg 1\\) হলে \\(\\Delta E \\approx \\frac{27.2}{n^3}\\) eV, আর \\(hf = \\Delta E\\) বলে \\(f \\propto \\frac{1}{n^3}\\)।"
    },
    {
      "answer": 2,
      "n": 12,
      "notes": "",
      "options": [
        "\\(r\\omega_0/4\\)",
        "\\(r\\omega_0/3\\)",
        "\\(r\\omega_0/2\\)",
        "\\(r\\omega_0\\)",
        "\\(2r\\omega_0\\)"
      ],
      "q_bn": "একটি রুক্ষ আনুভূমিক পৃষ্ঠের উপর \\(r\\) ব্যাসার্ধ এবং \\(m\\) ভর বিশিষ্ট একটি হুপ স্থাপন করা হয়, যার কৌণিক বেগ \\(\\omega_0\\)। হুপের কেন্দ্রের প্রাথমিক বেগ শূন্য। হুপের কেন্দ্রের বেগ যখন এটি পিছলে যাওয়া বন্ধ করে দেয় তখন)",
      "q_en": "A hoop of radius \\(r\\) and mass \\(m\\) rotating with an angular velocity \\(\\omega_0\\) is placed on a rough horizontal surface. The initial velocity of the center of the hoop is zero. The velocity of the center of the hoop when it ceases to slip is:",
      "verifiedAgainstSolution": true,
      "why": "পিছলানোর সময় ঘর্ষণ বলের ইমপালস \\(J\\) ধরলে কেন্দ্রের ভরবেগ \\(J = mv\\) এবং ঘূর্ণন কমে \\(Jr = I(\\omega_0 - \\omega)\\), যেখানে হুপের \\(I = mr^2\\)। পিছলানো বন্ধ হলে \\(v = r\\omega\\)। তাই \\(mr^2\\omega = mr^2(\\omega_0 - \\omega)\\) থেকে \\(\\omega = \\omega_0/2\\), অর্থাৎ \\(v = \\frac{r\\omega_0}{2}\\)।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15d-regional-set6-q13-fig.png",
      "n": 13,
      "notes": "",
      "options": [
        "\\(\\sqrt{\\frac{mg \\sin(\\theta)}{ML}}\\)",
        "\\(\\sqrt{\\frac{g \\sin(\\theta)}{L}}\\)",
        "\\(\\sqrt{\\frac{Mg}{mL}}\\)",
        "\\(\\sqrt{\\frac{mg}{ML}}\\)",
        "\\(\\sqrt{\\frac{g}{L}}\\)"
      ],
      "q_bn": "চিত্রে দেখানো হয়েছে যে, একটি মসৃণ নলের মধ্য দিয়ে যাওয়া একটি সুতার দুই প্রান্তে একটি বৃহৎ ভর \\(M\\) এবং একটি ছোট ভর \\(m\\) ঝুলছে। ভর \\(m\\) একটি অনুভূমিক সমতলে বৃত্তাকার পথে ঘুরে বেড়ায়। ভর \\(m\\) থেকে নলের শীর্ষ পর্যন্ত সুতার দৈর্ঘ্য \\(L\\), এবং \\(\\theta\\) হল উল্লম্বের সাথে এই সুতার মধ্যবর্তী কোণ। ভর \\(m\\) এর ঘূর্ণনের কৌণিক কম্পাঙ্ক যাতে ভর \\(M\\) স্থির থাকে তা হলো:)",
      "q_en": "A large mass \\(M\\) and a small mass \\(m\\) hung at the two ends of a string that passes through a smooth tube as shown in the figure. The mass \\(m\\) moves around in a circular path in a horizontal plane. The length of the string from the mass \\(m\\) to the top of the tube is \\(L\\), and \\(\\theta\\) is the angle this length makes with the vertical. The angular frequency of rotation of the mass m such that the mass \\(M\\) remains stationary is:",
      "verifiedAgainstSolution": true,
      "why": "ভর \\(M\\) স্থির থাকায় টান \\(T = Mg\\)। ভর \\(m\\) অনুভূমিক বৃত্তে চলে, যার ব্যাসার্ধ \\(L \\sin\\theta\\)। টানের অনুভূমিক উপাংশ কেন্দ্রমুখী বল দেয়: \\(T \\sin\\theta = m\\omega^2 (L \\sin\\theta)\\)। \\(\\sin\\theta\\) কাটাকাটি করে \\(T = m\\omega^2 L\\), তাই \\(Mg = m\\omega^2 L\\) থেকে \\(\\omega = \\sqrt{\\frac{Mg}{mL}}\\)।"
    },
    {
      "answer": 1,
      "n": 14,
      "notes": "",
      "options": [
        "The time for which light falls on the metal (ধাতুর উপর আলো কত সময় ধরে পড়ে)",
        "Momentum of the incident light (আপতিত আলোর ভরবেগ)",
        "Intensity of the incident light (আপতিত আলোর তীব্রতা)",
        "Velocity of the incident light (আপতিত আলোর বেগ)",
        "Phase of the incident light (আপতিত আলোর দশা)"
      ],
      "q_bn": "যখন আলো ধাতব পৃষ্ঠের উপর পড়ে, তখন নির্গত আলোক-ইলেকট্রনের সর্বাধিক গতিশক্তি যার উপর নির্ভর করে:)",
      "q_en": "When light falls on a metal surface, the maximum kinetic energy of the emitted photo-electrons depends upon:",
      "verifiedAgainstSolution": true,
      "why": "আইনস্টাইনের আলোক-তড়িৎ সমীকরণ \\(K_{\\text{max}} = hf - \\phi\\)। ফোটনের ভরবেগ \\(p = hf/c\\), অর্থাৎ \\(hf = pc\\), তাই \\(K_{\\text{max}} = pc - \\phi\\) — সর্বোচ্চ গতিশক্তি আপতিত আলোর ভরবেগ দিয়ে নির্ধারিত হয়। তীব্রতা বা আপতনকাল শুধু নির্গত ইলেকট্রনের সংখ্যা বদলায়।"
    },
    {
      "answer": 2,
      "n": 15,
      "notes": "",
      "options": [
        "Diameter (ব্যাস)",
        "Area (ক্ষেত্রফল)",
        "Volume (আয়তন)",
        "Density (ঘনত্ব)",
        "Weight (ওজন)"
      ],
      "q_bn": "যখন একটি তামার গোলাকার বল উত্তপ্ত করা হয়, তখন এর যে বৈশিষ্ট্যে সর্বাধিক শতাংশ বৃদ্ধি ঘটে:)",
      "q_en": "When a copper spherical ball is heated, the largest percentage increase will occur in its:",
      "verifiedAgainstSolution": true,
      "why": "তাপমাত্রা \\(\\Delta T\\) বাড়লে ছোট প্রসারণের জন্য \\(\\frac{\\Delta L}{L} = \\alpha\\Delta T\\), \\(\\frac{\\Delta A}{A} \\approx 2\\alpha\\Delta T\\), \\(\\frac{\\Delta V}{V} \\approx 3\\alpha\\Delta T\\)। তাই আয়তনের শতাংশ বৃদ্ধি সবচেয়ে বেশি। ভর স্থির রেখে আয়তন বাড়ায় ঘনত্ব কমে, আর ওজন অপরিবর্তিত থাকে।"
    },
    {
      "answer": 2,
      "fig": "olympiads-figs/bdpho-15d-regional-set6-q16-fig.png",
      "n": 16,
      "notes": "",
      "options": [
        "Infinity (অসীম)",
        "\\(1\\ \\Omega\\)",
        "\\(2\\ \\Omega\\)",
        "\\(3\\ \\Omega\\)",
        "\\(1.5\\ \\Omega\\)"
      ],
      "q_bn": "চিত্রে রোধের একটি অসীম ক্রম দেখানো হয়েছে। A এবং B এর মধ্যে সমতুল্য রোধ হবে যখন \\(R_1 = 1\\) Ω এবং \\(R_2 = 2\\) Ω হয় :)",
      "q_en": "An infinite sequence of resistance is shown in the figure. The resultant resistance between A and B will be when \\(R_1 = 1\\) ohm and \\(R_2 = 2\\) ohm is:",
      "verifiedAgainstSolution": true,
      "why": "পুরো অসীম মইয়ের সমতুল্য রোধ \\(R\\) ধরলে প্রথম \\(R_1\\) রোধের পর বাকি নেটওয়ার্কটিও একই অসীম মই, তাই তার সমতুল্য রোধও \\(R\\)। সুতরাং \\(R = R_1 + \\frac{R_2 R}{R_2 + R} = 1 + \\frac{2R}{2+R}\\)। সরল করলে \\(R^2 - R - 2 = 0\\), যার ধনাত্মক মূল \\(R = 2\\ \\Omega\\)।"
    },
    {
      "answer": 1,
      "n": 17,
      "notes": "বিকল্প (C)-র \\(x = 4/6 = 2/3\\) সাম্যাবস্থা বটে, তবে তা অস্থিতিশীল; স্থিতিশীল বিন্দু (B) \\(x = 1\\)।",
      "options": [
        "\\(x = -5/4\\)",
        "\\(x = 1\\)",
        "\\(x = 4/6\\)",
        "\\(x = 0\\)",
        "\\(x = 5/4\\)"
      ],
      "q_bn": "\\(m\\) ভরের একটি কণা, একটি বিভব \\(U(x) = k(2x^3 - 5x^2 + 4x)\\) এর প্রভাবের বলের অধীনে এক মাত্রায় চলমান, যেখানে ধ্রুবক \\(k > 0\\)। এই গতিতে, স্থিতিশীল ভারসাম্যের একটি বিন্দু হলো :)",
      "q_en": "Consider a particle of mass \\(m\\) moving in one dimension under a force with the potential \\(U(x) = k(2x^3 - 5x^2 + 4x)\\), where the constant \\(k > 0\\). In this motion, a point of stable equilibrium is:",
      "verifiedAgainstSolution": true,
      "why": "সাম্যাবস্থায় \\(\\frac{dU}{dx} = k(6x^2 - 10x + 4) = 2k(3x-2)(x-1) = 0\\), তাই সাম্যাবস্থা \\(x = 1\\) ও \\(x = 2/3\\)-এ। দ্বিতীয় অন্তরক \\(\\frac{d^2U}{dx^2} = k(12x-10)\\); \\(x = 1\\)-এ এর মান \\(2k > 0\\) (স্থানীয় সর্বনিম্ন, স্থিতিশীল), \\(x = 2/3\\)-এ \\(-2k < 0\\) (অস্থিতিশীল)। তাই স্থিতিশীল বিন্দু \\(x = 1\\)।"
    },
    {
      "answer": 3,
      "n": 18,
      "notes": "",
      "options": [
        "\\(\\frac{a+b}{ab}\\)",
        "\\(\\frac{\\sqrt{a}+\\sqrt{b}}{ab}\\)",
        "\\(\\frac{|\\sqrt{a} \\pm \\sqrt{b}|}{ab}\\)",
        "\\(\\sqrt{\\frac{a+b}{ab}}\\)",
        "\\(a+b\\)"
      ],
      "q_bn": "সরণের সমীকরণ \\(y = \\frac{1}{\\sqrt{a}} \\sin \\omega t \\pm \\frac{1}{\\sqrt{b}} \\cos \\omega t\\) দ্বারা উপস্থাপিত একটি তরঙ্গের বিস্তার হবে:)",
      "q_en": "The amplitude of a wave represented by the displacement equation \\(y = \\frac{1}{\\sqrt{a}} \\sin \\omega t \\pm \\frac{1}{\\sqrt{b}} \\cos \\omega t\\) will be:",
      "verifiedAgainstSolution": true,
      "why": "সমীকরণটিকে \\(y = A_1 \\sin\\omega t \\pm A_2 \\cos\\omega t\\) আকারে লিখলে \\(A_1 = \\frac{1}{\\sqrt{a}}\\) ও \\(A_2 = \\frac{1}{\\sqrt{b}}\\)। একই কম্পাঙ্কের সাইন ও কোসাইন রাশির যোগফল একটি একক সাইনুসয়েড, যার বিস্তার \\(A = \\sqrt{A_1^2 + A_2^2} = \\sqrt{\\frac{1}{a} + \\frac{1}{b}} = \\sqrt{\\frac{a+b}{ab}}\\)। \\(\\pm\\) চিহ্নটি দশা বদলায়, বিস্তার নয়।"
    },
    {
      "answer": 4,
      "n": 19,
      "notes": "অফিসিয়াল সমাধানপত্রে প্রশ্নের বাংলা পুনঃউক্তিতে 'অন্তরিত' শব্দটি বাদ পড়েছে; প্রশ্নপত্রের মূল পাঠ অনুযায়ী রাখা হয়েছে।",
      "options": [
        "\\(1/3\\)",
        "\\(3/4\\)",
        "\\(3/2\\)",
        "\\(3\\)",
        "\\(4/3\\)"
      ],
      "q_bn": "যথাক্রমে \\(R_1 = 1\\) সেমি এবং \\(R_2 = 3\\) সেমি ব্যাসার্ধের দুটি অন্তরিত ধাতব গোলক পরস্পর থেকে অধিক দূরত্ব \\(r\\) এ অবস্থিত, অর্থাৎ \\(r \\gg R_2\\)। তাদের প্রতিটি \\(+Q\\) \\((Q > 0)\\) দিয়ে চার্জ করা হয়। তাদের সংস্পর্শে আনা হয় এবং আগের মতো একই দূরত্বে পৃথক করা হয়। সংস্পর্শের আগে এবং পরে বিকর্ষণ বলের মান যথাক্রমে \\(F\\) এবং \\(F'\\) হলে \\(F/F'\\) এর মান হলো :)",
      "q_en": "Two insulated metallic spheres of radii \\(R_1 = 1\\) cm and \\(R_2 = 3\\) cm, respectively are at a considerable distance \\(r\\) apart i.e. \\(r \\gg R_2\\). They each are charged with \\(+Q\\) \\((Q > 0)\\). They are brought into contact and separated by the same distance as before. The forces of repulsion before and after contact are \\(F\\) and \\(F'\\), respectively. The value of \\(F/F'\\) is:",
      "verifiedAgainstSolution": true,
      "why": "সংস্পর্শের আগে প্রতিটিতে \\(Q\\) আধান থাকায় বিকর্ষণ বল \\(F = \\frac{kQ^2}{r^2}\\)। সংস্পর্শে গোলকদুটির বিভব সমান হয়, তাই চূড়ান্ত আধান ব্যাসার্ধের অনুপাতে ভাগ হয়: \\(R_1:R_2 = 1:3\\) থেকে \\(Q_1' = \\frac{Q}{2}\\), \\(Q_2' = \\frac{3Q}{2}\\)। একই দূরত্বে \\(F' = \\frac{kQ_1'Q_2'}{r^2} = \\frac{3kQ^2}{4r^2}\\), তাই \\(\\frac{F}{F'} = \\frac{4}{3}\\)।"
    },
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15d-regional-set6-q20-fig.png",
      "n": 20,
      "notes": "",
      "options": [
        "\\(R/2\\)",
        "\\(R/\\sqrt{2}\\)",
        "\\(R/\\pi\\)",
        "\\(2R/\\pi\\)",
        "\\(\\pi R/2\\)"
      ],
      "q_bn": "চিত্রে দেখানো হয়েছে যে, একটি পাতলা সুষম তারকে \\(R\\) ব্যাসার্ধের একটি অর্ধবৃত্তে বাঁকানো হয়েছে। ব্যবস্থাটির ভর কেন্দ্রের অর্ধবৃত্তের ব্যাস থেকে দূরত্ব হলো :)",
      "q_en": "A thin uniform wire is bent into a semicircle of radius \\(R\\) as shown in the figure. The distance of the center of mass from the diameter of the semicircle is:",
      "verifiedAgainstSolution": true,
      "why": "অর্ধবৃত্তাকার তারের মোট ভর \\(M\\) ও দৈর্ঘ্য \\(\\pi R\\), তাই রৈখিক ভরঘনত্ব \\(\\lambda = \\frac{M}{\\pi R}\\)। উপরের অর্ধবৃত্তকে \\(0 \\le \\theta \\le \\pi\\) দিয়ে প্রকাশ করলে ক্ষুদ্র চাপের ভর \\(dm = \\lambda R\\, d\\theta\\) ও ব্যাস থেকে উচ্চতা \\(y = R \\sin\\theta\\)। প্রতিসাম্যের কারণে ভরকেন্দ্র উল্লম্ব অক্ষের উপর থাকে; এর উচ্চতা \\(y_{cm} = \\frac{1}{M}\\int_0^{\\pi} y\\, dm = \\frac{\\lambda R^2}{M}\\int_0^{\\pi} \\sin\\theta\\, d\\theta = \\frac{2R}{\\pi}\\)।"
    }
  ],
  "set": "bdpho-15d-regional-set6",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244401_Set-6%20Details%20Solution%202025-Cat-D.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka North regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). All 20 questions have 5 options (A-E). Q1 (prism), Q5 (magnet axes), Q8 (two vessels), Q9 (prisms P, Q, R), Q13 (conical pendulum), Q16 (infinite resistor ladder) and Q20 (semicircular wire) have figures cropped from the question PDF at 300 DPI. All 20 answers verified against the solution PDF (answer text matched to the paper's own options) and independently re-solved. Q1: the printed Bengali repeats 'সাথে' twice; Q19: the solution's reprint drops 'অন্তরিত' from the Bengali stem (kept from the paper).",
  "title": "15th BdPhO (2025) — Category D, Regional Round, Question Set 6"
},
  "15|A|regional|0": {
    "questionCount": 20,
    "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740148990_Category_A_Set-1.pdf",
    "questions": [
      {
        "answer": 1,
        "n": 1,
        "notes": "",
        "options": [
          "proportional to both mass and volume. (ভর এবং আয়তন উভয়ের সমানুপাতিক।)",
          "proportional to mass and inversely proportional to volume. (ভরের সমানুপাতিক এবং আয়তনের ব্যস্তানুপাতিক।)",
          "inversely proportional to mass and proportional to volume. (ভরের ব্যস্তানুপাতিক এবং আয়তনের সমানুপাতিক।)",
          "inversely proportional to both mass and volume. (ভর এবং আয়তন উভয়ের ব্যস্তানুপাতিক।)"
        ],
        "q_bn": "একটি পদার্থের ঘনত্ব তার",
        "q_en": "Density of a material is",
        "verifiedAgainstSolution": true,
        "why": "ঘনত্ব \\(\\rho = \\frac{m}{V}\\)। নির্দিষ্ট আয়তনে \\(\\rho \\propto m\\) এবং নির্দিষ্ট ভরে \\(\\rho \\propto \\frac{1}{V}\\)। তাই ঘনত্ব ভরের সমানুপাতিক ও আয়তনের ব্যস্তানুপাতিক।"
      },
      {
        "answer": 1,
        "n": 2,
        "notes": "",
        "options": [
          "\\(1:3\\)",
          "\\(4:3\\)",
          "\\(3:4\\)",
          "\\(1:4\\)"
        ],
        "q_bn": "পদার্থ \\(A\\) এর ঘনত্ব \\(3.0\\ \\text{g/cm}^3\\) এবং পদার্থ \\(B\\) এর ঘনত্ব \\(4.0\\ \\text{g/cm}^3\\)। এই দুটি পদার্থের সমান ভর পেতে হলে \\(A\\) এর আয়তনের সাথে \\(B\\) এর আয়তনের অনুপাত হবে:",
        "q_en": "Substance \\(A\\) has a density of \\(3.0\\ \\text{g/cm}^3\\) and substance \\(B\\) has a density of \\(4.0\\ \\text{g/cm}^3\\). In order to obtain equal masses of these two substances, the ratio of the volume of \\(A\\) to the volume of \\(B\\) will be equal to:",
        "verifiedAgainstSolution": true,
        "why": "ভর \\(m = \\rho V\\)। সমান ভরে \\(\\rho_A V_A = \\rho_B V_B\\), তাই \\(\\frac{V_A}{V_B} = \\frac{\\rho_B}{\\rho_A} = \\frac{4.0}{3.0} = 4:3\\)।"
      },
      {
        "answer": 3,
        "n": 3,
        "notes": "",
        "options": [
          "Glass \\(A\\) (গ্লাস \\(A\\))",
          "Glass \\(B\\) (গ্লাস \\(B\\))",
          "Glass \\(C\\) (গ্লাস \\(C\\))",
          "All three have equal pressure. (তিনটিরই সমান চাপ আছে।)"
        ],
        "q_bn": "তিনটি পানির গ্লাস বিবেচনা কর। তিনটিরই একই ক্ষেত্রফল আছে এবং তিনটিই একই গভীরতায় পানিতে পূর্ণ। গ্লাস \\(A\\) নলাকার। গ্লাস \\(B\\) নীচের তুলনায় উপরের দিকে চওড়া, এবং তাই \\(A\\) এর থেকে বেশি পানি ধারণ করে। গ্লাস \\(C\\) নীচের তুলনায় উপরে সংকীর্ণ, এবং তাই \\(A\\) থেকে কম পানি ধারণ করে। কোন গ্লাসের নীচে সবচেয়ে বেশি তরল এর চাপ আছে?",
        "q_en": "Consider three drinking glasses. All three have the same area base, and all three are filled to the same depth with water. Glass \\(A\\) is cylindrical. Glass \\(B\\) is wider at the top than at the bottom, and so holds more water than \\(A\\). Glass \\(C\\) is narrower at the top than at the bottom, and so holds less water than \\(A\\). Which glass has the greatest liquid pressure at the bottom?",
        "verifiedAgainstSolution": true,
        "why": "তরলের চাপ \\(P = \\rho g h\\) — শুধু ঘনত্ব ও গভীরতার উপর নির্ভর করে, গ্লাসের আকৃতি বা মোট পানির পরিমাণের উপর নয়। তিনটিতেই একই গভীরতা, তাই চাপ সমান।"
      },
      {
        "answer": 3,
        "n": 4,
        "notes": "",
        "options": [
          "\\(\\frac{F}{9}\\)",
          "\\(\\frac{F}{3}\\)",
          "\\(3F\\)",
          "\\(9F\\)"
        ],
        "q_bn": "দুটি চার্জ এর মধ্যবর্তী দূরত্ব \\(d\\) এবং এরা একে অপরের উপর \\(F\\) পারস্পরিক আকর্ষণ বল প্রয়োগ করে। চার্জ দুটি \\(d/3\\) দূরত্বে সরানো হলে, নতুন পারস্পরিক বল কী?",
        "q_en": "Two charges are separated by a distance \\(d\\) and they exert mutual attractive forces of \\(F\\) on each other. If the charges are separated by a distance of \\(d/3\\), what are the new mutual forces?",
        "verifiedAgainstSolution": true,
        "why": "কুলম্বের সূত্রে \\(F \\propto \\frac{1}{d^2}\\)। দূরত্ব \\(\\frac{d}{3}\\) হলে বল \\(\\left(\\frac{d}{d/3}\\right)^2 = 9\\) গুণ হয়, অর্থাৎ \\(9F\\)।"
      },
      {
        "answer": 2,
        "n": 5,
        "notes": "",
        "options": [
          "\\(1.0\\ \\text{C}\\)",
          "\\(1.6 \\times 10^{19}\\ \\text{C}\\)",
          "\\(9.6 \\times 10^7\\ \\text{C}\\)",
          "\\(6.0 \\times 10^{26}\\ \\text{C}\\)"
        ],
        "q_bn": "১ কেজি প্রোটনের চার্জ কত?",
        "q_en": "What is the charge on 1 kg of protons?",
        "verifiedAgainstSolution": true,
        "why": "একটি প্রোটনের ভর \\(m_p \\approx 1.673 \\times 10^{-27}\\ \\text{kg}\\) ও চার্জ \\(e \\approx 1.602 \\times 10^{-19}\\ \\text{C}\\)। ১ কেজিতে প্রোটন সংখ্যা \\(N = \\frac{1}{1.673 \\times 10^{-27}} \\approx 5.98 \\times 10^{26}\\), তাই মোট চার্জ \\(Q = Ne \\approx 9.6 \\times 10^7\\ \\text{C}\\)।"
      },
      {
        "answer": 1,
        "n": 6,
        "notes": "মূল প্রশ্নপত্রের বাংলা বাক্যে শব্দের ক্রম 'তার লব্ধি উপর বল' ছাপা হয়েছে; অর্থ অনুযায়ী 'তার ওপর লব্ধি বল' লেখা হয়েছে।",
        "options": [
          "\\(3.4a\\)",
          "\\(6.8a\\)",
          "\\(8.6a\\)",
          "\\(9.3a\\)"
        ],
        "q_bn": "চার্জ \\(+2q\\) মূলবিন্দুতে স্থাপন করা হলো এবং চার্জ \\(-q\\) বসানো হলো \\(x = 2a\\) তে। কোন স্থানে একটি তৃতীয় ধনাত্মক চার্জ \\(+q\\) স্থাপন করা যেতে পারে যাতে তার ওপর লব্ধি বল শূন্য হবে?",
        "q_en": "Charge \\(+2q\\) is placed at the origin and charge \\(-q\\) is placed at \\(x = 2a\\). Where can a third positive charge \\(+q\\) be placed so that the force on it is zero?",
        "verifiedAgainstSolution": true,
        "why": "ভারসাম্যের জন্য \\(\\frac{k(2q)(q)}{x^2} = \\frac{k(q)(q)}{(x-2a)^2}\\), অর্থাৎ \\(\\frac{\\sqrt{2}}{x} = \\frac{1}{x-2a}\\)। সমাধানে \\(x = (4 + 2\\sqrt{2})a \\approx 6.8a\\)।"
      },
      {
        "answer": 3,
        "n": 7,
        "notes": "",
        "options": [
          "\\(50\\ \\text{J}\\)",
          "\\(75\\ \\text{J}\\)",
          "\\(100\\ \\text{J}\\)",
          "\\(125\\ \\text{J}\\)"
        ],
        "q_bn": "১০ কেজি ভরের একটি বস্তু ৫.০ মি/সেকেন্ড গতিতে চলছে। বস্তুটিকে থামানোর জন্য কত কাজ করা প্রয়োজন?",
        "q_en": "A 10-kg mass is moving with a speed of \\(5.0\\ \\text{m/s}\\). How much work is required to stop the mass?",
        "verifiedAgainstSolution": true,
        "why": "কাজ-শক্তি উপপাদ্য অনুযায়ী থামাতে প্রয়োজনীয় কাজ গতিশক্তির সমান: $W = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times 10 \\times (5.0)^2 = 125\\ \\text{J}$"
      },
      {
        "answer": 2,
        "n": 8,
        "notes": "",
        "options": [
          "heat of fusion. (ফিউশনের তাপ।)",
          "heat of freezing. (কঠিনীভবনের তাপ।)",
          "heat of evaporation. (বাষ্পীভবনের তাপ।)",
          "heat of condensation. (ঘনীভবনের তাপ।)"
        ],
        "q_bn": "কোনো পদার্থকে তরল থেকে বাষ্পীয় অবস্থায় পরিবর্তন করতে যে তাপ লাগে তাকে বলা হয়:",
        "q_en": "The heat required to change a substance from the liquid to the vapor state is referred to as the",
        "verifiedAgainstSolution": true,
        "why": "স্থির তাপমাত্রায় তরলকে বাষ্পে রূপান্তর করতে প্রয়োজনীয় সুপ্ততাপই বাষ্পীভবনের তাপ (heat of evaporation)।"
      },
      {
        "answer": 2,
        "n": 9,
        "notes": "",
        "options": [
          "greater than the true weight (প্রকৃত ওজনের চেয়ে বেশি)",
          "equal to the true weight (প্রকৃত ওজনের সমান)",
          "less than the true weight (প্রকৃত ওজনের চেয়ে কম)",
          "zero (শূন্য)"
        ],
        "q_bn": "একজন ব্যক্তি নিচের দিকে ত্বরিত একটি লিফটে অবস্থিত একটি ওজন মাপার স্কেলে দাঁড়িয়ে আছে। স্কেলের পাঠের সাথে ব্যক্তির প্রকৃত ওজনের তুলনা কর।",
        "q_en": "A person is standing on a scale in an elevator accelerating downward. Compare the reading on the scale to the person's true weight.",
        "verifiedAgainstSolution": true,
        "why": "লিফট \\(a\\) ত্বরণে নামলে \\(mg - N = ma\\), অর্থাৎ স্কেলের পাঠ \\(N = m(g-a) < mg\\) — প্রকৃত ওজনের চেয়ে কম।"
      },
      {
        "answer": 0,
        "n": 10,
        "notes": "",
        "options": [
          "conduction (পরিবহন)",
          "convection (পরিচলন)",
          "radiation (বিকিরণ)",
          "thermal inversion (তাপীয় বিপরীতকরণ)"
        ],
        "q_bn": "যে প্রক্রিয়ায় আণবিক সংঘর্ষের মাধ্যমে তাপ প্রবাহিত হয় তাকে বলা হয়:",
        "q_en": "The process whereby heat flows by means of molecular collisions is referred to as:",
        "verifiedAgainstSolution": true,
        "why": "কঠিন বা স্থির মাধ্যমে অণুগুলোর কম্পন ও সংঘর্ষের মাধ্যমে এক অণু থেকে অন্য অণুতে তাপ সঞ্চালনই পরিবহন (conduction)।"
      },
      {
        "answer": 0,
        "n": 11,
        "notes": "",
        "options": [
          "decreases. (কমে যায়।)",
          "remains the same. (একই থাকে।)",
          "increases. (বৃদ্ধি পায়।)",
          "is zero. (শূন্য।)"
        ],
        "q_bn": "যদি কোনো বস্তুর উপর করা মোট কাজ ঋণাত্মক হয়, তাহলে বস্তুর গতিশক্তি",
        "q_en": "If the net work done on an object is negative, then the object's kinetic energy",
        "verifiedAgainstSolution": true,
        "why": "কাজ-শক্তি উপপাদ্য: \\(W_{net} = \\Delta K\\)। \\(W_{net} < 0\\) হলে \\(\\Delta K < 0\\), অর্থাৎ গতিশক্তি কমে যায়।"
      },
      {
        "answer": 0,
        "n": 12,
        "notes": "",
        "options": [
          "\\(\\frac{25}{9}\\)",
          "\\(\\frac{5}{3}\\)",
          "\\(\\frac{12.5}{4.5}\\)",
          "\\(\\frac{3}{5}\\)"
        ],
        "q_bn": "একটি ইট ৩ মি/সেকেন্ড গতিতে এবং একটি নুড়ি শিলা ৫ মি/সেকেন্ড বেগে চলছে। উভয় বস্তুর গতিশক্তি একই থাকলে, ইটের ভরের সাথে নুড়ি শিলার ভরের অনুপাত কত?",
        "q_en": "A brick is moving at a speed of \\(3\\ \\text{m/s}\\) and a pebble is moving at a speed of \\(5\\ \\text{m/s}\\). If both objects have the same kinetic energy, what is the ratio of the brick's mass to the rock's mass?",
        "verifiedAgainstSolution": true,
        "why": "গতিশক্তি সমান: \\(\\frac{1}{2}m_{brick} \\times 3^2 = \\frac{1}{2}m_{pebble} \\times 5^2\\), তাই \\(\\frac{m_{brick}}{m_{pebble}} = \\frac{25}{9}\\)।"
      },
      {
        "answer": 0,
        "n": 13,
        "notes": "",
        "options": [
          "Kelvin (কেলভিন)",
          "Fahrenheit (ফারেনহাইট)",
          "Celsius (সেলসিয়াস)",
          "all of the above (উপরের সবগুলো)"
        ],
        "q_bn": "কোন তাপমাত্রার স্কেল কখনই ঋণাত্মক তাপমাত্রা দেয় না?",
        "q_en": "Which temperature scale never gives negative temperatures?",
        "verifiedAgainstSolution": true,
        "why": "কেলভিন পরম তাপমাত্রার স্কেল; এর সর্বনিম্ন মান পরম শূন্য \\(0\\ \\text{K}\\), এর নিচে কোনো তাপমাত্রা সম্ভব নয়।"
      },
      {
        "answer": 3,
        "n": 14,
        "notes": "",
        "options": [
          "\\(g\\)",
          "\\(\\frac{g}{2}\\)",
          "\\(\\frac{g}{4}\\)",
          "\\(\\frac{g}{8}\\)"
        ],
        "q_bn": "একটি কাল্পনিক গ্রহের ভর পৃথিবীর ভরের অর্ধেক এবং এর ব্যাসার্ধ পৃথিবীর ব্যাসার্ধের দ্বিগুণ। পৃথিবীতে অভিকর্ষজ ত্বরণ \\(g\\) এর সাপেক্ষে ঐ গ্রহের অভিকর্ষজ ত্বরণ কত?",
        "q_en": "A hypothetical planet has a mass of half that of the Earth and a radius of twice that of the Earth. What is the acceleration due to gravity on the planet in terms of \\(g\\), the acceleration due to gravity at the Earth?",
        "verifiedAgainstSolution": true,
        "why": "\\(g = \\frac{GM}{R^2}\\)। গ্রহটিতে \\(g' = \\frac{G(M/2)}{(2R)^2} = \\frac{GM}{8R^2} = \\frac{g}{8}\\)।"
      },
      {
        "answer": 3,
        "n": 15,
        "notes": "",
        "options": [
          "equal to its weight. (এর ওজনের সমান।)",
          "equal to twice its weight. (এর ওজনের দ্বিগুণ।)",
          "dependent on how fast it is moving. (এটি কত দ্রুত চলছে তার উপর নির্ভরশীল।)",
          "zero. (শূন্য।)"
        ],
        "q_bn": "একটি রকেট স্থির গতিতে একটি সরল রেখা বরাবর ফাঁকা স্থান দিয়ে চলে। এটি কোনো নক্ষত্র বা গ্রহের মহাকর্ষীয় প্রভাব থেকে অনেক দূরে। এই অবস্থায়, রকেটের গতি বজায় রাখার জন্য যে বল প্রয়োগ করতে হবে তা হলো:",
        "q_en": "A rocket moves through empty space in a straight line with constant speed. It is far from the gravitational effect of any star or planet. Under these conditions, the force that must be applied to the rocket in order to sustain its motion is",
        "verifiedAgainstSolution": true,
        "why": "নিউটনের প্রথম সূত্র (জড়তার সূত্র): বাহ্যিক নিট বল না থাকলে গতিশীল বস্তু সমবেগে সরলরেখায় চলতে থাকে। ত্বরণ শূন্য, তাই গতি বজায় রাখতে কোনো বলের প্রয়োজন নেই।"
      },
      {
        "answer": 2,
        "n": 16,
        "notes": "",
        "options": [
          "internal energy. (অভ্যন্তরীণ শক্তি।)",
          "heat. (তাপ।)",
          "temperature. (তাপমাত্রা।)",
          "latent heat. (সুপ্ততাপ।)"
        ],
        "q_bn": "এক গুচ্ছ অণুর গড় গতিশক্তির পরিমাপকে বলা হয়",
        "q_en": "The measure of the average kinetic energy of a number of molecules is referred to as",
        "verifiedAgainstSolution": true,
        "why": "আণবিক গতিতত্ত্ব অনুযায়ী অণুগুলোর গড় গতিশক্তি পরম তাপমাত্রার সমানুপাতিক $\\bar{K} = \\frac{3}{2}k_B T$ — তাই গড় গতিশক্তির সরাসরি পরিমাপই তাপমাত্রা।"
      },
      {
        "answer": 3,
        "n": 17,
        "notes": "",
        "options": [
          "greater than its weight. (এর ওজনের চেয়ে বেশি।)",
          "greater than zero, but less than its weight. (শূন্যের চেয়ে বড়, কিন্তু তার ওজনের চেয়ে কম।)",
          "instantaneously equal to zero. (তাৎক্ষণিকভাবে শূন্যের সমান।)",
          "equal to its weight. (এর ওজনের সমান।)"
        ],
        "q_bn": "একটি পাথর সোজা উপরের দিকে নিক্ষেপ করা হলো। এর পথের শীর্ষ বিন্দুতে পাথরটির উপর ক্রীয়ারত লব্ধি বল:",
        "q_en": "A stone is thrown straight up. At the top of its path, the net force acting on it is",
        "verifiedAgainstSolution": true,
        "why": "বাতাসের বাধা উপেক্ষা করলে পুরো পথ জুড়ে পাথরের উপর শুধু ওজন \\(mg\\) নিচের দিকে কাজ করে। সর্বোচ্চ বিন্দুতে বেগ মুহূর্তের জন্য শূন্য হলেও বল অপরিবর্তিত থাকে — লব্ধি বল ওজনের সমান।"
      },
      {
        "answer": 3,
        "n": 18,
        "notes": "চতুর্থ বিকল্পটি প্রশ্নপত্রে ইংরেজিতেই 'zero' ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
        "options": [
          "\\(0.25\\ \\text{m/s}\\)",
          "\\(4.0\\ \\text{m/s}\\)",
          "\\(40{,}000\\ \\text{m/s}\\)",
          "zero"
        ],
        "q_bn": "তুমি একটি বাইরের ৪০০ মিটারের ট্র্যাকের চারপাশে একটি সম্পূর্ণ লুপ ১০০ সেকেন্ডে দৌড়ালে। তোমার গড় বেগ কত?",
        "q_en": "If you run a complete loop around an outdoor track (\\(400\\ \\text{m}\\)), in \\(100\\ \\text{s}\\). What is your average velocity?",
        "verifiedAgainstSolution": true,
        "why": "গড় বেগ = মোট সরণ ÷ মোট সময়: $\\vec{v}_{\\text{avg}} = \\frac{\\Delta \\vec{r}}{\\Delta t}$ এক লুপ ঘুরে শুরুর বিন্দুতে ফেরায় মোট সরণ \\(\\Delta \\vec{r} = 0\\), তাই গড় বেগ শূন্য। (গড় দ্রুতি হতো \\(\\frac{400\\ \\text{m}}{100\\ \\text{s}} = 4.0\\ \\text{m/s}\\)।)"
      },
      {
        "answer": 0,
        "n": 19,
        "notes": "",
        "options": [
          "\\(0.41R\\)",
          "\\(0.50R\\)",
          "\\(1.00R\\)",
          "\\(1.41R\\)"
        ],
        "q_bn": "পৃথিবীর ব্যাসার্ধ হলো \\(R\\)। পৃথিবীর পৃষ্ঠ থেকে কত উচ্চতায় অভিকর্ষজ ত্বরণ \\(4.9\\ \\text{m/s}^2\\) হবে?",
        "q_en": "The radius of the Earth is \\(R\\). At what distance above the Earth's surface will the acceleration of gravity be \\(4.9\\ \\text{m/s}^2\\)?",
        "verifiedAgainstSolution": true,
        "why": "পৃষ্ঠে \\(g \\approx 9.8\\ \\text{m/s}^2\\)। \\(h\\) উচ্চতায় $g_h = g\\left(\\frac{R}{R+h}\\right)^2$ প্রশ্নমতে \\(g_h = 4.9 = \\frac{g}{2}\\), তাই \\(\\left(\\frac{R}{R+h}\\right)^2 = \\frac{1}{2}\\) থেকে \\(h = (\\sqrt{2}-1)R \\approx 0.41R\\)।"
      },
      {
        "answer": 0,
        "n": 20,
        "notes": "প্রশ্নপত্রের বাংলা অংশে ভুল করে '8m' ছাপা হয়েছে; ইংরেজি অংশ ও অফিসিয়াল সমাধানে 4m — তাই 4m ধরা হয়েছে।",
        "options": [
          "\\(\\frac{a}{2}\\)",
          "\\(8a\\)",
          "\\(4a\\)",
          "\\(2a\\)"
        ],
        "q_bn": "একটি লব্ধি বল \\(F\\) একটি \\(m\\) ভরের উপর কাজ করে এবং ত্বরণ \\(a\\) উৎপন্ন করে। যদি একটি লব্ধি বল \\(2F\\), \\(4m\\) ভরের উপর কাজ করে তাহলে কী ত্বরণ হয়?",
        "q_en": "A net force \\(F\\) acts on a mass \\(m\\) and produces an acceleration \\(a\\). What acceleration results if a net force \\(2F\\) acts on mass \\(4m\\)?",
        "verifiedAgainstSolution": true,
        "why": "নিউটনের দ্বিতীয় সূত্র: \\(a = \\frac{F}{m}\\)। নতুন ক্ষেত্রে $a' = \\frac{F'}{m'} = \\frac{2F}{4m} = \\frac{1}{2}\\frac{F}{m} = \\frac{a}{2}$"
      }
    ],
    "set": "bdpho-15a-regional-set1",
    "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187156_Set-1%20Details%20Solution%202025-Cat-A.pdf",
    "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF, cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the printed Bengali differs from the English, the solution PDF's version is used and the difference is flagged in notes. All 20 answers verified against the solution PDF and independently re-solved.",
    "title": "15th BdPhO (2025) — Category A, Regional Round (Bogra), Question Set 1"
  },
  "15|A|regional|4": {
  "questionCount": 20,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149088_Cat-A%20Set-5.pdf",
  "questions": [
    {
      "answer": 2,
      "n": 1,
      "notes": "",
      "options": [
        "Distance is always shorter than displacement. (দূরত্ব সর্বদা স্থানচ্যুতির চেয়ে ছোট হয়।)",
        "Displacement depends on the path, while distance does not. (স্থানচ্যুতি পথের উপর নির্ভর করে, কিন্তু দূরত্ব নির্ভর করে না।)",
        "Distance is the length of the path traveled, while displacement is the straight-line distance from start to finish. (দূরত্ব হলো অতিক্রান্ত পথের দৈর্ঘ্য, আর স্থানচ্যুতি হলো শুরু থেকে শেষ পর্যন্ত সোজা লাইনের দূরত্ব।)",
        "Displacement and distance are always equal if you move north. (উত্তরের দিকে গেলে স্থানচ্যুতি এবং দূরত্ব সবসময় সমান হয়।)",
        "Distance includes direction, while displacement does not. (দূরত্বে দিক অন্তর্ভুক্ত থাকে, কিন্তু স্থানচ্যুতিতে থাকে না।)"
      ],
      "q_bn": "একজন পর্বতারোহী একটি জঙ্গল দিয়ে আঁকাবাঁকা পথ ধরে পয়েন্ট A থেকে পয়েন্ট B-তে হাঁটে। যদিও পথটি লম্বা এবং বাঁকানো, পর্বতারোহী শেষ পর্যন্ত পয়েন্ট A-এর সরাসরি উত্তরে পৌঁছে যায়। পর্বতারোহীর চলার মোট দূরত্ব এবং স্থানচ্যুতির মধ্যে মূল পার্থক্য কী?",
      "q_en": "A hiker walks from Point A to Point B following a zigzag path through a forest. Although the path taken is long and winding, the hiker ends up directly north of Point A. What is the key difference between the total distance the hiker traveled and the displacement?",
      "verifiedAgainstSolution": true,
      "why": "দূরত্ব হলো অতিক্রান্ত পথের মোট দৈর্ঘ্য — একটি স্কেলার রাশি; সরণ হলো আদি অবস্থান থেকে শেষ অবস্থানের সরলরৈখিক ন্যূনতম দূরত্ব ও নির্দিষ্ট দিক — একটি ভেক্টর রাশি। আঁকাবাঁকা পথে দূরত্ব সরণের চেয়ে বড় হয়।"
    },
    {
      "answer": 4,
      "n": 2,
      "notes": "",
      "options": [
        "If it's standing still. (যদি এটি স্থির থাকে।)",
        "If it's moving in a straight line. (যদি এটি সোজা পথে চলে।)",
        "If it's speeding up gradually. (যদি এটি ধীরে ধীরে গতি বাড়ায়।)",
        "If it's slowing down. (যদি এটি ধীরে ধীরে গতি কমায়।)",
        "If it's changing direction while maintaining the same speed. (যদি এটি একই দ্রুতি বজায় রেখে দিক পরিবর্তন করে।)"
      ],
      "q_bn": "কীভাবে একটি বস্তু ত্বরান্বিত হতে পারে যদিও তার দ্রুতি ধ্রুবক থাকে?",
      "q_en": "How can an object be accelerating even if its speed remains constant?",
      "verifiedAgainstSolution": true,
      "why": "বেগ একটি ভেক্টর রাশি — মান (দ্রুতি) ও দিক উভয়ই আছে। ত্বরণ \\(\\vec{a} = \\frac{d\\vec{v}}{dt}\\)। ধ্রুব দ্রুতিতে বৃত্তাকার পথে চললেও বেগের দিক নিরন্তর বদলায়, তাই বস্তুটি ত্বরান্বিত হয় (যেমন সুষম বৃত্তীয় গতিতে কেন্দ্রমুখী ত্বরণ)।"
    },
    {
      "answer": 3,
      "n": 3,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে 'ধ্রুব ধনাত্মক ত্বরণ' (C) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (D)-এর সমান।",
      "options": [
        "Constant velocity (ধ্রুবক বেগ)",
        "Constant negative acceleration (ধ্রুবক ঋণাত্মক ত্বরণ)",
        "No motion (কোনো গতি নেই)",
        "Constant positive acceleration (ধ্রুবক ধনাত্মক ত্বরণ)",
        "Decreasing speed (গতি কমছে)"
      ],
      "q_bn": "একটি বেগ-সময় গ্রাফে, ধনাত্মক ঢালযুক্ত সোজা একটি রেখা নির্দেশ করে:",
      "q_en": "In a velocity-time graph, a straight line with a positive slope indicates:",
      "verifiedAgainstSolution": true,
      "why": "বেগ-সময় লেখচিত্রের ঢাল ত্বরণ নির্দেশ করে \\(a = \\frac{\\Delta v}{\\Delta t}\\)। সরলরেখার ঢাল ধ্রুবক এবং ধনাত্মক হওয়ায় এটি ধ্রুব ধনাত্মক ত্বরণ প্রকাশ করে।"
    },
    {
      "answer": 1,
      "n": 4,
      "notes": "প্রশ্নপত্রে ৫ নম্বর প্রশ্নের হুবহু পুনরাবৃত্তি — প্রশ্ন একই, বিকল্পের ক্রম ভিন্ন; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "Zero (শূন্য)",
        "Twice the speed of one object (একটি বস্তুর দ্রুতির দ্বিগুণ)",
        "Equal to the speed of one object (একটি বস্তুর দ্রুতির সমান)",
        "Half the speed of one object (একটি বস্তুর দ্রুতির অর্ধেক)",
        "The difference between their speeds (তাদের দ্রুতির পার্থক্য)"
      ],
      "q_bn": "যদি দুটি বস্তু একই গতি নিয়ে একে অপরের দিকে এগিয়ে আসে, তবে তাদের আপেক্ষিক বেগ কত হবে?",
      "q_en": "If two objects move towards each other with the same speed, what is their relative velocity?",
      "verifiedAgainstSolution": true,
      "why": "পরস্পরের বিপরীতমুখী হয়ে একে অপরের দিকে অগ্রসর হলে তাদের মধ্যবর্তী আপেক্ষিক দ্রুতি হবে উভয়ের দ্রুতির যোগফল: \\(v_{rel} = v - (-v) = 2v\\) — যেকোনো একটি বস্তুর দ্রুতির দ্বিগুণ।"
    },
    {
      "answer": 4,
      "n": 5,
      "notes": "৪ নম্বর প্রশ্নের হুবহু পুনরাবৃত্তি — প্রশ্ন একই, বিকল্পের ক্রম ভিন্ন; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "Zero (শূন্য)",
        "Equal to the speed of one object (একটি বস্তুর দ্রুতির সমান)",
        "The difference between their speeds (তাদের দ্রুতির পার্থক্য)",
        "Half the speed of one object (একটি বস্তুর দ্রুতির অর্ধেক)",
        "Twice the speed of one object (একটি বস্তুর দ্রুতির দ্বিগুণ)"
      ],
      "q_bn": "যদি দুটি বস্তু একই গতি নিয়ে একে অপরের দিকে এগিয়ে আসে, তবে তাদের আপেক্ষিক বেগ কত হবে?",
      "q_en": "If two objects move towards each other with the same speed, what is their relative velocity?",
      "verifiedAgainstSolution": true,
      "why": "পরস্পরের বিপরীতমুখী হয়ে একে অপরের দিকে অগ্রসর হলে তাদের মধ্যবর্তী আপেক্ষিক দ্রুতি হবে উভয়ের দ্রুতির যোগফল: \\(v_{rel} = v - (-v) = 2v\\) — যেকোনো একটি বস্তুর দ্রুতির দ্বিগুণ।"
    },
    {
      "answer": 2,
      "n": 6,
      "notes": "",
      "options": [
        "The force remains the same. (বল একই থাকে।)",
        "The force doubles. (বল দ্বিগুণ হয়।)",
        "The force quadruples. (বল চার গুণ হয়।)",
        "The force is halved. (বল অর্ধেক হয়।)",
        "The force becomes zero. (বল শূন্য হয়ে যায়।)"
      ],
      "q_bn": "যদি একটি বস্তুর ভর এবং ত্বরণ উভয়ই দ্বিগুণ করা হয়, তবে বস্তুটির উপর ক্রিয়াশীল বলের কী ঘটবে?",
      "q_en": "What must happen to the force acting on an object if its mass and acceleration both double?",
      "verifiedAgainstSolution": true,
      "why": "নিউটনের দ্বিতীয় সূত্র \\(F = ma\\)। ভর দ্বিগুণ (\\(m' = 2m\\)) ও ত্বরণ দ্বিগুণ (\\(a' = 2a\\)) হলে নতুন বল \\(F' = m'a' = (2m)(2a) = 4ma = 4F\\) — বল চারগুণ হয়।"
    },
    {
      "answer": 3,
      "n": 7,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে 'আপাত ওজন বেশি' (C) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (D)-এর সমান।",
      "options": [
        "Apparent weight is less than actual weight. (আপেক্ষিক ওজন প্রকৃত ওজনের চেয়ে কম হয়।)",
        "Apparent weight is equal to actual weight. (আপেক্ষিক ওজন প্রকৃত ওজনের সমান হয়।)",
        "Apparent weight becomes zero. (আপেক্ষিক ওজন শূন্য হয়ে যায়।)",
        "Apparent weight is greater than actual weight. (আপেক্ষিক ওজন প্রকৃত ওজনের চেয়ে বেশি হয়।)",
        "Apparent weight doubles. (আপেক্ষিক ওজন দ্বিগুণ হয়ে যায়।)"
      ],
      "q_bn": "যখন একটি এলিভেটর উপরের দিকে ত্বরান্বিত হয়, তখন তোমার আপেক্ষিক ওজন প্রকৃত ওজনের সাথে কীভাবে তুলনা করা যায়?",
      "q_en": "When an elevator accelerates upward, how does your apparent weight compare to your actual weight?",
      "verifiedAgainstSolution": true,
      "why": "লিফট \\(a\\) ত্বরণে উপরে উঠলে মেঝের ঊর্ধ্বমুখী অভিলম্ব প্রতিক্রিয়া (আপাত ওজন) \\(N = m(g+a) > mg\\) — আপাত ওজন প্রকৃত ওজনের চেয়ে বেশি।"
    },
    {
      "answer": 0,
      "n": 8,
      "notes": "অফিসিয়াল সমাধানপত্রে (E) বিকল্প হিসেবে 'It becomes negative' ছাপা হয়েছে, প্রশ্নপত্রে (E) 'It doubles' — উত্তর (A) দুটোতেই একই।",
      "options": [
        "It becomes zero. (এটি শূন্য হয়ে যায়।)",
        "It decreases slightly. (এটি সামান্য কমে যায়।)",
        "It stays the same. (এটি একই থাকে।)",
        "It increases. (এটি বৃদ্ধি পায়।)",
        "It doubles. (এটি দ্বিগুণ হয়ে যায়।)"
      ],
      "q_bn": "তুমি এলিভেটরের ভিতরে থাকা অবস্থায় তারের ত্রুটির কারণে তার ছিঁড়ে এলিভেটর পতিত হতে শুরু করলে তোমার আপেক্ষিক ওজনের কী হবে?",
      "q_en": "What would happen to your apparent weight if the elevator you are in starts falling freely due to a cable failure?",
      "verifiedAgainstSolution": true,
      "why": "মুক্তভাবে পতনের ক্ষেত্রে লিফটের নিম্নমুখী ত্বরণ অভিকর্ষজ ত্বরণের সমান (\\(a = g\\))। \\(N = m(g-a) = m(g-g) = 0\\) — মেঝের উপর কোনো প্রতিক্রিয়া বল থাকে না, ব্যক্তি সম্পূর্ণ ওজনহীনতা অনুভব করেন।"
    },
    {
      "answer": 4,
      "n": 9,
      "notes": "",
      "options": [
        "It increases by a factor of 3. (এটি ৩ গুণ বৃদ্ধি পায়।)",
        "It increases by a factor of 6. (এটি ৬ গুণ বৃদ্ধি পায়।)",
        "It remains unchanged. (এটি অপরিবর্তিত থাকে।)",
        "It decreases by a factor of 3. (এটি ৩ গুণ কমে যায়।)",
        "It increases by a factor of 9. (এটি ৯ গুণ বৃদ্ধি পায়।)"
      ],
      "q_bn": "যদি একটি বস্তুর বেগ তিন গুণ করা হয়, তবে এর গতিশক্তির কী পরিবর্তন ঘটে?",
      "q_en": "If the velocity of an object is tripled, what happens to its kinetic energy?",
      "verifiedAgainstSolution": true,
      "why": "গতিশক্তি বেগের বর্গের সমানুপাতিক: \\(K = \\frac{1}{2}mv^2 \\Rightarrow K \\propto v^2\\)। বেগ তিনগুণ (\\(v' = 3v\\)) হলে \\(K' = \\frac{1}{2}m(3v)^2 = 9K\\) — ৯ গুণ বৃদ্ধি।"
    },
    {
      "answer": 2,
      "n": 10,
      "notes": "প্রশ্নপত্রে 'সম্পূর্ণরূপে নিমজ্জিত' বলা হয়নি; অফিসিয়াল সমাধান সম্পূর্ণ নিমজ্জন ধরে নিয়ে (C) চিহ্নিত করেছে — সেই অনুযায়ী (C) ধরা হয়েছে।",
      "options": [
        "Object A will displace more fluid. (বস্তু A বেশি তরল স্থানচ্যুত করবে।)",
        "Object B will displace more fluid. (বস্তু B বেশি তরল স্থানচ্যুত করবে।)",
        "Both objects will displace the same amount of fluid. (উভয় বস্তু একই পরিমাণ তরল স্থানচ্যুত করবে।)",
        "Object A will displace less fluid. (বস্তু A কম তরল স্থানচ্যুত করবে।)",
        "The displacement cannot be determined without knowing the density of the fluid. (তরলের ঘনত্ব না জেনে স্থানচ্যুতি নির্ধারণ করা সম্ভব নয়।)"
      ],
      "q_bn": "দুটি বস্তুর আয়তন একই কিন্তু ভর ভিন্ন। বস্তু A-এর ভর ৬০ গ্রাম, এবং বস্তু B-এর ভর ৯০ গ্রাম। যদি তাদের একই তরলে রাখা হয়, তাহলে কোন বস্তুটি বেশি তরল স্থানচ্যুত করবে?",
      "q_en": "Two objects have the same volume but different masses. Object A has a mass of 60 g, and Object B has a mass of 90 g. If they are placed in the same fluid, which object will displace more fluid?",
      "verifiedAgainstSolution": true,
      "why": "আর্কিমিডিসের নীতি অনুসারে, কোনো বস্তু তরলে সম্পূর্ণরূপে নিমজ্জিত হলে তা ঠিক তার নিজস্ব আয়তনের সমান আয়তনের তরল অপসারিত করে (\\(V_{displaced} = V_{object}\\))। উভয় বস্তুর আয়তন সমান, তাই তারা সমান পরিমাণ তরল অপসারিত করবে।"
    },
    {
      "answer": null,
      "n": 11,
      "notes": "অফিসিয়াল সমাধানপত্রের ১১ নম্বর সমস্যায় (C) বিকল্প হিসেবে 'পরিবহন, পরিচলন ও বিকিরণ — তিন পদ্ধতিতেই তাপ স্থানান্তর কমানো' চিহ্নিত হয়েছে, কিন্তু এই পাঠ প্রশ্নপত্রের কোনো বিকল্পেই নেই (প্রশ্নপত্রের (C) 'মুক্ত ইলেকট্রন কার্যকরভাবে তাপ স্থানান্তর করে' — ভুল বক্তব্য; (A) ও (D) প্রত্যেকে আংশিক সত্য মাত্র; (B) ও (E) ভুল)। তাই সঠিক উত্তর কোনো ছাপা বিকল্পের সাথে মেলানো যায় না — answer: null, সঠিক উত্তর trueAnswer-এ দেওয়া হয়েছে।",
      "options": [
        "To prevent conduction by isolating the surfaces from each other. (পৃষ্ঠগুলিকে একে অপরের থেকে আলাদা করে পরিবহন প্রতিরোধ করার জন্য।)",
        "To allow convection to occur and distribute heat evenly. (সংবহন ঘটিয়ে তাপ সমানভাবে বিতরণ করার জন্য।)",
        "To enable the free electrons in the material to transfer heat efficiently. (উপাদানের মুক্ত ইলেকট্রনগুলিকে কার্যকরভাবে তাপ স্থানান্তর করতে সক্ষম করার জন্য।)",
        "To reduce radiation from the contents to the outside environment. (উপাদান থেকে বাইরের পরিবেশে বিকিরণ কমানোর জন্য।)",
        "To increase the heat transfer rate from inside to outside. (ভেতর থেকে বাইরে তাপ স্থানান্তরের হার বাড়ানোর জন্য।)"
      ],
      "q_bn": "একটি থার্মোস বোতলে সাধারণত দুটি প্রতিফলক পৃষ্ঠের মধ্যে নিরোধক উপাদান কেন রাখা হয়?",
      "q_en": "Why is the insulating material in a thermos bottle usually placed between two reflective surfaces?",
      "trueAnswer": "To minimize heat transfer by conduction, convection and radiation — the vacuum/insulation blocks conduction and convection, and the silvered reflective surfaces reflect radiation. (পরিবহন, পরিচলন ও বিকিরণ — তিন পদ্ধতিতেই তাপ স্থানান্তর কমানো; বায়ুশূন্য স্থান/নিরোধক পরিবহন ও পরিচলন বন্ধ করে এবং চকচকে প্রতিফলক তল বিকিরণ প্রতিফলিত করে।)",
      "verifiedAgainstSolution": false,
      "why": "তাপ তিন পদ্ধতিতে স্থানান্তরিত হয় — পরিবহন, পরিচলন ও বিকিরণ। থার্মোস ফ্লাস্কে ভেতরের তরল ও বাইরের পরিবেশের মধ্যে তাপের আদান-প্রদান তিন পদ্ধতিতেই আটকানো হয়: (১) দুই দেয়ালের মধ্যবর্তী বায়ুশূন্য স্থান (ভ্যাকুয়াম) — শূন্যস্থানে কোনো মাধ্যম নেই, তাই পরিবহন ও পরিচলন কোনোটাই ঘটতে পারে না; (২) নিরোধক উপাদান — দেয়াল দুটির মধ্যে তাপ পরিবহনের পথ আরও বন্ধ করে; (৩) দুটি চকচকে রৌপ্য প্রতিফলক তল — বিকিরণ পদ্ধতিতে আসা তাপ শোষণ না করে প্রতিফলিত করে ফিরিয়ে দেয়। তাই সঠিক উত্তর: তিন পদ্ধতিতেই তাপ স্থানান্তর কমানো। এবার বিকল্পগুলো যাচাই করা যাক: (A) শুধু পরিবহন প্রতিরোধের কথা বলে — আংশিক সত্য, পূর্ণ উত্তর নয়; (B) ভুল — পরিচলন ঘটানো থার্মোসের উদ্দেশ্য নয়, বরং পরিচলন বন্ধ করাই উদ্দেশ্য; (C) ভুল — মুক্ত ইলেকট্রন তাপ স্থানান্তর করলে তাপ আরও বেড়ে যেত, আর নিরোধক উপাদানে মুক্ত ইলেকট্রন থাকেই না; (D) শুধু বিকিরণ কমানোর কথা বলে — আংশিক সত্য; (E) সম্পূর্ণ উল্টো — তাপ স্থানান্তর বাড়ানো নয়, কমানোই থার্মোসের কাজ। সুতরাং সঠিক উত্তরটি প্রশ্নপত্রের কোনো বিকল্পেই নেই — অফিসিয়াল সমাধানের সঠিক পাঠটিই ('তিন পদ্ধতিতেই তাপ স্থানান্তর কমানো') কোনো বিকল্পে ছাপা হয়নি।"
    },
    {
      "answer": 1,
      "n": 12,
      "notes": "অফিসিয়াল সমাধানপত্রে (B) বিকল্পটি 'উত্তপ্ত বাতাস প্রসারিত হওয়ায় ঘনত্ব কমে' হিসেবে পুনঃউক্ত হয়েছে, যা প্রশ্নপত্রের (B) 'অণুগুলি দূরে সরে যায়'-এর সমতুল্য।",
      "options": [
        "The density of the air decreases because the air molecules move closer together, causing it to rise. (বাতাসের ঘনত্ব কমে যায় কারণ বায়ু অণুগুলি একে অপরের কাছাকাছি চলে আসে, ফলে এটি উপরে ওঠে।)",
        "The density of the air decreases because the air molecules spread apart, causing it to rise. (বাতাসের ঘনত্ব কমে যায় কারণ বায়ু অণুগুলি দূরে সরে যায়, ফলে এটি উপরে ওঠে।)",
        "The air becomes more viscous, allowing it to float. (বাতাস আরও সান্দ্র (viscous) হয়ে যায়, যা এটি ভেসে থাকতে সাহায্য করে।)",
        "The hot air cools as it rises, becoming denser and causing the balloon to stay in place. (গরম বাতাস উপরে ওঠার সাথে সাথে ঠান্ডা হয়ে ঘন হয়, ফলে বেলুনটি একই জায়গায় স্থির থাকে।)",
        "The heated air conducts heat to the surrounding air, causing it to rise. (গরম বাতাস আশেপাশের বাতাসে তাপ পরিবাহিত করে, ফলে এটি উপরে ওঠে।)"
      ],
      "q_bn": "একটি গরম বাতাসের বেলুনে, বেলুনের ভিতরের বাতাসকে গরম করা হয়। তখন বেলুনের ভিতরের বাতাসের কী ঘটে এবং এটি কেন উপরে ওঠে?",
      "q_en": "In a hot air balloon, the air inside the balloon is heated. What happens to the air inside the balloon and why does it rise?",
      "verifiedAgainstSolution": true,
      "why": "বাতাস উত্তপ্ত হলে তা তাপীয় প্রসারণের মাধ্যমে প্রসারিত হয় এবং ঘনত্ব (\\(\\rho = \\frac{m}{V}\\)) কমে যায়। বেলুনের ভিতরের বাতাসের ঘনত্ব চারপাশের ঠান্ডা বায়ুমণ্ডলের ঘনত্বের চেয়ে কম হওয়ায় বেলুনের উপর বায়ুমণ্ডলের প্লবতা বল বেলুন ও তার ভিতরের বাতাসের মোট ওজনের চেয়ে বেশি হয়, ফলে বেলুনটি উপরে ভেসে ওঠে।"
    },
    {
      "answer": 4,
      "n": 13,
      "notes": "অফিসিয়াল সমাধানপত্রে বিকল্পগুলো ভিন্ন ক্রমে সাজানো — সেখানে −40° (C) হিসেবে চিহ্নিত, যা প্রশ্নপত্রের (E)-এর সমান। বিকল্পগুলো প্রশ্নপত্রে ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(40^\\circ\\text{C}\\)",
        "\\(0^\\circ\\text{C}\\)",
        "\\(32^\\circ\\text{C}\\)",
        "\\(100^\\circ\\text{C}\\)",
        "\\(-40^\\circ\\text{C}\\)"
      ],
      "q_bn": "কোন তাপমাত্রায় সেলসিয়াস এবং ফারেনহাইট স্কেল দুটি একই মান প্রদর্শন করে?",
      "q_en": "At what temperature do both the Celsius and Fahrenheit scales show the same value?",
      "verifiedAgainstSolution": true,
      "why": "স্কেল রূপান্তরের সমীকরণ \\(\\frac{C}{5} = \\frac{F-32}{9}\\)। ধরি \\(C = F = T\\): $\\frac{T}{5} = \\frac{T-32}{9} \\Rightarrow 9T = 5T - 160 \\Rightarrow 4T = -160 \\Rightarrow T = -40^\\circ$"
    },
    {
      "answer": null,
      "n": 14,
      "notes": "অফিসিয়াল সমাধানপত্রের ১৪ নম্বর সমস্যাটি ভিন্ন প্রশ্ন — সেখানে দূরত্ব তিনগুণ করা হয়েছে এবং (E) 'বল ৯ গুণ দুর্বল' চিহ্নিত, যা এই প্রশ্নের উত্তর নয়। প্রশ্নপত্রে দূরত্ব দ্বিগুণ এবং উভয় চার্জ ৩ গুণ — সঠিক মান \\(\\frac{9}{4}F = 2.25F\\) কোনো বিকল্পেই নেই। তাই answer: null, সঠিক উত্তর trueAnswer-এ দেওয়া হয়েছে।",
      "options": [
        "The force will be 9 times stronger. (বল ৯ গুণ বেশি হবে।)",
        "The force will be 6 times weaker. (বল ৬ গুণ কম হবে।)",
        "The force will be 3 times weaker. (বল ৩ গুণ কম হবে।)",
        "The force will remain the same. (বল একই থাকবে।)",
        "The force will be 6 times stronger. (বল ৬ গুণ বেশি হবে।)"
      ],
      "q_bn": "যদি দুটি বিন্দু চার্জের মধ্যে দূরত্ব দ্বিগুণ করা হয় এবং উভয় চার্জকে ৩ গুণ বৃদ্ধি করা হয়, তবে তাদের মধ্যে বৈদ্যুতিক বল কত গুণ পরিবর্তিত হবে?",
      "q_en": "If the distance between two point charges is doubled, and the charges are both increased by a factor of 3, by what factor does the electrostatic force between them change?",
      "trueAnswer": "The force becomes 9/4 times as strong — 2.25 times stronger. (বল ৯/৪ গুণ, অর্থাৎ ২.২৫ গুণ শক্তিশালী হয়।)",
      "verifiedAgainstSolution": false,
      "why": "কুলম্বের সূত্র অনুযায়ী দুটি বিন্দু আধানের মধ্যে স্থিরতড়িৎ বল \\(F = k\\frac{q_1 q_2}{r^2}\\), অর্থাৎ \\(F \\propto \\frac{q_1 q_2}{r^2}\\)। ধাপ ১ — আধান: উভয় আধান ৩ গুণ করা হলে \\(q_1' = 3q_1\\), \\(q_2' = 3q_2\\), তাই লব \\(q_1' q_2' = 9 q_1 q_2\\) — বল ৯ গুণ বাড়ার দিকে যায়। ধাপ ২ — দূরত্ব: দূরত্ব দ্বিগুণ করা হলে \\(r' = 2r\\), তাই হর \\(r'^2 = 4r^2\\) — বল ৪ গুণ কমার দিকে যায়। ধাপ ৩ — একত্রে: $F' = k\\frac{(3q_1)(3q_2)}{(2r)^2} = \\frac{9}{4}k\\frac{q_1 q_2}{r^2} = \\frac{9}{4}F = 2.25F$ অর্থাৎ বল ২.২৫ গুণ শক্তিশালী হয়। প্রশ্নপত্রের কোনো বিকল্পেই এই মান নেই: (A) ৯ গুণ শক্তিশালী হতো শুধু দূরত্ব অপরিবর্তিত থাকলে; (E) ৬ গুণ শক্তিশালী হতো যদি \\(3 \\times 2\\) গুণ করা হতো — দূরত্বের বর্গের প্রভাব ভুলে গেলে এই ভুল হয়; (B), (C) ও (D) — দুর্বল বা একই — কোনোটিই নয়, কারণ আধানের ৯ গুণ বৃদ্ধি দূরত্বের ৪ গুণ হ্রাসকে ছাড়িয়ে যায়। আরও লক্ষণীয়: অফিসিয়াল সমাধানপত্রের ১৪ নম্বর সমস্যাটি ভিন্ন প্রশ্ন (দূরত্ব তিনগুণ) — সেখানে (E) '৯ গুণ দুর্বল' চিহ্নিত, যা এই প্রশ্নের উত্তর নয়। সুতরাং সঠিক উত্তর \\(\\frac{9}{4}F\\) কোনো ছাপা বিকল্পের সাথে মেলে না।"
    },
    {
      "answer": 1,
      "n": 15,
      "notes": "",
      "options": [
        "The magnitude of the charges involved. (চার্জগুলির মান।)",
        "The medium in which the charges are located. (যে মাধ্যমে চার্জগুলি অবস্থান করছে।)",
        "The distance between the charges. (চার্জগুলির মধ্যে দূরত্ব।)",
        "The temperature of the charges. (চার্জগুলির তাপমাত্রা।)",
        "The shape of the charges. (চার্জগুলির আকার।)"
      ],
      "q_bn": "কুলম্বের সূত্রে, ধ্রুবক মানটি নিচের কোন ফ্যাক্টরের উপর নির্ভরশীল?",
      "q_en": "In Coulomb's Law, the constant term is dependent on which of the following factors?",
      "verifiedAgainstSolution": true,
      "why": "কুলম্বের ধ্রুবক \\(k = \\frac{1}{4\\pi\\varepsilon} = \\frac{1}{4\\pi\\varepsilon_0\\varepsilon_r}\\)। এটি সরাসরি মাধ্যমের তড়িৎ প্রবেশ্যতা (\\(\\varepsilon\\)) তথা যে মাধ্যমে আধান দুটি স্থাপিত তার উপর নির্ভর করে।"
    },
    {
      "answer": 1,
      "n": 16,
      "notes": "",
      "options": [
        "The acceleration must be constantly changing. (ত্বরণ ক্রমাগত পরিবর্তিত হয়।)",
        "The acceleration must be constant. (ত্বরণ ধ্রুবক হতে হবে।)",
        "The acceleration is zero. (ত্বরণ শূন্য।)",
        "The acceleration is negative. (ত্বরণ ঋণাত্মক।)",
        "Never, this is impossible. (কখনই না, এটা অসম্ভব।)"
      ],
      "q_bn": "কোন শর্তে গড়বেগ বস্তুর প্রারম্ভিক বেগ \\(\\vec{v}_i\\) এবং চূড়ান্ত বেগ \\(\\vec{v}_f\\) এর গড় এর সমান হয়, যখন \\(\\vec{v}_i \\neq \\vec{v}_f\\)?",
      "q_en": "Under what condition is average velocity equal to the average of the object's initial velocity \\(\\vec{v}_i\\) and final velocity \\(\\vec{v}_f\\), where \\(\\vec{v}_i \\neq \\vec{v}_f\\)?",
      "verifiedAgainstSolution": true,
      "why": "ত্বরণ ধ্রুব থাকলে (\\(a = \\text{const}\\)) বেগ সময়ের সাথে রৈখিকভাবে বৃদ্ধি বা হ্রাস পায় (\\(v(t) = v_i + at\\))। তখন গড় বেগ $\\vec{v}_{avg} = \\frac{\\Delta\\vec{x}}{\\Delta t} = \\frac{\\vec{v}_i + \\vec{v}_f}{2}$"
    },
    {
      "answer": 1,
      "n": 17,
      "notes": "বিকল্পগুলো প্রশ্নপত্রে ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(40\\ \\text{km/hr}\\)",
        "\\(45\\ \\text{km/hr}\\)",
        "\\(75\\ \\text{km/hr}\\)",
        "\\(30\\ \\text{km/hr}\\)",
        "\\(15\\ \\text{km/hr}\\)"
      ],
      "q_bn": "দুটি গাড়ি একই দিকে ৩০ কিমি/ঘণ্টা বেগে চলছে। তারা ৫ কিমি দূরত্ব ব্যবধানে আছে। বিপরীত দিক থেকে আগত তৃতীয় একটি গাড়ি ৪ মিনিটের ব্যবধানে এই দুটি গাড়িকে অতিক্রম করে। তৃতীয় গাড়ির দ্রুতি হলো:",
      "q_en": "Two cars are moving in the same direction at a speed of 30 km/hr. They are separated by a distance of 5 km. A third car that is moving in the opposite direction, meets these two cars at an interval of 4 minutes. The speed of the third car is:",
      "verifiedAgainstSolution": true,
      "why": "ধরি প্রথম দুটি গাড়ি একই দিকে \\(v_1 = 30\\ \\text{km/hr}\\) বেগে চলছে এবং তাদের পারস্পরিক দূরত্ব \\(d = 5\\ \\text{km}\\)। তৃতীয় গাড়ির সাপেক্ষে আপেক্ষিক বেগ \\(v_{rel} = v_1 + v_3 = 30 + v_3\\)। সময় ব্যবধান \\(\\Delta t = 4\\ \\text{min} = \\frac{1}{15}\\ \\text{h}\\)। \\(d = v_{rel}\\Delta t \\Rightarrow 5 = (30+v_3)\\times\\frac{1}{15} \\Rightarrow 30+v_3 = 75 \\Rightarrow v_3 = 45\\ \\text{km/hr}\\)।"
    },
    {
      "answer": 1,
      "n": 18,
      "notes": "",
      "options": [
        "Mass is less, and weight is the same. (ভর কম, এবং ওজন একই।)",
        "Mass is the same, weight is less. (ভর একই, ওজন কম।)",
        "Both mass and weight are less. (ভর ও ওজন উভয়ই কম।)",
        "Both mass and weight are the same as those on the Earth. (ভর এবং ওজন উভয়ই পৃথিবীর ক্ষেত্রের সমান।)",
        "Mass is the same, but weight is more. (ভর একই, কিন্তু ওজন বেশি।)"
      ],
      "q_bn": "অভিকর্ষজ ত্বরণ পৃথিবীর তুলনায় চাঁদে কম। পৃথিবীর তুলনায় চাঁদের পৃষ্ঠে একজন নভোচারীর ভর এবং ওজন সম্পর্কে নিচের কোনটি সত্য?",
      "q_en": "The acceleration due to gravity is lower on the Moon than on Earth. Which of the following is true about the mass and weight of an astronaut on the Moon's surface, compared to Earth?",
      "verifiedAgainstSolution": true,
      "why": "ভর হলো বস্তুতে পদার্থের পরিমাণের মৌলিক পরিমাপ, যা স্থান বা মহাকর্ষের উপর নির্ভর করে না — সর্বদা ধ্রুবক থাকে (\\(m_{Moon} = m_{Earth}\\))। কিন্তু ওজন হলো মহাকর্ষীয় আকর্ষণ বল (\\(W = mg\\))। চাঁদে \\(g_{Moon} \\approx \\frac{1}{6}g_{Earth}\\) হওয়ায় চাঁদে নভোচারীর ওজন কম হবে।"
    },
    {
      "answer": 4,
      "n": 19,
      "notes": "বিকল্পগুলো প্রশ্নপত্রে ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(\\text{N}\\cdot\\text{m}/\\text{C}\\)",
        "\\(\\text{N}/\\text{C}\\)",
        "\\(\\text{N}^2\\cdot\\text{m}/\\text{C}^2\\)",
        "\\(\\text{N}^2\\cdot\\text{m}^2/\\text{C}^2\\)",
        "\\(\\text{N}\\cdot\\text{m}^2/\\text{C}^2\\)"
      ],
      "q_bn": "কুলম্বের সূত্র \\(F = k\\frac{q_1 q_2}{d^2}\\)-এ অবস্থিত কুলম্ব ধ্রুবক \\(k\\)-এর একক কী?",
      "q_en": "What are the units of the Coulomb constant \\(k\\), which appears in Coulomb's law \\(F = k\\frac{q_1 q_2}{d^2}\\)?",
      "verifiedAgainstSolution": true,
      "why": "কুলম্বের সূত্র থেকে \\(k = \\frac{Fr^2}{q_1 q_2}\\)। SI একক বসালে $[k] = \\frac{\\text{N}\\cdot\\text{m}^2}{\\text{C}\\cdot\\text{C}} = \\text{N}\\cdot\\text{m}^2/\\text{C}^2$"
    },
    {
      "answer": 3,
      "n": 20,
      "notes": "বিকল্পগুলো প্রশ্নপত্রে ইংরেজিতেই ছাপা হয়েছে, বাংলা অনুবাদ ছাড়া; যেমন ছাপা তেমনই রাখা হয়েছে।",
      "options": [
        "\\(16F\\)",
        "\\(24F\\)",
        "\\(\\frac{3}{8}F\\)",
        "\\(96F\\)",
        "\\(6F\\)"
      ],
      "q_bn": "দুটি আধানযুক্ত বস্তু একে অপরকে \\(F\\) বল দ্বারা আকর্ষণ করে। একটি চার্জ দ্বিগুণ এবং অন্য চার্জ তিনগুণ করা হয় এবং তাদের কেন্দ্রগুলির মধ্যে বিচ্ছেদ দূরত্ব তার আদি মানের এক-চতুর্থাংশে কমানো হয়। পরিবর্তিত বলের মান হলো:",
      "q_en": "Two charged objects attract each other with a force \\(F\\). One charge is doubled, the other charge is tripled, and the separation distance between their centers is reduced to one-fourth of its original value. The force is now equal to:",
      "verifiedAgainstSolution": true,
      "why": "প্রাথমিক বল \\(F = k\\frac{|q_1 q_2|}{r^2}\\)। নতুন চার্জদ্বয় \\(q_1' = 2q_1\\), \\(q_2' = 3q_2\\) এবং দূরত্ব \\(r' = \\frac{r}{4}\\)। নতুন বল $F' = k\\frac{(2|q_1|)(3|q_2|)}{(r/4)^2} = \\frac{6}{1/16}F = 96F$"
    }
  ],
  "set": "bdpho-15a-regional-set5",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187275_Set-5%20Details%20Solution%202025-Cat-A.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka-South regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Where the solution PDF restates options in a different order, the solution's conclusion was mapped to the question paper's own option and the difference is flagged in notes. Questions 4 and 5 are the same question printed twice with shuffled options. Q11 and Q14 could not be verified: Q11's official answer text appears in no paper option, and Q14's official solution answers a different question (distance tripled) while the paper asks distance doubled with charges tripled — correct value 9/4 F is in no option. All other 18 answers verified against the solution PDF and independently re-solved.",
  "title": "15th BdPhO (2025) — Category A, Regional Round, Question Set 5"
},
  "15|D|regional|4": {
  "questionCount": 15,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1740149609_Cat-D%20Set-5.pdf",
  "questions": [
    {
      "answer": 3,
      "fig": "olympiads-figs/bdpho-15d-regional-set5-q1-fig.png",
      "n": 1,
      "notes": "",
      "options": [
        "\\(R/13\\)",
        "\\(\\frac{5R}{52}\\)",
        "\\(\\frac{3R}{26}\\)",
        "\\(\\frac{7R}{52}\\)",
        "\\(\\frac{2R}{13}\\)"
      ],
      "q_bn": "চিত্রে দেখানো \\(R\\)- ব্যাসার্ধের একটি সুষম বৃত্তাকার ডিস্ক থেকে \\(R/2\\) ব্যাসার্ধের একটি বৃত্তাকার গর্ত কেটে তৈরী করা হলো। একই সুষম ঘনত্বের \\(R/4\\) ব্যাসার্ধের একটি ছোট ডিস্ক গর্তের ভিতরে দৃঢ়ভাবে সংযুক্ত করা হলো। পুরো সিস্টেমের ভরকেন্দ্র মূলবিন্দু থেকে \\(d\\) দূরত্বে অবস্থিত। \\(d\\) এর মান হলো:",
      "q_en": "A circular hole with radius \\(R/2\\) is carved from a uniform circular disk of radius \\(R\\). A smaller disk with a radius \\(R/4\\) with the same uniform density is then connected rigidly inside the hole, as shown in the figure. The center of mass of the whole system is located at a distance \\(d\\) from the origin. The value of \\(d\\) is:",
      "verifiedAgainstSolution": true,
      "why": "ঘনত্ব সমান বলে ভর ক্ষেত্রফলের সমানুপাতিক। পূর্ণ ডিস্কের ভর 1 ধরলে কাটা অংশের ভর \\((R/2)^2/R^2 = 1/4\\), কেন্দ্র \\(x = -R/2\\)-এ; বসানো ছোট ডিস্কের ভর \\((R/4)^2/R^2 = 1/16\\), কেন্দ্র \\(x = -R/4\\)-এ। গর্তকে ঋণাত্মক ভর ধরে মোট ভর \\(M_{tot} = 1 - \\frac{1}{4} + \\frac{1}{16} = \\frac{13}{16}\\)। তাই \\(x_{cm} = \\frac{1(0) - \\frac{1}{4}(-R/2) + \\frac{1}{16}(-R/4)}{13/16} = \\frac{R/8 - R/64}{13/16} = \\frac{7R}{52}\\)। ধনাত্মক চিহ্ন মানে ভরকেন্দ্র মূলবিন্দুর ডান দিকে, চিত্র অনুযায়ী।"
    },
    {
      "answer": 0,
      "fig": "olympiads-figs/bdpho-15d-regional-set5-q2-fig.png",
      "n": 2,
      "notes": "বিকল্প (A) ও (D) প্রশ্নপত্রে একই ছাপা হয়েছে — উভয়ই \\(\\frac{\\omega M}{M+2m}\\); সমাধানে (A) চিহ্নিত। সত্যিকারের সুষম ডিস্ক হলে \\(I_i = Mr^2/2\\) হতো এবং উত্তর হতো \\(\\frac{M\\omega}{M+4m}\\), যা কোনো বিকল্পে নেই — তাই চিত্র অনুযায়ী বলয় ধরেই উত্তর নির্ণয় করতে হয়।",
      "options": [
        "\\(\\frac{\\omega M}{M+2m}\\)",
        "\\(\\frac{\\omega(M-4m)}{M+m}\\)",
        "\\(\\frac{\\omega(M+4m)}{M}\\)",
        "\\(\\frac{\\omega M}{M+2m}\\)",
        "\\(\\frac{\\omega m}{M+2m}\\)"
      ],
      "q_bn": "\\(M\\) ভরের এবং \\(r\\) ব্যাসার্ধের একটি সুষম বৃত্তাকার চাকতি (ডিস্ক) ধ্রুব কৌণিক বেগ \\(\\omega\\)-তে বলয়ের অক্ষের চারপাশে ঘুরছে। দুটি বস্তু, প্রতিটি \\(m\\) ভরের, বলয়ের ব্যাসের বিপরীত প্রান্তে আলতোভাবে বসিয়ে দেয়া হলো। চাকতিটি যে নতুন কৌণিক বেগ \\(\\omega'\\) নিয়ে ঘুরবে তা হলো:",
      "q_en": "A flat uniform disk of mass \\(M\\) and radius \\(r\\) is rotating about its axis with a constant angular velocity \\(\\omega\\). Two objects, each of mass \\(m\\), are now attached gently to the opposite ends of a diameter of the ring while the disk was spinning. The disk will now be rotating with a new angular velocity \\(\\omega'\\) equal to:",
      "verifiedAgainstSolution": true,
      "why": "বস্তু দুটি লাগানোর সময় ঘূর্ণন অক্ষের সাপেক্ষে কোনো বাহ্যিক টর্ক নেই, তাই কৌণিক ভরবেগ সংরক্ষিত: \\(I_i \\omega = I_f \\omega'\\)। চিত্র ও বিকল্প অনুযায়ী ঘূর্ণায়মান বস্তুটিকে পাতলা বলয় ধরলে \\(I_i = Mr^2\\); যোগ করা প্রতিটি বস্তু অক্ষ থেকে \\(r\\) দূরে, তাই \\(I_f = Mr^2 + 2mr^2 = (M+2m)r^2\\)। সুতরাং \\(\\omega' = \\frac{M\\omega}{M+2m}\\)।"
    },
    {
      "answer": 0,
      "n": 3,
      "notes": "",
      "options": [
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\sin 2L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\sin L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\cos 2L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\cos L\\)",
        "\\(\\left(\\frac{2\\pi^2 R}{gT^2}\\right) \\sin \\frac{L}{2}\\)"
      ],
      "q_bn": "পৃথিবীর (যার ব্যাসার্ধ \\(R\\)) ঘূর্ণনের (ঘূর্ণনকাল \\(T\\)) কারণে স্থির অবস্থায় সরল দোলকের ববটি উলম্ব না থেকে \\(L\\) অক্ষাংশে যে কোণে বিচ্যুত থাকে তার মান হল",
      "q_en": "Due to the rotation of the Earth (Radius \\(R\\) and period of rotation \\(T\\)), the bob of a pendulum at rest is not exactly vertical but at latitude \\(L\\) it rather deflects at an angle",
      "verifiedAgainstSolution": true,
      "why": "\\(L\\) অক্ষাংশে ববটির পৃথিবীর ঘূর্ণন অক্ষ থেকে দূরত্ব \\(R \\cos L\\)। তাই ঘূর্ণন-ফ্রেমে অপকেন্দ্র ত্বরণের মান \\(a_c = \\omega^2 R \\cos L\\), যেখানে \\(\\omega = 2\\pi/T\\)। এর অনুভূমিক, বিষুবের দিকে নির্দেশিত উপাংশ \\(a_h = \\omega^2 R \\cos L \\sin L\\)। অপকেন্দ্র ত্বরণ \\(g\\)-এর তুলনায় অনেক ছোট, তাই বিচ্যুতির ক্ষুদ্র কোণ \\(\\tan \\alpha \\simeq \\alpha \\simeq a_h/g\\)। ফলে \\(\\alpha \\simeq \\frac{\\omega^2 R \\sin L \\cos L}{g} = \\frac{2\\pi^2 R}{gT^2} \\sin 2L\\)।"
    },
    {
      "answer": 2,
      "n": 4,
      "notes": "",
      "options": [
        "\\(g_0\\left(1-\\frac{R}{D}\\right)\\)",
        "\\(\\frac{g_0}{2}\\)",
        "\\(g_0\\left(1-\\frac{D}{R}\\right)\\)",
        "\\(g_0\\left(1-\\frac{D^2}{R^2}\\right)\\)",
        "\\(g_0\\left(1-\\frac{D^{3/2}}{R^{3/2}}\\right)\\)"
      ],
      "q_bn": "একটি উল্লম্বভাবে খোঁড়া খনির \\(D\\) গভীরতায় পাওয়া \\(g\\) এর মান, পৃথিবীপৃষ্ঠে পাওয়া মান \\(g_0\\) ও পৃথিবীর ব্যাসার্ধ \\(R\\) এর সাপেক্ষে প্রকাশ করলে তা হবে:",
      "q_en": "At the bottom of a vertical mine shaft dug to depth \\(D\\), the measured value of \\(g\\) will be given in terms of the surface value \\(g_0\\) and the radius of earth \\(R\\)",
      "verifiedAgainstSolution": true,
      "why": "পৃথিবীপৃষ্ঠ থেকে \\(D\\) গভীরতায় কেন্দ্র থেকে দূরত্ব \\(r = R - D\\)। পৃথিবীর ঘনত্ব সমান ধরা হলে, গোলীয় খোলক উপপাদ্য অনুযায়ী ঐ বিন্দুতে কেবল \\(r\\) ব্যাসার্ধের ভেতরের ভরই মহাকর্ষীয় ক্ষেত্র তৈরি করে। ভর আয়তনের সমানুপাতিক, তাই \\(M_r = M(r/R)^3\\)। অতএব \\(g(r) = \\frac{GM_r}{r^2} = \\frac{GMr}{R^3} = g_0 \\frac{r}{R}\\)। এখন \\(r = R - D\\) বসালে \\(g = g_0\\left(1 - \\frac{D}{R}\\right)\\)।"
    },
    {
      "answer": 1,
      "n": 5,
      "notes": "",
      "options": [
        "\\(\\frac{E}{1+c^2m}\\)",
        "\\(\\frac{E^2}{E+\\frac{1}{2}c^2m}\\)",
        "\\(\\frac{E^2}{E+c^2m}\\)",
        "\\(\\frac{E^2}{c^2m}\\)",
        "\\(\\frac{(mc^2)^2}{E}\\)"
      ],
      "q_bn": "\\(E\\) শক্তির একটি ফোটন কণা স্থির অবস্থায় থাকা একটি মুক্ত ইলেকট্রনকে আঘাত করলে এর পরবর্তীতে ইলেকট্রনের সর্বোচ্চ গতিশক্তির মান হবে,",
      "q_en": "When a photon of energy \\(E\\) scatters from a free electron at rest, the maximum kinetic energy of the electron after the collision is given by",
      "verifiedAgainstSolution": true,
      "why": "আপতিত ও বিক্ষিপ্ত ফোটনের মধ্যবর্তী কোণ \\(\\phi\\) হলে কম্পটন তরঙ্গদৈর্ঘ্য সরণ \\(\\lambda' - \\lambda = \\frac{h}{mc}(1 - \\cos\\phi)\\)। \\(E = hc/\\lambda\\) ব্যবহার করলে বিক্ষিপ্ত ফোটনের শক্তি \\(E' = \\frac{E}{1 + \\frac{E}{mc^2}(1-\\cos\\phi)}\\)। শক্তির সংরক্ষণ থেকে ইলেকট্রনের গতিশক্তি \\(K = E - E' = \\frac{E^2(1-\\cos\\phi)}{mc^2 + E(1-\\cos\\phi)}\\)। \\(1-\\cos\\phi\\) যত বড় হয়, \\(K\\)-ও তত বড় হয়; এর সর্বোচ্চ মান পাওয়া যায় পিছন দিকে বিক্ষেপণে, অর্থাৎ \\(\\phi = 180^\\circ\\) হলে। সুতরাং \\(K_{max} = \\frac{2E^2}{mc^2+2E} = \\frac{E^2}{E + \\frac{1}{2}mc^2}\\)।"
    },
    {
      "answer": 4,
      "n": 6,
      "notes": "",
      "options": [
        "\\(\\frac{1}{x^{3/2}}\\)",
        "\\(\\frac{1}{x^{1/2}}\\)",
        "\\(\\frac{1}{x}\\)",
        "\\(\\frac{1}{x^3}\\)",
        "\\(\\frac{1}{x^2}\\)"
      ],
      "q_bn": "x-অক্ষ বরাবর চলমান একটি কণার উপর প্রযুক্ত বলের মান \\(F(x) = \\frac{k}{(x+l)^2} - \\frac{k}{(x-l)^2}\\)। কণাটির স্থিতিশক্তি \\(U(x)\\) এবং \\(x >> l\\) হলে, \\(U(x)\\) কার সমানুপাতিক :",
      "q_en": "The force on a particle moving along the x axis is given by \\(F(x) = \\frac{k}{(x+l)^2} - \\frac{k}{(x-l)^2}\\). If the potential energy of the particle is given by \\(U(x)\\) and \\(x >> l\\), then \\(U(x)\\) is proportional to:",
      "verifiedAgainstSolution": true,
      "why": "\\(x >> l\\) হলে \\(l/x\\)-এর প্রথম ঘাত পর্যন্ত দ্বিপদী বিস্তার ব্যবহার করি: \\(\\frac{k}{(x+l)^2} \\simeq \\frac{k}{x^2}\\left(1 - \\frac{2l}{x}\\right)\\), \\(\\frac{k}{(x-l)^2} \\simeq \\frac{k}{x^2}\\left(1 + \\frac{2l}{x}\\right)\\)। ফলে \\(F(x) \\simeq -\\frac{4kl}{x^3}\\)। যেহেতু \\(F = -\\frac{dU}{dx}\\), তাই \\(\\frac{dU}{dx} \\simeq \\frac{4kl}{x^3}\\) থেকে \\(U(x) \\simeq -\\frac{2kl}{x^2} + C\\)। অসীমে বিভব শক্তি শূন্য নিলে \\(C = 0\\); তাই বিভব শক্তি \\(1/x^2\\)-এর সমানুপাতিক।"
    },
    {
      "answer": 1,
      "n": 7,
      "notes": "",
      "options": [
        "\\(\\frac{1}{\\sqrt{2}}\\)",
        "\\(\\frac{3}{4}\\)",
        "\\(\\frac{1}{6}\\)",
        "\\(\\frac{\\sqrt{3}}{2}\\)",
        "\\(\\frac{1}{2}\\)"
      ],
      "q_bn": "ইয়ং-এর দ্বি-চির পরীক্ষায় দুটি চির সমানভাবে আলোকিত। পর্দার একটি বিন্দুতে চির দুইটি থেকে আগত তরঙ্গ দুইটির মধ্যে পথের পার্থক্য হলো \\(\\lambda/6\\) এবং তীব্রতা হলো \\(I\\)। সর্বোচ্চ তীব্রতা \\(I_0\\) হলে, \\(I/I_0\\) এর মান হলো:",
      "q_en": "In Young's double-slit experiment two slits are equally illuminated. The intensity at a point on the screen is given by \\(I\\) where the path difference between the waves coming from the two slits is \\(\\lambda/6\\). If \\(I_0\\) denotes the maximum intensity then \\(I/I_0\\) is equal to:",
      "verifiedAgainstSolution": true,
      "why": "পথ পার্থক্য \\(\\Delta = \\lambda/6\\) থেকে দশা পার্থক্য \\(\\delta = \\frac{2\\pi\\Delta}{\\lambda} = \\frac{\\pi}{3}\\)। সমানভাবে আলোকিত দুটি চির থেকে সমান বিস্তারের তরঙ্গ আসে। তাদের লব্ধি বিস্তার \\(2\\cos(\\delta/2)\\)-এর সমানুপাতিক, তাই তীব্রতা \\(4\\cos^2(\\delta/2)\\)-এর সমানুপাতিক। সর্বোচ্চ তীব্রতা \\(I_0\\)-তে এই গুণক 4 হওয়ায় \\(\\frac{I}{I_0} = \\cos^2(\\delta/2) = \\cos^2\\left(\\frac{\\pi}{6}\\right) = \\frac{3}{4}\\)।"
    },
    {
      "answer": 4,
      "n": 8,
      "notes": "এই রূপটি তার-জোড়ার বাইরের বিন্দুর জন্য (\\(|x| > D\\)); তার দুটির মাঝখানে (\\(|x| < D\\)) ক্ষেত্র দুটি বিপরীতমুখী হয়; সেখানে মান \\(\\frac{\\mu_0 I x}{\\pi(D^2-x^2)}\\)।",
      "options": [
        "\\(\\frac{\\mu_0 I x}{\\pi D^2}\\)",
        "\\(\\frac{\\mu_0 I}{2\\pi D}\\)",
        "\\(\\frac{\\mu_0 I D}{\\pi(x^2-D^2)}\\)",
        "\\(\\frac{\\mu_0 I}{2\\pi x}\\)",
        "\\(\\frac{\\mu_0 I x}{\\pi(x^2-D^2)}\\)"
      ],
      "q_bn": "অসীম ও সমান্তরাল দু'টি তারে, যাদের মাঝে দূরত্ব \\(2D\\), একই দিকে \\(I\\) পরিমাণ বিদ্যুৎ প্রবাহিত হচ্ছে। তার দু'টি যে তলে অবস্থান করে তাতে অবস্থিত কোনো বিন্দুর দূরত্ব তারগুলির মাঝামাঝি কোনো সমান্তরাল রেখা হতে \\(x\\) হলে, সেই বিন্দুতে চৌম্বক ক্ষেত্রের মান হবে :",
      "q_en": "Two long infinite parallel wires at a distance \\(2D\\) apart carry equal current \\(I\\) in the same direction. If a point lying on the plane containing the two wires is at a distance \\(x\\) from the midline between wires, the magnetic field there is given by",
      "verifiedAgainstSolution": true,
      "why": "তার দুটিকে \\(x = -D\\) ও \\(x = +D\\) অবস্থানে ধরি। \\(x > D\\) বাইরের বিন্দুতে তার দুটির দূরত্ব যথাক্রমে \\(x + D\\) ও \\(x - D\\)। দীর্ঘ সরল তার থেকে \\(r\\) দূরত্বে চৌম্বক ক্ষেত্রের মান \\(\\frac{\\mu_0 I}{2\\pi r}\\)। ডানহাতি নিয়মে বাইরের ঐ বিন্দুতে দুই তারের ক্ষেত্র একই দিকে, তাই তাদের মান যোগ হয়: \\(B = \\frac{\\mu_0 I}{2\\pi}\\left(\\frac{1}{x-D} + \\frac{1}{x+D}\\right) = \\frac{\\mu_0 I x}{\\pi(x^2-D^2)}\\)।"
    },
    {
      "answer": 3,
      "n": 9,
      "notes": "",
      "options": [
        "\\(\\sin \\theta\\)",
        "\\(\\sin 2\\theta\\)",
        "\\(\\tan \\theta\\)",
        "\\(\\frac{1}{2} \\tan \\theta\\)",
        "\\(\\tan 2\\theta\\)"
      ],
      "q_bn": "একটি রিং একটি আনত তল বরাবর গড়িয়ে পড়ছে এবং একই গতি বজায় রেখে একটি ব্লকও ঐ আনত তল বেয়ে নেমে আসছে, তলটি ভূমির সাথে \\(\\theta\\) কোণে আনত রয়েছে। তল ও ব্লকটির মাঝে গতি ঘর্ষণ গুণাঙ্কের মান :",
      "q_en": "A ring rolls down a plane surface, keeping pace with a block sliding the same plane with an angle of inclination \\(\\theta\\). The coefficient of kinetic friction between the block and the plane is given by",
      "verifiedAgainstSolution": true,
      "why": "পিছলানো ছাড়া গড়ানো রিংয়ের ভর \\(m\\) হলে, তলের সমান্তরালে বলের সমীকরণ \\(mg\\sin\\theta - f = ma\\)। কেন্দ্রের সাপেক্ষে ঘূর্ণনের জন্য \\(fr = I\\alpha\\) এবং গড়ানোর শর্তে \\(\\alpha = a/r\\)। রিংয়ের \\(I = mr^2\\), তাই \\(f = ma\\) এবং \\(mg\\sin\\theta = 2ma_{ring}\\), অর্থাৎ \\(a_{ring} = \\frac{1}{2}g\\sin\\theta\\)। পিছলে নামা ব্লকের ত্বরণ \\(a_{block} = g\\sin\\theta - \\mu_k g\\cos\\theta\\)। একই গতিতে থাকা মানে ত্বরণ দুটি সমান। ফলে \\(\\frac{1}{2}g\\sin\\theta = g\\sin\\theta - \\mu_k g\\cos\\theta\\), যা থেকে \\(\\mu_k = \\frac{1}{2}\\tan\\theta\\)।"
    },
    {
      "answer": null,
      "n": 10,
      "notes": "অফিসিয়াল সমাধানপত্রে (C) হিসেবে \\(\\sqrt{f_1^2+f_2^2}\\) পুনঃউক্ত করে (C)-ই চিহ্নিত করা হয়েছে, কিন্তু প্রশ্নপত্রের ছাপা (C) হলো \\(\\frac{f_1^2+f_2^2}{(f_1f_2)^{1/2}}\\) — ভিন্ন মান (মাত্রাগতভাবেও ভুল)। সমাধানপত্রে এই অসঙ্গতিকে ছাপার ভুল হিসেবে উল্লেখ করা হয়নি। সঠিক মান \\(\\sqrt{f_1^2+f_2^2}\\) প্রশ্নপত্রের কোনো বিকল্পেই নেই, তাই answer: null, সঠিক উত্তর trueAnswer-এ দেওয়া হয়েছে।",
      "options": [
        "\\(\\frac{f_1 f_2}{(f_1^2+f_2^2)^{1/2}}\\)",
        "\\(\\frac{f_1 f_2}{(f_1+f_2)}\\)",
        "\\(\\frac{(f_1^2+f_2^2)}{(f_1 f_2)^{1/2}}\\)",
        "\\(\\frac{f_1 f_2}{\\sqrt{(f_1+f_2)}}\\)",
        "\\(f_1+f_2\\)"
      ],
      "q_bn": "ঘর্ষণহীন আনুভূমিক একটি তলে চলমান একটি ব্লকের দু'পাশে দু'টি স্প্রিং আলাদাভাবে লাগালে ব্লকটি \\(f_1\\) এবং \\(f_2\\) কম্পাংকে স্পন্দন করে তবে স্প্রিং দু'টি ব্লকের দু'পাশে একই সাথে লাগালে যে কম্পাংকে স্পন্দন করবে তা হলো :",
      "q_en": "Two springs are joined to the two sides of a block of mass \\(m\\) side by side which can move horizontally on a frictionless surface. Let \\(f_1\\) and \\(f_2\\) are the frequencies at which the block would oscillate if connected to springs 1 or 2 then the oscillation frequency of the block is given by",
      "trueAnswer": "The oscillation frequency is \\(\\sqrt{f_1^2+f_2^2}\\). (কম্পাংক \\(\\sqrt{f_1^2+f_2^2}\\), অর্থাৎ \\(f_1\\) ও \\(f_2\\)-এর বর্গের যোগফলের বর্গমূল।)",
      "verifiedAgainstSolution": false,
      "why": "ব্লকটিকে সাম্যাবস্থা থেকে \\(x\\) পরিমাণ সরালে একটি স্প্রিং প্রসারিত হয়, অন্যটি সংকুচিত হয়, কিন্তু দুটি স্প্রিংই ব্লককে সাম্যাবস্থার দিকে বল দেয় — তাই মোট প্রত্যায়নী বল \\(F = -(k_1+k_2)x\\), অর্থাৎ কার্যকর স্প্রিং ধ্রুবক \\(k_{eff} = k_1+k_2\\) (দুটি স্প্রিং একই বস্তুর উপর একসাথে কাজ করায় ধ্রুবক দুটি যোগ হয়; শ্রেণি সংযোগের মতো বিপরীত নয়)। স্প্রিং ১ একা লাগানো থাকলে কম্পাংক \\(f_1 = \\frac{1}{2\\pi}\\sqrt{\\frac{k_1}{m}}\\), অর্থাৎ \\(k_1 = 4\\pi^2 m f_1^2\\); একইভাবে \\(k_2 = 4\\pi^2 m f_2^2\\)। দুটি একসাথে লাগানো অবস্থায় \\(f = \\frac{1}{2\\pi}\\sqrt{\\frac{k_1+k_2}{m}} = \\sqrt{f_1^2+f_2^2}\\) — এটাই সঠিক উত্তর। এবার প্রতিটি ছাপা বিকল্প যাচাই করি। প্রথমে মাত্রা-যাচাই: \\(f_1\\) ও \\(f_2\\)-এর মাত্রা কম্পাংকের, তাই সঠিক উত্তরের মাত্রাও কম্পাংক হতে হবে। (C) \\(\\frac{f_1^2+f_2^2}{(f_1f_2)^{1/2}}\\)-এর মাত্রা কম্পাংকের \\(3/2\\) ঘাত — মাত্রাগতভাবেই ভুল; \\(f_1=f_2=f\\) হলে এটি দেয় \\(2f\\), যেখানে সঠিক মান \\(f\\sqrt{2}\\)। (D) \\(\\frac{f_1f_2}{\\sqrt{f_1+f_2}}\\)-এর মাত্রাও কম্পাংকের \\(3/2\\) ঘাত — মাত্রাগতভাবে ভুল। এবার বিশেষ ক্ষেত্র \\(f_2 \\to 0\\) (দ্বিতীয় স্প্রিং কার্যত নেই): সঠিক মান \\(f \\to f_1\\) হওয়া উচিত, কিন্তু (A), (B) ও (D) সবাই শূন্যের দিকে যায়, (C) অসীমের দিকে যায়; কেবল (E) \\(f_1\\) দেয়। আবার \\(f_1=f_2=f\\) হলে সঠিক মান \\(f\\sqrt{2}\\), কিন্তু (A) দেয় \\(f/\\sqrt{2}\\), (B) দেয় \\(f/2\\) এবং (E) দেয় \\(2f\\)। অর্থাৎ পাঁচটি ছাপা বিকল্পের কোনোটিই সঠিক নয় — সঠিক মান \\(\\sqrt{f_1^2+f_2^2}\\) কোনো বিকল্পে ছাপা হয়নি। অফিসিয়াল সমাধানপত্রে গণনাটি ঠিকই করা হয়েছে, কিন্তু সমাধানপত্রের বিকল্পতালিকায় (C) হিসেবে \\(\\sqrt{f_1^2+f_2^2}\\) লেখা হয়েছে, যা প্রশ্নপত্রের ছাপা (C) থেকে ভিন্ন — সমাধানপত্রে এই অসঙ্গতির কথা কোথাও বলা হয়নি। তাই প্রশ্নপত্রের বিকল্পগুলোর মধ্যে কোনোটিকে সঠিক হিসেবে চিহ্নিত করা যায় না; উত্তর null রাখা হয়েছে, সঠিক উত্তর trueAnswer-এ দেওয়া হয়েছে।"
    },
    {
      "answer": 3,
      "n": 11,
      "notes": "তৃতীয় বিকল্পটি প্রশ্নপত্রে ছোট হাতের 'c)' হিসেবে ছাপা হয়েছে।",
      "options": [
        "\\(13.6\\ \\text{eV}\\)",
        "\\(25.2\\ \\text{eV}\\)",
        "\\(3.4\\ \\text{eV}\\)",
        "\\(6.8\\ \\text{eV}\\)",
        "\\(20.4\\ \\text{eV}\\)"
      ],
      "q_bn": "হাইড্রোজেন পরমাণুর আয়োনাইজেশন শক্তি 13.6 eV (ইলেকট্রন ভোল্ট) হলে, একটি পজিট্রন ও একটি ইলেকট্রনের সমন্বয়ে গঠিত পজিট্রোনিয়ামের আয়োনাইজেশন শক্তি কত?",
      "q_en": "If the ionization energy of Hydrogen is 13.6 eV (electron volt), what is the ionization energy of positronium made out of an electron and a positron?",
      "verifiedAgainstSolution": true,
      "why": "হাইড্রোজেন-সদৃশ ব্যবস্থার শক্তিস্তর এবং তাই আয়োনাইজেশন শক্তি হ্রাসকৃত ভর \\(\\mu\\)-এর সমানুপাতিক। হাইড্রোজেনে প্রোটনের ভর ইলেকট্রনের চেয়ে অনেক বেশি বলে \\(\\mu_H = \\frac{m_e m_p}{m_e+m_p} \\simeq m_e\\)। পজিট্রোনিয়ামে ইলেকট্রন ও পজিট্রনের ভর সমান, তাই \\(\\mu_{Ps} = \\frac{m_e m_e}{m_e+m_e} = \\frac{m_e}{2}\\)। অতএব পজিট্রোনিয়ামের হ্রাসকৃত ভর হাইড্রোজেনের প্রায় অর্ধেক, ফলে এর আয়োনাইজেশন শক্তিও অর্ধেক: \\(E_{Ps} = \\frac{1}{2}(13.6\\ \\text{eV}) = 6.8\\ \\text{eV}\\)।"
    },
    {
      "answer": 2,
      "n": 12,
      "notes": "",
      "options": [
        "\\(2\\ \\mu\\text{F}, 16\\ \\mu\\text{F}\\)",
        "\\(4\\ \\mu\\text{F}, 14\\ \\mu\\text{F}\\)",
        "\\(12\\ \\mu\\text{F}, 6\\ \\mu\\text{F}\\)",
        "\\(10\\ \\mu\\text{F}, 8\\ \\mu\\text{F}\\)",
        "\\(15\\ \\mu\\text{F}, 3\\ \\mu\\text{F}\\)"
      ],
      "q_bn": "দুটি ধারক \\(C_1\\) এবং \\(C_2\\) সমান্তরালভাবে সংযুক্ত থাকলে তাদের সমতুল্য ধারকত্ব \\(18\\ \\mu\\text{F}\\) এবং তারা শ্রেণিতে সংযুক্ত থাকলে তাদের সমতুল্য ধারকত্ব \\(4\\ \\mu\\text{F}\\) হয়। ধারকদ্বয়ের স্বতন্ত্র ধারকত্ব কি?",
      "q_en": "Two capacitors \\(C_1\\) and \\(C_2\\) are connected in parallel and their combined equivalent capacitance is measured as \\(18\\ \\mu\\text{F}\\). When they are combined in series their equivalent capacitance is \\(4\\ \\mu\\text{F}\\). What are the individual capacitances?",
      "verifiedAgainstSolution": true,
      "why": "সমান্তরালে ধারকত্ব যোগ হয়, তাই \\(C_1 + C_2 = 18\\ \\mu\\text{F}\\)। শ্রেণি সংযোগে \\(C_s = \\frac{C_1C_2}{C_1+C_2} = 4\\ \\mu\\text{F}\\)। যোগফলটি ব্যবহার করলে \\(C_1C_2 = 72\\ (\\mu\\text{F})^2\\)। অতএব ধারকত্ব দুটি সমীকরণের মূল: \\(C^2 - 18C + 72 = 0 = (C-12)(C-6)\\)। সুতরাং ধারকত্ব দুটি \\(12\\ \\mu\\text{F}\\) ও \\(6\\ \\mu\\text{F}\\)।"
    },
    {
      "answer": 3,
      "n": 13,
      "notes": "সঠিক মান \\(2^{-1.75} \\approx 0.297\\) কোনো বিকল্পে নেই; অফিসিয়াল সমাধানে (D)-র \\(1/3 \\approx 0.333\\)-কে সবচেয়ে কাছাকাছি বলে (D)-ই উত্তর হিসেবে চিহ্নিত — সেই অনুযায়ী (D) ধরা হয়েছে।",
      "options": [
        "\\(\\frac{1}{8}\\)",
        "\\(\\frac{1}{4}\\)",
        "\\(\\frac{1}{16}\\)",
        "\\(\\frac{1}{3}\\)",
        "\\(\\frac{2}{3}\\)"
      ],
      "q_bn": "একটি তেজস্ক্রিয় নিউক্লাইডের অর্ধায়ু হলো ৬০ ঘন্টা। আদি সক্রিয়তার যে ভগ্নাংশ যা ১০৫ ঘন্টা পরে অবশিষ্ট থাকবে তা হলো:",
      "q_en": "The half-life of a radioactive nuclide is 60 hours. The fraction of original activity that will remain after 105 hours would be:",
      "verifiedAgainstSolution": true,
      "why": "তেজস্ক্রিয় ক্ষয়ে সক্রিয়তা অবক্ষয় না হওয়া নিউক্লিয়াসের সংখ্যার সমানুপাতিক, তাই অর্ধায়ুর সূত্র অনুযায়ী \\(\\frac{A(t)}{A_0} = \\left(\\frac{1}{2}\\right)^{t/T_{1/2}}\\)। \\(t = 105\\) h ও \\(T_{1/2} = 60\\) h বসালে \\(\\frac{A(t)}{A_0} = 2^{-105/60} = 2^{-1.75} \\approx 0.297\\)। সতর্কতা: এই সঠিক মান 0.297 কোনো বিকল্পেই হুবহু নেই; অফিসিয়াল সমাধানে (D)-র \\(\\frac{1}{3} \\approx 0.333\\)-কে সবচেয়ে কাছাকাছি বলে (D)-ই উদ্দেশ্যপ্রণোদিত উত্তর হিসেবে চিহ্নিত করা হয়েছে — সেই অনুযায়ী (D) ধরা হয়েছে।"
    },
    {
      "answer": 2,
      "n": 14,
      "notes": "",
      "options": [
        "\\(2R\\)",
        "\\(R/2\\)",
        "\\(R/3\\)",
        "\\(R\\)",
        "\\(R/5\\)"
      ],
      "q_bn": "\\(m\\) ভরের একটি কণা \\(M\\) ভরের এবং \\(R\\) ব্যাসার্ধের একটি গ্রহের উপরিভাগ থেকে \\(v = \\sqrt{GM/2R}\\) বেগে উপরের দিকে নিক্ষেপ করা হয়। কণাটি গ্রহের পৃষ্ঠ থেকে উপরের দিকে সর্বোচ্চ যে উচ্চতা অর্জন করে তা হলো:",
      "q_en": "A particle of mass \\(m\\) is fired upwards from the surface of a planet of mass \\(M\\) and radius \\(R\\) with a velocity \\(v = \\sqrt{GM/2R}\\). The maximum height above the planet's surface that the particle attains is:",
      "verifiedAgainstSolution": true,
      "why": "সর্বোচ্চ বিন্দুতে কণাটির বেগ শূন্য। ঐ বিন্দুতে গ্রহের কেন্দ্র থেকে দূরত্ব \\(r_{max}\\) ধরলে, নিক্ষেপবিন্দু থেকে সর্বোচ্চ বিন্দু পর্যন্ত যান্ত্রিক শক্তি সংরক্ষণ থেকে \\(\\frac{1}{2}mv^2 - \\frac{GMm}{R} = -\\frac{GMm}{r_{max}}\\)। \\(v^2 = GM/(2R)\\) বসালে প্রাথমিক শক্তি \\(\\frac{GMm}{4R} - \\frac{GMm}{R} = -\\frac{3GMm}{4R}\\)। ফলে \\(r_{max} = \\frac{4R}{3}\\)। গ্রহপৃষ্ঠ থেকে সর্বোচ্চ উচ্চতা \\(h = r_{max} - R = \\frac{R}{3}\\)।"
    },
    {
      "answer": 3,
      "n": 15,
      "notes": "",
      "options": [
        "\\(\\left(A^2 + B^2 + \\frac{AB}{\\sqrt{2}}\\right)\\)",
        "\\(A + B\\)",
        "\\(\\left(A^2 + B^2 + AB\\right)^{1/2}\\)",
        "\\(\\left(A^2 + B^2 + \\sqrt{2}AB\\right)^{1/2}\\)",
        "\\(\\sqrt{A^2 + B^2}\\)"
      ],
      "q_bn": "যদি \\(|\\vec{A} \\times \\vec{B}| = \\vec{A} \\cdot \\vec{B}\\) হয় তাহলে \\(|\\vec{A} + \\vec{B}|\\) এর মান হলো:",
      "q_en": "If \\(|\\vec{A} \\times \\vec{B}| = \\vec{A} \\cdot \\vec{B}\\) then the value of \\(|\\vec{A} + \\vec{B}|\\) is:",
      "verifiedAgainstSolution": true,
      "why": "ভেক্টরদ্বয়ের মধ্যবর্তী কোণ \\(\\theta\\) হলে প্রদত্ত শর্তটি \\(AB\\sin\\theta = AB\\cos\\theta\\)। অশূন্য ভেক্টরের জন্য \\(AB > 0\\) এবং ক্রস গুণফলের মান অঋণাত্মক নয়; তাই সমতা থেকে \\(\\cos\\theta \\ge 0\\)। অন্তর্ভুক্ত কোণ \\([0, \\pi]\\)-এর মধ্যে হওয়ায় \\(\\sin\\theta = \\cos\\theta\\) থেকে \\(\\theta = 45^\\circ\\)। ভেক্টর যোগের পরিচিতি ব্যবহার করলে \\(|\\vec{A}+\\vec{B}|^2 = A^2 + B^2 + 2AB\\cos\\theta = A^2 + B^2 + \\sqrt{2}AB\\)। মানটি ধনাত্মক হওয়ায় ধনাত্মক বর্গমূল নিলে চাওয়া উত্তর পাওয়া যায়।"
    }
  ],
  "set": "bdpho-15d-regional-set5",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244375_Set-5%20Details%20Solution%202025-Cat-D.pdf",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF (Dhaka South regional), cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). Q1 (disk with hole and small disk) and Q2 (rotating ring with two masses) have figures cropped from the question PDF at 300 DPI. All 15 questions have 5 options (A-E). Q10 could NOT be verified against the official solution — the correct value sqrt(f1^2+f2^2) is in none of the printed options and the solution's option list differs from the paper's, so its answer is left null (see its notes). Q13's exact value 0.297 is in no option; the solution marks (D) 1/3 as the nearest intended answer, so (D) is recorded with the caveat in notes and why. All other 13 answers verified against the solution PDF and independently re-solved.",
  "title": "15th BdPhO (2025) — Category D, Regional Round, Question Set 5"
}
},
  nationalSets: {
  "15|A": {
  "questionCount": 4,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187682_National%20round%20Cat-A.pdf",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795187866_Solution%20Cat-A%202025%20National%20question.pdf",
  "set": "bdpho-15a-national",
  "title": "15th BdPhO (2025) — Category A, National Round — Written Problems with Worked Solutions",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF, cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). The paper prints no separate problem-level introduction, only problem titles and section introductions, so the problem-level q_en/q_bn below are brief framings of the sections; every section intro and sub-part prompt is transcribed verbatim. Cover instruction: if the two versions disagree, the data in the Bengali version prevails. All 30 sub-parts solved from first principles and cross-checked against the official solution; one disagreement is recorded (Problem 1, Section 3, part H).",
  "problems": [
    {
      "n": 1,
      "title_en": "Throwing Objects Upward Against Gravity",
      "title_bn": "অভিকর্ষের বিপরীতে উপরের দিকে বস্তু নিক্ষেপ",
      "marks": 42,
      "q_en": "Throwing objects upward against gravity — studied first without air resistance, then with a constant air-resistance force, and finally as a bouncing ball whose successive heights form a geometric series.",
      "q_bn": "অভিকর্ষের বিপরীতে উপরের দিকে বস্তু নিক্ষেপ — প্রথমে বায়ু প্রতিরোধ ছাড়া, তারপর ধ্রুবক বায়ু-প্রতিরোধী বলসহ, এবং শেষে লাফানো বল হিসেবে অধ্যয়ন করা হয়েছে, যার পরপর উচ্চতাগুলি একটি গুণোত্তর ধারা গঠন করে।",
      "fig": "olympiads-figs/bdpho-15a-national-p1-fig.png",
      "sections": [
        {
          "label": "1",
          "title_en": "Projectile Motion Ignoring Air Resistance — Kinematics",
          "title_bn": "বায়ু প্রতিরোধ উপেক্ষা করে প্রক্ষেপকের গতি — গতিবিদ্যা",
          "marks": 6,
          "q_en": "Consider a stone thrown vertically upward from an elevated point A above the ground level with an initial speed u. The only force acting on the stone is its weight w = mg, (a constant force acting downward), where g = acceleration due to gravity. In this analysis, we ignore the effects of air resistance. The stone reaches a maximum height, up to the point B, where it momentarily comes to rest before starting its downward motion. After some time, the stone reaches a point h below A, where its speed is twice the speed it had at a height h above A.",
          "q_bn": "ভূপৃষ্ঠ থেকে উপরের দিকে একটি উঁচু বিন্দু A থেকে উল্লম্বভাবে উপরের দিকে একটি পাথর নিক্ষেপ করা হলো। পাথরটির প্রাথমিক দ্রুতি u। পাথরের উপর ক্রিয়াশীল একমাত্র বল হলো এর ওজন w = mg, (একটি ধ্রুব বল, যা নিচের দিকে কাজ করে), যেখানে g = অভিকর্ষজ ত্বরণ। এই বিশ্লেষণে, আমরা বায়ু প্রতিরোধের প্রভাব উপেক্ষা করবো। পাথরটি সর্বোচ্চ উচ্চতায় B বিন্দুতে পৌঁছায়, যেখানে এটি তাৎক্ষণিকভাবে স্থির হয়ে তার নিম্নগামী গতি শুরু করে। কিছু সময় পরে, পাথরটি A এর নীচে h দূরত্বে পৌঁছায়, যেখানে এর দ্রুতি, পাথরটির A বিন্দুর উপরে h উচ্চতায় যে দ্রুতি ছিল তার দ্বিগুণ হয়।",
          "parts": [
            {
              "label": "A",
              "marks": 2,
              "q_en": "Determine the speed of the stone when it reaches a height h above A.",
              "q_bn": "পাথরটি A এর উপরে h উচ্চতায় পৌঁছালে তার দ্রুতি নির্ণয় কর।",
              "solution": "উপরের দিককে ধনাত্মক ধরি এবং নিক্ষেপণ বিন্দু A-তে y = 0 ধরি। আদি দ্রুতি u এবং অভিকর্ষজ ত্বরণ নিচের দিকে কাজ করায় ত্বরণ a = -g। গতির সমীকরণ v^2 = u^2 + 2as থেকে y = h উচ্চতায় $v_1^2 = u^2 - 2gh$ তাই $v_1 = \\sqrt{u^2 - 2gh}$ এখানে u^2 > 2gh ধরা হয়েছে, নইলে পাথরটি h উচ্চতায় পৌঁছাতেই পারত না।",
              "answer": "\\(v_1 = \\sqrt{u^2 - 2gh}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "B",
              "marks": 2,
              "q_en": "Find the speed of the stone when it reaches a distance h below A.",
              "q_bn": "পাথরটি A এর নীচে h দূরত্বে পৌঁছালে তার দ্রুতি নির্ণয় কর।",
              "solution": "A-র নীচে h দূরত্বে y = -h বসিয়ে পাই $v_2^2 = u^2 - 2g(-h) = u^2 + 2gh$ তাই $v_2 = \\sqrt{u^2 + 2gh}$ নিচে নামার সময় অভিকর্ষ পাথরটিকে ত্বরান্বিত করে বলে এই দ্রুতি ছোড়ার দ্রুতি u-এর চেয়ে বেশি।",
              "answer": "\\(v_2 = \\sqrt{u^2 + 2gh}\\)",
              "verifiedAgainstSolution": true,
              "notes": "প্রশ্নের বিবরণে বলা আছে A-র নীচে h-এ দ্রুতি A-র উপরে h-এ দ্রুতির দ্বিগুণ (v_2 = 2v_1); তা থেকে u^2 = 10gh/3 পাওয়া যায়। কিন্তু (A)–(C) অংশে শুধু u, g, h-এর মাধ্যমে দ্রুতি চাওয়া হয়েছে, তাই এই অতিরিক্ত শর্তটি উত্তরে ব্যবহৃত হয়নি।"
            },
            {
              "label": "C",
              "marks": 2,
              "q_en": "Find the maximum height h_max above A reached by the stone.",
              "q_bn": "পাথরটি A এর উপরে সর্বোচ্চ যে উচ্চতা h_max এ উঠে তা নির্ণয় কর।",
              "solution": "সর্বোচ্চ বিন্দু B-তে পাথরটি তাৎক্ষণিকভাবে থামে, অর্থাৎ v = 0। গতির সমীকরণে v = 0 এবং y = h_max বসিয়ে পাই $0 = u^2 - 2gh_{\\max}$ তাই $h_{\\max} = \\frac{u^2}{2g}$",
              "answer": "\\(h_{\\max} = \\frac{u^2}{2g}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            }
          ]
        },
        {
          "label": "2",
          "title_en": "Modelling Projectile Motion with Air Resistance — Dynamics",
          "title_bn": "বায়ু প্রতিরোধ বিবেচনা করে প্রক্ষেপকের গতির মডেলিং — বলবিদ্যা",
          "marks": 12,
          "q_en": "In this problem, we will analyze the vertical motion of an object thrown upward while accounting for air resistance. We model air resistance as a force, F_a, acting opposite to the motion. Consider another object of mass m thrown vertically upward. As always, gravity acts downward with a force equal to the object's weight i.e. w = mg. Assume that the air is heavy and that a constant resistive force F_a acts in the direction opposite to the object's motion. In reality, the resistive force depends on the object's speed and is often proportional to the square or even the fourth power of the speed, i.e. F_a is proportional to v^2 or v^4. However, for simplicity, we assume a constant resistive force in this model. Due to air resistance, the time of ascent (t_1) is no longer equal to the time of descent (t_2). This is because, during ascent, the resistive force acts in the same direction as gravity, while during descent, it acts opposite to gravity. Similarly, the initial speed (u) at which the object is thrown does not equal the final speed (v) at which the object returns to the ground.",
          "q_bn": "এই প্রশ্নে, আমরা বায়ু প্রতিরোধ বিবেচনা করে উপরের দিকে নিক্ষিপ্ত বস্তুর উল্লম্ব গতি বিশ্লেষণ করবো। বায়ু প্রতিরোধকে আমরা গতির বিপরীতে ক্রিয়াশীল একটি বল, F_a এর দ্বারা মডেল করবো। উল্লম্বভাবে উপরে নিক্ষিপ্ত m ভরের আরেকটি বস্তু বিবেচনা কর। সবসময়ের মতো অভিকর্ষ বল বস্তুর ওজনের সমান বলের দ্বারা নীচের দিকে কাজ করে অর্থাৎ w = mg। ধরে নাও যে বায়ু ভারী এবং একটি ধ্রুবক প্রতিরোধী বল F_a বস্তুর গতির বিপরীত দিকে কাজ করে। বাস্তবে, প্রতিরোধী বল বস্তুর গতির উপর নির্ভর করে এবং প্রায়শই গতির বর্গ বা এমনকি চতুর্থ শক্তির সমানুপাতিক, অর্থাৎ F_a গতির বর্গ বা চতুর্থ শক্তির সমানুপাতিক। তবে, সরলতার জন্য, আমরা এই মডেলে একটি ধ্রুব প্রতিরোধী বল ধরে নিবো। বায়ু প্রতিরোধের কারণে, আরোহণের সময় (t_1) আর অবতরণের সময় (t_2) সমান নয়। কারণ, আরোহণের সময়, প্রতিরোধী বল অভিকর্ষ বলের দিকেই কাজ করে, অন্যদিকে অবতরণের সময়, এটি অভিকর্ষের বিপরীতে কাজ করে। একইভাবে, বস্তুটিকে যে প্রাথমিক দ্রুতিতে নিক্ষেপ করা হয় তা চূড়ান্ত দ্রুতি (v) এর সমান নয় যা নিয়ে বস্তুটি মাটিতে ফিরে আসে।",
          "parts": [
            {
              "label": "A",
              "marks": 2,
              "q_en": "Set up the equations of motion using Newton's second law of motion for both the upward and downward motion of the object.",
              "q_bn": "বস্তুর ঊর্ধ্বমুখী এবং নিম্নমুখী উভয় গতির জন্য নিউটনের দ্বিতীয় গতিসূত্র ব্যবহার করে গতির সমীকরণগুলি লিখ।",
              "solution": "বস্তুর ভর m, অভিকর্ষজ ত্বরণ g এবং ধ্রুবক প্রতিরোধী বল F_a। উপরে ওঠার সময় অভিকর্ষ এবং বাতাসের বাধা দুটোই নিচের দিকে কাজ করে। উপরের দিককে ধনাত্মক ধরলে নিউটনের দ্বিতীয় সূত্র থেকে $ma = -mg - F_a$ অর্থাৎ $a_{\\uparrow} = -\\left(g + \\frac{F_a}{m}\\right)$ নিচে নামার সময় অভিকর্ষ নিচের দিকে কাজ করে, কিন্তু বাতাসের বাধা উপরের দিকে কাজ করে। নিচের দিককে ধনাত্মক ধরলে $ma = mg - F_a$ অর্থাৎ $a_{\\downarrow} = g - \\frac{F_a}{m}$ বস্তুটি নিচে নামতে হলে F_a < mg হতে হবে, যাতে নিম্নমুখী লব্ধি বল ধনাত্মক থাকে।",
              "answer": "\\(a_{\\uparrow} = -(g + F_a/m)\\) (উপরের দিক ধনাত্মক); \\(a_{\\downarrow} = g - F_a/m\\) (নিচের দিক ধনাত্মক)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "B",
              "marks": 2,
              "q_en": "Identify the speed (v_1) of the object at the maximum position and hence express the time of ascent (t_1) and the initial speed (u) in terms of F_a, m, g and h.",
              "q_bn": "সর্বোচ্চ অবস্থানে বস্তুর দ্রুতি (v_1) কী তা চিন্তা করে দেখো এবং এর মান ব্যবহার করে, F_a, m, g এবং h এর মাধ্যমে আরোহণের সময় (t_1) এবং প্রাথমিক দ্রুতি (u) কে প্রকাশ কর।",
              "fig": "olympiads-figs/bdpho-15a-national-p1s2-fig.png",
              "solution": "সর্বোচ্চ উচ্চতায় বস্তুটি মুহূর্তের জন্য থেমে যায়, তাই সেখানে দ্রুতি $v_1 = 0$ v = u + at সমীকরণে শেষ বেগ শূন্য এবং ওঠার সময়ের মন্দন g + F_a/m বসিয়ে পাই $0 = u - \\left(g + \\frac{F_a}{m}\\right) t_1$ তাই $t_1 = \\frac{u}{g + F_a/m} = \\frac{mu}{mg + F_a}$ আবার v^2 = u^2 + 2as সমীকরণে শেষ দ্রুতি শূন্য এবং সরণ h বসিয়ে পাই $0 = u^2 - 2\\left(g + \\frac{F_a}{m}\\right)h$ তাই $u = \\sqrt{2h\\left(g + \\frac{F_a}{m}\\right)}$ এই u-এর মান t_1-এর সমীকরণে বসিয়ে পাই $t_1 = \\sqrt{\\frac{2hm}{mg + F_a}}$",
              "answer": "\\(v_1 = 0\\); \\(u = \\sqrt{2h(g + F_a/m)}\\); \\(t_1 = \\sqrt{2hm/(mg + F_a)}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "C",
              "marks": 2,
              "q_en": "For the descent, the initial speed is the speed at the maximum height (v_1). The final speed is v. Find v in terms of F_a, m, g and h.",
              "q_bn": "অবতরণের জন্য, প্রাথমিক দ্রুতি হলো সর্বোচ্চ উচ্চতায় দ্রুতি (v_1)। চূড়ান্ত দ্রুতি হলো v। F_a, m, g এবং h এর মাধ্যমে চূড়ান্ত দ্রুতি v কে প্রকাশ কর।",
              "solution": "বস্তুটি সর্বোচ্চ বিন্দু থেকে স্থির অবস্থা থেকে যাত্রা শুরু করে h দূরত্ব নিচে নামে। নিচের দিকের ত্বরণ g - F_a/m। আদিবেগ শূন্য ধরে v^2 = u^2 + 2as সূত্র ব্যবহার করলে পাই $v^2 = 2\\left(g - \\frac{F_a}{m}\\right)h$ তাই $v = \\sqrt{2h\\left(g - \\frac{F_a}{m}\\right)}$ বায়ুর বাধার কারণে এই চূড়ান্ত দ্রুতি v ছোড়ার দ্রুতি u-এর চেয়ে কম হয়।",
              "answer": "\\(v = \\sqrt{2h(g - F_a/m)}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "D",
              "marks": 3,
              "q_en": "Hence, find the ratio of the time of descent to the time of ascent i.e. t_2:t_1 in terms of F_a, m, and g.",
              "q_bn": "উপরের ফলাফলের ভিত্তিতে অবতরণের সময় এবং আরোহণের সময় অনুপাত অর্থাৎ t_2:t_1 কে F_a, m, এবং g এর মাধ্যমে প্রকাশ কর।",
              "solution": "ধরি নিচে নামার সময় t_2। বস্তুটি স্থির অবস্থা থেকে নামতে শুরু করে, তাই h = (1/2)a t_2^2 থেকে $h = \\frac{1}{2}\\left(g - \\frac{F_a}{m}\\right) t_2^2$ তাই $t_2 = \\sqrt{\\frac{2hm}{mg - F_a}}$ (B) অংশ থেকে $t_1 = \\sqrt{\\frac{2hm}{mg + F_a}}$ ভাগ করে পাই $\\frac{t_2}{t_1} = \\sqrt{\\frac{mg + F_a}{mg - F_a}}$ অর্থাৎ $t_2 : t_1 = \\sqrt{mg + F_a} : \\sqrt{mg - F_a}$ উপরে ওঠার সময়ের মন্দনের তুলনায় নিচে নামার সময়ের ত্বরণ কম হওয়ায় নামতে বেশি সময় লাগে, তাই অনুপাতটি 1-এর বেশি।",
              "answer": "\\(t_2:t_1 = \\sqrt{(mg + F_a)/(mg - F_a)}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "E",
              "marks": 3,
              "q_en": "Check the validity of your result by putting F_a = 0 and explain your answer.",
              "q_bn": "F_a = 0 বসিয়ে তোমার ফলাফলের বৈধতা পরীক্ষা কর এবং তোমার উত্তর ব্যাখ্যা কর।",
              "solution": "(D)-এর অনুপাতে F_a = 0 বসালে পাই $\\frac{t_2}{t_1} = \\sqrt{\\frac{mg}{mg}} = 1$ অর্থাৎ $t_2 = t_1$ একইভাবে (B) ও (C) থেকে F_a = 0 হলে u = sqrt(2gh) এবং v = sqrt(2gh), অর্থাৎ v = u। বাতাসের বাধা না থাকলে সর্বোচ্চ বিন্দুর সাপেক্ষে গতিটি প্রতিসম হয়: একই উল্লম্ব দূরত্ব উঠতে এবং নামতে বস্তুটির সমান সময় লাগে এবং ফিরে আসার দ্রুতি ছোড়ার দ্রুতির সমান হয়। ফলাফলটি প্রত্যাশিত সীমার সাথে মিলে যায়, তাই বৈধ।",
              "answer": "\\(F_a = 0\\) হলে \\(t_2 = t_1\\) এবং \\(v = u\\) — গতি প্রতিসম",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [1+2]."
            }
          ]
        },
        {
          "label": "3",
          "title_en": "Summing the Series — Bouncing Ball",
          "title_bn": "সিরিজ সমষ্টি — লাফানো বল",
          "marks": 24,
          "q_en": "A ball is thrown straight upward, reaching a maximum height of h. It then falls back to ground level and bounces repeatedly. With each bounce, some energy is lost due to its partial conversion into sound and heat. As a result, the ball does not have enough energy to return to its original height. After each bounce, the ball reaches a fraction f of its previous height i.e., the new height is yf where y is the previous height. Since 0 < f < 1, the ball continues bouncing but eventually stops after a long time. It is given that for x < 1, 1 + x + x^2 + x^3 + ... = 1/(1 - x).",
          "q_bn": "একটি বলকে সোজা উপরের দিকে ছুঁড়ে ফেলা হলে এটি সর্বোচ্চ h উচ্চতায় পৌঁছায়। তারপর এটি মাটিতে ফিরে আসে এবং বারবার লাফ দেয়। প্রতিটি লাফ বা বাউন্সে, আংশিকভাবে শব্দ এবং তাপে রূপান্তরিত হওয়ার কারণে কিছু শক্তি নষ্ট হয়। ফলস্বরূপ, বলটি তার পূর্বের উচ্চতায় ফিরে যাওয়ার জন্য এর পর্যাপ্ত শক্তি থাকে না। প্রতিটি বাউন্সের পরে, বলটি তার পূর্ববর্তী উচ্চতার একটি ভগ্নাংশ f এ পৌঁছায় অর্থাৎ, নতুন উচ্চতা হল yf যেখানে y হল পূর্ববর্তী উচ্চতা। যেহেতু 0 < f < 1, বলটি বাউন্স বা লাফ দিতে থাকবে এবং অবশেষে দীর্ঘ সময় পরে থেমে যাবে। দেওয়া আছে যে x < 1 এর জন্য 1 + x + x^2 + x^3 + ... = 1/(1 - x)।",
          "parts": [
            {
              "label": "A",
              "marks": 2,
              "q_en": "Calculate the total path or distance traveled by the ball in up-down journey in its first bounce.",
              "q_bn": "প্রথম বাউন্সে বলের দ্বারা ভ্রমণ করা উপর-নিচ যাত্রার মোট পথ বা দূরত্ব নির্ণয় কর।",
              "fig": "olympiads-figs/bdpho-15a-national-p1s3-fig.png",
              "solution": "বলটি শুরুতে h উচ্চতায় ওঠে, তারপর মাটিতে ফিরে আসে। প্রথম বাউন্সের উপর-নিচ যাত্রায় এটি h দূরত্ব উপরে ওঠে এবং h দূরত্ব নিচে নামে, তাই মোট পথ $D_1 = h + h = 2h$",
              "answer": "\\(D_1 = 2h\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "B",
              "marks": 3,
              "q_en": "Calculate the total path or distance traveled by the ball in the second bounce, the third bounce, etc.",
              "q_bn": "দ্বিতীয় বাউন্স, তৃতীয় বাউন্স ইত্যাদিতে বলের দ্বারা ভ্রমণ করা উপর-নিচ যাত্রার মোট পথ বা দূরত্ব নির্ণয় কর।",
              "solution": "প্রতিটি বাউন্সের পর সর্বোচ্চ উচ্চতা আগের উচ্চতার f ভগ্নাংশ হয়, তাই ধারাবাহিক সর্বোচ্চ উচ্চতাগুলি হল h, hf, hf^2, hf^3, ... দ্বিতীয় যাত্রায় বলটি hf উচ্চতায় পৌঁছায়, তাই $D_2 = 2hf$ তৃতীয় যাত্রায় hf^2 উচ্চতায় পৌঁছায়, তাই $D_3 = 2hf^2$ সাধারণভাবে, n-তম উপর-নিচ যাত্রায় অতিক্রান্ত দূরত্ব $D_n = 2hf^{n-1}$",
              "answer": "\\(D_2 = 2hf\\); \\(D_3 = 2hf^2\\); \\(D_n = 2hf^{n-1}\\)",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [2+1]."
            },
            {
              "label": "C",
              "marks": 4,
              "q_en": "Now sum all the round-trip distances to find the total path length traveled by the ball. Although the number of terms in the series is infinite, each successive term decreases, and hence the sum will be finite.",
              "q_bn": "এখন সম্পূর্ণ গতিকালে বল দ্বারা ভ্রমণ করা মোট পথ বা দূরত্ব বের করার জন্য সমস্ত রাউন্ড-ট্রিপ দূরত্ব যোগ কর। যদিও এই যোগের সিরিজে পদের সংখ্যা অসীম কিন্তু প্রতিটি ধারাবাহিক পদ ক্রমশ হ্রাস পায়, এবং তাই যোগফল সসীম হবে।",
              "solution": "সমস্ত যাত্রার দূরত্ব যোগ করে মোট অতিক্রান্ত দূরত্ব পাই $D_{\\text{total}} = 2h + 2hf + 2hf^2 + \\cdots = 2h(1 + f + f^2 + \\cdots)$ 0 < f < 1 বলে প্রদত্ত গুণোত্তর ধারার সূত্র থেকে $1 + f + f^2 + \\cdots = \\frac{1}{1 - f}$ তাই $D_{\\text{total}} = \\frac{2h}{1 - f}$ পদের সংখ্যা অসীম হলেও প্রতিটি পদ আগেরটির f গুণ (f < 1) হওয়ায় ধারাটি অভিসারী হয় এবং সমষ্টি সসীম থাকে।",
              "answer": "\\(D_{\\text{total}} = 2h/(1 - f)\\)",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [2+2]."
            },
            {
              "label": "D",
              "marks": 2,
              "q_en": "Calculate the time taken for the ball's up-and-down journey during the first bounce.",
              "q_bn": "প্রথম বাউন্সে বলের উপর-নিচ যাত্রার সময়কাল নির্ণয় কর।",
              "solution": "বাতাসের বাধা ছাড়া h উচ্চতায় উঠতে আদি দ্রুতি u = sqrt(2gh) লাগে। উপরে ওঠার সময় t_up = u/g, অর্থাৎ $t_{\\text{up}} = \\sqrt{\\frac{2h}{g}}$ নিচে নামতেও একই সময় লাগে, তাই প্রথম বাউন্সের উপর-নিচ যাত্রার সময় $t_1 = 2\\sqrt{\\frac{2h}{g}}$",
              "answer": "\\(t_1 = 2\\sqrt{2h/g}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "E",
              "marks": 2,
              "q_en": "Calculate the time taken for the up-and-down journey in the second bounce, considering the reduced height it reaches.",
              "q_bn": "দ্বিতীয় বাউন্সের জন্য বলটি যে হ্রাসপ্রাপ্ত উচ্চতায় পৌঁছাবে তা বিবেচনা করে উপর-নিচ যাত্রার সময়কাল নির্ণয় কর।",
              "solution": "দ্বিতীয় যাত্রায় সর্বোচ্চ উচ্চতা hf। (D)-এর সূত্রে h-এর জায়গায় hf বসিয়ে পাই $t_2 = 2\\sqrt{\\frac{2hf}{g}} = 2\\sqrt{\\frac{2h}{g}}\\sqrt{f}$",
              "answer": "\\(t_2 = 2\\sqrt{2h/g}\\,\\sqrt{f}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "F",
              "marks": 4,
              "q_en": "Determine the time taken for the up-and-down journey in the third bounce and find the factor by which the durations of the up-and-down journey in successive bounces decreases.",
              "q_bn": "তৃতীয় বাউন্সে উপর-নিচ যাত্রার সময়কাল নির্ণয় কর এবং পরপর দুটি বাউন্সে উপর-নিচ যাত্রার সময়কাল যে সহগ দ্বারা কমে তা নির্ণয় কর।",
              "solution": "তৃতীয় যাত্রায় সর্বোচ্চ উচ্চতা hf^2, তাই $t_3 = 2\\sqrt{\\frac{2hf^2}{g}} = 2\\sqrt{\\frac{2h}{g}}f$ পরপর দুটি যাত্রার সময়কালের অনুপাত $\\frac{t_{n+1}}{t_n} = \\sqrt{\\frac{hf^n}{hf^{n-1}}} = \\sqrt{f}$ অর্থাৎ প্রতিটি বাউন্সের যাত্রার সময়কাল আগেরটির sqrt(f) গুণ হয় — সময়কাল sqrt(f) সহগ দ্বারা কমে।",
              "answer": "\\(t_3 = 2\\sqrt{2h/g}\\,f\\); \\(t_{n+1}/t_n = \\sqrt{f}\\)",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [2+2]."
            },
            {
              "label": "G",
              "marks": 3,
              "q_en": "Sum all the durations of the up-and-down journeys in the bounces to find the total time taken before the ball effectively comes to rest.",
              "q_bn": "বলটি কার্যকরীভাবে স্থির হওয়ার আগে মোট কত সময় লাগে তা বের করার জন্য সমস্ত বাউন্সের উপর-নিচ যাত্রার সময়কালসমূহ যোগ কর।",
              "solution": "মোট সময় হল সব যাত্রার সময়কালের যোগফল $t_{\\text{total}} = t_1 + t_2 + t_3 + \\cdots = 2\\sqrt{\\frac{2h}{g}}\\left(1 + \\sqrt{f} + (\\sqrt{f})^2 + \\cdots\\right)$ এটি sqrt(f) সাধারণ অনুপাতবিশিষ্ট একটি গুণোত্তর ধারা এবং sqrt(f) < 1 বলে এর সমষ্টি 1/(1 - sqrt(f))। তাই $t_{\\text{total}} = \\frac{2\\sqrt{2h/g}}{1 - \\sqrt{f}}$",
              "answer": "\\(t_{\\text{total}} = 2\\sqrt{2h/g}/(1 - \\sqrt{f})\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "H",
              "marks": 4,
              "q_en": "Calculate the average speed of the bouncing ball over the entire bouncing motion. What average speed should you get if the fraction f is zero i.e. the ball always bounces back to the same height? Explain and justify your result.",
              "q_bn": "সমগ্র বাউন্সিং গতির জন্য বাউন্সিং বলের গড় দ্রুতি নির্ণয় কর। যদি f ভগ্নাংশটি শূন্য হয় অর্থাৎ বলটি সর্বদা একই উচ্চতায় ফিরে আসে, তাহলে কত গড় দ্রুতি হবে? তোমার উত্তর ব্যাখ্যা কর এবং এর পক্ষে যুক্তি দাও।",
              "solution": "গড় দ্রুতি হল মোট দূরত্ব ভাগ মোট সময়: $v_{\\text{avg}} = \\frac{D_{\\text{total}}}{t_{\\text{total}}} = \\frac{2h/(1 - f)}{2\\sqrt{2h/g}/(1 - \\sqrt{f})}$ 1 - f = (1 - sqrt(f))(1 + sqrt(f)) ব্যবহার করে কাটাকাটি করলে পাই $v_{\\text{avg}} = \\frac{\\sqrt{gh/2}}{1 + \\sqrt{f}}$ বিশেষ ক্ষেত্র f = 0: বলটি মাটিতে পড়ার পর আর লাফ দেয় না, অর্থাৎ কেবল প্রথমবার উপর-নিচ যাত্রাটিই সম্পন্ন করে। মোট দূরত্ব 2h এবং মোট সময় 2 sqrt(2h/g), তাই $v_{\\text{avg}} = \\frac{2h}{2\\sqrt{2h/g}} = \\sqrt{\\frac{gh}{2}}$ এটি সংশোধিত সাধারণ সূত্রে f = 0 বসিয়ে পাওয়া মানের সাথে পুরোপুরি মিলে যায়।",
              "answer": "\\(v_{\\text{avg}} = \\sqrt{gh/2}/(1 + \\sqrt{f})\\); \\(f = 0\\) হলে \\(v_{\\text{avg}} = \\sqrt{gh/2}\\)",
              "verifiedAgainstSolution": false,
              "notes": "DISAGREEMENT with the official solution: the official solution gives the general average speed as sqrt(2gh)/(1 + sqrt(f)), which is twice too large. Check with numbers: h = 10 m, g = 10 m/s^2, f = 0.25 gives D_total = 26.67 m and t_total = 5.66 s, so v_avg = 4.71 m/s, matching sqrt(gh/2)/(1 + sqrt(f)) = 7.07/1.5, not the official 9.43 m/s. The official special-case value sqrt(gh/2) is correct under the literal f = 0 reading, but its claim that it matches the general formula is wrong: it matches the official (wrong) general formula only when f = 1 is substituted, because of the factor-2 error. Also the question wording itself is self-contradictory: f = 0 means no rebound at all, while 'always bounces back to the same height' means f = 1. Under the f = 1 reading the limiting average speed is sqrt(gh/2)/2. Printed marks [2+2]."
            }
          ]
        }
      ]
    },
    {
      "n": 2,
      "title_en": "Power and Utility of Dimensional Analysis",
      "title_bn": "মাত্রিক বিশ্লেষণের ক্ষমতা এবং উপযোগিতা",
      "marks": 20,
      "q_en": "The power and utility of dimensional analysis — building the fundamental Planck scales from h, c and G, and finding how a pulsating star's frequency depends on its size.",
      "q_bn": "মাত্রিক বিশ্লেষণের ক্ষমতা এবং উপযোগিতা — h, c এবং G থেকে মৌলিক প্ল্যাঙ্ক স্কেল গঠন এবং একটি স্পন্দনশীল নক্ষত্রের কম্পাঙ্ক তার আকারের উপর কীভাবে নির্ভর করে তা নির্ণয়।",
      "sections": [
        {
          "label": "4",
          "title_en": "Fundamental Mass, Length, and Time Scales",
          "title_bn": "মৌলিক ভর, দৈর্ঘ্য এবং সময় স্কেল",
          "marks": 10,
          "q_en": "All physical quantities can be expressed in terms of one or more (i.e. in a combination) of the seven fundamental dimensions: length [L], mass [M], electric current [I], time [T], luminous intensity [C], amount of substance [N], and temperature [theta]. For example, the dimensions of speed or velocity are: [c] = [v] = [x/t] = [L/T]. Similarly, the dimensions of force are: [F] = [ma] = [mv/t] = [MLT^-2], etc. The dimensions of Planck's constant are: [h] = [mvr] = [MLT^-1 L] = [ML^2 T^-1]. The dimensions of the universal constant of gravitation can be determined from Newton's law of universal gravitation i.e. F = G m_1 m_2 / d^2. Every equation of physics must be dimensionally consistent in the sense that (a) all terms being added must have the same dimensions, and (b) the dimensions of the quantities on both sides of an equation must match.",
          "q_bn": "সকল ভৌত রাশিকে সাতটি মৌলিক মাত্রার একটির বা একাধিক (অর্থাৎ সংমিশ্রণ) এর দ্বারা প্রকাশ করা যেতে পারে যেগুলো হলো: দৈর্ঘ্য [L], ভর [M], বৈদ্যুতিক প্রবাহ [I], সময় [T], আলোক ঔজ্জ্বল্য [C], পদার্থের পরিমাণ [N], এবং তাপমাত্রা [θ]। উদাহরণস্বরূপ, দ্রুতি বা বেগের মাত্রা হল: [c] = [v] = [x/t] = [L/T]। একইভাবে, বলের মাত্রা হল: [F] = [ma] = [mv/t] = [MLT^-2], ইত্যাদি। প্ল্যাঙ্কের ধ্রুবকের মাত্রা হল: [h] = [mvr] = [MLT^-1 L] = [ML^2 T^-1]। সার্বজনীন মহাকর্ষীয় ধ্রুবকের মাত্রা নিউটনের সার্বজনীন মহাকর্ষের সূত্র অর্থাৎ F = G m_1 m_2 / d^2 থেকে নির্ধারণ করা যেতে পারে। পদার্থবিদ্যার প্রতিটি সমীকরণ মাত্রিকভাবে সামঞ্জস্যপূর্ণ হতে হবে এই অর্থে যে (ক) যোগ করা সমস্ত পদের মাত্রা একই হতে হবে এবং (খ) সমীকরণের উভয় রাশিসমূহের পরিমাণের মাত্রা অবশ্যই মিলতে হবে।",
          "parts": [
            {
              "label": "A",
              "marks": 4,
              "q_en": "Use Planck's constant (h), the speed of light in vacuum (c) and the universal gravitational constant (G) as the fundamental quantities. Express a mass scale, called Planck's mass M_P, in terms of h, c and G using dimensional analysis.",
              "q_bn": "মৌলিক রাশি হিসেবে প্ল্যাঙ্কের ধ্রুবক (h), শূন্যস্থানে আলোর গতি (c) এবং সার্বজনীন মহাকর্ষীয় ধ্রুবক (G) ব্যবহার কর। মাত্রিক বিশ্লেষণ ব্যবহার করে প্ল্যাঙ্কের ভর M_P নামক একটি ভর স্কেলকে h, c এবং G এর মাধ্যমে প্রকাশ কর।",
              "solution": "প্রয়োজনীয় মাত্রাগুলি হল $[h] = ML^2T^{-1}, \\quad [c] = LT^{-1}, \\quad [G] = M^{-1}L^3T^{-2}$ যেখানে [G] পাওয়া যায় F = G m_1 m_2 / d^2 থেকে। ধরি প্ল্যাঙ্কের ভর $M_P = h^a c^b G^d$ উভয় পক্ষের মাত্রা সমান ধরে পাই $[M] = (ML^2T^{-1})^a (LT^{-1})^b (M^{-1}L^3T^{-2})^d = M^{a-d} L^{2a+b+3d} T^{-a-b-2d}$ M, L, T-এর ঘাত সমান ধরে তিনটি সমীকরণ পাই: $a - d = 1, \\quad 2a + b + 3d = 0, \\quad -a - b - 2d = 0$ তৃতীয় সমীকরণ থেকে b = -a - 2d। এটি দ্বিতীয় সমীকরণে বসিয়ে পাই 2a - a - 2d + 3d = 0, অর্থাৎ a + d = 0, তাই a = -d। এখন a - d = 1 থেকে -2d = 1, অর্থাৎ $d = -\\frac{1}{2}, \\quad a = \\frac{1}{2}, \\quad b = \\frac{1}{2}$ তাই $M_P = h^{1/2} c^{1/2} G^{-1/2} = \\sqrt{\\frac{hc}{G}}$",
              "answer": "\\(M_P = \\sqrt{hc/G}\\)",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [3+1]. প্রশ্নপত্রে h (প্ল্যাঙ্কের ধ্রুবক) ব্যবহৃত হয়েছে, h-bar নয়; তাই ফলাফল h-এর মাধ্যমে দেওয়া হয়েছে।"
            },
            {
              "label": "B",
              "marks": 3,
              "q_en": "Now using the dimensions of Planck's constant h and that of the speed of light in a vacuum c, express a length scale, known as Planck length L_P in terms of in terms of h, c and G.",
              "q_bn": "এখন প্ল্যাঙ্কের ধ্রুবক h এবং শূন্যস্থানে আলোর দ্রুতি c এর মাত্রা ব্যবহার করে, প্ল্যাঙ্ক দৈর্ঘ্য L_P নামে পরিচিত একটি দৈর্ঘ্য স্কেলকে h, c এবং G এর মাধ্যমে প্রকাশ কর।",
              "solution": "ধরি $L_P = h^a c^b G^d$ এখানে প্রয়োজনীয় মাত্রা হল M^0 L^1 T^0, তাই ঘাত সমান ধরে পাই: $a - d = 0, \\quad 2a + b + 3d = 1, \\quad -a - b - 2d = 0$ প্রথম সমীকরণ থেকে a = d। তৃতীয় সমীকরণ থেকে b = -a - 2d = -3d। দ্বিতীয় সমীকরণে মান বসিয়ে পাই 2d - 3d + 3d = 1, অর্থাৎ 2d = 1। তাই $d = a = \\frac{1}{2}, \\quad b = -\\frac{3}{2}$ সুতরাং $L_P = h^{1/2} c^{-3/2} G^{1/2} = \\sqrt{\\frac{hG}{c^3}}$",
              "answer": "\\(L_P = \\sqrt{hG/c^3}\\)",
              "verifiedAgainstSolution": true,
              "notes": "প্রশ্নপত্রের ইংরেজি বাক্যে 'in terms of' দুবার ছাপা হয়েছে; যেমন ছাপা তেমনই রাখা হয়েছে।"
            },
            {
              "label": "C",
              "marks": 3,
              "q_en": "Now using dimensional analysis express a time scale, called Planck time T_P in terms of h, c and G.",
              "q_bn": "এখন মাত্রিক বিশ্লেষণ ব্যবহার করে প্ল্যাঙ্ক সময় T_P নামে পরিচিত একটি সময় স্কেলকে h, c এবং G এর মাধ্যমে প্রকাশ কর।",
              "solution": "একইভাবে ধরি $T_P = h^a c^b G^d$ প্রয়োজনীয় মাত্রা হল M^0 L^0 T^1, তাই ঘাত সমান ধরে পাই: $a - d = 0, \\quad 2a + b + 3d = 0, \\quad -a - b - 2d = 1$ যেহেতু a = d, দ্বিতীয় সমীকরণ থেকে পাই b = -5d। তৃতীয় সমীকরণে মান বসালে -d + 5d - 2d = 1, অর্থাৎ 2d = 1। তাই $a = d = \\frac{1}{2}, \\quad b = -\\frac{5}{2}$ সুতরাং $T_P = h^{1/2} c^{-5/2} G^{1/2} = \\sqrt{\\frac{hG}{c^5}}$ লক্ষ কর যে T_P = L_P / c, যা আলোর গতিতে প্ল্যাঙ্ক দৈর্ঘ্য অতিক্রম করতে যে সময় লাগে তার সাথে সামঞ্জস্যপূর্ণ।",
              "answer": "\\(T_P = \\sqrt{hG/c^5}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            }
          ]
        },
        {
          "label": "5",
          "title_en": "Vibrating Stars",
          "title_bn": "স্পন্দনশীল নক্ষত্র",
          "marks": 10,
          "q_en": "Certain stars pulsate periodically, changing their radius, temperature, and luminosity with a fixed period T of their own. A class of such pulsating stars, known as Cepheid variables, is used to measure the distances to the galaxies in which they reside. Consider a vibrating star with an oscillation frequency nu. Let R be its radius, rho its mass density, and G Newton's universal gravitational constant. Assume that the frequency nu depends on R, rho and G satisfying the dimensional relation: nu is proportional to R^a rho^b G^c or equivalently, nu = k R^a rho^b G^c, where k is a dimensionless proportionality constant.",
          "q_bn": "কিছু নক্ষত্র তাদের কোনো নির্দিষ্ট সময়কাল T তে পর্যায়ক্রমে স্পন্দিত হয়। এতে তাদের ব্যাসার্ধ, তাপমাত্রা এবং উজ্জ্বলতার পর্যাবৃত্ত পরিবর্তন ঘটে। এই ধরনের স্পন্দিত নক্ষত্রের একটি শ্রেণী হলো সেফিড ভেরিয়েবল যাদের দ্বারা তারা যে ছায়াপথগুলিতে বাস করে তাদের দূরত্ব পরিমাপ করা যায়। একটি স্পন্দনশীল নক্ষত্র বিবেচনা কর যার দোলন কম্পাঙ্ক হলো ν। ধরা যাক R হল এর ব্যাসার্ধ, ρ এর ভর ঘনত্ব এবং G নিউটনের সার্বজনীন মহাকর্ষীয় ধ্রুবক। ধরে নাও যে কম্পাঙ্ক ν, R, ρ এবং G এর উপর এমনভাবে নির্ভর করে যে এরা একটি মাত্রিক সম্পর্ক মেনে চলে: ν, R^a ρ^b G^c-এর সমানুপাতিক অথবা এর সমতুল্য, ν = k R^a ρ^b G^c, যেখানে k হল একটি মাত্রাবিহীন আনুপাতিক ধ্রুবক।",
          "parts": [
            {
              "label": "A",
              "marks": 2,
              "q_en": "Express the dimensions of the pulsation frequency nu in terms of the fundamental dimensions [M], [L] and [T].",
              "q_bn": "মৌলিক মাত্রা [M], [L] এবং [T] এর মাধ্যমে স্পন্দন কম্পাঙ্ক ν এর মাত্রা প্রকাশ কর।",
              "solution": "কম্পাঙ্ক হল একক সময়ে সম্পন্ন দোলনের সংখ্যা। দোলনের সংখ্যা মাত্রাবিহীন, তাই কম্পাঙ্কের মাত্রা সময়ের মাত্রার বিপরীত: $[\\nu] = T^{-1} = M^0 L^0 T^{-1}$",
              "answer": "\\([\\nu] = T^{-1}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "B",
              "marks": 5,
              "q_en": "Now write the dimensions of R, rho and G in terms of the fundamental dimensions [M], [L] and [T] and equate the powers of [M], [L] and [T] from both sides to obtain a system of three linear equations in a, b, and c.",
              "q_bn": "এখন মৌলিক মাত্রা [M], [L] এবং [T] এর মাধ্যমে R, ρ এবং G এর মাত্রা লিখ এবং উভয় দিক থেকে [M], [L] এবং [T] এর ঘাত সমান ধরে a, b, এবং c তে তিনটি রৈখিক সমীকরণের একটি সিস্টেম বা ব্যবস্থা বের কর।",
              "solution": "চলকগুলির মাত্রা হল $[R] = L, \\quad [\\rho] = ML^{-3}, \\quad [G] = M^{-1}L^3T^{-2}$ মাত্রিক সম্পর্কে বসিয়ে পাই $T^{-1} = L^a (ML^{-3})^b (M^{-1}L^3T^{-2})^c = M^{b-c} L^{a-3b+3c} T^{-2c}$ উভয় পক্ষে [M], [L] এবং [T]-এর ঘাত সমান ধরে তিনটি রৈখিক সমীকরণ পাই। ভরের ঘাত: $b - c = 0$ দৈর্ঘ্যের ঘাত: $a - 3b + 3c = 0$ সময়ের ঘাত: $-2c = -1$",
              "answer": "\\(b - c = 0\\); \\(a - 3b + 3c = 0\\); \\(-2c = -1\\)",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [2+3]."
            },
            {
              "label": "C",
              "marks": 3,
              "q_en": "Solve the three equations to determine how the frequency nu depends on R.",
              "q_bn": "কম্পাঙ্ক ν কীভাবে R এর উপর নির্ভর করে তা নির্ধারণ করতে এই তিনটি সমীকরণ সমাধান কর।",
              "solution": "সময়ের সমীকরণ থেকে পাই $c = \\frac{1}{2}$ ভরের সমীকরণ থেকে পাই $b = c = \\frac{1}{2}$ দৈর্ঘ্যের সমীকরণে মান বসিয়ে পাই $a - 3\\left(\\frac{1}{2}\\right) + 3\\left(\\frac{1}{2}\\right) = 0$ তাই $a = 0$ অতএব $\\nu = k R^0 \\rho^{1/2} G^{1/2} = k\\sqrt{G\\rho}$ এই মাত্রিক মডেল অনুসারে কম্পাঙ্ক নক্ষত্রের ব্যাসার্ধের ওপর নির্ভর করে না; কম্পাঙ্ক নক্ষত্রের ঘনত্বের বর্গমূলের সমানুপাতিক।",
              "answer": "\\(\\nu = k\\sqrt{G\\rho}\\), \\(R\\)-এর উপর নির্ভরশীল নয়",
              "verifiedAgainstSolution": true,
              "notes": ""
            }
          ]
        }
      ]
    },
    {
      "n": 3,
      "title_en": "Thermal Conductivity — Heat Current",
      "title_bn": "তাপ পরিবাহিতা — তাপ প্রবাহমাত্রা",
      "marks": 18,
      "q_en": "Thermal conductivity and heat current — energy conservation at a three-rod junction, and thermal resistance in series and parallel.",
      "q_bn": "তাপ পরিবাহিতা ও তাপ প্রবাহমাত্রা — তিন দণ্ডের সংযোগস্থলে শক্তির সংরক্ষণ, এবং শ্রেণি ও সমান্তরাল সমবায়ে তাপীয় প্রতিরোধ।",
      "fig": "olympiads-figs/bdpho-15a-national-p3-fig.png",
      "sections": [
        {
          "label": "6",
          "title_en": "Thermal Conductivity — Heat Currents — Energy Conservation",
          "title_bn": "তাপ পরিবাহিতা — তাপ প্রবাহমাত্রা — শক্তি সংরক্ষণ",
          "marks": 8,
          "q_en": "The thermal conductivity (kappa) of a material is a measure of its ability to transfer thermal energy. Consider a solid material placed between two thermal baths (objects that maintain constant temperatures) at different temperatures T_1 and T_2. Let, Q = the amount of heat (thermal energy) flowing per unit time per unit area through the material between two parallel faces. The temperature difference between these faces be Delta T = T_2 - T_1 with T_2 > T_1. Thus, Q represents the heat flux. In many materials, the heat flux Q is observed to be directly proportional to the temperature difference Delta T = T_2 - T_1 and inversely proportional to the separation distance between two faces l, i.e. Q is proportional to Delta T / l or Q = -kappa Delta T / l. The constant of proportionality kappa is called the thermal conductivity of the material. Consider three rods of identical dimensions (same cross-sectional areas) but with different thermal conductivities: 3K, 2K and K, respectively. These rods are arranged as shown in the figure, with their ends maintained at 100 degrees C, 50 degrees C, and 0 degrees C, respectively. Heat flows from the higher-temperature endpoints toward the junction and toward the lower-temperature endpoints from the junction (as shown in the figure). Since heat flows to and from the junction, its temperature changes. At equilibrium, the junction reaches a steady or equilibrium temperature theta. The total heat energy flowing into the junction equals the total heat energy flowing out. This follows from the principle of energy conservation.",
          "q_bn": "একটি পদার্থের তাপ পরিবাহিতা (κ) হল তাপ শক্তি স্থানান্তর করার ক্ষমতার একটি পরিমাপ। দুটি তাপ আধার (স্থির তাপমাত্রা বজায় রাখে এমন বস্তু) এর মধ্যে T_1 এবং T_2 ভিন্ন তাপমাত্রায় স্থাপন করা একটি কঠিন পদার্থ বিবেচনা কর। ধর, Q = দুটি সমান্তরাল তলের মধ্যবর্তী পদার্থের মধ্য দিয়ে প্রতি একক সময়ে প্রতি একক ক্ষেত্রফলের মধ্য দিয়ে প্রবাহিত তাপ (বা তাপীয় শক্তি) এর পরিমাণ। এই তলদ্বয়ের মধ্যে তাপমাত্রার পার্থক্য হল ΔT = T_2 − T_1 যেখানে T_2 > T_1। সুতরাং, Q তাপ ফ্লাক্স প্রকাশ করে। অনেক পদার্থে, তাপ ফ্লাক্স Q তাপমাত্রার পার্থক্য ΔT = T_2 − T_1 এর সাথে সরাসরি সমানুপাতিক এবং দুটি সমান্তরাল তলের মধ্যবর্তী দূরত্ব, l এর ব্যস্তানুপাতিক, অর্থাৎ Q, ΔT/l-এর সমানুপাতিক বা Q = −κ ΔT/l। আনুপাতিকতার ধ্রুবক κ কে পদার্থের তাপীয় পরিবাহিতা বা তাপ পরিবাহিতা বলা হয়। অভিন্ন মাত্রাবিশিষ্ট (সেহেতু একই প্রস্থচ্ছেদের ক্ষেত্রফলবিশিষ্ট) কিন্তু ভিন্ন ভিন্ন তাপ পরিবাহিতা, যথাক্রমে 3K, 2K এবং K, সম্পন্ন তিনটি দণ্ড বিবেচনা কর। এই দণ্ডগুলি চিত্রে দেখানো ভাবে সাজানো হয়েছে, এবং তাদের মুক্তপ্রান্ত বা শেষ-বিন্দুগুলি যথাক্রমে 100°C, 50°C এবং 0°C তাপমাত্রায় রাখা হয়েছে। উচ্চ-তাপমাত্রার শেষবিন্দু থেকে সংযোগস্থলের দিকে তাপ প্রবাহিত হয় এবং সংযোগস্থল থেকে নিম্ন-তাপমাত্রার অপর শেষবিন্দুর দিকে প্রবাহিত হয় (চিত্রে প্রদর্শিত)। যেহেতু তাপ সংযোগস্থলের দিকে এবং সেখান থেকে প্রান্তের দিকে প্রবাহিত হয়, তাই সংযোগস্থলের তাপমাত্রা পরিবর্তিত হয়। সাম্যাবস্থায় সংযোগস্থলটি একটি স্থির বা সুস্থিত তাপমাত্রা θ তে পৌঁছায়। সংযোগস্থলের দিকে প্রবাহিত মোট তাপশক্তি বহির্গত মোট তাপশক্তির সমান। এটি শক্তি সংরক্ষণের নীতি থেকে পাওয়া যায়।",
          "parts": [
            {
              "label": "A",
              "marks": 2,
              "q_en": "Define three heat currents: H_1, H_2, and H_3 for heat flow through the three arms. Heat current (H) is found by multiplying the heat flux with the cross-sectional area A, which is the same for all arms: H = AQ. Set up an equation of continuity in terms of the three heat currents H_1, H_2, and H_3 ensuring continuity of heat flow at the junction.",
              "q_bn": "তিনটি বাহুর মধ্য দিয়ে তাপ প্রবাহের জন্য তিনটি তাপ প্রবাহমাত্রা: H_1, H_2, এবং H_3 কে সংজ্ঞায়িত কর। তাপ ফ্লাক্সকে, ক্ষেত্রফলের প্রস্থচ্ছেদ A (এখানে সকল বাহুর জন্য একই) দিয়ে গুণ করলে তাপ প্রবাহমাত্রা (H) পাওয়া যায়: H = AQ। সংযোগস্থলে তাপ প্রবাহের ধারাবাহিকতা নিশ্চিত করে তিনটি তাপ প্রবাহ H_1, H_2, এবং H_3 এর দ্বারা সিদ্ধ অবিচ্ছিন্নতার সমীকরণ লিখ।",
              "solution": "তাপ প্রবাহমাত্রা H হল তাপ ফ্লাক্স Q-কে প্রস্থচ্ছেদের ক্ষেত্রফল A দিয়ে গুণ করলে পাওয়া যায়: $H = AQ$ সংযোগস্থলে তাপ জমা হয় না, তাই শক্তির সংরক্ষণ থেকে আগত তাপ প্রবাহমাত্রা নির্গত তাপ প্রবাহমাত্রার সমান হতে হবে। 100°C বাহু থেকে তাপ সংযোগস্থলে ঢোকে (H_1) এবং 50°C ও 0°C বাহুর দিকে তাপ বেরিয়ে যায় (H_2 ও H_3), তাই ধারাবাহিকতার সমীকরণ হল $H_1 = H_2 + H_3$",
              "answer": "\\(H_1 = H_2 + H_3\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "B",
              "marks": 3,
              "q_en": "Now relate the heat currents H_1, H_2, and H_3 to their respective heat fluxes. Express them in terms of the temperature differences between the junction and the endpoints, using the respective thermal conductivities.",
              "q_bn": "এখন তাপ প্রবাহমাত্রা H_1, H_2, এবং H_3 এর সাথে নিজ নিজ তাপ ফ্লাক্স এর সম্পর্ক লিখ। সংশ্লিষ্ট তাপ পরিবাহিতা ব্যবহার করে সংযোগস্থল এবং শেষ বিন্দুর মধ্যে তাপমাত্রার পার্থক্যের সাপেক্ষে প্রবাহমাত্রা H_1, H_2, এবং H_3 কে প্রকাশ কর।",
              "solution": "ফুরিয়ের সূত্র থেকে একটি দণ্ডের মধ্য দিয়ে তাপ প্রবাহমাত্রার মান $H = \\frac{\\kappa A|\\Delta T|}{l}$ 100°C তাপাধার থেকে সংযোগস্থলে প্রবেশ করা তাপ প্রবাহমাত্রা $H_1 = \\frac{3KA}{l}(100 - \\theta)$ সাম্যাবস্থার তাপমাত্রা 50°C-এর চেয়ে বেশি ধরে নিলে সংযোগস্থল থেকে বাকি দুটি তাপাধারের দিকে তাপ প্রবাহিত হয়: $H_2 = \\frac{2KA}{l}(\\theta - 50), \\quad H_3 = \\frac{KA}{l}\\theta$ মানগুলি অবিচ্ছিন্নতার সমীকরণে বসিয়ে পাই $\\frac{3KA}{l}(100 - \\theta) = \\frac{2KA}{l}(\\theta - 50) + \\frac{KA}{l}\\theta$ উভয় পক্ষ থেকে সাধারণ উৎপাদক KA/l বাদ দিলে পাই $3(100 - \\theta) = 2(\\theta - 50) + \\theta$",
              "answer": "\\(H_1 = 3KA(100-\\theta)/l\\); \\(H_2 = 2KA(\\theta-50)/l\\); \\(H_3 = KA\\theta/l\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "C",
              "marks": 3,
              "q_en": "Find the equilibrium temperature theta of the junction.",
              "q_bn": "সংযোগস্থলের সাম্যাবস্থার তাপমাত্রা θ নির্ণয় কর।",
              "solution": "সমীকরণটি ভেঙে লিখলে 300 - 3θ = 2θ - 100 + θ, অর্থাৎ $400 = 6\\theta$ তাই $\\theta = \\frac{200}{3}^{\\circ}\\text{C} \\approx 66.7^{\\circ}\\text{C}$ এই মানটি 50°C অপেক্ষা বেশি, যা নিশ্চিত করে যে আমাদের অনুমান অনুযায়ী সংযোগস্থল থেকে 50°C এবং 0°C উভয় দণ্ডের দিকেই তাপ প্রবাহিত হয়।",
              "answer": "\\(\\theta = \\frac{200}{3}^{\\circ}\\text{C} \\approx 66.7^{\\circ}\\text{C}\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            }
          ]
        },
        {
          "label": "7",
          "title_en": "Thermal Current — Thermal Resistivity",
          "title_bn": "তাপ প্রবাহমাত্রা — তাপীয় প্রতিরোধ",
          "marks": 10,
          "q_en": "In insulating solid materials, heat transfer occurs through vibrations passed from one atom to its neighboring atoms. This process can be understood as the movement of phonons, which are quantized lattice vibrations. A lattice is a regular arrangement of atoms in a material. Phonons interact and scatter, affecting the material's thermal conductivity. In contrast, in metals, where free electrons are present, heat conduction primarily occurs through the movement of electrons. These electrons carry thermal energy: when they gain energy, they move to higher energy states and transfer heat by colliding with other electrons and atoms. This mechanism is significantly more efficient than phonon-based conduction, making metals excellent heat conductors. Although heat itself is not a physical flow of material particles like in fluid motion, its transport can be described as an energy current carried by phonons and free electrons. An important concept in heat conduction, analogous to electrical resistance in electrical circuits, is thermal resistance, R. Thermal resistance quantifies a material's ability to resist heat flow. It is defined as the temperature difference across a material per unit of heat flow rate or heat current H: R = Delta T / H. If heat can flow through multiple parallel paths, the effective thermal resistance decreases. On the other hand, if two thermal conductors with different thermal resistances are connected in series, the total resistance increases. This behavior is analogous to electrical resistance: parallel resistances reduce overall resistance, while series resistances increase it. Consider two rods of identical dimensions but with thermal conductivities in the ratio 1:2. These rods are arranged between two heat reservoirs with the same temperature difference (Delta T) in two different configurations, A and B. The rates of heat flow i.e. heat currents in A and B are H_A and H_B, respectively.",
          "q_bn": "কোনো অন্তরক কঠিন পদার্থে এক পরমাণু থেকে তার পার্শ্ববর্তী পরমাণুতে কম্পনের প্রবাহের মাধ্যমে তাপের স্থানান্তর ঘটে। এই প্রক্রিয়াটিকে ল্যাটিস স্পন্দনের কোয়ান্টাম অর্থাৎ ফোননের প্রবাহের মাধ্যমে ব্যাখ্যা করা যায়। ল্যাটিস হলো পদার্থে পরমাণুসমূহের নিয়মিত সজ্জা। ফোননগুলি মিথস্ক্রিয়া করে এবং বিক্ষিপ্ত হয়, যার ফলে পদার্থের তাপ পরিবাহিতা প্রভাবিত হয়। অন্যদিকে ধাতুসমূহে, যেখানে মুক্ত ইলেকট্রন উপস্থিত থাকে, তাপ মূলত ইলেকট্রনের প্রবাহের মাধ্যমে পরিবাহিত হয়। এই ইলেকট্রনগুলি তাপীয় শক্তি বহন করে: যখন তারা শক্তি অর্জন করে, তখন তারা উচ্চতর শক্তি অবস্থায় চলে যায় এবং অন্যান্য ইলেকট্রন এবং পরমাণুর সাথে সংঘর্ষের মাধ্যমে তাপ স্থানান্তর করে। এই প্রক্রিয়াটি ফোনন-ভিত্তিক পরিবাহিতার তুলনায় উল্লেখযোগ্যভাবে বেশি কার্যকরী, যা ধাতুগুলিকে চমৎকার তাপ পরিবাহকে পরিণত করে। যদিও তাপ নিজেই তরলের গতির মতো পদার্থের কণার একটি ভৌত প্রবাহ নয়, এর পরিবহনকে ফোনন এবং মুক্ত ইলেকট্রন দ্বারা বাহিত শক্তি প্রবাহ হিসাবে বর্ণনা করা যেতে পারে। তাপ পরিবহণের একটি গুরুত্বপূর্ণ ধারণা হল তাপীয় প্রতিরোধ, যা বৈদ্যুতিক সার্কিটে বৈদ্যুতিক প্রতিরোধ বা রোধের অনুরূপ। তাপীয় প্রতিরোধ একটি পদার্থের মধ্যে দিয়ে চলমান তাপ প্রবাহকে প্রতিরোধ করার বা বাধা দেওয়ার ক্ষমতা পরিমাপ করে। এর সংজ্ঞা আমরা প্রতি একক তাপ প্রবাহমাত্রার জন্য একটি পদার্থের দুই দিকের তাপমাত্রার পার্থক্যের দ্বারা দিতে পারি: R = ΔT/H। যদি তাপ একাধিক সমান্তরাল পথ দিয়ে প্রবাহিত হতে পারে, তাহলে কার্যকর তাপীয় প্রতিরোধ হ্রাস পায়। অন্যদিকে, যদি বিভিন্ন তাপীয় প্রতিরোধ সম্পন্ন দুটি তাপ পরিবাহী শ্রেণি বা সিরিজে সংযুক্ত থাকে, তাহলে মোট তাপীয় প্রতিরোধ বৃদ্ধি পায়। এই আচরণটি বৈদ্যুতিক প্রতিরোধের অনুরূপ: সমান্তরাল সংযোগ সামগ্রিক প্রতিরোধ হ্রাস করে, এবং সিরিজ বা শ্রেণি সংযোগ সামগ্রিক প্রতিরোধ বৃদ্ধি করে। পদার্থের তাপ পরিবাহিতার ১:২ অনুপাতবিশিষ্ট এবং অভিন্ন মাত্রার দুটি দণ্ড বিবেচনা কর। এই দণ্ডগুলি দুটি ভিন্ন বিন্যাসে একই তাপমাত্রার পার্থক্য (ΔT) বিশিষ্ট দুটি তাপ আধার A এবং B এর মধ্যে সাজানো হয়েছে। A এবং B তে তাপ শক্তি প্রবাহের হার অর্থাৎ তাপ প্রবাহমাত্রা হলো যথাক্রমে H_A এবং H_B।",
          "parts": [
            {
              "label": "A",
              "marks": 2,
              "q_en": "Note that the temperature difference between the two reservoirs is the same. Using this, set up a relationship between the two thermal currents H_A and H_B and corresponding effective thermal resistances, R_A and R_B.",
              "q_bn": "লক্ষ্য কর যে দুটি তাপাধারের মধ্যে তাপমাত্রার পার্থক্য একই। এটি ব্যবহার করে, H_A এবং H_B দুটি তাপীয় প্রবাহমাত্রা এবং সংশ্লিষ্ট কার্যকর তাপীয় প্রতিরোধ, R_A এবং R_B এর মধ্যে একটি সম্পর্ক স্থাপন কর।",
              "fig": "olympiads-figs/bdpho-15a-national-p3s7-fig.png",
              "solution": "একটি দণ্ডের তাপীয় রোধের সংজ্ঞা থেকে $R_{\\text{th}} = \\frac{\\Delta T}{H} = \\frac{l}{\\kappa A}$ K পরিবাহিতার দণ্ডের রোধ r = l/(KA) ধরলে 2K দণ্ডের রোধ r/2। উভয় বিন্যাসেই তাপাধার দুটির তাপমাত্রার পার্থক্য ΔT একই। সংজ্ঞানুসারে $H_A = \\frac{\\Delta T}{R_A}, \\quad H_B = \\frac{\\Delta T}{R_B}$ ভাগ করে পাই $\\frac{H_A}{H_B} = \\frac{R_B}{R_A}$",
              "answer": "\\(H_A/H_B = R_B/R_A\\)",
              "verifiedAgainstSolution": true,
              "notes": ""
            },
            {
              "label": "B",
              "marks": 4,
              "q_en": "Now, in analogy with the electric current flow, find out the effective thermal resistance of the two channels, i.e. find R_A and R_B.",
              "q_bn": "এখন, বৈদ্যুতিক প্রবাহের সাথে সাদৃশ্য রেখে, দুটি চ্যানেলের কার্যকর তাপীয় প্রতিরোধ অর্থাৎ R_A এবং R_B নির্ণয় কর।",
              "solution": "চিত্রানুযায়ী বিন্যাস A হল শ্রেণি সমবায় এবং বিন্যাস B হল সমান্তরাল সমবায়। বিন্যাস A: শ্রেণি সমবায়ে তাপীয় রোধগুলি সরাসরি যোগ হয়: $R_A = R_1 + R_2 = r + \\frac{r}{2} = \\frac{3r}{2} = \\frac{3l}{2KA}$ বিন্যাস B: সমান্তরাল সমবায়ে তাপীয় রোধগুলির ক্ষেত্রে $\\frac{1}{R_B} = \\frac{1}{R_1} + \\frac{1}{R_2} = \\frac{1}{r} + \\frac{2}{r} = \\frac{3}{r}$ তাই $R_B = \\frac{r}{3} = \\frac{l}{3KA}$",
              "answer": "\\(R_A = 3l/(2KA)\\); \\(R_B = l/(3KA)\\)",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [2+2]."
            },
            {
              "label": "C",
              "marks": 4,
              "q_en": "Hence find the ratio H_A/H_B.",
              "q_bn": "এখন থেকে H_A/H_B অনুপাত নির্ণয় কর।",
              "solution": "(A) অংশ থেকে জানি H_A/H_B = R_B/R_A। কার্যকর রোধগুলির মান বসিয়ে পাই $\\frac{H_A}{H_B} = \\frac{r/3}{3r/2} = \\frac{2}{9}$ সমান্তরাল বিন্যাসে কার্যকর তাপীয় রোধ কম হওয়ায় প্রতি একক সময়ে বেশি তাপ পরিবাহিত হয়।",
              "answer": "\\(H_A/H_B = 2/9\\)",
              "verifiedAgainstSolution": true,
              "notes": "Printed marks [2+2]."
            }
          ]
        }
      ]
    },
    {
      "n": 4,
      "title_en": "Buoyancy",
      "title_bn": "প্লবতা",
      "marks": 10,
      "q_en": "Consider a solid inverted cone, with a base radius R, height H and density of the material rho_c. It can be stably submerged in water with a density rho_w for a depth of h inside water, where h < H. Assume that no external force, except those by the gravity (acceleration due to gravity is g) and that of buoyancy of the fluid.",
      "q_bn": "একটি উল্টানো কঠিন পদার্থের শঙ্কু বিবেচনা করুন, যার ভিত্তির ব্যাসার্ধ R, উচ্চতা H এবং পদার্থের ঘনত্ব ρ_c। এটিকে স্থিরভাবে ρ_w ঘনত্বের পানিতে নিমজ্জিত করা হলো যার ফলে এটি পানির মধ্যে h গভীরতা পর্যন্ত ডুবে গেলো, যেখানে h < H। ধরে নাও যে অভিকর্ষ বল (অভিকর্ষজ ত্বরণ হল g) এবং তরলের প্লবতা বল ছাড়া অন্য কোনো বাহ্যিক বল শঙ্কুর উপর কার্যকর না।",
      "fig": "olympiads-figs/bdpho-15a-national-p4-fig.png",
      "parts": [
        {
          "label": "A",
          "marks": 6,
          "q_en": "Set up the force balance equation from Newton's second law of motion. In doing so you have to use Archimedes' principle to calculate the force due to buoyancy.",
          "q_bn": "নিউটনের গতির দ্বিতীয় সূত্র থেকে বল ভারসাম্যের সমীকরণ লিখ। এটি করার জন্য তোমাকে আর্কিমিডিসের নীতি ব্যবহার করে প্লবতার বল হিসাব করতে হবে।",
          "solution": "শঙ্কুটির শীর্ষবিন্দু নিচের দিকে এবং বৃত্তাকার ভূমি উপরের দিকে। তাই পানির নিচে ডুবে থাকা অংশটি h উচ্চতার একটি ছোট শঙ্কু। শঙ্কুটি স্থির সাম্যাবস্থায় আছে, তাই নিউটনের দ্বিতীয় সূত্রানুসারে লব্ধি বল শূন্য: $\\sum F_y = 0$ এখানে দুটি উল্লম্ব বল কাজ করছে: 1. ওজন W, যা নিচের দিকে ক্রিয়াশীল। 2. প্লবতা বল F_B, যা উপরের দিকে ক্রিয়াশীল। অতএব $F_B - W = 0$ আর্কিমিডিসের নীতি অনুসারে, প্লবতা বল অপসারিত পানির ওজনের সমান: $F_B = \\rho_w V_{\\text{sub}} g$ যেখানে V_sub হল ডুবে থাকা অংশের আয়তন। সম্পূর্ণ শঙ্কুটির ওজন হল $W = mg = \\rho_c V_{\\text{total}} g$ সম্পূর্ণ শঙ্কুটির আয়তন $V_{\\text{total}} = \\frac{1}{3}\\pi R^2 H$ তাই $W = \\frac{1}{3}\\pi R^2 H \\rho_c g$ সুতরাং বল ভারসাম্যের সমীকরণ হল $\\rho_w V_{\\text{sub}} g = \\frac{1}{3}\\pi R^2 H \\rho_c g$",
          "answer": "\\(F_B = W\\), অর্থাৎ \\(\\rho_w V_{\\text{sub}} g = \\frac{1}{3}\\pi R^2 H \\rho_c g\\)",
          "verifiedAgainstSolution": true,
          "notes": "Printed marks [2+2+2]. The official solution PDF writes rho_s in a couple of places for the cone's density rho_c; rho_c is used throughout here."
        },
        {
          "label": "B",
          "marks": 4,
          "q_en": "Express h in terms of the other variables/quantities of the problem (e.g. possibly in terms of rho_w, rho_c, H, R, etc.). The volume of a cone of a base radius R and height y is V = (1/3) pi R^2 y.",
          "q_bn": "h কে সমস্যার অন্যান্য চলক/রাশির (সম্ভাব্য ρ_w, ρ_c, H, R, ইত্যাদির) মাধ্যমে প্রকাশ কর। দেওয়া আছে, ভিত্তি ব্যাসার্ধ R এবং উচ্চতা y এর একটি শঙ্কুর আয়তন হল V = (1/3)πR^2 y।",
          "solution": "সদৃশ ত্রিভুজ থেকে ডুবে থাকা ছোট শঙ্কুর ভিত্তির ব্যাসার্ধ r এবং তার উচ্চতা h-এর অনুপাত সম্পূর্ণ শঙ্কুর R ও H-এর অনুপাতের সমান: $\\frac{r}{h} = \\frac{R}{H}$ তাই $r = \\frac{Rh}{H}$ নিমজ্জিত অংশের আয়তন হল r ব্যাসার্ধ এবং h উচ্চতাবিশিষ্ট ছোট শঙ্কুটির আয়তন: $V_{\\text{sub}} = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi\\left(\\frac{Rh}{H}\\right)^2 h = \\frac{\\pi R^2 h^3}{3H^2}$ প্লবতা বল ওজনের সমান হওয়ায় ρ_w V_sub = ρ_c V_total। উভয় আয়তনের মান বসিয়ে পাই $\\rho_w \\frac{\\pi R^2 h^3}{3H^2} = \\rho_c \\frac{\\pi R^2 H}{3}$ উভয় পাশ থেকে g, πR^2 এবং 1/3 কাটাকাটি করলে থাকে $\\frac{\\rho_w h^3}{H^2} = \\rho_c H$ তাই $h^3 = \\frac{\\rho_c}{\\rho_w} H^3$ ঘনমূল নিয়ে পাই $h = H\\left(\\frac{\\rho_c}{\\rho_w}\\right)^{1/3}$ h < H হতে হলে ρ_c < ρ_w হতে হবে, যা ভাসমান অবস্থার সাথে সামঞ্জস্যপূর্ণ — শঙ্কুর ঘনত্ব পানির চেয়ে কম বলেই এটি আংশিক ডুবে স্থিরভাবে ভাসে।",
          "answer": "\\(h = H(\\rho_c/\\rho_w)^{1/3}\\)",
          "verifiedAgainstSolution": true,
          "notes": "Printed marks [2+2]."
        }
      ]
    }
  ]
},
  "15|B": {
  "questionCount": 3,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795241415_National%20round%20Cat-B.pdf",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795241451_Solution%20Cat-B%202025%20National%20question.pdf",
  "set": "bdpho-15b-national",
  "title": "15th BdPhO (2025) — Category B, National Round — Written Problems with Worked Solutions",
  "sourceNote": "Full bilingual text (English + Bengali) transcribed exactly as printed in the question PDF, cross-checked against the official solution PDF (PHASOR & BdPhO, full workings). The question paper prints no problem titles (titles are taken from the solution PDF) and no marks for any problem or sub-part, so all marks fields are null. Cover instruction: if the two versions disagree, the data in the Bengali version prevails. Problem 1's μ/α/β definitions (printed between parts (b) and (c)) are carried in part (c)'s prompt; Problem 3's non-conducting-walls paragraph (printed between parts (a) and (b)) is carried in part (b)'s prompt. Problem 2 and Problem 3 figures are cropped from the question PDF; Problem 1(c) and Problem 2(e) figures are clean plots drawn from the derived formulas (they are the answers). All 15 sub-parts solved from first principles and cross-checked against the official solution; no disagreement in any final result. Print quirk transcribed exactly: Problem 2(a) English prints 'let as assume'.",
  "problems": [
    {
      "n": 1,
      "title_en": "Elastic Collisions",
      "title_bn": "স্থিতিস্থাপক সংঘর্ষ",
      "marks": null,
      "q_en": "While considering the classical problem of the elastic collision between two bodies, one of the main objectives is to determine the conditions under which the kinetic energy of one of the selected bodies increases as a result of the collision. Two elastic balls, with masses m_1 and m_2, move along the x-axis. The speed of the first ball before the collision is v_1i, while that of the second ball is v_2i. Let v_1f and v_2f represent the speeds of the balls after a perfectly elastic central collision. The speeds are considered as the projections of their velocities on the x-axis and, therefore, can be either positive or negative.",
      "q_bn": "দুটি বস্তুর মধ্যে স্থিতিস্থাপক সংঘর্ষ বিবেচনার একটি প্রধান উদ্দেশ্য হল সেই শর্তসমূহ খুঁজে বের করা যেসব পূরণসাপেক্ষে বস্তুদুটির কোন একটির গতিশক্তি সংঘর্ষের ফলে বৃদ্ধি পায়। m_1 এবং m_2 ভরবিশিষ্ট দুটি স্থিতিস্থাপক গোলক x-অক্ষ বরাবর চলমান। সংঘর্ষের পূর্বে প্রথম গোলকের দ্রুতি v_1i এবং দ্বিতীয় গোলকের দ্রুতি v_2i। ধরো, একটি স্থিতিস্থাপক সংঘর্ষের পর গোলকদ্বয়ের দ্রুতি v_1f এবং v_2f হয়। x-অক্ষ বরাবর এদের বেগের উপাংশগুলোই এদের দ্রুতি, অতএব দ্রুতিসমূহ ধনাত্মক বা ঋণাত্মক হতে পারে।",
      "parts": [
        {
          "label": "a",
          "marks": null,
          "q_en": "Use both conservation of linear momentum and conservation of kinetic energy to show that v_1i + v_1f = v_2i + v_2f.",
          "q_bn": "রৈখিক ভরবেগ এবং গতিশক্তি, এই উভয়ের নিত্যতা ব্যবহার করে প্রমাণ কর যে v_1i + v_1f = v_2i + v_2f।",
          "solution": "রৈখিক ভরবেগের নিত্যতা থেকে: $m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}$ এবং পূর্ণ স্থিতিস্থাপক সংঘর্ষে গতিশক্তির নিত্যতা থেকে: $\\frac{1}{2} m_1 v_{1i}^2 + \\frac{1}{2} m_2 v_{2i}^2 = \\frac{1}{2} m_1 v_{1f}^2 + \\frac{1}{2} m_2 v_{2f}^2$ প্রথম সমীকরণে \\(m_1\\)-যুক্ত পদগুলো বামপক্ষে এবং \\(m_2\\)-যুক্ত পদগুলো ডানপক্ষে সাজিয়ে পাই: $m_1 (v_{1i} - v_{1f}) = m_2 (v_{2f} - v_{2i})$ দ্বিতীয় সমীকরণ থেকে একইভাবে: $m_1 (v_{1i}^2 - v_{1f}^2) = m_2 (v_{2f}^2 - v_{2i}^2)$ বামপক্ষকে \\(m_1 (v_{1i} - v_{1f})(v_{1i} + v_{1f})\\) এবং ডানপক্ষকে \\(m_2 (v_{2f} - v_{2i})(v_{2f} + v_{2i})\\) আকারে উৎপাদকে বিশ্লেষণ করে প্রথম সমীকরণ দ্বারা ভাগ করলে (সংঘর্ষের ফলে বেগের পরিবর্তন ঘটে, তাই \\(v_{1i} \\ne v_{1f}\\)) পাই: $v_{1i} + v_{1f} = v_{2i} + v_{2f}$ (প্রমাণিত)",
          "answer": "\\(v_{1i} + v_{1f} = v_{2i} + v_{2f}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": null,
          "q_en": "Express the speeds v_1f and v_2f of the balls after the collision in terms of their speeds before the collision v_1i and v_2i, as well as their masses m_1 and m_2.",
          "q_bn": "সংঘর্ষের পূর্বে গোলকদ্বয়ের দ্রুতি v_1i ও v_2i, এবং তাদের ভর m_1 ও m_2-এর মাধ্যমে সংঘর্ষের পর তাদের দ্রুতি v_1f ও v_2f-কে প্রকাশ কর।",
          "solution": "(a) অংশের সমীকরণ থেকে \\(v_{2f} = v_{1i} + v_{1f} - v_{2i}\\)। এটি ভরবেগের নিত্যতার সমীকরণে বসিয়ে পাই: $m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 (v_{1i} + v_{1f} - v_{2i})$ \\(v_{1f}\\)-এর জন্য সমাধান করলে: $v_{1f} = \\frac{(m_1 - m_2) v_{1i} + 2 m_2 v_{2i}}{m_1 + m_2}$ এই মান (a)-এর সমীকরণে বসিয়ে \\(v_{2f}\\) পাওয়া যায়: $v_{2f} = \\frac{2 m_1 v_{1i} + (m_2 - m_1) v_{2i}}{m_1 + m_2}$",
          "answer": "\\(v_{1f} = \\frac{(m_1-m_2)v_{1i}+2m_2v_{2i}}{m_1+m_2}\\), \\(v_{2f} = \\frac{2m_1v_{1i}+(m_2-m_1)v_{2i}}{m_1+m_2}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "c",
          "marks": null,
          "q_en": "Let us denote the ratio of the ball masses as μ = m_2/m_1, the ratio of the speeds of the first ball after and before the collision as α = v_1f/v_1i and the ratio of the speeds of the balls before the collision as β = v_2i/v_1i. For definiteness, consider that v_1i > 0. Draw a set of graphs that represent the dependence of the parameter α on the parameter β for all characteristic values of the ball mass ratios μ.",
          "q_bn": "গোলকদ্বয়ের ভরের অনুপাতকে μ = m_2/m_1 দ্বারা, সংঘর্ষের পরে ও আগে প্রথম গোলকের দ্রুতির অনুপাতকে α = v_1f/v_1i দ্বারা, এবং সংঘর্ষের আগে গোলকদ্বয়ের দ্রুতির অনুপাতকে β = v_2i/v_1i দ্বারা প্রকাশ করা যাক। সুনির্দিষ্টতার জন্য ধরা যাক যে v_1i > 0। গোলকদ্বয়ের ভরের অনুপাত μ-এর বিশেষ বৈশিষ্ট্যপূর্ণ মানসমূহের জন্য পরামিতি β এর ওপর পরামিতি α-এর নির্ভরশীলতাকে বর্ণনা করে এমন কয়েকটি লেখচিত্র আঁক।",
          "fig": "olympiads-figs/bdpho-15b-national-p1c-fig.png",
          "solution": "(b) অংশে প্রাপ্ত \\(v_{1f}\\)-এর সমীকরণের উভয় পক্ষকে \\(v_{1i}\\) দ্বারা এবং ডানপক্ষের লব ও হরকে \\(m_1\\) দ্বারা ভাগ করলে \\(\\mu = \\frac{m_2}{m_1}\\) এবং \\(\\beta = \\frac{v_{2i}}{v_{1i}}\\)-এর মাধ্যমে \\(\\alpha = \\frac{v_{1f}}{v_{1i}}\\)-এর সমীকরণটি দাঁড়ায়: $\\alpha(\\beta) = \\frac{1-\\mu}{1+\\mu} + \\frac{2\\mu}{1+\\mu}\\beta$ এটি \\(\\beta\\)-এর একটি রৈখিক সমীকরণ (ঢাল \\(\\frac{2\\mu}{1+\\mu}\\) এবং ছেদক \\(\\frac{1-\\mu}{1+\\mu}\\)), তাই প্রতিটি নির্দিষ্ট \\(\\mu\\)-এর জন্য লেখচিত্রটি \\((1, 1)\\) বিন্দুগামী একটি সরলরেখা হবে (প্রথম গোলকটি বাম দিক থেকে দ্বিতীয় গোলকটিকে আঘাত করার শর্ত \\(v_{1i} > v_{2i}\\) বা \\(\\beta < 1\\))। ভরের অনুপাত \\(\\mu\\)-এর বিশেষ বৈশিষ্ট্যপূর্ণ মানসমূহ হলো: (১) \\(\\mu \\to 0\\) (\\(m_1 \\gg m_2\\)), যখন \\(\\alpha = 1\\) অনুভূমিক রেখা হয়; (২) \\(0 < \\mu < 1\\), যখন ছেদক ধনাত্মক (\\(0 < \\alpha(0) < 1\\)) এবং ঢাল \\(1\\) অপেক্ষা কম; (৩) \\(\\mu = 1\\) (\\(m_1 = m_2\\)), যখন মূলবিন্দুগামী সরলরেখা \\(\\alpha = \\beta\\) হয়; (৪) \\(\\mu > 1\\), যখন ছেদক ঋণাত্মক (\\(-1 < \\alpha(0) < 0\\)) এবং ঢাল \\(1\\) ও \\(2\\)-এর মধ্যবর্তী; এবং (৫) \\(\\mu \\to \\infty\\) (\\(m_1 \\ll m_2\\)), যখন প্রান্তিক সরলরেখা \\(\\alpha = 2\\beta - 1\\) হয়।",
          "answer": "\\(\\alpha(\\beta) = \\frac{1-\\mu}{1+\\mu} + \\frac{2\\mu}{1+\\mu}\\beta\\) — সব রেখাই \\((1, 1)\\) বিন্দুগামী সরলরেখা; \\(\\mu \\to 0\\): \\(\\alpha = 1\\); \\(\\mu = 1\\): \\(\\alpha = \\beta\\); \\(\\mu \\to \\infty\\): \\(\\alpha = 2\\beta - 1\\) (চিত্র দেখুন)।",
          "verifiedAgainstSolution": true,
          "notes": "Figure is a clean plot drawn from the derived formula (the graph is the answer); it is not cropped from the solution PDF. The physical collision region for ball 1 striking ball 2 from the left is β < 1."
        },
        {
          "label": "d",
          "marks": null,
          "q_en": "Find the relation between the parameters β and μ, upon the satisfaction of which the first ball increases its energy as a result of the collision.",
          "q_bn": "β এবং μ পরামিতিদ্বয়ের মধ্যে যে সম্পর্ক সত্য হলে সংঘর্ষের ফলে প্রথম গোলকের গতিশক্তি বৃদ্ধি পায়, সেই সম্পর্কটি নিরূপণ কর।",
          "solution": "সংঘর্ষের ফলে প্রথম গোলকের গতিশক্তি বৃদ্ধি পাবে যদি এবং কেবল যদি \\(K_{1f} > K_{1i}\\) হয়, অর্থাৎ \\(v_{1f}^2 > v_{1i}^2\\) বা \\(\\alpha^2 - 1 > 0\\) হয়। \\(\\alpha = \\frac{(1-\\mu) + 2\\mu\\beta}{1+\\mu}\\) বসিয়ে উৎপাদকে বিশ্লেষণ করে পাই: $\\alpha - 1 = \\frac{2\\mu(\\beta-1)}{1+\\mu}, \\qquad \\alpha + 1 = \\frac{2(1+\\mu\\beta)}{1+\\mu}$ তাই $\\alpha^2 - 1 = (\\alpha-1)(\\alpha+1) = \\frac{4\\mu(\\beta-1)(1+\\mu\\beta)}{(1+\\mu)^2}$ যেহেতু \\(\\mu > 0\\), তাই অসমতাটি সিদ্ধ হওয়ার শর্ত হলো \\((\\beta-1)(1+\\mu\\beta) > 0\\)। প্রথম গোলকটি বাম দিক থেকে দ্বিতীয় গোলকটির সাথে মুখোমুখি সংঘর্ষে লিপ্ত হলে (\\(\\beta < 1\\), ফলে \\(\\beta - 1 < 0\\)), অবশ্যই \\(1 + \\mu\\beta < 0\\) (অর্থাৎ \\(\\alpha < -1\\)) হতে হবে: $\\beta < -\\frac{1}{\\mu}, \\qquad \\text{অর্থাৎ} \\qquad v_{2i} < -\\frac{m_1}{m_2} v_{1i}$ (অন্যদিকে দ্বিতীয় গোলকটি যদি প্রথম গোলকের পেছন থেকে এসে ধাক্কা দেয় তবে \\(\\beta > 1\\) শর্তেও প্রথম গোলকের গতিশক্তি বৃদ্ধি পাবে।)",
          "answer": "\\(\\beta < -\\frac{1}{\\mu}\\) (অর্থাৎ \\(v_{2i} < -\\frac{m_1}{m_2}v_{1i}\\)), মুখোমুখি সংঘর্ষের ক্ষেত্রে (\\(\\beta < 1\\)).",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "e",
          "marks": null,
          "q_en": "Consider the case of a light ball colliding with a heavy one such that m_1 ≪ m_2. In this limiting case, find the speed of the first ball v_1f after the collision and determine the range of speeds v_2i of the heavy ball before the collision, at which the energy of the light ball increases as a result of the collision.",
          "q_bn": "অতি হালকা একটি গোলকের সাথে একটি ভারী গোলকের সংঘর্ষ হয়, অর্থাৎ m_1 ≪ m_2, সেরকম একটি পরিস্থিতি বিবেচনা কর। সেক্ষেত্রে সংঘর্ষের পর প্রথম গোলকের দ্রুতি v_1f-এর সেই মান এবং সংঘর্ষের আগে ভারী গোলকের দ্রুতি v_2i-এর সেই পরিসর বের কর, যাদের জন্য হালকা গোলকের গতিশক্তি সংঘর্ষের ফলে বৃদ্ধি পায়।",
          "solution": "যখন অতি হালকা গোলকের সাথে ভারী গোলকের সংঘর্ষ হয় (\\(m_1 \\ll m_2\\), অর্থাৎ \\(\\mu = \\frac{m_2}{m_1} \\to \\infty\\)), তখন \\(\\alpha = \\frac{1/\\mu - 1 + 2\\beta}{1/\\mu + 1}\\) সমীকরণে \\(\\mu \\to \\infty\\) সীমা নিলে \\(\\alpha = 2\\beta - 1\\) পাওয়া যায়। সুতরাং সংঘর্ষের পর প্রথম (হালকা) গোলকের দ্রুতি হলো: $v_{1f} = (2\\beta - 1) v_{1i} = 2v_{2i} - v_{1i}$ হালকা গোলকের গতিশক্তি বৃদ্ধি পাওয়ার শর্ত \\(\\beta < -\\frac{1}{\\mu}\\)-এ \\(\\mu \\to \\infty\\) বসালে পাওয়া যায় \\(\\beta < 0\\), অর্থাৎ সংঘর্ষের পূর্বে ভারী গোলকটির বেগের পরিসর হতে হবে: $v_{2i} < 0$ (অর্থাৎ ভারী গোলকটি বিপরীত দিক থেকে যেকোনো ঋণাত্মক বেগে হালকা গোলকের দিকে আসলেই সংঘর্ষের পর হালকা গোলকটির দ্রুতি \\(|v_{1f}| = v_{1i} + 2|v_{2i}| > v_{1i}\\) বৃদ্ধি পাবে; আর পেছন থেকে ধাক্কা দিলে \\(v_{2i} > v_{1i}\\) হতে হবে।)",
          "answer": "\\(v_{1f} = 2v_{2i} - v_{1i}\\); হালকা গোলকের শক্তি বাড়ে যখন \\(v_{2i} < 0\\)।",
          "verifiedAgainstSolution": true,
          "notes": ""
        }
      ]
    },
    {
      "n": 2,
      "title_en": "Rolling Cylinder",
      "title_bn": "গড়ানো বেলন",
      "marks": null,
      "q_en": "A roller consists of a solid homogeneous cylinder of mass M and radius r; it rests on a horizontal table and is attached to a wall via a helical spring of spring constant k (see figure). The spring can be assumed to be of a negligible mass and ideal, i.e. the Hooke's law remains valid for arbitrarily large deformations.",
      "q_bn": "একটি রোলার M ভর ও r ব্যাসার্ধবিশিষ্ট একটি কঠিন সমসত্ত্ব বেলন দ্বারা গঠিত; এটি একটি আনুভূমিক টেবিলের ওপর স্থাপিত এবং k স্প্রিং-ধ্রুবকবিশিষ্ট একটি প্যাঁচানো স্প্রিং দ্বারা একটি দেয়ালের সাথে সংযুক্ত আছে (চিত্র দেখ)। ধরে নাও স্প্রিংটি ভরবিহীন এবং আদর্শ, অর্থাৎ, যে কোন বড় বিকৃতির জন্যও স্প্রিংটি হুকের সূত্র মেনে চলে।",
      "fig": "olympiads-figs/bdpho-15b-national-p2-fig.png",
      "parts": [
        {
          "label": "a",
          "marks": null,
          "q_en": "At first, let as assume that there is no friction between the cylinder and the table. The roller is pushed aside and released; find the period of oscillations T_0.",
          "q_bn": "প্রথমে ধরে নাও যে বেলন এবং টেবিলের মধ্যে কোন ঘর্ষণ নেই। রোলারটিকে একপাশে ঠেলে দিয়ে, ছেড়ে দেওয়া হল। দোলনের পর্যায়কাল T_0 বের কর।",
          "solution": "বেলন এবং টেবিলের মধ্যে কোনো ঘর্ষণ না থাকলে বেলনটির ওপর কোনো টর্ক কাজ করে না, ফলে এটি না ঘুরে কেবল আনুভূমিকভাবে পিছলে দুলতে থাকে — স্প্রিংটি বেলনের ভরকেন্দ্রের মধ্য দিয়ে (অক্ষ বরাবর) বল প্রয়োগ করে, তাই ভরকেন্দ্রের সাপেক্ষে টর্ক শূন্য। সাম্যাবস্থা থেকে সরণ \\(x\\) হলে নিউটনের দ্বিতীয় সূত্রানুসারে গতির সমীকরণ \\(M \\ddot{x} = -kx\\) থেকে কৌণিক কম্পাঙ্ক \\(\\omega_0 = \\sqrt{\\frac{k}{M}}\\) এবং দোলনের পর্যায়কাল: $T_0 = \\frac{2\\pi}{\\omega_0} = 2\\pi\\sqrt{\\frac{M}{k}}$",
          "answer": "\\(T_0 = 2\\pi\\sqrt{\\frac{M}{k}}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": null,
          "q_en": "From now on, the coefficient of friction between the roller and the table μ is no longer neglected. The roller is pushed aside and starts to roll back and forth. For small oscillation amplitudes, there is no slipping between the roller and the surface. Find the new period of oscillations T_r.",
          "q_bn": "এখন থেকে রোলার এবং টেবিলের মধ্যকার ঘর্ষণের গুণাঙ্ক μ কে আর নগণ্য ধরা হবে না। রোলারটিকে একপাশে ঠেলে দেওয়া হল এবং সেটি সামনে-পেছনে গড়াতে শুরু করল। ক্ষুদ্র বিস্তারে দোলনের ক্ষেত্রে, রোলারটি টেবিলের ওপর পিছলায় না। দোলনের নতুন পর্যায়কাল T_r বের কর।",
          "solution": "বেলনটি যখন টেবিলের ওপর না পিছলিয়ে গড়ায় (\\(v = \\omega r\\) এবং নিরেট বেলনের জড়তার ভ্রামক \\(I = \\frac{1}{2}Mr^2\\)), তখন মোট যান্ত্রিক শক্তি ধ্রুব থাকে: $E = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2 + \\frac{1}{2}kx^2 = \\frac{1}{2}M\\dot{x}^2 + \\frac{1}{4}M\\dot{x}^2 + \\frac{1}{2}kx^2 = \\frac{3}{4}M\\dot{x}^2 + \\frac{1}{2}kx^2 = \\text{ধ্রুবক}$ সময়ের সাপেক্ষে ডিফারেনশিয়েট করলে পাই \\(\\frac{3}{2}M\\ddot{x} + kx = 0\\), যার কৌণিক কম্পাঙ্ক \\(\\omega_r = \\sqrt{\\frac{2k}{3M}}\\)। সুতরাং দোলনের নতুন পর্যায়কাল: $T_r = \\frac{2\\pi}{\\omega_r} = 2\\pi\\sqrt{\\frac{3M}{2k}}$ (ঘর্ষণহীন ক্ষেত্রের চেয়ে \\(\\sqrt{3/2}\\) গুণ বেশি — ঘূর্ণন গতিশক্তিতে শক্তির অংশ যাওয়ায় দোলন ধীর হয়।)",
          "answer": "\\(T_r = 2\\pi\\sqrt{\\frac{3M}{2k}}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "c",
          "marks": null,
          "q_en": "If the initial oscillation amplitude (measured as the deformation x of the spring) is larger than a certain critical value A_c, the amplitude of oscillations starts decreasing in time. Express A_c in terms of k, M, r, and the free fall acceleration g.",
          "q_bn": "দোলনের আদি বিস্তার (অর্থাৎ স্প্রিং-এর বিকৃতি x) যদি বিশেষ একটি ক্রিটিকাল মান A_c-এর চাইতে বেশী হয়, তবে সেই বিস্তার সময়ের সাথে হ্রাস পেতে থাকে। k, M, r, এবং অভিকর্ষজ ত্বরণ g-এর মাধ্যমে A_c-কে প্রকাশ কর।",
          "solution": "না পিছলিয়ে গড়ানোর সময় (\\(a = \\alpha r\\)) স্থিত ঘর্ষণ বল \\(f\\) বেলনটিতে টর্ক \\(fr = I\\alpha = \\frac{1}{2}Mr^2 \\cdot \\frac{a}{r}\\) সরবরাহ করে, অর্থাৎ \\(f = \\frac{1}{2}Ma\\)। রৈখিক গতির সমীকরণ \\(Ma = kx - f = kx - \\frac{1}{2}Ma\\) থেকে \\(a = \\frac{2kx}{3M}\\) এবং প্রয়োজনীয় ঘর্ষণ বল \\(f = \\frac{1}{3}kx\\) পাওয়া যায়। দোলনের বিস্তার সময়ের সাথে হ্রাস পাবে না যতক্ষণ সর্বোচ্চ বিস্তারে প্রয়োজনীয় স্থিত ঘর্ষণ বল \\(f_{\\max} = \\frac{1}{3}kA\\) সর্বোচ্চ সম্ভাব্য স্থিত ঘর্ষণ বল \\(\\mu Mg\\) অতিক্রম না করে। সুতরাং \\(\\frac{1}{3}kA_c = \\mu Mg\\) শর্ত থেকে ক্রিটিকাল বিস্তার: $A_c = \\frac{3\\mu Mg}{k}$",
          "answer": "\\(A_c = \\frac{3\\mu Mg}{k}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "d",
          "marks": null,
          "q_en": "Assuming that the initial amplitude A_0 is much larger than A_c; what is the maximal angular speed of the cylinder during 0 ≤ t ≤ T/2, where t is the time elapsed since releasing the roller and T is the time period?",
          "q_bn": "ধরে নাও যে স্পন্দনের আদি বিস্তার A_0-এর মান A_c-এর চাইতে অনেক বড়; 0 ≤ t ≤ T/2 সময়ের মধ্যে বেলনটির সর্বোচ্চ কৌণিক বেগ কত হয়, যেখানে রোলারটিকে ছেড়ে দেওয়া থেকে অতিক্রান্ত সময়কে t এবং দোলনকালকে T দ্বারা বোঝানো হয়েছে?",
          "solution": "যখন আদি বিস্তার \\(A_0 \\gg A_c\\) হয়, তখন স্প্রিং বল \\(kA_0\\)-এর তুলনায় গতীয় ঘর্ষণ বল \\(f_k = \\mu Mg = \\frac{1}{3}kA_c\\) অত্যন্ত নগণ্য হয়। ফলে প্রথম অর্ধ-দোলনকাল \\(0 \\le t \\le T/2\\) (যেখানে \\(T \\approx T_0 = 2\\pi\\sqrt{\\frac{M}{k}}\\)) জুড়ে রোলারটির রৈখিক গতি প্রায় ঘর্ষণহীন দোলকের মতোই থাকে, বেগের মান \\(|v(t)| \\approx \\omega_0 A_0 |\\sin(\\omega_0 t)|\\), এবং পুরো অর্ধ-পর্যায়কাল জুড়েই রোলারটি টেবিলের ওপর পিছলাতে থাকে (স্পর্শবিন্দুর পিছলানোর বেগ \\(u = v - \\omega r < 0\\) একই দিকে থাকে)। পিছলানোর সময় ধ্রুব গতীয় ঘর্ষণ বল \\(f_k = \\mu Mg\\) বেলনটির ওপর ধ্রুব টর্ক \\(\\tau = \\mu Mgr\\) প্রয়োগ করে, যার ফলে বেলনের কৌণিক ত্বরণ হয় ধ্রুব: $\\alpha_{\\text{slip}} = \\frac{\\tau}{I} = \\frac{\\mu Mgr}{\\frac{1}{2}Mr^2} = \\frac{2\\mu g}{r}$ ফলে \\(t = 0\\) থেকে \\(t \\approx \\frac{T_0}{2} = \\pi\\sqrt{\\frac{M}{k}}\\) পর্যন্ত পুরো সময় ধরে কৌণিক বেগ \\(\\omega(t) = \\alpha_{\\text{slip}} t\\) সমহারে বৃদ্ধি পায় এবং \\(t \\approx T/2\\) সময়ে সর্বোচ্চ কৌণিক বেগ \\(\\omega_{\\max}\\)-এ পৌঁছায়: $\\omega_{\\max} \\approx \\alpha_{\\text{slip}}\\left(\\frac{T_0}{2}\\right) = \\frac{2\\pi\\mu g}{r}\\sqrt{\\frac{M}{k}}$",
          "answer": "\\(\\omega_{\\max} \\approx \\frac{2\\pi\\mu g}{r}\\sqrt{\\frac{M}{k}}\\)",
          "verifiedAgainstSolution": true,
          "notes": "The official solution writes the slip condition loosely as v(t) > ω(t)r; strictly, near t = T/2 the magnitude |v| falls below ωr, but the slip velocity u = v − ωr stays negative throughout the first half-period, so the friction torque (and hence the linear growth of ω) is unchanged and ω_max is unaffected."
        },
        {
          "label": "e",
          "marks": null,
          "q_en": "Assuming that A_0 ≫ A_c, sketch a qualitative graph showing the dependence of αr and a as functions of time; here α and a denote the angular acceleration and linear acceleration of the roller, respectively.",
          "q_bn": "A_0 ≫ A_c ধরে নিয়ে একটি লেখচিত্র আঁক, যেখানে সময়ের ফাংশান হিসেবে αr এবং a-কে দেখানো হয়েছে; এখানে α এবং a দ্বারা যথাক্রমে রোলারটির কৌণিক ত্বরণ এবং রৈখিক ত্বরণ বোঝানো হয়েছে।",
          "fig": "olympiads-figs/bdpho-15b-national-p2e-fig.png",
          "solution": "\\(A_0 \\gg A_c\\) শর্তে রৈখিক ত্বরণ \\(a(t) \\approx \\frac{kA_0}{M}\\cos(\\omega_0 t)\\) একটি বিশাল বিস্তারের কোসাইন তরঙ্গের মতো পরিবর্তিত হয় (বিস্তার \\(\\frac{kA_0}{M} \\gg 2\\mu g\\))। অন্যদিকে বেলনটি প্রায় পুরো অর্ধ-দোলনকাল ধরে পিছলানোর কারণে \\(\\alpha(t)r\\)-এর মান প্রথম অর্ধ-চক্রে (\\(0 < t < T/2\\)) একটি ক্ষুদ্র ধনাত্মক ধ্রুব মান \\(+2\\mu g\\)-তে স্থির থাকে এবং পরবর্তী অর্ধ-চক্রে (\\(T/2 < t < T\\)) বিপরীত দিকে পিছলানোর কারণে ঋণাত্মক ধ্রুব মান \\(-2\\mu g\\)-তে স্থির থাকে। চিহ্ন পরিবর্তন ঘটে সেই মুহূর্তে যখন স্পর্শবিন্দুর পিছলানোর বেগ \\(u = v - \\omega r\\) শূন্য অতিক্রম করে; \\(A_0 \\gg A_c\\) সীমায় তা \\(t \\approx T/2\\) এবং \\(t \\approx T\\) বিন্দুতে ঘটে (বিচ্যুতি \\(\\sim \\frac{A_c}{A_0}T_0\\), নগণ্য)। সুতরাং \\(\\alpha r\\)-এর লেখচিত্রটি \\(+2\\mu g\\) ও \\(-2\\mu g\\) মানের মধ্যে লাফানো একটি ধাপ-ফাংশন (step function), আর \\(a(t)\\)-এর লেখচিত্রটি \\(\\pm\\frac{kA_0}{M}\\) বিস্তারের কোসাইন তরঙ্গ।",
          "answer": "\\(a(t) \\approx \\frac{kA_0}{M}\\cos(\\omega_0 t)\\); \\(\\alpha(t)r = +2\\mu g\\) for \\(0 < t < T/2\\), \\(-2\\mu g\\) for \\(T/2 < t < T\\) (চিত্র দেখুন)।",
          "verifiedAgainstSolution": true,
          "notes": "Figure is a clean plot drawn from the derived formulas (the graph is the answer); it is not cropped from the solution PDF. The official solution's prose says αr 'touches the a(t) line' at the flip instants; strictly the step jumps discontinuously between +2μg and −2μg while |a| ≈ kA₀/M ≫ 2μg there, so the two curves never meet — the printed Figure 2 itself (cosine + step function) is correct, and the flip instants are t ≈ T/2 and t ≈ T up to a negligible offset of order (A_c/A_0)T_0."
        }
      ]
    },
    {
      "n": 3,
      "title_en": "Water Displacement",
      "title_bn": "পানি অপসারণ",
      "marks": null,
      "q_en": "In a cylindrical vessel with a cross-sectional area of S = 0.500 m² and a height of h = 0.500 m, a tube of length L = 2.00 m with open ends is inserted vertically through a hermetically sealed lid. The lower end of the tube is positioned slightly above the bottom of the vessel. Water, with a density of ρ = 1000 kg/m³, is poured into the vessel, as shown in the figure. The cross-sectional area of the tube is much smaller than that of the vessel, and the vessel's wall material conducts heat efficiently. Assume that the atmospheric pressure is p_0 = 1.01×10⁵ Pa, the ambient temperature is T_0 = 293 K, and the acceleration due to gravity is g = 9.80 m/s².",
      "q_bn": "S = 0.500 m² প্রস্থচ্ছেদ এবং h = 0.500 m উচ্চতাবিশিষ্ট একটি পাত্রের মধ্যে সম্পূর্ণ অবরুদ্ধ একটি ঢাকনার মধ্য দিয়ে L = 2.00 m দৈর্ঘ্যের একটি দুই-মুখ-খোলা নল ঢোকানো হল। নলটির নীচের মুখটি পাত্রের তলার একটু ওপরে অবস্থিত। চিত্রে যেমন দেখানো আছে, তেমনভাবে পাত্রের ভেতর ρ = 1000 kg/m³ ঘনত্বের পানি ঢালা হল। পাত্রের প্রস্থচ্ছেদের তুলনায় নলের প্রস্থচ্ছেদ অতি ক্ষুদ্র, এবং পাত্রের দেয়ালের উপাদান কার্যকরীভাবে তাপ পরিবহন করে। ধর বায়ুমণ্ডলের চাপ p_0 = 1.01×10⁵ Pa, পারিপার্শ্বিকের তাপমাত্রা T_0 = 293 K, এবং অভিকর্ষজ ত্বরণ g = 9.80 m/s²।",
      "fig": "olympiads-figs/bdpho-15b-national-p3-fig.png",
      "parts": [
        {
          "label": "a",
          "marks": null,
          "q_en": "Find the height of the water level in the vessel x = x_0 at the moment when the tube is completely filled with water. Express your answer in terms of p_0, ρ, g, h, L, and find its numerical value.",
          "q_bn": "নলটি যখন পানিতে পূর্ণ হয় ঠিক সেই মুহূর্তে পাত্রের মধ্যে পানির উচ্চতা x = x_0 বের কর। p_0, ρ, g, h এবং L-এর মাধ্যমে উত্তর দাও, এবং তারপর এর সাংখ্যিক মান বের কর।",
          "solution": "পানি ঢালার পূর্বে \\(h\\) উচ্চতার সম্পূর্ণ পাত্রটি \\(p_0\\) চাপে এবং \\(T_0\\) তাপমাত্রায় বাতাসে পূর্ণ ছিল (আদি আয়তন \\(V_i = Sh\\))। পাত্রের দেয়াল সুপরিবাহী হওয়ায় পানি ঢালার সময় আবদ্ধ বাতাস সমোষ্ণ প্রক্রিয়ায় (isothermally, স্থির তাপমাত্রা \\(T_0\\)-এ) সংকুচিত হয়। নলটি যখন সম্পূর্ণ পানিতে পূর্ণ হয় এবং পাত্রে পানির উচ্চতা \\(x_0\\) হয়, তখন পাত্রের পানির তলের ওপরে নলের ভেতর পানির স্তম্ভের উচ্চতা হয় \\(L - x_0\\)। ফলে আবদ্ধ বাতাসের চাপ হয় \\(p(x_0) = p_0 + \\rho g(L - x_0)\\) এবং আয়তন হয় \\(V_f = S(h - x_0)\\)। বয়েলের সূত্র \\(p_i V_i = p_f V_f\\) প্রয়োগ করে পাই: $p_0 Sh = [p_0 + \\rho g(L - x_0)]\\, S(h - x_0) \\implies x_0^2 - \\left(\\frac{p_0}{\\rho g} + L + h\\right) x_0 + Lh = 0$ যেহেতু \\(x_0 < h\\), তাই দ্বিঘাত সমীকরণটির গ্রহণযোগ্য মূলটি হলো: $x_0 = \\frac{1}{2}\\left(\\frac{p_0}{\\rho g} + L + h\\right) - \\sqrt{\\frac{1}{4}\\left(\\frac{p_0}{\\rho g} + L + h\\right)^2 - Lh}$ এখন \\(\\frac{p_0}{\\rho g} = \\frac{1.01 \\times 10^5}{1000 \\times 9.80} \\approx 10.31 \\text{ m}\\), \\(L = 2.00 \\text{ m}\\) এবং \\(h = 0.500 \\text{ m}\\) বসিয়ে পাই: $x_0 = 6.403 - \\sqrt{6.403^2 - 1.00} \\approx 0.0786 \\text{ m} = 7.86 \\text{ cm}$",
          "answer": "\\(x_0 = \\frac{1}{2}\\left(\\frac{p_0}{\\rho g}+L+h\\right) - \\sqrt{\\frac{1}{4}\\left(\\frac{p_0}{\\rho g}+L+h\\right)^2 - Lh} \\approx 0.0786\\ \\text{m}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": null,
          "q_en": "Now, assume that the walls of the vessel and the tube are coated with a material which does not conduct heat at all. The air inside the vessel is then heated fast enough such that the water does not have enough time to warm up. Find air pressure inside the vessel p(x) as a function of x. Express your answer in terms of p_0, ρ, g, h, L, x.",
          "q_bn": "এখন, ধর যে পাত্র এবং নলের দেয়াল এমন উপাদান দ্বারা গঠিত যেটা মোটেই তাপ পরিবহন করে না। পাত্রের ভেতরের বাতাসকে খুব দ্রুত এমনভাবে উত্তপ্ত করা হল যেন পানিটুকু উত্তপ্ত হওয়ার সময় পেল না। পাত্রের ভেতরের বাতাসের চাপ p(x) কে x-এর ফাংশান হিসেবে প্রকাশ কর। উত্তরটি p_0, ρ, g, h, L এবং x-এর মাধ্যমে উপস্থাপন কর।",
          "solution": "পাত্রের বাতাসকে উত্তপ্ত করলে পানি নলের ওপর দিয়ে উপচে পড়তে থাকে এবং নলটি সর্বদা \\(L\\) উচ্চতা পর্যন্ত পানিতে পূর্ণ থাকে। ফলে পাত্রে পানির উচ্চতা \\(x\\) হলে পাত্রের পানির তলের সাপেক্ষে নলের পানির উচ্চতা হয় \\(L - x\\), এবং পাত্রের ভেতরের বাতাসের চাপ \\(p(x)\\) হয়: $p(x) = p_0 + \\rho g(L - x)$",
          "answer": "\\(p(x) = p_0 + \\rho g(L-x)\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "c",
          "marks": null,
          "q_en": "Find air temperature inside the vessel T(x) as a function of x. Express your answer in terms of p_0, ρ, g, h, L, x.",
          "q_bn": "পাত্রের ভেতরের বাতাসের তাপমাত্রা T(x) কে x-এর ফাংশান হিসেবে প্রকাশ কর। উত্তরটি p_0, ρ, g, h, L এবং x-এর মাধ্যমে উপস্থাপন কর।",
          "solution": "আবদ্ধ বাতাসের মোল সংখ্যা স্থির থাকায় আদর্শ গ্যাসের সূত্র \\(\\frac{p(x)V(x)}{T(x)} = \\frac{p_0 V_i}{T_0}\\)-এ \\(V(x) = S(h - x)\\) এবং \\(V_i = Sh\\) বসিয়ে বাতাসের তাপমাত্রা \\(T(x)\\) পাওয়া যায়: $T(x) = T_0\\,\\frac{p(x)V(x)}{p_0 V_i} = T_0\\left(1 + \\frac{\\rho g(L-x)}{p_0}\\right)\\left(1 - \\frac{x}{h}\\right)$",
          "answer": "\\(T(x) = T_0\\left(1+\\frac{\\rho g(L-x)}{p_0}\\right)\\left(1-\\frac{x}{h}\\right)\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "d",
          "marks": null,
          "q_en": "Find the temperature T_m to which the air in the vessel must be heated in order to displace all the water from the vessel. Express your answer in terms of p_0, ρ, g, h, L, T_0 and find its numerical value.",
          "q_bn": "পাত্রের ভেতর থেকে সব পানি বের করে দেয়ার জন্য যে তাপমাত্রা T_m পর্যন্ত পাত্রের ভেতরের বাতাসকে উত্তপ্ত করতে হয়, তা বের কর। উত্তরটি p_0, ρ, g, h, L এবং T_0-এর মাধ্যমে উপস্থাপন কর, এবং এর সাংখ্যিক মান বের কর।",
          "solution": "(c) অংশের সমীকরণ থেকে দেখা যায় যে, পাত্র থেকে পানি বের হয়ে যাওয়ার সাথে সাথে অর্থাৎ \\(x\\)-এর মান \\(x_0\\) থেকে কমে \\(0\\)-এর দিকে যাওয়ার সাথে সাথে চাপ \\(p(x)\\) এবং আয়তন \\(V(x)\\) উভয়ই ক্রমাগত বৃদ্ধি পায়। ফলে তাপমাত্রা \\(T(x)\\)-ও একটানা বৃদ্ধি পায় এবং সম্পূর্ণ পানি পাত্র থেকে বের হয়ে যাওয়ার মুহূর্তে অর্থাৎ \\(x = 0\\)-তে সর্বোচ্চ তাপমাত্রা \\(T_m\\) প্রয়োজন হয়: $T_m = T(0) = T_0\\left(1 + \\frac{\\rho gL}{p_0}\\right)$ সাংখ্যিক মানগুলো বসিয়ে পাই: $T_m = 293 \\times \\left(1 + \\frac{1000 \\times 9.80 \\times 2.00}{1.01 \\times 10^5}\\right) \\approx 349.9 \\text{ K} \\approx 350 \\text{ K}$",
          "answer": "\\(T_m = T_0\\left(1+\\frac{\\rho gL}{p_0}\\right) \\approx 350\\ \\text{K}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "e",
          "marks": null,
          "q_en": "Find the amount of the work done by the air in order to displace all the water from the vessel. Express your answer in terms of p_0, ρ, g, h, L, S.",
          "q_bn": "পাত্রের ভেতর থেকে সব পানি বের করে দেয়ার জন্য বাতাসকে যে পরিমাণ কাজ করতে হয়, তা বের কর। উত্তরটি p_0, ρ, g, h, L এবং S-এর মাধ্যমে উপস্থাপন কর।",
          "solution": "পাত্রের পানির উচ্চতা \\(x = x_0\\) থেকে \\(x = 0\\)-তে নামিয়ে সব পানি বের করে দিতে বাতাসের আয়তন \\(V(x_0) = S(h - x_0)\\) থেকে \\(V(0) = Sh\\) পর্যন্ত প্রসারিত হয় (\\(dV = -S\\,dx\\))। এই প্রক্রিয়ায় বাতাস কর্তৃক সম্পাদিত কাজ \\(W\\) হলো: $W = \\int_{V(x_0)}^{V(0)} p\\,dV = \\int_{x_0}^{0} [p_0 + \\rho g(L-x)]\\,(-S\\,dx) = S\\int_0^{x_0} [p_0 + \\rho g(L-x)]\\,dx = Sx_0\\left[p_0 + \\rho g\\left(L - \\frac{x_0}{2}\\right)\\right]$ যেখানে \\(x_0 = \\frac{1}{2}\\left(\\frac{p_0}{\\rho g} + L + h\\right) - \\sqrt{\\frac{1}{4}\\left(\\frac{p_0}{\\rho g} + L + h\\right)^2 - Lh}\\) হলো (a) অংশে প্রাপ্ত প্রারম্ভিক উচ্চতা (সাংখ্যিক মান বসালে \\(W \\approx 4.72 \\times 10^3 \\text{ J} = 4.72 \\text{ kJ}\\))।",
          "answer": "\\(W = Sx_0\\left[p_0+\\rho g\\left(L-\\frac{x_0}{2}\\right)\\right] \\approx 4.72\\ \\text{kJ}\\) (\\(x_0\\) as in (a))",
          "verifiedAgainstSolution": true,
          "notes": ""
        }
      ]
    }
  ]
},
  "15|C": {
  "questionCount": 3,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243883_National%20round%20Cat-C.pdf",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795243921_Solution%20Cat-C%202025%20National%20question.pdf",
  "set": "bdpho-15c-national",
  "title": "15th BdPhO (2025) — Category C, National Round — Written Problems with Worked Solutions",
  "sourceNote": "Question paper (4 pages, 3 problems, 14 sub-parts, 2 hours, 25 marks) is English-only as supplied — no Bengali version in the PDF, though the cover instructs that in case of discrepancy the Bengali version prevails. Problem titles and all Bengali prompts (q_bn) are taken from the official solution PDF (PHASOR & BdPhO, 8 pages), which restates every problem and sub-part in Bengali; problem titles have no Bengali form anywhere, so title_bn repeats the English title. Marks are as printed. Problem 1(f) as printed gives no numerical value for dτ/dt; the official solution itself notes this and inserts the standard Hulse–Taylor value dτ/dt = −2.40×10⁻¹², which is used here too. All fitted values for Problem 3 were recomputed from the raw data by least squares (b = 1.47, A = 1.71); the log–log plot figure was drawn fresh from the data and the fit, not copied from the solution PDF.",
  "problems": [
    {
      "n": 1,
      "title_en": "Houston, Do we have Gravitational Radiation?",
      "title_bn": "Houston, Do we have Gravitational Radiation?",
      "marks": 10,
      "q_en": "An indirect evidence of gravitational radiation (hence of General relativity) came from the observations of the binary pulsar PSR 1913+16 by Hulse and Taylor, which was first recorded in 1975. This binary system consists of two neutron stars, orbiting around each other (about their center of mass), one of which is a pulsar (with a pulsar period 0.059 secs) who are. Pulsars are rapidly spinning neutron stars with a frequency in the range of 10-100 s⁻¹. It was found, during a period of more than 20 years of observation, that there is a very small decrease in the orbital period of this binary system. Let us assume that the masses of the stars in the binary system are both equal to M and they execute a circular orbit of diameter D.",
      "q_bn": "মহাকর্ষীয় বিকিরণের (এবং তাই সাধারণ আপেক্ষিকতার) পরোক্ষ প্রমাণ পাওয়া যায় Hulse ও Taylor-এর পর্যবেক্ষণ করা বাইনারি পালসার PSR 1913+16 থেকে, যা প্রথম নথিবদ্ধ হয় 1975 সালে। এই ব্যবস্থায় দুটি নিউট্রন স্টার তাদের সাধারণ ভরকেন্দ্রকে ঘিরে পরিক্রমণ করে; এদের একটি পালসার, যার পালসার পর্যায়কাল 0.059 s। পালসার হলো দ্রুত ঘূর্ণায়মান নিউট্রন স্টার, যাদের কম্পাঙ্ক 10–100 s⁻¹। 20 বছরেরও বেশি সময়ের পর্যবেক্ষণে এই বাইনারি ব্যবস্থার কক্ষপথের পর্যায়কালে সামান্য হ্রাস দেখা গেছে। ধরা যাক, উভয় স্টারের ভর M এবং তারা D ব্যবধানের বৃত্তাকার কক্ষপথে ঘোরে।",
      "parts": [
        {
          "label": "a",
          "marks": 1,
          "q_en": "If the period of the orbital motion in τ what is the tangential velocity v of each of the stars when the orbit diameter is D?",
          "q_bn": "কক্ষপথের পর্যায়কাল τ হলে, স্টার দুটির মধ্যবর্তী দূরত্ব D-এর জন্য প্রতিটি স্টারের স্পর্শকীয় বেগ v নির্ণয় করো।",
          "solution": "দুটি নিউট্রন স্টার তাদের সাধারণ ভরকেন্দ্রের চারদিকে D ব্যাসের একটি বৃত্তাকার কক্ষপথে পরিক্রমণ করে। সুতরাং প্রতিটি স্টারের কক্ষপথের ব্যাসার্ধ হলো $r = \\frac{D}{2}$। কক্ষপথের পর্যায়কাল τ; ফলে একটি পূর্ণ ঘূর্ণনে প্রতিটি স্টারের অতিক্রান্ত দূরত্ব হলো বৃত্তের পরিধি $2\\pi r = \\pi D$। সুতরাং প্রতিটি স্টারের স্পর্শকীয় বেগ v হলো: $v = \\frac{\\pi D}{\\tau}$",
          "answer": "\\(v = \\frac{\\pi D}{\\tau}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": 1,
          "q_en": "What is the total energy of the system in terms of the velocity v and the orbit diameter?",
          "q_bn": "বেগ v এবং স্টার দুটির মধ্যবর্তী দূরত্বের মাধ্যমে সিস্টেমের মোট শক্তি নির্ণয় করো।",
          "solution": "এই বাইনারি সিস্টেমের মোট শক্তি E হলো উভয় স্টারের গতিশক্তি এবং তাদের মহাকর্ষীয় বিভব শক্তির সমষ্টি। যেহেতু প্রতিটি স্টারের ভর M, দ্রুতি v এবং তাদের মধ্যকার দূরত্ব D: $E = K + U = 2\\left(\\frac{1}{2}Mv^2\\right) - \\frac{GM^2}{D}$ $E = Mv^2 - \\frac{GM^2}{D}$",
          "answer": "\\(E = Mv^2 - \\frac{GM^2}{D}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "c",
          "marks": 2,
          "q_en": "In circular orbits the centripetal force is provided by the gravitational force. Using the expressions you obtained above, find how that total energy of the system varies with respect to the distance between the stars.",
          "q_bn": "বৃত্তাকার কক্ষপথে মহাকর্ষীয় বল কেন্দ্রমুখী বল জোগায়। আগের ফলগুলো ব্যবহার করে স্টার দুটির দূরত্বের সঙ্গে মোট শক্তির সম্পর্ক নির্ণয় করো।",
          "solution": "r = D/2 ব্যাসার্ধের বৃত্তাকার পথে ঘূর্ণায়মান প্রতিটি স্টারের প্রয়োজনীয় কেন্দ্রমুখী বল এদের মধ্যকার মহাকর্ষীয় আকর্ষণ বল থেকে আসে: $\\frac{Mv^2}{D/2} = \\frac{GM^2}{D^2} \\implies Mv^2 = \\frac{GM^2}{2D}$ (b) অংশ থেকে পাওয়া শক্তির সমীকরণে Mv²-এর এই মান বসিয়ে পাই: $E = \\frac{GM^2}{2D} - \\frac{GM^2}{D} = -\\frac{GM^2}{2D}$ অর্থাৎ সিস্টেমটির মোট শক্তি স্টার দুটির মধ্যবর্তী দূরত্ব D-এর ব্যস্তানুপাতিক $\\left(E \\propto -\\frac{1}{D}\\right)$। দূরত্ব কমলে মোট শক্তি আরও ঋণাত্মক হয় — সিস্টেমটি আরও দৃঢ়ভাবে আবদ্ধ হয়।",
          "answer": "\\(E = -\\frac{GM^2}{2D}\\), অর্থাৎ \\(E \\propto -\\frac{1}{D}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "d",
          "marks": 1,
          "q_en": "How does the time period of the orbit vary with respect to the total energy of the system?",
          "q_bn": "সিস্টেমের মোট শক্তির সঙ্গে কক্ষপথের পর্যায়কালের সম্পর্ক কী?",
          "solution": "(c) এর কেন্দ্রমুখী বলের সমীকরণ থেকে, $v = \\sqrt{\\frac{GM}{2D}}$। v-এর মান (a) এর পর্যায়কালের সমীকরণ, $\\tau = \\frac{\\pi D}{v}$-এ বসিয়ে পাই: $\\tau = \\pi D\\sqrt{\\frac{2D}{GM}} = \\pi\\sqrt{\\frac{2D^3}{GM}}$ আবার, (c) অংশ থেকে আমরা কক্ষপথের ব্যাস D-কে মোট শক্তি E-এর মাধ্যমে $D = -\\frac{GM^2}{2E} = \\frac{GM^2}{2|E|}$ হিসেবে লিখতে পারি। পর্যায়কালের সমীকরণে D-এর মান বসিয়ে পাই: $\\tau = \\pi\\sqrt{\\frac{2}{GM}\\left(-\\frac{GM^2}{2E}\\right)^3} = \\frac{\\pi G M^{5/2}}{2}(-E)^{-3/2}$ সুতরাং কক্ষপথের পর্যায়কাল মোট শক্তির সাথে $\\tau \\propto (-E)^{-3/2}$ (বা $\\tau \\propto |E|^{-3/2}$) খেয়াল করো, এই সিস্টেমের মোট শক্তি ঋণাত্মক।",
          "answer": "\\(\\tau = \\frac{\\pi G M^{5/2}}{2}(-E)^{-3/2}\\), অর্থাৎ \\(\\tau \\propto |E|^{-3/2}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "e",
          "marks": 3,
          "q_en": "If the system's energy changes with respect to time is P = dE/dt (t beng time), what is the ratio of the rate of the change of orbit time period and the time period τ in terms of P and E?",
          "q_bn": "সময়ের সঙ্গে শক্তির পরিবর্তনের হার P = dE/dt হলে, কক্ষপথের পর্যায়কালের পরিবর্তনের হার ও পর্যায়কাল τ-এর অনুপাত P এবং E-এর মাধ্যমে নির্ণয় করো।",
          "solution": "(d) হতে, $\\tau = C(-E)^{-3/2}$, যেখানে $C = \\frac{\\pi G M^{5/2}}{2}$ একটি ধ্রুবক। উভয় পক্ষে স্বাভাবিক লগারিদম (natural logarithm) নিয়ে: $\\ln \\tau = \\ln C - \\frac{3}{2}\\ln(-E)$ t-এর সাপেক্ষে উভয় পক্ষকে ডিফারেনশিয়েট করে পাই: $\\frac{1}{\\tau}\\frac{d\\tau}{dt} = -\\frac{3}{2}\\frac{1}{(-E)}\\frac{d(-E)}{dt} = -\\frac{3}{2E}\\frac{dE}{dt}$ যেহেতু সময়ের সাথে শক্তির পরিবর্তনের হার $P = \\frac{dE}{dt}$, তাই কক্ষপথের পর্যায়কালের পরিবর্তনের হার এবং পর্যায়কালের অনুপাত: $\\frac{1}{\\tau}\\frac{d\\tau}{dt} = -\\frac{3P}{2E}$",
          "answer": "\\(\\frac{1}{\\tau}\\frac{d\\tau}{dt} = -\\frac{3P}{2E}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "f",
          "marks": 2,
          "q_en": "The observations give us ω = 2.2×10⁻⁴ and M = 1.4M_sun, while the decrease of the orbit time was found to be dτ/dt. Estimate the power radiated in the orbit. (Use G = 6.674×10⁻¹¹ m³ kg⁻¹ s⁻²)",
          "q_bn": "পর্যবেক্ষণে ω = 2.2×10⁻⁴ s⁻¹ এবং M = 1.4M_sun পাওয়া গেছে, আর কক্ষপথের পর্যায়কাল হ্রাসের হার dτ/dt। বিকিরিত ক্ষমতা আনুমানিক নির্ণয় করো। G = 6.674×10⁻¹¹ m³ kg⁻¹ s⁻² ব্যবহার করো।",
          "solution": "(e) হতে: $P = -\\frac{2E}{3\\tau}\\frac{d\\tau}{dt}$ $\\omega = \\frac{2\\pi}{\\tau}$ ব্যবহার করে আমরা কক্ষপথের ব্যাস D-কে কৌণিক কম্পাঙ্ক ω-এর মাধ্যমে লিখতে পারি: $\\omega = \\frac{v}{D/2} = \\sqrt{\\frac{2GM}{D^3}} \\implies D = \\left(\\frac{2GM}{\\omega^2}\\right)^{1/3}$ $E = -\\frac{GM^2}{2D}$-এ D-এর মান বসিয়ে পাই: $E = -\\frac{GM^2}{2}\\left(\\frac{\\omega^2}{2GM}\\right)^{1/3} = -\\left(\\frac{G^2M^5\\omega^2}{16}\\right)^{1/3}$ এখন: ω = 2.2×10⁻⁴ s⁻¹, M = 1.4M_sun ≈ 1.4×(1.989×10³⁰ kg) = 2.785×10³⁰ kg, এবং G = 6.674×10⁻¹¹ m³ kg⁻¹ s⁻²: $E \\approx -\\left(\\frac{(6.674\\times 10^{-11})^2(2.785\\times 10^{30})^5(2.2\\times 10^{-4})^2}{16}\\right)^{1/3} \\approx -1.31\\times 10^{41}\\ \\text{J}$ কক্ষপথের পর্যায়কাল হলো $\\tau = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{2.2\\times 10^{-4}} \\approx 2.856\\times 10^{4}\\ \\text{s}$ dτ/dt-এর মাধ্যমে শক্তি পরিবর্তনের হার হলো: $P = -\\frac{2(-1.31\\times 10^{41}\\ \\text{J})}{3(2.856\\times 10^{4}\\ \\text{s})}\\frac{d\\tau}{dt} \\approx (3.06\\times 10^{36}\\ \\text{W})\\frac{d\\tau}{dt}$ মুদ্রিত প্রশ্নে dτ/dt-এর কোনো সংখ্যামান দেওয়া হয়নি; হালস-টেইলর পালসারের আদর্শ মান dτ/dt = −2.40×10⁻¹² বসালে পাওয়া যায় $P \\approx -7.35\\times 10^{24}\\ \\text{W}$ যার অর্থ বিকিরিত ক্ষমতা হলো |P| ≈ 7.35×10²⁴ W।",
          "answer": "বিকিরিত ক্ষমতা \\(|P| \\approx 7.35\\times 10^{24}\\ \\text{W}\\) (শক্তি হ্রাসের হার \\(P \\approx -7.35\\times 10^{24}\\ \\text{W}\\))",
          "verifiedAgainstSolution": false,
          "notes": "দুটি সমস্যা। (১) মুদ্রিত প্রশ্নে (f)-এ dτ/dt-এর কোনো সংখ্যামান দেওয়া নেই — অফিসিয়াল সমাধানও একথা স্বীকার করে ('মূল প্রশ্নে এই মানটি উল্লেখ করা হয়নি') এবং হালস-টেইলর পালসারের আদর্শ মান dτ/dt = −2.40×10⁻¹² বসায়; এখানেও সেই মানই ব্যবহার করা হয়েছে। (২) অফিসিয়াল সমাধানের গাণিতিক হিসাবে 10⁴ গুণের ভুল আছে: তাতে E ≈ −1.31×10⁴⁵ J এবং P ≈ −7.35×10²⁸ W বলা হয়েছে, কিন্তু দুইভাবে স্বাধীনভাবে পুনর্গণনা করলে (E = −(G²M⁵ω²/16)^{1/3} এবং E = −GM²/(2D), যেখানে D ≈ 1.97×10⁹ m) পাওয়া যায় E ≈ −1.31×10⁴¹ J এবং |P| ≈ 7.35×10²⁴ W — এটাই PSR 1913+16-এর প্রকাশিত মহাকর্ষীয়-তরঙ্গ উজ্জ্বলতা। তাই এই অংশের উত্তর অফিসিয়াল সমাধানের সঙ্গে মেলে না।"
        }
      ]
    },
    {
      "n": 2,
      "title_en": "Threading the Disc",
      "title_bn": "Threading the Disc",
      "marks": 8,
      "q_en": "A point mass of mass m and charge −q (q > 0) is held at rest above the centre of a uniformly charged disk of radius R carrying charge +Q, with Q > 0 as well. (See the figure). Assume that there is a tiny hole at the centre of the disc so that the point mass can pass through it without any hinderance. The distance between the point mass and the center of the disk is given by H,",
      "q_bn": "m ভরের এবং −q আধানের (q > 0) একটি বিন্দু ভরকে R ব্যাসার্ধ ও +Q আধানের (Q > 0) সুষম চার্জিত চাকতির কেন্দ্রের ঠিক উপরে স্থির রাখা হয়েছে। চাকতির কেন্দ্রে একটি ক্ষুদ্র ছিদ্র আছে, যার মধ্য দিয়ে বিন্দু ভরটি যেতে পারে। বিন্দু ভর ও চাকতির কেন্দ্রের দূরত্ব H।",
      "fig": "olympiads-figs/bdpho-15c-national-p2-fig.png",
      "parts": [
        {
          "label": "a",
          "marks": 2,
          "q_en": "Find the force on the point mass as a function of H.",
          "q_bn": "H-এর ফাংশন হিসেবে বিন্দু ভরের ওপর বল নির্ণয় করো।",
          "solution": "R ব্যাসার্ধ এবং +Q চার্জযুক্ত (সুষম) ডিস্কের surface charge density (প্রতি একক ক্ষেত্রফলে চার্জের পরিমাণ) $\\sigma = \\frac{Q}{\\pi R^2}$। চাকতিটিকে r ব্যাসার্ধ এবং dr পুরুত্বের রিংয়ে বিভক্ত করে এবং r = 0 থেকে r = R পর্যন্ত ইন্টিগ্রেট করে কেন্দ্রীয় অক্ষ বরাবর H উচ্চতায় তড়িৎ ক্ষেত্র পাওয়া যায়। একটি রিংয়ের চার্জ dq = σ·2πr dr; অক্ষের ওপর H উচ্চতায় এর ক্ষেত্রের অক্ষীয় উপাংশ $dE = \\frac{1}{4\\pi\\epsilon_0}\\frac{dq\\,H}{(r^2+H^2)^{3/2}}$ ইন্টিগ্রেট করে: $E(H) = \\frac{\\sigma H}{2\\epsilon_0}\\int_0^R \\frac{r\\,dr}{(r^2+H^2)^{3/2}} = \\frac{\\sigma}{2\\epsilon_0}\\left(1 - \\frac{H}{\\sqrt{R^2+H^2}}\\right)$ ক্ষেত্রটি ডিস্ক থেকে দূরে (+H দিকে) নির্দেশিত। σ = Q/(πR²) বসিয়ে, −q (q > 0) চার্জের ওপর ক্রিয়াশীল বল: $F(H) = -qE(H) = -\\frac{qQ}{2\\pi\\epsilon_0 R^2}\\left(1 - \\frac{H}{\\sqrt{R^2+H^2}}\\right)$ ঋণাত্মক চিহ্নের অর্থ বলটি ডিস্কের দিকে — আকর্ষণধর্মী।",
          "answer": "\\(F(H) = -\\frac{qQ}{2\\pi\\epsilon_0 R^2}\\left(1 - \\frac{H}{\\sqrt{R^2+H^2}}\\right)\\) (ডিস্কের দিকে আকর্ষণ)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": 1,
          "q_en": "What happens to the the force when the disk radius R → ∞ but keeping the charge per unit area on the disk fixed to σ?",
          "q_bn": "পৃষ্ঠতলীয় চার্জ ঘনত্ব σ স্থির রেখে চাকতির ব্যাসার্ধ R → ∞ করলে বলের কী হয়?",
          "solution": "নির্দিষ্ট surface charge density σ-এর মাধ্যমে বলকে প্রকাশ করে: $F(H) = -\\frac{q\\sigma}{2\\epsilon_0}\\left(1 - \\frac{H}{\\sqrt{R^2+H^2}}\\right)$ σ-কে ধ্রুব রেখে R → ∞ নিয়ে: $\\lim_{R\\to\\infty}\\frac{H}{\\sqrt{R^2+H^2}} = 0$ অর্থাৎ, $F = -\\frac{q\\sigma}{2\\epsilon_0}$ সুতরাং, R → ∞ লিমিটে চাকতিটি σ surface charge density বিশিষ্ট অসীম তলের মতো আচরণ করে — বল H-এর ওপর নির্ভরশীল থাকে না, সর্বত্র ধ্রুব থাকে।",
          "answer": "\\(F = -\\frac{q\\sigma}{2\\epsilon_0}\\) — H-এর ওপর নির্ভরশীল নয়, অসীম চার্জিত তলের মতো ধ্রুব বল",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "c",
          "marks": 2,
          "q_en": "If the point mass is released from the height H what is the velocity with which it passes through the center of the disc?",
          "q_bn": "বিন্দু ভরটিকে H উচ্চতা থেকে ছেড়ে দিলে চাকতির কেন্দ্র দিয়ে যাওয়ার সময় এর বেগ কত হবে?",
          "solution": "শক্তির সংরক্ষণশীলতা নীতি ব্যবহার করে আমরা চাকতির কেন্দ্রে (z = 0) বেগ v নির্ণয় করতে পারি। সুষমভাবে ডিস্ট্রিবিউটেড চাকতির অক্ষ বরাবর z দূরত্বে তড়িৎ বিভব V(z) হলো: $V(z) = -\\int E(z)\\,dz = \\frac{\\sigma}{2\\epsilon_0}\\left(\\sqrt{R^2+z^2} - z\\right)$ প্রথমে উচ্চতা z = H-এ বিভব $V(H) = \\frac{\\sigma}{2\\epsilon_0}\\left(\\sqrt{R^2+H^2} - H\\right)$ এবং চাকতির কেন্দ্রে (z = 0) বিভব $V(0) = \\frac{\\sigma R}{2\\epsilon_0}$। H উচ্চতা হতে স্থির অবস্থা থেকে ছেড়ে দেওয়া −q আধানের জন্য যান্ত্রিক শক্তির সংরক্ষণশীলতা নীতি অনুসারে: $\\frac{1}{2}mv^2 = (-q)V(H) - (-q)V(0) = q[V(0) - V(H)]$ $\\frac{1}{2}mv^2 = \\frac{q\\sigma}{2\\epsilon_0}\\left(R - \\sqrt{R^2+H^2} + H\\right)$ σ = Q/(πR²) বসিয়ে v-এর জন্য সমাধান করে পাই: $v = \\sqrt{\\frac{qQ}{\\pi\\epsilon_0 mR^2}\\left(R + H - \\sqrt{R^2+H^2}\\right)}$",
          "answer": "\\(v = \\sqrt{\\frac{qQ}{\\pi\\epsilon_0 mR^2}\\left(R + H - \\sqrt{R^2+H^2}\\right)}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "d",
          "marks": 3,
          "q_en": "Find the frequency of the oscillation of the point mass for the motion in the vertical direction(through the disc).",
          "q_bn": "চাকতির মধ্য দিয়ে উল্লম্ব দিকে বিন্দু ভরের স্পন্দনের কম্পাঙ্ক নির্ণয় করো।",
          "solution": "চার্জটি ছিদ্রের মধ্য দিয়ে চাকতির অপর পাশে চলে গেলে আকর্ষণ বলের দিক উল্টে যায় এবং এটিকে পুনরায় চাকতির দিকে টানে। এর ফলে +H এবং −H-এর মধ্যে পর্যায়বৃত্ত স্পন্দন গতি সৃষ্টি হয়। বিস্তার ক্ষুদ্র ধরে নিলে (H ≪ R), ডিস্কের কাছাকাছি বল প্রায় ধ্রুব থাকে: $F(z) \\approx -\\frac{qQ}{2\\pi\\epsilon_0 R^2}$ অর্থাৎ ছোট বিস্তারের লিমিটে বল ধ্রুব এবং এর দিক সবসময় ডিস্কের কেন্দ্রের দিকে। এবং ত্বরণ $a = \\frac{qQ}{2\\pi m\\epsilon_0 R^2}$ সুতরাং, দোলনকাল $T = 4t_1 = 4\\sqrt{\\frac{2H}{a}} = 8\\sqrt{\\frac{\\pi H m\\epsilon_0 R^2}{Qq}}$ এবং কম্পাঙ্ক $f = \\frac{1}{T} = \\frac{1}{8}\\sqrt{\\frac{Qq}{\\pi H m\\epsilon_0 R^2}}$ লক্ষ করো: এটি সরল ছন্দিত গতি (SHM) নয় — প্রত্যায়নী বল সরণের সমানুপাতিক নয়, প্রায় ধ্রুব; তাই দোলনটি ত্রিভুজাকার (সম-ত্বরণে যাওয়া-আসা), সাইনধর্মী নয়। এখানে t₁ = √(2H/a) হলো +H থেকে কেন্দ্রে পৌঁছাতে সময়।",
          "answer": "\\(f = \\frac{1}{8}\\sqrt{\\frac{Qq}{\\pi H m\\epsilon_0 R^2}}\\)",
          "verifiedAgainstSolution": true,
          "notes": "অফিসিয়াল সমাধানের চূড়ান্ত কম্পাঙ্ক আমার ফলের সঙ্গে মিলে যায়। তবে তাদের মধ্যবর্তী দোলনকালের লাইনে π বাদ পড়েছে (তারা লিখেছে T = 8√(Hmε₀R²/(Qq))); সঠিক রূপ T = 8√(πHmε₀R²/(Qq)), যা থেকে তাদের দেওয়া f-ই পাওয়া যায়। এই অংশে ক্ষুদ্র বিস্তার (H ≪ R) ধরে নেওয়া হয়েছে, যাতে পুরো পথে বল প্রায় ধ্রুব থাকে।"
        }
      ]
    },
    {
      "n": 3,
      "title_en": "Not the Fit Elegance",
      "title_bn": "Not the Fit Elegance",
      "marks": 7,
      "q_en": "For a certain fluid, an experimentalist finds the amount of fluid flow V though a pipe is related to the pressure difference X between the pipe ends satisfies a power-law scaling relation: V = AP^b where A and b are constants. The following data points were obtained: P: 1.1, 1.9, 3.1, 4.05, 5.02; V: 2.05, 4.4, 7.95, 13.1, 20.3.",
      "q_bn": "একটি নির্দিষ্ট তরলের পাইপে প্রবাহের পরিমাণ V এবং পাইপের দুই প্রান্তের চাপের পার্থক্য P-এর মধ্যে V = AP^b সম্পর্কটি প্রযোজ্য, যেখানে A ও b ধ্রুবক। প্রাপ্ত উপাত্ত: P: 1.1, 1.9, 3.1, 4.05, 5.02; V: 2.05, 4.4, 7.95, 13.1, 20.3।",
      "fig": "olympiads-figs/bdpho-15c-national-p3-fig.png",
      "parts": [
        {
          "label": "a",
          "marks": 2,
          "q_en": "How should one modify the original relation given above so that the fit can be done in terms of a straight line?",
          "q_bn": "সরলরেখা দিয়ে উপাত্তের ফিট পেতে প্রদত্ত সম্পর্কটিকে কীভাবে রূপান্তর করতে হবে?",
          "solution": "সম্পর্কটি হলো $V = AP^b$। উভয় পক্ষে স্বাভাবিক লগারিদম নিলে: $\\ln V = \\ln A + b\\ln P$ সরলরেখার সমীকরণ y = mx + c-এর সাথে তুলনা করে, আমরা x = ln P এবং y = ln V প্লট করলে একটি সরলরেখা পাব যার ঢাল m = b এবং y-অক্ষের ছেদক c = ln A। (10-ভিত্তিক লগারিদম log₁₀ V = log₁₀ A + b log₁₀ P-ও ব্যবহার করা যেতে পারে।)",
          "answer": "\\(\\ln V = \\ln A + b\\ln P\\) — \\(\\ln V\\)-কে \\(\\ln P\\)-এর বিপরীতে প্লট করলে সরলরেখা পাওয়া যায় (ঢাল \\(b\\), ছেদক \\(\\ln A\\))",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": 2,
          "q_en": "Plot the graph in the provided grid. Label the axes properly and ensure an appropriate scale.",
          "q_bn": "প্রদত্ত গ্রিডে গ্রাফ আঁকো, অক্ষগুলোর নাম দাও এবং উপযুক্ত স্কেল নির্বাচন করো।",
          "solution": "প্রথমে, স্বাভাবিক লগারিদম ব্যবহার করে রূপান্তরিত উপাত্তের সারণি তৈরি করি: P: 1.1, 1.9, 3.1, 4.05, 5.02; V: 2.05, 4.4, 7.95, 13.1, 20.3; x = ln P: 0.095, 0.642, 1.131, 1.399, 1.613; y = ln V: 0.718, 1.482, 2.073, 2.573, 3.011। গ্রাফ: x-অক্ষে ln P (0 থেকে 1.8 পর্যন্ত), y-অক্ষে ln V (0 থেকে 3.5 পর্যন্ত)। পাঁচটি বিন্দু (0.10, 0.72), (0.64, 1.48), (1.13, 2.07), (1.40, 2.57), (1.61, 3.01) প্লট করে তাদের মধ্য দিয়ে সেরা-ফিট সরলরেখা ln V = 0.54 + 1.47 ln P আঁকা হয়েছে — বিন্দুগুলো রেখার খুব কাছাকাছি থাকে, যা পাওয়ার-ল নিয়মটিকে সমর্থন করে। (চিত্রটি দেখো।)",
          "answer": "\\(\\ln V\\) বনাম \\(\\ln P\\) গ্রাফ — পাঁচটি বিন্দু একটি সরলরেখার ওপর প্রায় পড়ে (চিত্র দেখো)",
          "verifiedAgainstSolution": true,
          "notes": "গ্রাফটি এই JSON-এর সঙ্গে দেওয়া চিত্র ফাইল (bdpho-15c-national-p3-fig.png) — উপাত্ত ও ন্যূনতম-বর্গ ফিট থেকে নতুন করে আঁকা; সমাধান PDF-এর চিত্র থেকে কপি করা হয়নি। খালি গ্রিড পৃষ্ঠাটির কোনো চিত্রের প্রয়োজন নেই।"
        },
        {
          "label": "c",
          "marks": 2,
          "q_en": "What are the values of A and b that you get from your graph.",
          "q_bn": "তোমার গ্রাফ থেকে A ও b-এর মান নির্ণয় করো।",
          "solution": "পাঁচটি (ln P, ln V) বিন্দুর ওপর ন্যূনতম-বর্গ ফিট (least-squares fit) করলে ঢাল b = 1.47 এবং ছেদক ln A = 0.54 পাওয়া যায়। সুতরাং: $b \\approx 1.47, \\qquad \\ln A \\approx 0.54 \\implies A = e^{0.54} \\approx 1.71$ গ্রাফ থেকে সরাসরি পড়লে (অফিসিয়াল সমাধানের মতো রেখার ওপর দুটি বিন্দু নিয়ে) পাওয়া যায় b ≈ 1.49 এবং A ≈ 1.73 — গ্রাফিক পাঠের অনিশ্চয়তার মধ্যে একই ফল।",
          "answer": "\\(A \\approx 1.71\\), \\(b \\approx 1.47\\) (গ্রাফ থেকে সরাসরি পড়লে \\(A \\approx 1.73\\), \\(b \\approx 1.49\\))",
          "verifiedAgainstSolution": true,
          "notes": "ন্যূনতম-বর্গ ফিট (b = 1.47, A = 1.71) অফিসিয়াল গ্রাফিক পাঠের (b ≈ 1.49, A ≈ 1.73) সঙ্গে গ্রাফিক অনিশ্চয়তার মধ্যে মিলে যায়।"
        },
        {
          "label": "d",
          "marks": 1,
          "q_en": "Can you Interpret the physical meaning of the exponent in this context?",
          "q_bn": "এই প্রসঙ্গে সূচকটির ভৌত অর্থ ব্যাখ্যা করো।",
          "solution": "b পাইপের ভেতরের তরলের প্রবাহের প্রকৃতি এবং প্রবাহের আচরণ নির্দেশ করে: এটি বলে চাপ বাড়লে প্রবাহ কত দ্রুত বাড়ে — গাণিতিকভাবে, $b = \\frac{d(\\ln V)}{d(\\ln P)}$। আদর্শ laminar প্রবাহের (Hagen–Poiseuille flow) ক্ষেত্রে, প্রবাহের হার চাপের পার্থক্যের সমানুপাতিক (b = 1)। নিউটনিয়ান প্রবাহীর chaotic প্রবাহের (turbulent flow) ক্ষেত্রে, চাপের সাথে প্রবাহের হার তুলনামূলকভাবে ধীরগতিতে বৃদ্ধি পায় (b < 1; পূর্ণ বিকশিত টার্বুলেন্ট প্রবাহে ΔP ∝ V², অর্থাৎ b ≈ 0.5)। এখানে b ≈ 1.47 > 1, যার অর্থ চাপের পার্থক্যের সাথে প্রবাহের হার রৈখিক হারের চেয়ে দ্রুত বৃদ্ধি পায়। ভৌতভাবে এর বিভিন্ন কারণ থাকতে পারে, যেমন, চাপের ফলে পাইপের বিকৃতি ঘটতে পারে। অথবা এমনও হতে পারে যে তরলটি নিউটনিয়ান নয় (যেমন shear-thinning তরলে b > 1 হয়)।",
          "answer": "\\(b \\approx 1.47 > 1\\) — চাপ বাড়লে প্রবাহ রৈখিক হারের চেয়ে দ্রুত বাড়ে; laminar (\\(b = 1\\)) বা টার্বুলেন্ট নিউটনিয়ান (\\(b \\approx 0.5\\)) কোনোটিই নয়",
          "verifiedAgainstSolution": true,
          "notes": ""
        }
      ]
    }
  ]
},
  "15|D": {
  "questionCount": 3,
  "questionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244502_National%20round%20Cat-D.pdf",
  "solutionPdfUrl": "https://admin.bdpho.org/assets/uploads/past-paper/1795244576_Solution%20Cat-D%202025%20National%20question.pdf",
  "set": "bdpho-15d-national",
  "title": "15th BdPhO (2025) — Category D, National Round — Written Problems with Worked Solutions",
  "sourceNote": "Question paper (4 pages: cover + 2 content pages + blank graph grid, 3 problems, 15 sub-parts, 2 hours, 25 marks) is English-only as supplied — no Bengali version in the PDF, though the cover instructs that in case of discrepancy the Bengali version prevails. Problem titles and all Bengali prompts (q_bn) are taken from the official solution PDF (PHASOR & BdPhO, 8 pages), which restates every problem and sub-part in Bengali; problem titles have no Bengali form anywhere, so title_bn repeats the English title. Marks are as printed (Problem 2(a) is printed as 1+1, recorded as 2). Print quirks transcribed exactly: Problem 1's text uses m while its figure labels the masses M (the official solution uses M throughout, followed here); Problem 1(b) ends with a stray '('; Problem 3's intro calls the pressure difference X while the table and formula use P. Problem 1's figure is cropped from the question PDF; Problem 3's log–log plot was drawn fresh from the data and the least-squares fit (b = 1.63, A = 1.52), not copied from the solution PDF; the blank graph-grid page needs no figure. All fitted values for Problem 3 were recomputed from the raw data by least squares and cross-checked against the official graphical readings. All 15 sub-parts solved from first principles; no disagreement with the official solution in any final result.",
  "problems": [
    {
      "n": 1,
      "title_en": "Spinning Governor",
      "title_bn": "Spinning Governor",
      "marks": 9,
      "q_en": "In the old days, steam engines had a failsafe mechanism called a Governor which prevented pressure to develop a certain limit inside the boiler chamber. A scheme of such governer is shown in the accompanying figure where two identical masses, each being m are connected by rods of length L and they are rotated vertically with an angular velocity Ω. There is also another identical mass m which is slide up and down the vertical axis due to its connection to the previous two masses as shown in the figure. Needless to state, the setup in within the Earth's gravitational field.",
      "q_bn": "আগে বাষ্পচালিত ইঞ্জিনে বয়লারের চাপ একটি নির্দিষ্ট সীমার বেশি হওয়া ঠেকাতে গভর্নর নামের একটি নিরাপত্তা-ব্যবস্থা ব্যবহার করা হতো। চিত্রে এমন একটি ব্যবস্থার নমুনা দেখানো হয়েছে। m ভরের দুটি অভিন্ন বস্তু L দৈর্ঘ্যের দণ্ডের সঙ্গে যুক্ত এবং Ω কৌণিক বেগে উল্লম্ব অক্ষের চারদিকে ঘোরে। দণ্ডগুলির সংযোগের কারণে আরেকটি অভিন্ন ভর m কেন্দ্রীয় উল্লম্ব অক্ষ বরাবর ওপর-নিচে সরে। পুরো ব্যবস্থা পৃথিবীর মহাকর্ষীয় ক্ষেত্রে রয়েছে।",
      "fig": "olympiads-figs/bdpho-15d-national-p1-fig.png",
      "parts": [
        {
          "label": "a",
          "marks": 2,
          "q_en": "If the vertical angular deflection of the each of the top rod is θ, what is the coordinate of any of the spinning mass M ( shown as black balls in the figure).",
          "q_bn": "প্রতিটি ওপরের দণ্ডের উল্লম্ব কৌণিক সরণ θ হলে, চিত্রের কালো বলগুলোর যেকোনো একটির স্থানাঙ্ক নির্ণয় করো।",
          "solution": "উপরের ফিক্সড পিভটটিকে মূলবিন্দু \\((0, 0, 0)\\) এবং কেন্দ্রীয় অক্ষ বরাবর খাড়া নিচের দিকটিকে \\(z\\)-অক্ষ ধরি। কেন্দ্রীয় উল্লম্ব অক্ষ থেকে \\(L\\) দৈর্ঘ্যের প্রতিটি ওপরের রডের কৌণিক সরণ \\(\\theta\\) এবং উল্লম্ব অক্ষের চারদিকে ঘূর্ণনের অ্যাজিমুথাল কোণ \\(\\phi\\) (যেখানে \\(\\dot{\\phi} = \\Omega\\), অর্থাৎ \\(\\phi = \\Omega t\\)। সিলিন্ড্রিক্যাল স্থানাঙ্কে \\((\\rho, \\phi, z)\\), ঘূর্ণায়মান যেকোনো ভর \\(M\\)-এর ব্যাসার্ধ বরাবর দূরত্ব এবং নিচের দিকে উল্লম্ব দূরত্ব হলো: $\\rho = L \\sin \\theta, \\qquad z_1 = L \\cos \\theta$ ত্রিমাত্রিক কার্তেসীয় স্থানাঙ্কে \\((x, y, z)\\), ঘূর্ণায়মান ভর \\(M\\)-এর অবস্থান হলো: $(x, y, z) = (L \\sin \\theta \\cos \\phi, L \\sin \\theta \\sin \\phi, L \\cos \\theta), \\qquad \\phi = \\Omega t$",
          "answer": "\\((x, y, z) = (L \\sin\\theta \\cos\\phi, L \\sin\\theta \\sin\\phi, L \\cos\\theta)\\), \\(\\phi = \\Omega t\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": 3,
          "q_en": "What is the kinetic energy of the system, in terms of the angular velocities ? Note that the value of θ is not a fixed value - so that there can contribution from the vertical component of the motion too. (",
          "q_bn": "কৌণিক বেগগুলোর মাধ্যমে সিস্টেমের গতিশক্তি নির্ণয় করো। θ ধ্রুব নয়, তাই উল্লম্ব গতির অবদানও বিবেচনা করো।",
          "solution": "খেয়াল করো, প্রশ্নের বর্ণনা এবং চিত্রে তিনটি অভিন্ন ভরের জন্য \\(m\\) এবং \\(M\\) উভয়ই ব্যবহার করা হয়েছে; আমরা প্রতিটি ভরকে \\(M\\) দিয়ে প্রকাশ করছি (অফিসিয়াল সমাধানের মতো)। যেহেতু সময়ের সাথে \\(\\theta\\) পরিবর্তিত হয় (\\(\\dot{\\theta} \\ne 0\\)), তাই ঘূর্ণায়মান ভর দুটির প্রতিটির বেগের দুটি লম্ব উপাংশ রয়েছে: \\(\\theta\\)-দিক বরাবর স্পর্শকীয় বেগ \\(v_\\theta = L\\dot{\\theta}\\) এবং \\(\\Omega\\) ঘূর্ণনের কারণে অ্যাজিমুথাল বেগ \\(v_\\phi = \\rho\\Omega = L\\Omega \\sin \\theta\\)। সুতরাং ঘূর্ণায়মান বল দুটির গতিশক্তি হলো: $K_{\\text{balls}} = 2 \\times \\frac{1}{2} M (v_\\theta^2 + v_\\phi^2) = ML^2 (\\dot{\\theta}^2 + \\Omega^2 \\sin^2 \\theta)$ \\(M\\) ভরের তৃতীয় স্লাইডিং কলারটির ক্ষেত্রে, জ্যামিতিক হিসাব অনুযায়ী নিচের দিকে এর উল্লম্ব অবস্থান হলো \\(z_2 = 2L \\cos \\theta\\) (ওপরের রডের উল্লম্ব প্রক্ষেপ \\(L \\cos \\theta\\) এবং নিচের রডেরও \\(L \\cos \\theta\\)। সময় \\(t\\)-এর সাপেক্ষে ডিফারেনশিয়েট করলে এর উল্লম্ব বেগ পাওয়া যায়: $v_{\\text{collar}} = \\dot{z}_2 = -2L\\dot{\\theta} \\sin \\theta$ এর গতিশক্তি হলো: $K_{\\text{collar}} = \\frac{1}{2} M v_{\\text{collar}}^2 = 2ML^2 \\dot{\\theta}^2 \\sin^2 \\theta$ উভয় অংশ যোগ করলে সিস্টেমটির মোট গতিশক্তি \\(K\\) পাওয়া যায়: $K = ML^2 \\dot{\\theta}^2 (1 + 2 \\sin^2 \\theta) + ML^2 \\Omega^2 \\sin^2 \\theta$",
          "answer": "\\(K = ML^2\\dot{\\theta}^2(1+2\\sin^2\\theta) + ML^2\\Omega^2\\sin^2\\theta\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "c",
          "marks": 2,
          "q_en": "What is the total energy of the system?",
          "q_bn": "সিস্টেমের মোট শক্তি নির্ণয় করো।",
          "solution": "ওপরের ফিক্সড পিভটগামী \\((z = 0)\\) অনুভূমিক তলকে মহাকর্ষীয় বিভব শক্তির রেফারেন্স লেভেল \\((U = 0)\\) হিসেবে ধরলে, ঘূর্ণায়মান ভর দুটি (\\(L \\cos \\theta\\) নিচে) এবং স্লাইডিং কলারটির (\\(2L \\cos \\theta\\) নিচে) বিভব শক্তি হলো: $U = -2Mg(L \\cos \\theta) - Mg(2L \\cos \\theta) = -4MgL \\cos \\theta$ সুতরাং, সিস্টেমের মোট যান্ত্রিক শক্তি \\(E = K + U\\) হলো: $E = ML^2 \\dot{\\theta}^2 (1 + 2 \\sin^2 \\theta) + ML^2 \\Omega^2 \\sin^2 \\theta - 4MgL \\cos \\theta$",
          "answer": "\\(E = ML^2\\dot{\\theta}^2(1+2\\sin^2\\theta) + ML^2\\Omega^2\\sin^2\\theta - 4MgL\\cos\\theta\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "d",
          "marks": 2,
          "q_en": "Find the equation of motion for the system. You can use either a vector or scalar method to arrive at your conclusions",
          "q_bn": "ভেক্টর অথবা স্কেলার—যেকোনো একটি পদ্ধতিতে সিস্টেমের গতির সমীকরণ নির্ণয় করো।",
          "solution": "ল্যাব ফ্রেমে \\(\\Omega\\) স্থির রাখা হয়, অর্থাৎ বাইরে থেকে টর্ক দিয়ে ঘূর্ণন বজায় রাখতে হয়; তাই (c) অংশের \\(E\\) ল্যাব ফ্রেমে সংরক্ষিত নয়। ঘূর্ণনশীল ফ্রেমে কাজ করলে এই সমস্যাটি এড়ানো যায় — সেখানে প্রতিটি ভরের জন্য একটি সেন্ট্রিফিউগাল বিভব শক্তি \\(U = -\\frac{1}{2}M\\Omega^2 L^2 \\sin^2 \\theta\\) থাকে এবং মোট শক্তি \\(E = ML^2 \\dot{\\theta}^2 (1 + 2 \\sin^2 \\theta) - ML^2 \\Omega^2 \\sin^2 \\theta - 4MgL \\cos \\theta\\) সংরক্ষিত থাকে; \\(\\frac{dE}{dt} = 0\\) থেকে গতির সমীকরণ পাওয়া যায়। অয়লার–ল্যাগ্রাঞ্জ পদ্ধতিতে একই ফল যাচাই করা যায়: \\(\\Omega\\) ধ্রুব ধরে সাধারণীকৃত স্থানাঙ্ক \\(\\theta\\)-এর জন্য সিস্টেমটির ল্যাগ্রাঞ্জিয়ান \\(\\mathcal{L} = K - U\\) হলো: $\\mathcal{L}(\\theta, \\dot{\\theta}) = ML^2 \\dot{\\theta}^2 (1 + 2 \\sin^2 \\theta) + ML^2 \\Omega^2 \\sin^2 \\theta + 4MgL \\cos \\theta$ আংশিক ডেরিভেটিভগুলো নির্ণয় করে: $\\frac{\\partial \\mathcal{L}}{\\partial \\dot{\\theta}} = 2ML^2 \\dot{\\theta} (1 + 2 \\sin^2 \\theta)$ $\\frac{d}{dt}\\left(\\frac{\\partial \\mathcal{L}}{\\partial \\dot{\\theta}}\\right) = 2ML^2 \\ddot{\\theta} (1 + 2 \\sin^2 \\theta) + 8ML^2 \\dot{\\theta}^2 \\sin \\theta \\cos \\theta$ $\\frac{\\partial \\mathcal{L}}{\\partial \\theta} = 4ML^2 \\dot{\\theta}^2 \\sin \\theta \\cos \\theta + 2ML^2 \\Omega^2 \\sin \\theta \\cos \\theta - 4MgL \\sin \\theta$ অয়লার–ল্যাগ্রাঞ্জ সমীকরণ \\(\\frac{d}{dt}\\left(\\frac{\\partial \\mathcal{L}}{\\partial \\dot{\\theta}}\\right) - \\frac{\\partial \\mathcal{L}}{\\partial \\theta} = 0\\) প্রয়োগ করে এবং উভয় পক্ষকে \\(2ML^2\\) দিয়ে ভাগ করে পাই: $(1 + 2 \\sin^2 \\theta)\\ddot{\\theta} + 2\\dot{\\theta}^2 \\sin \\theta \\cos \\theta - \\Omega^2 \\sin \\theta \\cos \\theta + \\frac{2g}{L} \\sin \\theta = 0$ ঘূর্ণনশীল ফ্রেমে শক্তির সংরক্ষণশীলতা (\\(\\frac{dE}{dt} = 0\\)) থেকে ঠিক একই সমীকরণ পাওয়া যায়।",
          "answer": "\\((1+2\\sin^2\\theta)\\ddot{\\theta} + 2\\dot{\\theta}^2\\sin\\theta\\cos\\theta - \\Omega^2\\sin\\theta\\cos\\theta + \\frac{2g}{L}\\sin\\theta = 0\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        }
      ]
    },
    {
      "n": 2,
      "title_en": "The Dominant Form of Matter",
      "title_bn": "The Dominant Form of Matter",
      "marks": 7,
      "q_en": "Most of the matter in the universe remains in the form of plasma, which can loosly speaking -can be thought of as a very light gas but highly ionized. So charges can be though to be free moving. Consider a charge q moving with a velocity v in an electromagnetic field given by the electric field E and an associated magnetic field B.",
      "q_bn": "মহাবিশ্বের অধিকাংশ পদার্থ প্লাজমা অবস্থায় রয়েছে। একে আনুমানিকভাবে খুব হালকা, উচ্চমাত্রায় আয়নিত গ্যাস ভাবা যায়, যেখানে আধানগুলো মুক্তভাবে চলাচল করে। তড়িৎ ক্ষেত্র E ও চৌম্বক ক্ষেত্র B-এর মধ্যে v বেগে চলমান q আধান বিবেচনা করো।",
      "parts": [
        {
          "label": "a",
          "marks": 2,
          "q_en": "What is the force on the charge ( in vector form ) when acted on by the above mentioned fields ( at the same time)?",
          "q_bn": "তড়িৎ ও চৌম্বক ক্ষেত্র একই সঙ্গে আধানটির ওপর ক্রিয়া করলে বলটি ভেক্টর আকারে কত?",
          "solution": "তড়িৎ ক্ষেত্র \\(\\vec{E}\\) এবং চৌম্বক ক্ষেত্র \\(\\vec{B}\\)-এর মধ্যে \\(\\vec{v}\\) বেগে গতিশীল একটি চার্জ \\(q\\)-এর ওপর ক্রিয়াশীল লরেঞ্জ বল হলো: $\\vec{F} = q\\vec{E} + q(\\vec{v} \\times \\vec{B})$ প্রথম পদটি তড়িৎ বল এবং দ্বিতীয় পদটি চৌম্বক বল; চৌম্বক বল সর্বদা বেগের লম্ব দিকে ক্রিয়া করে, তাই তা চার্জটির গতিশক্তি পরিবর্তন করে না।",
          "answer": "\\(\\vec{F} = q\\vec{E} + q(\\vec{v} \\times \\vec{B})\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": 1,
          "q_en": "Think of an observer which is ”sitting” on top of the moving charge ( we call such observers as comoving observers ). What will be the force on the charge as measured by this comoving observer?",
          "q_bn": "আধানটির সঙ্গে চলমান কোনো পর্যবেক্ষক আধানটির ওপর বল কত মাপবেন?",
          "solution": "কোমুভিং পর্যবেক্ষকের (comoving observer) ফ্রেমে চার্জটি স্থির থাকে (\\(\\vec{v}' = \\vec{0}\\)। যদি কোমুভিং পর্যবেক্ষকের পরিমাপকৃত ফিল্ড দুটি \\(\\vec{E}'\\) এবং \\(\\vec{B}'\\) হয়, তবে চৌম্বক বল শূন্য হয়ে যায় এবং পরিমাপকৃত বলটি পুরোপুরি স্থিরতড়িৎ বল হয়: $\\vec{F}' = q\\vec{E}'$ নন-রিলেটিভিস্টিক লিমিটে (\\(v \\ll c\\)), জড় কাঠামোগুলোর মধ্যে বল অপরিবর্তিত থাকে (\\(\\vec{F}' = \\vec{F}\\)); তাই ল্যাব ফ্রেমের ফিল্ডের মাধ্যমে প্রকাশ করলে: $\\vec{F}' = q(\\vec{E} + \\vec{v} \\times \\vec{B})$",
          "answer": "\\(\\vec{F}' = q\\vec{E}' = q(\\vec{E} + \\vec{v} \\times \\vec{B})\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "c",
          "marks": 1,
          "q_en": "What would be the relation between the electric and magnetic field as measured by this comoving observer?",
          "q_bn": "সহগামী পর্যবেক্ষকের মাপা তড়িৎ ও চৌম্বক ক্ষেত্রের সঙ্গে পরীক্ষাগার ফ্রেমের ক্ষেত্রগুলোর সম্পর্ক কী?",
          "solution": "নন-রিলেটিভিস্টিক কোমুভিং পর্যবেক্ষকের (\\(v \\ll c\\)) জন্য উভয় ফ্রেমের বলের ইকুয়েশন সমান ধরে (\\(\\vec{F}' = \\vec{F}\\)), কোমুভিং তড়িৎ ক্ষেত্র \\(\\vec{E}'\\) এবং ল্যাব ফ্রেমের ফিল্ড \\(\\vec{E}\\) ও \\(\\vec{B}\\)-এর মধ্যে রূপান্তরের সম্পর্ক পাওয়া যায়: $\\vec{E}' = \\vec{E} + \\vec{v} \\times \\vec{B} \\qquad \\text{এবং} \\qquad \\vec{B}' = \\vec{B}$ উপরের ফলাফলগুলো \\(E \\gg cB\\) লিমিটে (যাকে ইলেকট্রিক লিমিটও বলা হয়, যেখানে বিন্দু চার্জ সিস্টেমের আচরণ নিয়ন্ত্রণ করে) গ্যালিলিয়ান ফিল্ড ট্রান্সফরমেশনের সাথে সামঞ্জস্যপূর্ণ।",
          "answer": "\\(\\vec{E}' = \\vec{E} + \\vec{v} \\times \\vec{B}\\), \\(\\vec{B}' = \\vec{B}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "d",
          "marks": 1,
          "q_en": "However, unlike isolated charges, the charges inside a plasma is surrounded by other charges so this screens the individual charges. To understand the screening, let us think of a spherical shell of charges with an inner radius r and an outer radius r + dr. We consider the system to be spherically symmetric. If the electric field on the outer shell is E2 = E(r + dr) and that on the inner shell is E1 = E(r), what is net electric flux through the shell? ( we take that shell thickness to be so small that methods of differential calculus can be utilized here )",
          "q_bn": "ভেতরের ব্যাসার্ধ r ও বাইরের ব্যাসার্ধ r + dr-এর একটি গোলীয় আধান-শেল বিবেচনা করো। বাইরের ও ভেতরের পৃষ্ঠে তড়িৎ ক্ষেত্র যথাক্রমে E2 = E(r + dr) এবং E1 = E(r) হলে শেলের মধ্য দিয়ে মোট তড়িৎ ফ্লাক্স কত? শেলটি এত পাতলা ধরা হবে যেন ডিফারেনশিয়াল ক্যালকুলাস প্রয়োগ করা যায়।",
          "solution": "গোলকীয় প্রতিসাম্যের (spherical symmetry) কারণে তড়িৎ ক্ষেত্রটি র্যাডিয়াল (radial): \\(\\vec{E}(r) = E(r)\\hat{r}\\)। ভেতরের ব্যাসার্ধ \\(r\\) এবং বাইরের ব্যাসার্ধ \\(r+dr\\) দ্বারা সীমাবদ্ধ শেলের মধ্য দিয়ে নির্গত নেট তড়িৎ ফ্লাক্স \\(d\\Phi_E\\) হলো বাইরের পৃষ্ঠ দিয়ে নির্গত ফ্লাক্স এবং ভেতরের পৃষ্ঠ দিয়ে প্রবেশকৃত ফ্লাক্সের পার্থক্য: $d\\Phi_E = 4\\pi(r+dr)^2 E(r+dr) - 4\\pi r^2 E(r)$ \\(dr\\)-এর প্রথম ক্রম পর্যন্ত ডিফারেনশিয়াল ক্যালকুলাস ব্যবহার করে: $d\\Phi_E = 4\\pi \\frac{d}{dr}\\left(r^2 E(r)\\right) dr = 4\\pi\\left(r^2 \\frac{dE}{dr} + 2rE\\right) dr$",
          "answer": "\\(d\\Phi_E = 4\\pi\\frac{d}{dr}(r^2E(r))\\,dr = 4\\pi\\left(r^2\\frac{dE}{dr}+2rE\\right)dr\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "e",
          "marks": 1,
          "q_en": "If the electric charge density happens to be ρ what is the total charge inside the shell?",
          "q_bn": "আধান ঘনত্ব ρ হলে শেলের ভেতরে মোট আধান কত?",
          "solution": "\\(r\\) ব্যাসার্ধ এবং ক্ষুদ্রাতিক্ষুদ্র \\(dr\\) পুরুত্বের গোলকীয় শেলের আয়তন হলো \\(dV = 4\\pi r^2 dr\\)। চার্জ ডেনসিটি \\(\\rho(r)\\) হলে শেলের ভেতরে আবদ্ধ মোট চার্জ \\(dq\\) হলো: $dq = \\rho(r)\\,dV = 4\\pi r^2 \\rho(r)\\,dr$ (\\(\\rho\\) সুষম হলে \\(\\rho(r) = \\rho\\) ধ্রুবক।)",
          "answer": "\\(dq = 4\\pi r^2\\rho(r)\\,dr\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "f",
          "marks": 1,
          "q_en": "Using Gauss' law for the shell, set up the differential equation for the electric field treating the electric field to be function of r alone.",
          "q_bn": "শেলের জন্য গাউসের সূত্র ব্যবহার করে, তড়িৎ ক্ষেত্রকে শুধু r-এর ফাংশন ধরে এর ডিফারেনশিয়াল সমীকরণ স্থাপন করো।",
          "solution": "গোলকীয় শেলটির ওপর গাউসের সূত্র \\(d\\Phi_E = \\frac{dq}{\\varepsilon_0}\\) প্রয়োগ করে: $4\\pi \\frac{d}{dr}\\left(r^2 E(r)\\right) dr = \\frac{4\\pi r^2 \\rho(r)\\,dr}{\\varepsilon_0}$ উভয় পক্ষকে \\(4\\pi r^2 dr\\) দিয়ে ভাগ করলে তড়িৎ ক্ষেত্র \\(E(r)\\)-এর ডিফারেনশিয়াল ইকুয়েশন পাওয়া যায়: $\\frac{1}{r^2} \\frac{d}{dr}\\left(r^2 E(r)\\right) = \\frac{\\rho(r)}{\\varepsilon_0} \\qquad \\text{অথবা} \\qquad \\frac{dE}{dr} + \\frac{2}{r}E = \\frac{\\rho(r)}{\\varepsilon_0}$ এটিই গোলকীয় প্রতিসাম্যে গাউসের সূত্রের ডিফারেনশিয়াল রূপ (\\(\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}\\)।",
          "answer": "\\(\\frac{1}{r^2}\\frac{d}{dr}(r^2E(r)) = \\frac{\\rho(r)}{\\varepsilon_0}\\), অর্থাৎ \\(\\frac{dE}{dr}+\\frac{2}{r}E = \\frac{\\rho(r)}{\\varepsilon_0}\\)",
          "verifiedAgainstSolution": true,
          "notes": ""
        }
      ]
    },
    {
      "n": 3,
      "title_en": "Fitting Elegantly",
      "title_bn": "Fitting Elegantly",
      "marks": 9,
      "q_en": "For a certain fluid, an experimentalist finds the amount of fluid flow V though a pipe is related to the pressure difference X between the pipe ends satisfies a power-law scaling relation: V = AP^b where A and b are constants. The following data points were obtained: P = 1.1, 1.9, 3.1, 4.05, 5.02, 7.1, 10.5; V = 2.05, 4.4, 7.95, 13.1, 20.3, 40.1, 79.3.",
      "q_bn": "একটি নির্দিষ্ট তরলের পাইপে প্রবাহের পরিমাণ V এবং পাইপের দুই প্রান্তের চাপের পার্থক্য P-এর মধ্যে V = AP^b সম্পর্কটি প্রযোজ্য, যেখানে A ও b ধ্রুবক। প্রাপ্ত উপাত্ত: P = 1.1, 1.9, 3.1, 4.05, 5.02, 7.1, 10.5; V = 2.05, 4.4, 7.95, 13.1, 20.3, 40.1, 79.3।",
      "fig": "olympiads-figs/bdpho-15d-national-p3-fig.png",
      "parts": [
        {
          "label": "a",
          "marks": 2,
          "q_en": "How should one modify the original relation given above so that the fit can be done in terms of a straight line?",
          "q_bn": "সরলরেখা দিয়ে উপাত্তের ফিট পেতে প্রদত্ত সম্পর্কটিকে কীভাবে রূপান্তর করতে হবে?",
          "solution": "প্রদত্ত সম্পর্কটি হলো \\(V = AP^b\\)। উভয় পক্ষে স্বাভাবিক লগারিদম নিলে: $\\ln V = \\ln A + b \\ln P$ সরলরেখার সমীকরণ \\(y = mx + c\\)-এর সাথে তুলনা করে, আমরা \\(x = \\ln P\\) এবং \\(y = \\ln V\\) প্লট করলে একটি সরলরেখা পাব যার ঢাল \\(m = b\\) এবং \\(y\\)-অক্ষের ছেদক \\(c = \\ln A\\)। (১০-ভিত্তিক লগারিদম \\(\\log_{10} V = \\log_{10} A + b \\log_{10} P\\)-ও ব্যবহার করা যেতে পারে।)",
          "answer": "\\(\\ln V = \\ln A + b\\ln P\\) — \\(x = \\ln P\\), \\(y = \\ln V\\) প্লট করলে ঢাল \\(b\\), ছেদক \\(\\ln A\\)।",
          "verifiedAgainstSolution": true,
          "notes": ""
        },
        {
          "label": "b",
          "marks": 2,
          "q_en": "Plot the graph in the provided grid. Label the axes properly and ensure an appropriate scale.",
          "q_bn": "প্রদত্ত গ্রিডে গ্রাফ আঁকো, অক্ষগুলোর নাম দাও এবং উপযুক্ত স্কেল নির্বাচন করো।",
          "solution": "প্রথমে, সবগুলো (\\(N = 7\\)) ডেটা পয়েন্টের জন্য স্বাভাবিক লগারিদম ব্যবহার করে রূপান্তরিত উপাত্তের সারণি তৈরি করি: \\(P\\): 1.1, 1.9, 3.1, 4.05, 5.02, 7.1, 10.5; \\(x = \\ln P\\): 0.095, 0.642, 1.131, 1.399, 1.613, 1.960, 2.351; \\(y = \\ln V\\): 0.718, 1.482, 2.073, 2.573, 3.011, 3.691, 4.373। \\(x = \\ln P\\)-কে অনুভূমিক অক্ষে (0 থেকে 2.5, প্রতি বড় ঘর 0.5) এবং \\(y = \\ln V\\)-কে উল্লম্ব অক্ষে (0 থেকে 4.6, প্রতি বড় ঘর 0.5) নিয়ে সাতটি বিন্দু প্লট করা হয়েছে এবং তাদের মধ্য দিয়ে সেরা-ফিট সরলরেখা \\(\\ln V = 0.42 + 1.63 \\ln P\\) টানা হয়েছে (চিত্র দেখুন)। বিন্দুগুলো সরলরেখার খুব কাছাকাছি থাকে, যা পাওয়ার-ল (power-law) সম্পর্কটিকে সমর্থন করে।",
          "answer": "\\(x = \\ln P\\) (0–2.5) বনাম \\(y = \\ln V\\) (0–4.6) প্লট; 7টি বিন্দু ও সেরা-ফিট সরলরেখা (চিত্র দেখুন)।",
          "verifiedAgainstSolution": true,
          "notes": "Figure is a clean log–log plot drawn from the data and the least-squares fit (ln V = 0.42 + 1.63 ln P); it is not cropped from the solution PDF. The blank graph grid in the question paper needs no figure."
        },
        {
          "label": "c",
          "marks": 2,
          "q_en": "What are the values of A and b that you get from your graph.",
          "q_bn": "তোমার গ্রাফ থেকে A ও b-এর মান নির্ণয় করো।",
          "solution": "সেরা ফিট থেকে পাই: ঢাল (\\(b\\)): সাতটি রূপান্তরিত বিন্দুর ওপর ন্যূনতম-বর্গ ফিটে ঢাল \\(b = 1.63\\); ছেদক (\\(\\ln A\\)): ছেদক \\(c = \\ln A \\approx 0.42\\), অর্থাৎ \\(A = e^{0.42} \\approx 1.52\\)। সুতরাং, \\(A \\approx 1.52\\) এবং \\(b \\approx 1.63\\)।",
          "answer": "\\(A \\approx 1.52\\), \\(b \\approx 1.63\\)",
          "verifiedAgainstSolution": true,
          "notes": "ন্যূনতম-বর্গ ফিট (b = 1.631, A = 1.52) অফিসিয়াল গ্রাফিক পাঠের (b ≈ 1.62, A ≈ 1.59) সঙ্গে গ্রাফিক অনিশ্চয়তার মধ্যে মিলে যায়; অফিসিয়াল সমাধান সেরা-ফিট রেখার ওপর দুটি বিন্দু (0.20, 0.79) ও (2.20, 4.02) থেকে ঢাল এবং ln P = 0 বিন্দুতে ছেদক থেকে ln A ≈ 0.463 পড়েছিল।"
        },
        {
          "label": "d",
          "marks": 2,
          "q_en": "Give an estimate in the error for the values you have obtained for A and b.",
          "q_bn": "A ও b-এর প্রাপ্ত মানগুলোর অনিশ্চয়তা অনুমান করো।",
          "solution": "\\(y = bx + c\\) রেখার চারপাশে ডেটা পয়েন্টগুলোর বিচ্যুতি (scatter) থেকে ত্রুটি \\(\\Delta b\\) এবং \\(\\Delta A\\) নির্ণয় করতে: ন্যূনতম-বর্গ ফিটের অবশিষ্টাংশ (residual) থেকে প্রমাণ ত্রুটি (standard error) পাওয়া যায়: ঢালের জন্য \\(\\Delta b \\approx 0.07\\) এবং ছেদকের জন্য \\(\\Delta c \\approx 0.11\\)। ছেদকের ত্রুটি থেকে \\(A = e^c\\)-এর ত্রুটি নির্ণয় করে পাই: $\\Delta A = A\\,\\Delta c \\approx 1.52 \\times 0.11 \\approx 0.17$ সুতরাং, ত্রুটিসহ নির্ণীত মানগুলো হলো \\(b = 1.63 \\pm 0.07\\) এবং \\(A = 1.52 \\pm 0.17\\)।",
          "answer": "\\(b = 1.63 \\pm 0.07\\), \\(A = 1.52 \\pm 0.17\\)",
          "verifiedAgainstSolution": true,
          "notes": "অফিসিয়াল গ্রাফিক পদ্ধতিতে (সর্বোচ্চ ও সর্বনিম্ন ঢাল b_max ≈ 1.68, b_min ≈ 1.55 থেকে) Δb ≈ 0.065 এবং Δc ≈ 0.09, ΔA ≈ 0.15 পাওয়া গিয়েছিল — অর্থাৎ b = 1.62 ± 0.06, A = 1.59 ± 0.15, যা উপরের মানগুলোর সঙ্গে সামঞ্জস্যপূর্ণ।"
        },
        {
          "label": "e",
          "marks": 1,
          "q_en": "Can you Interpret the physical meaning of the exponent in this context?",
          "q_bn": "এই প্রসঙ্গে সূচকটির ভৌত অর্থ ব্যাখ্যা করো।",
          "solution": "\\(b\\) পাইপের ভেতরের তরলের প্রবাহের প্রকৃতি এবং প্রবাহের আচরণ নির্দেশ করে: আদর্শ laminar প্রবাহের (Hagen–Poiseuille flow) ক্ষেত্রে, প্রবাহের হার চাপের পার্থক্যের সমানুপাতিক (\\(b = 1\\)। নিউটনিয়ান প্রবাহীর chaotic প্রবাহের (turbulent flow) ক্ষেত্রে, চাপের সাথে প্রবাহের হার তুলনামূলকভাবে ধীরগতিতে বৃদ্ধি পায় (\\(b \\approx 0.5\\)। এখানে \\(b \\approx 1.63 > 1\\), যার অর্থ চাপের পার্থক্যের সাথে প্রবাহের হার রৈখিক হারের চেয়ে দ্রুত বৃদ্ধি পায়। ভৌতভাবে এটি একটি অ-নিউটনিয়ান প্রবাহী নির্দেশ করে, যার কার্যকর সান্দ্রতা চাপের পার্থক্য বৃদ্ধির সাথে হ্রাস পায়; অথবা এটি এমন একটি নল নির্দেশ করে যার প্রস্থচ্ছেদের ক্ষেত্রফল উচ্চ চাপে প্রসারিত হয়।",
          "answer": "\\(b \\approx 1.63 > 1\\): প্রবাহ চাপের সাথে রৈখিকের চেয়ে দ্রুত বাড়ে — অ-নিউটনিয়ান (শিয়ার-থিনিং) প্রবাহী বা চাপে প্রসারিত নল।",
          "verifiedAgainstSolution": true,
          "notes": ""
        }
      ]
    }
  ]
}
}
};
})();
