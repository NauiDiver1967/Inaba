/**
 * 論理的思考・証明トレーニング（Step1:125問 ＋ Step2:25問 ＋ Step3:25問 ＝ 全175問）
 * ステップ1：基礎の論理（三角形の合同・相似）※各レベル後半40%はステップバイステップ証明問題
 * ステップ2：間接的な論理（背理法・対偶法）
 * ステップ3：無限を扱う論理（数学的帰納法）
 */
(function () {
  const STEPS = {
    step1: {
      id: "step1",
      badge: "ステップ 1",
      title: "基礎の論理（三角形の合同・相似）",
      aim: "「根拠（定理）＋条件 → 結論」という証明の基本フォーマット（型）を身につけます。図形の辺・角の印を見ながら、直感的に論理の組み立てを練習しましょう。",
      simType: "congruence",
      levels: {
        "1": { label: "Lv.1 三辺が等しい (SSS)", desc: "通常15＋段階証明10", badge: "Step1・Lv.1 SSS" },
        "2": { label: "Lv.2 二辺とその間の角 (SAS)", desc: "通常15＋段階証明10", badge: "Step1・Lv.2 SAS" },
        "3": { label: "Lv.3 1辺と両端の角 (ASA)", desc: "通常15＋段階証明10", badge: "Step1・Lv.3 ASA" },
        "4": { label: "Lv.4 3条件ミックス", desc: "通常15＋段階証明10", badge: "Step1・Lv.4 ミックス" },
        "5": { label: "Lv.5 証明の応用", desc: "通常15＋段階証明10", badge: "Step1・Lv.5 応用" }
      }
    },
    step2: {
      id: "step2",
      badge: "ステップ 2",
      title: "間接的な論理（背理法・対偶法）",
      aim: "直接示しにくい命題に対して「一時的に逆を仮定する（背理法）」や「対偶に言い換える（対偶法）」ことで視点を変えて証明する力を養います。",
      simType: "indirect",
      levels: {
        "1": { label: "Lv.1 否定の作り方", desc: "「一時的に逆を仮定」の準備", badge: "Step2・Lv.1 否定" },
        "2": { label: "Lv.2 対偶を作る", desc: "P⇒Q を Q̄⇒P̄ に変換", badge: "Step2・Lv.2 対偶変換" },
        "3": { label: "Lv.3 対偶法で証明", desc: "偶数・倍数・不等式", badge: "Step2・Lv.3 対偶法" },
        "4": { label: "Lv.4 背理法の基本", desc: "無理数・矛盾の発見", badge: "Step2・Lv.4 背理法" },
        "5": { label: "Lv.5 総合応用", desc: "素数無限・使い分け", badge: "Step2・Lv.5 応用" }
      }
    },
    step3: {
      id: "step3",
      badge: "ステップ 3",
      title: "無限を扱う論理（数学的帰納法）",
      aim: "ステップ1で学んだ「型」を発展させ、「ドミノ倒しの仕組み（n=1が倒れる ＋ n=kからn=k+1への橋渡し）」で無限の自然数について証明します。",
      simType: "domino",
      levels: {
        "1": { label: "Lv.1 ドミノの仕組みと n=1", desc: "[I]初期確認と[II]の目標", badge: "Step3・Lv.1 入門" },
        "2": { label: "Lv.2 等式の証明①", desc: "和の公式の橋渡し", badge: "Step3・Lv.2 和の公式" },
        "3": { label: "Lv.3 等式の証明②", desc: "2乗和・等比型の変形", badge: "Step3・Lv.3 応用等式" },
        "4": { label: "Lv.4 倍数の証明", desc: "仮定を代入してくくる", badge: "Step3・Lv.4 倍数" },
        "5": { label: "Lv.5 不等式・漸化式応用", desc: "2ⁿ＞n²・2段仮定", badge: "Step3・Lv.5 応用" }
      }
    }
  };

  // choices[0] が正答（出題時に毎回シャッフル表示）
  const QUESTIONS = [
    // =========================================================================
    // ステップ1：基礎の論理（三角形の合同・相似） Level 1〜5
    // =========================================================================
    // --- Level 1: 三辺がそれぞれ等しい（SSS） ---
    {
      id: "s1-l1-1", step: "step1", level: "1", rule: "合同条件(SSS)",
      q: "下の図の △ABC と △DEF について、印と長さがそれぞれ等しいとき、合同の根拠となる条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5cm", "7cm", "6cm"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5cm", "7cm", "6cm"] }
      },
      choices: [
        "3組の辺がそれぞれ等しい",
        "2組の辺とその間の角がそれぞれ等しい",
        "1組の辺とその両端の角がそれぞれ等しい",
        "3組の角がそれぞれ等しい"
      ],
      hint: "角度の情報は書かれておらず、3本の辺の長さ（5cm, 7cm, 6cm）がすべて揃っています。",
      exp: "【条件】AB=DE=5cm, BC=EF=7cm, CA=FD=6cm\n【根拠】3組の辺がそれぞれ等しい\n【結論】△ABC ≡ △DEF です。"
    },
    {
      id: "s1-l1-2", step: "step1", level: "1", rule: "対応する頂点の順",
      q: "下の2つの三角形では、PQ=YX, QR=XZ, RP=ZY が成り立っています。合同を表す式「△PQR ≡ △（？）」の（？）に入る正しい頂点の順番はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: -8, sideMarks: [1, 2, 3], sideTexts: ["4", "6", "5"] },
        tri2: { labels: ["Y", "X", "Z"], rotDeg: 28, flip: true, sideMarks: [1, 2, 3], sideTexts: ["4", "6", "5"] }
      },
      choices: [
        "YXZ",
        "XYZ",
        "ZXY",
        "XZY"
      ],
      hint: "辺PQ(4)と辺RP(5)の交点Pに対応する頂点は、辺YX(4)と辺ZY(5)の交点Yです。同じようにQとRの対応を追ってみましょう。",
      exp: "【条件】P（辺4と5の間）↔ Y、Q（辺4と6の間）↔ X、R（辺6と5の間）↔ Z。\n【結論】対応する頂点を同じ順に並べて △PQR ≡ △YXZ と書きます。"
    },
    {
      id: "s1-l1-3", step: "step1", level: "1", rule: "証明の基本フォーマット",
      q: "図のように AB=DE, BC=EF, CA=FD であるとき、証明の型「【条件】＋【根拠】→【結論】」を完成させるため、［ ア ］に入る根拠はどれ？\n「△ABC と △DEF において、AB=DE, BC=EF, CA=FD より、［ ア ］ので、△ABC ≡ △DEF である。」",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 6, sideMarks: [1, 2, 3], sideTexts: ["a", "b", "c"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -14, sideMarks: [1, 2, 3], sideTexts: ["a", "b", "c"] }
      },
      choices: [
        "3組の辺がそれぞれ等しい",
        "2組の辺とその間の角がそれぞれ等しい",
        "対頂角は等しい",
        "すべての角の和が180°である"
      ],
      hint: "前に並んでいる3つの条件（AB=DE, BC=EF, CA=FD）はすべて「辺」についての等式です。",
      exp: "証明は必ず「①どの三角形に注目するか → ②等しい条件 → ③合同条件（根拠） → ④結論」の型で書きます。3辺の条件が揃ったので「3組の辺がそれぞれ等しい」が根拠です。"
    },
    {
      id: "s1-l1-4", step: "step1", level: "1", rule: "不足条件の補完(SSS)",
      q: "図の △ABC と △DEF で、現在 AB=DE=4cm, BC=EF=6cm がわかっています。「3組の辺がそれぞれ等しい（SSS）」を使って合同を証明するには、あとどの条件が必要？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["4cm", "6cm", "?"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [1, 2, 0], sideTexts: ["4cm", "6cm", "?"] }
      },
      choices: [
        "CA = FD",
        "∠B = ∠E",
        "∠A = ∠D",
        "∠C = ∠F"
      ],
      hint: "SSS（3組の辺がそれぞれ等しい）を使うには、残りの3本目の辺が等しい必要があります。",
      exp: "【条件】AB=DE, BC=EF に加えて 3本目の辺 CA=FD が揃えば、\n【根拠】3組の辺がそれぞれ等しい となり、△ABC ≡ △DEF が導けます。"
    },
    {
      id: "s1-l1-5", step: "step1", level: "1", rule: "SSS成立の判定",
      q: "図の △ABC（辺 5cm, 7cm, 6cm）と △DEF（辺 5cm, 7cm, 8cm）について、正しい判断はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", "6cm"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", "8cm"] }
      },
      choices: [
        "3本目の辺（6cm と 8cm）の長さが違うため、合同ではない",
        "2組の辺が等しいので、合同である",
        "角の大きさが同じかもしれないから、合同である",
        "1組の辺が共通なので、合同である"
      ],
      hint: "3組の辺すべてが等しくなければ SSS は使えません（6cm と 8cm に注目）。",
      exp: "2組の辺が等しくても、3本目の辺が異なる（CA=6cm, FD=8cm）なら、2つの三角形をぴったり重ねることはできません。したがって合同ではないと判定できます。"
    },
    {
      id: "s1-l1-6", step: "step1", level: "1", rule: "対応する角の読み取り",
      q: "図のように AB=PQ=6, BC=QR=9, CA=RP=7 が成り立っています。3組の辺がそれぞれ等しいことから導ける角の等式はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["6", "9", "7"] },
        tri2: { labels: ["P", "Q", "R"], rotDeg: 20, flip: true, sideMarks: [1, 2, 3], sideTexts: ["6", "9", "7"] }
      },
      choices: [
        "∠A = ∠P（どちらも長さ 6 と 7 の辺に挟まれた角）",
        "∠A = ∠Q",
        "∠B = ∠R",
        "∠C = ∠P"
      ],
      hint: "等しい辺 6 と 7 の間にある頂点どうしが対応します。",
      exp: "△ABC ≡ △PQR（SSS）が言えるので、対応する角である ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R が成り立ちます。"
    },
    {
      id: "s1-l1-7", step: "step1", level: "1", rule: "不足条件の補完(SSS)",
      q: "図で KL=RS=8cm, KM=RT=10cm がわかっています。SSS を使って △KLM ≡ △RST を示すために必要な残りの条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["K", "L", "M"], rotDeg: -10, sideMarks: [1, 0, 2], sideTexts: ["8cm", "?", "10cm"] },
        tri2: { labels: ["R", "S", "T"], rotDeg: 14, sideMarks: [1, 0, 2], sideTexts: ["8cm", "?", "10cm"] }
      },
      choices: [
        "LM = ST",
        "∠K = ∠R",
        "∠L = ∠S",
        "KM = ST"
      ],
      hint: "まだ長さが書かれていない3本目の辺（LとMを結ぶ辺、SとTを結ぶ辺）を確認しよう。",
      exp: "3本目の辺 LM = ST が等しければ「3組の辺がそれぞれ等しい」で合同が言えます。"
    },
    {
      id: "s1-l1-8", step: "step1", level: "1", rule: "記号の書き方",
      q: "△GHI と △UVW について、GH=VW, HI=WU, IG=UV です。対応順に正しく並べた合同の式はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["G", "H", "I"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["3", "5", "4"] },
        tri2: { labels: ["V", "W", "U"], rotDeg: -18, sideMarks: [1, 2, 3], sideTexts: ["3", "5", "4"] }
      },
      choices: [
        "△GHI ≡ △VWU",
        "△GHI ≡ △UVW",
        "△GHI ≡ △WUV",
        "△GHI ≡ △UWV"
      ],
      hint: "G（辺3と4の間）↔ V、H（辺3と5の間）↔ W、I（辺5と4の間）↔ U の順です。",
      exp: "3辺の対比から G↔V, H↔W, I↔U となるので、△GHI ≡ △VWU と書きます。"
    },
    {
      id: "s1-l1-9", step: "step1", level: "1", rule: "周の長さからの推論",
      q: "図のように AB=DE=5, BC=EF=8 で、さらに 2つの三角形の周の長さ（3辺の合計）がどちらも 19 です。このとき合同と言える？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 6, sideMarks: [1, 2, 0], sideTexts: ["5", "8", "?"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -12, flip: true, sideMarks: [1, 2, 0], sideTexts: ["5", "8", "?"] }
      },
      choices: [
        "言える（CA = FD = 19 - 5 - 8 = 6 となり 3組の辺がそれぞれ等しいため）",
        "言えない（角度がわからないため）",
        "言えない（周が同じでも3本目の辺は変わるため）",
        "言える（2組の辺とその間の角が等しいため）"
      ],
      hint: "周の長さ 19 から 5 と 8 を引くと、3本目の辺 CA と FD が求まります。",
      exp: "CA = 19 - (5+8) = 6、FD = 19 - (5+8) = 6 なので CA=FD。よって 3組の辺がそれぞれ等しく、△ABC ≡ △DEF です。"
    },
    {
      id: "s1-l1-10", step: "step1", level: "1", rule: "二等辺どうしのSSS",
      q: "図の △ABC と △PQR はどちらも二等辺三角形で、AB=AC=7cm, PQ=PR=7cm, BC=QR=4cm です。合同の根拠はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 1], sideTexts: ["7cm", "4cm", "7cm"] },
        tri2: { labels: ["P", "Q", "R"], rotDeg: 22, sideMarks: [1, 2, 1], sideTexts: ["7cm", "4cm", "7cm"] }
      },
      choices: [
        "3組の辺がそれぞれ等しい（AB=PQ, BC=QR, CA=RP）",
        "2組の辺とその間の角がそれぞれ等しい",
        "1組の辺とその両端の角がそれぞれ等しい",
        "底角がわからないため合同とは言えない"
      ],
      hint: "3本の辺（7cm, 4cm, 7cm）がすべて数値で揃っています。",
      exp: "AB=PQ=7cm, BC=QR=4cm, CA=RP=7cm と 3組の辺がすべて等しいので SSS で合同です。"
    },
    {
      id: "s1-l1-11", step: "step1", level: "1", rule: "証明穴埋め(SSS)",
      q: "証明文「△MNP と △QRS において、仮定より MN=QR, NP=RS, ［ ア ］。よって 3組の辺がそれぞれ等しいので、△MNP ≡ △QRS。」［ ア ］に入る式はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["M", "N", "P"], rotDeg: -6, sideMarks: [1, 2, 3], sideTexts: ["5", "6", "7"] },
        tri2: { labels: ["Q", "R", "S"], rotDeg: 12, sideMarks: [1, 2, 3], sideTexts: ["5", "6", "7"] }
      },
      choices: [
        "PM = SQ",
        "∠M = ∠Q",
        "∠N = ∠R",
        "MN = RS"
      ],
      hint: "M→N→P と Q→R→S で、まだ書かれていない辺は P と M、S と Q を結ぶ辺です。",
      exp: "MN=QR, NP=RS に続く3本目の辺は PM = SQ（または MP=QS）です。"
    },
    {
      id: "s1-l1-12", step: "step1", level: "1", rule: "対応する辺の入れ替え注意",
      q: "図のように AB=5, BC=6, CA=7 の △ABC と、DE=5, EF=7, FD=6 の △DEF があります。正しく対応している頂点ペアはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5", "6", "7"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, sideMarks: [1, 3, 2], sideTexts: ["5", "7", "6"] }
      },
      choices: [
        "A ↔ E、B ↔ D、C ↔ F（△ABC ≡ △EDF）",
        "A ↔ D、B ↔ E、C ↔ F（△ABC ≡ △DEF）",
        "A ↔ F、B ↔ D、C ↔ E（△ABC ≡ △FDE）",
        "長さの順が違うので合同ではない"
      ],
      hint: "辺5(AB=DE) と 辺7(CA=EF) の両方が集まる頂点どうし（A と E）が対応します。",
      exp: "AB=ED=5, BC=DF=6, CA=FE=7 より、A↔E, B↔D, C↔F。したがって △ABC ≡ △EDF です。"
    },
    {
      id: "s1-l1-13", step: "step1", level: "1", rule: "SSS成立の判定",
      q: "図の △ABC（3辺 4, 5, 6）と △DEF（3辺 4, 5, 6）について、向きが裏返って（反転して）いても合同と言えるか？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: -10, sideMarks: [1, 2, 3], sideTexts: ["4", "5", "6"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 24, flip: true, sideMarks: [1, 2, 3], sideTexts: ["4", "5", "6"] }
      },
      choices: [
        "言える（裏返して重ねることができるので合同）",
        "言えない（回転だけで重ならないといけないため）",
        "言えない（角の記号が書かれていないため）",
        "言える（1組の辺と両端の角が等しいため）"
      ],
      hint: "図形の「合同」では、移動や回転だけでなく「裏返し（反転）」でぴったり重なる場合も含みます。",
      exp: "3組の辺がそれぞれ等しければ、裏返して重ねられる場合も含めて必ず合同（△ABC ≡ △DEF）になります。"
    },
    {
      id: "s1-l1-14", step: "step1", level: "1", rule: "正三角形どうしのSSS",
      q: "1辺が 6cm の正三角形 ABC と、1辺が 6cm の正三角形 DEF があります。3辺だけで合同を言うときの条件の書き方として適切なのはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 1, 1], sideTexts: ["6cm", "6cm", "6cm"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 20, sideMarks: [1, 1, 1], sideTexts: ["6cm", "6cm", "6cm"] }
      },
      choices: [
        "AB=DE=6cm, BC=EF=6cm, CA=FD=6cm なので 3組の辺がそれぞれ等しい",
        "AB=DE=6cm だけ書けば 3組の辺がそれぞれ等しい",
        "3つの角が 60° なので 3組の角がそれぞれ等しい",
        "高さが同じなので合同条件なしで合同"
      ],
      hint: "証明では「3組の辺」それぞれが等しいことを式で並べて示すのが基本です。",
      exp: "AB=DE, BC=EF, CA=FD の3組の等式を示したうえで「3組の辺がそれぞれ等しい」を根拠にします。"
    },
    {
      id: "s1-l1-15", step: "step1", level: "1", rule: "合同から言える結論",
      q: "図で AB=DE=5, BC=EF=8, CA=FD=6 により △ABC ≡ △DEF が証明できました。∠C = 42° のとき、∠F は何度になる？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "6"], angleMarks: [0, 0, 1], angleTexts: ["", "", "42°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -16, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "6"], angleMarks: [0, 0, 1], angleTexts: ["", "", "?"] }
      },
      choices: [
        "42°（合同な図形の対応する角は等しいため）",
        "48°",
        "84°",
        "3辺しか等しくないため決められない"
      ],
      hint: "△ABC ≡ △DEF のとき、3番目の頂点 C に対応する頂点は F です。",
      exp: "SSS で合同が示されれば、対応する角もすべて等しくなるので ∠F = ∠C = 42° です。"
    },
    // --- Level 1 後半40%: ステップバイステップ証明問題（10問） ---
    {
      id: "s1-l1-p1", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明①】図のように AB=DE=4cm, BC=EF=7cm, CA=FD=5cm です。ステップ1〜4を順に組み立てて △ABC ≡ △DEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["4cm", "7cm", "5cm"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [1, 2, 3], sideTexts: ["4cm", "7cm", "5cm"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "最初にどの2つの三角形について調べるか宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △FED において", "∠A と ∠D において", "辺 AB と 辺 EF において"],
          hint: "A↔D, B↔E, C↔F の順に対応します。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から言える条件を「必要なだけ1つずつ」クリックして積み上げよう。",
          required: ["AB = DE", "BC = EF", "CA = FD"],
          distractors: ["∠B = ∠E", "∠A = ∠D", "AB = DF"],
          hint: "4cm(AB,DE), 7cm(BC,EF), 5cm(CA,FD) を1つずつ積み上げます。角の条件はありません。"
        },
        {
          tag: "③ 根拠",
          prompt: "条件が揃ったので、合同の「根拠」となる定理を選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "対頂角は等しいので"],
          hint: "積み上げた条件がすべて「辺」の等式であることに注目！"
        },
        {
          tag: "④ 結論",
          prompt: "最後の【結論】を完成させよう。",
          choices: ["△ABC ≡ △DEF である", "△ABC ≡ △DFE である", "AB // DE である", "∠A = 90° である"],
          hint: "最初に宣言した頂点の順で ≡ で結びます。"
        }
      ],
      hint: "「対象 → 3つの辺の等式 → SSSの根拠 → 結論」の順で組み立てます。",
      exp: "【完成した証明】\n△ABC と △DEF において、\nAB=DE, BC=EF, CA=FD\n3組の辺がそれぞれ等しいので、\n△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l1-p2", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明②】図のように PQ=XY=6, QR=YZ=9, RP=ZX=5 です。裏返った2つの三角形の合同をステップ順に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: -8, sideMarks: [1, 2, 3], sideTexts: ["6", "9", "5"] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: 22, flip: true, sideMarks: [1, 2, 3], sideTexts: ["6", "9", "5"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応する頂点の順に注意して、証明を始める三角形の組を選ぼう。",
          choices: ["△PQR と △XYZ において", "△PQR と △YXZ において", "△PQR と △ZYX において", "△PRQ と △XYZ において"],
          hint: "辺6(PQ=XY) と 辺5(RP=ZX) が交わる P に X が対応します。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図からわかる条件を「必要なだけ1つずつ」積み上げよう。",
          required: ["PQ = XY", "QR = YZ", "RP = ZX"],
          distractors: ["PQ = YZ", "∠Q = ∠Y", "PR = XY"],
          hint: "長さ 6, 9, 5 の対応する辺を1つずつ積み上げます。"
        },
        {
          tag: "③ 根拠",
          prompt: "積み上げた条件から言える合同条件（根拠）を選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "3組の角がそれぞれ等しいので"],
          hint: "3本の辺の長さがすべて等しいことが根拠です。"
        },
        {
          tag: "④ 結論",
          prompt: "証明の締めくくりとなる結論を選ぼう。",
          choices: ["△PQR ≡ △XYZ である", "△PQR ≡ △XZY である", "△PQR ∽ △XYZ である", "PQ // XY である"],
          hint: "合同記号 ≡ と対応順に注意！"
        }
      ],
      hint: "裏返っていても、対応する辺の長さ（6, 9, 5）を丁寧に見比べれば対応順がわかります。",
      exp: "【完成した証明】\n△PQR と △XYZ において、\nPQ=XY, QR=YZ, RP=ZX\n3組の辺がそれぞれ等しいので、\n△PQR ≡ △XYZ である。"
    },
    {
      id: "s1-l1-p3", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明③】図で AB=YX=5, BC=XZ=8, CA=ZY=7 です。回転・反転に惑わされず対応順を合わせて △ABC の合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "7"] },
        tri2: { labels: ["Y", "X", "Z"], rotDeg: -24, flip: true, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "7"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "A↔Y, B↔X, C↔Z の対応に合わせて、最初の1行を作ろう。",
          choices: ["△ABC と △YXZ において", "△ABC と △XYZ において", "△ABC と △ZXY において", "△ABC と △XZY において"],
          hint: "辺5と辺7が集まる点 A に対応するのは Y、辺5と辺8が集まる B に対応するのは X です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "対応する条件を「必要なだけ1つずつ」積み上げよう。",
          required: ["AB = YX", "BC = XZ", "CA = ZY"],
          distractors: ["AB = XZ", "BC = YX", "∠B = ∠X"],
          hint: "同じ長さ（5, 8, 7）の辺どうしを1つずつ選びます。"
        },
        {
          tag: "③ 根拠",
          prompt: "使う合同条件を選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "平行線の錯角が等しいので"],
          hint: "辺が3組揃っています。"
        },
        {
          tag: "④ 結論",
          prompt: "対応する頂点の順に並んだ結論を選ぼう。",
          choices: ["△ABC ≡ △YXZ である", "△ABC ≡ △XYZ である", "△ABC ≡ △ZYX である", "△ABC ≡ △YZX である"],
          hint: "手順①で揃えた △ABC と △YXZ をそのまま使います。"
        }
      ],
      hint: "A↔Y, B↔X, C↔Z の対応を最初に固定すると、式や結論までズレません。",
      exp: "【完成した証明】\n△ABC と △YXZ において、\nAB=YX, BC=XZ, CA=ZY\n3組の辺がそれぞれ等しいので、\n△ABC ≡ △YXZ である。"
    },
    {
      id: "s1-l1-p4", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明④】図の △ABC と △DEF は周の長さがともに 18cm で、AB=DE=5cm, BC=EF=7cm です。CA と FD の長さを求めてから合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 6, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", "?"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -14, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", "?"] }
      },
      steps: [
        {
          tag: "① 3辺目",
          prompt: "まず周の長さ 18cm から、3本目の辺 CA と FD を求めよう。",
          choices: ["CA = FD = 18 - (5 + 7) = 6cm", "CA = FD = 18 - 7 = 11cm", "CA = FD = 5 + 7 = 12cm", "CA と FD は異なる長さになる"],
          hint: "三角形の周の長さ＝3つの辺の和です。"
        },
        {
          tag: "② 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △EFD において", "△ACB と △DEF において", "辺 AB と DE において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "手順①で求めた辺も含めて、条件を1つずつ必要なだけ積み上げよう。",
          required: ["AB = DE (=5cm)", "BC = EF (=7cm)", "CA = FD (=6cm)"],
          distractors: ["∠B = ∠E", "AB = DF", "∠A = ∠D"],
          hint: "5cm, 7cm と計算した 6cm の3本の辺を1つずつ積み上げます。"
        },
        {
          tag: "④ 根拠・結論",
          prompt: "根拠と合同の結論を選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DFE"],
          hint: "3本の辺がすべて等しくなりました。"
        }
      ],
      hint: "隠れていた3本目の辺（6cm）を計算で出してから SSS に持ち込みます。",
      exp: "【完成した証明】\n周が18cmより CA = FD = 18 - (5+7) = 6cm。\n△ABC と △DEF において、AB=DE, BC=EF, CA=FD。\n3組の辺がそれぞれ等しいので △ABC ≡ △DEF である。"
    },
    {
      id: "s1-l1-p5", step: "step1", level: "1", rule: "段階証明(SSS→角)",
      q: "【ステップ証明⑤】図で AB=PQ=5, BC=QR=7, CA=RP=6 のとき、「∠A = ∠P であること」を合同を使って段階的に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5", "7", "6"], angleMarks: [1, 0, 0], angleTexts: ["∠A", "", ""] },
        tri2: { labels: ["P", "Q", "R"], rotDeg: 20, sideMarks: [1, 2, 3], sideTexts: ["5", "7", "6"], angleMarks: [1, 0, 0], angleTexts: ["∠P", "", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "まず調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △PQR において", "△ABC と △PRQ において", "△ABC と △QRP において", "∠A と ∠P において"],
          hint: "A↔P, B↔Q, C↔R の順です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から使える条件を1つずつ必要なだけ積み上げよう（結論は入れないこと！）。",
          required: ["AB = PQ", "BC = QR", "CA = RP"],
          distractors: ["∠A = ∠P（これから示す結論）", "∠B = ∠Q", "AB = PR"],
          hint: "∠A=∠P はゴールなので条件に使えません！辺（5, 7, 6）だけ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "根拠となる合同条件と合同式の組み合わせを選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので、△ABC ≡ △PQR", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △PQR", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △PQR", "3組の辺がそれぞれ等しいので、△ABC ≡ △PRQ"],
          hint: "3本の辺（5, 7, 6）が等しいことを使います。"
        },
        {
          tag: "④ 最終結論",
          prompt: "合同が言えたあと、∠A = ∠P を導く最終ステップを選ぼう。",
          choices: ["合同な図形の対応する角は等しいので、∠A = ∠P", "合同な図形の対応する辺は等しいので、∠A = ∠P", "三角形の内角の和より、∠A = ∠P", "二等辺三角形の底角より、∠A = ∠P"],
          hint: "合同になったあと「角」が等しい理由を選びます。"
        }
      ],
      hint: "結論（∠A=∠P）は最後のステップ！途中に ∠A=∠P を混ぜないのが証明の鉄則です。",
      exp: "【完成した証明】\n△ABC と △PQR において、AB=PQ, BC=QR, CA=RP。\n3組の辺がそれぞれ等しいので、△ABC ≡ △PQR。\n合同な図形の対応する角は等しいので、∠A = ∠P である。"
    },
    {
      id: "s1-l1-p6", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明⑥】図の △KLM と △RST で、KL=RS=9, LM=ST=11, MK=TR=8 です。順番にステップを埋めて証明を完成させよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["K", "L", "M"], rotDeg: -10, sideMarks: [1, 2, 3], sideTexts: ["9", "11", "8"] },
        tri2: { labels: ["R", "S", "T"], rotDeg: 18, flip: true, sideMarks: [1, 2, 3], sideTexts: ["9", "11", "8"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "注目する2つの三角形を正しく並べて書こう。",
          choices: ["△KLM と △RST において", "△KLM と △RTS において", "△KLM と △SRT において", "△KML と △RST において"],
          hint: "KL=RS, LM=ST, MK=TR なので K↔R, L↔S, M↔T です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定の条件を1つずつ必要なだけ積み上げよう。",
          required: ["KL = RS", "LM = ST", "MK = TR"],
          distractors: ["KL = ST", "∠L = ∠S", "MK = RS"],
          hint: "9, 11, 8 の各ペアを1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "根拠となる合同条件を選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "直角三角形の斜辺と他の1辺がそれぞれ等しいので"],
          hint: "SSS の日本語表現を選びます。"
        },
        {
          tag: "④ 結論",
          prompt: "最後の結論を選ぼう。",
          choices: ["△KLM ≡ △RST である", "△KLM ≡ △TSR である", "KL // RS である", "∠M = 90° である"],
          hint: "対応順に注意して ≡ で結びます。"
        }
      ],
      hint: "K↔R, L↔S, M↔T の順に頂点を揃えます。",
      exp: "【完成した証明】\n△KLM と △RST において、KL=RS, LM=ST, MK=TR。\n3組の辺がそれぞれ等しいので、△KLM ≡ △RST である。"
    },
    {
      id: "s1-l1-p7", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明⑦】図で AB=5, BC=6, CA=7 と、DF=5, FE=6, ED=7 の △DEF があります。対応順に注意して合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5", "6", "7"] },
        tri2: { labels: ["D", "F", "E"], rotDeg: 26, sideMarks: [1, 2, 3], sideTexts: ["5", "6", "7"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "辺5(AB=DF), 辺6(BC=FE), 辺7(CA=ED) から対応する頂点順を決めよう。",
          choices: ["△ABC と △DFE において", "△ABC と △DEF において", "△ABC と △FED において", "△ABC と △EDF において"],
          hint: "辺5と辺7の交点 A↔D、辺5と辺6の交点 B↔F、辺6と辺7の交点 C↔E です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "対応順に沿った辺の等式を1つずつ積み上げよう。",
          required: ["AB = DF", "BC = FE", "CA = ED"],
          distractors: ["AB = DE", "BC = EF", "∠B = ∠F"],
          hint: "5=5, 6=6, 7=7 となる組み合わせを1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "合同を導く根拠を選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "共通な辺が等しいので"],
          hint: "3本の辺の長さがすべて等しいことを使います。"
        },
        {
          tag: "④ 結論",
          prompt: "正しい合同式を結論として選ぼう。",
          choices: ["△ABC ≡ △DFE である", "△ABC ≡ △DEF である", "△ABC ≡ △EDF である", "∠B = ∠E である"],
          hint: "F と E の順番が入れ替わっている点に注意！"
        }
      ],
      hint: "アルファベット順 △DEF にせず、辺の長さで対応を見極めるのがポイントです。",
      exp: "【完成した証明】\n△ABC と △DFE において、AB=DF, BC=FE, CA=ED。\n3組の辺がそれぞれ等しいので、△ABC ≡ △DFE である。"
    },
    {
      id: "s1-l1-p8", step: "step1", level: "1", rule: "段階証明(SSS→角)",
      q: "【ステップ証明⑧】図のように 1辺 6cm の正三角形 ABC と 1辺 6cm の正三角形 PQR があります。合同を示して「∠B = ∠Q = 60°」へつなげよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 1, 1], sideTexts: ["6cm", "6cm", "6cm"] },
        tri2: { labels: ["P", "Q", "R"], rotDeg: -22, sideMarks: [1, 1, 1], sideTexts: ["6cm", "6cm", "6cm"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △PQR において", "△ABC と △PQR は正三角形なので相似", "辺 AB=6cm において", "∠B と ∠Q において"],
          hint: "まず △ABC と △PQR を並べます。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "正三角形の辺の情報から SSS に必要な条件を1つずつ積み上げよう。",
          required: ["AB = PQ (=6cm)", "BC = QR (=6cm)", "CA = RP (=6cm)"],
          distractors: ["AB // PQ", "∠A + ∠B = 120°", "BC = PR × 2"],
          hint: "SSS を証明するには3本の辺をすべて1つずつ積み上げます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "合同条件（根拠）と合同式を組み合わせたものはどれ？",
          choices: ["3組の辺がそれぞれ等しいので、△ABC ≡ △PQR", "3組の角がそれぞれ等しいので、△ABC ≡ △PQR", "2組の辺とその間の角が等しいので、△ABC ≡ △PQR", "1組の辺と両端の角が等しいので、△ABC ≡ △PQR"],
          hint: "3組の辺が等しいことを根拠にします。"
        },
        {
          tag: "④ 結論",
          prompt: "合同が示されたあとの結びを選ぼう。",
          choices: ["対応する角は等しいので ∠B = ∠Q（=60°）", "対応する辺は等しいので ∠B = ∠Q", "対頂角は等しいので ∠B = ∠Q", "錯角は等しいので ∠B = ∠Q"],
          hint: "角の等しさを結論づける言葉を選びます。"
        }
      ],
      hint: "正三角形でも「3辺を式に並べる → 3組の辺がそれぞれ等しい → 合同 → 対応する角」と丁寧に書きます。",
      exp: "【完成した証明】\n△ABC と △PQR において、AB=PQ=6cm, BC=QR=6cm, CA=RP=6cm。\n3組の辺がそれぞれ等しいので △ABC ≡ △PQR。\n対応する角は等しいので ∠B = ∠Q (=60°) である。"
    },
    {
      id: "s1-l1-p9", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明⑨】図で GH=UV=a, HI=VW=b, IG=WU=c と文字で表されています。文字式でも同じ型で証明を完成させよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["G", "H", "I"], rotDeg: 8, sideMarks: [1, 2, 3], sideTexts: ["a", "b", "c"] },
        tri2: { labels: ["U", "V", "W"], rotDeg: -16, flip: true, sideMarks: [1, 2, 3], sideTexts: ["a", "b", "c"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応順に正しく並んだ三角形の宣言を選ぼう。",
          choices: ["△GHI と △UVW において", "△GHI と △WUV において", "△GHI と △UWV において", "△GIH と △UVW において"],
          hint: "a=GH=UV, b=HI=VW, c=IG=WU より G↔U, H↔V, I↔W です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "文字で表された等しい辺の条件を1つずつ積み上げよう。",
          required: ["GH = UV (=a)", "HI = VW (=b)", "IG = WU (=c)"],
          distractors: ["GH = VW", "∠H = ∠V", "a + b = c"],
          hint: "同じ文字（a, b, c）の辺どうしを1つずつ選びます。"
        },
        {
          tag: "③ 根拠",
          prompt: "根拠となる合同条件を選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "2組の角がそれぞれ等しいので"],
          hint: "3辺すべてが等しいことから決まります。"
        },
        {
          tag: "④ 結論",
          prompt: "証明の結論を選ぼう。",
          choices: ["△GHI ≡ △UVW である", "△GHI ≡ △WVU である", "G = U である", "∠G + ∠U = 180° である"],
          hint: "2つの三角形が合同であることを示します。"
        }
      ],
      hint: "具体的な数値ではなく文字 a, b, c でも、証明の流れはまったく同じです。",
      exp: "【完成した証明】\n△GHI と △UVW において、GH=UV (=a), HI=VW (=b), IG=WU (=c)。\n3組の辺がそれぞれ等しいので、△GHI ≡ △UVW である。"
    },
    {
      id: "s1-l1-p10", step: "step1", level: "1", rule: "段階証明(SSS)",
      q: "【ステップ証明⑩】図で AB=DE=5, BC=EF=8 がわかっており、さらに AC=DF=6 が後から判明しました。条件を補って △ABC ≡ △DEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: -6, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "6"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "6"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "まず注目する三角形のペアを選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "△BAC と △DEF において"],
          hint: "5(AB=DE), 8(BC=EF), 6(AC=DF) で A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "AB=DE, BC=EF と判明した AC=DF を1つずつ必要なだけ積み上げよう。",
          required: ["AB = DE", "BC = EF", "AC = DF"],
          distractors: ["∠B = ∠E", "∠A = ∠D", "AB = DF"],
          hint: "3本の辺（5, 8, 6）を1つずつ選びます。"
        },
        {
          tag: "③ 根拠",
          prompt: "この3つが揃ったときの根拠はどれ？",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "三角形の2辺の和は他の1辺より長いので"],
          hint: "3本の辺がそれぞれ等しくなりました。"
        },
        {
          tag: "④ 結論",
          prompt: "最終結論を選ぼう。",
          choices: ["△ABC ≡ △DEF である", "△ABC ≡ △FED である", "AC // DF である", "∠C = 60° である"],
          hint: "対応する頂点の順に ≡ で結びます。"
        }
      ],
      hint: "3つ目の辺が揃った瞬間に SSS が確定します！",
      exp: "【完成した証明】\n△ABC と △DEF において、AB=DE, BC=EF, AC=DF。\n3組の辺がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },

    // --- Level 2: 二辺とその間の角がそれぞれ等しい（SAS） ---
    {
      id: "s1-l2-1", step: "step1", level: "2", rule: "合同条件(SAS)",
      q: "図のように AB=DE=5cm, BC=EF=7cm, ∠B=∠E=60° のとき、△ABC ≡ △DEF を言う根拠となる条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] }
      },
      choices: [
        "2組の辺とその間の角がそれぞれ等しい",
        "3組の辺がそれぞれ等しい",
        "1組の辺とその両端の角がそれぞれ等しい",
        "2組の角がそれぞれ等しい"
      ],
      hint: "辺AB(5cm)と辺BC(7cm)が挟んでいる角は ∠B（60°）です。",
      exp: "【条件】AB=DE, BC=EF（2組の辺）と、その2辺に挟まれた ∠B=∠E（間の角）が等しいため、\n【根拠】2組の辺とその間の角がそれぞれ等しい により合同です。"
    },
    {
      id: "s1-l2-2", step: "step1", level: "2", rule: "間の角を見抜く",
      q: "図のように AB=DE, AC=DF がわかっています。「2組の辺とその間の角がそれぞれ等しい（SAS）」を使うには、どの角が等しければよい？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["5", "", "6"], angleMarks: [1, 0, 0], angleTexts: ["?", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -16, sideMarks: [1, 0, 2], sideTexts: ["5", "", "6"], angleMarks: [1, 0, 0], angleTexts: ["?", "", ""] }
      },
      choices: [
        "∠A = ∠D",
        "∠B = ∠E",
        "∠C = ∠F",
        "∠B = ∠F"
      ],
      hint: "辺AB と 辺AC が「く」の字を作っている頂点（2つの辺がくっついている角）はどこでしょう？",
      exp: "辺AB と 辺AC に挟まれている角は頂点 A の角（∠A）、辺DE と 辺DF に挟まれている角は ∠D です。よって ∠A = ∠D が「間の角」になります。"
    },
    {
      id: "s1-l2-3", step: "step1", level: "2", rule: "SASの注意点(間でない角)",
      q: "図の △ABC と △DEF では AB=DE=6cm, BC=EF=5cm, ∠C=∠F=50° が等しいです。この条件だけで必ず合同と言えるか？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["6cm", "5cm", ""], angleMarks: [0, 0, 2], angleTexts: ["", "", "50°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["6cm", "5cm", ""], angleMarks: [0, 0, 2], angleTexts: ["", "", "50°"] }
      },
      choices: [
        "合同とは言えない（∠C と ∠F は 2辺の「間の角」ではないため）",
        "2組の辺と1つの角が等しいので必ず合同である",
        "3辺がわかるので合同である",
        "1辺と両端の角が等しいので合同である"
      ],
      hint: "辺6cmと辺5cmに挟まれている「間の角」は ∠B と ∠E ですが、図で等しいのは ∠C と ∠F です。",
      exp: "2組の辺（AB=DE, BC=EF）の「間の角」は ∠B と ∠E です。間の角でない ∠C=∠F が等しいだけでは（2通りの三角形が作れてしまう場合があり）、必ず合同とは言えません。"
    },
    {
      id: "s1-l2-4", step: "step1", level: "2", rule: "回転図形とSAS",
      q: "図の △PQR と △MNK について、PQ=MN=5, PR=MK=7, ∠P=∠M=45° が成り立つとき、合同の表記と根拠の正しい組み合わせはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: 10, sideMarks: [1, 0, 2], sideTexts: ["5", "", "7"], angleMarks: [1, 0, 0], angleTexts: ["45°", "", ""] },
        tri2: { labels: ["M", "N", "K"], rotDeg: -28, flip: true, sideMarks: [1, 0, 2], sideTexts: ["5", "", "7"], angleMarks: [1, 0, 0], angleTexts: ["45°", "", ""] }
      },
      choices: [
        "△PQR ≡ △MNK（2組の辺とその間の角がそれぞれ等しい）",
        "△PQR ≡ △NMK（2組の辺とその間の角がそれぞれ等しい）",
        "△PQR ≡ △MNK（1組の辺とその両端の角がそれぞれ等しい）",
        "△PQR ≡ △KMN（3組の辺がそれぞれ等しい）"
      ],
      hint: "45°の角を作る点 P↔M、辺5の相手 Q↔N、辺7の相手 R↔K の対応順を確認しましょう。",
      exp: "P↔M（45°の頂点）、Q↔N（辺5の先端）、R↔K（辺7の先端）が対応します。2辺とその間の角が等しいので △PQR ≡ △MNK です。"
    },
    {
      id: "s1-l2-5", step: "step1", level: "2", rule: "証明穴埋め(SAS)",
      q: "図のように AB=DE, ∠A=∠D がわかっています。「2組の辺とその間の角がそれぞれ等しい」で △ABC ≡ △DEF を証明するとき、［ ア ］に入れる条件はどれ？\n「△ABC と △DEF において、AB=DE, ［ ア ］, ∠A=∠D より…」",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["5", "", "?"], angleMarks: [1, 0, 0], angleTexts: ["48°", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 12, sideMarks: [1, 0, 2], sideTexts: ["5", "", "?"], angleMarks: [1, 0, 0], angleTexts: ["48°", "", ""] }
      },
      choices: [
        "AC = DF",
        "BC = EF",
        "∠B = ∠E",
        "∠C = ∠F"
      ],
      hint: "∠A が「間の角」になるためには、辺 AB ともう1本どの辺が A に接していればよいでしょう？",
      exp: "∠A を挟む2つの辺は AB と AC、∠D を挟む2つの辺は DE と DF です。よって AC=DF を条件に入れれば SAS が完成します。"
    },
    {
      id: "s1-l2-6", step: "step1", level: "2", rule: "間の角の特定",
      q: "図のように BC=EF=8, CA=FD=6 のとき、「2組の辺とその間の角がそれぞれ等しい（SAS）」を使うために必要な角の等式はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 2], sideTexts: ["", "8", "6"], angleMarks: [0, 0, 1], angleTexts: ["", "", "?"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 16, sideMarks: [0, 1, 2], sideTexts: ["", "8", "6"], angleMarks: [0, 0, 1], angleTexts: ["", "", "?"] }
      },
      choices: [
        "∠C = ∠F",
        "∠A = ∠D",
        "∠B = ∠E",
        "∠B = ∠F"
      ],
      hint: "辺 BC(8) と 辺 CA(6) が共通してつながっている頂点は C です。",
      exp: "BC と CA に挟まれた角は ∠C、EF と FD に挟まれた角は ∠F です。よって ∠C = ∠F が間の角になります。"
    },
    {
      id: "s1-l2-7", step: "step1", level: "2", rule: "SASの注意点(間でない角)",
      q: "図で PQ=XY=5, PR=XZ=7, ∠Q=∠Y=62° がわかっています。この条件だけで △PQR ≡ △XYZ と断定できる？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["5", "", "7"], angleMarks: [0, 1, 0], angleTexts: ["", "62°", ""] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: -14, sideMarks: [1, 0, 2], sideTexts: ["5", "", "7"], angleMarks: [0, 1, 0], angleTexts: ["", "62°", ""] }
      },
      choices: [
        "断定できない（∠Q と ∠Y は PQ と PR の間の角ではない）",
        "断定できる（2組の辺と1つの角が等しいため）",
        "断定できる（3辺が同じになるため）",
        "断定できる（ASA が使えるため）"
      ],
      hint: "辺 PQ(5) と 辺 PR(7) に挟まれている角は ∠P と ∠X ですが、62° がついているのはどこ？",
      exp: "2辺 PQ, PR の間の角は ∠P です。∠Q=∠Y=62° は間の角ではない（SSA）ため、合同とは断定できません。"
    },
    {
      id: "s1-l2-8", step: "step1", level: "2", rule: "辺の補完(SAS)",
      q: "図で BC=EF=9cm, ∠B=∠E=55° がわかっています。SAS で合同を言うには、あとどの辺が等しければよい？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["?", "9cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "55°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, flip: true, sideMarks: [0, 1, 0], sideTexts: ["?", "9cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "55°", ""] }
      },
      choices: [
        "AB = DE",
        "AC = DF",
        "AB = DF",
        "AC = DE"
      ],
      hint: "∠B(55°) を間の角にするには、辺 BC(9cm) と、B につながるもう1本の辺が必要です。",
      exp: "∠B を作る2辺は BC と AB、∠E を作る2辺は EF と DE です。よって AB = DE があれば SAS が成立します。"
    },
    {
      id: "s1-l2-9", step: "step1", level: "2", rule: "対応する頂点の順(SAS)",
      q: "図で AB=FE=5, BC=ED=8, ∠B=∠E=70° のとき、△ABC と合同になる三角形を対応順に書いたものはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5", "8", ""], angleMarks: [0, 1, 0], angleTexts: ["", "70°", ""] },
        tri2: { labels: ["F", "E", "D"], rotDeg: -20, sideMarks: [1, 2, 0], sideTexts: ["5", "8", ""], angleMarks: [0, 1, 0], angleTexts: ["", "70°", ""] }
      },
      choices: [
        "△ABC ≡ △FED",
        "△ABC ≡ △DEF",
        "△ABC ≡ △EFD",
        "△ABC ≡ △FDE"
      ],
      hint: "70°の B↔E、辺5の相手 A↔F、辺8の相手 C↔D の順です。",
      exp: "A↔F, B↔E, C↔D の対応になるので △ABC ≡ △FED です。"
    },
    {
      id: "s1-l2-10", step: "step1", level: "2", rule: "合同から言える結論(SAS)",
      q: "図で AB=DE=4, AC=DF=6, ∠A=∠D=50° より △ABC ≡ △DEF が言えます。このとき確実に等しくなる辺のペアはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["4", "", "6"], angleMarks: [1, 0, 0], angleTexts: ["50°", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, flip: true, sideMarks: [1, 0, 2], sideTexts: ["4", "", "6"], angleMarks: [1, 0, 0], angleTexts: ["50°", "", ""] }
      },
      choices: [
        "BC = EF",
        "BC = DE",
        "AB = EF",
        "AC = DE"
      ],
      hint: "50°の角（∠A, ∠D）の向かい側にある辺どうしが対応します。",
      exp: "SAS で △ABC ≡ △DEF が言えるので、対応する3本目の辺 BC = EF も等しくなります。"
    },
    {
      id: "s1-l2-11", step: "step1", level: "2", rule: "直角も間の角(SAS)",
      q: "図のように ∠B=∠E=90° で、AB=DE=5cm, BC=EF=12cm のとき、合同の根拠として最も直接的なものはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5cm", "12cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "90°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -12, sideMarks: [1, 2, 0], sideTexts: ["5cm", "12cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "90°", ""] }
      },
      choices: [
        "2組の辺とその間の角がそれぞれ等しい（SAS）",
        "3組の辺がそれぞれ等しい（SSS）",
        "1組の辺とその両端の角がそれぞれ等しい（ASA）",
        "直角があるだけでは合同にならない"
      ],
      hint: "直角（90°）をはさむ2つの辺（5cm と 12cm）が等しいことに注目！",
      exp: "90°でも一般の角と同じように「AB=DE, BC=EF とその間の角 ∠B=∠E=90°」が揃えば SAS で合同が言えます。"
    },
    {
      id: "s1-l2-12", step: "step1", level: "2", rule: "SASと外角・補角",
      q: "図で AB=DE=5, BC=EF=7 で、∠B の外角が 120°、∠E が 60° とわかっています。∠B を求めて SAS を使えるか？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5", "7", ""], angleMarks: [0, 1, 0], angleTexts: ["", "外120°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 10, sideMarks: [1, 2, 0], sideTexts: ["5", "7", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] }
      },
      choices: [
        "使える（∠B = 180° - 120° = 60° = ∠E となり、2辺と間の角が等しい）",
        "使えない（120° ≠ 60° だから間の角が違う）",
        "使えない（外角は証明に使えないため）",
        "3組の辺が等しいを使う"
      ],
      hint: "一直線は 180° なので、外角が 120° なら内角 ∠B は 180° - 120° です。",
      exp: "∠B = 180° - 120° = 60° なので ∠B = ∠E。よって AB=DE, BC=EF, ∠B=∠E より SAS が成立します。"
    },
    {
      id: "s1-l2-13", step: "step1", level: "2", rule: "証明穴埋め(SAS)",
      q: "証明文「△PQR と △XYZ において、PQ=XY, PR=XZ, ［ ア ］。よって 2組の辺とその間の角がそれぞれ等しいので、△PQR ≡ △XYZ。」［ ア ］はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["6", "", "8"], angleMarks: [1, 0, 0], angleTexts: ["?", "", ""] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: 20, flip: true, sideMarks: [1, 0, 2], sideTexts: ["6", "", "8"], angleMarks: [1, 0, 0], angleTexts: ["?", "", ""] }
      },
      choices: [
        "∠P = ∠X",
        "∠Q = ∠Y",
        "∠R = ∠Z",
        "QR = YZ"
      ],
      hint: "PQ と PR に挟まれている「間の角」を選びます。",
      exp: "PQ と PR の間の角は ∠P、XY と XZ の間の角は ∠X です。よって ∠P = ∠X を入れます。"
    },
    {
      id: "s1-l2-14", step: "step1", level: "2", rule: "中点を使ったSAS",
      q: "図で AB=DE=8cm、点 M は AB の中点、点 N は DE の中点、さらに BC=EF=6cm, ∠B=∠E=40° です。MB=NE=4cm と BC=EF から使える合同条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["M", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["4cm", "6cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "40°", ""] },
        tri2: { labels: ["N", "E", "F"], rotDeg: -14, sideMarks: [1, 2, 0], sideTexts: ["4cm", "6cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "40°", ""] }
      },
      choices: [
        "2組の辺とその間の角がそれぞれ等しい（MB=NE, BC=EF, ∠B=∠E）",
        "3組の辺がそれぞれ等しい",
        "1組の辺とその両端の角がそれぞれ等しい",
        "中点だけでは辺の長さが決まらないので合同ではない"
      ],
      hint: "中点より MB = 8÷2 = 4cm、NE = 8÷2 = 4cm となり、∠B と ∠E が間の角です。",
      exp: "MB=NE=4cm, BC=EF=6cm, ∠B=∠E=40° が揃うため SAS で △MBC ≡ △NEF になります。"
    },
    {
      id: "s1-l2-15", step: "step1", level: "2", rule: "SAS判定ミスを防ぐ",
      q: "「AB=DE, AC=DF, ∠A=∠D」で合同を言おうとするとき、もし誤って「∠B=∠E」と書いてしまったら何がまずい？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["5", "", "7"], angleMarks: [1, 2, 0], angleTexts: ["∠A", "∠B", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [1, 0, 2], sideTexts: ["5", "", "7"], angleMarks: [1, 2, 0], angleTexts: ["∠D", "∠E", ""] }
      },
      choices: [
        "∠B と ∠E は 2辺 AB, AC（DE, DF）の「間の角」ではないため、SAS の条件を満たさない",
        "∠B と ∠E の大きさが 90° 未満だから使えない",
        "辺より先に角を書かないといけないため",
        "文字の順番が逆だから使えない"
      ],
      hint: "SAS は必ず「2辺がくっついている頂点の角（間の角）」でなければなりません。",
      exp: "AB と AC の間の角は ∠A です。∠B は AC に接していないので、AB=DE, AC=DF と組にしても SAS にはなりません。"
    },
    // --- Level 2 後半40%: ステップバイステップ証明問題（10問） ---
    {
      id: "s1-l2-p1", step: "step1", level: "2", rule: "段階証明(SAS)",
      q: "【ステップ証明①】図のように AB=DE=5cm, BC=EF=7cm, ∠B=∠E=60° です。ステップ順に △ABC ≡ △DEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [1, 2, 0], sideTexts: ["5cm", "7cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "最初に調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △EFD において", "△ABD と △CEF において", "∠B と ∠E において"],
          hint: "A↔D, B↔E, C↔F の対応順です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から言える「2辺」と「間の角」を1つずつ必要なだけ積み上げよう。",
          required: ["AB = DE", "BC = EF", "∠B = ∠E"],
          distractors: ["AC = DF", "∠A = ∠D", "∠C = ∠F"],
          hint: "5cm(AB,DE), 7cm(BC,EF) とその間の 60°(∠B,∠E) を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・結論",
          prompt: "根拠となる合同条件と結論のセットを選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の角がそれぞれ等しいので、△ABC ≡ △DEF"],
          hint: "2辺と間の角（SAS）が揃いました。"
        }
      ],
      hint: "2辺の等式と「間の角」を並べてから、SAS の根拠につなぎます。",
      exp: "【完成した証明】\n△ABC と △DEF において、\nAB=DE, BC=EF, ∠B=∠E。\n2組の辺とその間の角がそれぞれ等しいので、\n△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l2-p2", step: "step1", level: "2", rule: "段階証明(SAS)",
      q: "【ステップ証明②】図のように AB=DE=6cm, AC=DF=8cm, ∠A=∠D=45° です。頂点 A（D）を挟む2辺の形で証明を組み立てよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["6cm", "", "8cm"], angleMarks: [1, 0, 0], angleTexts: ["45°", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -16, flip: true, sideMarks: [1, 0, 2], sideTexts: ["6cm", "", "8cm"], angleMarks: [1, 0, 0], angleTexts: ["45°", "", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応順に並んだ三角形の組を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △FDE において", "△ACB と △DEF において", "△ABC と △EDF において"],
          hint: "45°の A↔D、6cmの B↔E、8cmの C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図からわかる2組の辺と間の角を1つずつ必要なだけ積み上げよう。",
          required: ["AB = DE", "AC = DF", "∠A = ∠D (=45°)"],
          distractors: ["BC = EF", "∠B = ∠E", "∠C = ∠F"],
          hint: "6cm(AB,DE), 8cm(AC,DF) と、それに挟まれた 45°(∠A,∠D) を積みます。"
        },
        {
          tag: "③ 根拠・結論",
          prompt: "根拠と結論を完成させよう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "条件が足りないため合同とは言えない"],
          hint: "AB, AC と間の角 ∠A が揃いました。"
        }
      ],
      hint: "裏返った図でも、45°を挟む2辺が 6cm と 8cm であることを読み取ればOKです。",
      exp: "【完成した証明】\n△ABC と △DEF において、AB=DE, AC=DF, ∠A=∠D。\n2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l2-p3", step: "step1", level: "2", rule: "段階証明(SAS)",
      q: "【ステップ証明③】図のように PQ=MN=5, QR=NK=9, ∠Q=∠N=72° です。回転した △MNK との合同をステップ順に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: 6, sideMarks: [1, 2, 0], sideTexts: ["5", "9", ""], angleMarks: [0, 1, 0], angleTexts: ["", "72°", ""] },
        tri2: { labels: ["M", "N", "K"], rotDeg: -26, sideMarks: [1, 2, 0], sideTexts: ["5", "9", ""], angleMarks: [0, 1, 0], angleTexts: ["", "72°", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応順に並んだ三角形を選ぼう。",
          choices: ["△PQR と △MNK において", "△PQR と △NMK において", "△PQR と △KMN において", "△PRQ と △MNK において"],
          hint: "72°の Q↔N、辺5の P↔M、辺9の R↔K です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から言える辺と角の条件を1つずつ積み上げよう。",
          required: ["PQ = MN", "QR = NK", "∠Q = ∠N"],
          distractors: ["PR = MK", "∠P = ∠M", "PQ = NK"],
          hint: "5 と 9 に挟まれた 72° の角を1つずつ選びます。"
        },
        {
          tag: "③ 根拠",
          prompt: "合同条件（根拠）を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "対頂角は等しいので"],
          hint: "2つの辺とその間の角が等しいことから決まります。"
        },
        {
          tag: "④ 結論",
          prompt: "結論を選ぼう。",
          choices: ["△PQR ≡ △MNK である", "△PQR ≡ △MKN である", "PR // MK である", "∠P = 72° である"],
          hint: "P↔M, Q↔N, R↔K の順に ≡ で結びます。"
        }
      ],
      hint: "間の角の頂点（Q と N）が同じ位置（2番目）にくるか確認するとミスを防げます。",
      exp: "【完成した証明】\n△PQR と △MNK において、PQ=MN, QR=NK, ∠Q=∠N。\n2組の辺とその間の角がそれぞれ等しいので、△PQR ≡ △MNK である。"
    },
    {
      id: "s1-l2-p4", step: "step1", level: "2", rule: "段階証明(SAS→辺)",
      q: "【ステップ証明④】図のように BC=EF=7, CA=FD=5, ∠C=∠F=58° のとき、「AB = DE であること」を合同を使って証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 2], sideTexts: ["?", "7", "5"], angleMarks: [0, 0, 1], angleTexts: ["", "", "58°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 16, sideMarks: [0, 1, 2], sideTexts: ["?", "7", "5"], angleMarks: [0, 0, 1], angleTexts: ["", "", "58°"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "まず調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △EFD において", "△ACB と △DEF において", "辺 AB と DE において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から使える条件を1つずつ積み上げよう（結論 AB=DE は使えません！）。",
          required: ["BC = EF", "CA = FD", "∠C = ∠F"],
          distractors: ["AB = DE（これから示す結論）", "∠B = ∠E", "∠A = ∠D"],
          hint: "7, 5 と間の角 58°(∠C,∠F) を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "条件から導かれる根拠と合同式を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の角が等しいので、△ABC ≡ △DEF"],
          hint: "BC と CA に挟まれた ∠C が等しいので SAS です。"
        },
        {
          tag: "④ 最終結論",
          prompt: "最後に AB = DE を導く締めの1文を選ぼう。",
          choices: ["合同な図形の対応する辺は等しいので、AB = DE", "合同な図形の対応する角は等しいので、AB = DE", "対頂角は等しいので、AB = DE", "3組の辺が等しいので、AB = DE"],
          hint: "辺が等しいことを言うための性質を選びます。"
        }
      ],
      hint: "「△ABC ≡ △DEF を示す → 対応する辺は等しい → AB=DE」の順です。",
      exp: "【完成した証明】\n△ABC と △DEF において、BC=EF, CA=FD, ∠C=∠F。\n2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF。\n合同な図形の対応する辺は等しいので、AB = DE である。"
    },
    {
      id: "s1-l2-p5", step: "step1", level: "2", rule: "段階証明(SAS×外角)",
      q: "【ステップ証明⑤】図で AB=DE=5, BC=EF=8 で、∠B の外角が 115°、∠E = 65° です。∠B を計算で求めたうえで △ABC ≡ △DEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5", "8", ""], angleMarks: [0, 1, 0], angleTexts: ["", "外115°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -14, sideMarks: [1, 2, 0], sideTexts: ["5", "8", ""], angleMarks: [0, 1, 0], angleTexts: ["", "65°", ""] }
      },
      steps: [
        {
          tag: "① 角の計算",
          prompt: "まず外角 115° から内角 ∠B の大きさを求めよう。",
          choices: ["∠B = 180° - 115° = 65°", "∠B = 115°", "∠B = 90° - 65° = 25°", "∠B = 360° - 115° = 245°"],
          hint: "一直線の角 180° から外角を引きます。"
        },
        {
          tag: "② 対象",
          prompt: "調べる2つの三角形を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△BAC と △DEF において", "辺 AB と DE において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "計算した ∠B も含めて、必要な条件を1つずつ積み上げよう。",
          required: ["AB = DE", "BC = EF", "∠B = ∠E (=65°)"],
          distractors: ["∠A = ∠D", "AC = DF", "∠B = 115°"],
          hint: "5, 8 と間の角 ∠B=∠E(=65°) を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・結論",
          prompt: "根拠と結論の正しいペアを選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DFE"],
          hint: "2辺と間の角が揃いました。"
        }
      ],
      hint: "まず ∠B = 180° - 115° = 65° を作って ∠B = ∠E を言うのが第一歩です。",
      exp: "【完成した証明】\n∠B = 180° - 115° = 65° より ∠B = ∠E。\n△ABC と △DEF において、AB=DE, BC=EF, ∠B=∠E。\n2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l2-p6", step: "step1", level: "2", rule: "段階証明(SAS)",
      q: "【ステップ証明⑥】図で AB=YX=6, BC=XZ=9, ∠B=∠X=48° です。反転・回転した △YXZ との合同をステップ順に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: -6, sideMarks: [1, 2, 0], sideTexts: ["6", "9", ""], angleMarks: [0, 1, 0], angleTexts: ["", "48°", ""] },
        tri2: { labels: ["Y", "X", "Z"], rotDeg: 24, flip: true, sideMarks: [1, 2, 0], sideTexts: ["6", "9", ""], angleMarks: [0, 1, 0], angleTexts: ["", "48°", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応順に並んだ三角形のペアを選ぼう。",
          choices: ["△ABC と △YXZ において", "△ABC と △XYZ において", "△ABC と △ZXY において", "△ABC と △XZY において"],
          hint: "48°の B↔X、辺6の A↔Y、辺9の C↔Z です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から読み取れる辺と角の条件を1つずつ積み上げよう。",
          required: ["AB = YX", "BC = XZ", "∠B = ∠X"],
          distractors: ["AB = XY", "AC = YZ", "∠A = ∠Y"],
          hint: "長さ 6, 9 と間の角 48° を対応順に1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "合同の根拠となる条件を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "錯角がそれぞれ等しいので"],
          hint: "SAS の条件名を選びます。"
        },
        {
          tag: "④ 結論",
          prompt: "最終結論を選ぼう。",
          choices: ["△ABC ≡ △YXZ である", "△ABC ≡ △XYZ である", "△ABC ≡ △YZX である", "AC // YZ である"],
          hint: "①で宣言した対応順で結びます。"
        }
      ],
      hint: "間の角（48°）が B と X なので、2番目どうしに対応させます。",
      exp: "【完成した証明】\n△ABC と △YXZ において、AB=YX, BC=XZ, ∠B=∠X。\n2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △YXZ である。"
    },
    {
      id: "s1-l2-p7", step: "step1", level: "2", rule: "段階証明(SAS)",
      q: "【ステップ証明⑦】図のように ∠A=∠D=90°, AB=DE=5cm, AC=DF=12cm の2つの直角三角形があります。SAS を使って合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["5cm", "", "12cm"], angleMarks: [1, 0, 0], angleTexts: ["90°", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, sideMarks: [1, 0, 2], sideTexts: ["5cm", "", "12cm"], angleMarks: [1, 0, 0], angleTexts: ["90°", "", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "注目する2つの三角形を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△BAC と △DEF において", "辺 AB と DF において"],
          hint: "90°の A↔D、5cmの B↔E、12cmの C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図からわかる2辺と間の角の条件を1つずつ積み上げよう。",
          required: ["AB = DE", "AC = DF", "∠A = ∠D (=90°)"],
          distractors: ["BC = EF", "∠B = ∠E", "∠C = ∠F"],
          hint: "90° を挟む 5cm(AB,DE) と 12cm(AC,DF) を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "根拠となる合同条件を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "2組の角が等しいので"],
          hint: "直角をはさむ2辺が等しいので通常の SAS でOKです。"
        },
        {
          tag: "④ 結論",
          prompt: "最終結論を選ぼう。",
          choices: ["△ABC ≡ △DEF である", "△ABC ≡ △EFD である", "BC = 12cm である", "∠B = 45° である"],
          hint: "2つの三角形が合同であることを結論にします。"
        }
      ],
      hint: "斜辺 BC, EF がわかっていないので「直角三角形の合同条件」ではなく普通の SAS を使います。",
      exp: "【完成した証明】\n△ABC と △DEF において、AB=DE, AC=DF, ∠A=∠D。\n2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l2-p8", step: "step1", level: "2", rule: "段階証明(SAS)",
      q: "【ステップ証明⑧】図で AB=DE=8cm、MはABの中点、NはDEの中点で、さらに BC=EF=5cm, ∠B=∠E=50° です。△MBC ≡ △NEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["M", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["4cm", "5cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "50°", ""] },
        tri2: { labels: ["N", "E", "F"], rotDeg: -12, flip: true, sideMarks: [1, 2, 0], sideTexts: ["4cm", "5cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "50°", ""] }
      },
      steps: [
        {
          tag: "① 中点から",
          prompt: "M, N が中点であることから言える辺の等式はどれ？",
          choices: ["MB = NE (= 4cm)", "MC = NF", "BC = EF", "MB = EF"],
          hint: "8cm の半分がそれぞれ MB と NE です。"
        },
        {
          tag: "② 対象",
          prompt: "証明する2つの三角形を宣言しよう。",
          choices: ["△MBC と △NEF において", "△MBC と △NFE において", "△MCB と △NEF において", "∠B と ∠E において"],
          hint: "M↔N, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "中点から得た辺も含めて、条件を1つずつ積み上げよう。",
          required: ["MB = NE (=4cm)", "BC = EF", "∠B = ∠E"],
          distractors: ["MC = NF", "∠M = ∠N", "∠C = ∠F"],
          hint: "4cm(MB,NE), 5cm(BC,EF) と間の角 50°(∠B,∠E) を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・結論",
          prompt: "根拠と結論を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△MBC ≡ △NEF", "3組の辺がそれぞれ等しいので、△MBC ≡ △NEF", "1組の辺とその両端の角がそれぞれ等しいので、△MBC ≡ △NEF", "2組の辺とその間の角がそれぞれ等しいので、△MBC ≡ △NFE"],
          hint: "MB=NE, BC=EF とその間の角 ∠B=∠E が揃いました。"
        }
      ],
      hint: "中点の情報からまず MB=NE=4cm を導くのがポイントです。",
      exp: "【完成した証明】\nM, N はそれぞれ AB, DE の中点より MB = NE = 4cm。\n△MBC と △NEF において、MB=NE, BC=EF, ∠B=∠E。\n2組の辺とその間の角がそれぞれ等しいので △MBC ≡ △NEF である。"
    },
    {
      id: "s1-l2-p9", step: "step1", level: "2", rule: "段階証明(SAS→角)",
      q: "【ステップ証明⑨】図のように KL=RS=7, LM=ST=10, ∠L=∠S=54° のとき、「∠K = ∠R であること」を段階的に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["K", "L", "M"], rotDeg: 6, sideMarks: [1, 2, 0], sideTexts: ["7", "10", ""], angleMarks: [0, 1, 0], angleTexts: ["", "54°", ""] },
        tri2: { labels: ["R", "S", "T"], rotDeg: -16, sideMarks: [1, 2, 0], sideTexts: ["7", "10", ""], angleMarks: [0, 1, 0], angleTexts: ["", "54°", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "注目する2つの三角形を宣言しよう。",
          choices: ["△KLM と △RST において", "△KLM と △RTS において", "△KML と △RST において", "∠K と ∠R において"],
          hint: "K↔R, L↔S, M↔T です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図の仮定から言える条件を1つずつ積み上げよう（結論 ∠K=∠R は使えない！）。",
          required: ["KL = RS", "LM = ST", "∠L = ∠S"],
          distractors: ["∠K = ∠R（これから示す結論）", "KM = RT", "∠M = ∠T"],
          hint: "7, 10 と間の角 54°(∠L,∠S) を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "根拠と合同式の正しい組み合わせを選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△KLM ≡ △RST", "1組の辺とその両端の角がそれぞれ等しいので、△KLM ≡ △RST", "3組の辺がそれぞれ等しいので、△KLM ≡ △RST", "2組の辺とその間の角がそれぞれ等しいので、△KLM ≡ △RTS"],
          hint: "7 と 10 と間の角 54° より SAS、対応は K↔R, L↔S, M↔T です。"
        },
        {
          tag: "④ 最終結論",
          prompt: "合同の次に続ける最終ステップを選ぼう。",
          choices: ["合同な図形の対応する角は等しいので、∠K = ∠R", "合同な図形の対応する辺は等しいので、∠K = ∠R", "対頂角は等しいので、∠K = ∠R", "錯角は等しいので、∠K = ∠R"],
          hint: "角の等しさを結論づける言葉を選びます。"
        }
      ],
      hint: "まず SAS で △KLM ≡ △RST を言い、そこから対応する角 ∠K = ∠R を導きます。",
      exp: "【完成した証明】\n△KLM と △RST において、KL=RS, LM=ST, ∠L=∠S。\n2組の辺とその間の角がそれぞれ等しいので、△KLM ≡ △RST。\n合同な図形の対応する角は等しいので、∠K = ∠R である。"
    },
    {
      id: "s1-l2-p10", step: "step1", level: "2", rule: "段階証明(SAS)",
      q: "【ステップ証明⑩】図のように PQ=XY=a, PR=XZ=b, ∠P=∠X=40° と文字で表された2つの三角形の合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: -8, sideMarks: [1, 0, 2], sideTexts: ["a", "", "b"], angleMarks: [1, 0, 0], angleTexts: ["40°", "", ""] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: 22, flip: true, sideMarks: [1, 0, 2], sideTexts: ["a", "", "b"], angleMarks: [1, 0, 0], angleTexts: ["40°", "", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応順に並んだ三角形を選ぼう。",
          choices: ["△PQR と △XYZ において", "△PQR と △YXZ において", "△PQR と △ZXY において", "△PRQ と △XYZ において"],
          hint: "40°の P↔X、辺aの Q↔Y、辺bの R↔Z です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から得られる条件（2辺と間の角）を1つずつ積み上げよう。",
          required: ["PQ = XY (=a)", "PR = XZ (=b)", "∠P = ∠X (=40°)"],
          distractors: ["QR = YZ", "∠Q = ∠Y", "PQ = XZ"],
          hint: "a=a, b=b と間の角 40° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "根拠となる合同条件を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "同位角が等しいので"],
          hint: "2辺と間の角が等しいことから決まります。"
        },
        {
          tag: "④ 結論",
          prompt: "結論を選ぼう。",
          choices: ["△PQR ≡ △XYZ である", "△PQR ≡ △XZY である", "QR = a + b である", "∠Q = ∠Z である"],
          hint: "①の対応順で ≡ を結びます。"
        }
      ],
      hint: "文字 a, b で表されていても、40°を挟む2辺なら SAS が成り立ちます。",
      exp: "【完成した証明】\n△PQR と △XYZ において、PQ=XY (=a), PR=XZ (=b), ∠P=∠X (=40°)。\n2組の辺とその間の角がそれぞれ等しいので、△PQR ≡ △XYZ である。"
    },

    // --- Level 3: 1辺とその両端の角がそれぞれ等しい（ASA） ---
    {
      id: "s1-l3-1", step: "step1", level: "3", rule: "合同条件(ASA)",
      q: "図のように BC=EF=8cm, ∠B=∠E=50°, ∠C=∠F=65° のとき、△ABC ≡ △DEF の根拠となる条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "8cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "50°", "65°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "8cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "50°", "65°"] }
      },
      choices: [
        "1組の辺とその両端の角がそれぞれ等しい",
        "2組の辺とその間の角がそれぞれ等しい",
        "3組の辺がそれぞれ等しい",
        "直角三角形の斜辺と1つの鋭角が等しい"
      ],
      hint: "辺BC（8cm）の両端についている2つの角（50°と65°）がそれぞれ等しくなっています。",
      exp: "【条件】BC=EF=8cm（1組の辺）と、その両端にある ∠B=∠E=50°, ∠C=∠F=65°。\n【根拠】1組の辺とその両端の角がそれぞれ等しい より合同です。"
    },
    {
      id: "s1-l3-2", step: "step1", level: "3", rule: "両端の角を見抜く",
      q: "図のように AB=DE=7cm, ∠A=∠D=40° がわかっています。「1組の辺とその両端の角がそれぞれ等しい（ASA）」を使うには、あとどの条件が必要？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["7cm", "", ""], angleMarks: [1, 2, 0], angleTexts: ["40°", "?", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -10, sideMarks: [1, 0, 0], sideTexts: ["7cm", "", ""], angleMarks: [1, 2, 0], angleTexts: ["40°", "?", ""] }
      },
      choices: [
        "∠B = ∠E",
        "BC = EF",
        "AC = DF",
        "∠C = ∠F（計算せず直接の両端として）"
      ],
      hint: "等しい辺 AB（DE）の両端の点は A と B（D と E）です。",
      exp: "辺AB の両端の角は ∠A と ∠B、辺DE の両端の角は ∠D と ∠E です。したがって ∠B = ∠E が加われば ASA がそのまま使えます。"
    },
    {
      id: "s1-l3-3", step: "step1", level: "3", rule: "内角の和を使ったASA",
      q: "図で BC=EF=6cm, ∠B=∠E=50°, ∠A=∠D=70° がわかっています。三角形の内角の和を使うと、△ABC ≡ △DEF は言える？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "6cm", ""], angleMarks: [2, 1, 0], angleTexts: ["70°", "50°", "?"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [0, 1, 0], sideTexts: ["", "6cm", ""], angleMarks: [2, 1, 0], angleTexts: ["70°", "50°", "?"] }
      },
      choices: [
        "言える（∠C=∠F=60° が導けるので、1組の辺とその両端の角がそれぞれ等しくなる）",
        "言えない（両端の角ではないので絶対に合同にならない）",
        "言える（3組の辺が等しくなるため）",
        "言えない（辺が2本以上わかっていないため）"
      ],
      hint: "180° − (70° + 50°) で ∠C と ∠F の大きさを計算してみましょう。",
      exp: "三角形の内角の和は180°なので ∠C = ∠F = 180° − (70°+50°) = 60° となります。よって BC=EF の両端の角（∠B=∠E, ∠C=∠F）が揃い、ASA で合同と言えます！"
    },
    {
      id: "s1-l3-4", step: "step1", level: "3", rule: "回転図形とASA",
      q: "図のように QR=YZ=9, ∠Q=∠Y=55°, ∠R=∠Z=45° のとき、正しい合同式と対応する辺はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "9", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "45°"] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: -22, flip: true, sideMarks: [0, 1, 0], sideTexts: ["", "9", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "45°"] }
      },
      choices: [
        "△PQR ≡ △XYZ、また PQ = XY",
        "△PQR ≡ △XZY、また PQ = XZ",
        "△PQR ≡ △YXZ、また PQ = YX",
        "△PQR ≡ △ZXY、また PQ = ZX"
      ],
      hint: "55°の Q↔Y、45°の R↔Z、残りの P↔X の順に対応します。",
      exp: "【条件】QR=YZ, ∠Q=∠Y, ∠R=∠Z\n【根拠】1組の辺とその両端の角がそれぞれ等しい\n【結論】△PQR ≡ △XYZ（合同な図形の対応する辺は等しいので PQ = XY）です。"
    },
    {
      id: "s1-l3-5", step: "step1", level: "3", rule: "証明穴埋め(ASA)",
      q: "図のように AC=DF, ∠A=∠D, ∠C=∠F が与えられた証明の締めくくりとして、正しいものはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 6, sideMarks: [0, 0, 1], sideTexts: ["", "", "8"], angleMarks: [1, 0, 2], angleTexts: ["42°", "", "68°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -12, sideMarks: [0, 0, 1], sideTexts: ["", "", "8"], angleMarks: [1, 0, 2], angleTexts: ["42°", "", "68°"] }
      },
      choices: [
        "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF",
        "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF",
        "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF",
        "2組の角とその間の角が等しいので、△ABC ≡ △DEF"
      ],
      hint: "等しいのは辺 AC (=DF) の1本と、その両端にある ∠A (=∠D), ∠C (=∠F) です。",
      exp: "条件が「辺1つ（AC=DF）」と「両端の角2つ（∠A=∠D, ∠C=∠F）」なので、根拠は「1組の辺とその両端の角がそれぞれ等しい」となります。"
    },
    {
      id: "s1-l3-6", step: "step1", level: "3", rule: "両端の角の特定",
      q: "図のように AB=DE=10, ∠A=∠D=35° のとき、「1組の辺とその両端の角がそれぞれ等しい（ASA）」をそのまま使うには、あとどの角が等しければよい？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["10", "", ""], angleMarks: [1, 2, 0], angleTexts: ["35°", "?", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, flip: true, sideMarks: [1, 0, 0], sideTexts: ["10", "", ""], angleMarks: [1, 2, 0], angleTexts: ["35°", "?", ""] }
      },
      choices: [
        "∠B = ∠E",
        "∠C = ∠F（計算せず両端として）",
        "BC = EF",
        "AC = DF"
      ],
      hint: "辺 AB の両端は A と B、辺 DE の両端は D と E です。",
      exp: "辺 AB(=DE) の両端にある角は ∠A(=∠D) と ∠B(=∠E) です。したがって ∠B = ∠E が加われば ASA が直接使えます。"
    },
    {
      id: "s1-l3-7", step: "step1", level: "3", rule: "どの辺ならASA？",
      q: "図のように ∠B=∠E=55°, ∠C=∠F=70° がわかっています。この2つの角を「両端の角」とする ASA を使うには、どの辺が等しければよい？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "?", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "70°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -14, sideMarks: [0, 1, 0], sideTexts: ["", "?", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "70°"] }
      },
      choices: [
        "BC = EF",
        "AB = DE（両端を直接使わない場合）",
        "AC = DE",
        "BC = DF"
      ],
      hint: "∠B(55°) と ∠C(70°) に挟まれている辺はどこでしょう？",
      exp: "∠B と ∠C を両端に持つ辺は BC、∠E と ∠F を両端に持つ辺は EF です。よって BC = EF ならそのまま ASA が成立します。"
    },
    {
      id: "s1-l3-8", step: "step1", level: "3", rule: "内角の和とASA",
      q: "図で AB=DE=6cm, ∠A=∠D=45°, ∠C=∠F=65° がわかっています。三角形の内角の和を使って合同と言えるか？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["6cm", "", ""], angleMarks: [1, 0, 2], angleTexts: ["45°", "?", "65°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [1, 0, 0], sideTexts: ["6cm", "", ""], angleMarks: [1, 0, 2], angleTexts: ["45°", "?", "65°"] }
      },
      choices: [
        "言える（∠B=∠E=70° が求まるので、AB=DE とその両端の角で ASA）",
        "言えない（∠C は AB の端ではないので絶対に使えない）",
        "言える（3組の辺がそれぞれ等しくなるため）",
        "言えない（辺が2本わからないため）"
      ],
      hint: "180° - (45° + 65°) で ∠B と ∠E が求まります！",
      exp: "内角の和 180° より ∠B = ∠E = 180° - 110° = 70°。すると AB=DE=6cm の両端の角（∠A=∠D, ∠B=∠E）が揃うため ASA で合同です！"
    },
    {
      id: "s1-l3-9", step: "step1", level: "3", rule: "対応順の罠(ASA)",
      q: "図で BC=ZX=9, ∠B=∠Z=50°, ∠C=∠X=60° のとき、△ABC と合同になる三角形を対応順に書いたものはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "9", ""], angleMarks: [0, 1, 2], angleTexts: ["", "50°", "60°"] },
        tri2: { labels: ["Y", "Z", "X"], rotDeg: 22, flip: true, sideMarks: [0, 1, 0], sideTexts: ["", "9", ""], angleMarks: [0, 1, 2], angleTexts: ["", "50°", "60°"] }
      },
      choices: [
        "△ABC ≡ △YZX",
        "△ABC ≡ △XYZ",
        "△ABC ≡ △ZYX",
        "△ABC ≡ △YXZ"
      ],
      hint: "50°の B↔Z、60°の C↔X、残りの A↔Y の順に対応させます。",
      exp: "B↔Z, C↔X, A↔Y の対応なので、△ABC ≡ △YZX と書きます。"
    },
    {
      id: "s1-l3-10", step: "step1", level: "3", rule: "合同にならない注意(ASA)",
      q: "図で ∠A=∠D=50°, ∠B=∠E=70°, BC=5cm, DF=5cm です。同じ 5cm が1組あるのに ASA で合同とは言えない理由は？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "5cm", ""], angleMarks: [1, 2, 0], angleTexts: ["50°", "70°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [0, 0, 1], sideTexts: ["", "", "5cm"], angleMarks: [1, 2, 0], angleTexts: ["50°", "70°", ""] }
      },
      choices: [
        "BC(70°と60°の間) と DF(50°と60°の間) は対応する辺ではないため",
        "角度の合計が 180° にならないため",
        "5cm は両端の角で挟めないため",
        "裏返っていないため"
      ],
      hint: "内角の和より ∠C=∠F=60°。BC の両端の角は 70°と60°、DF の両端の角は 50°と60° です！",
      exp: "BC は 70° と 60° を両端に持つ辺ですが、DF は 50° と 60° を両端に持つ辺であり、対応する辺どうしが等しくありません。"
    },
    {
      id: "s1-l3-11", step: "step1", level: "3", rule: "ASAの結論から辺を求める",
      q: "図のように AB=DE=7cm, ∠A=∠D=40°, ∠B=∠E=75° で、さらに AC=9cm のとき、DF の長さは？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["7cm", "", "9cm"], angleMarks: [1, 2, 0], angleTexts: ["40°", "75°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -16, flip: true, sideMarks: [1, 0, 0], sideTexts: ["7cm", "", "?"], angleMarks: [1, 2, 0], angleTexts: ["40°", "75°", ""] }
      },
      choices: [
        "9cm（ASA で合同なので、対応する辺 DF=AC=9cm）",
        "7cm",
        "16cm",
        "求められない"
      ],
      hint: "まず ASA で △ABC ≡ △DEF が言えます。対応する辺はどれ？",
      exp: "AB=DE, ∠A=∠D, ∠B=∠E より ASA で △ABC ≡ △DEF。よって対応する辺 DF = AC = 9cm です。"
    },
    {
      id: "s1-l3-12", step: "step1", level: "3", rule: "直角＋鋭角のASA",
      q: "図で BC=EF=8cm, ∠B=∠E=90°, ∠C=∠F=32° です。合同を言う根拠として最も自然なものはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "8cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "90°", "32°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [0, 1, 0], sideTexts: ["", "8cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "90°", "32°"] }
      },
      choices: [
        "1組の辺とその両端の角がそれぞれ等しい（ASA）",
        "2組の辺とその間の角がそれぞれ等しい（SAS）",
        "3組の辺がそれぞれ等しい（SSS）",
        "直角があるので合同条件は不要"
      ],
      hint: "辺 BC=EF の両端が 90° と 32° で等しくなっています。",
      exp: "直角を含む場合でも、1辺とその両端の角が等しければ 1組の辺とその両端の角がそれぞれ等しい（ASA）で合同が言えます。"
    },
    {
      id: "s1-l3-13", step: "step1", level: "3", rule: "証明穴埋め(ASA)",
      q: "証明文「△KLM と △RST において、KL=RS, ∠K=∠R, ［ ア ］。よって 1組の辺とその両端の角がそれぞれ等しいので、△KLM ≡ △RST。」［ ア ］はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["K", "L", "M"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["6", "", ""], angleMarks: [1, 2, 0], angleTexts: ["50°", "?", ""] },
        tri2: { labels: ["R", "S", "T"], rotDeg: -14, sideMarks: [1, 0, 0], sideTexts: ["6", "", ""], angleMarks: [1, 2, 0], angleTexts: ["50°", "?", ""] }
      },
      choices: [
        "∠L = ∠S",
        "∠M = ∠T",
        "LM = ST",
        "KM = RT"
      ],
      hint: "辺 KL(=RS) の両端の点のうち、K と R の次にもう一方の端は L と S です。",
      exp: "辺 KL の両端の角は ∠K と ∠L なので ∠L = ∠S を入れます。"
    },
    {
      id: "s1-l3-14", step: "step1", level: "3", rule: "内角の和の落とし穴",
      q: "図で BC=EF=7cm, ∠B=∠E=50°, ∠A=60°, ∠D=65° です。この2つの三角形は ASA で合同と言える？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "7cm", ""], angleMarks: [2, 1, 0], angleTexts: ["60°", "50°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 10, sideMarks: [0, 1, 0], sideTexts: ["", "7cm", ""], angleMarks: [2, 1, 0], angleTexts: ["65°", "50°", ""] }
      },
      choices: [
        "言えない（∠C=70°, ∠F=65° となり両端の角が一致しないため）",
        "言える（∠B=∠E と BC=EF があるため）",
        "言える（180°から引くと同じになるため）",
        "言える（2組の辺が等しいため）"
      ],
      hint: "実際に 180° - (50° + 60°) と 180° - (50° + 65°) を計算してみよう。",
      exp: "∠C = 180°-(50°+60°) = 70°、∠F = 180°-(50°+65°) = 65° となり ∠C ≠ ∠F。したがって合同ではありません。"
    },
    {
      id: "s1-l3-15", step: "step1", level: "3", rule: "外角から内角を求めてASA",
      q: "図で AC=DF=6, ∠A=∠D=50°, ∠C の外角=110°, ∠F=70° のとき、△ABC ≡ △DEF を言う根拠はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 0, 1], sideTexts: ["", "", "6"], angleMarks: [1, 0, 2], angleTexts: ["50°", "", "外110°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -14, sideMarks: [0, 0, 1], sideTexts: ["", "", "6"], angleMarks: [1, 0, 2], angleTexts: ["50°", "", "70°"] }
      },
      choices: [
        "∠C = 180° - 110° = 70° = ∠F となるので、1組の辺とその両端の角がそれぞれ等しい",
        "外角 110° ≠ 70° なので合同ではない",
        "2組の辺とその間の角がそれぞれ等しい",
        "3組の辺がそれぞれ等しい"
      ],
      hint: "外角 110° の隣にある内角 ∠C は 180° - 110° です。",
      exp: "∠C = 180° - 110° = 70° = ∠F。すると AC=DF の両端の角（∠A=∠D, ∠C=∠F）が揃うので ASA が成立します。"
    },
    // --- Level 3 後半40%: ステップバイステップ証明問題（10問） ---
    {
      id: "s1-l3-p1", step: "step1", level: "3", rule: "段階証明(ASA)",
      q: "【ステップ証明①】図のように BC=EF=8cm, ∠B=∠E=50°, ∠C=∠F=65° です。ステップ順に △ABC ≡ △DEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "8cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "50°", "65°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [0, 1, 0], sideTexts: ["", "8cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "50°", "65°"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "まず調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△BCA と △DEF において", "∠B と ∠E において"],
          hint: "50°の B↔E、65°の C↔F、残りの A↔D の順です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "1組の辺と両端の角を1つずつ必要なだけ積み上げよう。",
          required: ["BC = EF", "∠B = ∠E", "∠C = ∠F"],
          distractors: ["AB = DE", "AC = DF", "∠A = ∠D"],
          hint: "8cm の辺 BC=EF と、その両端にある 50°, 65° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・結論",
          prompt: "根拠と結論を完成させよう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "2組の角が等しいので、△ABC ≡ △DEF"],
          hint: "1辺と両端の角（ASA）が揃いました。"
        }
      ],
      hint: "辺の式1つ＋両端の角の式2つ → ASA の根拠 → 結論 の順で組み立てます。",
      exp: "【完成した証明】\n△ABC と △DEF において、BC=EF, ∠B=∠E, ∠C=∠F。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l3-p2", step: "step1", level: "3", rule: "段階証明(ASA)",
      q: "【ステップ証明②】図のように AB=DE=7cm, ∠A=∠D=40°, ∠B=∠E=75° です。裏返った △DEF との合同をステップ順に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: -6, sideMarks: [1, 0, 0], sideTexts: ["7cm", "", ""], angleMarks: [1, 2, 0], angleTexts: ["40°", "75°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 20, flip: true, sideMarks: [1, 0, 0], sideTexts: ["7cm", "", ""], angleMarks: [1, 2, 0], angleTexts: ["40°", "75°", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応する頂点の順に並べた1行目を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △EDF において", "△ABC と △FED において", "△ACB と △DEF において"],
          hint: "40°の A↔D、75°の B↔E、残りの C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から言える「1辺と両端の角」の条件を1つずつ積み上げよう。",
          required: ["AB = DE", "∠A = ∠D", "∠B = ∠E"],
          distractors: ["BC = EF", "∠C = ∠F", "AB = DF"],
          hint: "7cm の辺 AB(=DE) とその両端 40°, 75° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "使う合同条件（根拠）を選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "直角三角形の斜辺と1つの鋭角がそれぞれ等しいので"],
          hint: "ASA の日本語表記を選びます。"
        },
        {
          tag: "④ 結論",
          prompt: "証明の結論を選ぼう。",
          choices: ["△ABC ≡ △DEF である", "△ABC ≡ △DFE である", "△ABC ∽ △DEF のみ", "AC // DF である"],
          hint: "対応順に注意して ≡ で結びます。"
        }
      ],
      hint: "裏返っていても 7cm の両端の角度（40° と 75°）を見れば同じ形とわかります。",
      exp: "【完成した証明】\n△ABC と △DEF において、AB=DE, ∠A=∠D, ∠B=∠E。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l3-p3", step: "step1", level: "3", rule: "段階証明(内角の和→ASA)",
      q: "【ステップ証明③】図で BC=EF=6cm, ∠B=∠E=50°, ∠A=∠D=70° です。内角の和を使って両端の角を揃えてから、△ABC ≡ △DEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "6cm", ""], angleMarks: [2, 1, 0], angleTexts: ["70°", "50°", "?"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [0, 1, 0], sideTexts: ["", "6cm", ""], angleMarks: [2, 1, 0], angleTexts: ["70°", "50°", "?"] }
      },
      steps: [
        {
          tag: "① 内角の和",
          prompt: "まず三角形の内角の和を使って、BC(=EF) のもう片方の端の角（∠C と ∠F）を求めよう。",
          choices: ["∠C = ∠F = 180° - (70° + 50°) = 60°", "∠C = ∠F = 70° - 50° = 20°", "∠C = ∠F = 90° - 50° = 40°", "∠C と ∠F は求められない"],
          hint: "三角形の3つの内角の和は 180° です。"
        },
        {
          tag: "② 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "辺 BC と EF において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "計算した ∠C=∠F も含め、ASA に使う条件を1つずつ積み上げよう。",
          required: ["BC = EF", "∠B = ∠E", "∠C = ∠F (=60°)"],
          distractors: ["AB = DE", "AC = DF", "∠C = 70°"],
          hint: "BC=EF と、その両端にある ∠B=∠E, ∠C=∠F(=60°) を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・結論",
          prompt: "根拠と結論のセットを選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DFE"],
          hint: "1辺 BC=EF とその両端の角が揃いました。"
        }
      ],
      hint: "70° と 50° から 60° を導き、BC の両端（50° と 60°）を揃えるのがカギです！",
      exp: "【完成した証明】\n三角形の内角の和より ∠C = ∠F = 180°-(70°+50°) = 60°。\n△ABC と △DEF において、BC=EF, ∠B=∠E, ∠C=∠F。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l3-p4", step: "step1", level: "3", rule: "段階証明(ASA→辺)",
      q: "【ステップ証明④】図で QR=YZ=9, ∠Q=∠Y=55°, ∠R=∠Z=45° のとき、「PQ = XY であること」を合同から導く証明を完成させよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["?", "9", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "45°"] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: -20, flip: true, sideMarks: [0, 1, 0], sideTexts: ["?", "9", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "45°"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "まず調べる2つの三角形を宣言しよう。",
          choices: ["△PQR と △XYZ において", "△PQR と △XZY において", "△PQR と △YXZ において", "辺 PQ と XY において"],
          hint: "P↔X, Q↔Y, R↔Z の順です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から使える条件を1つずつ積み上げよう（結論 PQ=XY は使えない！）。",
          required: ["QR = YZ", "∠Q = ∠Y", "∠R = ∠Z"],
          distractors: ["PQ = XY（これから示す結論）", "PR = XZ", "∠P = ∠X"],
          hint: "9 の辺 QR=YZ と、その両端の 55°, 45° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "根拠と合同式の組み合わせを選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△PQR ≡ △XYZ", "2組の辺とその間の角がそれぞれ等しいので、△PQR ≡ △XYZ", "3組の辺がそれぞれ等しいので、△PQR ≡ △XYZ", "1組の辺とその両端の角がそれぞれ等しいので、△PQR ≡ △XZY"],
          hint: "QR とその両端の角 ∠Q, ∠R が等しく、対応は P↔X, Q↔Y, R↔Z です。"
        },
        {
          tag: "④ 最終結論",
          prompt: "合同の次に続ける最終結論の1文を選ぼう。",
          choices: ["合同な図形の対応する辺は等しいので、PQ = XY", "合同な図形の対応する角は等しいので、PQ = XY", "平行線の錯角より、PQ = XY", "内角の和より、PQ = XY"],
          hint: "辺 PQ と XY が等しい理由を述べます。"
        }
      ],
      hint: "ASA で合同を示してから「対応する辺は等しいので PQ=XY」と結びます。",
      exp: "【完成した証明】\n△PQR と △XYZ において、QR=YZ, ∠Q=∠Y, ∠R=∠Z。\n1組の辺とその両端の角がそれぞれ等しいので、△PQR ≡ △XYZ。\n合同な図形の対応する辺は等しいので、PQ = XY である。"
    },
    {
      id: "s1-l3-p5", step: "step1", level: "3", rule: "段階証明(ASA)",
      q: "【ステップ証明⑤】図で AC=DF=8, ∠A=∠D=42°, ∠C=∠F=68° のとき、△ABC ≡ △DEF をステップ順に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 6, sideMarks: [0, 0, 1], sideTexts: ["", "", "8"], angleMarks: [1, 0, 2], angleTexts: ["42°", "", "68°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -12, sideMarks: [0, 0, 1], sideTexts: ["", "", "8"], angleMarks: [1, 0, 2], angleTexts: ["42°", "", "68°"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "注目する三角形の組を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △EFD において", "△ACB と △DEF において", "辺 AC と DF において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "AC=DF と両端の角を1つずつ必要なだけ積み上げよう。",
          required: ["AC = DF", "∠A = ∠D", "∠C = ∠F"],
          distractors: ["AB = DE", "BC = EF", "∠B = ∠E"],
          hint: "8 の辺 AC=DF とその両端 42°, 68° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "合同条件（根拠）を選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "対頂角は等しいので"],
          hint: "辺1つとその両端の角2つです。"
        },
        {
          tag: "④ 結論",
          prompt: "最終結論を選ぼう。",
          choices: ["△ABC ≡ △DEF である", "△ABC ≡ △FED である", "BC = 8 である", "∠B = 68° である"],
          hint: "対応順に ≡ で結びます。"
        }
      ],
      hint: "辺 AC の両端は A と C、辺 DF の両端は D と F です。",
      exp: "【完成した証明】\n△ABC と △DEF において、AC=DF, ∠A=∠D, ∠C=∠F。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l3-p6", step: "step1", level: "3", rule: "段階証明(ASA)",
      q: "【ステップ証明⑥】図のように AB=YX=9, ∠A=∠Y=48°, ∠B=∠X=62° のとき、頂点順を揃えて証明を組み立てよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["9", "", ""], angleMarks: [1, 2, 0], angleTexts: ["48°", "62°", ""] },
        tri2: { labels: ["Y", "X", "Z"], rotDeg: 22, flip: true, sideMarks: [1, 0, 0], sideTexts: ["9", "", ""], angleMarks: [1, 2, 0], angleTexts: ["48°", "62°", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "角度の対応（48°の A↔Y, 62°の B↔X）に合わせて対象三角形を並べよう。",
          choices: ["△ABC と △YXZ において", "△ABC と △XYZ において", "△ABC と △ZXY において", "△ABC と △XZY において"],
          hint: "A↔Y, B↔X, C↔Z の順です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "対応順に気をつけて条件を1つずつ積み上げよう。",
          required: ["AB = YX", "∠A = ∠Y", "∠B = ∠X"],
          distractors: ["AB = XY", "AC = YZ", "∠C = ∠Z"],
          hint: "9 の辺 AB=YX と両端 48°, 62° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "根拠となる合同条件を選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "2組の角がそれぞれ等しいので"],
          hint: "1辺と両端の角です。"
        },
        {
          tag: "④ 結論",
          prompt: "結論を選ぼう。",
          choices: ["△ABC ≡ △YXZ である", "△ABC ≡ △XYZ である", "△ABC ≡ △ZYX である", "∠C = 62° である"],
          hint: "①で揃えた頂点順で結びます。"
        }
      ],
      hint: "まず 48° と 62° の対応点から「A↔Y, B↔X, C↔Z」を決めるのがコツです。",
      exp: "【完成した証明】\n△ABC と △YXZ において、AB=YX, ∠A=∠Y, ∠B=∠X。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △YXZ である。"
    },
    {
      id: "s1-l3-p7", step: "step1", level: "3", rule: "段階証明(外角→ASA)",
      q: "【ステップ証明⑦】図で BC=EF=7, ∠B=∠E=55° で、∠C の外角=115°, ∠F=65° です。∠C を計算で求めてから合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "7", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "外115°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -14, sideMarks: [0, 1, 0], sideTexts: ["", "7", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "65°"] }
      },
      steps: [
        {
          tag: "① 内角の計算",
          prompt: "まず ∠C の外角 115° から内角 ∠C を求めよう。",
          choices: ["∠C = 180° - 115° = 65° (= ∠F)", "∠C = 115°", "∠C = 180° - 55° = 125°", "∠C = 115° - 55° = 60°"],
          hint: "隣り合う内角と外角の和は 180° です。"
        },
        {
          tag: "② 対象",
          prompt: "証明する2つの三角形を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "辺 BC と EF において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "求めた ∠C=∠F も含めて条件を1つずつ積み上げよう。",
          required: ["BC = EF", "∠B = ∠E", "∠C = ∠F (=65°)"],
          distractors: ["AB = DE", "∠A = ∠D", "∠C = 115°"],
          hint: "7 の辺 BC=EF と、両端 55°, 65° を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・結論",
          prompt: "根拠と結論の正しいペアを選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DFE"],
          hint: "ASA で対応順は A↔D, B↔E, C↔F です。"
        }
      ],
      hint: "外角から内角 ∠C = 65° を出すと、∠C = ∠F が言えて ASA につながります。",
      exp: "【完成した証明】\n∠C = 180° - 115° = 65° より ∠C = ∠F。\n△ABC と △DEF において、BC=EF, ∠B=∠E, ∠C=∠F。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l3-p8", step: "step1", level: "3", rule: "段階証明(ASA)",
      q: "【ステップ証明⑧】図のように ∠B=∠E=90°, ∠C=∠F=35°, BC=EF=10cm の直角三角形について、ASA を使って合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "10cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "90°", "35°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 16, flip: true, sideMarks: [0, 1, 0], sideTexts: ["", "10cm", ""], angleMarks: [0, 1, 2], angleTexts: ["", "90°", "35°"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "注目する2つの三角形を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △EFD において", "△BAC と △DEF において", "辺 BC と EF において"],
          hint: "90°の B↔E、35°の C↔F、残りの A↔D です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から言える辺と両端の角を1つずつ積み上げよう。",
          required: ["BC = EF", "∠B = ∠E (=90°)", "∠C = ∠F (=35°)"],
          distractors: ["AB = DE", "AC = DF", "∠A = ∠D"],
          hint: "10cm の辺 BC=EF とその両端 90°, 35° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "合同条件（根拠）を選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "2組の角がそれぞれ等しいので"],
          hint: "10cm の両端の角が等しいことから ASA が使えます。"
        },
        {
          tag: "④ 結論",
          prompt: "最終結論を選ぼう。",
          choices: ["△ABC ≡ △DEF である", "△ABC ≡ △EDF である", "AB = 10cm である", "∠A = 90° である"],
          hint: "対応順に ≡ で結びます。"
        }
      ],
      hint: "斜辺 AC, DF がなくても、底辺 BC=EF とその両端 90°, 35° で ASA がバッチリ使えます。",
      exp: "【完成した証明】\n△ABC と △DEF において、BC=EF, ∠B=∠E, ∠C=∠F。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l3-p9", step: "step1", level: "3", rule: "段階証明(内角の和→ASA→辺)",
      q: "【ステップ証明⑨】図で AB=DE=5cm, ∠A=∠D=50°, ∠C=∠F=60° のとき、「BC = EF であること」までを段階的に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["5cm", "?", ""], angleMarks: [1, 0, 2], angleTexts: ["50°", "", "60°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -16, sideMarks: [1, 0, 0], sideTexts: ["5cm", "?", ""], angleMarks: [1, 0, 2], angleTexts: ["50°", "", "60°"] }
      },
      steps: [
        {
          tag: "① 内角の和",
          prompt: "AB=DE の両端の角を揃えるため、∠B と ∠E を求めよう。",
          choices: ["∠B = ∠E = 180° - (50° + 60°) = 70°", "∠B = ∠E = 50° + 60° = 110°", "∠B = ∠E = 60°", "∠B と ∠E は決まらない"],
          hint: "三角形の内角の和 180° から 50° と 60° を引きます。"
        },
        {
          tag: "② 対象",
          prompt: "証明する2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "辺 BC と EF において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "求めた ∠B=∠E も含め、ASA に使う条件を1つずつ積み上げよう（結論 BC=EF は使わないこと！）。",
          required: ["AB = DE", "∠A = ∠D", "∠B = ∠E (=70°)"],
          distractors: ["BC = EF（これから示す結論）", "AC = DF", "∠B = 60°"],
          hint: "BC=EF は結論なので仮定に使えません！5cm の AB=DE とその両端を積みます。"
        },
        {
          tag: "④ 根拠・合同",
          prompt: "根拠と合同式のペアを選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "2組の角がそれぞれ等しいので、△ABC ∽ △DEF"],
          hint: "AB=DE とその両端 ∠A=∠D, ∠B=∠E が揃いました。"
        },
        {
          tag: "⑤ 最終結論",
          prompt: "合同の次に続ける最終ステップはどれ？",
          choices: ["合同な図形の対応する辺は等しいので、BC = EF", "合同な図形の対応する角は等しいので、BC = EF", "平行線の同位角より、BC = EF", "内角の和より、BC = EF"],
          hint: "辺の長さが等しい結論を述べます。"
        }
      ],
      hint: "内角の和で ∠B=∠E を準備 → ASA で合同 → 対応する辺 BC=EF の4ステップです！",
      exp: "【完成した証明】\n三角形の内角の和より ∠B = ∠E = 180°-(50°+60°) = 70°。\n△ABC と △DEF において、AB=DE, ∠A=∠D, ∠B=∠E。\n1組の辺とその両端の角がそれぞれ等しいので △ABC ≡ △DEF。\n合同な図形の対応する辺は等しいので BC = EF である。"
    },
    {
      id: "s1-l3-p10", step: "step1", level: "3", rule: "段階証明(ASA)",
      q: "【ステップ証明⑩】図のように KM=RT=11, ∠K=∠R=46°, ∠M=∠T=64° のとき、△KLM ≡ △RST をステップ順に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["K", "L", "M"], rotDeg: -10, sideMarks: [0, 0, 1], sideTexts: ["", "", "11"], angleMarks: [1, 0, 2], angleTexts: ["46°", "", "64°"] },
        tri2: { labels: ["R", "S", "T"], rotDeg: 20, flip: true, sideMarks: [0, 0, 1], sideTexts: ["", "", "11"], angleMarks: [1, 0, 2], angleTexts: ["46°", "", "64°"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応順に正しく並べた三角形の宣言を選ぼう。",
          choices: ["△KLM と △RST において", "△KLM と △TSR において", "△KLM と △SRT において", "△KML と △RST において"],
          hint: "46°の K↔R、64°の M↔T、残りの L↔S です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "1辺とその両端の角を1つずつ必要なだけ積み上げよう。",
          required: ["KM = RT", "∠K = ∠R", "∠M = ∠T"],
          distractors: ["KL = RS", "LM = ST", "∠L = ∠S"],
          hint: "11 の辺 KM(=RT) と両端 46°, 64° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "根拠となる合同条件を選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "対頂角は等しいので"],
          hint: "1辺とその両端の角です。"
        },
        {
          tag: "④ 結論",
          prompt: "最後の結論を選ぼう。",
          choices: ["△KLM ≡ △RST である", "△KLM ≡ △RTS である", "KL // RS である", "∠L = 46° である"],
          hint: "K↔R, L↔S, M↔T の順に ≡ で結びます。"
        }
      ],
      hint: "辺 KM の両端は ∠K と ∠M です。",
      exp: "【完成した証明】\n△KLM と △RST において、KM=RT, ∠K=∠R, ∠M=∠T。\n1組の辺とその両端の角がそれぞれ等しいので、△KLM ≡ △RST である。"
    },

    // --- Level 4: 3つの条件ミックス練習 ---
    {
      id: "s1-l4-1", step: "step1", level: "4", rule: "ミックス判定",
      q: "図の △ABC と △PQR の印と数値を見て、使われている合同条件（または判定）として正しいものを選ぼう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: -10, sideMarks: [1, 2, 0], sideTexts: ["6", "8", ""], angleMarks: [0, 1, 0], angleTexts: ["", "52°", ""] },
        tri2: { labels: ["P", "Q", "R"], rotDeg: 22, sideMarks: [1, 2, 0], sideTexts: ["6", "8", ""], angleMarks: [0, 1, 0], angleTexts: ["", "52°", ""] }
      },
      choices: [
        "2組の辺とその間の角がそれぞれ等しい（SAS）",
        "3組の辺がそれぞれ等しい（SSS）",
        "1組の辺とその両端の角がそれぞれ等しい（ASA）",
        "条件が足りず合同とは言えない"
      ],
      hint: "印がついているのは「辺2本（6と8）」と「その間の角（52°）」です。",
      exp: "AB=PQ=6, BC=QR=8 と、その2辺に挟まれた ∠B=∠Q=52° が等しいので「2組の辺とその間の角がそれぞれ等しい（SAS）」です。"
    },
    {
      id: "s1-l4-2", step: "step1", level: "4", rule: "ミックス判定",
      q: "図の △ABC と △XYZ について、正しい合同条件と結論はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["5cm", "", ""], angleMarks: [1, 2, 0], angleTexts: ["90°", "35°", ""] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: 18, flip: true, sideMarks: [1, 0, 0], sideTexts: ["5cm", "", ""], angleMarks: [1, 2, 0], angleTexts: ["90°", "35°", ""] }
      },
      choices: [
        "1組の辺とその両端の角がそれぞれ等しい（△ABC ≡ △XYZ）",
        "2組の辺とその間の角がそれぞれ等しい（△ABC ≡ △XYZ）",
        "3組の辺がそれぞれ等しい（△ABC ≡ △XYZ）",
        "合同とは言えない"
      ],
      hint: "辺AB（5cm）の両端の角（90° と 35°）に注目しましょう。",
      exp: "AB=XY=5cm の両端にある ∠A=∠X=90°, ∠B=∠Y=35° が等しいため、ASA（1組の辺とその両端の角がそれぞれ等しい）で合同です。"
    },
    {
      id: "s1-l4-3", step: "step1", level: "4", rule: "合同にならない罠",
      q: "図のように ∠A=∠D=70°, ∠B=∠E=50°, ∠C=∠F=60°（3組の角がすべて等しい）の2つの三角形があります。合同と言える？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 0, 0], sideTexts: ["", "", ""], angleMarks: [1, 2, 3], angleTexts: ["70°", "50°", "60°"], scale: 0.88 },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [0, 0, 0], sideTexts: ["", "", ""], angleMarks: [1, 2, 3], angleTexts: ["70°", "50°", "60°"], scale: 1.08 }
      },
      choices: [
        "合同とは言えない（形は同じ「相似」でも、大きさが違う可能性があるため）",
        "3組の角がそれぞれ等しいので合同である",
        "1組の辺とその両端の角が等しいので合同である",
        "3組の辺がそれぞれ等しいので合同である"
      ],
      hint: "辺の長さが1つも書かれていません。コピー機で拡大・縮小した2つの三角形をイメージしてみましょう。",
      exp: "3つの角がすべて同じでも、拡大・縮小した「相似」な三角形は無数にあります。合同を言うには、少なくとも1組以上の「辺」の等しさが不可欠です。"
    },
    {
      id: "s1-l4-4", step: "step1", level: "4", rule: "ミックス判定",
      q: "図の △ABC と △DEF の条件から、確実に言えることはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: -10, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "7"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 25, flip: true, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "7"] }
      },
      choices: [
        "3組の辺がそれぞれ等しいので △ABC ≡ △DEF、よって ∠B = ∠E",
        "2組の辺とその間の角がそれぞれ等しいので △ABC ≡ △DEF",
        "1組の辺とその両端の角がそれぞれ等しいので △ABC ≡ △DFE",
        "角度がわからないので合同とは言えない"
      ],
      hint: "3辺が 5, 8, 7 で揃っています。合同と言えたあと何が結論できるでしょう？",
      exp: "【条件】AB=DE=5, BC=EF=8, CA=FD=7\n【根拠】3組の辺がそれぞれ等しい\n【結論】△ABC ≡ △DEF。合同な三角形の対応する角は等しいので ∠B = ∠E も言えます。"
    },
    {
      id: "s1-l4-5", step: "step1", level: "4", rule: "正しい条件の選び方",
      q: "図で AB=DE=5, ∠B=∠E=60° がわかっています。この2つに加えて「1つだけ」条件を足して必ず合同にしたいとき、使ってはいけない（合同にならない）条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["5", "", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["5", "", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] }
      },
      choices: [
        "AC = DF（間の角ではなくなってしまうため）",
        "BC = EF（2辺とその間の角 SAS になるため）",
        "∠A = ∠D（1辺とその両端の角 ASA になるため）",
        "∠C = ∠F（内角の和から ∠A=∠D が導けて ASA になるため）"
      ],
      hint: "BC=EF なら SAS、∠A=∠D なら ASA です。残りの1つはどうなるか確かめましょう。",
      exp: "AC=DF を足すと「2辺 AB, AC と間の角でない ∠B」となり、合同条件を満たしません（SSA）。正しい条件を選ぶ力を身につけましょう。"
    },
    {
      id: "s1-l4-6", step: "step1", level: "4", rule: "ミックス判定",
      q: "図のように PQ=XY=7cm, QR=YZ=5cm, RP=ZX=6cm です。使われている合同条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: 8, sideMarks: [1, 2, 3], sideTexts: ["7cm", "5cm", "6cm"] },
        tri2: { labels: ["X", "Y", "Z"], rotDeg: -18, flip: true, sideMarks: [1, 2, 3], sideTexts: ["7cm", "5cm", "6cm"] }
      },
      choices: [
        "3組の辺がそれぞれ等しい（SSS）",
        "2組の辺とその間の角がそれぞれ等しい（SAS）",
        "1組の辺とその両端の角がそれぞれ等しい（ASA）",
        "合同とは言えない"
      ],
      hint: "角度は書かれておらず、3辺の長さがすべて同じです。",
      exp: "PQ=XY, QR=YZ, RP=ZX と 3組の辺が等しいので SSS です。"
    },
    {
      id: "s1-l4-7", step: "step1", level: "4", rule: "ミックス判定(罠に注意)",
      q: "図で AB=DE=6, BC=EF=4, ∠C=∠F=50° です。この条件で △ABC ≡ △DEF と断定できる？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["6", "4", ""], angleMarks: [0, 0, 1], angleTexts: ["", "", "50°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 12, sideMarks: [1, 2, 0], sideTexts: ["6", "4", ""], angleMarks: [0, 0, 1], angleTexts: ["", "", "50°"] }
      },
      choices: [
        "断定できない（∠C, ∠F は 2辺の「間の角」ではないため）",
        "断定できる（2組の辺とその間の角 SAS）",
        "断定できる（1組の辺とその両端の角 ASA）",
        "断定できる（3組の辺 SSS）"
      ],
      hint: "6 と 4 の間の角は ∠B と ∠E ですが、50° がついているのはどこ？",
      exp: "AB と BC の間の角ではない ∠C が等しくても（SSA）、三角形は1通りに決まらず合同とは言えません。"
    },
    {
      id: "s1-l4-8", step: "step1", level: "4", rule: "条件の組み合わせ比較",
      q: "図で AB=DE=6cm, AC=DF=8cm がわかっています。「あと1つ」足すことで合同にできる条件の組み合わせとして正しいものはどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["6cm", "", "8cm"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -12, sideMarks: [1, 0, 2], sideTexts: ["6cm", "", "8cm"] }
      },
      choices: [
        "BC=EF（SSS） または ∠A=∠D（SAS）",
        "∠B=∠E（SAS） または ∠C=∠F（ASA）",
        "∠A=∠D（ASA） または ∠B=∠E（SSS）",
        "BC=EF（ASA） または ∠C=∠F（SAS）"
      ],
      hint: "あと3本目の辺を足せば SSS、2辺の間の角を足せば SAS になります。",
      exp: "BC=EF を足せば SSS、間の角 ∠A=∠D を足せば SAS で確実に合同になります。"
    },
    {
      id: "s1-l4-9", step: "step1", level: "4", rule: "ミックス判定",
      q: "図で BC=EF=8, ∠A=∠D=60°, ∠B=∠E=50° がわかっています。最も適切な判定はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "8", ""], angleMarks: [2, 1, 0], angleTexts: ["60°", "50°", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, flip: true, sideMarks: [0, 1, 0], sideTexts: ["", "8", ""], angleMarks: [2, 1, 0], angleTexts: ["60°", "50°", ""] }
      },
      choices: [
        "内角の和より ∠C=∠F=70° となるので、1組の辺とその両端の角がそれぞれ等しい（ASA）",
        "両端の角ではないので合同ではない",
        "2組の辺とその間の角がそれぞれ等しい（SAS）",
        "3組の辺がそれぞれ等しい（SSS）"
      ],
      hint: "辺が1本（BC=EF）＋角が2組（60°, 50°）あるので、残りの角 ∠C, ∠F を計算してみよう！",
      exp: "∠C = ∠F = 180° - (60°+50°) = 70°。よって BC=EF の両端の角が揃い ASA で合同です。"
    },
    {
      id: "s1-l4-10", step: "step1", level: "4", rule: "ミックス判定",
      q: "図で AC=DF=9, BC=EF=6, ∠C=∠F=65° がわかっています。このときの合同条件はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: -8, sideMarks: [0, 2, 1], sideTexts: ["", "6", "9"], angleMarks: [0, 0, 1], angleTexts: ["", "", "65°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 20, sideMarks: [0, 2, 1], sideTexts: ["", "6", "9"], angleMarks: [0, 0, 1], angleTexts: ["", "", "65°"] }
      },
      choices: [
        "2組の辺とその間の角がそれぞれ等しい（SAS）",
        "1組の辺とその両端の角がそれぞれ等しい（ASA）",
        "3組の辺がそれぞれ等しい（SSS）",
        "間の角ではないので合同とは言えない"
      ],
      hint: "辺 9(AC) と 辺 6(BC) に挟まれている角はどこでしょう？",
      exp: "AC と BC に挟まれた角が ∠C(=65°) なので「2組の辺とその間の角がそれぞれ等しい（SAS）」です。"
    },
    {
      id: "s1-l4-11", step: "step1", level: "4", rule: "不足条件を選ぶ(ASA vs SAS)",
      q: "図のように ∠A=∠D=45°, AC=DF=7 がわかっています。この状態から「1組の辺とその両端の角（ASA）」と「2組の辺とその間の角（SAS）」をそれぞれ成立させる条件の組み合わせは？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 0, 1], sideTexts: ["", "", "7"], angleMarks: [1, 0, 0], angleTexts: ["45°", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [0, 0, 1], sideTexts: ["", "", "7"], angleMarks: [1, 0, 0], angleTexts: ["45°", "", ""] }
      },
      choices: [
        "ASAなら ∠C=∠F（または∠B=∠E）、SASなら AB=DE",
        "ASAなら BC=EF、SASなら ∠B=∠E",
        "ASAなら AB=DE、SASなら ∠C=∠F",
        "ASAなら ∠C=∠F、SASなら BC=EF"
      ],
      hint: "AC のもう片方の端の角を足せば ASA、∠A を挟むもう1辺を足せば SAS です。",
      exp: "ASA には AC のもう片方の端 ∠C=∠F（または内角の和から ∠B=∠E）、SAS には ∠A を挟む辺 AB=DE が必要です。"
    },
    {
      id: "s1-l4-12", step: "step1", level: "4", rule: "合同にならない罠",
      q: "図で AB=5, BC=7, CA=8 と、DE=5, EF=7, FD=9 の2つの三角形があります。正しい判定はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5", "7", "8"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -10, sideMarks: [1, 2, 0], sideTexts: ["5", "7", "9"] }
      },
      choices: [
        "3組目の辺（8 と 9）が異なるので合同ではない",
        "2組の辺が等しいので合同である",
        "相似ではあるが合同ではない",
        "間の角が同じなら合同である"
      ],
      hint: "3辺が (5, 7, 8) と (5, 7, 9) なので形そのものが異なります。",
      exp: "3本目の辺が違うため SSS は使えず、合同でも相似でもありません。"
    },
    {
      id: "s1-l4-13", step: "step1", level: "4", rule: "ミックス判定(裏返し)",
      q: "図のように MN=RS=6, ∠M=∠R=50°, ∠N=∠S=65° のとき、根拠と合同式の正しい組はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["M", "N", "P"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["6", "", ""], angleMarks: [1, 2, 0], angleTexts: ["50°", "65°", ""] },
        tri2: { labels: ["R", "S", "T"], rotDeg: 26, flip: true, sideMarks: [1, 0, 0], sideTexts: ["6", "", ""], angleMarks: [1, 2, 0], angleTexts: ["50°", "65°", ""] }
      },
      choices: [
        "1組の辺とその両端の角がそれぞれ等しい（△MNP ≡ △RST）",
        "2組の辺とその間の角がそれぞれ等しい（△MNP ≡ △RST）",
        "3組の辺がそれぞれ等しい（△MNP ≡ △SRT）",
        "1組の辺とその両端の角がそれぞれ等しい（△MNP ≡ △TSR）"
      ],
      hint: "辺 MN=RS(=6) とその両端の角（50°, 65°）が揃っています。",
      exp: "MN=RS, ∠M=∠R, ∠N=∠S より ASA で △MNP ≡ △RST です。"
    },
    {
      id: "s1-l4-14", step: "step1", level: "4", rule: "文字式の対応判定",
      q: "2つの三角形で AB=QR=a, AC=QP=b, ∠A=∠Q=52° が成り立ちます。正しい合同式と根拠はどれ？",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["a", "", "b"], angleMarks: [1, 0, 0], angleTexts: ["52°", "", ""] },
        tri2: { labels: ["Q", "R", "P"], rotDeg: -22, sideMarks: [1, 0, 2], sideTexts: ["a", "", "b"], angleMarks: [1, 0, 0], angleTexts: ["52°", "", ""] }
      },
      choices: [
        "△ABC ≡ △QRP（2組の辺とその間の角がそれぞれ等しい）",
        "△ABC ≡ △PQR（2組の辺とその間の角がそれぞれ等しい）",
        "△ABC ≡ △QRP（1組の辺とその両端の角がそれぞれ等しい）",
        "△ABC ≡ △RPQ（3組の辺がそれぞれ等しい）"
      ],
      hint: "52°の A↔Q、辺aの B↔R、辺bの C↔P の対応です。",
      exp: "A↔Q, B↔R, C↔P より △ABC ≡ △QRP、根拠は SAS です。"
    },
    {
      id: "s1-l4-15", step: "step1", level: "4", rule: "3条件すべての使い分け",
      q: "三角形の合同条件「SSS・SAS・ASA」の3つに共通している必須ルールはどれ？",
      diagram: null,
      choices: [
        "どの条件も、少なくとも「1組以上の辺」が等しいことが必ず含まれる",
        "どの条件も、少なくとも「1組以上の角」が等しいことが必ず含まれる",
        "どの条件も、角度と辺の両方を測らないといけない",
        "どの条件も、同じ向きに並べて描かないと使えない"
      ],
      hint: "3つの角だけ等しくても（AAA）、大きさの違う「相似」になってしまいます。",
      exp: "SSS（辺3）、SAS（辺2角1）、ASA（辺1角2）のどれにも「辺が1組以上」入っています。大きさ（スケール）を確定させるためです。"
    },
    // --- Level 4 後半40%: ステップバイステップ証明問題（10問・3条件ミックス） ---
    {
      id: "s1-l4-p1", step: "step1", level: "4", rule: "段階証明(条件判定SSS)",
      q: "【ミックス証明①】図の △ABC と △DFE を見て、使える合同条件を自分で判断し、ステップ順に証明を完成させよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "6"] },
        tri2: { labels: ["D", "F", "E"], rotDeg: 24, flip: true, sideMarks: [1, 2, 3], sideTexts: ["5", "8", "6"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "長さ 5, 8, 6 の辺から対応する頂点順を見抜いて、最初の1行を選ぼう。",
          choices: ["△ABC と △DFE において", "△ABC と △DEF において", "△ABC と △FED において", "△ABC と △EDF において"],
          hint: "辺5と辺6の交点 A↔D、辺5と辺8の交点 B↔F、辺8と辺6の交点 C↔E です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から読み取れる等しい条件を1つずつ必要なだけ積み上げよう。",
          required: ["AB = DF", "BC = FE", "CA = ED"],
          distractors: ["AB = DE", "BC = EF", "∠B = ∠F"],
          hint: "角の情報はゼロなので、対応する3組の辺を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "どの合同条件が当てはまる？",
          choices: ["3組の辺がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "3組の角がそれぞれ等しいので"],
          hint: "3つの条件すべてが辺の等式です。"
        },
        {
          tag: "④ 結論",
          prompt: "証明の結論を選ぼう。",
          choices: ["△ABC ≡ △DFE である", "△ABC ≡ △DEF である", "△ABC ∽ △DFE である", "合同とは言えない"],
          hint: "対応順に注意して ≡ で結びます。"
        }
      ],
      hint: "まず「辺だけか、角もあるか」と「頂点の対応順（DFE）」を見極めよう！",
      exp: "【完成した証明】\n△ABC と △DFE において、AB=DF, BC=FE, CA=ED。\n3組の辺がそれぞれ等しいので、△ABC ≡ △DFE である。"
    },
    {
      id: "s1-l4-p2", step: "step1", level: "4", rule: "段階証明(条件判定SAS)",
      q: "【ミックス証明②】図の △PQR と △XZY を見て、適切な合同条件を見抜き、ステップ順に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["P", "Q", "R"], rotDeg: -6, sideMarks: [1, 2, 0], sideTexts: ["6cm", "9cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "54°", ""] },
        tri2: { labels: ["X", "Z", "Y"], rotDeg: 20, sideMarks: [1, 2, 0], sideTexts: ["6cm", "9cm", ""], angleMarks: [0, 1, 0], angleTexts: ["", "54°", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "54°の角と辺の長さから対応する頂点順を決めよう。",
          choices: ["△PQR と △XZY において", "△PQR と △XYZ において", "△PQR と △ZYX において", "△PRQ と △XZY において"],
          hint: "54°の Q↔Z、6cmの P↔X、9cmの R↔Y です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から読み取れる条件を1つずつ必要なだけ積み上げよう。",
          required: ["PQ = XZ", "QR = ZY", "∠Q = ∠Z"],
          distractors: ["PQ = XY", "PR = XY", "∠R = ∠Y"],
          hint: "6cm と 9cm の2辺、そして間の角 54° を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "3条件から使う合同条件を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "合同とは言えない"],
          hint: "2辺と1角、しかも角は2辺の間です。"
        },
        {
          tag: "④ 結論",
          prompt: "証明を締めくくろう。",
          choices: ["△PQR ≡ △XZY である", "△PQR ≡ △XYZ である", "△PQR ≡ △YXZ である", "PR // XY である"],
          hint: "対応順 XZY に気をつけよう。"
        }
      ],
      hint: "辺2・角1で「角が間の角」かつ「頂点 Z と Y が入れ替わっている」点に注意！",
      exp: "【完成した証明】\n△PQR と △XZY において、PQ=XZ, QR=ZY, ∠Q=∠Z。\n2組の辺とその間の角がそれぞれ等しいので、△PQR ≡ △XZY である。"
    },
    {
      id: "s1-l4-p3", step: "step1", level: "4", rule: "段階証明(条件判定ASA)",
      q: "【ミックス証明③】図の △ABC と △QRP を見て、合同条件を判定し、ステップ順に証明を完成させよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "7", ""], angleMarks: [0, 1, 2], angleTexts: ["", "48°", "64°"] },
        tri2: { labels: ["Q", "R", "P"], rotDeg: -22, flip: true, sideMarks: [0, 1, 0], sideTexts: ["", "7", ""], angleMarks: [0, 1, 2], angleTexts: ["", "48°", "64°"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "48°と64°の位置から対応する頂点順を決めよう。",
          choices: ["△ABC と △QRP において", "△ABC と △PQR において", "△ABC と △RPQ において", "△ABC と △QPR において"],
          hint: "48°の B↔R、64°の C↔P、残りの A↔Q です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から得られる条件を対応順に1つずつ積み上げよう。",
          required: ["BC = RP", "∠B = ∠R", "∠C = ∠P"],
          distractors: ["AB = QR", "AC = QP", "∠A = ∠Q"],
          hint: "長さ 7 の辺 BC(=RP) とその両端の角（48°, 64°）を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "当てはまる合同条件はどれ？",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので", "2組の辺とその間の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "2組の角が等しいので"],
          hint: "1辺と両端の2角が等しいです。"
        },
        {
          tag: "④ 結論",
          prompt: "最終結論を選ぼう。",
          choices: ["△ABC ≡ △QRP である", "△ABC ≡ △PQR である", "△ABC ≡ △RQP である", "AB // QR である"],
          hint: "A↔Q, B↔R, C↔P の順で結びます。"
        }
      ],
      hint: "辺1つ＋両端の角2つ → ASA。頂点順 QRP を正確に合わせよう！",
      exp: "【完成した証明】\n△ABC と △QRP において、BC=RP, ∠B=∠R, ∠C=∠P。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △QRP である。"
    },
    {
      id: "s1-l4-p4", step: "step1", level: "4", rule: "段階証明(内角の和×ASA)",
      q: "【ミックス証明④】図のように AB=DE=6, ∠A=∠D=55°, ∠C=∠F=50° です。隠れた角を計算で出して、合同と「BC = EF」を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 0], sideTexts: ["6", "?", ""], angleMarks: [1, 0, 2], angleTexts: ["55°", "", "50°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, sideMarks: [1, 0, 0], sideTexts: ["6", "?", ""], angleMarks: [1, 0, 2], angleTexts: ["55°", "", "50°"] }
      },
      steps: [
        {
          tag: "① 角の準備",
          prompt: "辺 AB=DE のもう一方の端（∠B と ∠E）を内角の和から求めよう。",
          choices: ["∠B = ∠E = 180° - (55° + 50°) = 75°", "∠B = ∠E = 55°", "∠B = ∠E = 90° - 50° = 40°", "∠B と ∠E は決まらない"],
          hint: "180° から 55° と 50° の合計を引きます。"
        },
        {
          tag: "② 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "辺 BC と EF において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "求めた ∠B=∠E も含め、ASA に使う条件を1つずつ積み上げよう（結論 BC=EF は使わない！）。",
          required: ["AB = DE", "∠A = ∠D", "∠B = ∠E (=75°)"],
          distractors: ["BC = EF（これから示す結論）", "AC = DF", "∠B = 50°"],
          hint: "6 の辺 AB=DE と、その両端 ∠A=∠D, ∠B=∠E(=75°) を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・合同",
          prompt: "合同条件と合同式のペアを選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DFE"],
          hint: "AB=DE とその両端の角が揃いました。"
        },
        {
          tag: "⑤ 最終結論",
          prompt: "△ABC ≡ △DEF に続く最後の結論はどれ？",
          choices: ["合同な図形の対応する辺は等しいので、BC = EF", "合同な図形の対応する角は等しいので、BC = EF", "対頂角は等しいので、BC = EF", "錯角は等しいので、BC = EF"],
          hint: "辺の長さが等しい結論を選びます。"
        }
      ],
      hint: "1辺＋2角のときは、内角の和で「両端の角」に直せば ASA が使えます。",
      exp: "【完成した証明】\n∠B = ∠E = 180°-(55°+50°) = 75°。\n△ABC と △DEF において、AB=DE, ∠A=∠D, ∠B=∠E。\n1組の辺とその両端の角がそれぞれ等しいので △ABC ≡ △DEF。\n対応する辺は等しいので BC = EF である。"
    },
    {
      id: "s1-l4-p5", step: "step1", level: "4", rule: "段階証明(条件判定SAS→角)",
      q: "【ミックス証明⑤】図のように AB=DE=8, AC=DF=10, ∠A=∠D=44° のとき、「∠B = ∠E であること」を段階的に証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["8", "", "10"], angleMarks: [1, 0, 0], angleTexts: ["44°", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: -16, flip: true, sideMarks: [1, 0, 2], sideTexts: ["8", "", "10"], angleMarks: [1, 0, 0], angleTexts: ["44°", "", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "∠B と ∠E において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から言える条件を1つずつ積み上げよう（結論 ∠B=∠E は使えない！）。",
          required: ["AB = DE", "AC = DF", "∠A = ∠D"],
          distractors: ["∠B = ∠E（これから示す結論）", "BC = EF", "∠C = ∠F"],
          hint: "8, 10 の2辺と、その間の角 44°(∠A,∠D) を1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "どの合同条件が使える？",
          choices: ["2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "直角三角形の斜辺と他の1辺が等しいので"],
          hint: "8 と 10 の2辺、そして間の角 44° です。"
        },
        {
          tag: "④ 合同・最終結論",
          prompt: "合同の次に導かれる結論の結びはどれ？",
          choices: ["△ABC ≡ △DEF。合同な図形の対応する角は等しいので、∠B = ∠E", "△ABC ≡ △DEF。合同な図形の対応する辺は等しいので、∠B = ∠E", "△ABC ≡ △DFE。よって ∠B = ∠E", "△ABC ∽ △DEF。よって ∠B = ∠E"],
          hint: "B に対応するのは E、角度を言うので「対応する角は等しい」を使います。"
        }
      ],
      hint: "「SAS で合同 → 対応する角は等しい → ∠B=∠E」の黄金パターンです。",
      exp: "【完成した証明】\n△ABC と △DEF において、AB=DE, AC=DF, ∠A=∠D。\n2組の辺とその間の角がそれぞれ等しいので △ABC ≡ △DEF。\n合同な図形の対応する角は等しいので ∠B = ∠E である。"
    },
    {
      id: "s1-l4-p6", step: "step1", level: "4", rule: "段階証明(周の長さ×SSS)",
      q: "【ミックス証明⑥】図のように AB=DE=4, BC=EF=6 で、2つの三角形の周の長さがともに 15 です。合同を証明して「∠C = ∠F」まで導こう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["4", "6", "?"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 14, sideMarks: [1, 2, 0], sideTexts: ["4", "6", "?"] }
      },
      steps: [
        {
          tag: "① 3辺目",
          prompt: "周の長さ 15 から、残りの辺 CA と FD を求めよう。",
          choices: ["CA = FD = 15 - (4 + 6) = 5", "CA = FD = 15 - 6 = 9", "CA = FD = 4 + 6 = 10", "CA と FD は等しくならない"],
          hint: "3辺の和が 15 です。"
        },
        {
          tag: "② 対象",
          prompt: "証明する2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "∠C と ∠F において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "求めた辺も含めて必要な条件を1つずつ積み上げよう（結論 ∠C=∠F は使えない！）。",
          required: ["AB = DE", "BC = EF", "CA = FD (=5)"],
          distractors: ["∠C = ∠F（これから示す結論）", "∠B = ∠E", "AB = FD"],
          hint: "角度はわかっていないので、3辺（4, 6, 5）を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・合同",
          prompt: "合同条件と合同式の組み合わせを選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DFE"],
          hint: "3本の辺が揃いました。"
        },
        {
          tag: "⑤ 最終結論",
          prompt: "最後の結びを選ぼう。",
          choices: ["合同な図形の対応する角は等しいので、∠C = ∠F", "合同な図形の対応する辺は等しいので、∠C = ∠F", "対頂角は等しいので、∠C = ∠F", "∠C + ∠F = 180°"],
          hint: "C に対応するのは F、角の等しさを結論にします。"
        }
      ],
      hint: "周の長さ → 3本目の辺 → SSS → 対応する角 ∠C=∠F の流れです。",
      exp: "【完成した証明】\n周が15より CA = FD = 15-(4+6) = 5。\n△ABC と △DEF において、AB=DE, BC=EF, CA=FD。\n3組の辺がそれぞれ等しいので △ABC ≡ △DEF。\n対応する角は等しいので ∠C = ∠F である。"
    },
    {
      id: "s1-l4-p7", step: "step1", level: "4", rule: "段階証明(中点×SAS)",
      q: "【ミックス証明⑦】図で AB=DE=10、MはABの中点、NはDEの中点で、BC=EF=6, ∠B=∠E=60° です。どの合同条件になるか見抜いて △MBC ≡ △NEF を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["M", "B", "C"], rotDeg: 0, sideMarks: [1, 2, 0], sideTexts: ["5", "6", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] },
        tri2: { labels: ["N", "E", "F"], rotDeg: -14, sideMarks: [1, 2, 0], sideTexts: ["5", "6", ""], angleMarks: [0, 1, 0], angleTexts: ["", "60°", ""] }
      },
      steps: [
        {
          tag: "① 中点",
          prompt: "M, N が中点であることから言える辺の条件は？",
          choices: ["MB = NE (= 5)", "MC = NF", "∠M = ∠N", "MB = BC"],
          hint: "10 の半分が MB と NE です。"
        },
        {
          tag: "② 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△MBC と △NEF において", "△MBC と △NFE において", "△MCB と △NEF において", "∠B と ∠E において"],
          hint: "M↔N, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "中点から得た辺も含め、必要な条件を1つずつ積み上げよう。",
          required: ["MB = NE (=5)", "BC = EF", "∠B = ∠E"],
          distractors: ["MC = NF", "∠M = ∠N", "∠C = ∠F"],
          hint: "5, 6 と間の角 60°(∠B,∠E) を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・結論",
          prompt: "使う合同条件と結論のセットを選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△MBC ≡ △NEF", "1組の辺とその両端の角がそれぞれ等しいので、△MBC ≡ △NEF", "3組の辺がそれぞれ等しいので、△MBC ≡ △NEF", "2組の辺とその間の角がそれぞれ等しいので、△MBC ≡ △NFE"],
          hint: "辺 MB(=5), 辺 BC(=6) とその間の角 ∠B(=60°) です。"
        }
      ],
      hint: "中点から MB=NE=5 を導けば、2辺と間の角（SAS）の形が見えます。",
      exp: "【完成した証明】\nM, N は AB, DE の中点より MB = NE = 5。\n△MBC と △NEF において、MB=NE, BC=EF, ∠B=∠E。\n2組の辺とその間の角がそれぞれ等しいので、△MBC ≡ △NEF である。"
    },
    {
      id: "s1-l4-p8", step: "step1", level: "4", rule: "段階証明(外角×ASA)",
      q: "【ミックス証明⑧】図で BC=EF=8, ∠B の外角=125°, ∠E=55°, ∠C=∠F=65° です。まず正しい合同条件を見抜いて証明を完成させよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [0, 1, 0], sideTexts: ["", "8", ""], angleMarks: [0, 1, 2], angleTexts: ["", "外125°", "65°"] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, flip: true, sideMarks: [0, 1, 0], sideTexts: ["", "8", ""], angleMarks: [0, 1, 2], angleTexts: ["", "55°", "65°"] }
      },
      steps: [
        {
          tag: "① 内角の計算",
          prompt: "∠B の外角 125° から内角 ∠B を計算しよう。",
          choices: ["∠B = 180° - 125° = 55° (= ∠E)", "∠B = 125°", "∠B = 180° - 65° = 115°", "∠B = 125° - 65° = 60°"],
          hint: "一直線 180° から外角 125° を引きます。"
        },
        {
          tag: "② 対象",
          prompt: "証明する2つの三角形を宣言しよう。",
          choices: ["△ABC と △DEF において", "△ABC と △DFE において", "△ACB と △DEF において", "辺 BC と EF において"],
          hint: "A↔D, B↔E, C↔F です。"
        },
        {
          type: "condStack",
          tag: "③ 条件を積む",
          prompt: "求めた ∠B=∠E も含めて条件を1つずつ積み上げよう。",
          required: ["BC = EF", "∠B = ∠E (=55°)", "∠C = ∠F"],
          distractors: ["AB = DE", "∠A = ∠D", "∠B = 125°"],
          hint: "辺 8(BC,EF) とその両端 55°, 65° を1つずつ積みます。"
        },
        {
          tag: "④ 根拠・結論",
          prompt: "合同条件と結論のセットを選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF", "3組の辺がそれぞれ等しいので、△ABC ≡ △DEF", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DFE"],
          hint: "辺1本（BC=EF）と、その両端の角（55°, 65°）が揃っています。"
        }
      ],
      hint: "外角を内角 55° に直すと、BC の両端が 55° と 65° でぴったり一致します！",
      exp: "【完成した証明】\n∠B = 180° - 125° = 55° より ∠B = ∠E。\n△ABC と △DEF において、BC=EF, ∠B=∠E, ∠C=∠F。\n1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },
    {
      id: "s1-l4-p9", step: "step1", level: "4", rule: "段階証明(条件判定SSS)",
      q: "【ミックス証明⑨】図のように GH=VW=6, HI=WU=9, IG=UV=7 です。3辺の文字が複雑に入れ替わった2つの三角形の合同を証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["G", "H", "I"], rotDeg: 0, sideMarks: [1, 2, 3], sideTexts: ["6", "9", "7"] },
        tri2: { labels: ["V", "W", "U"], rotDeg: -22, sideMarks: [1, 2, 3], sideTexts: ["6", "9", "7"] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "6(GH=VW), 9(HI=WU), 7(IG=UV) の辺から対応する頂点の順を決めよう。",
          choices: ["△GHI と △VWU において", "△GHI と △UVW において", "△GHI と △WUV において", "△GHI と △UWV において"],
          hint: "辺6と7の交点 G↔V、辺6と9の交点 H↔W、辺9と7の交点 I↔U です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "対応順に気をつけて条件を1つずつ積み上げよう。",
          required: ["GH = VW", "HI = WU", "IG = UV"],
          distractors: ["GH = UV", "∠H = ∠W", "HI = VW"],
          hint: "同じ長さ（6, 9, 7）どうしを1つずつ積みます。"
        },
        {
          tag: "③ 根拠・結論",
          prompt: "合同条件と結論のセットを選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので、△GHI ≡ △VWU", "2組の辺とその間の角がそれぞれ等しいので、△GHI ≡ △VWU", "1組の辺とその両端の角がそれぞれ等しいので、△GHI ≡ △VWU", "3組の辺がそれぞれ等しいので、△GHI ≡ △UVW"],
          hint: "3辺がすべて等しい（SSS）で、対応順は VWU です。"
        }
      ],
      hint: "頂点の名前が複雑でも、辺の長さ（6, 9, 7）を追えば必ず対応が決まります。",
      exp: "【完成した証明】\n△GHI と △VWU において、GH=VW, HI=WU, IG=UV。\n3組の辺がそれぞれ等しいので、△GHI ≡ △VWU である。"
    },
    {
      id: "s1-l4-p10", step: "step1", level: "4", rule: "段階証明(証明の可否判定)",
      q: "【ミックス証明⑩】図で AB=DE=6, AC=DF=8, ∠A=∠D=90° と、さらに別の図 ∠B=∠E ではなく ∠A=∠D=90° を使います。適切な条件を選んで直角三角形の合同を SAS で証明しよう。",
      diagram: {
        type: "twoTriangles",
        tri1: { labels: ["A", "B", "C"], rotDeg: 0, sideMarks: [1, 0, 2], sideTexts: ["6", "", "8"], angleMarks: [1, 0, 0], angleTexts: ["90°", "", ""] },
        tri2: { labels: ["D", "E", "F"], rotDeg: 18, flip: true, sideMarks: [1, 0, 2], sideTexts: ["6", "", "8"], angleMarks: [1, 0, 0], angleTexts: ["90°", "", ""] }
      },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を選ぼう。",
          choices: ["△ABC と △DEF において", "△ABC と △EDF において", "△BAC と △DFE において", "辺 BC と EF において"],
          hint: "90°の A↔D、辺6の B↔E、辺8の C↔F です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "図から確実に言える条件を1つずつ必要なだけ積み上げよう。",
          required: ["AB = DE", "AC = DF", "∠A = ∠D (=90°)"],
          distractors: ["BC = EF（図に書かれていない）", "∠B = ∠E", "∠C = ∠F"],
          hint: "6(AB,DE)、8(AC,DF)、90°(∠A,∠D) の3つを1つずつ積みます。"
        },
        {
          tag: "③ 根拠",
          prompt: "この3条件にぴったり合う合同条件を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので", "1組の辺とその両端の角がそれぞれ等しいので", "3組の辺がそれぞれ等しいので", "斜辺と1つの鋭角が等しいので"],
          hint: "6 と 8 の2辺が直角（90°）を挟んでいます。"
        },
        {
          tag: "④ 結論",
          prompt: "最後の結論を選ぼう。",
          choices: ["△ABC ≡ △DEF である", "△ABC ≡ △DFE である", "BC = 14 である", "∠B = ∠C = 45° である"],
          hint: "A↔D, B↔E, C↔F の順で結びます。"
        }
      ],
      hint: "直角三角形でも、直角を挟む2辺が等しいときは SAS が一番シンプルです。",
      exp: "【完成した証明】\n△ABC と △DEF において、AB=DE, AC=DF, ∠A=∠D。\n2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DEF である。"
    },

    // --- Level 5: 証明の応用（合同証明の実戦＆相似入門） ---
    {
      id: "s1-l5-1", step: "step1", level: "5", rule: "応用：対頂角の活用",
      q: "図のように線分 AB と CD が点 O で交わり、AO=BO, CO=DO です。△AOC ≡ △BOD を証明するとき、図から読み取る「隠れた条件（根拠）」はどれ？",
      diagram: { type: "applied", variant: "bowtie" },
      choices: [
        "対頂角は等しいので、∠AOC = ∠BOD（→ SAS で合同）",
        "錯角は等しいので、∠A = ∠B（→ ASA で合同）",
        "共通な辺なので、AC = BD（→ SSS で合同）",
        "同位角は等しいので、∠C = ∠D（→ ASA で合同）"
      ],
      hint: "点 O で2本の直線が X 字に交差している場所に注目！",
      exp: "【条件】AO=BO, CO=DO（仮定）\n【隠れた条件＋根拠】対頂角は等しいので ∠AOC = ∠BOD\n【合同根拠】2組の辺とその間の角がそれぞれ等しい → 【結論】△AOC ≡ △BOD"
    },
    {
      id: "s1-l5-2", step: "step1", level: "5", rule: "応用：平行線の錯角",
      q: "図のように AB // DC で、線分 AD と BC が点 O で交わり、AO=DO です。△AOB ≡ △DOC を証明するのに使う根拠と合同条件の組み合わせはどれ？",
      diagram: { type: "applied", variant: "parallelBowtie" },
      choices: [
        "平行線の錯角（∠A=∠D）と対頂角（∠AOB=∠DOC）より、1組の辺とその両端の角がそれぞれ等しい",
        "平行線の同位角と共通な辺より、3組の辺がそれぞれ等しい",
        "対頂角のみを使い、2組の辺とその間の角がそれぞれ等しい",
        "AO=DO と AB=DC が等しいことから、3組の辺がそれぞれ等しい"
      ],
      hint: "AB // DC なので Z 字型の「錯角」が等しく、交点 O には「対頂角」があります。",
      exp: "【条件】AO=DO（仮定）、平行線の錯角より ∠A=∠D、対頂角より ∠AOB=∠DOC。\n【根拠】1組の辺とその両端の角がそれぞれ等しい（ASA）ので △AOB ≡ △DOC です。"
    },
    {
      id: "s1-l5-3", step: "step1", level: "5", rule: "応用：共通な辺",
      q: "図の四角形 ABCD で AB=DC, AD=BC であり、対角線 AC を引きました。△ABC ≡ △CDA を証明するときに補う3つ目の条件と合同条件はどれ？",
      diagram: { type: "applied", variant: "sharedDiag" },
      choices: [
        "共通な辺なので AC = CA（→ 3組の辺がそれぞれ等しい）",
        "対頂角なので ∠B = ∠D（→ 2組の辺とその間の角が等しい）",
        "錯角なので ∠BAC = ∠DCA（→ 1組の辺と両端の角が等しい）",
        "二等辺三角形なので AB = AD（→ 3組の辺が等しい）"
      ],
      hint: "2つの三角形 △ABC と △CDA がぴったり重なり合っている辺があります。",
      exp: "【条件】AB=CD, BC=DA（仮定）、AC=CA（共通な辺）。\n【根拠】3組の辺がそれぞれ等しい（SSS）ので △ABC ≡ △CDA となります。"
    },
    {
      id: "s1-l5-4", step: "step1", level: "5", rule: "応用：二等辺三角形",
      q: "AB=AC の二等辺三角形 ABC で、頂角 ∠A の二等分線 AD を引きました。△ABD ≡ △ACD（根拠：SAS）を示したあと、導ける【結論】として正しいものはどれ？",
      diagram: { type: "applied", variant: "isosceles" },
      choices: [
        "BD = CD かつ ∠ADB = ∠ADC = 90°（AD ⊥ BC）",
        "AB = BD かつ AC = CD",
        "∠B = 60° かつ ∠C = 60°",
        "AD = BD = CD"
      ],
      hint: "合同なら対応する辺 BD と CD、対応する角 ∠ADB と ∠ADC（合わせて180°）が等しくなります。",
      exp: "AB=AC, ∠BAD=∠CAD, AD=AD（共通）より SAS で △ABD ≡ △ACD。よって BD=CD であり、∠ADB=∠ADC=180°÷2=90°（底辺を垂直に二等分）が証明されます！"
    },
    {
      id: "s1-l5-5", step: "step1", level: "5", rule: "応用：三角形の相似",
      q: "【相似へのステップアップ】図のように △ABC で DE // BC のとき、△ADE ∽ △ABC（相似）を証明する根拠として最も簡潔で正しいものはどれ？",
      diagram: { type: "applied", variant: "similarPyramid" },
      choices: [
        "共通な角（∠A=∠A）と平行線の同位角（∠ADE=∠B）より、2組の角がそれぞれ等しい",
        "3組の辺の長さがすべて同じなので、3組の辺がそれぞれ等しい",
        "DE=BC かつ AD=AB なので、2組の辺とその間の角が等しい",
        "対頂角が等しいので、2組の辺の比とその間の角が等しい"
      ],
      hint: "相似条件の王道「2組の角がそれぞれ等しい」を使うため、共通角 ∠A と平行線による同位角を探しましょう。",
      exp: "「根拠＋条件→結論」の型は相似でも同じです！【条件】∠A共通、DE // BC より同位角 ∠ADE=∠B → 【根拠】2組の角がそれぞれ等しい → 【結論】△ADE ∽ △ABC"
    },
    {
      id: "s1-l5-6", step: "step1", level: "5", rule: "応用：平行線＋対頂角",
      q: "図のように AB // DC で、AD と BC の交点 O について AO=DO です。△AOB ≡ △DOC を示したあと、さらに言える【結論】として正しいものはどれ？",
      diagram: { type: "applied", variant: "parallelBowtie" },
      choices: [
        "BO = CO（点 O は BC の中点）かつ AB = DC",
        "AO = BO",
        "∠A = 90°",
        "AB = BC"
      ],
      hint: "合同が言えると、対応する辺 BO と CO、AB と DC が等しくなります。",
      exp: "平行線の錯角（∠A=∠D）と対頂角（∠AOB=∠DOC）と AO=DO から ASA で △AOB ≡ △DOC。よって対応する辺 BO=CO, AB=DC が導けます。"
    },
    {
      id: "s1-l5-7", step: "step1", level: "5", rule: "応用：対角線と平行線",
      q: "図の四角形 ABCD で AB // DC、かつ AB=DC のとき、対角線 AC を引いて △ABC ≡ △CDA を証明します。使う隠れた条件2つはどれ？",
      diagram: { type: "applied", variant: "sharedDiag" },
      choices: [
        "共通な辺（AC=CA）と、平行線の錯角（∠BAC=∠DCA）→ SAS",
        "対頂角（∠B=∠D）と、共通な辺（AC=CA）→ ASA",
        "平行線の同位角（∠B=∠D）と、共通な辺 → SSS",
        "二等辺三角形の底角 → SAS"
      ],
      hint: "AB // DC による Z字型の角（錯角）と、2つの三角形がくっついている辺 AC に注目！",
      exp: "【仮定】AB=CD【隠れた条件】AC=CA（共通）、AB//DC より錯角 ∠BAC=∠DCA → 2組の辺とその間の角がそれぞれ等しい（SAS）！"
    },
    {
      id: "s1-l5-8", step: "step1", level: "5", rule: "応用：二等辺三角形(SSS)",
      q: "図で AB=AC の二等辺三角形 ABC の底辺 BC の中点を D とし、AD を結びました。△ABD ≡ △ACD を証明する根拠はどれ？",
      diagram: { type: "applied", variant: "isosceles" },
      choices: [
        "仮定 AB=AC、中点より BD=CD、共通な辺 AD=AD → 3組の辺がそれぞれ等しい（SSS）",
        "対頂角と共通な辺 → SAS",
        "平行線の錯角と共通な辺 → ASA",
        "直角三角形の斜辺と他の1辺 → RHS"
      ],
      hint: "まだ ∠BAD=∠CAD は仮定されていません。3つの「辺」が揃っていないか確認しよう！",
      exp: "中点より BD=CD、共通な辺より AD=AD、仮定 AB=AC。よって 3組の辺がそれぞれ等しい（SSS）で △ABD ≡ △ACD です！"
    },
    {
      id: "s1-l5-9", step: "step1", level: "5", rule: "応用：共通な角",
      q: "図のように AB=AC、AD=AE のとき、△ABE ≡ △ACD を証明します。仮定以外に図から必ず言える「隠れた条件」はどれ？",
      diagram: { type: "applied", variant: "overlapCommonAngle" },
      choices: [
        "共通な角なので、∠BAE = ∠CAD（∠A = ∠A）",
        "対頂角なので、∠B = ∠C",
        "平行線の錯角なので、∠D = ∠E",
        "共通な辺なので、BE = CD"
      ],
      hint: "△ABE と △ACD の両方が頂点 A の角をぴったり共有しています！",
      exp: "AB=AC, AE=AD に加えて「共通な角 ∠BAE=∠CAD」を使えば、2組の辺とその間の角（SAS）で △ABE ≡ △ACD が言えます。"
    },
    {
      id: "s1-l5-10", step: "step1", level: "5", rule: "応用：共通な底辺",
      q: "図のように底辺 BC を共有する △ABC と △DCB で、∠ABC=∠DCB、∠ACB=∠DBC です。合同を証明するのに補う隠れた条件と根拠はどれ？",
      diagram: { type: "applied", variant: "sharedBase" },
      choices: [
        "共通な辺 BC = CB（→ 1組の辺とその両端の角がそれぞれ等しい ASA）",
        "対頂角 ∠A = ∠D（→ 3組の角が等しい）",
        "共通な辺 AB = DC（→ SAS）",
        "二等辺三角形なので AB = AC（→ SSS）"
      ],
      hint: "2つの三角形の下の辺 BC がぴったり重なっています！",
      exp: "BC=CB（共通な辺）の両端の角 ∠ABC=∠DCB, ∠ACB=∠DBC が等しいので、ASA で △ABC ≡ △DCB となります。"
    },
    {
      id: "s1-l5-11", step: "step1", level: "5", rule: "応用：平行四辺形風の角",
      q: "図で AD // BC、AB // DC であり、対角線 AC を引きました。△ABC ≡ △CDA を ASA で示すとき使う2組の錯角はどれ？",
      diagram: { type: "applied", variant: "sharedDiag" },
      choices: [
        "∠BAC = ∠DCA（AB // DC より）と ∠BCA = ∠DAC（AD // BC より）",
        "∠B = ∠D と ∠BAC = ∠DAC",
        "∠AOB = ∠COD と ∠B = ∠D",
        "∠BAC = ∠BCA と ∠DCA = ∠DAC"
      ],
      hint: "共通な辺 AC の「両端の点 A と C」にある錯角を2組探します。",
      exp: "共通な辺 AC=CA の両端に、AB//DC の錯角 ∠BAC=∠DCA と AD//BC の錯角 ∠BCA=∠DAC がつくため ASA が成立します！"
    },
    {
      id: "s1-l5-12", step: "step1", level: "5", rule: "応用：対応順の落とし穴",
      q: "図で AB=CD, BC=DA かつ AC 共通のとき、「△ABC ≡ △CDA」と書くのが正しく「△ABC ≡ △ACD」ではいけない理由は？",
      diagram: { type: "applied", variant: "sharedDiag" },
      choices: [
        "点 A に対応するのは（AB と CD の関係から）点 C であり、点 A ではないため",
        "アルファベット順に並べないといけないため",
        "C と D が隣り合っているため",
        "どちらの書き方でもよいが慣例のため"
      ],
      hint: "AB に対応する辺は CD、BC に対応する辺は DA。つまり B↔D で、A は C に対応します！",
      exp: "AB=CD かつ BC=DA より、B↔D、A↔C、C↔A となります。180°回転して重なるので △ABC ≡ △CDA が正しい表記です。"
    },
    {
      id: "s1-l5-13", step: "step1", level: "5", rule: "応用：対頂角(ASA)",
      q: "図で線分 AB, CD が点 O で交わり、AO=BO、∠A=∠B のとき、△AOC ≡ △BOD を証明する根拠はどれ？",
      diagram: { type: "applied", variant: "bowtie" },
      choices: [
        "AO=BO, ∠A=∠B と 対頂角 ∠AOC=∠BOD より、1組の辺とその両端の角がそれぞれ等しい（ASA）",
        "2組の辺とその間の角がそれぞれ等しい（SAS）",
        "3組の辺がそれぞれ等しい（SSS）",
        "平行線の錯角が等しい"
      ],
      hint: "辺 AO=BO の両端の点 A(B) と O にある角に注目しよう。",
      exp: "辺 AO=BO の両端にある ∠A=∠B（仮定）と ∠AOC=∠BOD（対頂角）が揃うので ASA で合同です！"
    },
    {
      id: "s1-l5-14", step: "step1", level: "5", rule: "応用：相似の条件(SAS相似)",
      q: "【相似へのステップアップ】△ADE と △ABC で、∠A が共通、さらに AD:AB = AE:AC = 1:2 が成り立っています。△ADE ∽ △ABC の根拠となる相似条件はどれ？",
      diagram: { type: "applied", variant: "similarPyramid" },
      choices: [
        "2組の辺の比とその間の角がそれぞれ等しい",
        "3組の辺の比がすべて等しい",
        "2組の角がそれぞれ等しい",
        "2組の辺とその間の角がそれぞれ等しい（合同）"
      ],
      hint: "辺の「比（1:2）」が2組と、その間の共通角 ∠A が等しい状態です。",
      exp: "合同の SAS「2組の辺とその間の角」が、相似では「2組の辺の『比』とその間の角」にレベルアップします！"
    },
    {
      id: "s1-l5-15", step: "step1", level: "5", rule: "応用：合同から垂直を導く",
      q: "AB=AC, BD=CD（DはBCの中点）より △ABD ≡ △ACD を示したあと、「AD ⊥ BC（垂直）」を言うために使う事実はどれ？",
      diagram: { type: "applied", variant: "isosceles" },
      choices: [
        "∠ADB = ∠ADC（対応する角）かつ ∠ADB + ∠ADC = 180°（直線）なので、1つが 90°",
        "∠A = 90° なので AD ⊥ BC",
        "AB = BC なので正三角形になる",
        "∠B = ∠C = 45° なので 90°"
      ],
      hint: "同じ大きさの2つの角を足して一直線（180°）になると、それぞれ何度になるでしょう？",
      exp: "合同より ∠ADB = ∠ADC、また B-D-C は一直線なので和は 180°。よって ∠ADB = ∠ADC = 90° すなわち AD ⊥ BC が言えます！"
    },
    // --- Level 5 後半40%: ステップバイステップ応用証明問題（10問） ---
    {
      id: "s1-l5-p1", step: "step1", level: "5", rule: "段階証明(対頂角SAS)",
      q: "【応用証明①】図のように線分 AB と CD が点 O で交わり、AO=BO, CO=DO です。ステップ順に「AC = BD であること」まで証明しよう。",
      diagram: { type: "applied", variant: "bowtie" },
      steps: [
        {
          tag: "① 対象",
          prompt: "まず調べる2つの三角形を宣言しよう。",
          choices: ["△AOC と △BOD において", "△AOC と △BDO において", "△AOB と △COD において", "∠O と ∠B において"],
          hint: "A↔B, O↔O, C↔D の対応順です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定と図から読み取れる隠れた条件を1つずつ必要なだけ積み上げよう（結論 AC=BD は使えない！）。",
          required: ["AO = BO（仮定）", "CO = DO（仮定）", "∠AOC = ∠BOD（対頂角）"],
          distractors: ["AC = BD（これから示す結論）", "∠A = ∠B（まだ示されていない）", "AO = CO（仮定にない）"],
          hint: "仮定2つ（AO=BO, CO=DO）と、点Oの対頂角を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "揃った条件から言える合同条件と合同式はどれ？",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△AOC ≡ △BOD", "1組の辺とその両端の角がそれぞれ等しいので、△AOC ≡ △BOD", "3組の辺がそれぞれ等しいので、△AOC ≡ △BOD", "2組の辺とその間の角がそれぞれ等しいので、△AOC ≡ △BDO"],
          hint: "AO=BO, CO=DO と間の角 ∠AOC=∠BOD です。"
        },
        {
          tag: "④ 最終結論",
          prompt: "AC = BD を導く最後の1文を選ぼう。",
          choices: ["合同な図形の対応する辺は等しいので、AC = BD", "合同な図形の対応する角は等しいので、AC = BD", "対頂角は等しいので、AC = BD", "平行線の性質より、AC = BD"],
          hint: "辺の長さが等しい結論を選びます。"
        }
      ],
      hint: "仮定2つ＋対頂角 → SAS で合同 → 対応する辺 AC=BD の4ステップです！",
      exp: "【完成した証明】\n△AOC と △BOD において、\n仮定より AO=BO, CO=DO。\n対頂角は等しいので ∠AOC = ∠BOD。\n2組の辺とその間の角がそれぞれ等しいので △AOC ≡ △BOD。\n合同な図形の対応する辺は等しいので AC = BD である。"
    },
    {
      id: "s1-l5-p2", step: "step1", level: "5", rule: "段階証明(平行線＋対頂角)",
      q: "【応用証明②】図のように AB // DC で、AD と BC が点 O で交わり、AO=DO です。「AB = DC であること」をステップ順に証明しよう。",
      diagram: { type: "applied", variant: "parallelBowtie" },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を対応順に宣言しよう。",
          choices: ["△AOB と △DOC において", "△AOB と △DCO において", "△AOB と △COD において", "辺 AB と DC において"],
          hint: "A↔D, O↔O, B↔C です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定・平行線・対頂角から使える条件を1つずつ積み上げよう（結論 AB=DC は使えない！）。",
          required: ["AO = DO（仮定）", "∠BAO = ∠CDO（AB//DC の錯角）", "∠AOB = ∠DOC（対頂角）"],
          distractors: ["AB = DC（これから示す結論）", "BO = CO（まだ示されていない）", "AO = BO（仮定にない）"],
          hint: "仮定 AO=DO、Z字の錯角 ∠BAO=∠CDO、交点Oの対頂角 ∠AOB=∠DOC を1つずつ積みます。"
        },
        {
          tag: "③ 合同・結論",
          prompt: "合同条件から AB = DC までを締めくくろう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので △AOB ≡ △DOC。よって対応する辺 AB = DC", "2組の辺とその間の角がそれぞれ等しいので △AOB ≡ △DOC。よって AB = DC", "3組の辺がそれぞれ等しいので △AOB ≡ △DOC。よって AB = DC", "2組の角が等しいので △AOB ∽ △DOC。よって AB = DC"],
          hint: "辺 AO=DO とその両端の角（∠A=∠D, ∠AOB=∠DOC）が揃ったので ASA です。"
        }
      ],
      hint: "平行線を見たら「錯角（または同位角）」、交点を見たら「対頂角」をセットで思い浮かべよう！",
      exp: "【完成した証明】\n△AOB と △DOC において、仮定より AO=DO。\nAB//DC より錯角は等しいので ∠BAO=∠CDO。\n対頂角は等しいので ∠AOB=∠DOC。\n1組の辺とその両端の角がそれぞれ等しいので △AOB ≡ △DOC。\n対応する辺は等しいので AB = DC である。"
    },
    {
      id: "s1-l5-p3", step: "step1", level: "5", rule: "段階証明(平行線・錯角×2)",
      q: "【応用証明③】図のように AB // DC で、O が BC の中点（BO=CO）のとき、平行線の錯角2組を使って △AOB ≡ △DOC を証明しよう。",
      diagram: { type: "applied", variant: "parallelBowtie" },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を対応順に宣言しよう。",
          choices: ["△AOB と △DOC において", "△AOB と △COD において", "△AOB と △DCO において", "辺 BO と CO において"],
          hint: "A↔D, O↔O, B↔C です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "中点・対頂角・平行線の錯角から必要な条件を1つずつ積み上げよう。",
          required: ["BO = CO（OはBCの中点）", "∠AOB = ∠DOC（対頂角）", "∠ABO = ∠DCO（AB//DC の錯角）"],
          distractors: ["AB = DC（まだ示されていない）", "AO = DO（まだ示されていない）", "AB = BO（仮定にない）"],
          hint: "BO=CO と、その両端にある点Oの対頂角、点B・Cの錯角を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・結論",
          prompt: "根拠と結論のセットを選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△AOB ≡ △DOC", "2組の辺とその間の角がそれぞれ等しいので、△AOB ≡ △DOC", "3組の辺がそれぞれ等しいので、△AOB ≡ △DOC", "1組の辺とその両端の角がそれぞれ等しいので、△AOB ≡ △COD"],
          hint: "BO=CO と両端 ∠O, ∠B(∠C) が揃いました。"
        }
      ],
      hint: "O が中点なので BO=CO。あとは点 O の対頂角と点 B, C の錯角で ASA です。",
      exp: "【完成した証明】\n△AOB と △DOC において、BO=CO（中点）、\n対頂角より ∠AOB=∠DOC、AB//DC の錯角より ∠ABO=∠DCO。\n1組の辺とその両端の角がそれぞれ等しいので △AOB ≡ △DOC である。"
    },
    {
      id: "s1-l5-p4", step: "step1", level: "5", rule: "段階証明(共通な辺SSS→角)",
      q: "【応用証明④】図のように四角形 ABCD で AB=CD, BC=DA であり、対角線 AC を引きました。「∠B = ∠D であること」をステップ順に証明しよう。",
      diagram: { type: "applied", variant: "sharedDiag" },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応する頂点の順（A↔C, B↔D, C↔A）に並んだ三角形の宣言はどれ？",
          choices: ["△ABC と △CDA において", "△ABC と △ADC において", "△ABC と △ACD において", "△ABD と △CDB において"],
          hint: "対角線 AC で分かれた2つの三角形、AB=CD かつ BC=DA から対応を決めます。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定と図の隠れた条件を1つずつ必要なだけ積み上げよう（結論 ∠B=∠D は使えない！）。",
          required: ["AB = CD（仮定）", "BC = DA（仮定）", "AC = CA（共通な辺）"],
          distractors: ["∠B = ∠D（これから示す結論）", "AC = BD（仮定にない）", "∠BAC = ∠DCA（平行の仮定がない）"],
          hint: "仮定 AB=CD, BC=DA に加えて、共通な辺 AC=CA を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "合同条件と合同式の組み合わせを選ぼう。",
          choices: ["3組の辺がそれぞれ等しいので、△ABC ≡ △CDA", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △CDA", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △CDA", "3組の辺がそれぞれ等しいので、△ABC ≡ △ADC"],
          hint: "3本の辺が等しくなりました。"
        },
        {
          tag: "④ 最終結論",
          prompt: "∠B = ∠D を導く最後の1文を選ぼう。",
          choices: ["合同な図形の対応する角は等しいので、∠B = ∠D", "合同な図形の対応する辺は等しいので、∠B = ∠D", "対頂角は等しいので、∠B = ∠D", "四角形の内角の和より、∠B = ∠D"],
          hint: "B と D は対応する角です。"
        }
      ],
      hint: "共通な辺 AC=CA を補えば SSS！平行四辺形の「対角が等しい」性質の証明そのものです。",
      exp: "【完成した証明】\n△ABC と △CDA において、\n仮定より AB=CD, BC=DA。\n共通な辺なので AC=CA。\n3組の辺がそれぞれ等しいので △ABC ≡ △CDA。\n合同な図形の対応する角は等しいので ∠B = ∠D である。"
    },
    {
      id: "s1-l5-p5", step: "step1", level: "5", rule: "段階証明(平行線＋共通な辺SAS)",
      q: "【応用証明⑤】図で AB // DC、AB=DC のとき、対角線 AC を引いて「AD = CB であること」をステップ順に証明しよう。",
      diagram: { type: "applied", variant: "sharedDiag" },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を対応順に宣言しよう。",
          choices: ["△ABC と △CDA において", "△ABC と △ACD において", "△ABC と △ADC において", "辺 AD と CB において"],
          hint: "A↔C, B↔D, C↔A です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定・共通な辺・平行線の錯角から必要な条件を1つずつ積み上げよう（結論 AD=CB は使えない！）。",
          required: ["AB = CD（仮定）", "AC = CA（共通な辺）", "∠BAC = ∠DCA（AB//DC の錯角）"],
          distractors: ["AD = CB（これから示す結論）", "∠BCA = ∠DAC（AD//BCの仮定はない）", "∠B = ∠D（まだ示されていない）"],
          hint: "AB=CD、共通な辺 AC=CA、そしてその間の錯角 ∠BAC=∠DCA を1つずつ積みます。"
        },
        {
          tag: "③ 合同・結論",
          prompt: "合同条件から AD = CB までの仕上げを選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので △ABC ≡ △CDA。対応する辺より AD = CB", "3組の辺がそれぞれ等しいので △ABC ≡ △CDA。よって AD = CB", "1組の辺とその両端の角がそれぞれ等しいので △ABC ≡ △CDA。よって AD = CB", "2組の辺とその間の角がそれぞれ等しいので △ABC ≡ △ACD。よって AD = CB"],
          hint: "2辺（AB, AC）と間の錯角（∠BAC）なので SAS です！"
        }
      ],
      hint: "平行四辺形になる条件「1組の対辺が平行でその長さが等しい」の証明です！",
      exp: "【完成した証明】\n△ABC と △CDA において、\n仮定より AB=CD、共通な辺より AC=CA。\nAB//DC の錯角より ∠BAC=∠DCA。\n2組の辺とその間の角がそれぞれ等しいので △ABC ≡ △CDA。\n対応する辺は等しいので AD = CB である。"
    },
    {
      id: "s1-l5-p6", step: "step1", level: "5", rule: "段階証明(平行四辺形ASA)",
      q: "【応用証明⑥】図のように AB // DC かつ AD // BC の四角形 ABCD に、対角線 AC を引きました。「AB = CD, AD = CB」を ASA で証明しよう。",
      diagram: { type: "applied", variant: "sharedDiag" },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を対応順に宣言しよう。",
          choices: ["△ABC と △CDA において", "△ABC と △ADC において", "△ABC と △ACD において", "辺 AB と CD において"],
          hint: "A↔C, B↔D, C↔A です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "共通な辺と2組の平行線の錯角を1つずつ積み上げよう（結論 AB=CD, AD=CB は使えない！）。",
          required: ["AC = CA（共通な辺）", "∠BAC = ∠DCA（AB//DC の錯角）", "∠BCA = ∠DAC（AD//BC の錯角）"],
          distractors: ["AB = CD（これから示す結論）", "AD = CB（これから示す結論）", "AC = BD（仮定にない）"],
          hint: "共通な辺 AC=CA と、その両端にある2組の錯角を1つずつ積みます。"
        },
        {
          tag: "③ 合同・結論",
          prompt: "合同条件と最終結論を選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので △ABC ≡ △CDA。よって対応する辺 AB = CD, AD = CB", "2組の辺とその間の角がそれぞれ等しいので △ABC ≡ △CDA。よって AB = CD, AD = CB", "3組の辺がそれぞれ等しいので △ABC ≡ △CDA。よって AB = CD, AD = CB", "3組の角がそれぞれ等しいので △ABC ≡ △CDA"],
          hint: "共通な辺 AC=CA とその両端の錯角2組が揃いました！"
        }
      ],
      hint: "辺の等しさが1つも仮定にないときも、共通な辺 AC と 2組の錯角で ASA が成立します。",
      exp: "【完成した証明】\n△ABC と △CDA において、共通な辺より AC=CA。\nAB//DC の錯角より ∠BAC=∠DCA、AD//BC の錯角より ∠BCA=∠DAC。\n1組の辺とその両端の角がそれぞれ等しいので △ABC ≡ △CDA。\n対応する辺は等しいので AB = CD, AD = CB である。"
    },
    {
      id: "s1-l5-p7", step: "step1", level: "5", rule: "段階証明(二等辺・二等分線)",
      q: "【応用証明⑦】図で AB=AC の二等辺三角形 ABC において、頂角 ∠A の二等分線 AD を引きました。「∠B = ∠C であること」をステップ順に証明しよう。",
      diagram: { type: "applied", variant: "isosceles" },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△ABD と △ACD において", "△ABD と △ADC において", "△ABC と △ACD において", "∠B と ∠C において"],
          hint: "A↔A, B↔C, D↔D です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定と共通な辺から使える条件を1つずつ積み上げよう（結論 ∠B=∠C は使えない！）。",
          required: ["AB = AC（仮定）", "∠BAD = ∠CAD（角の二等分線）", "AD = AD（共通な辺）"],
          distractors: ["∠B = ∠C（これから示す結論）", "BD = CD（まだ示されていない）", "∠ADB = 90°（まだ示されていない）"],
          hint: "仮定 AB=AC と二等分線 ∠BAD=∠CAD、そして共通な辺 AD=AD を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "合同条件と合同式を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△ABD ≡ △ACD", "1組の辺とその両端の角がそれぞれ等しいので、△ABD ≡ △ACD", "3組の辺がそれぞれ等しいので、△ABD ≡ △ACD", "2組の辺とその間の角がそれぞれ等しいので、△ABD ≡ △ADC"],
          hint: "AB=AC, AD=AD と、その間の角 ∠BAD=∠CAD です。"
        },
        {
          tag: "④ 最終結論",
          prompt: "「二等辺三角形の2つの底角は等しい（∠B=∠C）」を締めくくろう。",
          choices: ["合同な図形の対応する角は等しいので、∠B = ∠C", "合同な図形の対応する辺は等しいので、∠B = ∠C", "二等辺三角形の定義より、∠B = ∠C", "内角の和より、∠B = ∠C"],
          hint: "対応する角 B と C が等しい理由を選びます。"
        }
      ],
      hint: "有名な定理「二等辺三角形の2つの底角は等しい」の証明そのものです！",
      exp: "【完成した証明】\n△ABD と △ACD において、仮定より AB=AC, ∠BAD=∠CAD。\n共通な辺より AD=AD。\n2組の辺とその間の角がそれぞれ等しいので △ABD ≡ △ACD。\n対応する角は等しいので ∠B = ∠C である。"
    },
    {
      id: "s1-l5-p8", step: "step1", level: "5", rule: "段階証明(二等辺・中線SSS→垂直)",
      q: "【応用証明⑧】図で AB=AC、点 D は辺 BC の中点（BD=CD）です。△ABD ≡ △ACD を示し、「AD ⊥ BC（垂直）」を証明しよう。",
      diagram: { type: "applied", variant: "isosceles" },
      steps: [
        {
          tag: "① 対象",
          prompt: "調べる2つの三角形を宣言しよう。",
          choices: ["△ABD と △ACD において", "△ABD と △ADC において", "△ABC と △ACD において", "辺 BC と AD において"],
          hint: "A↔A, B↔C, D↔D です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定・中点・共通な辺から揃う条件を1つずつ積み上げよう。",
          required: ["AB = AC（仮定）", "BD = CD（DはBCの中点）", "AD = AD（共通な辺）"],
          distractors: ["∠ADB = 90°（これから導く結論）", "∠B = ∠C（まだ示されていない）", "∠BAD = ∠CAD（まだ示されていない）"],
          hint: "この問題では「角度」は仮定されていません。3本の辺を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "3辺が揃ったことから言える根拠と合同式はどれ？",
          choices: ["3組の辺がそれぞれ等しいので、△ABD ≡ △ACD", "2組の辺とその間の角がそれぞれ等しいので、△ABD ≡ △ACD", "1組の辺とその両端の角がそれぞれ等しいので、△ABD ≡ △ACD", "直角三角形の斜辺と他の1辺が等しいので、△ABD ≡ △ACD"],
          hint: "3本の辺が等しいので SSS です。"
        },
        {
          tag: "④ 角の等式",
          prompt: "合同から点 D の左右の角について何が言える？",
          choices: ["対応する角は等しいので、∠ADB = ∠ADC", "対応する辺は等しいので、∠ADB = ∠ADC", "対頂角は等しいので、∠ADB = ∠ADC", "内角の和より、∠ADB = 60°"],
          hint: "直線 BC 上で隣り合う ∠ADB と ∠ADC に注目！"
        },
        {
          tag: "⑤ 垂直の結論",
          prompt: "∠ADB = ∠ADC から AD ⊥ BC を導く最後の1文はどれ？",
          choices: ["一直線は 180° なので ∠ADB = ∠ADC = 90°、よって AD ⊥ BC", "三角形の内角の和が 180° なので AD ⊥ BC", "中点なので必ず 90° になり AD ⊥ BC", "AB=AC なので ∠B = 90° となり AD ⊥ BC"],
          hint: "等しい2つの角の和が 180° だから 180° ÷ 2 = 90° です。"
        }
      ],
      hint: "SSS で合同 → ∠ADB=∠ADC → 和が 180° なので各 90° → 垂直（⊥）！",
      exp: "【完成した証明】\n△ABD と △ACD において、AB=AC, BD=CD（中点）, AD=AD（共通）。\n3組の辺がそれぞれ等しいので △ABD ≡ △ACD。\n対応する角より ∠ADB=∠ADC、かつ ∠ADB+∠ADC=180° なので ∠ADB=90°。よって AD ⊥ BC である。"
    },
    {
      id: "s1-l5-p9", step: "step1", level: "5", rule: "段階証明(共通な角SAS)",
      q: "【応用証明⑨】図のように △ABC で、辺 AB 上の点 D、辺 AC 上の点 E について AB=AC, AD=AE が成り立ちます。「BE = CD であること」をステップ順に証明しよう。",
      diagram: { type: "applied", variant: "overlapCommonAngle" },
      steps: [
        {
          tag: "① 対象",
          prompt: "BE と CD を辺にもつ2つの重なり合った三角形（対応順）を選ぼう。",
          choices: ["△ABE と △ACD において", "△ABE と △ADC において", "△ABD と △ACE において", "△DBE と △ECD において"],
          hint: "AB=AC, AE=AD となるように頂点を並べると A↔A, B↔C, E↔D です。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "仮定と「共通な角」を1つずつ必要なだけ積み上げよう（結論 BE=CD は使えない！）。",
          required: ["AB = AC（仮定）", "AE = AD（仮定）", "∠BAE = ∠CAD（共通な角）"],
          distractors: ["BE = CD（これから示す結論）", "∠B = ∠C（まだ示されていない）", "AB = AD（仮定にない）"],
          hint: "AB=AC, AE=AD と、2つの三角形がぴったり共有している ∠A を1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "合同条件と合同式を選ぼう。",
          choices: ["2組の辺とその間の角がそれぞれ等しいので、△ABE ≡ △ACD", "1組の辺とその両端の角がそれぞれ等しいので、△ABE ≡ △ACD", "3組の辺がそれぞれ等しいので、△ABE ≡ △ACD", "2組の辺とその間の角がそれぞれ等しいので、△ABE ≡ △ADC"],
          hint: "AB=AC, AE=AD とその間の角 ∠A が等しいので SAS です。"
        },
        {
          tag: "④ 最終結論",
          prompt: "BE = CD を導く結びの1文を選ぼう。",
          choices: ["合同な図形の対応する辺は等しいので、BE = CD", "合同な図形の対応する角は等しいので、BE = CD", "共通な辺なので、BE = CD", "平行線の性質より、BE = CD"],
          hint: "合同になった2つの三角形の対応する辺に注目！"
        }
      ],
      hint: "重なった図形は「共通な角 ∠A」を見つけられれば一気に解決します！",
      exp: "【完成した証明】\n△ABE と △ACD において、\n仮定より AB=AC, AE=AD。\n共通な角なので ∠BAE=∠CAD。\n2組の辺とその間の角がそれぞれ等しいので △ABE ≡ △ACD。\n対応する辺は等しいので BE = CD である。"
    },
    {
      id: "s1-l5-p10", step: "step1", level: "5", rule: "段階証明(共通な底辺ASA)",
      q: "【応用証明⑩】図のように底辺 BC を共有する △ABC と △DCB があり、∠ABC=∠DCB、∠ACB=∠DBC です。「AB = DC であること」をステップ順に証明しよう。",
      diagram: { type: "applied", variant: "sharedBase" },
      steps: [
        {
          tag: "① 対象",
          prompt: "対応する頂点の順に気をつけて、調べる2つの三角形を並べよう。",
          choices: ["△ABC と △DCB において", "△ABC と △DBC において", "△ABC と △BCD において", "△ABD と △DCA において"],
          hint: "∠ABC=∠DCB より B↔C, C↔B, A↔D の対応になります。"
        },
        {
          type: "condStack",
          tag: "② 条件を積む",
          prompt: "共通な辺と仮定の両端の角を1つずつ必要なだけ積み上げよう（結論 AB=DC は使えない！）。",
          required: ["BC = CB（共通な辺）", "∠ABC = ∠DCB（仮定）", "∠ACB = ∠DBC（仮定）"],
          distractors: ["AB = DC（これから示す結論）", "AC = DB（まだ示されていない）", "∠A = ∠D（まだ示されていない）"],
          hint: "底辺 BC=CB（共通な辺）と、その両端の仮定の角2つを1つずつ積みます。"
        },
        {
          tag: "③ 根拠・合同",
          prompt: "合同条件と合同式の正しい組を選ぼう。",
          choices: ["1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DCB", "2組の辺とその間の角がそれぞれ等しいので、△ABC ≡ △DCB", "3組の辺がそれぞれ等しいので、△ABC ≡ △DCB", "1組の辺とその両端の角がそれぞれ等しいので、△ABC ≡ △DBC"],
          hint: "BC=CB の両端にある2組の角が等しいので ASA です。"
        },
        {
          tag: "④ 最終結論",
          prompt: "AB = DC を導く最後の1文を選ぼう。",
          choices: ["合同な図形の対応する辺は等しいので、AB = DC", "合同な図形の対応する角は等しいので、AB = DC", "対頂角は等しいので、AB = DC", "共通な辺なので、AB = DC"],
          hint: "対応する辺 A-B と D-C が等しくなります。"
        }
      ],
      hint: "底辺 BC が重なっているときは「BC = CB（共通な辺）」と書くのがポイントです（B↔C に対応するため）！",
      exp: "【完成した証明】\n△ABC と △DCB において、\n共通な辺より BC=CB。\n仮定より ∠ABC=∠DCB, ∠ACB=∠DBC。\n1組の辺とその両端の角がそれぞれ等しいので △ABC ≡ △DCB。\n対応する辺は等しいので AB = DC である。"
    },

    // =========================================================================
    // ステップ2：間接的な論理（背理法・対偶法） Level 1〜5
    // =========================================================================
    // --- Level 1: 否定の作り方（一時的に逆を仮定する準備） ---
    {
      id: "s2-l1-1", step: "step2", level: "1", rule: "命題の否定",
      q: "背理法の第一歩は「結論の否定を一時的に仮定する」ことです。結論「整数 n は偶数である」を否定するとどうなる？",
      diagram: { type: "logicFlow", mode: "negate", top: "元の結論：n は偶数である", mid: "一時的に逆を仮定（否定）", bot: "仮定：n は ？？？" },
      choices: [
        "n は奇数である",
        "n は 0 である",
        "n は正の数である",
        "n は 4 の倍数ではない"
      ],
      hint: "整数は「偶数」か「奇数」のどちらか一方に必ず分かれます。",
      exp: "整数 n について「偶数ではない」ということは「奇数である」ということです。よって n = 2k + 1（kは整数）とおいて議論を始められます。"
    },
    {
      id: "s2-l1-2", step: "step2", level: "1", rule: "有理数と無理数",
      q: "「√2 は無理数である」を背理法で証明するとき、最初に一時的に何を仮定する？",
      diagram: { type: "logicFlow", mode: "contradict", top: "示したい：√2 は無理数", mid: "結論の否定を仮定する", bot: "仮定：√2 は ？？？" },
      choices: [
        "√2 は有理数である（整数/整数 の分数で表せる）",
        "√2 は自然数である",
        "√2 は負の数である",
        "√2 は 1 より大きい"
      ],
      hint: "実数は「有理数」と「無理数」に分かれます。「無理数ではない」＝何数でしょう？",
      exp: "「無理数でない」＝「有理数である」と一時的に仮定します。有理数なら既約分数 b/a（a, b は互いに素な自然数）で表せることから矛盾を導きます。"
    },
    {
      id: "s2-l1-3", step: "step2", level: "1", rule: "「かつ」の否定",
      q: "「a > 0 かつ b > 0」を否定すると、正しいものはどれ？",
      diagram: { type: "logicFlow", mode: "negate", top: "a ＞ 0 かつ b ＞ 0", mid: "「かつ」の否定は「または」＋向き反転", bot: "否定：？？？" },
      choices: [
        "a ≦ 0 または b ≦ 0",
        "a ≦ 0 かつ b ≦ 0",
        "a ＜ 0 かつ b ＜ 0",
        "a ＜ 0 または b ＜ 0"
      ],
      hint: "「＞」の否定は「≦」（0を含みます！）、「かつ」の否定は「または」になります。",
      exp: "ド・モルガンの法則により「かつ」の否定は「または」、また「0より大きい」の否定は「0以下（≦0）」になります。よって「a ≦ 0 または b ≦ 0」です。"
    },
    {
      id: "s2-l1-4", step: "step2", level: "1", rule: "「または」の否定",
      q: "「a = 0 または b = 0」を否定すると、正しいものはどれ？",
      diagram: { type: "logicFlow", mode: "negate", top: "a ＝ 0 または b ＝ 0", mid: "「または」の否定は「かつ」", bot: "否定：？？？" },
      choices: [
        "a ≠ 0 かつ b ≠ 0",
        "a ≠ 0 または b ≠ 0",
        "a ＞ 0 かつ b ＜ 0",
        "a ＝ 0 かつ b ≠ 0"
      ],
      hint: "どちらも 0 ではない状態を式にするとどうなりますか？",
      exp: "「少なくとも一方が 0 である」の否定は「両方とも 0 ではない」、すなわち「a ≠ 0 かつ b ≠ 0」です。"
    },
    {
      id: "s2-l1-5", step: "step2", level: "1", rule: "「少なくとも一方」の否定",
      q: "「x, y の少なくとも一方は 3 の倍数である」を背理法で証明したいとき、最初に仮定する内容はどれ？",
      diagram: { type: "logicFlow", mode: "contradict", top: "x, y の少なくとも一方は3の倍数", mid: "「少なくとも〜」の否定は「すべて〜でない」", bot: "仮定：？？？" },
      choices: [
        "x も y も（ともに）3 の倍数ではない",
        "x と y の両方が 3 の倍数である",
        "x は 3 の倍数だが y は 3 の倍数ではない",
        "x + y は 3 の倍数ではない"
      ],
      hint: "「少なくとも1つは当たり」の反対は「全部はずれ」です。",
      exp: "「少なくとも一方は〜」の否定は「両方とも〜ではない」です。このように否定をとると「x ≠ 3の倍数 かつ y ≠ 3の倍数」という扱いやすい条件になります。"
    },

    // --- Level 2: 対偶（P ⇒ Q の対偶 Q̄ ⇒ P̄）を作る ---
    {
      id: "s2-l2-1", step: "step2", level: "2", rule: "対偶の作成",
      q: "命題「x = 2 ならば x^{2} = 4 である」の【対偶】として正しいものはどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "元の命題：P（x=2） ⇒ Q（x²=4）", mid: "順序を逆にして、両方を否定する！", bot: "対偶：Q̄ ⇒ P̄" },
      choices: [
        "x^{2} ≠ 4 ならば x ≠ 2 である",
        "x^{2} = 4 ならば x = 2 である",
        "x ≠ 2 ならば x^{2} ≠ 4 である",
        "x^{2} ≠ 4 ならば x = 2 である"
      ],
      hint: "仮定と結論をひっくり返し（逆）、さらに両方を否定（裏）にしたものが「対偶」です。",
      exp: "元の命題「P ⇒ Q」の対偶は「Qでない ⇒ Pでない」です。元の命題が真なので、対偶「x² ≠ 4 ならば x ≠ 2」も必ず真になります。"
    },
    {
      id: "s2-l2-2", step: "step2", level: "2", rule: "対偶の作成",
      q: "命題「n^{2} が偶数ならば n は偶数である」を対偶法で証明したい。証明すべき【対偶】はどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "元：n² が偶数 ⇒ n が偶数", mid: "逆にして否定（偶数 ↔ 奇数）", bot: "対偶：？？？" },
      choices: [
        "n が奇数ならば n^{2} は奇数である",
        "n が偶数ならば n^{2} は偶数である",
        "n^{2} が奇数ならば n は奇数である",
        "n が奇数ならば n^{2} は偶数である"
      ],
      hint: "「n が偶数」を否定して前に、「n² が偶数」を否定して後ろに置きます。",
      exp: "対偶をとると「n が奇数ならば n² は奇数」になります。これなら n = 2k + 1 を代入して2乗するだけの直接計算で簡単に証明できます！"
    },
    {
      id: "s2-l2-3", step: "step2", level: "2", rule: "またはを含む対偶",
      q: "命題「a + b > 4 ならば a > 2 または b > 2」の【対偶】として正しいものはどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "a+b＞4 ⇒ (a＞2 または b＞2)", mid: "「または」の否定は「かつ」＋不等号の向き注意", bot: "対偶：？？？" },
      choices: [
        "a ≦ 2 かつ b ≦ 2 ならば a + b ≦ 4",
        "a ≦ 2 または b ≦ 2 ならば a + b ≦ 4",
        "a ＜ 2 かつ b ＜ 2 ならば a + b ＜ 4",
        "a + b ≦ 4 ならば a ≦ 2 かつ b ≦ 2"
      ],
      hint: "後ろの「a>2 または b>2」を否定して前に持ってくるのがポイントです。",
      exp: "「a>2 または b>2」の否定は「a≦2 かつ b≦2」です。これなら足し算するだけで a+b ≦ 2+2 = 4 がすぐ導けるため、対偶法が大活躍する定番問題です。"
    },
    {
      id: "s2-l2-4", step: "step2", level: "2", rule: "対偶法の本質",
      q: "なぜ元の命題を直接証明する代わりに「対偶」を証明してよいのでしょうか？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "元の命題 P ⇒ Q", mid: "論理のルール（真偽表・ベン図）", bot: "対偶 Q̄ ⇒ P̄" },
      choices: [
        "元の命題とその対偶は、真偽が必ず一致するから",
        "元の命題の逆と裏がいつでも等しいから",
        "対偶は元の命題よりも条件が甘いから",
        "背理法とまったく同じ式になるから"
      ],
      hint: "P ⊂ Q のベン図を書くと、Q の外側（Q̄）は必ず P の外側（P̄）に含まれます。",
      exp: "命題「P ⇒ Q」と対偶「Q̄ ⇒ P̄」は論理的に完全に同値（真ならどちらも真、偽ならどちらも偽）です。だから対偶を示せば元の証明が完了します。"
    },
    {
      id: "s2-l2-5", step: "step2", level: "2", rule: "積の偶奇の対偶",
      q: "整数 x, y について命題「xy が奇数ならば x, y はともに奇数である」の【対偶】はどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "xy が奇数 ⇒ xは奇数 かつ yは奇数", mid: "逆にして否定", bot: "対偶：？？？" },
      choices: [
        "x または y が偶数ならば、xy は偶数である",
        "x と y がともに偶数ならば、xy は偶数である",
        "xy が偶数ならば、x または y は偶数である",
        "x または y が奇数ならば、xy は奇数である"
      ],
      hint: "「xもyも奇数」の否定は「少なくとも一方が偶数（xまたはyが偶数）」です。",
      exp: "「xは奇数 かつ yは奇数」を否定すると「xが偶数 または yが偶数」になります。片方が偶数 2k なら積は 2ky で偶数と一発で示せます。"
    },

    // --- Level 3: 対偶法による証明 ---
    {
      id: "s2-l3-1", step: "step2", level: "3", rule: "対偶法(偶奇)",
      q: "「n^{2} が偶数 ⇒ n は偶数」の対偶「n が奇数 ⇒ n^{2} は奇数」を証明する途中式で［ ア ］に入る式はどれ？\n「n = 2k + 1（kは整数）とおくと、n^{2} = (2k+1)^{2} = 4k^{2} + 4k + 1 = 2(［ ア ］) + 1」",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "仮定：n = 2k + 1", mid: "展開して 2(整数) + 1 の形へ", bot: "結論：n² は奇数！" },
      choices: [
        "2k^{2} + 2k",
        "4k^{2} + 4k",
        "2k^{2} + k",
        "k^{2} + 2k"
      ],
      hint: "4k² + 4k から共通因数 2 をくくり出しましょう。",
      exp: "4k² + 4k + 1 = 2(2k² + 2k) + 1 となり、2k² + 2k は整数なので n² は「2×整数 + 1」＝奇数です。よって対偶が真なので元の命題も真です。"
    },
    {
      id: "s2-l3-2", step: "step2", level: "3", rule: "対偶法(3の倍数)",
      q: "「n^{2} が 3 の倍数 ⇒ n は 3 の倍数」を対偶法で証明するとき、「n が 3 の倍数でない」を表すために場合分けすべき文字式はどれ？（kは整数）",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "対偶：nが3の倍数でない ⇒ n²は3の倍数でない", mid: "3で割った余りで分類", bot: "2つの場合を両方チェック" },
      choices: [
        "n = 3k + 1 と n = 3k + 2",
        "n = 3k + 1 のみ",
        "n = 2k + 1 と n = 2k + 2",
        "n = 3k と n = 3k + 1"
      ],
      hint: "整数を 3 で割ったときの余りは 0, 1, 2 の3通りです。割り切れないのは余りがいくつのときでしょう？",
      exp: "3で割って割り切れない整数は余りが 1 または 2 のため、n = 3k + 1 と n = 3k + 2 の2通り（まとめて 3k±1 も可）で計算し、どちらも 3(整数)+1 になることを示します。"
    },
    {
      id: "s2-l3-3", step: "step2", level: "3", rule: "対偶法(不等式)",
      q: "「a + b ≧ 5 ならば a ≧ 3 または b ≧ 2」を対偶法で証明する流れとして正しいものはどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "対偶を仮定：a ＜ 3 かつ b ＜ 2", mid: "辺々を足し合わせる", bot: "結論：a + b ＜ 5" },
      choices: [
        "a ＜ 3 かつ b ＜ 2 と仮定すると、足して a + b ＜ 5 となり対偶が成り立つ",
        "a ＜ 3 または b ＜ 2 と仮定すると、a + b ＜ 5 になる",
        "a + b ＜ 5 と仮定すると、a ＜ 3 かつ b ＜ 2 になる",
        "a = 3, b = 2 を代入して成り立つことを確かめる"
      ],
      hint: "「a ≧ 3 または b ≧ 2」の否定を仮定し、その両方を足してみましょう。",
      exp: "対偶「a < 3 かつ b < 2 ⇒ a + b < 5」を考えます。a < 3 と b < 2 を辺々加えると a + b < 3 + 2 = 5 が直ちに成り立つため、証明完了です。"
    },
    {
      id: "s2-l3-4", step: "step2", level: "3", rule: "対偶法(積と偶数)",
      q: "「ab が偶数ならば、a または b は偶数である」を対偶法で証明するとき、最初に立てる仮定はどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "対偶：a も b も奇数 ⇒ ab は奇数", mid: "a=2m+1, b=2n+1 とおいて掛ける", bot: "ab = 2(2mn+m+n)+1" },
      choices: [
        "a も b も奇数である（a = 2m + 1, b = 2n + 1）",
        "a は偶数で b は奇数である（a = 2m, b = 2n + 1）",
        "ab が奇数である（ab = 2k + 1）",
        "a + b が奇数である"
      ],
      hint: "結論「a または b は偶数」を否定すると「a も b も奇数」になります。",
      exp: "「a も b も奇数」と仮定すると ab = (2m+1)(2n+1) = 2(2mn+m+n)+1 となり ab が奇数だとわかり、対偶が証明できます。"
    },
    {
      id: "s2-l3-5", step: "step2", level: "3", rule: "対偶法(方程式)",
      q: "「x^{2} - 3x + 2 ≠ 0 ならば x ≠ 1 である」を対偶法で証明するとき、最も自然な確認手順はどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "対偶：x ＝ 1 ⇒ x² - 3x + 2 ＝ 0", mid: "x = 1 を左辺に代入", bot: "1 - 3 + 2 = 0 で成立！" },
      choices: [
        "対偶「x = 1 ならば x^{2} - 3x + 2 = 0」を作り、x = 1 を代入して 0 になることを確認する",
        "そのまま x = 0 を代入して確認する",
        "x ≠ 1 を仮定して 2次方程式の解の公式を使う",
        "対偶「x = 1 ならば x^{2} - 3x + 2 ≠ 0」を示す"
      ],
      hint: "「≠」だらけの命題は、対偶をとると「＝」になって代入計算だけで済みます！",
      exp: "対偶をとると「x = 1 ⇒ x² - 3x + 2 = 0」という単純な等式になります。1² - 3(1) + 2 = 0 なので即座に真とわかります。"
    },

    // --- Level 4: 背理法の基本（矛盾を見つける） ---
    {
      id: "s2-l4-1", step: "step2", level: "4", rule: "背理法の型",
      q: "背理法による証明の基本フォーマット（型）として正しい順序はどれ？",
      diagram: { type: "logicFlow", mode: "contradict", top: "① 結論が成り立たない（否定）と仮定", mid: "② 論理を進めると「矛盾」が発生！", bot: "③ 仮定が誤り → 元の結論が正しい" },
      choices: [
        "結論の否定を一時的に仮定する → 論理を進めて矛盾を導く → 仮定が誤りなので結論が正しいと結ぶ",
        "仮定の否定を置く → 具体例を1つ探す → 成り立つと結ぶ",
        "結論をそのまま仮定する → 逆も計算する → 同じ式と結ぶ",
        "n=1 を確かめる → n=k を仮定する → n=k+1 を示す"
      ],
      hint: "「一時的に結論の反対を仮定したら、ありえない矛盾が起きた！」という流れです。",
      exp: "背理法は「結論を否定して仮定 → 矛盾を導く → だから結論は成り立つ」の3段フォーマットです。ステップ1の型と同じく流れを固定すると迷いません。"
    },
    {
      id: "s2-l4-2", step: "step2", level: "4", rule: "√2が無理数①",
      q: "「√2 は無理数である」の背理法で、√2 = [[b|a]] とおくときに必ず添えておく重要な条件はどれ？",
      diagram: { type: "logicFlow", mode: "contradict", top: "仮定：√2 = b/a", mid: "約分しきった分数（既約分数）にする", bot: "矛盾のタネを仕込む！" },
      choices: [
        "a, b は 1 以外に公約数をもたない（互いに素な）自然数",
        "a, b はどちらも偶数である",
        "a > b を満たす実数",
        "a と b の積は 2 の倍数"
      ],
      hint: "分数はお互いに約分しきっておかないと、あとで「どちらも2で割れてしまう！」という矛盾が起きません。",
      exp: "「a と b は互いに素な自然数（既約分数）」とおくのが最大のカギです。これがあるから、あとで a も b も偶数になった瞬間に「矛盾！」と言えます。"
    },
    {
      id: "s2-l4-3", step: "step2", level: "4", rule: "√2が無理数②",
      q: "√2 = [[b|a]]（a, b は互いに素な自然数）の両辺を2乗して b^{2} = 2a^{2} を得ました。このあと何が導かれて矛盾になる？",
      diagram: { type: "logicFlow", mode: "contradict", top: "b² = 2a² → b は偶数 (b=2k)", mid: "代入すると 4k² = 2a² → a² = 2k²", bot: "矛盾：？？？" },
      choices: [
        "b に続いて a も偶数になり、a, b が互いに素であることに矛盾する",
        "a = 0 になってしまい、分母が 0 になることに矛盾する",
        "a も b も奇数になってしまい矛盾する",
        "2a² が負の数になり矛盾する"
      ],
      hint: "b = 2k を代入すると a² = 2k² となり、a も 2 で割り切れることになります。",
      exp: "b²=2a² から b は偶数（b=2k）→ 代入して a²=2k² から a も偶数。すると a と b が公約数 2 をもつことになり、「互いに素」に矛盾します！"
    },
    {
      id: "s2-l4-4", step: "step2", level: "4", rule: "1+√2が無理数",
      q: "「√2 は無理数である」を使って「1 + √2 は無理数である」を背理法で示すとき、1 + √2 = r（r は有理数）と仮定すると何が矛盾になる？",
      diagram: { type: "logicFlow", mode: "contradict", top: "仮定：1 + √2 = r（有理数）", mid: "式変形：√2 = r - 1", bot: "矛盾：有理数 − 1 は ？？？" },
      choices: [
        "√2 = r - 1 となり、左辺は無理数・右辺（有理数−有理数）は有理数となって矛盾する",
        "1 = r - √2 となり、1 が無理数になって矛盾する",
        "r が整数になり矛盾する",
        "1 + √2 が負になって矛盾する"
      ],
      hint: "有理数から 1（有理数）を引いた r - 1 は有理数になります。",
      exp: "有理数どうしの四則演算（ここでは r - 1）は必ず有理数です。すると √2 = r - 1 が有理数になってしまい、「√2 は無理数」と矛盾します。"
    },
    {
      id: "s2-l4-5", step: "step2", level: "4", rule: "a+b√3=0の証明",
      q: "「有理数 a, b について a + b√3 = 0 ならば a = 0 かつ b = 0」を背理法で証明します。「b ≠ 0」と仮定して式を変形すると、どんな矛盾が現れる？",
      diagram: { type: "logicFlow", mode: "contradict", top: "仮定：b ≠ 0 かつ a + b√3 = 0", mid: "√3 について解く", bot: "√3 = ？？？" },
      choices: [
        "√3 = -[[a|b]] となり、無理数である √3 が有理数になって矛盾する",
        "a = b となり、a ≠ 0 に矛盾する",
        "√3 = [[b|a]] となり、0 で割ることになり矛盾する",
        "a^{2} + b^{2} < 0 になり矛盾する"
      ],
      hint: "b ≠ 0 と仮定しているので、両辺を b で割ることができます！",
      exp: "b ≠ 0 なので √3 = -a/b と変形できます。a, b は有理数なので -a/b も有理数ですが、√3 は無理数なので矛盾！よって b = 0、さらに a = 0 が導かれます。"
    },

    // --- Level 5: 背理法・対偶法の総合応用 ---
    {
      id: "s2-l5-1", step: "step2", level: "5", rule: "素数が無限にある証明",
      q: "「素数は無数に存在する」の背理法：素数が有限個 p_{1}, p_{2}, ..., p_{n} だけしかないと仮定し、N = p_{1}p_{2}…p_{n} + 1 を作ります。N をどの素数 p_{i} で割ってもどうなる？",
      diagram: { type: "logicFlow", mode: "contradict", top: "仮定：素数は p₁, …, pₙ だけ", mid: "N = (全素数の積) + 1 を考える", bot: "N の素因数は p₁〜pₙ のどれにも無い！" },
      choices: [
        "どの p_{i} で割っても余りが 1 になり割り切れないので、N は新しい素数（または新しい素因数をもつ）となり矛盾する",
        "N は必ず p_{1} で割り切れるので矛盾する",
        "N は偶数になり素数でないので矛盾する",
        "N = 1 になってしまい矛盾する"
      ],
      hint: "N は「p₁×p₂×…×pₙ の倍数 ＋ 1」の形をしています。",
      exp: "N を p₁〜pₙ のどれで割っても 1 余るため、どの pᵢ でも割り切れません。しかし 2 以上の整数 N には必ず素因数が存在するため、p₁〜pₙ 以外の新しい素数が存在することになり矛盾します！"
    },
    {
      id: "s2-l5-2", step: "step2", level: "5", rule: "√3が無理数",
      q: "「√3 は無理数である」の背理法で b^{2} = 3a^{2} を導きました。この直後の記述として正しいものはどれ？",
      diagram: { type: "logicFlow", mode: "contradict", top: "b² = 3a²（3の倍数）", mid: "対偶法の結果も使う！", bot: "b = 3k → 9k² = 3a² → a² = 3k²" },
      choices: [
        "b^{2} が 3 の倍数なので b も 3 の倍数となり、b = 3k を代入して a^{2} = 3k^{2} から a も 3 の倍数となって矛盾",
        "b^{2} が 3 の倍数でも b は 3 の倍数とは限らないので、a = 1 を代入する",
        "a と b がともに偶数になり矛盾",
        "3a^{2} が奇数なので b は偶数になり矛盾"
      ],
      hint: "ステップ2 Level3 で学んだ「b² が 3 の倍数 ⇒ b は 3 の倍数」をここで使います！",
      exp: "対偶法で示した「b² が3の倍数⇒bは3の倍数」を使うと、b=3k とおけて a²=3k²、よって a も3の倍数。互いに素に矛盾します！"
    },
    {
      id: "s2-l5-3", step: "step2", level: "5", rule: "鳩の巣原理",
      q: "「5個のボールを4つの箱に入れると、2個以上のボールが入る箱が少なくとも1つある」を背理法で証明するとき、どう仮定して矛盾を導く？",
      diagram: { type: "logicFlow", mode: "contradict", top: "否定仮定：どの箱も 1個以下", mid: "4つの箱の合計を計算", bot: "最大 4個 ＜ 5個 で矛盾！" },
      choices: [
        "すべての箱に 1個以下しか入らないと仮定すると、合計が最大 4個になり 5個あることに矛盾する",
        "ある1つの箱に 5個すべて入ると仮定して矛盾を導く",
        "空の箱が 1つもないと仮定して矛盾を導く",
        "箱が 5つあると仮定して矛盾を導く"
      ],
      hint: "「2個以上入る箱が1つもない」＝「どの箱も 1個以下」です。",
      exp: "各箱に入る個数が最大1個なら、4箱あっても合計は最大 1×4 = 4 個まで。総数5個に矛盾します（鳩の巣原理）。"
    },
    {
      id: "s2-l5-4", step: "step2", level: "5", rule: "平方数の余りと背理法",
      q: "整数 a, b, c が a^{2} + b^{2} = c^{2} を満たすとき「a, b の少なくとも一方は偶数である」を背理法で示します。a, b がともに奇数と仮定すると、a^{2} + b^{2} を 4 で割った余りはいくつになり矛盾する？",
      diagram: { type: "logicFlow", mode: "contradict", top: "仮定：a, b はともに奇数 (2m+1, 2n+1)", mid: "(奇数)² を 4で割った余りは必ず 1", bot: "a² + b² ≡ 1 + 1 = 2 (mod 4)！" },
      choices: [
        "余りが 2 になり、平方数 c^{2} を 4 で割った余り（0 または 1）と矛盾する",
        "余りが 0 になり、偶数と矛盾する",
        "余りが 3 になり、奇数と矛盾する",
        "余りが 4 になり、割り切れて矛盾する"
      ],
      hint: "奇数の2乗 (2m+1)² = 4m² + 4m + 1 は 4で割ると余り1。これを2つ足すと…？",
      exp: "a², b² はともに 4で割ると1余るので、a²+b² は 4で割ると 2 余ります。一方どんな整数 c でも c² を4で割った余りは 0（c偶数）か 1（c奇数）なので矛盾します！"
    },
    {
      id: "s2-l5-5", step: "step2", level: "5", rule: "証明法の使い分け",
      q: "次の命題のうち、背理法（または対偶法）の間接証明が特に有効な組み合わせとして正しいものはどれ？",
      diagram: { type: "logicFlow", mode: "contrapositive", top: "証明したい命題の性質を見極める", mid: "直接？ 対偶法？ 背理法？", bot: "最も見通しの良い型を選ぶ" },
      choices: [
        "「〜は無理数である」「少なくとも〜」「素数は無限にある」など否定形の方が式を立てやすいもの",
        "「2つの三角形の3辺が等しい」など図形の辺が直接わかるもの",
        "「すべての自然数 n について等式が成り立つ」など順番に次々と成り立つもの",
        "具体的な数を代入して1回計算すれば終わるもの"
      ],
      hint: "「〜でない（無理数など）」や「少なくとも1つ」は、否定すると具体的な式や「すべて〜」に変わります。",
      exp: "「無理数」「〜でない」「少なくとも〜」「無限にある」は否定を置くことで等式や有限の条件に変換できるため、背理法・対偶法が威力を発揮します。"
    },

    // =========================================================================
    // ステップ3：無限を扱う論理（数学的帰納法） Level 1〜5
    // =========================================================================
    // --- Level 1: ドミノ倒しの仕組みと [I] n=1 の確認 ---
    {
      id: "s3-l1-1", step: "step3", level: "1", rule: "帰納法の2本柱",
      q: "すべての自然数 n について命題が成り立つことを「数学的帰納法」で証明するには、どの2つを示す必要がある？",
      diagram: { type: "domino", mode: "both" },
      choices: [
        "[I] n = 1 のとき成り立つ　かつ　[II] n = k で成り立つと仮定すると n = k + 1 でも成り立つ",
        "[I] n = 1, 2, 3 で成り立つ　かつ　[II] n = 100 でも成り立つ",
        "[I] n = k で成り立つ　かつ　[II] n = k - 1 でも成り立つ",
        "[I] 結論の否定を仮定する　かつ　[II] 矛盾を見つける"
      ],
      hint: "ドミノ倒しで「1枚目を倒す」＋「k番目が倒れたらk+1番目も倒れる」の2つです。",
      exp: "数学的帰納法は「[I] スタート（n=1）の成立」と「[II] 橋渡し（n=k の仮定 ⇒ n=k+1 の成立）」の2本柱で、無限個の自然数をドミノ倒しで証明します。"
    },
    {
      id: "s3-l1-2", step: "step3", level: "1", rule: "初期条件[I]の意味",
      q: "もし [II]「n=k で成り立てば n=k+1 でも成り立つ」だけを証明して、[I]「n=1 で成り立つ」の確認を忘れると、ドミノはどうなる？",
      diagram: { type: "domino", mode: "noStart" },
      choices: [
        "1枚目のドミノが倒れないので、どの自然数でも成り立つ保証がなくなる",
        "n = 2 から先は全部自動で倒れる",
        "偶数のときだけ成り立つ",
        "背理法で自動的に n = 1 が示される"
      ],
      hint: "「隣に倒す仕組み」だけ作って、肝心の「最初の1枚目」を指で押さなかったら…？",
      exp: "例えば偽の式「1+2+…+n = n(n+1)/2 + 100」でも [II] だけは成り立ってしまいます！スタート地点 [I] n=1 の確認は絶対に省略できません。"
    },
    {
      id: "s3-l1-3", step: "step3", level: "1", rule: "途中スタートの[I]",
      q: "「n ≧ 3 のすべての自然数 n について 2^{n} > 2n + 1 が成り立つ」を数学的帰納法で証明するとき、[I] として確認すべき最小の値は？",
      diagram: { type: "domino", mode: "start3" },
      choices: [
        "n = 3（2^{3} = 8 ＞ 7）",
        "n = 1（2^{1} = 2 ＜ 3）",
        "n = 0（2^{0} = 1）",
        "n = 5（余裕をもって大きい値）"
      ],
      hint: "「n ≧ 3 の自然数」なので、ドミノの1枚目は 3 番目から並んでいます。",
      exp: "命題の条件が「n ≧ 3」なので、スタートの1枚目は n = 3 です。n = 3 で左辺8 > 右辺7 を確かめれば、3 → 4 → 5 → … とドミノが倒れます。"
    },
    {
      id: "s3-l1-4", step: "step3", level: "1", rule: "n=1 の代入練習",
      q: "等式「1 + 2 + … + n = [[1|2]]n(n + 1)」について、[I] n = 1 のときの左辺と右辺の計算結果として正しいものはどれ？",
      diagram: { type: "domino", mode: "both" },
      choices: [
        "左辺 = 1、右辺 = [[1|2]]・1・2 = 1 より成り立つ",
        "左辺 = 1 + 2 = 3、右辺 = 3",
        "左辺 = 1、右辺 = 2 より成り立たない",
        "左辺 = n、右辺 = n + 1"
      ],
      hint: "n = 1 のとき、左辺「1 + 2 + … + n」は最初の項 1 だけになります。",
      exp: "n = 1 では和の末尾が 1 なので左辺 = 1。右辺に n = 1 を代入すると 1/2 × 1 × (1+1) = 1。左辺＝右辺となり [I] が確認できます。"
    },
    {
      id: "s3-l1-5", step: "step3", level: "1", rule: "[II]のゴール設定",
      q: "等式「1 + 3 + 5 + … + (2n - 1) = n^{2}」を証明する [II] で、n = k のとき成り立つと仮定したあと、最終的に示すべきゴール（n = k + 1 の式）はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "1 + 3 + 5 + … + (2k - 1) + (2k + 1) = (k + 1)^{2}",
        "1 + 3 + 5 + … + (2k - 1) + 2k = k^{2} + 1",
        "1 + 3 + 5 + … + (2k + 1) = k^{2} + 1",
        "1 + 3 + 5 + … + (2k - 1) = (k + 1)^{2}"
      ],
      hint: "元の式の n をすべて (k + 1) に書き換えた形を作ります。2(k+1) - 1 = 2k + 1 に注意！",
      exp: "ゴールは「元の式の n を k + 1 に替えた式」です。左辺は k番目までの和の後ろに (2(k+1)-1) = 2k+1 が増え、右辺は (k+1)² になります。"
    },

    // --- Level 2: 等式の証明①（和の公式） ---
    {
      id: "s3-l2-1", step: "step3", level: "2", rule: "和の公式(代入)",
      q: "1 + 2 + … + n = [[1|2]]n(n+1) の [II] で「1 + 2 + … + k = [[1|2]]k(k+1)」を仮定しました。n = k + 1 の左辺「{1 + 2 + … + k} + (k + 1)」に仮定を代入した式はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "[[1|2]]k(k + 1) + (k + 1)",
        "[[1|2]](k + 1)(k + 2) + (k + 1)",
        "[[1|2]]k(k + 1) + k",
        "k(k + 1) + 1"
      ],
      hint: "波括弧 {1 + 2 + … + k} の部分丸ごとを、仮定した右辺で置き換えます。",
      exp: "n = k + 1 の左辺の前半 {1 + 2 + … + k} に仮定 1/2 k(k+1) をそのまま代入し、後ろの +(k+1) を残します。"
    },
    {
      id: "s3-l2-2", step: "step3", level: "2", rule: "共通因数でくくる",
      q: "先ほどの式「[[1|2]]k(k + 1) + (k + 1)」を因数分解してゴールの右辺に変形するとどうなる？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "[[1|2]](k + 1)(k + 2)",
        "[[1|2]]k(k + 2)",
        "[[1|2]](k + 1)(k + 1)",
        "(k + 1)(k + 2)"
      ],
      hint: "共通因数 [[1|2]](k + 1) でくくると、後ろの +(k + 1) からは +2 が残ります！",
      exp: "1/2 (k+1) でくくると 1/2 (k+1) { k + 2 } = 1/2 (k+1){(k+1)+1} となり、n = k+1 のときの右辺 1/2 (k+1)(k+2) と見事に一致します！"
    },
    {
      id: "s3-l2-3", step: "step3", level: "2", rule: "奇数の和",
      q: "1 + 3 + 5 + … + (2n - 1) = n^{2} を証明する [II] で、n = k のとき「1 + 3 + … + (2k - 1) = k^{2}」を仮定しました。n = k + 1 の左辺は、仮定を代入するとどうなる？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "k^{2} + (2k + 1) = (k + 1)^{2}",
        "k^{2} + (2k - 1) = (k + 1)^{2}",
        "k^{2} + 2k = (k + 1)^{2}",
        "(k + 1)^{2} + (2k + 1)"
      ],
      hint: "k+1 番目の奇数は 2(k+1) - 1 = 2k + 1 です。",
      exp: "前半の和が k² になり、最後の項 2k+1 を足すと k² + 2k + 1 = (k+1)² となります！"
    },
    {
      id: "s3-l2-4", step: "step3", level: "2", rule: "偶数の和",
      q: "2 + 4 + 6 + … + 2n = n(n + 1) の [II] で、n = k の仮定 k(k + 1) を用いて n = k + 1 の左辺を変形した正しい流れはどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "k(k + 1) + 2(k + 1) = (k + 1)(k + 2)",
        "k(k + 1) + 2k = (k + 1)(k + 2)",
        "k(k + 1) + (k + 1) = (k + 1)^{2}",
        "2k(k + 1) = (k + 1)(k + 2)"
      ],
      hint: "n = k + 1 で最後に足される偶数は 2(k + 1) です。共通因数 (k + 1) でくくりましょう。",
      exp: "k(k+1) + 2(k+1) を (k+1) でくくると (k+1)(k+2) となり、n(n+1) に n=k+1 を入れた式と一致します。"
    },
    {
      id: "s3-l2-5", step: "step3", level: "2", rule: "3の倍数の和",
      q: "3 + 6 + 9 + … + 3n = [[3|2]]n(n + 1) の [II] の証明で、[[3|2]]k(k + 1) + 3(k + 1) をまとめた結果として正しいものはどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "[[3|2]](k + 1)(k + 2)",
        "[[3|2]]k(k + 2)",
        "3(k + 1)(k + 2)",
        "[[3|2]](k + 1)(k + 3)"
      ],
      hint: "[[3|2]](k + 1) でくくると、3(k + 1) は [[3|2]](k + 1) × 2 に分けられます。",
      exp: "3/2 k(k+1) + 3(k+1) = 3/2 (k+1)(k + 2) となり、n = k + 1 でも成り立つことが証明できます。"
    },

    // --- Level 3: 等式の証明②（2乗和・積の和・等比型） ---
    {
      id: "s3-l3-1", step: "step3", level: "3", rule: "2乗和の変形①",
      q: "1^{2} + 2^{2} + … + n^{2} = [[1|6]]n(n+1)(2n+1) の [II] で、[[1|6]]k(k+1)(2k+1) + (k+1)^{2} を [[1|6]](k+1) でくくると、中括弧の中はどうなる？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "k(2k + 1) + 6(k + 1)",
        "k(2k + 1) + (k + 1)",
        "k(k + 1) + 6(2k + 1)",
        "k(2k + 1) + 6"
      ],
      hint: "(k+1)² のうち (k+1) が1つ外に出て、係数 1 を 1/6 でくくるので 6 が付きます。",
      exp: "展開せずに共通因数 1/6 (k+1) でくくるのが帰納法の必勝テク！残りは k(2k+1) + 6(k+1) です。"
    },
    {
      id: "s3-l3-2", step: "step3", level: "3", rule: "2乗和の変形②",
      q: "前問の括弧の中 k(2k + 1) + 6(k + 1) = 2k^{2} + 7k + 6 を因数分解すると、正しいものはどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "(k + 2)(2k + 3)",
        "(k + 1)(2k + 6)",
        "(k + 3)(2k + 2)",
        "(2k + 1)(k + 6)"
      ],
      hint: "目標は n = k + 1 の式 (k+1+1){2(k+1)+1} ＝ (k + 2)(2k + 3) になるはずです！",
      exp: "たすき掛け（またはゴールからの逆算）で 2k²+7k+6 = (k+2)(2k+3)。よって 1/6 (k+1)(k+2)(2k+3) が導けます。"
    },
    {
      id: "s3-l3-3", step: "step3", level: "3", rule: "連続積の和",
      q: "1・2 + 2・3 + … + n(n+1) = [[1|3]]n(n+1)(n+2) の [II] で、n = k + 1 のときに加わる最後の項と整理後の結果の正しい組み合わせはどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "加わる項は (k+1)(k+2)、整理後は [[1|3]](k+1)(k+2)(k+3)",
        "加わる項は k(k+1)、整理後は [[1|3]]k(k+1)(k+2)",
        "加わる項は (k+1)(k+2)、整理後は [[1|3]](k+1)(k+2)(k+4)",
        "加わる項は 2k+1、整理後は [[1|3]](k+1)(k+2)(k+3)"
      ],
      hint: "1/3 k(k+1)(k+2) + (k+1)(k+2) を 1/3 (k+1)(k+2) でくくりましょう。",
      exp: "n=k+1 で (k+1)(k+2) が足されるので、1/3 (k+1)(k+2)(k + 3) となり見事に橋渡し完了です。"
    },
    {
      id: "s3-l3-4", step: "step3", level: "3", rule: "等比数列の和",
      q: "1 + 2 + 2^{2} + … + 2^{n-1} = 2^{n} - 1 の [II] で、n = k の仮定を使って n = k + 1 の左辺を計算するとどうなる？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "(2^{k} - 1) + 2^{k} = 2・2^{k} - 1 = 2^{k+1} - 1",
        "(2^{k} - 1) + 2^{k+1} = 2^{k+1} - 1",
        "(2^{k} - 1) + 2^{k-1} = 2^{k+1} - 1",
        "2^{k} + 2^{k} - 2 = 2^{k+1} - 1"
      ],
      hint: "2^{n-1} に n = k + 1 を代入すると 2^{(k+1)-1} = 2^k が加わります。",
      exp: "同じ 2^k を2個足すと 2・2^k = 2^{k+1} になります！よって 2^{k+1} - 1 となり、右辺と一致します。"
    },
    {
      id: "s3-l3-5", step: "step3", level: "3", rule: "分数の和",
      q: "[[1|1・2]] + [[1|2・3]] + … + [[1|n(n+1)]] = [[n|n+1]] の [II] で、[[k|k+1]] + [[1|(k+1)(k+2)]] を通分して整理した結果はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "[[k(k+2) + 1|(k+1)(k+2)]] = [[(k+1)^{2}|(k+1)(k+2)]] = [[k+1|k+2]]",
        "[[k + 1|(k+1)(k+2)]] = [[1|k+2]]",
        "[[k(k+1) + 1|(k+1)(k+2)]] = [[k+1|k+2]]",
        "[[k+2|(k+1)(k+2)]] = [[1|k+1]]"
      ],
      hint: "分母を (k+1)(k+2) に通分すると、分子は k(k+2) + 1 = k² + 2k + 1 になります！",
      exp: "分子 k² + 2k + 1 = (k+1)² を分母の (k+1) と1つ約分すると (k+1)/(k+2) となり、n = k + 1 の右辺と一致します。"
    },

    // --- Level 4: 倍数の証明 ---
    {
      id: "s3-l4-1", step: "step3", level: "4", rule: "指数の倍数(仮定代入)",
      q: "「すべての自然数 n で 4^{n} - 1 は 3 の倍数である」の [II] で、4^{k} - 1 = 3m（mは整数）と仮定しました。4^{k+1} - 1 の正しい変形はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "4・4^{k} - 1 = 4(3m + 1) - 1 = 12m + 3 = 3(4m + 1)",
        "4^{k} + 4 - 1 = 3m + 3 = 3(m + 1)",
        "4(4^{k} - 1) = 4・3m = 12m",
        "4・4^{k} - 1 = 3m + 4 - 1 = 3(m + 1)"
      ],
      hint: "仮定から 4^k = 3m + 1 として、4^{k+1} = 4・4^k に代入するのが一番ミスしない方法です！",
      exp: "4^k = 3m + 1 を 4・4^k - 1 に代入すると 4(3m+1)-1 = 12m+3 = 3(4m+1) となり、確実に 3 の倍数（3×整数）と示せます。"
    },
    {
      id: "s3-l4-2", step: "step3", level: "4", rule: "整式の倍数",
      q: "「すべての自然数 n で n^{3} + 2n は 3 の倍数である」の [II] で、k^{3} + 2k = 3m と仮定して (k+1)^{3} + 2(k+1) を展開・整理するとどうなる？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "(k^{3} + 2k) + 3(k^{2} + k + 1) = 3(m + k^{2} + k + 1)",
        "(k^{3} + 2k) + 3k + 1 = 3m + 3k + 1",
        "(k^{3} + 2k) + 2(k^{2} + k + 1)",
        "(k^{3} + 2k) + 3k^{2} + 2 = 3(m + k^{2}) + 2"
      ],
      hint: "(k+1)³ = k³ + 3k² + 3k + 1 と 2k + 2 を足して、仮定の塊 (k³ + 2k) を先に集めましょう。",
      exp: "(k³ + 3k² + 3k + 1) + (2k + 2) = (k³ + 2k) + 3k² + 3k + 3 = 3(m + k² + k + 1) となり、3の倍数と示せます。"
    },
    {
      id: "s3-l4-3", step: "step3", level: "4", rule: "2つの指数差",
      q: "「5^{n} - 2^{n} は 3 の倍数である」の [II] で 5^{k+1} - 2^{k+1} を仮定 5^{k} - 2^{k} = 3m が使える形に変形しました。［ ア ］に入る式はどれ？\n「5^{k+1} - 2^{k+1} = 5(5^{k} - 2^{k}) + ［ ア ］」",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "3・2^{k}",
        "2^{k}",
        "5・2^{k}",
        "-3・2^{k}"
      ],
      hint: "右辺を展開すると 5・5^k - 5・2^k + [ア] です。左辺 5・5^k - 2・2^k に合わせるにはいくつ足せばよい？",
      exp: "-5・2^k + 3・2^k = -2・2^k = -2^{k+1} です。5(3m) + 3・2^k = 3(5m + 2^k) となり、一発で 3 の倍数だとわかります！"
    },
    {
      id: "s3-l4-4", step: "step3", level: "4", rule: "6の倍数の証明",
      q: "「n^{3} - n は 6 の倍数である」を数学的帰納法で示す [II] で、(k+1)^{3} - (k+1) = (k^{3} - k) + 3k(k + 1) と変形できました。後ろの 3k(k + 1) が 6 の倍数と言える理由はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "連続する2つの整数 k, k+1 の積 k(k+1) は必ず偶数（2の倍数）だから、3×(2の倍数) で 6 の倍数",
        "3 がそもそも 6 の約数だから常に 6 の倍数",
        "k がいつでも偶数だから 6 の倍数",
        "k^{3} - k が 3 の倍数だから"
      ],
      hint: "隣り合う整数 k と k+1 は、どちらかが必ず偶数になります。",
      exp: "連続する2整数の積 k(k+1) は偶数（2の倍数）なので、3k(k+1) は 3×2×整数＝6の倍数。仮定の 6m と合わせて 6 の倍数になります！"
    },
    {
      id: "s3-l4-5", step: "step3", level: "4", rule: "8の倍数の証明",
      q: "「3^{2n} - 1 は 8 の倍数である」の [II] で、仮定 3^{2k} - 1 = 8m（3^{2k} = 8m + 1）を使って 3^{2(k+1)} - 1 を変形するとどうなる？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "9・3^{2k} - 1 = 9(8m + 1) - 1 = 72m + 8 = 8(9m + 1)",
        "3・3^{2k} - 1 = 3(8m + 1) - 1 = 24m + 2",
        "6・3^{2k} - 1 = 8(6m + 1)",
        "9(3^{2k} - 1) = 72m"
      ],
      hint: "3^{2(k+1)} = 3^{2k + 2} = 3^2 ・ 3^{2k} = 9 ・ 3^{2k} です！",
      exp: "指数法則により 3^{2k+2} = 9・3^{2k} となるのがポイント。9(8m+1)-1 = 72m+8 = 8(9m+1) で 8 の倍数です。"
    },

    // --- Level 5: 不等式・漸化式などの応用帰納法 ---
    {
      id: "s3-l5-1", step: "step3", level: "5", rule: "不等式の開始点",
      q: "不等式「2^{n} > n^{2}」について、n = 1, 2, 3, 4, 5 を調べると、すべての自然数 n について成り立つと言える最小の範囲はどれ？",
      diagram: { type: "domino", mode: "start5" },
      choices: [
        "n ≧ 5 のすべての自然数（n=4 では 16 = 16 で等号になり不成立）",
        "n ≧ 1 のすべての自然数",
        "n ≧ 2 のすべての自然数",
        "n ≧ 3 のすべての自然数"
      ],
      hint: "n=2 は 4 vs 4、n=3 は 8 vs 9、n=4 は 16 vs 16、n=5 は 32 vs 25 です。",
      exp: "n=3(8<9), n=4(16=16) まで成り立たず、n=5(32>25) から初めて成り立ちます！よって [I] は n=5 からスタートします。"
    },
    {
      id: "s3-l5-2", step: "step3", level: "5", rule: "不等式の橋渡し",
      q: "n ≧ 5 で 2^{n} > n^{2} の [II]（k ≧ 5 で 2^{k} > k^{2} を仮定）：2^{k+1} = 2・2^{k} > 2k^{2} まで出ました。このあと 2k^{2} > (k+1)^{2} を示すための差の計算はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "2k^{2} - (k+1)^{2} = k^{2} - 2k - 1 = (k - 1)^{2} - 2 ＞ 0（k ≧ 5 より）",
        "2k^{2} - (k+1)^{2} = k^{2} + 2k + 1 ＞ 0",
        "2k^{2} - (k+1)^{2} = k^{2} - 1 = 0",
        "2k^{2} = (k + 1)^{2} なので直接イコールで結ぶ"
      ],
      hint: "A > B > C を示したいので、2k² − (k+1)² を平方完成して > 0 を確認します。",
      exp: "2k² - (k²+2k+1) = k²-2k-1 = (k-1)² - 2。k ≧ 5 なら (k-1)² - 2 ≧ 16 - 2 = 14 > 0。よって 2^{k+1} > 2k² > (k+1)² が示せます！"
    },
    {
      id: "s3-l5-3", step: "step3", level: "5", rule: "漸化式と帰納法",
      q: "a_{1} = 1, a_{n+1} = 2a_{n} + 1 で定まる数列から一般項「a_{n} = 2^{n} - 1」を推測し帰納法で証明します。[II] で a_{k} = 2^{k} - 1 を仮定したときの計算はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "a_{k+1} = 2a_{k} + 1 = 2(2^{k} - 1) + 1 = 2^{k+1} - 1",
        "a_{k+1} = 2(2^{k} - 1) = 2^{k+1} - 2",
        "a_{k+1} = a_{k} + 2^{k} = 2^{k+1} - 1",
        "a_{k+1} = 2^{k+1} + 1"
      ],
      hint: "漸化式 a_{k+1} = 2a_k + 1 の a_k にそのまま 2^k - 1 を代入します。",
      exp: "漸化式の問題では [II] で漸化式に仮定を代入するだけ！ 2(2^k - 1) + 1 = 2^{k+1} - 2 + 1 = 2^{k+1} - 1 となり推測が正しいと証明できます。"
    },
    {
      id: "s3-l5-4", step: "step3", level: "5", rule: "ベルヌーイの不等式",
      q: "x > -1 のときすべての自然数 n で (1 + x)^{n} ≧ 1 + nx が成り立つことを示す [II] で、(1+x)^{k+1} ≧ (1+kx)(1+x) = 1 + (k+1)x + kx^{2} を得ました。次に使う理由はどれ？",
      diagram: { type: "domino", mode: "bridge" },
      choices: [
        "k > 0, x^{2} ≧ 0 より kx^{2} ≧ 0 なので、1 + (k+1)x + kx^{2} ≧ 1 + (k+1)x が言える",
        "x = 0 のときだけ成り立つため kx^{2} を消せる",
        "kx^{2} は必ず負になるため左辺より小さい",
        "1 + x < 0 でも大小が保たれるため"
      ],
      hint: "2乗（x²）はいつも 0 以上であることに注目！なお 1+x > 0（x>-1）だからこそ両辺に (1+x) を掛けて不等号が保たれています。",
      exp: "x > -1 より 1+x > 0 なので仮定の両辺に (1+x) を掛けられ、さらに kx² ≧ 0 を削ることで ≧ 1+(k+1)x が導かれます。"
    },
    {
      id: "s3-l5-5", step: "step3", level: "5", rule: "2つ前を使う帰納法",
      q: "フィボナッチ数列のような漸化式 a_{n+2} = a_{n+1} + 2a_{n} の性質を帰納法で証明するとき、[II] で「n=k と n=k+1 の2つを仮定して n=k+2 を示す」場合、[I] として最初に確認が必要なものはどれ？",
      diagram: { type: "domino", mode: "twoStarts" },
      choices: [
        "n = 1 と n = 2 の両方（2枚とも倒す必要がある）",
        "n = 1 だけでよい",
        "n = 2 だけでよい",
        "n = 1, 2, 3, 4 の4つすべて"
      ],
      hint: "n=k と n=k+1 の「2枚」を使って n=k+2 を倒すルールなので、最初の2枚が倒れていないと k=1 で 3番目が倒れません！",
      exp: "k=1, 2 を使って 3番目を倒し、2, 3 を使って 4番目を倒すため、[I] で n=1 と n=2 の2つを両方確かめる必要があります。"
    }
  ];

  window.PROOFS_STEPS = STEPS;
  window.PROOFS_QUESTIONS = QUESTIONS;
})();
