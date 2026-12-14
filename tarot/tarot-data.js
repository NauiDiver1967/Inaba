/**
 * 本格タロット占い 大アルカナ22枚（0〜XXI）マスターデータ
 * 実写・水彩ペン画アセット（card_XX.jpg）＋アンティーク水彩調ベクター補完図柄を収録。
 */
(function () {
  "use strict";

  const PAPER_DEFS = `
    <defs>
      <linearGradient id="tvPaper" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f6ebd3" />
        <stop offset="55%" stop-color="#ebd9b4" />
        <stop offset="100%" stop-color="#dec390" />
      </linearGradient>
      <linearGradient id="tvSkyWarm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f7dc88" />
        <stop offset="65%" stop-color="#f3e6c2" />
        <stop offset="100%" stop-color="#e3c994" />
      </linearGradient>
      <linearGradient id="tvSkyNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#15223d" />
        <stop offset="65%" stop-color="#273e66" />
        <stop offset="100%" stop-color="#485d7f" />
      </linearGradient>
      <linearGradient id="tvGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="50%" stop-color="#eab308" />
        <stop offset="100%" stop-color="#a16207" />
      </linearGradient>
      <linearGradient id="tvCrimson" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#b91c1c" />
        <stop offset="100%" stop-color="#7f1d1d" />
      </linearGradient>
    </defs>`;

  function wrapSvg(inner) {
    return `<svg viewBox="0 0 240 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${PAPER_DEFS}${inner}</svg>`;
  }

  const CARDS = [
    {
      id: 0, roman: "0", nameJa: "愚者", nameEn: "THE FOOL",
      image: "./assets/card_00.jpg",
      motif: "断崖の縁で白いバラを掲げ、太陽を見上げて歩み出す若き旅人",
      keywordsUp: ["自由", "無限の可能性", "純粋な一歩"],
      keywordsRev: ["無鉄砲", "優柔不断", "見切り発車"],
      upright: {
        rank: "吉・新風",
        summary: "既成概念にとらわれない自由な発想と、新しい世界へ踏み出す軽やかな勇気を示しています。",
        study: "未経験の単元や新しい勉強法にも、気負わず飛び込むことで思わぬ発見が得られます。",
        love: "自然体で飾らない笑顔が相手との距離を縮めます。素直な気持ちが吉。",
        advice: "失敗を恐れず、まずは最初の一歩を軽やかに踏み出してみましょう。"
      },
      reversed: {
        rank: "注意・足元確認",
        summary: "自由奔放さが空回りしたり、準備不足のまま突っ走りやすいタイミングです。",
        study: "問題文の読み飛ばしやケアレスミスに注意。計画を紙に書き出して整理すると安定します。",
        love: "気まぐれな態度が誤解を招きやすい日。約束や相手への配慮を忘れずに。",
        advice: "進む前に一度立ち止まり、足元の準備と時間配分を確かめましょう。"
      }
    },
    {
      id: 1, roman: "I", nameJa: "魔術師", nameEn: "THE MAGICIAN",
      image: "./assets/card_01.jpg",
      motif: "∞の光輪の下、四大元素（杖・杯・剣・硬貨）を自在に操る錬金術師",
      keywordsUp: ["創造力", "実力発揮", "知性の開花"],
      keywordsRev: ["自信喪失", "器用貧乏", "準備不足"],
      upright: {
        rank: "大吉・開花",
        summary: "必要な道具と能力はすでに揃っています。アイデアを現実の形に変える絶好のタイミングです。",
        study: "暗記と論理がうまく噛み合い、応用問題でも自分の実力を発揮できます。",
        love: "魅力的な会話や機転が光り、良い印象を残せます。自分からの提案も吉。",
        advice: "迷うより実行を。あなたの中にある知識と閃きを信じて形にしましょう。"
      },
      reversed: {
        rank: "小吉・土台固め",
        summary: "力は備わっているのに自信が持てず、手際が散漫になりやすい状態です。",
        study: "あれこれ手を広げすぎず、基本問題1つに集中すると本来の調子が戻ります。",
        love: "駆け引きや見栄を張ると空回りしがち。等身大の誠実さを大切に。",
        advice: "まずは得意な1分野で手応えを掴み、リズムを整えてから次へ進みましょう。"
      }
    },
    {
      id: 2, roman: "II", nameJa: "女教皇", nameEn: "THE HIGH PRIESTESS",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyNight)"/>
        <rect x="34" y="42" width="172" height="278" fill="url(#tvPaper)" opacity="0.2"/>
        <path d="M56 76 Q120 56 184 76 L184 274 L56 274 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="96" cy="118" r="7" fill="#dc2626"/><circle cx="144" cy="118" r="7" fill="#dc2626"/>
        <circle cx="120" cy="146" r="7" fill="#dc2626"/><circle cx="88" cy="176" r="7" fill="#dc2626"/>
        <circle cx="152" cy="176" r="7" fill="#dc2626"/>
        <rect x="20" y="34" width="32" height="296" fill="#171d29" stroke="#475569" stroke-width="2"/>
        <rect x="188" y="34" width="32" height="296" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
        <text x="36" y="188" text-anchor="middle" fill="#e2e8f0" font-size="22" font-family="serif" font-weight="bold">B</text>
        <text x="204" y="188" text-anchor="middle" fill="#1e293b" font-size="22" font-family="serif" font-weight="bold">J</text>
        <path d="M120 96 C98 96 86 122 86 154 L76 286 L164 286 L154 154 C154 122 142 96 120 96 Z" fill="#2563eb" stroke="#1e293b" stroke-width="2.5"/>
        <path d="M98 156 L142 156 L136 278 L104 278 Z" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.5"/>
        <ellipse cx="120" cy="122" rx="14" ry="17" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M92 98 Q106 84 120 98 Q134 84 148 98" fill="none" stroke="url(#tvGold)" stroke-width="4"/>
        <circle cx="120" cy="92" r="9" fill="url(#tvGold)" stroke="#292018" stroke-width="1.5"/>
        <rect x="96" y="178" width="48" height="32" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <line x1="104" y1="188" x2="136" y2="188" stroke="#92400e" stroke-width="2"/>
        <line x1="104" y1="198" x2="130" y2="198" stroke="#92400e" stroke-width="2"/>
        <path d="M88 308 A34 34 0 0 0 152 308 A28 28 0 0 1 88 308 Z" fill="#fde047" stroke="#292018" stroke-width="2"/>
        <path d="M0 326 L240 326 L240 360 L0 360 Z" fill="#1e3a8a" opacity="0.65"/>
      `),
      motif: "白黒の二柱の間で三日月の冠と巻物を携える静謐な知恵の守護者",
      keywordsUp: ["直感", "深い知性", "冷静な洞察"],
      keywordsRev: ["神経過敏", "秘密主義", "頭でっかち"],
      upright: {
        rank: "吉・叡智",
        summary: "騒がしさから離れて静かに本質を見抜くとき。鋭い洞察力と知性が冴えわたります。",
        study: "静かな環境での読解や思考力を要する問題で真価を発揮できます。",
        love: "言葉少なでも相手の本音を感じ取れる日。聞き役に回ると信頼が深まります。",
        advice: "周囲の声に流されず、自分の内側にある確かな手応えを信じましょう。"
      },
      reversed: {
        rank: "注意・気疲れ",
        summary: "考えすぎて不安が大きくなったり、感情を閉ざして孤立しやすいサインです。",
        study: "完璧を求めすぎて手が止まっていませんか。まずは気楽に1問解いてみましょう。",
        love: "一人で悩みを抱え込まず、少し肩の力を抜いて柔らかな表情を心がけて。",
        advice: "深呼吸して温かい飲み物を飲み、思考をいったんリフレッシュしましょう。"
      }
    },
    {
      id: 3, roman: "III", nameJa: "女帝", nameEn: "THE EMPRESS",
      image: "./assets/card_03.jpg",
      motif: "十二の星冠を戴き、豊穣の麦畑と滝のそばで微笑む豊かな女神",
      keywordsUp: ["豊穣", "愛情", "心地よい充実"],
      keywordsRev: ["甘え", "先延ばし", "気分のムラ"],
      upright: {
        rank: "大吉・実り",
        summary: "これまでの積み重ねが豊かな実りを結び、満たされた幸福感と温かな魅力が広がります。",
        study: "地道な努力の成果が点数や理解の深まりとしてしっかり表れやすい日。",
        love: "思いやりと包容力が相手を惹きつけます。感謝を言葉にするとさらに吉。",
        advice: "自分にも周囲にも優しく接し、小さな成果を心から喜びましょう。"
      },
      reversed: {
        rank: "小吉・メリハリ",
        summary: "心地よさに甘えて作業が後回しになったり、気分が散りやすい状態です。",
        study: "休憩が長引きやすいので、タイマーで区切ってリズムを作ると能率が上がります。",
        love: "相手への期待が大きくなりすぎないよう、自立した距離感を意識して。",
        advice: "楽しむ時間と集中する時間をはっきり分けることが開運のカギです。"
      }
    },
    {
      id: 4, roman: "IV", nameJa: "皇帝", nameEn: "THE EMPEROR",
      image: "./assets/card_04.jpg",
      motif: "雄羊の石座に座し、アンクの杖と黄金の宝珠を持つ不動の統治者",
      keywordsUp: ["実行力", "責任感", "揺るがぬ意志"],
      keywordsRev: ["頑固", "焦り", "空回り"],
      upright: {
        rank: "大吉・達成",
        summary: "確固たる目標と秩序立った行動力が、困難を乗り越えて確かな成果を築きます。",
        study: "計画通りにタスクを消化できる強い意志力の日。苦手単元の克服に最適。",
        love: "誠実で頼りがいのある姿勢が安心感を与えます。約束を守る行動が吉。",
        advice: "やるべき順序を決め、ぶれずに最後までやり切りましょう。"
      },
      reversed: {
        rank: "注意・柔軟性",
        summary: "自分のやり方に固執しすぎたり、力みすぎて余裕を失いやすいサインです。",
        study: "一つの解き方にこだわらず、別解や解説の考え方を取り入れてみましょう。",
        love: "強い口調になりやすいので、相手の意見にもまず耳を傾けると円満です。",
        advice: "「まあいいか」と肩の力を抜く柔軟さが、かえって物事を前進させます。"
      }
    },
    {
      id: 5, roman: "V", nameJa: "法王", nameEn: "THE HIEROPHANT",
      image: "./assets/card_05.jpg",
      motif: "祝福の手を挙げ、交差する二本の鍵の上に座す伝統と学びの導師",
      keywordsUp: ["教え", "誠実", "基礎の重視"],
      keywordsRev: ["型破り", "疑問", "マンネリ"],
      upright: {
        rank: "吉・正道",
        summary: "先輩や先生・良書など先人の知恵に学ぶことで、正しい道が開けていきます。",
        study: "基本ルール・公式・文法の徹底が大きな武器になります。王道の復習が吉。",
        love: "誠実で落ち着いたやり取りが信頼を育てます。礼儀正しさが好印象。",
        advice: "基本に立ち返り、信頼できる人の助言を素直に受け入れてみましょう。"
      },
      reversed: {
        rank: "小吉・独自の視点",
        summary: "決まりきった手順に窮屈さを覚え、自分なりの新しいやり方を試したくなる時。",
        study: "従来のノート術が合わないなら、図解やアプリなど自分に合う手法に変えてみて。",
        love: "形式にこだわりすぎず、本音で向き合うことで関係が新しく動き出します。",
        advice: "従来のルールを疑いつつも、大切な礼節だけは守って工夫しましょう。"
      }
    },
    {
      id: 6, roman: "VI", nameJa: "恋人", nameEn: "THE LOVERS",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyWarm)"/>
        <circle cx="120" cy="64" r="34" fill="#fde047" stroke="#d97706" stroke-width="2"/>
        <g stroke="#f59e0b" stroke-width="2" opacity="0.7">
          <line x1="120" y1="16" x2="120" y2="26"/><line x1="72" y1="34" x2="82" y2="42"/>
          <line x1="168" y1="34" x2="158" y2="42"/><line x1="56" y1="64" x2="72" y2="64"/>
          <line x1="184" y1="64" x2="168" y2="64"/>
        </g>
        <path d="M22 104 Q72 64 114 96 Q120 62 126 96 Q168 64 218 104 L182 146 Q120 124 58 146 Z" fill="#fef08a" stroke="#292018" stroke-width="2"/>
        <path d="M96 92 C96 70 144 70 144 92 L152 152 L88 152 Z" fill="url(#tvCrimson)" stroke="#292018" stroke-width="2"/>
        <circle cx="120" cy="70" r="14" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M24 148 Q120 128 216 148 L240 180 L0 180 Z" fill="#e2e8f0" opacity="0.85"/>
        <path d="M0 248 Q120 226 240 248 L240 360 L0 360 Z" fill="#86efac" stroke="#166534" stroke-width="2"/>
        <path d="M72 224 L120 202 L168 224 L190 250 L50 250 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <rect x="24" y="218" width="12" height="98" fill="#78350f"/><circle cx="30" cy="204" r="28" fill="#15803d" stroke="#292018" stroke-width="2"/>
        <circle cx="22" cy="196" r="4" fill="#ef4444"/><circle cx="38" cy="208" r="4" fill="#ef4444"/><circle cx="30" cy="190" r="4" fill="#ef4444"/>
        <rect x="204" y="218" width="12" height="98" fill="#78350f"/>
        <path d="M188 214 Q210 164 232 214 Z" fill="#f97316" stroke="#b91c1c" stroke-width="2"/>
        <path d="M58 238 Q76 232 90 252 L94 328 L54 328 Z" fill="#3b82f6" stroke="#1e293b" stroke-width="2"/>
        <circle cx="74" cy="222" r="12" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M150 252 Q164 232 182 238 L186 328 L146 328 Z" fill="#ec4899" stroke="#1e293b" stroke-width="2"/>
        <circle cx="166" cy="222" r="12" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M120 264 C120 264 106 254 106 244 C106 238 112 234 117 238 C119 240 120 242 120 242 C120 242 121 240 123 238 C128 234 134 238 134 244 C134 254 120 264 120 264 Z" fill="#e11d48" stroke="#fef08a" stroke-width="1.5"/>
      `),
      motif: "祝福の天使と太陽の下、花咲く楽園で心を通わせ合う二人の調和",
      keywordsUp: ["調和", "心からの選択", "良縁"],
      keywordsRev: ["迷い", "誘惑", "不一致"],
      upright: {
        rank: "大吉・調和",
        summary: "心がワクワクする方を選ぶことで、素晴らしい調和と相乗効果が生まれます。",
        study: "自分の好きな単元から始めて勢いをつけると、他教科まで楽しく進みます。",
        love: "思いが通じやすく、会話が弾む幸せな一日。素直な好意が響きます。",
        advice: "損得だけでなく「自分が本当に好きか・納得できるか」で選びましょう。"
      },
      reversed: {
        rank: "注意・決断保留",
        summary: "選択肢が多くて迷ったり、目先の楽しさに気を取られて集中が散りやすい日。",
        study: "スマホやゲームの誘惑をいったん置き、15分だけタイマーを回して集中を。",
        love: "言葉足らずからすれ違いやすい時。大事な約束ははっきり確認して。",
        advice: "焦って白黒つけず、本当に大切な1つを見極めてから決めましょう。"
      }
    },
    {
      id: 7, roman: "VII", nameJa: "戦車", nameEn: "THE CHARIOT",
      image: "./assets/card_07.jpg",
      motif: "星空の天蓋と白黒二頭のスフィンクスを御して前進する若き騎士",
      keywordsUp: ["突破力", "勝利", "全力前進"],
      keywordsRev: ["暴走", "空回り", "息切れ"],
      upright: {
        rank: "大吉・必勝",
        summary: "迷いを振り切り、一直線に目標へ向かう強い推進力で勝利を掴み取る時です！",
        study: "制限時間のあるテストや連続正解チャレンジで抜群の集中力を発揮します。",
        love: "積極的なアプローチや率直な行動が停滞を打ち破ります。",
        advice: "迷う暇があれば前へ進もう。今のあなたには駆け抜ける力があります。"
      },
      reversed: {
        rank: "注意・ブレーキ",
        summary: "勢いだけで進もうとして方向を見失ったり、焦りでミスが出やすい状態です。",
        study: "スピード重視でケアレスミスしがち。今日は速さより正確さを優先しよう。",
        love: "相手を置き去りにして急ぎすぎないように、歩幅を合わせる心がけを。",
        advice: "手綱を緩めすぎず、一度コースと目的地を確認してから発進しましょう。"
      }
    },
    {
      id: 8, roman: "VIII", nameJa: "力", nameEn: "STRENGTH",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyWarm)"/>
        <path d="M0 220 L58 176 L104 202 L168 164 L240 212 L240 360 L0 360 Z" fill="#93c5fd" opacity="0.55"/>
        <path d="M0 244 Q120 224 240 244 L240 360 L0 360 Z" fill="#86efac" stroke="#15803d" stroke-width="2"/>
        <path d="M90 54 C90 38 112 38 120 54 C128 70 150 70 150 54 C150 38 128 38 120 54 C112 70 90 70 90 54 Z" fill="none" stroke="url(#tvGold)" stroke-width="4"/>
        <circle cx="152" cy="252" r="46" fill="#d97706" stroke="#292018" stroke-width="2.5"/>
        <circle cx="152" cy="248" r="30" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
        <circle cx="141" cy="240" r="3.5" fill="#1e293b"/><circle cx="163" cy="240" r="3.5" fill="#1e293b"/>
        <path d="M144 258 Q152 266 160 258" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M74 136 Q102 124 114 168 L118 308 L54 308 L58 172 Z" fill="#ffffff" stroke="#292018" stroke-width="2.5"/>
        <circle cx="88" cy="114" r="16" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M72 104 Q88 90 104 104" fill="none" stroke="#15803d" stroke-width="4"/>
        <circle cx="78" cy="100" r="3.5" fill="#ef4444"/><circle cx="96" cy="100" r="3.5" fill="#ef4444"/>
        <path d="M104 174 L138 226 M96 190 L132 256" stroke="#fde6d2" stroke-width="7" stroke-linecap="round"/>
        <path d="M62 204 Q112 222 146 270" fill="none" stroke="#dc2626" stroke-width="5" stroke-dasharray="6 4"/>
      `),
      motif: "∞の光の下で激しい獅子を優しく抱き鎮める柔らかな内なる強さ",
      keywordsUp: ["粘り強さ", "優しさの強さ", "克己心"],
      keywordsRev: ["弱気", "疲れ", "感情の揺れ"],
      upright: {
        rank: "大吉・底力",
        summary: "力任せではなく、穏やかな忍耐と前向きな心で大きな課題を乗り越えられます。",
        study: "時間がかかる長文や計算問題も、諦めずに粘れば必ず解ききれます。",
        love: "相手の欠点も温かく受け止める余裕が、深い絆を生み出します。",
        advice: "焦らず穏やかに、コツコツ向き合い続ける自分の力を信じましょう。"
      },
      reversed: {
        rank: "小吉・休息を",
        summary: "気力や体力が少し消耗し、「どうせ無理かも」と弱気になりやすい時です。",
        study: "難しい応用はいったん休み、基礎の確認で気持ちを軽くしてから再開を。",
        love: "些細な一言に傷つきやすい日。無理に我慢せず正直な気持ちを大切に。",
        advice: "まずは自分をいたわり、しっかり眠ってエネルギーを回復させましょう。"
      }
    },
    {
      id: 9, roman: "IX", nameJa: "隠者", nameEn: "THE HERMIT",
      image: "./assets/card_09.jpg",
      motif: "雪山の頂で六芒星の黄金のランタンを掲げ、真実を探す孤独な賢者",
      keywordsUp: ["探求", "自己省察", "確かな知恵"],
      keywordsRev: ["孤立", "頑なさ", "迷走"],
      upright: {
        rank: "吉・真理",
        summary: "一人の時間を大切にして自分の内面を見つめることで、本当に進むべき道が照らされます。",
        study: "間違いの原因をじっくり分析したり、一人で深く考える勉強が最適です。",
        love: "派手な展開はなくとも、相手や自分の本心を静かに見極められる時。",
        advice: "人のペースに合わせすぎず、今の自分の感覚を静かに確かめましょう。"
      },
      reversed: {
        rank: "注意・視野を広げて",
        summary: "自分の殻に閉じこもりすぎて視野が狭くなったり、孤独感が増しやすいサイン。",
        study: "一人で悩んで進まない問題は、解説や先生・友人のヒントを頼ってみて。",
        love: "頑なな態度は誤解のもと。ちょっとした挨拶や笑顔を意識しましょう。",
        advice: "窓を開けて外の空気を吸い、信頼できる人に少し話を聞いてもらうと吉。"
      }
    },
    {
      id: 10, roman: "X", nameJa: "運命の輪", nameEn: "WHEEL OF FORTUNE",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyWarm)"/>
        <path d="M18 80 Q50 56 84 82 Q48 96 18 80 Z" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M156 80 Q190 56 222 82 Q190 96 156 80 Z" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M18 288 Q50 264 84 290 Q48 304 18 288 Z" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M156 288 Q190 264 222 290 Q190 304 156 288 Z" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="120" cy="184" r="68" fill="#fef08a" stroke="#b45309" stroke-width="4"/>
        <circle cx="120" cy="184" r="48" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>
        <circle cx="120" cy="184" r="24" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
        <g stroke="#78350f" stroke-width="3">
          <line x1="120" y1="116" x2="120" y2="252"/><line x1="52" y1="184" x2="188" y2="184"/>
          <line x1="72" y1="136" x2="168" y2="232"/><line x1="168" y1="136" x2="72" y2="232"/>
        </g>
        <path d="M104 116 L120 82 L136 116 Z" fill="#3b82f6" stroke="#1e293b" stroke-width="2"/>
        <path d="M168 238 Q196 200 184 156" fill="none" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
        <path d="M72 132 Q44 176 56 226" fill="none" stroke="#ca8a04" stroke-width="5" stroke-linecap="round"/>
      `),
      motif: "天上の雲間に回転し、巡り合わせの刻を告げる黄金の運命の車輪",
      keywordsUp: ["好機到来", "幸運な変化", "追い風"],
      keywordsRev: ["タイミングずれ", "停滞", "空回り"],
      upright: {
        rank: "大大吉・転機",
        summary: "状況が良い方向へ大きく回り始めます！偶然の出会いやチャンスを逃さず掴める日。",
        study: "ヤマを張った単元が的中したり、急にコツが掴めるなど嬉しい好転が起きそう。",
        love: "思いがけない会話のきっかけや良いタイミングが重なる幸運の兆し。",
        advice: "変化を恐れず波に乗ろう。直感で「今だ」と思ったらすぐ動くと吉です。"
      },
      reversed: {
        rank: "注意・時を待つ",
        summary: "予定がずれたりタイミングが合いにくい時。無理に流れに逆らわないのが賢明です。",
        study: "焦って新しい参考書に飛びつくより、今の教材の定着を優先しよう。",
        love: "返信のタイミングや予定が合わなくても気にしすぎないこと。すぐ流れは戻ります。",
        advice: "車輪が再び上向きに回るまで、静かに実力を蓄えて準備を整えましょう。"
      }
    },
    {
      id: 11, roman: "XI", nameJa: "正義", nameEn: "JUSTICE",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvPaper)"/>
        <rect x="20" y="30" width="26" height="300" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <rect x="194" y="30" width="26" height="300" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <rect x="46" y="42" width="148" height="220" fill="#581c87" opacity="0.88"/>
        <path d="M72 128 L168 128 L184 316 L56 316 Z" fill="url(#tvCrimson)" stroke="#292018" stroke-width="2.5"/>
        <path d="M84 128 L120 154 L156 128" fill="none" stroke="#15803d" stroke-width="10"/>
        <circle cx="120" cy="96" r="16" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <polygon points="98,84 106,66 120,76 134,66 142,84" fill="url(#tvGold)" stroke="#78350f" stroke-width="1.5"/>
        <line x1="68" y1="74" x2="68" y2="212" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>
        <polygon points="68,58 75,78 61,78" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
        <line x1="54" y1="184" x2="82" y2="184" stroke="url(#tvGold)" stroke-width="5"/>
        <line x1="176" y1="158" x2="176" y2="206" stroke="url(#tvGold)" stroke-width="3"/>
        <line x1="150" y1="172" x2="202" y2="172" stroke="url(#tvGold)" stroke-width="3"/>
        <path d="M150 172 L140 206 L160 206 Z" fill="none" stroke="#78350f" stroke-width="1.5"/>
        <path d="M202 172 L192 206 L212 206 Z" fill="none" stroke="#78350f" stroke-width="1.5"/>
        <path d="M138 206 Q150 218 162 206 Z" fill="url(#tvGold)"/>
        <path d="M190 206 Q202 218 214 206 Z" fill="url(#tvGold)"/>
      `),
      motif: "真理を断つ両刃の剣と公平に釣り合う黄金の天秤を掲げる守護者",
      keywordsUp: ["公平", "正しい判断", "努力の正当な報い"],
      keywordsRev: ["偏見", "不均衡", "判断ミス"],
      upright: {
        rank: "吉・正答",
        summary: "感情に流されず客観的・論理的に判断でき、これまでの努力に見合った正当な評価を得られます。",
        study: "計算の検算や選択肢の消去法など、論理的な見直しが満点へ導きます。",
        love: "誠実で嘘のない対話が二人の信頼を強固にします。",
        advice: "根拠や事実を一つずつ確かめ、公平な目線で堂々と決断しましょう。"
      },
      reversed: {
        rank: "注意・偏り解消",
        summary: "先入観や気分の偏りから、判断が少しアンバランスになりやすいサインです。",
        study: "好きな科目ばかりに偏らず、苦手な単元にも少しだけ時間を分けてみて。",
        love: "どちらか一方だけが我慢していないか、お互いの気持ちのバランスを見直して。",
        advice: "「本当に公平か？」と一歩引いて見直すことで、正しい釣り合いが戻ります。"
      }
    },
    {
      id: 12, roman: "XII", nameJa: "吊るされた男", nameEn: "THE HANGED MAN",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyWarm)"/>
        <rect x="28" y="42" width="184" height="18" rx="4" fill="#78350f" stroke="#292018" stroke-width="2"/>
        <rect x="112" y="42" width="16" height="270" fill="#78350f" stroke="#292018" stroke-width="2"/>
        <circle cx="46" cy="40" r="10" fill="#15803d"/><circle cx="196" cy="40" r="10" fill="#15803d"/>
        <line x1="120" y1="60" x2="120" y2="112" stroke="#b45309" stroke-width="4"/>
        <path d="M120 112 L106 164 L134 150" fill="none" stroke="#dc2626" stroke-width="11" stroke-linecap="round"/>
        <path d="M98 164 L142 164 L138 230 L102 230 Z" fill="#2563eb" stroke="#1e293b" stroke-width="2"/>
        <path d="M98 228 L120 250 L142 228" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>
        <circle cx="120" cy="264" r="24" fill="#fde047" opacity="0.55"/>
        <circle cx="120" cy="264" r="14" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
      `),
      motif: "芽吹く木から逆さに吊るされながら穏やかに光輪を放つ悟りの姿",
      keywordsUp: ["発想の転換", "忍耐の意味", "深い気づき"],
      keywordsRev: ["徒労感", "意地っ張り", "停滞"],
      upright: {
        rank: "吉・ひらめき",
        summary: "一見動けない状況も、視点を180度変えて見ることで驚くべき新しい理解へと繋がります。",
        study: "逆から考えたり、図や表に置き換えてみると難問の解法がパッと閃きます。",
        love: "相手の立場になって考え直すことで、優しさと深い理解が育ちます。",
        advice: "今は急いで結論を出さず、視点を変えてじっくり観察する時間にしましょう。"
      },
      reversed: {
        rank: "注意・視点解放",
        summary: "報われない努力にこだわって疲れたり、意味のない我慢を続けている状態かも。",
        study: "同じ箇所で20分悩むなら、いったん答えを見て仕組みを覚える方が効率的です。",
        love: "無理に相手の顔色をうかがいすぎず、自分の素直な気持ちも大切にして。",
        advice: "「やり方を変えてもいい」と自分を許すと、停滞していた流れが解けます。"
      }
    },
    {
      id: 13, roman: "XIII", nameJa: "死神", nameEn: "DEATH",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyWarm)"/>
        <rect x="44" y="164" width="26" height="92" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <rect x="170" y="164" width="26" height="92" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <path d="M78 256 A42 42 0 0 1 162 256 Z" fill="#fde047" stroke="#d97706" stroke-width="2"/>
        <path d="M0 256 L240 256 L240 360 L0 360 Z" fill="#86efac" stroke="#15803d" stroke-width="2"/>
        <path d="M0 292 Q120 278 240 292 L240 360 L0 360 Z" fill="#38bdf8" opacity="0.65"/>
        <ellipse cx="118" cy="222" rx="48" ry="26" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
        <circle cx="164" cy="194" r="14" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
        <rect x="100" y="156" width="32" height="54" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="116" cy="140" r="12" fill="#334155" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="76" y1="74" x2="76" y2="210" stroke="#475569" stroke-width="4"/>
        <rect x="76" y="76" width="66" height="44" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="109" cy="98" r="12" fill="none" stroke="#f8fafc" stroke-width="2.5"/>
        <circle cx="109" cy="98" r="4" fill="#fde047"/>
      `),
      motif: "白馬の騎士が進む彼方、二本の塔の間から昇る黄金の再生の朝日",
      keywordsUp: ["一新", "再生", "新章の始まり"],
      keywordsRev: ["変化への恐れ", "未練", "切り替え難"],
      upright: {
        rank: "転機・再生",
        summary: "古い習慣や迷いに一区切りがつき、澄み切った朝日のように新しいステージが始まります。",
        study: "これまでの苦手意識をすっきりリセットして、新しい勉強法へ切り替える好機。",
        love: "過去のわだかまりを手放すことで、清々しい新しい関係が芽生えます。",
        advice: "終わったことを引きずらず、昇り始める朝日の方へ顔を向けましょう。"
      },
      reversed: {
        rank: "小吉・背中押し",
        summary: "変わるべきだと頭ではわかっていても、慣れたやり方を手放せずに踏み留まっている状態。",
        study: "「いつも通り」を1つだけ見直してみると、停滞していた実力が動き出します。",
        love: "過去の記憶にとらわれすぎず、今の目の前の相手の姿を見てみて。",
        advice: "小さな整理整頓や机の片付けから始めると、心の切り替えも進みます。"
      }
    },
    {
      id: 14, roman: "XIV", nameJa: "節制", nameEn: "TEMPERANCE",
      image: "./assets/card_14.jpg",
      motif: "大地と水に片足ずつ置き、二つの聖杯の間で命の水を巡らせる大天使",
      keywordsUp: ["調和", "自然体", "着実な成長"],
      keywordsRev: ["アンバランス", "極端", "落ち着き不足"],
      upright: {
        rank: "大吉・調和",
        summary: "相反する要素が心地よく混ざり合い、無理のない穏やかなペースで着実に成長できます。",
        study: "暗記と演習、勉強と休息のバランスが最高に整い、知識がしっかり定着します。",
        love: "気負わない自然体のやり取りが心地よく、穏やかで温かな時間を過ごせます。",
        advice: "極端に走らず、中庸の心地よいリズムを保って取り組みましょう。"
      },
      reversed: {
        rank: "注意・リズム調整",
        summary: "頑張りすぎか休みすぎか、生活や気持ちのバランスが少し極端に傾きがちです。",
        study: "夜更かしや詰め込みすぎに注意。適度な休憩を挟む方が結果的に頭に入ります。",
        love: "感情の起伏が少し大きくなりやすい時。一呼吸おいてから返事をすると安心。",
        advice: "生活リズムと呼吸をゆっくり整え、無理のないペースに戻しましょう。"
      }
    },
    {
      id: 15, roman: "XV", nameJa: "悪魔", nameEn: "THE DEVIL",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyNight)"/>
        <rect x="64" y="218" width="112" height="114" fill="#334155" stroke="#64748b" stroke-width="2"/>
        <path d="M52 104 L92 140 L84 188 L42 152 Z" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <path d="M188 104 L148 140 L156 188 L198 152 Z" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <rect x="92" y="132" width="56" height="86" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
        <circle cx="120" cy="108" r="20" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
        <path d="M104 92 Q90 66 78 72 M136 92 Q150 66 162 72" fill="none" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
        <polygon points="120,66 125,80 140,80 128,88 132,102 120,94 108,102 112,88 100,80 115,80" fill="none" stroke="#fde047" stroke-width="2"/>
        <line x1="72" y1="138" x2="72" y2="210" stroke="#94a3b8" stroke-width="4"/>
        <path d="M72 96 Q88 118 72 136 Q56 118 72 96 Z" fill="#f97316" stroke="#fde047" stroke-width="2"/>
        <ellipse cx="86" cy="276" rx="20" ry="10" fill="none" stroke="#cbd5e1" stroke-width="3"/>
        <ellipse cx="120" cy="284" rx="20" ry="10" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="22 8"/>
        <ellipse cx="154" cy="276" rx="20" ry="10" fill="none" stroke="#cbd5e1" stroke-width="3"/>
      `),
      motif: "松明の炎と足元のゆるい鎖が示す「情熱の制御と執着からの解放」",
      keywordsUp: ["強い執着・情熱", "誘惑の試練", "本能"],
      keywordsRev: ["解放", "悪習慣克服", "目覚め"],
      upright: {
        rank: "注意・セルフ制御",
        summary: "目標への強い執念にもなりますが、目先の誘惑や「やめられない習慣」に縛られやすい暗示も。",
        study: "スマホや夜更かしなどの誘惑を遠ざけられれば、圧倒的な集中力に変わります！",
        love: "強い惹かれ合いがある一方、相手への執着や独占欲が過ぎないよう注意を。",
        advice: "鎖は実はゆるくいつでも外せます。「今はこれをやる」と自分で手綱を握りましょう。"
      },
      reversed: {
        rank: "吉・解放",
        summary: "自分を縛っていた悪い習慣や思い込みから解き放たれ、スッキリと前へ進めるサイン！",
        study: "ダラダラ癖を断ち切り、気持ちよく学習習慣を取り戻せる転機です。",
        love: "気を使いすぎたり振り回される関係から離れ、自分らしさを取り戻せます。",
        advice: "不要なこだわりを手放した先にある、軽やかな自由を味わいましょう。"
      }
    },
    {
      id: 16, roman: "XVI", nameJa: "塔", nameEn: "THE TOWER",
      image: "./assets/card_16.jpg",
      motif: "暗雲を裂く黄金の稲妻が古い石塔の冠を打ち砕き、真実が露わになる瞬間",
      keywordsUp: ["電撃的発見", "固定観念の打破", "急展開"],
      keywordsRev: ["衝撃の緩和", "小さな気づき", "改革の予兆"],
      upright: {
        rank: "転機・衝撃の気づき",
        summary: "これまで信じていた前提が覆るような驚きや、核心を突く「ハッとする発見」が訪れます。",
        study: "勘違いして覚えていたルールに気づける大チャンス！一度壊すことで正しく積み直せます。",
        love: "予想外のハプニングから、かえって隠し事のない本音が見えてきそう。",
        advice: "驚きを恐れず「間違いに気づけてラッキー」と前向きに受け止めましょう。"
      },
      reversed: {
        rank: "小吉・事前修正",
        summary: "大きなトラブルになる前に小さな違和感に気づき、早めに軌道修正できる暗示です。",
        study: "本番テストの前に弱点が見つかりそう。今のうちに基礎を補強しておけば万全！",
        love: "すれ違いが大きくなりそうな気配を察知し、穏やかに話し合えます。",
        advice: "見直すべき箇所に早く気づけたことを強みに変えて整えましょう。"
      }
    },
    {
      id: 17, roman: "XVII", nameJa: "星", nameEn: "THE STAR",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyNight)"/>
        <polygon points="120,38 130,84 176,94 130,104 120,150 110,104 64,94 110,84" fill="#fde047"/>
        <polygon points="120,56 126,88 158,94 126,100 120,132 114,100 82,94 114,88" fill="#fef9c3" transform="rotate(45 120 94)"/>
        <circle cx="48" cy="54" r="5" fill="#fef08a"/><circle cx="192" cy="54" r="5" fill="#fef08a"/>
        <circle cx="34" cy="112" r="4" fill="#bae6fd"/><circle cx="206" cy="112" r="4" fill="#bae6fd"/>
        <circle cx="62" cy="154" r="4" fill="#fef08a"/><circle cx="178" cy="154" r="4" fill="#fef08a"/>
        <circle cx="120" cy="176" r="4" fill="#bae6fd"/>
        <path d="M0 248 Q120 226 240 248 L240 360 L0 360 Z" fill="#15803d" opacity="0.72"/>
        <path d="M0 282 Q120 264 240 282 L240 360 L0 360 Z" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
        <path d="M18 308 Q64 298 112 310 Q162 322 222 308" fill="none" stroke="#bae6fd" stroke-width="3"/>
        <path d="M104 202 C114 196 132 214 132 246 L108 266 L88 242 Z" fill="#fef3c7" stroke="#292018" stroke-width="2"/>
        <circle cx="110" cy="190" r="11" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M76 226 L94 236 L88 250 L70 240 Z" fill="#d97706"/>
        <path d="M132 226 L150 236 L144 250 L126 240 Z" fill="#d97706"/>
        <path d="M74 244 Q70 264 66 284" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round"/>
        <path d="M148 244 Q158 262 168 278" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round"/>
      `),
      motif: "夜空でひときわ輝く八芒星と七つの星の下、澄んだ水を注ぐ希望の女神",
      keywordsUp: ["希望", "インスピレーション", "純粋な願い"],
      keywordsRev: ["理想とのギャップ", "気落ち", "自信不足"],
      upright: {
        rank: "大吉・希望",
        summary: "澄んだ夜空に輝く星のように、明るい見通しと素晴らしい閃きがあなたを導きます。",
        study: "志望校や将来の夢をイメージして学ぶことで、吸収力とやる気が大きく高まります。",
        love: "清々しく理想的なつながりが育つ時。素直な憧れや優しい言葉が吉。",
        advice: "高い目標を掲げて大丈夫。今の願いはまっすぐ未来へ届いています。"
      },
      reversed: {
        rank: "小吉・小さな光",
        summary: "理想が高すぎて「自分にはまだ無理かも」と少し気落ちしやすいタイミングです。",
        study: "いきなり大きな目標に挑まず、今日できる小さな1ステップに目を向けてみよう。",
        love: "相手に過度な理想を求めすぎず、目の前にある優しさに気づくと心が温まります。",
        advice: "雲の向こうでも星は消えていません。小さな達成を1つ祝ってあげましょう。"
      }
    },
    {
      id: 18, roman: "XVIII", nameJa: "月", nameEn: "THE MOON",
      image: "./assets/card_18.jpg",
      motif: "神秘の満月が二本の塔と池を照らし、直感と未知の道を示す幻想の夜",
      keywordsUp: ["直感", "想像力", "慎重な確認"],
      keywordsRev: ["霧が晴れる", "不安解消", "真相判明"],
      upright: {
        rank: "吉・直感と慎重",
        summary: "霧の中を照らす月光のように、繊細な感受性と直感が働く一方、見落としには注意が必要な日。",
        study: "引っ掛け問題や符号のミスに注意！慎重な見直しさえすれば直感も味方します。",
        love: "相手の気持ちを深読みしすぎて不安にならないよう、優しい事実確認を。",
        advice: "曖昧なまま思い込まず、一つずつ確かな足場を確認しながら進みましょう。"
      },
      reversed: {
        rank: "吉・霧晴れる",
        summary: "モヤモヤしていた不安や誤解の霧が少しずつ晴れ、正しい道筋が見えてきます！",
        study: "曖昧だった単元の理解がクリアになり、「そういうことか！」とスッキリします。",
        love: "誤解が解けたり、隠れていた安心材料が見つかってホッとできる日。",
        advice: "夜明けはもうすぐそこ。不安の正体がわかれば落ち着いて対処できます。"
      }
    },
    {
      id: 19, roman: "XIX", nameJa: "太陽", nameEn: "THE SUN",
      image: "./assets/card_19.jpg",
      motif: "石塀に咲くひまわりを照らし、真っ直ぐで力強い光を放つ黄金の大太陽",
      keywordsUp: ["大成功", "純粋な喜び", "輝く活力"],
      keywordsRev: ["小休止", "焦り", "過信に注意"],
      upright: {
        rank: "大大吉",
        summary: "曇りのない太陽がすべてを照らすように、エネルギー・笑顔・達成感に満ちた最高の一日！",
        study: "どんな教科やゲームでも明るい集中力でベストを尽くせ、好結果が期待できます。",
        love: "オープンで太陽のような明るさが周囲を幸せにします。楽しいお誘いも吉。",
        advice: "迷いなく胸を張って輝こう。あなたの前向きさが良い運気をさらに広げます！"
      },
      reversed: {
        rank: "吉・穏やかな光",
        summary: "太陽の温かさはあるものの、少し疲れが出て輝きが控えめになっているサイン。",
        study: "ハイペースで飛ばしすぎず、水分や休憩を取ってから次のセットへ進むと好調維持。",
        love: "「分かってくれているはず」と過信せず、一言の思いやりを添えるとさらに良好。",
        advice: "無理して100点を目指さなくても、7〜8割の着実な積み重ねで十分光っています。"
      }
    },
    {
      id: 20, roman: "XX", nameJa: "審判", nameEn: "JUDGEMENT",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyWarm)"/>
        <path d="M18 96 Q70 64 120 88 Q170 64 222 96 L204 124 Q120 106 36 124 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
        <path d="M52 72 Q96 48 118 82 Q120 44 122 82 Q144 48 188 72 L162 114 L78 114 Z" fill="#f87171" stroke="#292018" stroke-width="2"/>
        <circle cx="120" cy="64" r="16" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M98 84 L142 84 L138 142 L102 142 Z" fill="#bfdbfe" stroke="#1e293b" stroke-width="2"/>
        <polygon points="120,104 134,196 106,196" fill="url(#tvGold)" stroke="#78350f" stroke-width="2"/>
        <rect x="98" y="156" width="44" height="32" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
        <line x1="120" y1="156" x2="120" y2="188" stroke="#dc2626" stroke-width="5"/>
        <line x1="98" y1="172" x2="142" y2="172" stroke="#dc2626" stroke-width="5"/>
        <g stroke="#fde047" stroke-width="2" opacity="0.8">
          <line x1="120" y1="196" x2="72" y2="262"/><line x1="120" y1="196" x2="120" y2="268"/><line x1="120" y1="196" x2="168" y2="262"/>
        </g>
        <path d="M0 264 L78 232 L134 252 L192 228 L240 254 L240 360 L0 360 Z" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
        <path d="M0 288 Q120 272 240 288 L240 360 L0 360 Z" fill="#3b82f6" opacity="0.78"/>
        <path d="M34 316 Q120 302 206 316" fill="none" stroke="#dbeafe" stroke-width="3"/>
      `),
      motif: "雲間から鳴り響く黄金のラッパが眠っていた可能性を呼び覚ます再生の時",
      keywordsUp: ["覚醒", "再挑戦の成功", "吉報"],
      keywordsRev: ["決断の先延ばし", "後悔", "自信不足"],
      upright: {
        rank: "大吉・復活",
        summary: "これまでの努力が実を結び、忘れていた知識の閃きや嬉しい再評価・吉報が舞い込みます！",
        study: "以前つまずいた単元に再挑戦すると「あれ、解ける！」という嬉しい復活の手応えが。",
        love: "距離があった人との縁が再び温まったり、素直な言葉が響き合う好機。",
        advice: "過去の自分に感謝しつつ、新しいステージへの呼び声に自信を持って応えましょう。"
      },
      reversed: {
        rank: "注意・決断の勇気",
        summary: "過去の失敗を後悔して立ち止まったり、「どうしよう」と決断を先送りしがちな時。",
        study: "できなかった問題を引きずるより、今できる1問を解き直すことで流れが変わります。",
        love: "迷ってタイミングを逃さないよう、小さな一言だけでも伝えてみて。",
        advice: "過ぎた後悔よりも「これからどうするか」に意識を向け直しましょう。"
      }
    },
    {
      id: 21, roman: "XXI", nameJa: "世界", nameEn: "THE WORLD",
      image: null,
      fallbackSvg: wrapSvg(`
        <rect width="240" height="360" fill="url(#tvSkyWarm)"/>
        <circle cx="44" cy="56" r="24" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="196" cy="56" r="24" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="44" cy="304" r="24" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="196" cy="304" r="24" fill="#fef3c7" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="44" cy="56" r="10" fill="#93c5fd"/><circle cx="196" cy="56" r="10" fill="#fde047"/>
        <circle cx="44" cy="304" r="10" fill="#f59e0b"/><circle cx="196" cy="304" r="10" fill="#fb923c"/>
        <ellipse cx="120" cy="180" rx="66" ry="102" fill="none" stroke="#15803d" stroke-width="16" stroke-dasharray="14 6"/>
        <ellipse cx="120" cy="180" rx="66" ry="102" fill="none" stroke="url(#tvGold)" stroke-width="3"/>
        <path d="M98 76 Q120 92 142 76" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
        <path d="M98 284 Q120 268 142 284" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
        <path d="M120 116 L132 162 L114 214" fill="none" stroke="#fde6d2" stroke-width="12" stroke-linecap="round"/>
        <circle cx="120" cy="108" r="12" fill="#fde6d2" stroke="#292018" stroke-width="2"/>
        <path d="M92 152 Q120 184 148 158 Q138 206 102 198 Z" fill="#9333ea" stroke="#581c87" stroke-width="2"/>
        <line x1="84" y1="132" x2="104" y2="152" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="156" y1="132" x2="136" y2="152" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
      `),
      motif: "四方の守護者が祝福し、完成の月桂樹リースの中で舞う永遠の調和",
      keywordsUp: ["大成就", "完成", "完全なる調和"],
      keywordsRev: ["あと一歩", "未完成", "仕上げの時"],
      upright: {
        rank: "大大吉・完成",
        summary: "一つの大きな目標や学びが見事に完成し、最高の達成感と祝福に包まれる吉兆です！",
        study: "総合テストやまとめ問題でこれまで積み上げたすべてが繋がり、大きな手応えを掴めます。",
        love: "お互いをありのまま尊重し合える、満ち足りた理想の関係が実ります。",
        advice: "ここまで頑張った自分を誇り、さらなる新しい世界の扉を晴れやかに開きましょう！"
      },
      reversed: {
        rank: "吉・あとひと押し",
        summary: "ゴールは目の前まで来ていますが、最後の仕上げがもう少し残っている状態です。",
        study: "「だいたい分かった」で止めず、最後の確認問題まで解き切れば完璧な完成になります！",
        love: "あと一言の素直な言葉があれば、二人の思いがしっかり噛み合います。",
        advice: "焦らず丁寧にあとひと手間だけ加えることで、見事な完成を迎えられます。"
      }
    }
  ];

  window.TAROT_DECK = CARDS;
})();
