/**
 * 日本式リーチ麻雀 ルール・シャンテン計算・有効牌・役判定・点数計算エンジン
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  const YAOCHU_TYPES = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
  const GREEN_TYPES = new Set([19, 20, 21, 23, 25, 32]); // 2s,3s,4s,6s,8s,發

  // ========================================================================
  // ルール設定プリセット ＆ デフォルト定義（一般／Mリーグ／競技／カスタム）
  // ========================================================================
  MJ.RULE_PRESETS = {
    general: {
      id: "general",
      label: "一般ルール（雀荘・ネット麻雀）",
      summary: "25,000点持ち30,000点返し・赤ドラあり・一発裏あり・喰いタン後付けあり・喰い替えなし・トビあり・ダブロンあり",
      rules: {
        preset: "general",
        gameType: "tonpu",
        startPoints: 25000,
        returnPoints: 30000,
        redDora: true,
        ippatsuUra: true,
        kuitan: true,
        atozuke: true,
        kuikae: false,
        tobi: true,
        agariYame: true,
        abortiveDraws: true,
        doubleRon: true,
        kiriageMangan: false,
        pao: true
      }
    },
    mleague: {
      id: "mleague",
      label: "Mリーグルール",
      summary: "25,000点持ち30,000点返し・赤あり・一発裏あり・頭ハネ・トビなし・上がりやめなし・途中流局なし・切り上げ満貫あり",
      rules: {
        preset: "mleague",
        gameType: "hanchan",
        startPoints: 25000,
        returnPoints: 30000,
        redDora: true,
        ippatsuUra: true,
        kuitan: true,
        atozuke: true,
        kuikae: false,
        tobi: false,
        agariYame: false,
        abortiveDraws: false,
        doubleRon: false,
        kiriageMangan: true,
        pao: true
      }
    },
    kyogi: {
      id: "kyogi",
      label: "競技ルール（赤・一発裏なし）",
      summary: "30,000点持ち30,000点返し・赤ドラなし・一発裏ドラなし・頭ハネ・トビなし・上がりやめなし",
      rules: {
        preset: "kyogi",
        gameType: "hanchan",
        startPoints: 30000,
        returnPoints: 30000,
        redDora: false,
        ippatsuUra: false,
        kuitan: true,
        atozuke: true,
        kuikae: false,
        tobi: false,
        agariYame: false,
        abortiveDraws: true,
        doubleRon: false,
        kiriageMangan: false,
        pao: true
      }
    }
  };

  MJ.getDefaultRules = function (presetId) {
    const p = MJ.RULE_PRESETS[presetId] || MJ.RULE_PRESETS.general;
    return Object.assign({}, p.rules);
  };

  MJ.detectRulePreset = function (rules) {
    if (!rules) return "general";
    const keys = ["startPoints", "returnPoints", "redDora", "ippatsuUra", "kuitan", "atozuke", "kuikae", "tobi", "agariYame", "abortiveDraws", "doubleRon", "kiriageMangan", "pao"];
    const order = ["general", "mleague", "kyogi"];
    for (let i = 0; i < order.length; i++) {
      const pr = MJ.RULE_PRESETS[order[i]].rules;
      let match = true;
      for (let k = 0; k < keys.length; k++) {
        if (rules[keys[k]] !== pr[keys[k]]) { match = false; break; }
      }
      if (match) return order[i];
    }
    return "custom";
  };

  // 喰い替え禁止牌の算出（鳴き直後の1打目に切れない牌種セット）
  MJ.getKuikaeForbiddenTypes = function (meldKind, calledType, meldBaseType) {
    const forbidden = new Set();
    forbidden.add(calledType); // 現物喰い替え禁止
    if (meldKind === "chi" && calledType < 27) {
      const suitStart = Math.floor(calledType / 9) * 9;
      const suitEnd = suitStart + 8;
      // スジ喰い替え禁止（例：45で3をチーして6を切る、56で7をチーして4を切る）
      if (calledType === meldBaseType && meldBaseType + 3 <= suitEnd) {
        forbidden.add(meldBaseType + 3);
      } else if (calledType === meldBaseType + 2 && meldBaseType - 1 >= suitStart) {
        forbidden.add(meldBaseType - 1);
      }
    }
    return forbidden;
  };

  // 九種九牌チェック（第1ツモ時14枚に么九牌が9種類以上）
  MJ.canDeclareKyushuKyuhai = function (handTiles) {
    if (!handTiles || handTiles.length < 14) return false;
    const kinds = new Set();
    for (let i = 0; i < handTiles.length; i++) {
      if (MJ.isYaochu(handTiles[i].type)) kinds.add(handTiles[i].type);
    }
    return kinds.size >= 9;
  };

  MJ.countsFromTiles = function (tiles) {
    const c = new Array(34).fill(0);
    for (let i = 0; i < tiles.length; i++) {
      c[tiles[i].type]++;
    }
    return c;
  };

  MJ.getVisibleCounts = function (state, viewerIdx) {
    const vis = new Array(34).fill(0);
    // 自分の手牌
    if (viewerIdx >= 0 && state.players[viewerIdx]) {
      const h = state.players[viewerIdx].hand;
      for (let i = 0; i < h.length; i++) vis[h[i].type]++;
    }
    // 全員の河・副露
    for (let p = 0; p < 4; p++) {
      const pl = state.players[p];
      for (let i = 0; i < pl.discards.length; i++) vis[pl.discards[i].tile.type]++;
      for (let m = 0; m < pl.melds.length; m++) {
        const mt = pl.melds[m].tiles;
        for (let j = 0; j < mt.length; j++) vis[mt[j].type]++;
      }
    }
    // ドラ表示牌
    for (let d = 0; d < state.doraIndicators.length; d++) {
      vis[state.doraIndicators[d].type]++;
    }
    return vis;
  };

  // ---------------- シャンテン数計算（一般手・七対子・国士無双） ----------------
  MJ.calcStandardShanten = function (counts, openMelds) {
    const c = counts.slice();
    const needMentsu = 4 - (openMelds || 0);
    let best = 8 - 2 * (openMelds || 0);

    function searchMentsu(idx, mentsu, taatsu, hasPair) {
      // 上界枝刈り
      const maxTaatsu = Math.min(taatsu, needMentsu - mentsu);
      const curShanten = 2 * (needMentsu - mentsu) - maxTaatsu - (hasPair ? 1 : 0);
      if (curShanten < best) best = curShanten;
      if (best <= -1) return;

      while (idx < 34 && c[idx] === 0) idx++;
      if (idx >= 34) return;

      // 残り最大面子＋塔子の楽観的見積もりで枝刈り
      const remSlots = needMentsu - mentsu;
      if (mentsu + taatsu >= needMentsu && hasPair) {
        // これ以上塔子を増やしても面子に変換しない限り改善しない
        if (c[idx] < 3 && (idx >= 27 || idx % 9 > 6 || c[idx + 1] === 0 || c[idx + 2] === 0)) {
          searchMentsu(idx + 1, mentsu, taatsu, hasPair);
          return;
        }
      }

      // 1. 刻子を抜く
      if (c[idx] >= 3 && mentsu < needMentsu) {
        c[idx] -= 3;
        searchMentsu(idx, mentsu + 1, taatsu, hasPair);
        c[idx] += 3;
      }

      // 2. 順子を抜く
      if (idx < 27 && idx % 9 <= 6 && c[idx + 1] > 0 && c[idx + 2] > 0 && mentsu < needMentsu) {
        c[idx]--;
        c[idx + 1]--;
        c[idx + 2]--;
        searchMentsu(idx, mentsu + 1, taatsu, hasPair);
        c[idx]++;
        c[idx + 1]++;
        c[idx + 2]++;
      }

      // 3. 対子（雀頭または対子塔子）
      if (c[idx] >= 2) {
        if (!hasPair) {
          c[idx] -= 2;
          searchMentsu(idx, mentsu, taatsu, true);
          c[idx] += 2;
        }
        if (mentsu + taatsu < needMentsu) {
          c[idx] -= 2;
          searchMentsu(idx, mentsu, taatsu + 1, hasPair);
          c[idx] += 2;
        }
      }

      // 4. 両面・辺張塔子
      if (idx < 27 && idx % 9 <= 7 && c[idx + 1] > 0 && mentsu + taatsu < needMentsu) {
        c[idx]--;
        c[idx + 1]--;
        searchMentsu(idx, mentsu, taatsu + 1, hasPair);
        c[idx]++;
        c[idx + 1]++;
      }

      // 5. 嵌張塔子
      if (idx < 27 && idx % 9 <= 6 && c[idx + 2] > 0 && mentsu + taatsu < needMentsu) {
        c[idx]--;
        c[idx + 2]--;
        searchMentsu(idx, mentsu, taatsu + 1, hasPair);
        c[idx]++;
        c[idx + 2]++;
      }

      // 6. 孤立牌としてスキップ
      if (remSlots > 0 || !hasPair) {
        searchMentsu(idx + 1, mentsu, taatsu, hasPair);
      }
    }

    searchMentsu(0, 0, 0, false);
    return best;
  };

  MJ.calcChiitoiShanten = function (counts) {
    let pairs = 0;
    let kinds = 0;
    for (let i = 0; i < 34; i++) {
      if (counts[i] > 0) kinds++;
      if (counts[i] >= 2) pairs++;
    }
    let shanten = 6 - pairs;
    if (kinds < 7) shanten += 7 - kinds;
    return shanten;
  };

  MJ.calcKokushiShanten = function (counts) {
    let kinds = 0;
    let hasPair = false;
    for (let i = 0; i < YAOCHU_TYPES.length; i++) {
      const t = YAOCHU_TYPES[i];
      if (counts[t] > 0) {
        kinds++;
        if (counts[t] >= 2) hasPair = true;
      }
    }
    return 13 - kinds - (hasPair ? 1 : 0);
  };

  MJ.calcShanten = function (counts, openMelds) {
    let s = MJ.calcStandardShanten(counts, openMelds);
    if (!openMelds) {
      const s7 = MJ.calcChiitoiShanten(counts);
      const sk = MJ.calcKokushiShanten(counts);
      if (s7 < s) s = s7;
      if (sk < s) s = sk;
    }
    return s;
  };

  // 13枚（または 13 - 3*openMelds 枚）の手牌の有効牌・残り枚数
  MJ.calcUkeire = function (handTiles, openMelds, visibleCounts) {
    const counts = MJ.countsFromTiles(handTiles);
    const baseShanten = MJ.calcShanten(counts, openMelds);
    const waits = [];
    let totalRem = 0;
    for (let t = 0; t < 34; t++) {
      if (counts[t] >= 4) continue;
      counts[t]++;
      const ns = MJ.calcShanten(counts, openMelds);
      counts[t]--;
      if (ns < baseShanten) {
        const rem = Math.max(0, 4 - (visibleCounts ? visibleCounts[t] : counts[t]));
        waits.push({ type: t, rem });
        totalRem += rem;
      }
    }
    return { shanten: baseShanten, waits, totalRem };
  };

  MJ.getWinningWaits = function (handTiles, openMelds) {
    const counts = MJ.countsFromTiles(handTiles);
    if (MJ.calcShanten(counts, openMelds) !== 0) return [];
    const waits = [];
    for (let t = 0; t < 34; t++) {
      if (counts[t] >= 4) continue;
      counts[t]++;
      if (MJ.calcShanten(counts, openMelds) === -1) waits.push(t);
      counts[t]--;
    }
    return waits;
  };

  // 14枚（または 14 - 3*openMelds 枚）から各打牌候補のシャンテン・受け入れ一覧を算出
  MJ.evaluateDiscardOptions = function (handTiles, openMelds, visibleCounts) {
    const seenTypes = new Set();
    const results = [];
    for (let i = 0; i < handTiles.length; i++) {
      const tile = handTiles[i];
      if (seenTypes.has(tile.type)) continue;
      seenTypes.add(tile.type);
      const rest = handTiles.filter(function (t) { return t.id !== tile.id; });
      const uk = MJ.calcUkeire(rest, openMelds, visibleCounts);
      results.push({
        tile,
        type: tile.type,
        shanten: uk.shanten,
        waits: uk.waits,
        ukeire: uk.totalRem
      });
    }
    results.sort(function (a, b) {
      if (a.shanten !== b.shanten) return a.shanten - b.shanten;
      return b.ukeire - a.ukeire;
    });
    return results;
  };

  // ---------------- 和了形の全分解 ----------------
  function decomposeStandard(counts, needMentsu) {
    const solutions = [];
    const c = counts.slice();

    function extractMentsu(idx, melds) {
      while (idx < 34 && c[idx] === 0) idx++;
      if (idx >= 34) {
        if (melds.length === needMentsu) solutions.push(melds.slice());
        return;
      }
      if (c[idx] >= 3) {
        c[idx] -= 3;
        melds.push({ kind: "koutsu", type: idx, open: false });
        extractMentsu(idx, melds);
        melds.pop();
        c[idx] += 3;
      }
      if (idx < 27 && idx % 9 <= 6 && c[idx + 1] > 0 && c[idx + 2] > 0) {
        c[idx]--;
        c[idx + 1]--;
        c[idx + 2]--;
        melds.push({ kind: "shuntsu", type: idx, open: false });
        extractMentsu(idx, melds);
        melds.pop();
        c[idx]++;
        c[idx + 1]++;
        c[idx + 2]++;
      }
    }

    const allForms = [];
    for (let p = 0; p < 34; p++) {
      if (c[p] >= 2) {
        c[p] -= 2;
        solutions.length = 0;
        extractMentsu(0, []);
        for (let i = 0; i < solutions.length; i++) {
          allForms.push({ jantou: p, closedMelds: solutions[i] });
        }
        c[p] += 2;
      }
    }
    return allForms;
  }

  function isKokushiWin(counts, openMeldCount) {
    if (openMeldCount > 0) return false;
    let pairs = 0;
    for (let i = 0; i < YAOCHU_TYPES.length; i++) {
      const cnt = counts[YAOCHU_TYPES[i]];
      if (cnt === 0) return false;
      if (cnt === 2) pairs++;
    }
    return pairs === 1;
  }

  function isChiitoiWin(counts, openMeldCount) {
    if (openMeldCount > 0) return false;
    let pairs = 0;
    for (let i = 0; i < 34; i++) {
      if (counts[i] === 2) pairs++;
      else if (counts[i] !== 0) return false;
    }
    return pairs === 7;
  }

  function countDora(allTiles, doraIndicators, uraIndicators, isRiichi) {
    let normalDora = 0;
    let redDora = 0;
    let uraDora = 0;
    const doraTypes = doraIndicators.map(function (t) { return MJ.nextDoraType(t.type); });
    const uraTypes = isRiichi && uraIndicators ? uraIndicators.map(function (t) { return MJ.nextDoraType(t.type); }) : [];

    for (let i = 0; i < allTiles.length; i++) {
      const tile = allTiles[i];
      if (tile.isRed) redDora++;
      for (let d = 0; d < doraTypes.length; d++) {
        if (tile.type === doraTypes[d]) normalDora++;
      }
      for (let u = 0; u < uraTypes.length; u++) {
        if (tile.type === uraTypes[u]) uraDora++;
      }
    }
    return { normalDora, redDora, uraDora };
  }

  function roundUp100(n) {
    return Math.ceil(n / 100) * 100;
  }

  function calcLimitPoints(han, fu, isYakuman, yakumanCount, rules) {
    if (isYakuman) {
      return { base: 8000 * (yakumanCount || 1), label: yakumanCount > 1 ? "ダブル役満" : "役満" };
    }
    if (han >= 13) return { base: 8000, label: "数え役満" };
    if (han >= 11) return { base: 6000, label: "三倍満" };
    if (han >= 8) return { base: 4000, label: "倍満" };
    if (han >= 6) return { base: 3000, label: "跳満" };
    if (han >= 5) return { base: 2000, label: "満貫" };
    const rawBase = fu * Math.pow(2, han + 2);
    if (rawBase >= 2000) return { base: 2000, label: "満貫" };
    // 切り上げ満貫（30符4翻・60符3翻＝基本点1920を満貫扱い）
    if (rules && rules.kiriageMangan && rawBase >= 1920) {
      return { base: 2000, label: "満貫（切り上げ）" };
    }
    return { base: rawBase, label: "" };
  }

  // ctx: { handTiles, melds, winTile, isTsumo, isRiichi, isDoubleRiichi, isIppatsu, isHaitei, isRinshan, isChankan, isTenhou, isChiihou, seatWind, roundWind, doraIndicators, uraIndicators, isDealer, rules }
  MJ.evaluateWin = function (ctx) {
    const rules = ctx.rules || {};
    const allowIppatsuUra = rules.ippatsuUra !== false;
    const allowKuitan = rules.kuitan !== false;
    const allowAtozuke = rules.atozuke !== false;

    const openMelds = ctx.melds || [];
    const isMenzen = openMelds.every(function (m) { return m.kind === "ankan"; });
    const closedCounts = MJ.countsFromTiles(ctx.handTiles);
    const allTiles = ctx.handTiles.slice();
    for (let i = 0; i < openMelds.length; i++) {
      for (let j = 0; j < openMelds[i].tiles.length; j++) {
        allTiles.push(openMelds[i].tiles[j]);
      }
    }
    const allCounts = MJ.countsFromTiles(allTiles);
    const dora = countDora(
      allTiles,
      ctx.doraIndicators || [],
      allowIppatsuUra ? (ctx.uraIndicators || []) : [],
      ctx.isRiichi && allowIppatsuUra
    );

    // 共通役（状況役）
    function addSituationalYaku(list) {
      if (ctx.isDoubleRiichi) list.push({ name: "ダブル立直", han: 2 });
      else if (ctx.isRiichi) list.push({ name: "立直（リーチ）", han: 1 });
      if (ctx.isIppatsu && allowIppatsuUra) list.push({ name: "一発", han: 1 });
      if (ctx.isTsumo && isMenzen) list.push({ name: "門前清自摸和", han: 1 });
      if (ctx.isHaitei) list.push({ name: ctx.isTsumo ? "海底撈月" : "河底撈魚", han: 1 });
      if (ctx.isRinshan) list.push({ name: "嶺上開花", han: 1 });
      if (ctx.isChankan) list.push({ name: "槍槓", han: 1 });
    }

    function addSuitAndSimpleYaku(list) {
      // 断么九（喰いタン設定を反映）
      if (isMenzen || allowKuitan) {
        let allSimple = true;
        for (let i = 0; i < 34; i++) {
          if (allCounts[i] > 0 && MJ.isYaochu(i)) { allSimple = false; break; }
        }
        if (allSimple) list.push({ name: "断么九（タンヤオ）", han: 1 });
      }

      // 混一色・清一色
      const suitsUsed = new Set();
      let hasHonor = false;
      for (let i = 0; i < 34; i++) {
        if (allCounts[i] > 0) {
          if (i >= 27) hasHonor = true;
          else suitsUsed.add(MJ.tileSuit(i));
        }
      }
      if (suitsUsed.size === 1 && !hasHonor) {
        list.push({ name: "清一色", han: isMenzen ? 6 : 5 });
      } else if (suitsUsed.size === 1 && hasHonor) {
        list.push({ name: "混一色", han: isMenzen ? 3 : 2 });
      }
    }

    function finalizeResult(yakuList, fu, isYakuman, yakumanCount) {
      const yakuHan = yakuList.reduce(function (acc, y) { return acc + y.han; }, 0);
      if (yakuHan === 0 && !isYakuman) return null; // 役なしは和了不可

      const finalYaku = yakuList.slice();
      if (!isYakuman) {
        if (dora.normalDora > 0) finalYaku.push({ name: "ドラ", han: dora.normalDora });
        if (dora.redDora > 0) finalYaku.push({ name: "赤ドラ", han: dora.redDora });
        if (dora.uraDora > 0) finalYaku.push({ name: "裏ドラ", han: dora.uraDora });
      }
      const totalHan = isYakuman ? 13 * yakumanCount : finalYaku.reduce(function (acc, y) { return acc + y.han; }, 0);
      const lim = calcLimitPoints(totalHan, fu, isYakuman, yakumanCount, rules);

      let totalPoints = 0;
      let dealerPay = 0;
      let nonDealerPay = 0;
      if (ctx.isTsumo) {
        if (ctx.isDealer) {
          nonDealerPay = roundUp100(lim.base * 2);
          totalPoints = nonDealerPay * 3;
        } else {
          dealerPay = roundUp100(lim.base * 2);
          nonDealerPay = roundUp100(lim.base);
          totalPoints = dealerPay + nonDealerPay * 2;
        }
      } else {
        totalPoints = roundUp100(lim.base * (ctx.isDealer ? 6 : 4));
      }

      return {
        yaku: finalYaku,
        han: totalHan,
        fu: isYakuman ? 0 : fu,
        limitLabel: lim.label,
        isYakuman: Boolean(isYakuman),
        base: lim.base,
        totalPoints,
        dealerPay,
        nonDealerPay
      };
    }

    let bestRes = null;
    function consider(res) {
      if (!res) return;
      if (!bestRes || res.totalPoints > bestRes.totalPoints || (res.totalPoints === bestRes.totalPoints && res.han > bestRes.han)) {
        bestRes = res;
      }
    }

    // 1. 国士無双チェック
    if (isKokushiWin(closedCounts, openMelds.length)) {
      const kList = [{ name: "国士無双", han: 13 }];
      if (ctx.isTenhou) kList.push({ name: "天和", han: 13 });
      else if (ctx.isChiihou) kList.push({ name: "地和", han: 13 });
      consider(finalizeResult(kList, 0, true, kList.length));
    }

    // 2. 七対子チェック
    if (isChiitoiWin(closedCounts, openMelds.length)) {
      let allHonor7 = true;
      for (let i = 0; i < 34; i++) if (allCounts[i] > 0 && !MJ.isHonor(i)) { allHonor7 = false; break; }
      const y7Yakuman = [];
      if (allHonor7) y7Yakuman.push({ name: "字一色", han: 13 });
      if (ctx.isTenhou) y7Yakuman.push({ name: "天和", han: 13 });
      else if (ctx.isChiihou) y7Yakuman.push({ name: "地和", han: 13 });
      if (y7Yakuman.length > 0) {
        consider(finalizeResult(y7Yakuman, 0, true, y7Yakuman.length));
      } else {
        const yaku = [{ name: "七対子", han: 2 }];
        addSituationalYaku(yaku);
        addSuitAndSimpleYaku(yaku);
        let allYaochu = true;
        for (let i = 0; i < 34; i++) if (allCounts[i] > 0 && !MJ.isYaochu(i)) { allYaochu = false; break; }
        if (allYaochu) yaku.push({ name: "混老頭", han: 2 });
        consider(finalizeResult(yaku, 25, false, 0));
      }
    }

    // 3. 一般手（4面子1雀頭）
    const forms = decomposeStandard(closedCounts, 4 - openMelds.length);
    for (let fIdx = 0; fIdx < forms.length; fIdx++) {
      const form = forms[fIdx];
      const allMelds = form.closedMelds.map(function (m) {
        return { kind: m.kind, type: m.type, open: false, isKan: false };
      });
      for (let m = 0; m < openMelds.length; m++) {
        const om = openMelds[m];
        allMelds.push({
          kind: om.kind === "chi" ? "shuntsu" : "koutsu",
          type: om.baseType,
          open: om.kind !== "ankan",
          isKan: om.kind === "ankan" || om.kind === "daiminkan" || om.kind === "kakan"
        });
      }

      // 役満チェック
      const yakumanList = [];
      if (ctx.isTenhou) yakumanList.push({ name: "天和", han: 13 });
      else if (ctx.isChiihou) yakumanList.push({ name: "地和", han: 13 });
      let allHonor = true;
      let allTerminal = true;
      let allGreen = true;
      for (let i = 0; i < 34; i++) {
        if (allCounts[i] > 0) {
          if (!MJ.isHonor(i)) allHonor = false;
          if (!MJ.isTerminal(i)) allTerminal = false;
          if (!GREEN_TYPES.has(i)) allGreen = false;
        }
      }
      if (allHonor) yakumanList.push({ name: "字一色", han: 13 });
      if (allTerminal) yakumanList.push({ name: "清老頭", han: 13 });
      if (allGreen) yakumanList.push({ name: "緑一色", han: 13 });

      const dragonKoutsu = allMelds.filter(function (m) { return m.kind === "koutsu" && m.type >= 31; }).length;
      if (dragonKoutsu === 3) yakumanList.push({ name: "大三元", han: 13 });

      const windKoutsu = allMelds.filter(function (m) { return m.kind === "koutsu" && m.type >= 27 && m.type <= 30; }).length;
      if (windKoutsu === 4) yakumanList.push({ name: "大四喜", han: 13 });
      else if (windKoutsu === 3 && form.jantou >= 27 && form.jantou <= 30) yakumanList.push({ name: "小四喜", han: 13 });

      const kanCountInHand = allMelds.filter(function (m) { return m.isKan; }).length;
      if (kanCountInHand === 4) yakumanList.push({ name: "四槓子", han: 13 });

      // 九蓮宝燈（門前・同一数牌で 1112345678999 + 任意1枚）
      if (isMenzen) {
        for (let s = 0; s < 3; s++) {
          const base = s * 9;
          let otherCount = 0;
          for (let i = 0; i < 34; i++) {
            if (i < base || i >= base + 9) otherCount += allCounts[i];
          }
          if (otherCount === 0) {
            const req = [3, 1, 1, 1, 1, 1, 1, 1, 3];
            let okChuuren = true;
            for (let n = 0; n < 9; n++) {
              if (allCounts[base + n] < req[n]) { okChuuren = false; break; }
            }
            if (okChuuren) {
              yakumanList.push({ name: "九蓮宝燈", han: 13 });
            }
          }
        }
      }

      const closedKoutsuCount = allMelds.filter(function (m) {
        if (m.kind !== "koutsu" || m.open) return false;
        if (!ctx.isTsumo && m.type === ctx.winTile.type) {
          // ロン和了で刻子が完成した場合は明刻扱い（単騎待ち以外）
          if (form.jantou !== ctx.winTile.type) return false;
        }
        return true;
      }).length;
      if (closedKoutsuCount === 4) yakumanList.push({ name: "四暗刻", han: 13 });

      if (yakumanList.length > 0) {
        consider(finalizeResult(yakumanList, 0, true, yakumanList.length));
        continue;
      }

      // 通常役判定
      const yaku = [];
      addSituationalYaku(yaku);
      addSuitAndSimpleYaku(yaku);

      const shuntsuList = allMelds.filter(function (m) { return m.kind === "shuntsu"; });
      const koutsuList = allMelds.filter(function (m) { return m.kind === "koutsu"; });

      // 役牌（白・發・中・自風・場風）
      for (let k = 0; k < koutsuList.length; k++) {
        const t = koutsuList[k].type;
        if (t === 31) yaku.push({ name: "役牌：白", han: 1 });
        if (t === 32) yaku.push({ name: "役牌：發", han: 1 });
        if (t === 33) yaku.push({ name: "役牌：中", han: 1 });
        if (t === ctx.seatWind) yaku.push({ name: "自風：" + MJ.tileName(t), han: 1 });
        if (t === ctx.roundWind) yaku.push({ name: "場風：" + MJ.tileName(t), han: 1 });
      }

      // 平和（門前・4順子・雀頭が役牌でない・両面待ち）
      let isPinfu = false;
      if (isMenzen && shuntsuList.length === 4) {
        const jp = form.jantou;
        const jIsYakuhai = jp >= 31 || jp === ctx.seatWind || jp === ctx.roundWind;
        if (!jIsYakuhai) {
          const wt = ctx.winTile.type;
          const hasRyanmen = shuntsuList.some(function (s) {
            const n = s.type % 9;
            return (wt === s.type && n <= 5) || (wt === s.type + 2 && n >= 1);
          });
          if (hasRyanmen) {
            isPinfu = true;
            yaku.push({ name: "平和（ピンフ）", han: 1 });
          }
        }
      }

      // 一盃口・二盃口（門前）
      if (isMenzen && shuntsuList.length >= 2) {
        const sMap = {};
        for (let i = 0; i < shuntsuList.length; i++) {
          sMap[shuntsuList[i].type] = (sMap[shuntsuList[i].type] || 0) + 1;
        }
        let dupPairs = 0;
        for (const k in sMap) dupPairs += Math.floor(sMap[k] / 2);
        if (dupPairs === 2) yaku.push({ name: "二盃口", han: 3 });
        else if (dupPairs === 1) yaku.push({ name: "一盃口", han: 1 });
      }

      // 対々和
      if (koutsuList.length === 4) {
        yaku.push({ name: "対々和", han: 2 });
      }

      // 三暗刻
      if (closedKoutsuCount === 3) {
        yaku.push({ name: "三暗刻", han: 2 });
      }

      // 三色同刻（萬子・筒子・索子で同じ数字の刻子3組）
      if (koutsuList.length >= 3) {
        for (let n = 0; n <= 8; n++) {
          const hasM = koutsuList.some(function (k) { return k.type === n; });
          const hasP = koutsuList.some(function (k) { return k.type === 9 + n; });
          const hasS = koutsuList.some(function (k) { return k.type === 18 + n; });
          if (hasM && hasP && hasS) {
            yaku.push({ name: "三色同刻", han: 2 });
            break;
          }
        }
      }

      // 三槓子（カン3回）
      if (kanCountInHand === 3) {
        yaku.push({ name: "三槓子", han: 2 });
      }

      // 小三元
      if (dragonKoutsu === 2 && form.jantou >= 31) {
        yaku.push({ name: "小三元", han: 2 });
      }

      // 三色同順
      if (shuntsuList.length >= 3) {
        for (let n = 0; n <= 6; n++) {
          const hasM = shuntsuList.some(function (s) { return s.type === n; });
          const hasP = shuntsuList.some(function (s) { return s.type === 9 + n; });
          const hasS = shuntsuList.some(function (s) { return s.type === 18 + n; });
          if (hasM && hasP && hasS) {
            yaku.push({ name: "三色同順", han: isMenzen ? 2 : 1 });
            break;
          }
        }
      }

      // 一気通貫
      if (shuntsuList.length >= 3) {
        for (let suit = 0; suit < 3; suit++) {
          const base = suit * 9;
          const h1 = shuntsuList.some(function (s) { return s.type === base; });
          const h4 = shuntsuList.some(function (s) { return s.type === base + 3; });
          const h7 = shuntsuList.some(function (s) { return s.type === base + 6; });
          if (h1 && h4 && h7) {
            yaku.push({ name: "一気通貫", han: isMenzen ? 2 : 1 });
            break;
          }
        }
      }

      // 混老頭 / 純全帯么九 / 混全帯么九
      let allYaochuTiles = true;
      for (let i = 0; i < 34; i++) if (allCounts[i] > 0 && !MJ.isYaochu(i)) { allYaochuTiles = false; break; }
      if (allYaochuTiles) {
        yaku.push({ name: "混老頭", han: 2 });
      } else {
        const jIsYaochu = MJ.isYaochu(form.jantou);
        const jIsTerm = MJ.isTerminal(form.jantou);
        const allMeldYaochu = allMelds.every(function (m) {
          if (m.kind === "koutsu") return MJ.isYaochu(m.type);
          const n = m.type % 9;
          return n === 0 || n === 6;
        });
        const allMeldTerm = allMelds.every(function (m) {
          if (m.kind === "koutsu") return MJ.isTerminal(m.type);
          const n = m.type % 9;
          return n === 0 || n === 6;
        });
        if (jIsTerm && allMeldTerm && shuntsuList.length > 0) {
          yaku.push({ name: "純全帯么九（ジュンチャン）", han: isMenzen ? 3 : 2 });
        } else if (jIsYaochu && allMeldYaochu && shuntsuList.length > 0) {
          yaku.push({ name: "混全帯么九（チャンタ）", han: isMenzen ? 2 : 1 });
        }
      }

      // 符計算
      let fu = 20;
      if (isPinfu && ctx.isTsumo) {
        fu = 20;
      } else if (isPinfu && !ctx.isTsumo) {
        fu = 30;
      } else {
        if (!ctx.isTsumo && isMenzen) fu += 10;
        if (ctx.isTsumo) fu += 2;
        if (form.jantou >= 31 || form.jantou === ctx.seatWind || form.jantou === ctx.roundWind) fu += 2;
        for (let k = 0; k < koutsuList.length; k++) {
          const km = koutsuList[k];
          let pts = MJ.isYaochu(km.type) ? 4 : 2;
          if (!km.open) pts *= 2;
          if (km.isKan) pts *= 4;
          fu += pts;
        }
        // 単騎・嵌張・辺張待ちの2符
        if (form.jantou === ctx.winTile.type) fu += 2;
        fu = Math.ceil(fu / 10) * 10;
        if (fu < 30 && !isMenzen) fu = 30;
      }

      consider(finalizeResult(yaku, fu, false, 0));
    }

    // 完全先付けチェック（後付けなしルール時：副露手で「別の待ち牌だと役なしになる形」は和了不可）
    if (bestRes && !isMenzen && !allowAtozuke && !ctx._skipAtozukeCheck) {
      const handNoWin = ctx.handTiles.slice();
      const wIdx = handNoWin.findIndex(function (t) { return ctx.winTile && t.id === ctx.winTile.id; });
      if (wIdx >= 0) handNoWin.splice(wIdx, 1);
      else {
        const wTypeIdx = handNoWin.findIndex(function (t) { return ctx.winTile && t.type === ctx.winTile.type; });
        if (wTypeIdx >= 0) handNoWin.splice(wTypeIdx, 1);
      }
      const allWaits = MJ.getWinningWaits(handNoWin, openMelds.length);
      for (let wi = 0; wi < allWaits.length; wi++) {
        const wt = allWaits[wi];
        if (ctx.winTile && wt === ctx.winTile.type) continue;
        const fakeTile = { id: -9999 - wi, type: wt, isRed: false };
        const altRes = MJ.evaluateWin(Object.assign({}, ctx, {
          handTiles: handNoWin.concat([fakeTile]),
          winTile: fakeTile,
          isHaitei: false,
          isRinshan: false,
          isChankan: false,
          _skipAtozukeCheck: true
        }));
        if (!altRes) {
          return null; // 別待ちで役なし＝後付け和了のため不成立
        }
      }
    }

    return bestRes;
  };

  // ---------------- フリテン判定 ----------------
  MJ.isFuriten = function (player) {
    const waits = MJ.getWinningWaits(player.hand, player.melds.length);
    if (waits.length === 0) return false;
    const waitSet = new Set(waits);
    // 捨て牌フリテン
    for (let i = 0; i < player.discards.length; i++) {
      if (waitSet.has(player.discards[i].tile.type)) return true;
    }
    // 同巡・リーチ後フリテン
    if (player.tempFuriten || player.riichiFuriten) return true;
    return false;
  };

  // ---------------- リーチ可能な打牌候補 ----------------
  MJ.getRiichiDiscardIds = function (player) {
    if (player.isRiichi) return [];
    const isMenzen = player.melds.every(function (m) { return m.kind === "ankan"; });
    if (!isMenzen) return [];
    if (player.score < 1000) return [];
    const ids = [];
    for (let i = 0; i < player.hand.length; i++) {
      const t = player.hand[i];
      const rest = player.hand.filter(function (x) { return x.id !== t.id; });
      if (MJ.calcShanten(MJ.countsFromTiles(rest), player.melds.length) === 0) {
        ids.push(t.id);
      }
    }
    return ids;
  };

  // ---------------- 暗槓・加槓の候補 ----------------
  MJ.getSelfKanOptions = function (player) {
    if (player.isRiichi) return [];
    const opts = [];
    const counts = MJ.countsFromTiles(player.hand);
    for (let t = 0; t < 34; t++) {
      if (counts[t] === 4) {
        opts.push({ kind: "ankan", type: t });
      }
    }
    for (let m = 0; m < player.melds.length; m++) {
      if (player.melds[m].kind === "pon" && counts[player.melds[m].baseType] >= 1) {
        opts.push({ kind: "kakan", type: player.melds[m].baseType, meldIdx: m });
      }
    }
    return opts;
  };

  // ---------------- 他家打牌に対する鳴き・ロン候補 ----------------
  MJ.getCallOptions = function (player, playerIdx, discardedTile, fromIdx, state) {
    const opts = { ron: null, pon: null, kan: null, chi: [] };

    // 1. ロン判定
    if (!MJ.isFuriten(player)) {
      const testHand = player.hand.concat([discardedTile]);
      if (MJ.calcShanten(MJ.countsFromTiles(testHand), player.melds.length) === -1) {
        const res = MJ.evaluateWin({
          handTiles: testHand,
          melds: player.melds,
          winTile: discardedTile,
          isTsumo: false,
          isRiichi: player.isRiichi,
          isDoubleRiichi: player.isDoubleRiichi,
          isIppatsu: player.ippatsuEligible,
          isHaitei: state.wall.length === 0,
          isRinshan: false,
          seatWind: player.seatWind,
          roundWind: state.roundWind,
          doraIndicators: state.doraIndicators,
          uraIndicators: state.uraIndicators,
          isDealer: player.isDealer,
          rules: state.rules
        });
        if (res) opts.ron = res;
      }
    }

    // 残り山牌が0枚（河底）またはリーチ中は鳴き不可
    if (player.isRiichi || state.wall.length === 0) return opts;

    const sameTiles = player.hand.filter(function (t) { return t.type === discardedTile.type; });
    if (sameTiles.length >= 2) {
      opts.pon = sameTiles.slice(0, 2);
    }
    if (sameTiles.length === 3 && state.kanCount < 4) {
      opts.kan = sameTiles.slice(0, 3);
    }

    // チーは上家（fromIdx === (playerIdx + 3) % 4）からのみ
    if (fromIdx === (playerIdx + 3) % 4 && discardedTile.type < 27) {
      const t = discardedTile.type;
      const n = t % 9;
      const findOne = function (tp) {
        return player.hand.find(function (x) { return x.type === tp; }) || null;
      };
      const patterns = [];
      if (n >= 2) patterns.push([t - 2, t - 1]);
      if (n >= 1 && n <= 7) patterns.push([t - 1, t + 1]);
      if (n <= 6) patterns.push([t + 1, t + 2]);
      for (let i = 0; i < patterns.length; i++) {
        const a = findOne(patterns[i][0]);
        const b = findOne(patterns[i][1]);
        if (a && b) {
          opts.chi.push({ tiles: [a, b], baseType: Math.min(t, patterns[i][0], patterns[i][1]) });
        }
      }
    }

    return opts;
  };
})();
