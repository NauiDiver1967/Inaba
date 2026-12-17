// 野菜・果物育成シミュレーター マスターデータ
window.FARM_SOILS = [
  {
    id: "balanced",
    name: "野菜用バランス培養土",
    icon: "🪴",
    ph: 6.2,
    drainage: 64,
    retention: 64,
    fertility: 35,
    desc: "通気性と保水性のバランスが良く、多くの野菜（トマト・じゃがいも等）のスタートに向いています。"
  },
  {
    id: "akadama",
    name: "赤玉土・軽石ブレンド（水はけ重視）",
    icon: "🪨",
    drainage: 88,
    retention: 40,
    fertility: 15,
    desc: "水はけ抜群で根腐れしにくい反面、水と肥料が抜けやすい土です。イチゴやスイカに好適。"
  },
  {
    id: "compost",
    name: "腐葉土たっぷり黒土（保水・栄養重視）",
    icon: "🍂",
    drainage: 46,
    retention: 86,
    fertility: 55,
    desc: "水持ち・肥料持ちが良くほうれんそう等の葉物に向きますが、長雨のときは過湿・根腐れに注意。"
  },
  {
    id: "peatmoss",
    name: "無調整ピートモス配合（強酸性）",
    icon: "🫐",
    drainage: 72,
    retention: 68,
    fertility: 20,
    desc: "pH 4.7前後の強酸性土壌。ブルーベリーには最高ですが、一般の野菜には苦土石灰での調整が必須です。"
  }
];

window.FARM_AMENDMENTS = [
  { id: "none",   name: "改良材は使わない",         deltaPh: 0,     deltaDrain: 0,  deltaRet: 0,  ecCut: 0,  note: "現在の土のまま育てます。" },
  { id: "lime",   name: "苦土石灰（pH↑＋Mg補給）",  deltaPh: 0.55,  deltaDrain: 0,  deltaRet: 0,  ecCut: 0,  note: "酸性土を中和してpHを約+0.55上げます。入れすぎるとじゃがいもやブルーベリーに悪影響。" },
  { id: "peat",   name: "酸性ピートモス（pH↓）",    deltaPh: -0.55, deltaDrain: 4,  deltaRet: 4,  ecCut: 0,  note: "土を酸性に傾けpHを約-0.55下げます。ブルーベリーやじゃがいもの土調整に有効。" },
  { id: "pumice", name: "軽石・パーライト（水はけ↑）", deltaPh: 0,   deltaDrain: 14, deltaRet: -8, ecCut: 0,  note: "通気性と排水性を大きく上げ、根腐れを防ぎます。" },
  { id: "humus",  name: "完熟たい肥（保水↑・肥料緩和）", deltaPh: 0.08, deltaDrain: -2, deltaRet: 12, ecCut: 10, note: "保水性を高め、土の微生物を元気にして肥料焼け（過剰EC）も和らげます。" }
];

window.FARM_FERTILIZERS = [
  { id: "none",    name: "今週は追肥なし (0-0-0)",     n: 0, p: 0, k: 0, desc: "土に残った栄養だけで育てます。肥料焼けを防ぎ、余計なつるぼけを止めます。" },
  { id: "leaf",    name: "窒素中心：葉・茎ぐんぐん (3-1-1)", n: 3, p: 1, k: 1, desc: "葉や茎を大きく育てます。序盤や葉物に有効ですが、実の時期に多用すると『つるぼけ』の原因に。" },
  { id: "flower",  name: "リン酸中心：花・実つきUP (1-3-1)", n: 1, p: 3, k: 1, desc: "開花数・着果率を高め、実の数を増やします。開花期〜着果期におすすめ。" },
  { id: "fruit",   name: "カリウム中心：大玉＆甘み (1-1-3)", n: 1, p: 1, k: 3, desc: "根を丈夫にし、果実やイモの肥大・糖度・耐病性を高めます。中盤〜収穫前に最適。" },
  { id: "balance", name: "バランス化成肥料 (2-2-2)",   n: 2, p: 2, k: 2, desc: "三大栄養素を均等に補給する定番肥料。連続投入すると肥料過多になりやすいので注意。" },
  { id: "custom",  name: "自分で N・P・K を調合する", n: 1, p: 1, k: 1, desc: "窒素(N)・リン酸(P)・カリウム(K)を0〜3で細かくブレンドできます。" }
];

