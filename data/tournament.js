/**
 * 第105回全国高校サッカー選手権大会（2026年度）データファイル
 *
 * 【結果の更新方法】
 * 該当試合の status を "finished" にし、scoreA / scoreB（必要に応じて pkA / pkB）、
 * winner（"A" または "B"）を入力するだけで、LP全体とトーナメント表が自動更新されます。
 * 最終データ確認日：2026年12月29日（1回戦終了時点）
 */

window.TOURNAMENT_DATA = {
  meta: {
    edition: "第105回",
    title: "全国高校サッカー選手権大会",
    season: "2026年度",
    period: "2026年12月28日（月）〜 2027年1月11日（月・祝）",
    mainVenue: "MUFGスタジアム（国立競技場）",
    totalTeams: 48,
    lastUpdated: "2026年12月29日 19:25 時点（1回戦全16試合 スポブル個別動画リンク反映済み）",
    sportsbullUrl: "https://sportsbull.jp/highschool_soccer/",
    officialUrls: [
      { label: "スポブル（全試合無料配信・ハイライト一覧）", url: "https://sportsbull.jp/highschool_soccer/video/section/?type=highlight&tournament=national" },
      { label: "スポブル（高校サッカー特設ページ）", url: "https://sportsbull.jp/highschool_soccer/" },
      { label: "JFA公式サイト（日程・結果）", url: "https://www.jfa.jp/match/alljapan_highschool_2026/" },
      { label: "日本テレビ 大会公式サイト", url: "https://www.ntv.co.jp/soc/105/" }
    ]
  },

  // 家族で最初にチェックしやすい大会スケジュール
  schedule: [
    { id: "r1-open", label: "開幕戦", roundKey: "r1", date: "12月28日（月）", detail: "1試合・国立競技場", status: "done" },
    { id: "r1-main", label: "1回戦", roundKey: "r1", date: "12月29日（火）", detail: "15試合・首都圏8会場", status: "done" },
    { id: "r2", label: "2回戦", roundKey: "r2", date: "12月31日（木）", detail: "16試合・首都圏8会場", status: "next" },
    { id: "r3", label: "3回戦", roundKey: "r3", date: "1月2日（土）", detail: "8試合", status: "upcoming" },
    { id: "qf", label: "準々決勝", roundKey: "qf", date: "1月4日（月）", detail: "4試合", status: "upcoming" },
    { id: "sf", label: "準決勝", roundKey: "sf", date: "1月9日（土）", detail: "2試合・国立競技場", status: "upcoming" },
    { id: "final", label: "決勝戦", roundKey: "final", date: "1月11日（月・祝）", detail: "1試合・国立競技場", status: "final" }
  ],

  // 1回戦（M1〜M16）※全16試合 結果反映済み
  round1: {
    M1: {
      id: "M1", block: "A", round: "r1", roundLabel: "開幕戦（1回戦）",
      date: "12/28（月）", time: "14:05", venue: "国立競技場",
      teamA: { name: "堀越", pref: "東京B" },
      teamB: { name: "三重", pref: "三重" },
      scoreA: 0, scoreB: 0, pkA: 1, pkB: 4, winner: "B", status: "finished",
      note: "開幕戦から緊迫のスコアレス。PK戦（4-1）を制した三重が2回戦へ進出！",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10548/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10548/archive/"
    },
    M2: {
      id: "M2", block: "A", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "14:10", venue: "等々力",
      teamA: { name: "日大藤沢", pref: "神奈川" },
      teamB: { name: "生駒", pref: "奈良" },
      scoreA: 2, scoreB: 1, winner: "A", status: "finished",
      note: "地元・神奈川の日大藤沢が競り勝って2回戦進出。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10557/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10557/archive/"
    },
    M3: {
      id: "M3", block: "A", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "等々力",
      teamA: { name: "明桜", pref: "秋田" },
      teamB: { name: "大手前高松", pref: "香川" },
      scoreA: 1, scoreB: 0, winner: "A", status: "finished",
      note: "明桜が1点を守り切り、初戦突破。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10549/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10549/archive/"
    },
    M4: {
      id: "M4", block: "A", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "西が丘",
      teamA: { name: "聖和学園", pref: "宮城" },
      teamB: { name: "高知", pref: "高知" },
      scoreA: 3, scoreB: 2, winner: "A", status: "finished",
      note: "撃ち合いの激闘を制し、聖和学園が2大会連続の2回戦進出！",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10550/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10550/archive/"
    },
    M5: {
      id: "M5", block: "B", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "14:10", venue: "フクアリ",
      teamA: { name: "専大北上", pref: "岩手" },
      teamB: { name: "徳島市立", pref: "徳島" },
      scoreA: 1, scoreB: 1, pkA: 5, pkB: 6, winner: "B", status: "finished",
      note: "サドンデスに及ぶ大熱戦のPK戦（6-5）を徳島市立が制す。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10558/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10558/archive/"
    },
    M6: {
      id: "M6", block: "B", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "フクアリ",
      teamA: { name: "静岡学園", pref: "静岡" },
      teamB: { name: "興南", pref: "沖縄" },
      scoreA: 10, scoreB: 0, winner: "A", status: "finished",
      note: "名門・静岡学園が圧倒的攻撃力で10得点大勝スタート！",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10551/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10551/archive/"
    },
    M7: {
      id: "M7", block: "B", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "柏の葉",
      teamA: { name: "山梨学院", pref: "山梨" },
      teamB: { name: "柳ヶ浦", pref: "大分" },
      scoreA: 6, scoreB: 2, winner: "A", status: "finished",
      note: "打ち合いを6得点で制し、山梨学院が2回戦へ。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10552/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10552/archive/"
    },
    M8: {
      id: "M8", block: "B", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "14:10", venue: "柏の葉",
      teamA: { name: "豊川", pref: "愛知" },
      teamB: { name: "長崎総科大附", pref: "長崎" },
      scoreA: 0, scoreB: 2, winner: "B", status: "finished",
      note: "堅守速攻の長崎総科大附が完封勝利で初戦突破。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10559/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10559/archive/"
    },
    M9: {
      id: "M9", block: "C", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "14:10", venue: "NACK5",
      teamA: { name: "前橋育英", pref: "群馬" },
      teamB: { name: "岡山学芸館", pref: "岡山" },
      scoreA: 0, scoreB: 1, winner: "B", status: "finished",
      note: "強豪対決は岡山学芸館が1-0で制する好カード！",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10560/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10560/archive/"
    },
    M10: {
      id: "M10", block: "C", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "NACK5",
      teamA: { name: "西武台", pref: "埼玉" },
      teamB: { name: "済美", pref: "愛媛" },
      scoreA: 4, scoreB: 1, winner: "A", status: "finished",
      note: "西武台が地元・埼玉の応援を背に4得点で快勝。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10553/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10553/archive/"
    },
    M11: {
      id: "M11", block: "C", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "14:10", venue: "埼玉スタジアム",
      teamA: { name: "星稜", pref: "石川" },
      teamB: { name: "近江", pref: "滋賀" },
      scoreA: 2, scoreB: 2, pkA: 4, pkB: 2, winner: "A", status: "finished",
      note: "途中出場の星稜GKがPK戦で連続ストップ！激闘を制す。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10561/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10561/archive/"
    },
    M12: {
      id: "M12", block: "C", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "埼玉スタジアム",
      teamA: { name: "羽黒", pref: "山形" },
      teamB: { name: "AIE国際", pref: "兵庫" },
      scoreA: 0, scoreB: 2, winner: "B", status: "finished",
      note: "兵庫代表・AIE国際が2-0の完封勝利で初戦突破。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10554/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10554/archive/"
    },
    M13: {
      id: "M13", block: "D", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "14:10", venue: "三ツ沢",
      teamA: { name: "富山第一", pref: "富山" },
      teamB: { name: "初芝橋本", pref: "和歌山" },
      scoreA: 2, scoreB: 0, winner: "A", status: "finished",
      note: "富山第一が安定した試合運びで完封勝利。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10562/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10562/archive/"
    },
    M14: {
      id: "M14", block: "D", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "三ツ沢",
      teamA: { name: "市立長野", pref: "長野" },
      teamB: { name: "佐賀東", pref: "佐賀" },
      scoreA: 0, scoreB: 3, winner: "B", status: "finished",
      note: "佐賀東が3ゴールで快勝し、2回戦進出。",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10555/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10555/archive/"
    },
    M15: {
      id: "M15", block: "D", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "14:10", venue: "駒沢",
      teamA: { name: "帝京", pref: "東京A" },
      teamB: { name: "飯塚", pref: "福岡" },
      scoreA: 1, scoreB: 0, winner: "A", status: "finished",
      note: "古豪・帝京が1-0で接戦を制して2回戦へ！",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10563/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10563/archive/"
    },
    M16: {
      id: "M16", block: "D", round: "r1", roundLabel: "1回戦",
      date: "12/29（火）", time: "12:05", venue: "駒沢",
      teamA: { name: "佐野日大", pref: "栃木", featured: true },
      teamB: { name: "米子北", pref: "鳥取" },
      scoreA: 0, scoreB: 1, winner: "B", status: "finished",
      note: "後半に米子北が大原選手のヘディングで決勝点。栃木代表・佐野日大は最後まで粘り強く戦いました。お疲れさまでした！",
      videoUrl: "https://sportsbull.jp/highschool_soccer/game/10556/highlight/",
      archiveUrl: "https://sportsbull.jp/highschool_soccer/game/10556/archive/"
    }
  },

  // 2回戦（12月31日・木 全16試合）
  round2: {
    M17: {
      id: "M17", block: "A", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "等々力",
      teamA: { name: "神村学園", pref: "鹿児島", seed: true },
      teamB: { name: "札幌大谷", pref: "北海道", seed: true },
      status: "upcoming", note: "シード校・神村学園の初戦！"
    },
    M18: {
      id: "M18", block: "A", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "等々力",
      teamA: { name: "日大藤沢", pref: "神奈川" },
      teamB: { name: "明桜", pref: "秋田" },
      status: "upcoming", fromA: "M2", fromB: "M3"
    },
    M19: {
      id: "M19", block: "A", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "三ツ沢",
      teamA: { name: "聖和学園", pref: "宮城" },
      teamB: { name: "三重", pref: "三重" },
      status: "upcoming", fromA: "M4", fromB: "M1",
      note: "開幕戦をPK戦で制した三重 vs 激闘突破の聖和学園。"
    },
    M20: {
      id: "M20", block: "A", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "三ツ沢",
      teamA: { name: "帝京大可児", pref: "岐阜", seed: true },
      teamB: { name: "大津", pref: "熊本", seed: true },
      status: "upcoming", note: "2回戦屈指の好カード！注目の一戦。"
    },
    M21: {
      id: "M21", block: "B", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "フクアリ",
      teamA: { name: "青森山田", pref: "青森", seed: true },
      teamB: { name: "立正大淞南", pref: "島根", seed: true },
      status: "upcoming", note: "全国常連校同士が2回戦で激突！"
    },
    M22: {
      id: "M22", block: "B", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "フクアリ",
      teamA: { name: "徳島市立", pref: "徳島" },
      teamB: { name: "静岡学園", pref: "静岡" },
      status: "upcoming", fromA: "M5", fromB: "M6"
    },
    M23: {
      id: "M23", block: "B", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "柏の葉",
      teamA: { name: "山梨学院", pref: "山梨" },
      teamB: { name: "長崎総科大附", pref: "長崎" },
      status: "upcoming", fromA: "M7", fromB: "M8"
    },
    M24: {
      id: "M24", block: "B", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "柏の葉",
      teamA: { name: "高川学園", pref: "山口", seed: true },
      teamB: { name: "流通経済大柏", pref: "千葉", seed: true },
      status: "upcoming"
    },
    M25: {
      id: "M25", block: "C", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "埼玉スタジアム",
      teamA: { name: "尚志", pref: "福島", seed: true },
      teamB: { name: "如水館", pref: "広島", seed: true },
      status: "upcoming"
    },
    M26: {
      id: "M26", block: "C", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "埼玉スタジアム",
      teamA: { name: "岡山学芸館", pref: "岡山" },
      teamB: { name: "西武台", pref: "埼玉" },
      status: "upcoming", fromA: "M9", fromB: "M10"
    },
    M27: {
      id: "M27", block: "C", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "NACK5",
      teamA: { name: "星稜", pref: "石川" },
      teamB: { name: "AIE国際", pref: "兵庫" },
      status: "upcoming", fromA: "M11", fromB: "M12"
    },
    M28: {
      id: "M28", block: "C", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "NACK5",
      teamA: { name: "丸岡", pref: "福井", seed: true },
      teamB: { name: "金光大阪", pref: "大阪", seed: true },
      status: "upcoming"
    },
    M29: {
      id: "M29", block: "D", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "西が丘",
      teamA: { name: "帝京長岡", pref: "新潟", seed: true },
      teamB: { name: "日章学園", pref: "宮崎", seed: true },
      status: "upcoming"
    },
    M30: {
      id: "M30", block: "D", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "西が丘",
      teamA: { name: "富山第一", pref: "富山" },
      teamB: { name: "佐賀東", pref: "佐賀" },
      status: "upcoming", fromA: "M13", fromB: "M14"
    },
    M31: {
      id: "M31", block: "D", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "12:05", venue: "駒沢",
      teamA: { name: "帝京", pref: "東京A" },
      teamB: { name: "米子北", pref: "鳥取" },
      status: "upcoming", fromA: "M15", fromB: "M16"
    },
    M32: {
      id: "M32", block: "D", round: "r2", roundLabel: "2回戦",
      date: "12/31（木）", time: "14:10", venue: "駒沢",
      teamA: { name: "東山", pref: "京都", seed: true },
      teamB: { name: "鹿島学園", pref: "茨城", seed: true },
      status: "upcoming"
    }
  },

  // 3回戦（1月2日・土）
  round3: {
    M33: { id: "M33", block: "A", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "等々力 ほか", teamA: { name: "M17 勝者" }, teamB: { name: "M18 勝者" }, status: "tbd" },
    M34: { id: "M34", block: "A", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "三ツ沢 ほか", teamA: { name: "M19 勝者" }, teamB: { name: "M20 勝者" }, status: "tbd" },
    M35: { id: "M35", block: "B", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "フクアリ ほか", teamA: { name: "M21 勝者" }, teamB: { name: "M22 勝者" }, status: "tbd" },
    M36: { id: "M36", block: "B", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "柏の葉 ほか", teamA: { name: "M23 勝者" }, teamB: { name: "M24 勝者" }, status: "tbd" },
    M37: { id: "M37", block: "C", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "埼玉スタジアム ほか", teamA: { name: "M25 勝者" }, teamB: { name: "M26 勝者" }, status: "tbd" },
    M38: { id: "M38", block: "C", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "NACK5 ほか", teamA: { name: "M27 勝者" }, teamB: { name: "M28 勝者" }, status: "tbd" },
    M39: { id: "M39", block: "D", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "西が丘 ほか", teamA: { name: "M29 勝者" }, teamB: { name: "M30 勝者" }, status: "tbd" },
    M40: { id: "M40", block: "D", round: "r3", roundLabel: "3回戦", date: "1/2（土）", time: "未定", venue: "駒沢 ほか", teamA: { name: "M31 勝者" }, teamB: { name: "M32 勝者" }, status: "tbd" }
  },

  // 準々決勝（1月4日・月）
  qf: {
    M41: { id: "M41", block: "A", round: "qf", roundLabel: "準々決勝", date: "1/4（月）", time: "未定", venue: "首都圏会場", teamA: { name: "M33 勝者" }, teamB: { name: "M34 勝者" }, status: "tbd" },
    M42: { id: "M42", block: "B", round: "qf", roundLabel: "準々決勝", date: "1/4（月）", time: "未定", venue: "首都圏会場", teamA: { name: "M35 勝者" }, teamB: { name: "M36 勝者" }, status: "tbd" },
    M43: { id: "M43", block: "C", round: "qf", roundLabel: "準々決勝", date: "1/4（月）", time: "未定", venue: "首都圏会場", teamA: { name: "M37 勝者" }, teamB: { name: "M38 勝者" }, status: "tbd" },
    M44: { id: "M44", block: "D", round: "qf", roundLabel: "準々決勝", date: "1/4（月）", time: "未定", venue: "首都圏会場", teamA: { name: "M39 勝者" }, teamB: { name: "M40 勝者" }, status: "tbd" }
  },

  // 準決勝（1月9日・土）
  sf: {
    M45: { id: "M45", block: "L", round: "sf", roundLabel: "準決勝 第1試合", date: "1/9（土）", time: "12:05", venue: "国立競技場", teamA: { name: "Aブロック代表" }, teamB: { name: "Bブロック代表" }, status: "tbd" },
    M46: { id: "M46", block: "R", round: "sf", roundLabel: "準決勝 第2試合", date: "1/9（土）", time: "14:20", venue: "国立競技場", teamA: { name: "Cブロック代表" }, teamB: { name: "Dブロック代表" }, status: "tbd" }
  },

  // 決勝（1月11日・月祝）
  final: {
    M47: { id: "M47", block: "F", round: "final", roundLabel: "決勝戦", date: "1/11（月・祝）", time: "14:05", venue: "国立競技場", teamA: { name: "左の山 代表" }, teamB: { name: "右の山 代表" }, status: "tbd" }
  }
};
