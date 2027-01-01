/**
 * 全5教科（国語・社会・数学・理科・英語）単元＆レベルカタログ
 * 共通ポータルUI（shared/subject-portal.js）および共通AI出題・保存クイズ（shared/ai-quiz.html）が参照する。
 */
(function () {
  const CATALOG = {
    japanese: {
      subjectName: "国語",
      badge: "Japanese / 国語",
      title: "国語トレーニング",
      subtitle: "学習単元・レベル・出題元（内蔵問題 / Gemini AI生成）を選んで始めましょう。",
      units: [
        {
          id: "kojiseigo",
          name: "故事成語 意味チェック",
          icon: "📜",
          tag: "3択・全120問＋AI",
          tagStyle: "green",
          desc: "有名な故事成語120語の意味・由来・使い方を3択で確認。AI生成問題と保存問題バンクでの演習も可能です。",
          href: "./koji-seigo.html",
          levels: [
            { value: "all", label: "全レベル混合", desc: "全120語からランダム" },
            { value: "1", label: "初級", desc: "中学必修の基本語" },
            { value: "2", label: "中級", desc: "よく出る故事成語" },
            { value: "3", label: "上級", desc: "高校入試・漢文重要語" }
          ],
          counts: ["10", "20", "30", "all"]
        },
        {
          id: "kanbun",
          name: "漢文ステップアップ",
          icon: "漢",
          tag: "L1〜5 全150問＋AI",
          tagStyle: "",
          desc: "レ点・一二点・上下点の返り点から置き字・再読文字（未・将・当・須・猶・宜）、重要句法まで5段階で習得。",
          href: "./kanbun.html",
          levels: [
            { value: "1", label: "Lv.1 訓読のきほん", desc: "レ点・一二点" },
            { value: "2", label: "Lv.2 置き字と送り仮名", desc: "於・而・之・矣など" },
            { value: "3", label: "Lv.3 再読文字", desc: "未・将・当・須など" },
            { value: "4", label: "Lv.4 否定・疑問・反語", desc: "基本句法" },
            { value: "5", label: "Lv.5 高校初期の句法", desc: "使役・受身・比較" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "kobun",
          name: "古文・助動詞・長文読解",
          icon: "⛩️",
          tag: "L1〜6 全320問＋AI",
          tagStyle: "green",
          desc: "歴史的仮名遣いから係り結び、助動詞28種完全理解、名作古文の長文読解20作品まで段階的に学べます。",
          href: "./kobun.html",
          levels: [
            { value: "1", label: "Lv.1 仮名遣いと音便", desc: "古文の読み方" },
            { value: "2", label: "Lv.2 重要古語・敬語", desc: "高校基本単語" },
            { value: "3", label: "Lv.3 係り結びの法則", desc: "ぞなむやかの活用" },
            { value: "4", label: "Lv.4 助動詞完全理解", desc: "接続・意味・活用" },
            { value: "5", label: "Lv.5 総合＆入試基礎", desc: "主語補いと和歌" },
            { value: "6", label: "Lv.6 長文読解20作", desc: "実戦読解演習" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "kanjiWrite",
          name: "漢字検定対策（9級〜2級）",
          icon: "🏯",
          tag: "9級〜2級 全5分野＋AI",
          tagStyle: "",
          desc: "漢検9級〜2級に対応。手書き書き取り（600問）に加え、各級ごとの漢字の読み・部首・類義語/対義語・四字熟語（計2,000問）やGemini AI出題に対応。",
          href: "./kanken.html",
          levels: [
            { value: "9", label: "漢検9級", desc: "小学校2年修了レベル" },
            { value: "8", label: "漢検8級", desc: "小学校3年修了レベル" },
            { value: "7", label: "漢検7級", desc: "小学校4年修了レベル" },
            { value: "6", label: "漢検6級", desc: "小学校5年修了レベル" },
            { value: "5", label: "漢検5級", desc: "小学校6年修了レベル" },
            { value: "4", label: "漢検4級", desc: "中学校前半レベル" },
            { value: "3", label: "漢検3級", desc: "中学校卒業レベル" },
            { value: "pre2", label: "漢検準2級", desc: "高校在学レベル" },
            { value: "2", label: "漢検2級", desc: "高校卒業・常用漢字" }
          ],
          parts: [
            { value: "write", label: "🖌️ 手書き漢字書き取り", desc: "ペン・指で書いてAI認識（各級50〜100問）", href: "./kanji-write.html" },
            { value: "reading", label: "📖 漢字の読み", desc: "音読み・訓読み 入力／4択（各級50問）" },
            { value: "radical", label: "🧩 漢字の部首", desc: "部首名・働き4択（各級50問）" },
            { value: "synant", label: "🔄 類義語・対義語", desc: "語彙のつながり4択（各級50問）" },
            { value: "yoji", label: "🀄 四字熟語", desc: "穴埋め・意味4択（各級50問）" }
          ],
          counts: ["10", "15", "30", "all"]
        }
      ]
    },

    social: {
      subjectName: "社会",
      badge: "Social Studies / 社会",
      title: "社会トレーニング",
      subtitle: "地理・歴史の単元とレベル、内蔵問題／AI新規出題＆保存モードを選んでスタートしましょう。",
      units: [
        {
          id: "mapQuiz",
          name: "日本地図・都道府県クイズ",
          icon: "🗾",
          tag: "47都道府県・難関18自治体",
          tagStyle: "",
          desc: "地図をクリックして都道府県名・県庁所在地を回答（2回ミスでフラッシュ）。モードを選んでそのまま挑戦できます。",
          href: "../Geography/map-quiz.html",
          hideSource: true,
          hideCount: true,
          levels: [
            { value: "prefecture", label: "都道府県名", desc: "全47都道府県を地図から選ぶ" },
            { value: "capital", label: "県庁所在地", desc: "都道府県名と異なる庁所在地も" },
            { value: "hard18", label: "難関18自治体", desc: "県名と庁所在地が異なる18件" }
          ],
          paramNameLevel: "mode",
          counts: ["all"]
        },
        {
          id: "japanGeo",
          name: "日本地理ステップ演習",
          icon: "⛰️",
          tag: "L1〜5 全150問＋AI",
          tagStyle: "green",
          desc: "地形・気候（雨温図）・農林水産業・工業・暮らしと文化まで日本の地理を基礎から5段階で学びます。",
          href: "../Geography/japan-geo.html",
          levels: [
            { value: "1", label: "Lv.1 日本の地形と自然", desc: "山脈・川・平野・海流" },
            { value: "2", label: "Lv.2 気候と雨温図", desc: "6つの気候区分" },
            { value: "3", label: "Lv.3 農林水産業・資源", desc: "産地と特色" },
            { value: "4", label: "Lv.4 工業・交通・地域", desc: "工業地帯と交通網" },
            { value: "5", label: "Lv.5 暮らしと総合対策", desc: "地方の課題と入試演習" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "worldGeo",
          name: "世界地理ステップ演習",
          icon: "🌍",
          tag: "L1〜5 全150問＋AI",
          tagStyle: "",
          desc: "地球の姿・世界の気候帯・アジア/ヨーロッパ/アフリカ/アメリカ各州の特徴まで基礎から学習。",
          href: "../Geography/world-geo.html",
          levels: [
            { value: "1", label: "Lv.1 地球と緯度・経度", desc: "大陸・海洋・時差" },
            { value: "2", label: "Lv.2 世界の気候と雨温図", desc: "5つの気候帯と暮らし" },
            { value: "3", label: "Lv.3 アジア・オセアニア", desc: "人口・産業・宗教" },
            { value: "4", label: "Lv.4 欧州・アフリカ・米州", desc: "EU・農業・資源" },
            { value: "5", label: "Lv.5 総合＆比較演習", desc: "データ読解と入試" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "japanHistory",
          name: "日本史（解説＋パズル）",
          icon: "🏯",
          tag: "L1〜6 全180問＋AI",
          tagStyle: "green",
          desc: "各時代のストーリー解説パネルで流れを掴み、180問の3択演習や時代順並べ替えパズルに挑戦。",
          href: "../history/japan-history.html",
          levels: [
            { value: "1", label: "Lv.1 原始〜飛鳥・奈良", desc: "土器・聖徳太子・律令" },
            { value: "2", label: "Lv.2 平安〜鎌倉", desc: "摂関・武士政権" },
            { value: "3", label: "Lv.3 室町〜安土桃山", desc: "一揆・戦国・天下統一" },
            { value: "4", label: "Lv.4 江戸時代", desc: "鎖国・三大改革" },
            { value: "5", label: "Lv.5 明治〜大正", desc: "開国・維新・護憲運動" },
            { value: "6", label: "Lv.6 昭和〜現代・総合", desc: "戦後復興と現代日本" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "worldHistory",
          name: "世界史（解説＋パズル）",
          icon: "🏛️",
          tag: "L1〜6 全180問＋AI",
          tagStyle: "",
          desc: "古代文明から近現代・冷戦まで各時代の解説付きで世界史の流れを習得。AIによる新作問題生成も可。",
          href: "../history/world-history.html",
          levels: [
            { value: "1", label: "Lv.1 古代文明とギリシャ", desc: "四大文明・ローマ" },
            { value: "2", label: "Lv.2 イスラームと中世欧州", desc: "十字軍・封建社会" },
            { value: "3", label: "Lv.3 大航海・宗教改革", desc: "ルネサンス・アジア帝国" },
            { value: "4", label: "Lv.4 市民革命と産業革命", desc: "近代国家の誕生" },
            { value: "5", label: "Lv.5 帝国主義と二つの大戦", desc: "世界恐慌・戦間期" },
            { value: "6", label: "Lv.6 冷戦〜現代・総合", desc: "国際連合と現代世界" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "civics",
          name: "公共（公民）分野別ステップ演習",
          icon: "⚖️",
          tag: "6分野 全180問＋暗記カード＆AI",
          tagStyle: "green",
          desc: "現代社会・憲法と人権・日本の政治・経済・国際社会・公共の選択の6分野を要点まとめ＋暗記カード＋180問演習で基礎定着。",
          href: "./civics.html",
          levels: [
            { value: "1", label: "分野1：現代社会と課題", desc: "少子高齢化・情報・SDGs" },
            { value: "2", label: "分野2：憲法と人権", desc: "3原則・自由権・社会権" },
            { value: "3", label: "分野3：日本の政治", desc: "三権分立・選挙・地方自治" },
            { value: "4", label: "分野4：経済のしくみ", desc: "市場・金融・財政・労働" },
            { value: "5", label: "分野5：国際社会", desc: "国連・安保・為替・環境" },
            { value: "6", label: "分野6：公共の選択・総合", desc: "倫理・契約・用語総まとめ" }
          ],
          counts: ["10", "15", "20", "all"]
        }
      ]
    },

    math: {
      subjectName: "数学",
      badge: "Mathematics / 数学・算数",
      title: "数学・算数トレーニング",
      subtitle: "単元・レベル・出題形式（内蔵問題＋シミュレーター / Gemini AI新規出題＆保存）を選んで始めましょう。",
      units: [
        {
          id: "trumpMath",
          name: "トランプ正負の計算ドリル",
          icon: "🃏",
          tag: "四則計算・トランプ",
          tagStyle: "",
          desc: "黒を＋、赤を−に見立てたトランプカードと引き算→足し算変換ボタンで正負の計算を直感的に練習。",
          href: "./trump-math.html",
          hideSource: true,
          levels: [
            { value: "addsub", label: "たし算・ひき算", desc: "正負の基礎計算" },
            { value: "muldiv", label: "かけ算・わり算", desc: "符号のルール" },
            { value: "mix", label: "四則混合", desc: "カッコ・累乗含む" }
          ],
          counts: ["5", "10", "20"]
        },
        {
          id: "algebra",
          name: "文字式（基礎〜証明）",
          icon: "🔤",
          tag: "L1〜6 全140問＋AI",
          tagStyle: "green",
          desc: "×÷の省略や負の代入から1次方程式（計算／文章題）・連立方程式、展開と因数分解（たすき掛け）、2nによる証明・対称式まで。",
          href: "./algebra.html",
          levels: [
            { value: "1", label: "Lv.1 文字式のきほん", desc: "×÷省略・数量表現" },
            { value: "2", label: "Lv.2 代入・1次式計算", desc: "同類項・通分" },
            { value: "3a", label: "Lv.3A 方程式・等式変形（計算）", desc: "移項・分数・比例式・公式変形" },
            { value: "3b", label: "Lv.3B 1次方程式の文章題", desc: "過不足・速さ・食塩水・割合" },
            { value: "4", label: "Lv.4 多項式と連立", desc: "乗除・加減代入法" },
            { value: "5", label: "Lv.5 展開と因数分解", desc: "乗法公式・たすき掛け" },
            { value: "6", label: "Lv.6 証明・対称式・√", desc: "2nの証明・有理化" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "equations",
          name: "方程式と不等式（手書き演習）",
          icon: "⚖️",
          tag: "L1〜8 全170問＋手書き＆AI",
          tagStyle: "",
          desc: "等式の性質・移項・両辺にx・カッコ・小数分数比例式に加え、不等式の基礎（負の数で向き逆転）・発展（連立・整数解）・方程式と不等式の文章題までスモールステップ＆手書き認識で習得。",
          href: "./equations.html",
          levels: [
            { value: "1", label: "Lv.1 等式の性質（超きほん）", desc: "移項1回・割る・掛ける" },
            { value: "2", label: "Lv.2 移項して計算（ax＋b＝c）", desc: "移項→計算→割るの3段階" },
            { value: "3", label: "Lv.3 両辺に x がある方程式", desc: "文字は左・数字は右へ移項" },
            { value: "4", label: "Lv.4 カッコのある方程式", desc: "分配法則・負のカッコ" },
            { value: "5", label: "Lv.5 小数・分数・比例式", desc: "10倍・分母払い・分数解" },
            { value: "6", label: "Lv.6 不等式の基礎", desc: "移項・負の数で向き逆転" },
            { value: "7", label: "Lv.7 不等式の発展問題", desc: "両辺x・カッコ・連立・整数解" },
            { value: "8", label: "Lv.8 方程式・不等式の文章題", desc: "立式→整理→最大最小の解答" }
          ],
          counts: ["5", "10", "15", "all"]
        },
        {
          id: "functions",
          name: "1次関数・2次関数",
          icon: "📉",
          tag: "L1〜6 全120問＋AI",
          tagStyle: "",
          desc: "比例・反比例から1次関数の傾き切片・交点応用、放物線 y=ax²、平方完成・最大最小・2次不等式まで。",
          href: "./functions.html",
          levels: [
            { value: "1", label: "Lv.1 比例〜1次関数", desc: "座標・傾きと切片" },
            { value: "2", label: "Lv.2 直線の式・変域", desc: "2点決定・平行垂直" },
            { value: "3", label: "Lv.3 交点と関数応用", desc: "面積・動点・速さ" },
            { value: "4", label: "Lv.4 2次関数 y＝ax²", desc: "変化割合・0またぐ変域" },
            { value: "5", label: "Lv.5 平方完成と頂点", desc: "高校2次・平行移動" },
            { value: "6", label: "Lv.6 最大最小・D・不等式", desc: "定義域・判別式" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "circleTheorems",
          name: "円の定理ビジュアル＆演習",
          icon: "📐",
          tag: "図解アニメ＋64問＋AI",
          tagStyle: "green",
          desc: "円周角の定理・内接四角形の外角・接弦定理を動く図解で確認し、練習問題に挑戦できます。",
          href: "./circle-theorems/index.html",
          levels: [
            { value: "inscribed", label: "円周角の定理", desc: "中心角と円周角" },
            { value: "cyclic", label: "内接四角形と外角", desc: "対角の和180°" },
            { value: "tangent", label: "接弦定理", desc: "接線と弦の角" },
            { value: "mixed", label: "3定理ミックス総合", desc: "実戦角度計算" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "proofs",
          name: "論理的思考・証明（合同・背理法・帰納法）",
          icon: "⚖️",
          tag: "3ステップ×L1〜5 全175問＋AI",
          tagStyle: "",
          desc: "①三角形の合同・相似（通常15＋後半40%段階証明10・各L1〜5）→②背理法・対偶法→③数学的帰納法を段階演習。",
          href: "./proofs.html",
          levels: [
            { value: "step1", label: "ステップ1：基礎の論理（合同・相似）", desc: "L1〜5 各25問（後半40%ステップ証明）" },
            { value: "step2", label: "ステップ2：間接的な論理（背理法・対偶法）", desc: "一時的な仮定・矛盾・対偶（L1〜5）" },
            { value: "step3", label: "ステップ3：無限を扱う論理（数学的帰納法）", desc: "ドミノ倒し n=1 と k→k+1（L1〜5）" }
          ],
          counts: ["5", "10", "15", "25", "all"]
        },
        {
          id: "trigonometry",
          name: "三角比（sin/cos/tan）",
          icon: "📏",
          tag: "L1〜6 全150問＋AI",
          tagStyle: "",
          desc: "直角三角形の比と分数表示から相互関係、鈍角180°−θ、正弦定理・余弦定理、三角形の面積まで。",
          href: "./trigonometry.html",
          levels: [
            { value: "1", label: "Lv.1 直角三角形と比", desc: "分数で見るsin/cos/tan" },
            { value: "2", label: "Lv.2 30°/45°/60°と測量", desc: "有名角と高さ計算" },
            { value: "3", label: "Lv.3 相互関係と90°−θ", desc: "sin²+cos²=1" },
            { value: "4", label: "Lv.4 鈍角への拡張", desc: "単位円と180°−θ" },
            { value: "5", label: "Lv.5 正弦・余弦定理", desc: "外接円と3辺" },
            { value: "6", label: "Lv.6 面積・総合応用", desc: "三角形面積と方程式" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "sequences",
          name: "数列（等差・等比・Σ）",
          icon: "🔢",
          tag: "L1〜6 全150問＋AI",
          tagStyle: "green",
          desc: "規則発見から等差・等比数列の一般項と和、Σ計算、階差数列・部分分数・漸化式まで6段階で学習。",
          href: "./sequences.html",
          levels: [
            { value: "1", label: "Lv.1 等差数列", desc: "初項・公差・和" },
            { value: "2", label: "Lv.2 等比数列", desc: "公比・和の公式" },
            { value: "3", label: "Lv.3 Σ（シグマ）計算", desc: "k・k²・展開" },
            { value: "4", label: "Lv.4 階差・和と一般項", desc: "n≧2の確認" },
            { value: "5", label: "Lv.5 特殊な和", desc: "部分分数・等差×等比" },
            { value: "6", label: "Lv.6 漸化式入門", desc: "特性方程式と一般項" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "sets",
          name: "集合と命題",
          icon: "⭕",
          tag: "L1〜6 全120問＋AI",
          tagStyle: "",
          desc: "∈・⊂とベン図、ド・モルガン、要素の個数、反例と否定、必要・十分条件、対偶と背理法まで。",
          href: "./sets.html",
          levels: [
            { value: "1", label: "Lv.1 集合のきほん", desc: "∈・⊂・∩・∪" },
            { value: "2", label: "Lv.2 補集合・ドモルガン", desc: "バー反転" },
            { value: "3", label: "Lv.3 要素の個数", desc: "ベン図・倍数" },
            { value: "4", label: "Lv.4 命題の真偽・否定", desc: "反例・すべて/ある" },
            { value: "5", label: "Lv.5 必要・十分条件", desc: "矢印の出入り判定" },
            { value: "6", label: "Lv.6 対偶と背理法", desc: "証明の王道" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "probability",
          name: "場合の数と確率",
          icon: "🎲",
          tag: "L1〜6 全120問＋AI",
          tagStyle: "green",
          desc: "樹形図と和積の法則、順列P・組合せCの使い分け、重複組合せ、余事象、反復試行、条件付き確率。",
          href: "./probability.html",
          levels: [
            { value: "1", label: "Lv.1 和・積の法則", desc: "樹形図と数え上げ" },
            { value: "2", label: "Lv.2 順列 P と組合せ C", desc: "並べる vs 選ぶ" },
            { value: "3", label: "Lv.3 応用場合の数", desc: "円順列・同じもの" },
            { value: "4", label: "Lv.4 確率のきほん", desc: "サイコロ・くじ" },
            { value: "5", label: "Lv.5 余事象・反復試行", desc: "少なくとも・nCk" },
            { value: "6", label: "Lv.6 条件付き確率", desc: "原因の確率" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "expLog",
          name: "指数・対数",
          icon: "📈",
          tag: "L1〜6 全120問＋AI",
          tagStyle: "",
          desc: "0乗・マイナス乗・分数乗から指数方程式/不等式、logの定義、底の変換、常用対数による桁数判定まで。",
          href: "./exp-log.html",
          levels: [
            { value: "1", label: "Lv.1 指数法則の拡張", desc: "0乗・負乗・分数乗" },
            { value: "2", label: "Lv.2 指数関数と方程式", desc: "底＞1 と 0＜a＜1" },
            { value: "3", label: "Lv.3 対数 log のきほん", desc: "a^p=M ⇔ log_a M=p" },
            { value: "4", label: "Lv.4 対数の計算・底変換", desc: "和差と係数移動" },
            { value: "5", label: "Lv.5 対数方程式・不等式", desc: "真数条件 ＞ 0" },
            { value: "6", label: "Lv.6 常用対数と桁数", desc: "何桁・小数第何位" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "vectors",
          name: "ベクトル",
          icon: "➡️",
          tag: "L1〜6 全120問＋AI",
          tagStyle: "green",
          desc: "矢印の足し引きから成分・大きさ・単位ベクトル、内積と垂直条件、位置ベクトルと分点、空間ベクトル。",
          href: "./vectors.html",
          levels: [
            { value: "1", label: "Lv.1 ベクトルのきほん", desc: "足し引き・逆ベクトル" },
            { value: "2", label: "Lv.2 成分表示と大きさ", desc: "x, y成分と単位ベクトル" },
            { value: "3", label: "Lv.3 内積と垂直条件", desc: "|a||b|cosθ・a・b=0" },
            { value: "4", label: "Lv.4 位置ベクトルと分点", desc: "内分・重心・共線" },
            { value: "5", label: "Lv.5 図形への応用", desc: "三角形・垂線・交点" },
            { value: "6", label: "Lv.6 空間ベクトル入門", desc: "z成分・共面・正射影" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "calculus",
          name: "微分・積分",
          icon: "∫",
          tag: "L1〜6 全120問＋AI",
          tagStyle: "",
          desc: "平均変化率・導関数から接線・増減表と極値、不定積分・定積分、放物線と直線の面積（1/6公式）まで。",
          href: "./calculus.html",
          levels: [
            { value: "1", label: "Lv.1 極限と導関数", desc: "平均変化率・微分公式" },
            { value: "2", label: "Lv.2 接線の方程式", desc: "傾き f'(a) と接点" },
            { value: "3", label: "Lv.3 増減表・極値・最大", desc: "3次関数の山と谷" },
            { value: "4", label: "Lv.4 不定積分", desc: "微分の逆と定数+C" },
            { value: "5", label: "Lv.5 定積分と方程式", desc: "F(b)−F(a)・面積符号" },
            { value: "6", label: "Lv.6 面積と 1/6公式", desc: "曲線間の面積計算" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "suken",
          name: "数学検定対策（2級〜11級）",
          icon: "🏅",
          tag: "2級〜11級 全800問＋AI",
          tagStyle: "green",
          desc: "実用数学技能検定（数検）2級〜11級に対応。2級〜5級は「1次：計算技能検定」「2次：数理技能検定」に分かれて各50問、6級〜11級（算数検定）は各50問の計800問を収録。分野別演習や途中計算メモ、Gemini AI出題にも対応。",
          href: "./suken.html",
          paramNameLevel: "grade",
          partsLabel: "【{grade}】の検定種別（1次：計算技能検定 ／ 2次：数理技能検定）を選ぶ",
          levels: [
            { value: "2", label: "数検 2級", desc: "高2程度（1次・2次 各50問）" },
            { value: "pre2", label: "数検 準2級", desc: "高1程度（1次・2次 各50問）" },
            { value: "3", label: "数検 3級", desc: "中3程度（1次・2次 各50問）" },
            { value: "4", label: "数検 4級", desc: "中2程度（1次・2次 各50問）" },
            { value: "5", label: "数検 5級", desc: "中1程度（1次・2次 各50問）" },
            { value: "6", label: "数検 6級", desc: "小6程度（総合 50問）" },
            { value: "7", label: "数検 7級", desc: "小5程度（総合 50問）" },
            { value: "8", label: "数検 8級", desc: "小4程度（総合 50問）" },
            { value: "9", label: "数検 9級", desc: "小3程度（総合 50問）" },
            { value: "10", label: "数検 10級", desc: "小2程度（総合 50問）" },
            { value: "11", label: "数検 11級", desc: "小1程度（総合 50問）" }
          ],
          parts: [
            { value: "stage1", label: "🧮 1次：計算技能検定（50問）", desc: "正確な計算処理と基本法則を問う（2級〜5級）", grades: ["2", "pre2", "3", "4", "5"] },
            { value: "stage2", label: "💡 2次：数理技能検定（50問）", desc: "文章題・図形応用・論理思考を問う（2級〜5級）", grades: ["2", "pre2", "3", "4", "5"] }
          ],
          counts: ["10", "15", "20", "30", "all"]
        }
      ]
    },

    science: {
      subjectName: "理科",
      badge: "Science / 理科",
      title: "理科トレーニング",
      subtitle: "物理・地学・化学・生物・化学式・免疫から、中学の超きほん〜高校の基礎科目（物理基礎・地学基礎・化学基礎・生物基礎）をやさしく学べます。",
      units: [
        {
          id: "physics",
          name: "物理（中学きほん〜物理基礎）",
          icon: "⚡",
          tag: "L1〜6 全180問＋AI",
          tagStyle: "",
          desc: "光・音・力・電気・運動の中学の超基本から、高校「物理基礎」の速度・力と運動・仕事・熱・波のやさしい基礎まで。",
          href: "./physics.html",
          levels: [
            { value: "1", label: "Lv.1 光・音・力（中1きほん）", desc: "中学の超基本から" },
            { value: "2", label: "Lv.2 電気・磁界（中2きほん）", desc: "回路・オームの法則の基本" },
            { value: "3", label: "Lv.3 運動・仕事・エネ（中3きほん）", desc: "速さ・慣性・エネルギーの基本" },
            { value: "4", label: "Lv.4 速度・加速度・落体", desc: "物理基礎①（やさしい基本）" },
            { value: "5", label: "Lv.5 力と運動の法則", desc: "物理基礎②（つりあい・ma=F）" },
            { value: "6", label: "Lv.6 エネルギー・熱・波・電気", desc: "物理基礎③（基本公式と現象）" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "earthScience",
          name: "地学（中学きほん〜地学基礎）",
          icon: "🌋",
          tag: "L1〜6 全180問＋AI",
          tagStyle: "",
          desc: "火山・地震・天気・太陽と月の中学の超基本から、高校「地学基礎」の地球内部・プレート・大気と海・宇宙の基礎まで。",
          href: "./earth-science.html",
          levels: [
            { value: "1", label: "Lv.1 火山・地震・地層（中1きほん）", desc: "中学の超基本から" },
            { value: "2", label: "Lv.2 天気と日本の四季（中2きほん）", desc: "高気圧・低気圧・雲・前線の基本" },
            { value: "3", label: "Lv.3 太陽・月・惑星（中3きほん）", desc: "自転と公転・満ち欠けの基本" },
            { value: "4", label: "Lv.4 地球のすがたとプレート", desc: "地学基礎①（内部構造・地震火山）" },
            { value: "5", label: "Lv.5 地球の歴史・大気と海", desc: "地学基礎②（年代・風と海流・環境）" },
            { value: "6", label: "Lv.6 太陽と宇宙のすがた", desc: "地学基礎③（太陽・恒星・銀河と宇宙）" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "chemistry",
          name: "化学（中学きほん〜化学基礎）",
          icon: "🧪",
          tag: "L1〜6 全180問＋AI",
          tagStyle: "green",
          desc: "物質・気体・原子と化学式・イオンの中学の超基本から、高校「化学基礎」の電子配置・mol・酸塩基・酸化還元のやさしい基礎まで。",
          href: "./chemistry.html",
          levels: [
            { value: "1", label: "Lv.1 物質・気体・水溶液（中1きほん）", desc: "中学の超基本から" },
            { value: "2", label: "Lv.2 原子・化学式・変化（中2きほん）", desc: "元素記号・酸化と還元・質量保存" },
            { value: "3", label: "Lv.3 イオン・酸とアルカリ（中3きほん）", desc: "指示薬・中和・電池の基本" },
            { value: "4", label: "Lv.4 物質の構成・原子・結合", desc: "化学基礎①（周期表・3つの結合）" },
            { value: "5", label: "Lv.5 物質量(mol)と反応式", desc: "化学基礎②（やさしいモル計算）" },
            { value: "6", label: "Lv.6 酸と塩基・酸化還元", desc: "化学基礎③（pH・中和・電池の基本）" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "biology",
          name: "生物（中学きほん〜生物基礎）",
          icon: "🧬",
          tag: "L1〜6 全180問＋AI",
          tagStyle: "green",
          desc: "顕微鏡・植物・動物のからだ・遺伝の中学の超基本から、高校「生物基礎」の細胞とATP・DNA・体内環境・生態系のやさしい基礎まで。",
          href: "./biology.html",
          levels: [
            { value: "1", label: "Lv.1 顕微鏡・植物・細胞（中1きほん）", desc: "中学の超基本から" },
            { value: "2", label: "Lv.2 動物のからだ（中2きほん）", desc: "消化・呼吸・血液・動物の分類" },
            { value: "3", label: "Lv.3 分裂・遺伝・生態系（中3きほん）", desc: "生殖・メンデル・食物連鎖の基本" },
            { value: "4", label: "Lv.4 生物の特徴・細胞・ATP", desc: "生物基礎①（真核/原核・酵素）" },
            { value: "5", label: "Lv.5 遺伝子とDNAのはたらき", desc: "生物基礎②（二重らせん・転写翻訳）" },
            { value: "6", label: "Lv.6 体内環境・免疫・生態系", desc: "生物基礎③（ホルモン・植生・保全）" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "chemEquations",
          name: "化学反応式・熱化学方程式",
          icon: "⚗️",
          tag: "3択・全80問＋AI",
          tagStyle: "",
          desc: "中学の基本反応式・高校「化学基礎」の電離や中和・酸化還元に加え、さらに学びたい人向けの専門化学反応式・熱化学方程式まで3択で習得。",
          href: "./chemistry-equations.html",
          levels: [
            { value: "jhs", label: "中学きほん", desc: "分解・酸化・還元・中和の基本式（20問）" },
            { value: "high_basic", label: "高校・化学基礎", desc: "電離式・中和・酸化還元・電池（20問）" },
            { value: "high_std", label: "高校・化学（発展）", desc: "無機・有機・工業製法などの専門範囲（22問）" },
            { value: "thermo", label: "高校・熱化学方程式", desc: "発熱・吸熱・燃焼熱・生成熱（18問）" }
          ],
          counts: ["10", "15", "20", "all"]
        },
        {
          id: "immuneLab",
          name: "免疫（生物基礎・アニメ＆全80問）",
          icon: "🛡️",
          tag: "アニメ解説＋全80問",
          tagStyle: "green",
          desc: "高校「生物基礎」の免疫を5つのアニメーションと80問でやさしく学習。自然免疫・体液性/細胞性免疫・ワクチン・アレルギーまで。",
          href: "./immune-lab.html",
          levels: [
            { value: "1", label: "Stage 1：自然免疫と食作用", desc: "皮膚・涙・胃酸・食作用の基本" },
            { value: "2", label: "Stage 2：体液性 vs 細胞性", desc: "抗原・T細胞・B細胞・抗体の基本" },
            { value: "3", label: "Stage 3：免疫記憶・医療", desc: "二次応答・予防接種・血清療法" },
            { value: "4", label: "Stage 4：免疫異常・まとめ", desc: "アレルギー・自己免疫・エイズ" },
            { value: "mix", label: "総合：全80問ミックス", desc: "全ステージ横断ランダム出題" }
          ],
          counts: ["5", "10", "15", "20", "all"]
        }
      ]
    },

    english: {
      subjectName: "英語",
      badge: "English Grammar / 英語",
      title: "英文法トレーニング",
      units: [
        {
          id: "generalVerb",
          name: "一般動詞（並べ替え・3単現・時制）",
          icon: "🧩",
          levels: [
            { value: "reorder", label: "STEP 1：英語の並べ替え（L1〜4）", desc: "SVO〜疑問否定の語順" },
            { value: "thirdPerson", label: "STEP 2：三人称単数現在形（L1〜5）", desc: "主語の見極め〜does" },
            { value: "tense", label: "STEP 3：動詞の時制（L1〜5）", desc: "現在・過去・未来・不規則動詞" }
          ]
        },
        {
          id: "presentPerfect",
          name: "現在完了形（have/has + p.p.）",
          icon: "⏳",
          levels: [
            { value: "1", label: "Level 1：イメージ判定", desc: "過去 vs 現在完了" },
            { value: "2", label: "Level 2：パーツ作り", desc: "have/has ＋ 過去分詞" },
            { value: "3", label: "Level 3：3用法と合図語", desc: "just/already/yet/for/since" },
            { value: "4", label: "Level 4：疑問・否定と語順", desc: "Have you ever...? など" },
            { value: "5", label: "Level 5：総合＆高校準備", desc: "完了進行形・since節" }
          ]
        },
        {
          id: "progressive",
          name: "進行形（be動詞 + 〜ing）",
          icon: "🏃",
          levels: [
            { value: "1", label: "Level 1：イメージ判定", desc: "現在形 vs 進行形" },
            { value: "2", label: "Level 2：パーツ作り", desc: "-ingつづり4ルール" },
            { value: "3", label: "Level 3：過去進行・疑問否定", desc: "was/were + -ing" },
            { value: "4", label: "Level 4：状態動詞の壁", desc: "know/like/have の注意点" },
            { value: "5", label: "Level 5：応用＆高校準備", desc: "近い未来・always" }
          ]
        },
        {
          id: "passive",
          name: "受動態（be動詞 + 過去分詞）",
          icon: "🔄",
          levels: [
            { value: "1", label: "Level 1：視点チェンジ", desc: "能動 vs 受動" },
            { value: "2", label: "Level 2：パーツ作り", desc: "現在・過去・不規則p.p." },
            { value: "3", label: "Level 3：疑問・助動詞・変換", desc: "will be p.p. / 書き換え" },
            { value: "4", label: "Level 4：by以外＆第4文型", desc: "interested in / SVOO受動" },
            { value: "5", label: "Level 5：総仕上げ＆高校準備", desc: "進行受動・完了受動・群動詞" }
          ]
        },
        {
          id: "postModifier",
          name: "後置修飾（分詞・関係代名詞・関係副詞）",
          icon: "🏷️",
          levels: [
            { value: "1", label: "Level 1：現在分詞(-ing)", desc: "〜している（後ろ修飾の語順）" },
            { value: "2", label: "Level 2：過去分詞(p.p.)", desc: "〜された・ingとの見分け" },
            { value: "3", label: "Level 3：関係代名詞（主格）", desc: "who/which/that・不定詞整理" },
            { value: "4", label: "Level 4：目的格省略・what", desc: "名詞＋S＋V・whose・what" },
            { value: "5", label: "Level 5：関係副詞入門＆総合", desc: "where/when/why(控えめ)・総合" }
          ]
        },
        {
          id: "fivePatterns",
          name: "5文型（SV・SVC・SVO・SVOO・SVOC）",
          icon: "📐",
          levels: [
            { value: "0", label: "Level 0：部品と飾り(M)", desc: "単純な単語で S・V・O・C と Mを外す" },
            { value: "1", label: "Level 1：超きほん短文", desc: "少ない単語・後置修飾なしで5文型入門" },
            { value: "2", label: "Level 2：SV / SVC / SVO", desc: "＝テスト・look/become" },
            { value: "3", label: "Level 3：第4文型 SVOO", desc: "人＋モノ・to/for書き換え" },
            { value: "4", label: "Level 4：第5文型 SVOC", desc: "O＝C・SVOOとの見分け" },
            { value: "5", label: "Level 5：使役知覚＆総合", desc: "make/let/see・総合判定" }
          ]
        },
        {
          id: "wordForms",
          name: "書いて覚える語形変化（複数形・三単現・〜ing・過去分詞）",
          icon: "✍️",
          levels: [
            { value: "1", label: "Lv.1 名詞の複数形", desc: "-s / -es / -ies / -ves / 不規則" },
            { value: "2", label: "Lv.2 三単現の s", desc: "-s / -es / -ies / has" },
            { value: "3", label: "Lv.3 〜ing 形", desc: "eとる・重子音・ie→y" },
            { value: "4", label: "Lv.4 過去分詞 p.p.", desc: "規則変化＋頻出不規則" }
          ]
        },
        {
          id: "eikenVocab",
          name: "英検対策 単語・熟語（大問1・4択穴埋め）",
          icon: "🎓",
          levels: [
            { value: "7", label: "英検 7級（予想問題）", desc: "英語入門レベル（100問）" },
            { value: "6", label: "英検 6級（予想問題）", desc: "小高〜中1入門レベル（100問）" },
            { value: "5", label: "英検 5級", desc: "中学初級レベル（100問）" },
            { value: "4", label: "英検 4級", desc: "中学中級レベル（100問）" },
            { value: "3", label: "英検 3級", desc: "中学卒業レベル（100問）" },
            { value: "pre2", label: "英検 準2級", desc: "高校中級レベル（100問）" },
            { value: "pre2plus", label: "英検 準2級＋", desc: "準2級〜2級の橋渡しレベル（100問）" },
            { value: "2", label: "英検 2級", desc: "高校卒業レベル（100問）" }
          ]
        },
        {
          id: "eikenDialogue",
          name: "英検対策 対話文（大問2・空所補充4択）",
          icon: "💬",
          levels: [
            { value: "7", label: "英検 7級（予想問題）", desc: "英語入門レベル（50問）" },
            { value: "6", label: "英検 6級（予想問題）", desc: "小高〜中1入門レベル（50問）" },
            { value: "5", label: "英検 5級", desc: "中学初級レベル（50問）" },
            { value: "4", label: "英検 4級", desc: "中学中級レベル（50問）" },
            { value: "3", label: "英検 3級", desc: "中学卒業レベル（50問）" },
            { value: "pre2", label: "英検 準2級", desc: "高校中級レベル（50問）" },
            { value: "pre2plus", label: "英検 準2級＋", desc: "準2級〜2級の橋渡しレベル（50問）" },
            { value: "2", label: "英検 2級", desc: "高校卒業・実戦会話（50問）" }
          ]
        },
        {
          id: "eikenReading",
          name: "英検対策 長文読解（オリジナル長文4択）",
          icon: "📖",
          levels: [
            { value: "7", label: "英検 7級（予想問題）", desc: "英語入門・短いカード文読解（20問）" },
            { value: "6", label: "英検 6級（予想問題）", desc: "小高〜中1入門・短い案内やメール（20問）" },
            { value: "5", label: "英検 5級", desc: "中学初級レベル・短い案内や手紙（20問）" },
            { value: "4", label: "英検 4級", desc: "中学中級レベル・案内/メール/短文（20問）" },
            { value: "3", label: "英検 3級", desc: "中学卒業レベル・掲示/メール/説明文（20問）" },
            { value: "pre2", label: "英検 準2級", desc: "高校中級レベル・Eメール/説明文（20問）" },
            { value: "pre2plus", label: "英検 準2級＋", desc: "準2〜2級橋渡し・実用文/論説（20問）" },
            { value: "2", label: "英検 2級", desc: "高校卒業レベル・記事/社会テーマ長文（20問）" }
          ]
        }
      ]
    }
  };

  window.INABA_CATALOG = CATALOG;
})();