window.FARM_ACTIONS = [
  { id: "observe",   name: "じっくり観察する",         icon: "👀", desc: "無理な手出しをせず株の状態を整えます（健康+2）。" },
  { id: "prune",     name: "わき芽かき・整枝",         icon: "✂️", desc: "不要な葉やわき芽を整理し、風通しと光当たりを良くします（品質↑・病害減・N過多を少し緩和）。" },
  { id: "pollinate", name: "受粉サポート・花つき促進", icon: "🐝", desc: "花を揺らしたり人工授粉をして、実の【数】を増やします（花・実がつく時期に効果大！）。" },
  { id: "thin",      name: "摘果（てきか）で大玉狙い", icon: "💎", desc: "あえて一部の幼果・小さな実を間引き、残した実に栄養を集中させて【サイズ・糖度】を大きく上げます！" },
  { id: "mulch",     name: "敷きわら・マルチング",     icon: "🌾", desc: "株元の土を覆い、猛暑の乾燥防止と長雨の泥はね病害を防ぎます。" },
  { id: "pestCare",  name: "防虫ネット・木酢液ケア",   icon: "🛡️", desc: "害虫被害やカビ・病気の発生リスクを大きく抑えます。" }
];

window.FARM_WEATHERS = [
  { id: "sunny",    name: "晴天つづき",     icon: "☀️", waterDelta: -18, sunBonus: 6,  diseaseRisk: 0,  pestRisk: 4,  desc: "日光たっぷり！光合成が活発になりますが、土がやや乾きやすい週です。" },
  { id: "heatwave", name: "真夏日・猛暑",   icon: "🔥", waterDelta: -28, sunBonus: 8,  diseaseRisk: 2,  pestRisk: 8,  desc: "強烈な日差しで水分がどんどん蒸発！水不足に注意（実の終盤は甘みUPのチャンス）。" },
  { id: "mild",     name: "穏やかな適温",   icon: "🌤️", waterDelta: -12, sunBonus: 5,  diseaseRisk: 0,  pestRisk: 2,  desc: "昼夜のバランスが良く、どんな作物もすくすく育つベストコンディションです。" },
  { id: "rainy",    name: "長雨・梅雨空",   icon: "☔", waterDelta: +24, sunBonus: -3, diseaseRisk: 14, pestRisk: 3,  desc: "雨が続き土が湿りっぱなし！水やりを控え、水はけが悪いときは排水対策を。" },
  { id: "storm",    name: "強風・激しい雨", icon: "🌀", waterDelta: +28, sunBonus: -4, diseaseRisk: 12, pestRisk: 0,  desc: "強い風雨で株が揺さぶられます。水やりは少なめ〜なし＆整枝・マルチが効果的！" },
  { id: "pest",     name: "蒸し暑く害虫注意", icon: "🐛", waterDelta: -15, sunBonus: 3, diseaseRisk: 6,  pestRisk: 16, desc: "アブラムシなど害虫が増えやすい週。窒素(N)が多すぎると特に狙われます！" }
];

