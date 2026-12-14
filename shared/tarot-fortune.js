/**
 * ポータル起動時「今日のタロット」用 大アルカナ22枚（0〜XXI）図柄SVG＆運勢データ
 * 各カードの象徴的な図柄に合わせて、その図柄に寄り添った今日の運勢・学習アドバイスを収録。
 */
(function () {
  "use strict";

  const CARDS = [
    {
      num: "0",
      nameJa: "愚者",
      nameEn: "THE FOOL",
      rank: "吉・新風",
      accent: "#38bdf8",
      bg: ["#0f172a", "#1e3a5f"],
      motif: "崖の縁で太陽を見上げ踏み出す旅人",
      fortune: "白いバラを手に軽やかに歩み出す旅人のように、先入観を捨てて一歩踏み出すと爽やかな追い風が吹きます。",
      studyTip: "未挑戦の単元や新しい問題に気軽に触れてみると吉。",
      svg: `<circle cx="136" cy="52" r="22" fill="#fde047" opacity="0.9"/>
            <g stroke="#fde047" stroke-width="2" opacity="0.75">
              <line x1="136" y1="20" x2="136" y2="10"/><line x1="168" y1="52" x2="176" y2="52"/>
              <line x1="158" y1="30" x2="166" y2="22"/><line x1="158" y1="74" x2="166" y2="82"/>
            </g>
            <path d="M18 196 L88 156 L104 206 L18 206 Z" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <circle cx="76" cy="108" r="13" fill="#fef3c7"/>
            <path d="M76 122 L62 162 M76 126 L98 112 M76 144 L92 168" stroke="#fde68a" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="54" y1="104" x2="106" y2="122" stroke="#fbbf24" stroke-width="2.5"/>
            <circle cx="52" cy="103" r="6" fill="#38bdf8" stroke="#fef08a" stroke-width="1.5"/>
            <circle cx="116" cy="176" r="5" fill="#ffffff"/>`
    },
    {
      num: "I",
      nameJa: "魔術師",
      nameEn: "THE MAGICIAN",
      rank: "大吉",
      accent: "#f59e0b",
      bg: ["#1e1b4b", "#311042"],
      motif: "無限大(∞)を戴き四大元素を操る手",
      fortune: "頭上に輝く無限大の印とテーブル上の道具のように、必要な力はすでに手元に揃っています。アイデアが形になりやすい日。",
      studyTip: "覚えた知識を組み合わせて応用問題に挑戦すると力が発揮できます。",
      svg: `<path d="M68 46 C68 34 86 34 90 46 C94 58 112 58 112 46 C112 34 94 34 90 46 C86 58 68 58 68 46 Z" fill="none" stroke="#fde047" stroke-width="3.5"/>
            <line x1="90" y1="68" x2="90" y2="138" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>
            <polygon points="90,62 96,74 84,74" fill="#fde047"/>
            <rect x="34" y="150" width="112" height="10" rx="4" fill="#78350f" stroke="#fbbf24" stroke-width="2"/>
            <circle cx="52" cy="138" r="8" fill="#fbbf24"/>
            <path d="M72 130 L84 130 L80 144 L76 144 Z" fill="#38bdf8"/>
            <line x1="104" y1="144" x2="112" y2="124" stroke="#e2e8f0" stroke-width="3"/>
            <line x1="130" y1="145" x2="130" y2="123" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/>`
    },
    {
      num: "II",
      nameJa: "女教皇",
      nameEn: "THE HIGH PRIESTESS",
      rank: "吉・知性",
      accent: "#60a5fa",
      bg: ["#0f172a", "#172554"],
      motif: "二本の柱の間で巻物を抱く三日月の冠",
      fortune: "白黒の二柱と静かな三日月が示す通り、落ち着いた判断力と深い集中力が冴えわたります。静かな思索に最適の一日。",
      studyTip: "ノート整理や読解問題など、じっくり考える学習が捗ります。",
      svg: `<rect x="32" y="42" width="22" height="154" rx="3" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
            <rect x="126" y="42" width="22" height="154" rx="3" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
            <text x="43" y="124" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="bold">B</text>
            <text x="137" y="124" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="bold">J</text>
            <circle cx="90" cy="64" r="15" fill="none" stroke="#fde047" stroke-width="2.5"/>
            <circle cx="90" cy="64" r="8" fill="#fde047"/>
            <path d="M62 114 Q90 92 118 114 L112 174 L68 174 Z" fill="#1e40af" stroke="#93c5fd" stroke-width="2"/>
            <rect x="74" y="132" width="32" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
            <path d="M74 186 A16 16 0 0 0 106 186 A13 13 0 0 1 74 186 Z" fill="#fde047"/>`
    },
    {
      num: "III",
      nameJa: "女帝",
      nameEn: "THE EMPRESS",
      rank: "大吉・実り",
      accent: "#34d399",
      bg: ["#064e3b", "#14532d"],
      motif: "十二の星冠と黄金の実り豊かな麦穂",
      fortune: "黄金の麦穂と緑の庭園が象徴するように、これまでの努力が豊かな実りや心地よい充実感となって返ってきます。",
      studyTip: "積み上げてきた得意分野をさらに伸ばすと自信がつきます。",
      svg: `<path d="M54 56 Q90 36 126 56" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="3 5"/>
            <circle cx="90" cy="40" r="4" fill="#fef08a"/><circle cx="72" cy="45" r="3.5" fill="#fef08a"/><circle cx="108" cy="45" r="3.5" fill="#fef08a"/>
            <circle cx="90" cy="86" r="22" fill="none" stroke="#fbbf24" stroke-width="3"/>
            <path d="M90 108 L90 132 M78 120 L102 120" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
            <path d="M46 196 Q58 148 72 196 M84 196 Q90 138 96 196 M108 196 Q122 148 134 196" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
            <circle cx="72" cy="158" r="5" fill="#facc15"/><circle cx="90" cy="144" r="6" fill="#facc15"/><circle cx="108" cy="158" r="5" fill="#facc15"/>`
    },
    {
      num: "IV",
      nameJa: "皇帝",
      nameEn: "THE EMPEROR",
      rank: "吉・達成",
      accent: "#ef4444",
      bg: ["#450a0a", "#1e1b4b"],
      motif: "王座に輝く金冠と揺るがぬ宝珠の杖",
      fortune: "重厚な王座とアンクの杖が示すように、迷わず計画を実行に移す強い意志が成功を引き寄せます。",
      studyTip: "目標の問題数を決めてやり切ると大きな達成感が得られます。",
      svg: `<rect x="44" y="64" width="92" height="124" rx="6" fill="#7f1d1d" stroke="#f59e0b" stroke-width="2.5"/>
            <polygon points="56,64 68,38 90,52 112,38 124,64" fill="#fbbf24" stroke="#fef08a" stroke-width="2"/>
            <circle cx="90" cy="108" r="14" fill="none" stroke="#fde047" stroke-width="4"/>
            <line x1="90" y1="122" x2="90" y2="168" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="70" y1="138" x2="110" y2="138" stroke="#fde047" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="52" cy="176" r="10" fill="#fbbf24" stroke="#fef08a" stroke-width="2"/>`
    },
    {
      num: "V",
      nameJa: "法王",
      nameEn: "THE HIEROPHANT",
      rank: "吉・学び",
      accent: "#eab308",
      bg: ["#1e293b", "#3b0764"],
      motif: "交差する二つの黄金の鍵と知恵の印",
      fortune: "交差した二本の鍵が真理の扉を開くように、基礎や原理を大切にすると疑問がスッと解けていきます。",
      studyTip: "解説や公式の成り立ちを読み直してから演習に進むのがおすすめ。",
      svg: `<line x1="90" y1="34" x2="90" y2="130" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
            <line x1="74" y1="50" x2="106" y2="50" stroke="#fde047" stroke-width="3"/>
            <line x1="66" y1="68" x2="114" y2="68" stroke="#fde047" stroke-width="3.5"/>
            <line x1="72" y1="86" x2="108" y2="86" stroke="#fde047" stroke-width="3"/>
            <line x1="56" y1="142" x2="124" y2="188" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="124" y1="142" x2="56" y2="188" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
            <circle cx="56" cy="142" r="9" fill="none" stroke="#fbbf24" stroke-width="3"/>
            <circle cx="124" cy="142" r="9" fill="none" stroke="#e2e8f0" stroke-width="3"/>`
    },
    {
      num: "VI",
      nameJa: "恋人",
      nameEn: "THE LOVERS",
      rank: "中吉・調和",
      accent: "#f472b6",
      bg: ["#3b0764", "#1e3a8a"],
      motif: "祝福の太陽の下で響き合う二つの星",
      fortune: "明るい祝福の光の下で二つの心や考えが調和するように、人との対話や心地よい選択が良い流れを呼びます。",
      studyTip: "好きな科目・得意なゲームから楽しくウォーミングアップしよう。",
      svg: `<circle cx="90" cy="54" r="22" fill="#fde047" opacity="0.92"/>
            <path d="M52 72 Q90 46 128 72" fill="none" stroke="#fbcfe8" stroke-width="2.5"/>
            <circle cx="56" cy="128" r="20" fill="none" stroke="#f472b6" stroke-width="3"/>
            <circle cx="124" cy="128" r="20" fill="none" stroke="#60a5fa" stroke-width="3"/>
            <path d="M90 156 C90 156 68 140 68 124 C68 115 76 110 83 115 C87 118 90 123 90 123 C90 123 93 118 97 115 C104 110 112 115 112 124 C112 140 90 156 90 156 Z" fill="#f43f5e" stroke="#fef08a" stroke-width="1.5"/>`
    },
    {
      num: "VII",
      nameJa: "戦車",
      nameEn: "THE CHARIOT",
      rank: "大吉・前進",
      accent: "#38bdf8",
      bg: ["#0c4a6e", "#1e293b"],
      motif: "白と黒の二頭を御し突き進む星蓋の戦車",
      fortune: "白黒二頭のスフィンクスを乗りこなす戦車のように、迷いや相反する課題も勢いと集中力で力強く突破できる日！",
      studyTip: "タイピングやタイムアタック・連続正解に勢いよく挑戦しよう。",
      svg: `<rect x="44" y="42" width="92" height="22" rx="4" fill="#1e3a8a" stroke="#fde047" stroke-width="2"/>
            <circle cx="66" cy="53" r="3" fill="#fef08a"/><circle cx="90" cy="53" r="4" fill="#fef08a"/><circle cx="114" cy="53" r="3" fill="#fef08a"/>
            <path d="M54 90 L126 90 L118 152 L62 152 Z" fill="#0284c7" stroke="#fbbf24" stroke-width="2.5"/>
            <circle cx="46" cy="144" r="16" fill="none" stroke="#fbbf24" stroke-width="3"/>
            <circle cx="134" cy="144" r="16" fill="none" stroke="#fbbf24" stroke-width="3"/>
            <circle cx="68" cy="182" r="11" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
            <circle cx="112" cy="182" r="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>`
    },
    {
      num: "VIII",
      nameJa: "力",
      nameEn: "STRENGTH",
      rank: "大吉・勇気",
      accent: "#fb923c",
      bg: ["#431407", "#1e293b"],
      motif: "獅子を優しく鎮める無限の光の冠",
      fortune: "力ずくではなく穏やかな微笑みで獅子を手なずける図柄のように、粘り強さと落ち着きが難問を解きほぐします。",
      studyTip: "難しい問題も焦らず丁寧に読み解くと突破口が見つかります。",
      svg: `<path d="M68 48 C68 36 86 36 90 48 C94 60 112 60 112 48 C112 36 94 36 90 48 C86 60 68 60 68 48 Z" fill="none" stroke="#fde047" stroke-width="3"/>
            <circle cx="90" cy="126" r="40" fill="#ea580c" opacity="0.28" stroke="#fb923c" stroke-width="2.5"/>
            <circle cx="90" cy="126" r="24" fill="#f59e0b" stroke="#fef08a" stroke-width="2.5"/>
            <circle cx="81" cy="120" r="3" fill="#1e293b"/><circle cx="99" cy="120" r="3" fill="#1e293b"/>
            <path d="M82 135 Q90 142 98 135" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>`
    },
    {
      num: "IX",
      nameJa: "隠者",
      nameEn: "THE HERMIT",
      rank: "吉・探求",
      accent: "#fde047",
      bg: ["#0f172a", "#1e293b"],
      motif: "雪山を照らす六芒星の黄金のランタン",
      fortune: "暗闇の中で足元を照らすランタンの灯のように、自分なりのペースでコツコツ振り返ることで確かな答えが見えてきます。",
      studyTip: "復習や過去の間違い直しにじっくり取り組むと理解が深まります。",
      svg: `<path d="M22 198 L68 144 L96 172 L134 128 L164 198 Z" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
            <line x1="62" y1="74" x2="62" y2="184" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
            <path d="M114 78 L114 96" stroke="#fbbf24" stroke-width="3"/>
            <polygon points="114,96 130,114 124,136 104,136 98,114" fill="#1e293b" stroke="#fbbf24" stroke-width="2.5"/>
            <circle cx="114" cy="117" r="12" fill="#fde047" opacity="0.35"/>
            <polygon points="114,107 122,123 106,123" fill="#fef08a"/>
            <polygon points="114,126 122,110 106,110" fill="#fef08a" opacity="0.85"/>`
    },
    {
      num: "X",
      nameJa: "運命の輪",
      nameEn: "WHEEL OF FORTUNE",
      rank: "大吉・好機",
      accent: "#fbbf24",
      bg: ["#1e1b4b", "#0f172a"],
      motif: "雲の上で黄金に回転する運命の車輪",
      fortune: "黄金の車輪が大きく回り始めるように、思いがけないチャンスや良い巡り合わせが訪れやすい好調な一日です。",
      studyTip: "ランダム出題や新しいチャレンジモードを試すと良い流れに乗れます。",
      svg: `<circle cx="90" cy="118" r="52" fill="none" stroke="#fbbf24" stroke-width="5"/>
            <circle cx="90" cy="118" r="34" fill="none" stroke="#fde047" stroke-width="2.5"/>
            <circle cx="90" cy="118" r="11" fill="#fde047"/>
            <g stroke="#fbbf24" stroke-width="2.5">
              <line x1="90" y1="66" x2="90" y2="170"/><line x1="38" y1="118" x2="142" y2="118"/>
              <line x1="53" y1="81" x2="127" y2="155"/><line x1="127" y1="81" x2="53" y2="155"/>
            </g>
            <circle cx="42" cy="46" r="4" fill="#fef08a"/><circle cx="138" cy="46" r="4" fill="#fef08a"/>`
    },
    {
      num: "XI",
      nameJa: "正義",
      nameEn: "JUSTICE",
      rank: "吉・冷静",
      accent: "#38bdf8",
      bg: ["#172554", "#0f172a"],
      motif: "真実を見極める剣と水平に釣り合う天秤",
      fortune: "一点の曇りなく釣り合った天秤が示す通り、客観的で公平な視点が冴え、ケアレスミスをしっかり防げます。",
      studyTip: "途中式や選択肢を一つずつ論理的に見直すと高正答率につながります。",
      svg: `<line x1="90" y1="36" x2="90" y2="174" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
            <polygon points="90,26 96,42 84,42" fill="#f8fafc"/>
            <line x1="72" y1="154" x2="108" y2="154" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
            <line x1="42" y1="88" x2="138" y2="88" stroke="#fde047" stroke-width="3"/>
            <path d="M42 88 L30 122 L54 122 Z" fill="none" stroke="#fbbf24" stroke-width="2"/>
            <path d="M138 88 L126 122 L150 122 Z" fill="none" stroke="#fbbf24" stroke-width="2"/>
            <path d="M28 122 Q42 134 56 122 Z" fill="#fbbf24"/><path d="M124 122 Q138 134 152 122 Z" fill="#fbbf24"/>`
    },
    {
      num: "XII",
      nameJa: "吊るされた男",
      nameEn: "THE HANGED MAN",
      rank: "吉・発想転換",
      accent: "#a78bfa",
      bg: ["#1e1b4b", "#0f172a"],
      motif: "逆さの視点から光輪を放つ気づきの姿",
      fortune: "普段とは逆さまの風景を見る人物の頭に光が灯るように、視点を変えて考えることで「なるほど！」というひらめきが生まれます。",
      studyTip: "行き詰まったら図を描いたり引き算を足し算に言い換えてみよう。",
      svg: `<line x1="36" y1="46" x2="144" y2="46" stroke="#a16207" stroke-width="6" stroke-linecap="round"/>
            <line x1="90" y1="46" x2="90" y2="104" stroke="#fde047" stroke-width="2.5"/>
            <path d="M74 104 L90 126 L106 104" fill="none" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>
            <line x1="90" y1="126" x2="90" y2="156" stroke="#93c5fd" stroke-width="5" stroke-linecap="round"/>
            <circle cx="90" cy="168" r="18" fill="#fde047" opacity="0.25"/>
            <circle cx="90" cy="168" r="11" fill="#fef3c7" stroke="#fbbf24" stroke-width="2"/>`
    },
    {
      num: "XIII",
      nameJa: "死神",
      nameEn: "DEATH",
      rank: "転機・一新",
      accent: "#cbd5e1",
      bg: ["#0f172a", "#1e293b"],
      motif: "闇の向こうの水平線から昇る新しい朝日",
      fortune: "二本の塔の間から確かな朝日が昇る図柄のように、古い迷いや苦手意識をリセットして新しいスタートを切る絶好の機会です。",
      studyTip: "気持ちを新たに切り替えて、今日の目標を1つ設定して始めよう。",
      svg: `<path d="M18 176 L162 176" stroke="#64748b" stroke-width="2"/>
            <rect x="44" y="122" width="18" height="54" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <rect x="118" y="122" width="18" height="54" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <path d="M68 176 A22 22 0 0 1 112 176 Z" fill="#fde047"/>
            <g stroke="#fde047" stroke-width="2" opacity="0.8">
              <line x1="90" y1="146" x2="90" y2="128"/><line x1="72" y1="152" x2="62" y2="140"/><line x1="108" y1="152" x2="118" y2="140"/>
            </g>
            <circle cx="90" cy="76" r="24" fill="none" stroke="#e2e8f0" stroke-width="2.5"/>
            <circle cx="90" cy="76" r="8" fill="#f8fafc"/>`
    },
    {
      num: "XIV",
      nameJa: "節制",
      nameEn: "TEMPERANCE",
      rank: "中吉・調和",
      accent: "#2dd4bf",
      bg: ["#134e4a", "#0f172a"],
      motif: "二つの聖杯の間を滑らかに巡る光の水流",
      fortune: "二つの杯の間をこぼさずに水が注ぎ合うように、集中と休憩のバランスが良く取れ、無理なく力を伸ばせる一日です。",
      studyTip: "インプット（解説）とアウトプット（演習）を交互に行うと効果的。",
      svg: `<path d="M40 78 L66 78 L58 106 L48 106 Z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.5"/>
            <path d="M114 142 L140 142 L132 170 L122 170 Z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.5"/>
            <path d="M62 96 C94 102 88 134 118 144" fill="none" stroke="#5eead4" stroke-width="5" stroke-linecap="round"/>
            <path d="M62 96 C94 102 88 134 118 144" fill="none" stroke="#e0f2fe" stroke-width="2" stroke-dasharray="4 4"/>
            <circle cx="90" cy="54" r="14" fill="#fde047" opacity="0.85"/>`
    },
    {
      num: "XV",
      nameJa: "悪魔",
      nameEn: "THE DEVIL",
      rank: "吉・執念の集中",
      accent: "#f87171",
      bg: ["#2a0a18", "#0f172a"],
      motif: "緩やかに解ける鎖と闇に燃える松明の炎",
      fortune: "描かれた鎖は実はゆるく外れるように、思い込みを払えば強い集中力や粘り強さをプラスのエネルギーに変えられます。",
      studyTip: "気が散る誘惑を遠ざけて、まずは1セットだけやり切ってみよう。",
      svg: `<line x1="90" y1="74" x2="90" y2="168" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <path d="M90 36 Q104 54 90 72 Q76 54 90 36 Z" fill="#f97316" stroke="#fde047" stroke-width="2"/>
            <ellipse cx="62" cy="144" rx="14" ry="8" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
            <ellipse cx="80" cy="152" rx="14" ry="8" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="16 6"/>
            <ellipse cx="118" cy="144" rx="14" ry="8" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>`
    },
    {
      num: "XVI",
      nameJa: "塔",
      nameEn: "THE TOWER",
      rank: "転機・突破",
      accent: "#fbbf24",
      bg: ["#1e1b4b", "#450a0a"],
      motif: "硬い殻を打ち破り真実を照らす稲妻の光",
      fortune: "高い塔の冠を貫く稲妻のように、これまでの固定観念を打ち破る「ハッとする発見」やブレイクスルーが訪れそう。",
      studyTip: "ずっと解けなかった疑問に思い切って再挑戦すると急に理解できます。",
      svg: `<rect x="66" y="84" width="48" height="106" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
            <polygon points="62,74 74,56 90,66 106,56 118,74" fill="#fbbf24" transform="rotate(14 90 65)"/>
            <polyline points="136,24 102,68 118,72 82,118" fill="none" stroke="#fde047" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
            <circle cx="52" cy="112" r="3" fill="#fde047"/><circle cx="136" cy="120" r="3" fill="#fde047"/>`
    },
    {
      num: "XVII",
      nameJa: "星",
      nameEn: "THE STAR",
      rank: "大吉・希望",
      accent: "#38bdf8",
      bg: ["#0c1445", "#0f172a"],
      motif: "夜空にひときわ輝く大きな八芒星と七つの星",
      fortune: "澄んだ夜空でひときわ輝く八芒星のように、明るい希望と素直なひらめきが導いてくれる清々しい吉日です。",
      studyTip: "なりたい目標をイメージしながら取り組むと吸収力がアップします。",
      svg: `<polygon points="90,34 98,66 130,74 98,82 90,114 82,82 50,74 82,66" fill="#fde047"/>
            <polygon points="90,46 95,69 118,74 95,79 90,102 85,79 62,74 85,69" fill="#fef9c3" transform="rotate(45 90 74)"/>
            <circle cx="42" cy="48" r="3.5" fill="#bae6fd"/><circle cx="138" cy="48" r="3.5" fill="#bae6fd"/>
            <circle cx="34" cy="108" r="3" fill="#bae6fd"/><circle cx="146" cy="108" r="3" fill="#bae6fd"/>
            <path d="M24 166 Q58 156 90 166 Q122 176 156 166" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
            <path d="M34 182 Q64 174 90 182 Q116 190 146 182" fill="none" stroke="#7dd3fc" stroke-width="2.5"/>`
    },
    {
      num: "XVIII",
      nameJa: "月",
      nameEn: "THE MOON",
      rank: "吉・直感",
      accent: "#c084fc",
      bg: ["#1e1b4b", "#090d16"],
      motif: "水面に映る神秘の満月と二本の塔の道",
      fortune: "静かな月明かりが遠い道を照らすように、細かな違和感に気づく直感力が優れています。丁寧な確認が安心を運びます。",
      studyTip: "ひっかけ問題や符号の見落としに気をつければ完璧に解けます。",
      svg: `<circle cx="90" cy="68" r="28" fill="#fef08a" opacity="0.9"/>
            <path d="M98 44 A24 24 0 0 0 98 92 A18 18 0 0 1 98 44 Z" fill="#f59e0b" opacity="0.35"/>
            <rect x="28" y="114" width="20" height="62" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <rect x="132" y="114" width="20" height="62" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <path d="M90 198 Q78 164 90 132" fill="none" stroke="#fde68a" stroke-width="4" stroke-dasharray="4 4"/>`
    },
    {
      num: "XIX",
      nameJa: "太陽",
      nameEn: "THE SUN",
      rank: "大大吉",
      accent: "#facc15",
      bg: ["#451a03", "#1e293b"],
      motif: "世界を明るく照らす黄金の大太陽とひまわり",
      fortune: "雲ひとつない空から降り注ぐ太陽の光のように、活力と笑顔にあふれ、取り組むことが明るく前向きに進む最高の一日！",
      studyTip: "どんな教科やゲームでも持ち前の明るさでベストスコアを狙えます！",
      svg: `<circle cx="90" cy="86" r="34" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>
            <g stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round">
              <line x1="90" y1="44" x2="90" y2="26"/><line x1="90" y1="128" x2="90" y2="146"/>
              <line x1="48" y1="86" x2="30" y2="86"/><line x1="132" y1="86" x2="150" y2="86"/>
              <line x1="60" y1="56" x2="46" y2="42"/><line x1="120" y1="56" x2="134" y2="42"/>
              <line x1="60" y1="116" x2="46" y2="130"/><line x1="120" y1="116" x2="134" y2="130"/>
            </g>
            <circle cx="54" cy="172" r="11" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
            <circle cx="90" cy="164" r="13" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
            <circle cx="126" cy="172" r="11" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>`
    },
    {
      num: "XX",
      nameJa: "審判",
      nameEn: "JUDGEMENT",
      rank: "大吉・覚醒",
      accent: "#60a5fa",
      bg: ["#172554", "#311042"],
      motif: "響き渡る祝福のラッパと開かれる新章",
      fortune: "空高く響き渡るラッパの音色のように、忘れていた知識がパッと蘇ったり、努力が認められる嬉しい転機が訪れます。",
      studyTip: "以前解けなかった単元をやり直すと驚くほどスラスラ解けます。",
      svg: `<polygon points="90,40 128,118 52,118" fill="none" stroke="#fbbf24" stroke-width="3"/>
            <line x1="90" y1="24" x2="90" y2="124" stroke="#fde047" stroke-width="3"/>
            <rect x="74" y="132" width="32" height="24" fill="#f8fafc" stroke="#fbbf24" stroke-width="2"/>
            <line x1="90" y1="132" x2="90" y2="156" stroke="#ef4444" stroke-width="3.5"/>
            <line x1="74" y1="144" x2="106" y2="144" stroke="#ef4444" stroke-width="3.5"/>
            <path d="M34 180 Q90 164 146 180" fill="none" stroke="#93c5fd" stroke-width="3"/>`
    },
    {
      num: "XXI",
      nameJa: "世界",
      nameEn: "THE WORLD",
      rank: "大大吉・完成",
      accent: "#34d399",
      bg: ["#064e3b", "#1e1b4b"],
      motif: "勝利と完成を祝う常緑の月桂樹の輪",
      fortune: "美しい月桂樹のリースに囲まれた図柄のように、物事が理想的な形でまとまり、達成感と充実に包まれる素晴らしい日です。",
      studyTip: "総仕上げのテストやまとめ演習で実力を出し切ろう！",
      svg: `<ellipse cx="90" cy="114" rx="44" ry="62" fill="none" stroke="#34d399" stroke-width="8" stroke-dasharray="10 4"/>
            <ellipse cx="90" cy="114" rx="44" ry="62" fill="none" stroke="#fde047" stroke-width="2"/>
            <polygon points="90,80 96,104 120,114 96,124 90,148 84,124 60,114 84,104" fill="#fef08a"/>
            <circle cx="34" cy="48" r="5" fill="#fbbf24"/><circle cx="146" cy="48" r="5" fill="#fbbf24"/>
            <circle cx="34" cy="180" r="5" fill="#fbbf24"/><circle cx="146" cy="180" r="5" fill="#fbbf24"/>`
    }
  ];

  window.INABA_TAROT_CARDS = CARDS;
})();