window.FARM_CROPS = [
  {
    id: "tomato",
    name: "ミニトマト",
    icon: "🍅",
    category: "果菜（野菜）",
    difficulty: "初級 ★★☆",
    totalWeeks: 8,
    idealPh: [5.8, 6.7],
    minDrainage: 55,
    idealMoisture: [42, 66],
    fertiTolerance: 68,
    targetN: 48,
    targetP: 65,
    targetK: 68,
    lateDrySweet: true,
    isLeafCrop: false,
    unit: "個",
    baseCount: 28,
    baseWeightG: 20,
    phaseGuide: "1〜2週目は葉茎づくり(N)、3〜5週目は開花・着果(P)、6〜8週目はKを増やし水をやや控えると極甘になります！窒素が多すぎると「つるぼけ」になるので注意。",
    tips: [
      "適正pH 5.8〜6.7（弱酸性）",
      "後半は水やり控えめ＋Kで高糖度化",
      "わき芽かきが品質・病害防止のカギ"
    ]
  },
  {
    id: "strawberry",
    name: "イチゴ",
    icon: "🍓",
    category: "果物",
    difficulty: "中級 ★★☆",
    totalWeeks: 8,
    idealPh: [5.4, 6.3],
    minDrainage: 65,
    idealMoisture: [46, 68],
    fertiTolerance: 52,
    targetN: 42,
    targetP: 68,
    targetK: 72,
    lateDrySweet: false,
    isLeafCrop: false,
    unit: "粒",
    baseCount: 18,
    baseWeightG: 22,
    phaseGuide: "肥料のやりすぎ（肥料焼け）にとても弱い繊細な果物です！赤玉土ベースの水はけの良い土を選び、花が増える中盤からPとKを少量ずつ効かせると大粒で甘い実になります。",
    tips: [
      "適正pH 5.4〜6.3（少し酸性寄り）",
      "肥料濃度が高すぎると即『肥料焼け』！",
      "受粉サポートで数↑ / 摘果で大粒↑"
    ]
  },
  {
    id: "potato",
    name: "じゃがいも",
    icon: "🥔",
    category: "根菜（野菜）",
    difficulty: "初級 ★☆☆",
    totalWeeks: 7,
    idealPh: [4.9, 5.9],
    minDrainage: 66,
    idealMoisture: [38, 62],
    fertiTolerance: 65,
    targetN: 42,
    targetP: 52,
    targetK: 78,
    lateDrySweet: false,
    isLeafCrop: false,
    scabThresholdPh: 6.4,
    unit: "個",
    baseCount: 10,
    baseWeightG: 110,
    phaseGuide: "【要注意】苦土石灰を入れすぎてpH 6.4以上になると表面がカサブタ状になる『そうか病』になります！酸性寄りの土＋水はけ重視＋カリウム(K)で大きなイモがたくさん取れます。",
    tips: [
      "適正pH 4.9〜5.9（石灰の入れすぎ厳禁！）",
      "カリウム(K)がイモを大きくする主役",
      "水はけが悪いと種イモが腐って枯れやすい"
    ]
  },
  {
    id: "spinach",
    name: "ほうれんそう",
    icon: "🥬",
    category: "葉菜（野菜）",
    difficulty: "中級 ★★☆",
    totalWeeks: 6,
    idealPh: [6.4, 7.4],
    minDrainage: 48,
    idealMoisture: [50, 76],
    fertiTolerance: 66,
    targetN: 76,
    targetP: 48,
    targetK: 52,
    lateDrySweet: false,
    isLeafCrop: true,
    unit: "株",
    baseCount: 8,
    baseWeightG: 85,
    phaseGuide: "日本の酸性土が大の苦手！育てる前〜序盤に【苦土石灰】でpH 6.5以上の中性〜弱アルカリ性に調整するのが鉄則です。葉物なので窒素(N)と適度な水分をしっかり与えると肉厚に育ちます。",
    tips: [
      "適正pH 6.4〜7.4（酸性だと黄変して枯れる！）",
      "窒素(N)と水切れ防止で葉が大きく肉厚に",
      "育成期間が6週間と短くリトライしやすい"
    ]
  },
  {
    id: "watermelon",
    name: "スイカ",
    icon: "🍉",
    category: "果物",
    difficulty: "上級 ★★★",
    totalWeeks: 10,
    idealPh: [5.8, 6.6],
    minDrainage: 74,
    idealMoisture: [36, 60],
    fertiTolerance: 62,
    targetN: 46,
    targetP: 66,
    targetK: 82,
    lateDrySweet: true,
    isLeafCrop: false,
    unit: "玉",
    baseCount: 2,
    baseWeightG: 3200,
    phaseGuide: "超水はけ重視！1〜4週目はNと水でツルを伸ばし、5〜6週目に受粉サポート。実が膨らむ7〜10週目はKを多めにして水を控えめにすると、巨大＆高糖度スイカになります（過湿は裂果のもと）。",
    tips: [
      "適正pH 5.8〜6.6 ／ 高い水はけが必須",
      "摘果で1〜2玉に絞ると特大サイズに！",
      "収穫前の長雨・水やり過多は裂果・水っぽさの原因"
    ]
  },
  {
    id: "blueberry",
    name: "ブルーベリー",
    icon: "🫐",
    category: "果樹（果物）",
    difficulty: "上級 ★★★",
    totalWeeks: 9,
    idealPh: [4.3, 5.3],
    minDrainage: 65,
    idealMoisture: [45, 70],
    fertiTolerance: 48,
    targetN: 40,
    targetP: 64,
    targetK: 70,
    lateDrySweet: false,
    isLeafCrop: false,
    unit: "粒",
    baseCount: 45,
    baseWeightG: 3.5,
    phaseGuide: "他の野菜と真逆で【強酸性（pH 4.3〜5.3）】が必須！ピートモス配合土をベースに選び、石灰は絶対NGです。浅根性なので乾燥に弱く、敷きわら(マルチング)と控えめな肥料で宝石のように実ります。",
    tips: [
      "適正pH 4.3〜5.3（中性以上だと鉄欠乏で枯死！）",
      "肥料濃度の上げすぎに注意（控えめにP・K）",
      "敷きわら(マルチ)＋適切な水分で鈴なり豊作"
    ]
  },
  {
    id: "melon",
    name: "メロン（ネットメロン）",
    icon: "🍈",
    category: "果物（ウリ科）",
    difficulty: "最上級 ★★★★",
    totalWeeks: 10,
    idealPh: [6.0, 6.7],
    minDrainage: 80,
    idealMoisture: [34, 56],
    fertiTolerance: 50,
    targetN: 42,
    targetP: 70,
    targetK: 86,
    lateDrySweet: true,
    sensitiveToWaterShock: true,
    needsMg: true,
    isLeafCrop: false,
    unit: "玉",
    baseCount: 2,
    baseWeightG: 1450,
    baseBrix: 10.6,
    maxBrix: 18.0,
    phaseGuide: "根が酸素を大量に必要とするため水はけ80以上＋pH 6.0〜6.7（苦土石灰でCa・Mg補給）が必須！5〜7週目のネット形成期に水を一気に増やすと裂果・網目不良を起こすため乾燥気味をキープし、摘果で1〜2玉に絞って終盤は節水＋Kで糖度16度超を狙います。",
    tips: [
      "適正pH 6.0〜6.7（苦土石灰でマグネシウム補給）",
      "水はけ80以上必須＆肥料焼け(EC 50)に超敏感",
      "5週目以降の急な水増加・過湿は裂果とネット乱れの原因"
    ]
  },
  {
    id: "grape",
    name: "大粒ぶどう",
    icon: "🍇",
    category: "果樹（果物）",
    difficulty: "最上級 ★★★★",
    totalWeeks: 11,
    idealPh: [6.0, 6.8],
    minDrainage: 78,
    idealMoisture: [36, 60],
    fertiTolerance: 54,
    targetN: 36,
    targetP: 74,
    targetK: 88,
    lateDrySweet: true,
    flowerDropHighN: true,
    rainSensitive: true,
    needsMg: true,
    isLeafCrop: false,
    unit: "房",
    baseCount: 5,
    baseWeightG: 520,
    baseBrix: 11.5,
    maxBrix: 21.0,
    phaseGuide: "開花期(3〜6週目)に窒素(N)過多や多湿になると『花振るい（実が落ちる現象）』を起こす超難関果樹！序盤のNは控えめにし、整枝(わき芽かき)と防虫・マルチで長雨病害（べと病・晩腐病）を防ぎ、摘果＋カリウム(K)＋終盤節水で宝石級の高糖度大粒房を目指します。",
    tips: [
      "開花期(3〜6週)のN過多・多湿は『花振るい』の原因！",
      "長雨時は整枝・マルチ・防虫でべと病・晩腐病をブロック",
      "摘果＋K中心追肥＋後半節水で糖度18〜20度超え！"
    ]
  }
];
