/**
 * 4段階AI思考ルーチン（初心者・大学の友達・10年経験者・プロ）＆ アシスタント打牌アドバイスエンジン
 * ※ 配牌やツモは完全ランダム（完全公正）。強さの差は思考ルーチンのみで表現する。
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  MJ.AI_LEVELS = {
    beginner: {
      id: "beginner",
      label: "初心者",
      badge: "🔰 初心者",
      desc: "基本ルールを覚えたて。孤立牌・鳴きの役確認・リーチへの守備がまだ甘め。",
      defaultNames: ["ゆい", "けんた", "さくら"],
      thinkMs: [550, 950]
    },
    friend: {
      id: "friend",
      label: "大学の友達",
      badge: "🎓 大学の友達",
      desc: "5ブロックと両面を意識してテンパイを狙い、役牌やタンヤオで楽しく鳴くバランス型。",
      defaultNames: ["たかし", "りょう", "みほ"],
      thinkMs: [450, 820]
    },
    veteran: {
      id: "veteran",
      label: "10年経験者",
      badge: "🔥 10年経験者",
      desc: "両面効率・鳴き役確認・親リーチ警戒・現物/スジ/壁守備と安牌確保を実践する堅実派。",
      defaultNames: ["佐藤さん", "高橋さん", "渡辺さん"],
      thinkMs: [500, 880]
    },
    pro: {
      id: "pro",
      label: "プロ",
      badge: "👑 プロ",
      desc: "5ブロック・安牌抱え・役牌絞り＆先切り・ダマ判断・手出し読み・オーラス順位条件まで徹底するプロ思考。",
      defaultNames: ["鳳凰 誠", "雀聖 玲奈", "玄人 源三"],
      thinkMs: [580, 960]
    },
    janki: {
      id: "janki",
      label: "AI雀鬼やまちゃん",
      badge: "👹 雀鬼（最強）",
      desc: "配牌操作ゼロの完全公正ルールで2手先読み・壁/ワンチャンス鉄壁守備・悪魔のダマテン・徹底した絞りを駆使する最強ボス。",
      defaultNames: ["AI雀鬼やまちゃん", "AI雀鬼やまちゃん", "AI雀鬼やまちゃん"],
      thinkMs: [620, 1020]
    }
  };

  // ---------------- 点数状況・順位・オーラス条件の判定 ----------------
  MJ.getScoreSituation = function (player, playerIdx, state) {
    const scores = (state.players || []).map(function (p, i) { return { idx: i, score: p.score || 25000 }; });
    scores.sort(function (a, b) { return b.score - a.score; });
    const rank = Math.max(1, scores.findIndex(function (x) { return x.idx === playerIdx; }) + 1);
    const topScore = scores[0] ? scores[0].score : 25000;
    const myScore = player.score || 25000;
    const secondScore = scores[1] ? scores[1].score : 25000;
    const gapToTop = Math.max(0, topScore - myScore);
    const gapToBelow = rank === 1 ? Math.max(0, myScore - secondScore) : 0;
    const isSouth = state.roundWind >= 28;
    const isAllLast =
      state.gameType === "ikkyoku" ||
      (state.gameType === "hanchan" && state.roundWind >= 28 && state.roundIndex >= 3) ||
      (state.gameType !== "hanchan" && state.roundIndex >= 3);
    const isTopLead = rank === 1 && (gapToBelow >= 4000 || isAllLast);
    const isLastPlace = rank === 4 || (isAllLast && rank >= 3 && gapToTop >= 5000);
    return {
      rank: rank,
      isSouth: isSouth,
      isAllLast: isAllLast,
      gapToTop: gapToTop,
      gapToBelow: gapToBelow,
      isTopLead: isTopLead,
      isLastPlace: isLastPlace,
      protectLead: isTopLead && (isSouth || isAllLast || gapToBelow >= 7000),
      needBigHand: isLastPlace && (isSouth || isAllLast || gapToTop >= 9000)
    };
  };

  // ---------------- 危険度評価（現物・スジ・壁・字牌） ----------------
  MJ.calcTileDangerAgainst = function (tileType, oppPlayer, visibleCounts) {
    // 1. 現物（その相手の捨て牌にある、またはリーチ後の他家捨て牌）
    for (let i = 0; i < oppPlayer.discards.length; i++) {
      if (oppPlayer.discards[i].tile.type === tileType) return 0;
    }
    if (oppPlayer.safeTypes && oppPlayer.safeTypes.has(tileType)) {
      return 0;
    }

    // 2. 字牌：見え枚数が多いほど安全（3枚見えは超安全）
    if (tileType >= 27) {
      const seen = visibleCounts[tileType] || 0;
      if (seen >= 3) return 8;
      if (seen === 2) return 22;
      if (seen === 1) return 38;
      return 52;
    }

    // 3. 数牌：スジ・ノーチャンス（壁）・端牌
    const suitBase = Math.floor(tileType / 9) * 9;
    const n = tileType % 9; // 0..8 (1..9)
    const oppGenbutsu = new Set();
    for (let i = 0; i < oppPlayer.discards.length; i++) {
      oppGenbutsu.add(oppPlayer.discards[i].tile.type);
    }
    if (oppPlayer.safeTypes) {
      oppPlayer.safeTypes.forEach(function (t) { oppGenbutsu.add(t); });
    }

    // 基本危険度（真ん中ほど高い）
    const baseByNum = [42, 56, 68, 76, 80, 76, 68, 56, 42];
    let danger = baseByNum[n];

    // スジ判定
    if (n <= 2 && oppGenbutsu.has(suitBase + n + 3)) {
      danger -= n === 0 ? 24 : 18;
    } else if (n >= 6 && oppGenbutsu.has(suitBase + n - 3)) {
      danger -= n === 8 ? 24 : 18;
    } else if (n >= 3 && n <= 5) {
      const sL = oppGenbutsu.has(suitBase + n - 3);
      const sR = oppGenbutsu.has(suitBase + n + 3);
      if (sL && sR) danger -= 36;
      else if (sL || sR) danger -= 10;
    }

    // ノーチャンス（壁：4枚見え）
    if (n === 0 && visibleCounts[suitBase + 1] >= 4) danger = Math.min(danger, 14);
    if (n === 8 && visibleCounts[suitBase + 7] >= 4) danger = Math.min(danger, 14);
    if (n === 1 && visibleCounts[suitBase + 2] >= 4) danger = Math.min(danger, 18);
    if (n === 7 && visibleCounts[suitBase + 6] >= 4) danger = Math.min(danger, 18);

    // 3枚見えワンチャンス軽減
    if (n === 0 && visibleCounts[suitBase + 1] === 3) danger -= 10;
    if (n === 8 && visibleCounts[suitBase + 7] === 3) danger -= 10;

    return Math.max(4, Math.min(95, danger));
  };

  MJ.calcMaxDanger = function (tileType, state, selfIdx, visibleCounts) {
    let maxD = 0;
    let riichiCount = 0;
    let dealerRiichi = false;
    for (let p = 0; p < 4; p++) {
      if (p === selfIdx) continue;
      const opp = state.players[p];
      if (opp.isRiichi) {
        riichiCount++;
        if (opp.isDealer) dealerRiichi = true;
        let d = MJ.calcTileDangerAgainst(tileType, opp, visibleCounts);
        // 親リーチは放銃時の失点が1.5倍のため実効危険度を加味
        if (opp.isDealer && d > 0) d = Math.min(98, d + 8);
        if (d > maxD) maxD = d;
      } else if (opp.melds.length >= 2) {
        // 2副露以上かつ直近で手出しが入っている相手はテンパイ警戒度を上げる
        const recent = (opp.discards || []).slice(-3);
        const tedashiCnt = recent.filter(function (x) { return !x.isTsumogiri; }).length;
        const mult = opp.isDealer ? 0.62 : (tedashiCnt >= 2 ? 0.56 : 0.45);
        const d = MJ.calcTileDangerAgainst(tileType, opp, visibleCounts) * mult;
        if (d > maxD) maxD = d;
      }
    }
    return { danger: Math.round(maxD), riichiCount: riichiCount, dealerRiichi: dealerRiichi };
  };

  function getDoraTypeSet(state) {
    const s = new Set();
    for (let i = 0; i < state.doraIndicators.length; i++) {
      s.add(MJ.nextDoraType(state.doraIndicators[i].type));
    }
    return s;
  }

  // 手牌の価値・狙いやすさ評価（ドラ・役牌・タンヤオ・一色傾向）
  function calcHandPotential(handTiles, melds, player, state, doraSet) {
    let score = 0;
    const all = handTiles.slice();
    for (let i = 0; i < melds.length; i++) {
      for (let j = 0; j < melds[i].tiles.length; j++) all.push(melds[i].tiles[j]);
    }
    const counts = MJ.countsFromTiles(all);

    // ドラ枚数
    for (let i = 0; i < all.length; i++) {
      if (all[i].isRed) score += 14;
      if (doraSet.has(all[i].type)) score += 14;
    }

    // 役牌の対子・刻子（自風・場風・三元牌は最重要の役種）
    const yakuhai = [31, 32, 33, player.seatWind, state.roundWind];
    const seenYh = new Set();
    for (let i = 0; i < yakuhai.length; i++) {
      const t = yakuhai[i];
      if (seenYh.has(t)) continue;
      seenYh.add(t);
      if (counts[t] >= 3) score += 42;
      else if (counts[t] === 2) score += 24;
    }

    // タンヤオ傾向
    let yaochuCount = 0;
    for (let i = 0; i < all.length; i++) if (MJ.isYaochu(all[i].type)) yaochuCount++;
    if (yaochuCount === 0) score += 14;
    else if (yaochuCount <= 2) score += 5;

    // 混一色・清一色傾向
    const suitCounts = [0, 0, 0];
    let honors = 0;
    for (let i = 0; i < all.length; i++) {
      const t = all[i].type;
      if (t >= 27) honors++;
      else suitCounts[MJ.tileSuit(t)]++;
    }
    const maxSuit = Math.max(suitCounts[0], suitCounts[1], suitCounts[2]);
    if (maxSuit + honors >= 11) score += 16;
    if (maxSuit >= 11) score += 12;

    // 5ブロック＆ターツ品質評価（両面 8枚 ＞ 嵌張 4枚 ＞ 辺張 4枚）＋中張牌の連結度
    const cHand = MJ.countsFromTiles(handTiles);
    let ryanmenCnt = 0;
    let kanchanCnt = 0;
    let penchanCnt = 0;
    let blockEst = melds.length;
    for (let s = 0; s < 3; s++) {
      const b = s * 9;
      for (let n = 0; n < 9; n++) {
        const cnt = cHand[b + n];
        if (cnt >= 3) blockEst++;
        else if (cnt === 2) blockEst += 0.6;
        if (cnt > 0 && n <= 7 && cHand[b + n + 1] > 0) {
          if (n === 0 || n === 7) penchanCnt++;
          else ryanmenCnt++;
        } else if (cnt > 0 && n <= 6 && cHand[b + n + 2] > 0 && cHand[b + n + 1] === 0) {
          kanchanCnt++;
        }
      }
    }
    for (let h = 27; h < 34; h++) {
      if (cHand[h] >= 3) blockEst++;
      else if (cHand[h] === 2) blockEst += 0.65;
    }
    // 両面 ＞ 嵌張 ＞ 辺張 の明確な形価値
    score += ryanmenCnt * 5.2 + kanchanCnt * 2.2 + penchanCnt * 0.8;
    // 5ブロック超過（6ブロック以上で手牌が窮屈）を軽く抑制
    const totalBlocks = blockEst + (ryanmenCnt + kanchanCnt + penchanCnt) * 0.55;
    if (totalBlocks > 5.6) score -= (totalBlocks - 5.6) * 2.8;

    // 中張牌（3〜7）の柔軟性ボーナス
    for (let i = 0; i < handTiles.length; i++) {
      const t = handTiles[i].type;
      if (t < 27) {
        const n = t % 9;
        if (n >= 2 && n <= 6) score += 1.2;
        if (n <= 7 && counts[t + 1] > 0) score += 1.2;
      }
    }

    return score;
  }

  // 各打牌候補の総合スコア計算（プロ／経験者／アシスタント共通コア）
  MJ.scoreDiscardCandidates = function (player, playerIdx, state, levelId) {
    const visibleCounts = MJ.getVisibleCounts(state, playerIdx);
    const doraSet = getDoraTypeSet(state);
    let options = MJ.evaluateDiscardOptions(player.hand, player.melds.length, visibleCounts);
    // 喰い替えなしルール時：禁止牌を打牌候補から除外（他に切れる牌がある場合）
    if (player.kuikaeForbiddenTypes && player.kuikaeForbiddenTypes.size > 0 && !(state.rules && state.rules.kuikae)) {
      const legal = options.filter(function (o) { return !player.kuikaeForbiddenTypes.has(o.type); });
      if (legal.length > 0) options = legal;
    }
    const bestShanten = options.length > 0 ? options[0].shanten : 8;
    const anyRiichi = state.players.some(function (p, idx) { return idx !== playerIdx && p.isRiichi; });

    // 手牌＋副露の構造（対子・刻子・孤立字牌・孤立端牌・七対子／対々和／染め手／国士傾向）を事前解析
    const handCounts = MJ.countsFromTiles(player.hand);
    const allForStruct = player.hand.slice();
    let ponKanMeldCount = 0;
    let hasChiMeld = false;
    for (let mi = 0; mi < player.melds.length; mi++) {
      const md = player.melds[mi];
      if (md.kind === "chi") hasChiMeld = true;
      else ponKanMeldCount++;
      for (let mj = 0; mj < md.tiles.length; mj++) allForStruct.push(md.tiles[mj]);
    }
    const allCounts = MJ.countsFromTiles(allForStruct);

    let pairCount = 0;
    let tripletCount = 0;
    let hasSingleTile = false;
    let hasIsolatedHonorOrTerminal = false;
    let yaochuKinds = 0;
    const suitCounts = [0, 0, 0];
    let honorTotal = 0;
    for (let t = 0; t < 34; t++) {
      const c = handCounts[t];
      if (c === 1) hasSingleTile = true;
      if (c >= 2) pairCount++;
      if (c >= 3) tripletCount++;
      if (allCounts[t] > 0) {
        if (MJ.isYaochu(t)) yaochuKinds++;
        if (t >= 27) honorTotal += allCounts[t];
        else suitCounts[MJ.tileSuit(t)] += allCounts[t];
      }
      if (c === 0) continue;
      if (t >= 27) {
        if (c === 1) hasIsolatedHonorOrTerminal = true;
      } else {
        const n = t % 9;
        if (c === 1 && n === 0 && handCounts[t + 1] === 0 && handCounts[t + 2] === 0) hasIsolatedHonorOrTerminal = true;
        if (c === 1 && n === 8 && handCounts[t - 1] === 0 && handCounts[t - 2] === 0) hasIsolatedHonorOrTerminal = true;
      }
    }
    let totalAllPairs = 0;
    let totalAllTriplets = 0;
    for (let t = 0; t < 34; t++) {
      if (allCounts[t] >= 2) totalAllPairs++;
      if (allCounts[t] >= 3) totalAllTriplets++;
    }
    const isMenzen = player.melds.every(function (m) { return m.kind === "ankan"; });
    const isChiitoiLean = isMenzen && pairCount >= 4 && tripletCount <= 1;
    const isToitoiLean = !hasChiMeld && totalAllTriplets >= 2 && totalAllPairs >= 4;
    const isKokushiLean = isMenzen && player.discards.length === 0 && yaochuKinds >= 9;
    let dominantSuit = -1;
    for (let s = 0; s < 3; s++) {
      if (suitCounts[s] + honorTotal >= 10 && suitCounts[s] >= 7) dominantSuit = s;
    }

    // プロ／雀鬼／10年経験者の字牌理論用コンテキスト（①安牌抱え ②役牌の絞り／先切り ③高打点ルート）
    const isJanki = levelId === "janki";
    const proStrength = isJanki ? 1.35 : levelId === "pro" ? 1.0 : levelId === "veteran" ? 0.55 : 0;
    const oppTargetSuits = new Set();
    const oppSeatWinds = new Set();
    const dealerDiscTypes = new Set();
    let oppOpenThreat = false;
    for (let p = 0; p < 4; p++) {
      if (p === playerIdx) continue;
      const opp = state.players[p];
      if (!opp) continue;
      oppSeatWinds.add(opp.seatWind);
      if (opp.isDealer) {
        for (let di = 0; di < (opp.discards || []).length; di++) {
          dealerDiscTypes.add(opp.discards[di].tile.type);
        }
      }
      if ((opp.melds || []).length >= 1) oppOpenThreat = true;
      if (MJ.readOpponentTendency) {
        const rd = MJ.readOpponentTendency(opp, state);
        if (rd && (rd.yakuKey === "honitsu" || rd.yakuKey === "chinitsu" || rd.yakuKey === "toitoi")) {
          oppOpenThreat = true;
          if (rd.targetSuit >= 0) oppTargetSuits.add(rd.targetSuit);
        }
      }
    }
    const turnNum = (player.discards || []).length;
    let dragonKindsInHand = 0;
    for (let dt = 31; dt <= 33; dt++) {
      if (allCounts[dt] > 0) dragonKindsInHand++;
    }
    let safeHonorHoldersCount = 0;
    for (let ht = 27; ht < 34; ht++) {
      if (handCounts[ht] !== 1) continue;
      const seenOut = Math.max(0, (visibleCounts[ht] || 1) - 1);
      const isSelfYaku = ht >= 31 || ht === player.seatWind || ht === state.roundWind;
      if ((seenOut >= 1 && !isSelfYaku) || seenOut >= 2 || dealerDiscTypes.has(ht)) {
        safeHonorHoldersCount++;
      }
    }
    const isPracticeYakumanP0 = Boolean(playerIdx === 0 && state.yakumanPractice && state.yakumanTarget);
    const useProHonorTheory = proStrength > 0 && !anyRiichi && !isPracticeYakumanP0;
    const scoreSit = MJ.getScoreSituation(player, playerIdx, state);
    const anyDealerRiichi = state.players.some(function (p, idx) { return idx !== playerIdx && p.isRiichi && p.isDealer; });
    const bestUkeire = options.length > 0 ? options[0].ukeire : 0;
    const isGoodShape = bestUkeire >= 5;
    const isLateWall = (state.wall ? state.wall.length : 40) <= 16;

    // 押し引きモード判定（好形/愚形・高打点/安手・親リーチ警戒・トップ目/ラス目の点数状況）
    let defenseWeight = 0;
    if (anyRiichi) {
      if (levelId === "beginner") {
        defenseWeight = 0.08;
      } else if (levelId === "friend") {
        defenseWeight = bestShanten >= 2 ? 1.15 : bestShanten === 1 ? 0.42 : 0.1;
      } else if (levelId === "veteran") {
        const pot = calcHandPotential(player.hand, player.melds, player, state, doraSet);
        const highVal = pot >= 36;
        if (bestShanten >= 2) defenseWeight = 2.6;
        else if (bestShanten === 1) defenseWeight = highVal && isGoodShape ? 0.9 : 1.75;
        else defenseWeight = (isGoodShape || highVal) ? 0.25 : 0.95;
        if (anyDealerRiichi) defenseWeight *= 1.25;
        if (scoreSit.protectLead) defenseWeight *= 1.2;
        if (scoreSit.needBigHand) defenseWeight *= 0.8;
      } else {
        // pro / assistant：押し引きマトリクス完全準拠
        const pot = calcHandPotential(player.hand, player.melds, player, state, doraSet);
        const highValue = pot >= 38;
        if (bestShanten >= 2) {
          // 遠い手・安い手 → 徹底ベタオリ
          defenseWeight = 3.4;
        } else if (bestShanten === 1) {
          // 好形・高打点の1向聴 → 巡目（残山）と親リーチで押し引き判断
          if (highValue && isGoodShape && !isLateWall) defenseWeight = 0.85;
          else if (highValue) defenseWeight = 1.65;
          else defenseWeight = 2.45;
        } else {
          // テンパイ：好形・高打点は押す／愚形・低打点は危険牌が多ければ引く
          if (isGoodShape && highValue) defenseWeight = 0.14;
          else if (isGoodShape || highValue) defenseWeight = 0.45;
          else defenseWeight = 1.45;
        }
        if (anyDealerRiichi) defenseWeight *= 1.35;
        if (scoreSit.protectLead) defenseWeight *= 1.35;
        if (scoreSit.needBigHand) defenseWeight *= 0.72;
        if (isJanki) defenseWeight *= 1.22;
      }
    }

    // 雀鬼専用：2手先読み（2-ply）で「次の有効牌ツモ後に好形＆高打点へ伸びる力」を先読み評価
    const twoPlyBonusMap = new Map();
    if (isJanki && bestShanten >= 1 && bestShanten <= 2 && !anyRiichi) {
      const topProbe = options.filter(function (o) { return o.shanten === bestShanten; }).slice(0, 5);
      for (let pi = 0; pi < topProbe.length; pi++) {
        const cand = topProbe[pi];
        const restBase = player.hand.filter(function (t) { return t.id !== cand.tile.id; });
        const topWaits = (cand.waits || []).slice(0, 5);
        let weightedNext = 0;
        let weightSum = 0;
        for (let wi = 0; wi < topWaits.length; wi++) {
          const wt = topWaits[wi];
          const wRem = Math.max(1, wt.rem || 1);
          const simHand = restBase.concat([{ id: -500 - wi, type: wt.type, isRed: false }]);
          const simCounts = MJ.countsFromTiles(simHand);
          // 1枚引いたあと最も受け入れが広い打牌の好形度・打点ポテンシャルを評価
          let bestNextVal = 0;
          const tried = new Set();
          for (let si = 0; si < simHand.length; si++) {
            const st = simHand[si].type;
            if (tried.has(st)) continue;
            tried.add(st);
            simCounts[st]--;
            const nSh = MJ.calcShanten(simCounts, player.melds.length);
            if (nSh < cand.shanten) {
              const nextRest = simHand.filter(function (x, idx) { return idx !== si; });
              const nUk = MJ.calcUkeire(nextRest, player.melds.length, visibleCounts);
              const nPot = calcHandPotential(nextRest, player.melds, player, state, doraSet);
              const val = nUk.totalRem * 3.2 + (nUk.totalRem >= 6 ? 18 : 0) + nPot * 0.45;
              if (val > bestNextVal) bestNextVal = val;
            }
            simCounts[st]++;
          }
          weightedNext += bestNextVal * wRem;
          weightSum += wRem;
        }
        if (weightSum > 0) {
          twoPlyBonusMap.set(cand.type, Math.min(44, (weightedNext / weightSum) * 0.38));
        }
      }
    }

    const scored = options.map(function (opt) {
      const rest = player.hand.filter(function (t) { return t.id !== opt.tile.id; });
      const dangerInfo = MJ.calcMaxDanger(opt.type, state, playerIdx, visibleCounts);
      const potential = calcHandPotential(rest, player.melds, player, state, doraSet);
      const cntInHand = handCounts[opt.type] || 1;
      const isYakuHonor =
        opt.type >= 27 &&
        (opt.type >= 31 || opt.type === player.seatWind || opt.type === state.roundWind);

      // ドラ切りペナルティ（使い切る形を重視しつつ、序盤の完全孤立ドラは危険になる前の先切りもプロが許容）
      let doraPenalty = 0;
      const isIsolatedNumDora =
        opt.type < 27 &&
        cntInHand === 1 &&
        !((opt.type % 9 > 0 && handCounts[opt.type - 1] > 0) || (opt.type % 9 < 8 && handCounts[opt.type + 1] > 0)) &&
        !((opt.type % 9 > 1 && handCounts[opt.type - 2] > 0) || (opt.type % 9 < 7 && handCounts[opt.type + 2] > 0));
      if (opt.tile.isRed) doraPenalty += 17;
      if (doraSet.has(opt.type)) {
        if (proStrength > 0 && isIsolatedNumDora && turnNum <= 4 && bestShanten <= 1 && !scoreSit.needBigHand) {
          doraPenalty += 5; // 序盤の不要孤立ドラは危険になる前に整理可能
        } else {
          doraPenalty += scoreSit.needBigHand && proStrength > 0 ? 22 : 15;
        }
      }

      // 孤立字牌・孤立端牌の優先処理ボーナス（※対子・刻子には絶対に与えない）
      // ＋ プロ理論（①終盤・遠手時の安全牌抱え ②役牌の絞り／序盤好手時の先切り ③高打点ルートの字牌残し）
      let discardPreference = 0;
      let proKeepReason = null; // "safe_honor" | "squeeze_yakuhai" | "value_honor"
      let proCutReason = null;  // "early_cut_yakuhai"
      if (opt.type >= 27) {
        if (cntInHand === 1) {
          const seenOutside = Math.max(0, (visibleCounts[opt.type] || 1) - cntInHand);
          const isYakuhaiForOpp = opt.type >= 31 || opt.type === state.roundWind || oppSeatWinds.has(opt.type);
          const isSafeHonorCandidate =
            (seenOutside >= 1 && !isYakuHonor) || seenOutside >= 2 || dealerDiscTypes.has(opt.type);

          if (useProHonorTheory) {
            // ① 安全牌（保険）の確保：手が遠い(2向聴以上)または中盤以降、1〜2枚切れ字牌・親現物字牌を最大2枚まで手元に残す
            if (isSafeHonorCandidate && (bestShanten >= 2 || turnNum >= 5) && safeHonorHoldersCount <= 2) {
              discardPreference += Math.round(6 + (1 - proStrength) * 30);
              proKeepReason = "safe_honor";
            } else if (seenOutside === 0 && isYakuhaiForOpp) {
              // ② 役牌の「絞り」vs 序盤好手時の「先切り」
              if (oppOpenThreat || (turnNum >= 5 && bestShanten >= 2)) {
                // 絞り：相手に鳴かせないよう生牌の役牌を抱える
                discardPreference += Math.round((1 - proStrength) * 14);
                proKeepReason = "squeeze_yakuhai";
              } else if (turnNum <= 4 && bestShanten <= 2 && !isYakuHonor) {
                // 先切り：序盤の好手では他家の自風（生牌）を重なる前に先切り！
                discardPreference += Math.round(44 + 18 * proStrength);
                proCutReason = "early_cut_yakuhai";
              } else if (turnNum <= 3 && bestShanten <= 1 && isYakuHonor && !oppOpenThreat) {
                // 序盤の1向聴〜テンパイ好手なら不要な生牌役牌も早めに先切りしてスピード重視
                discardPreference += Math.round(30 + 14 * proStrength);
                proCutReason = "early_cut_yakuhai";
              } else {
                // ③ 孤立1・9端牌より生牌役牌を残して役確定・高打点ルートを保持
                discardPreference += 12;
                if (isYakuHonor) proKeepReason = "value_honor";
              }
            } else if (!isYakuHonor) {
              discardPreference += 34 + seenOutside * 10;
            } else if (seenOutside >= 2) {
              discardPreference += 56;
            } else if (seenOutside === 1) {
              discardPreference += 38;
            } else {
              discardPreference += 14;
              proKeepReason = "value_honor";
            }
          } else {
            // 初心者・大学の友達：不要な字牌から素直にスッキリ整理
            if (!isYakuHonor) {
              discardPreference += 42 + seenOutside * 14;
            } else if (seenOutside >= 2) {
              discardPreference += 64;
            } else if (seenOutside === 1) {
              discardPreference += 46;
            } else {
              discardPreference += 20;
            }
          }
        }
      } else {
        const n = opt.type % 9;
        const hasAdj1 = (n > 0 && handCounts[opt.type - 1] > 0) || (n < 8 && handCounts[opt.type + 1] > 0);
        const hasAdj2 = (n > 1 && handCounts[opt.type - 2] > 0) || (n < 7 && handCounts[opt.type + 2] > 0);
        if (cntInHand === 1 && !hasAdj1 && !hasAdj2) {
          if (n === 0 || n === 8) discardPreference += useProHonorTheory ? Math.round(22 + 10 * proStrength) : 22;
          else if (n === 1 || n === 7) discardPreference += useProHonorTheory ? Math.round(10 + 5 * proStrength) : 10;
        } else if (cntInHand === 1 && !hasAdj1) {
          if (n === 0 || n === 8) discardPreference += 7;
        }
      }

      // 役牌の対子・刻子および雀頭候補・プロ理論の字牌保持保護
      let structurePenalty = 0;
      if (proKeepReason === "safe_honor") {
        structurePenalty += Math.round(26 * proStrength);
      } else if (proKeepReason === "squeeze_yakuhai") {
        structurePenalty += Math.round((oppOpenThreat ? 42 : 28) * proStrength);
      } else if (proKeepReason === "value_honor" && (dominantSuit >= 0 || dragonKindsInHand >= 2)) {
        structurePenalty += Math.round(20 * proStrength);
      }
      if (isYakuHonor && cntInHand === 2) {
        // 役牌トイツ崩しを強く抑制（テンパイ・1向聴で明確にシャンテンが進む場合のみ許容）
        structurePenalty += opt.shanten >= 2 ? 105 : 42;
      } else if (isYakuHonor && cntInHand >= 3) {
        structurePenalty += 145;
      } else if (cntInHand === 2 && pairCount === 1 && opt.shanten >= 2 && hasIsolatedHonorOrTerminal) {
        // 唯一の雀頭候補を崩して見かけの有効牌を水増しするのを防止
        structurePenalty += 78;
      }

      // 方針との整合ボーナス／ペナルティ（七対子・対々和・染め手・国士）
      if (isChiitoiLean && cntInHand === 2) {
        structurePenalty += 115;
      }
      if (isToitoiLean) {
        if (cntInHand === 2 && hasSingleTile) {
          structurePenalty += 125;
        } else if (cntInHand >= 3) {
          structurePenalty += 165;
        } else if (cntInHand === 1) {
          discardPreference += 45;
          // すでにポン済みの4枚目など残り山に0枚の単騎牌は最優先で整理
          if ((visibleCounts[opt.type] || 0) >= 4) {
            discardPreference += 22;
          }
        }
      }
      if (dominantSuit >= 0) {
        if (opt.type < 27 && MJ.tileSuit(opt.type) !== dominantSuit) {
          discardPreference += 26;
        } else if (opt.type < 27 && MJ.tileSuit(opt.type) === dominantSuit) {
          structurePenalty += 18;
        }
      }
      if (isKokushiLean) {
        if (!MJ.isYaochu(opt.type)) discardPreference += 55;
        else if (cntInHand === 1) structurePenalty += 120;
      }

      // 🎲 いんちき！役満練習モード（プレイヤー専用）：目標役満に不要な牌を最優先で整理
      if (playerIdx === 0 && state.yakumanPractice && state.yakumanTarget && MJ.YAKUMAN_PRESETS) {
        const yp = MJ.YAKUMAN_PRESETS[state.yakumanTarget];
        if (yp) {
          const suit = state.yakumanSuit || 0;
          const keep = yp.isKeepTile(opt.type, cntInHand, suit, handCounts);
          if (!keep) {
            discardPreference += 480;
          } else {
            structurePenalty += 380;
          }
        }
      }

      // 攻撃スコア（シャンテン進行を最優先：見かけの有効牌水増しでシャンテン後退しない重み）
      const shantenScore = (8 - opt.shanten) * 350;
      const ukeireScore =
        levelId === "beginner"
          ? opt.ukeire * 0.7
          : levelId === "friend"
            ? opt.ukeire * 2.1
            : opt.ukeire * 3.1;
      const valueMult =
        levelId === "beginner"
          ? 0.25
          : levelId === "friend"
            ? 0.55
            : scoreSit.needBigHand
              ? 1.25 // ラス目・南場逆転狙いは打点重視！
              : scoreSit.protectLead
                ? 0.65 // トップ目は打点より速さ＆安全重視
                : 0.9;
      const valueScore = potential * valueMult;

      // 終盤（残山≦16）でリーチ者がいない時の形式テンパイ維持ボーナス（流局3,000点取り）
      const keitenBonus =
        proStrength > 0 && isLateWall && !anyRiichi && opt.shanten === 0 ? Math.round(28 * proStrength) : 0;

      // 雀鬼専用：徹底した「絞り（他家の染め色・副露危険色切りを抑制）」＋2手先読みボーナス＋ワンチャンス/壁の回し打ち
      let jankiBonus = 0;
      if (isJanki) {
        jankiBonus += (twoPlyBonusMap.get(opt.type) || 0);
        if (opt.type < 27 && oppTargetSuits.has(MJ.tileSuit(opt.type)) && opt.shanten >= 1) {
          jankiBonus -= 28; // 相手の染め色への切り出しを徹底絞り
        }
        if (anyRiichi && dangerInfo.danger === 0 && opt.shanten <= bestShanten + 1) {
          jankiBonus += 24; // 放銃ゼロで手牌を維持する回し打ちボーナス
        }
        if (player.isDealer && !anyRiichi && opt.shanten <= 1) {
          jankiBonus += opt.ukeire * 0.65; // 親番連荘の超スピード加圧
        }
      }

      // ベタオリ時は中途半端に打たず安全度を徹底優先
      let total = shantenScore + ukeireScore + valueScore + discardPreference + keitenBonus + jankiBonus - doraPenalty - structurePenalty;
      if (anyRiichi && defenseWeight >= 2.0) {
        // しっかりオリるモード（現物＞字牌2〜3枚見え＞スジ＞壁を徹底、雀鬼は回し打ち精度も最大化）
        total = (100 - dangerInfo.danger) * (isJanki ? 5.8 : 5.2) + (8 - opt.shanten) * (isJanki ? 18 : 14) + opt.ukeire * 0.45 - doraPenalty * 0.3;
      } else {
        total -= dangerInfo.danger * defenseWeight;
      }

      // 初心者レベルの人間らしい揺らぎ
      if (levelId === "beginner") {
        total += (Math.random() - 0.5) * 42;
      } else if (levelId === "friend") {
        total += (Math.random() - 0.5) * 9;
      }

      return {
        tile: opt.tile,
        type: opt.type,
        shanten: opt.shanten,
        waits: opt.waits,
        ukeire: opt.ukeire,
        danger: dangerInfo.danger,
        riichiCount: dangerInfo.riichiCount,
        potential: Math.round(potential),
        total,
        isFolding: anyRiichi && defenseWeight >= 2.0,
        proKeepReason: proKeepReason,
        proCutReason: proCutReason
      };
    });

    scored.sort(function (a, b) { return b.total - a.total; });
    return scored;
  };

  // ---------------- AIの打牌・リーチ判断 ----------------
  MJ.chooseAiAction = function (player, playerIdx, state) {
    const levelId = player.aiLevel || "friend";

    // 1. ツモ和了チェック（全レベル和了できるなら必ずツモ）
    if (MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length) === -1) {
      const winTile = player.lastDrawn || player.hand[player.hand.length - 1];
      const res = MJ.evaluateWin({
        handTiles: player.hand,
        melds: player.melds,
        winTile,
        isTsumo: true,
        isRiichi: player.isRiichi,
        isDoubleRiichi: player.isDoubleRiichi,
        isIppatsu: player.ippatsuEligible,
        isHaitei: state.wall.length === 0,
        isRinshan: player.justDrewRinshan,
        isTenhou: state.firstTurnUninterrupted && player.isDealer && player.discards.length === 0,
        isChiihou: state.firstTurnUninterrupted && !player.isDealer && player.discards.length === 0,
        seatWind: player.seatWind,
        roundWind: state.roundWind,
        doraIndicators: state.doraIndicators,
        uraIndicators: state.uraIndicators,
        isDealer: player.isDealer,
        rules: state.rules
      });
      if (res) return { action: "tsumo", result: res };
    }

    // 1.5 九種九牌（途中流局あり＆第1ツモ時：3向聴以上で国士狙いでなければ流局宣言）
    if (state.rules && state.rules.abortiveDraws && state.firstTurnUninterrupted && player.discards.length === 0 &&
        MJ.canDeclareKyushuKyuhai && MJ.canDeclareKyushuKyuhai(player.hand)) {
      const sh = MJ.calcShanten(MJ.countsFromTiles(player.hand), 0);
      const yaoKinds = new Set(player.hand.filter(function (t) { return MJ.isYaochu(t.type); }).map(function (t) { return t.type; })).size;
      if (sh >= 3 && yaoKinds <= 10 && levelId !== "beginner") {
        return { action: "kyushu" };
      }
    }

    // 2. リーチ中ならツモ切り固定
    if (player.isRiichi) {
      return { action: "discard", tile: player.lastDrawn || player.hand[player.hand.length - 1] };
    }

    // 3. 打牌候補を評価
    const scored = MJ.scoreDiscardCandidates(player, playerIdx, state, levelId);
    const best = scored[0];

    // 4. リーチ判断（先制両面原則リーチ・親先制リーチ圧力・ダマ3条件）
    const riichiIds = MJ.getRiichiDiscardIds(player);
    if (riichiIds.length > 0 && state.wall.length >= 4) {
      const bestRiichi = scored.find(function (s) { return riichiIds.indexOf(s.tile.id) >= 0; });
      if (bestRiichi && bestRiichi.ukeire > 0) {
        const sit = MJ.getScoreSituation(player, playerIdx, state);
        const anyOppRiichi = state.players.some(function (p, i) { return i !== playerIdx && p.isRiichi; });
        const isFirstRiichi = !anyOppRiichi;
        const isGoodWait = bestRiichi.ukeire >= 5;
        // ダマでも役があるか簡易確認（自力役ありでダマ可能か）
        const restAfter = player.hand.filter(function (t) { return t.id !== bestRiichi.tile.id; });
        const sampleWaitTile = bestRiichi.waits[0] ? { id: -99, type: bestRiichi.waits[0].type, isRed: false } : null;
        const damaWinRes = sampleWaitTile ? MJ.evaluateWin({
          handTiles: restAfter.concat([sampleWaitTile]),
          melds: player.melds,
          winTile: sampleWaitTile,
          isTsumo: false,
          isRiichi: false,
          seatWind: player.seatWind,
          roundWind: state.roundWind,
          doraIndicators: state.doraIndicators,
          uraIndicators: [],
          isDealer: player.isDealer,
          rules: state.rules
        }) : null;
        const hasDamaYaku = Boolean(damaWinRes);
        const damaHan = damaWinRes ? damaWinRes.han : 0;

        let shouldRiichi = true;
        if (levelId === "beginner") {
          shouldRiichi = Math.random() < 0.78;
        } else if (levelId === "friend") {
          if (bestRiichi.isFolding && bestRiichi.danger >= 75) shouldRiichi = false;
        } else if (levelId === "veteran") {
          if (bestRiichi.isFolding && bestRiichi.danger >= 60) shouldRiichi = false;
          // ダマ条件①・③（十分高い or トップ目オーラスでアガるだけで確定）
          if (hasDamaYaku && (damaHan >= 4 || (sit.isAllLast && sit.rank === 1))) shouldRiichi = false;
          // 親の先制リーチは相手を降ろす圧力が大きいため積極リーチ
          if (player.isDealer && isFirstRiichi && !sit.isAllLast && bestRiichi.ukeire >= 3) shouldRiichi = true;
        } else if (levelId === "pro" || levelId === "janki") {
          const isJk = levelId === "janki";
          if (bestRiichi.isFolding && bestRiichi.danger >= (isJk ? 42 : 50)) {
            shouldRiichi = false;
          } else if (hasDamaYaku && damaHan >= (isJk ? 3 : 4) && !sit.needBigHand) {
            // 雀鬼は3翻以上の好打点から積極的にダマテンで一撃必殺！プロは4翻以上
            shouldRiichi = false;
          } else if (hasDamaYaku && sit.rank === 1 && (sit.isAllLast || (isJk && sit.isSouth))) {
            // トップ目逃げ切りダマ
            shouldRiichi = false;
          } else if (isJk && hasDamaYaku && anyOppRiichi) {
            // 雀鬼：他家リーチにダマで静かにカウンター待ち伏せ
            shouldRiichi = false;
          } else if (hasDamaYaku && !isGoodWait && state.wall.length >= (isJk ? 22 : 32) && !player.isDealer && !sit.needBigHand) {
            // 待ちが狭い序中盤はダマで好形変化待ち
            shouldRiichi = false;
          } else if (player.isDealer && isFirstRiichi && bestRiichi.ukeire >= 3) {
            // 親の先制リーチは圧力絶大
            shouldRiichi = true;
          }
        }
        if (shouldRiichi) {
          return { action: "riichi", tile: bestRiichi.tile };
        }
      }
    }

    // 5. 暗槓判断（経験者・プロはテンパイ・イーシャンテンでドラ増やし／初心者は控えめ）
    const selfKans = MJ.getSelfKanOptions(player);
    if (selfKans.length > 0 && state.kanCount < 4 && state.wall.length >= 4) {
      const ankan = selfKans.find(function (k) { return k.kind === "ankan"; });
      if (ankan && best.shanten <= 1 && !best.isFolding) {
        if (levelId === "friend" || levelId === "veteran" || (levelId === "pro" && best.shanten === 0)) {
          return { action: "ankan", kanOpt: ankan };
        }
      }
    }

    return { action: "discard", tile: best.tile };
  };

  // 鳴き後に明確な役ルートがあるか確認（鳴く前に「役があるか」確認する鉄則）
  function hasClearOpenYakuPath(afterHand, allMelds, player, state) {
    const allTiles = afterHand.slice();
    let hasYakuhaiMeld = false;
    let allMeldSimple = true;
    let ponCount = 0;
    for (let m = 0; m < allMelds.length; m++) {
      const md = allMelds[m];
      if (md.kind === "pon" || md.kind === "daiminkan" || md.kind === "kakan" || md.kind === "ankan") {
        ponCount++;
        const bt = md.baseType;
        if (bt >= 31 || bt === player.seatWind || bt === state.roundWind) hasYakuhaiMeld = true;
      }
      for (let j = 0; j < md.tiles.length; j++) {
        allTiles.push(md.tiles[j]);
        if (MJ.isYaochu(md.tiles[j].type)) allMeldSimple = false;
      }
    }
    if (hasYakuhaiMeld) return true;
    const cnt = MJ.countsFromTiles(allTiles);
    // 役牌が暗刻または対子で残っている
    const yh = [31, 32, 33, player.seatWind, state.roundWind];
    for (let i = 0; i < yh.length; i++) {
      if (cnt[yh[i]] >= 3) return true;
    }
    // タンヤオ（喰いタンありルールのみ！副露がすべて中張牌かつ手牌の么九牌が2枚以下）
    if (allMeldSimple && !(state.rules && state.rules.kuitan === false)) {
      let yaoInHand = 0;
      for (let i = 0; i < afterHand.length; i++) if (MJ.isYaochu(afterHand[i].type)) yaoInHand++;
      if (yaoInHand <= 2) return true;
    }
    // 混一色・清一色
    const suits = [0, 0, 0];
    let honors = 0;
    for (let i = 0; i < allTiles.length; i++) {
      if (allTiles[i].type >= 27) honors++;
      else suits[MJ.tileSuit(allTiles[i].type)]++;
    }
    if (Math.max(suits[0], suits[1], suits[2]) + honors >= 11) return true;
    // 対々和
    if (ponCount >= 2) return true;
    return false;
  }

  // ---------------- AIの鳴き・ロン判断 ----------------
  MJ.chooseAiCall = function (player, playerIdx, callOpts, discardedTile, state) {
    const levelId = player.aiLevel || "friend";
    // ロンは全レベル常に和了
    if (callOpts.ron) return { action: "ron", result: callOpts.ron };

    const anyRiichi = state.players.some(function (p, idx) { return idx !== playerIdx && p.isRiichi; });
    const anyDealerRiichi = state.players.some(function (p, idx) { return idx !== playerIdx && p.isRiichi && p.isDealer; });
    const visibleCounts = MJ.getVisibleCounts(state, playerIdx);
    const curShanten = MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length);
    const doraSet = getDoraTypeSet(state);
    const sit = MJ.getScoreSituation(player, playerIdx, state);
    const wantSpeed = player.isDealer || (sit.isAllLast && sit.rank === 1);

    // リーチ者がいるとき経験者・プロは基本鳴かない（守備力低下を防ぐ／親リーチ時はテンパイでも慎重）
    if (anyRiichi && (levelId === "veteran" || levelId === "pro")) {
      if (curShanten >= 2 || anyDealerRiichi) return { action: "pass" };
    }

    // ポン判断
    if (callOpts.pon) {
      const isYakuhai =
        discardedTile.type >= 31 ||
        discardedTile.type === player.seatWind ||
        discardedTile.type === state.roundWind;
      const afterHand = player.hand.filter(function (t) {
        return t.id !== callOpts.pon[0].id && t.id !== callOpts.pon[1].id;
      });
      const simMelds = player.melds.concat([{ kind: "pon", baseType: discardedTile.type, tiles: callOpts.pon.concat([discardedTile]) }]);
      const optsAfter = MJ.evaluateDiscardOptions(afterHand, simMelds.length, visibleCounts);
      const nextShanten = optsAfter.length > 0 ? optsAfter[0].shanten : 8;
      const hasYaku = isYakuhai || hasClearOpenYakuPath(afterHand, simMelds, player, state);
      const pot = calcHandPotential(afterHand, simMelds, player, state, doraSet);

      if (nextShanten < curShanten) {
        if (isYakuhai) {
          if (levelId === "beginner") return Math.random() < 0.65 ? { action: "pon", tiles: callOpts.pon } : { action: "pass" };
          // プロは安くて遠い3向聴からの鳴きは守備低下を嫌って見送ることもある（親連荘・高打点なら鳴く）
          if (levelId === "pro" && nextShanten >= 3 && pot < 38 && !wantSpeed) return { action: "pass" };
          return { action: "pon", tiles: callOpts.pon };
        }
        if (levelId === "beginner" && Math.random() < 0.25) {
          return { action: "pon", tiles: callOpts.pon };
        }
        if (levelId === "friend" && (hasYaku || nextShanten === 0) && Math.random() < 0.55) {
          return { action: "pon", tiles: callOpts.pon };
        }
        if (levelId === "veteran" && hasYaku && nextShanten <= 1 && (pot >= 28 || wantSpeed)) {
          return { action: "pon", tiles: callOpts.pon };
        }
        if (levelId === "pro" && hasYaku && !anyRiichi && (nextShanten === 0 || (nextShanten === 1 && (pot >= 34 || wantSpeed)))) {
          return { action: "pon", tiles: callOpts.pon };
        }
      }
    }

    // チー判断（鳴く前に「役があるか」確認＆安くて遠い手は避ける）
    if (callOpts.chi && callOpts.chi.length > 0) {
      let bestChi = null;
      let bestSh = curShanten;
      let bestHasYaku = false;
      let bestPot = 0;
      for (let i = 0; i < callOpts.chi.length; i++) {
        const ch = callOpts.chi[i];
        const afterHand = player.hand.filter(function (t) {
          return t.id !== ch.tiles[0].id && t.id !== ch.tiles[1].id;
        });
        const simMelds = player.melds.concat([{ kind: "chi", baseType: ch.baseType, tiles: ch.tiles.concat([discardedTile]) }]);
        const optsAfter = MJ.evaluateDiscardOptions(afterHand, simMelds.length, visibleCounts);
        const ns = optsAfter.length > 0 ? optsAfter[0].shanten : 8;
        if (ns < bestSh) {
          bestSh = ns;
          bestChi = ch;
          bestHasYaku = hasClearOpenYakuPath(afterHand, simMelds, player, state);
          bestPot = calcHandPotential(afterHand, simMelds, player, state, doraSet);
        }
      }
      if (bestChi) {
        if (levelId === "friend" && bestHasYaku && bestSh <= 1 && Math.random() < 0.45) {
          return { action: "chi", chiOpt: bestChi };
        }
        if (levelId === "veteran" && bestHasYaku && bestSh === 0 && !anyRiichi) {
          return { action: "chi", chiOpt: bestChi };
        }
        if (levelId === "pro" && bestHasYaku && !anyRiichi && (bestSh === 0 || (bestSh === 1 && (bestPot >= 38 || wantSpeed)))) {
          return { action: "chi", chiOpt: bestChi };
        }
      }
    }

    return { action: "pass" };
  };

  // ========================================================================
  // 役ミニ辞典（初心者でも一目で分かる「役名・翻数・どんな役か・コツ」）
  // ========================================================================
  MJ.YAKU_GUIDE = {
    riichi: {
      name: "立直（リーチ）",
      tag: "1翻・門前のみ",
      desc: "ポン・チーをせずテンパイした時に1000点を供託して宣言する基本の役。上がると裏ドラのチャンスもあります。"
    },
    pinfu: {
      name: "平和（ピンフ）",
      tag: "1翻・門前のみ",
      desc: "鳴かずに「3枚続きの順子×4組＋役牌以外の雀頭＋両面待ち」で揃える、最も王道で上がりやすい役です。"
    },
    tanyao: {
      name: "断么九（タンヤオ）",
      tag: "1翻・鳴きOK",
      desc: "1・9・字牌を1枚も使わず、数牌の「2〜8」だけで手牌を揃える役。ポン・チーして素早く上がれるのが強みです。"
    },
    yakuhai: {
      name: "役牌（ヤクハイ）",
      tag: "1翻・鳴きOK",
      desc: "白・發・中、または場風（東など）・自風を3枚揃えるだけで成立する役。ポンしても有効なのでスピード勝負に最適です。"
    },
    chiitoi: {
      name: "七対子（チートイツ）",
      tag: "2翻・門前のみ",
      desc: "同じ牌2枚のペア（対子）を7組そろえる特殊な役。鳴くことはできませんが、対子が多い配牌から一気に狙えます。"
    },
    toitoi: {
      name: "対々和（トイトイ）",
      tag: "2翻・鳴きOK",
      desc: "3枚同じ牌（刻子）を4組＋雀頭で揃える役。ポンを重ねて作れるため、対子や刻子が多い時に強力です。"
    },
    ittsu: {
      name: "一気通貫（イッツー）",
      tag: "2翻（鳴き1翻）",
      desc: "同じ種類（萬子・筒子・索子）で「123・456・789」と1〜9まで一列に揃える、爽快で高打点な役です。"
    },
    sanshoku: {
      name: "三色同順（サンショクドウジュン）",
      tag: "2翻（鳴き1翻）",
      desc: "萬子・筒子・索子の3種類すべてで「同じ数字の並び（例：234・234・234）」を揃える代表的な高得点役です。"
    },
    iipeikou: {
      name: "一盃口（イーペーコー）",
      tag: "1翻・門前のみ",
      desc: "鳴かずに、同じ色・同じ数字の順子（例：345萬を2組）をピッタリ2セット揃える美しい役。平和と相性抜群です！"
    },
    ryanpeikou: {
      name: "二盃口（リャンペーコー）",
      tag: "3翻・門前のみ",
      desc: "一盃口を2組そろえる上位役（例：234萬×2組＋567筒×2組）。見た目も華やかで一気に満貫クラスになります！"
    },
    chanta: {
      name: "混全帯么九（チャンタ）",
      tag: "2翻（鳴き1翻）",
      desc: "4面子と雀頭のすべてに「1・9・字牌」が必ず1枚以上含まれるように揃える役（例：123・789・字牌など）。"
    },
    junchan: {
      name: "純全帯么九（ジュンチャン）",
      tag: "3翻（鳴き2翻）",
      desc: "字牌を一切使わず、すべての面子と雀頭に「数牌の1か9」を含めるチャンタの上位役！門前で3翻の高打点です。"
    },
    sanankou: {
      name: "三暗刻（サンアンコウ）",
      tag: "2翻・鳴きOK",
      desc: "ポンせず自分で集めた3枚組（暗刻）を3組そろえる役。残りの1面子は鳴いても成立するため実戦でも強力です。"
    },
    sanshoku_doukou: {
      name: "三色同刻（サンショクドウコウ）",
      tag: "2翻・鳴きOK",
      desc: "萬子・筒子・索子の3種類すべてで「同じ数字の3枚組（刻子：例 5萬×3・5筒×3・5索×3）」を揃えるレア役です！"
    },
    shousangen: {
      name: "小三元（ショウサンゲン）",
      tag: "2翻＋役牌2＝実質4翻",
      desc: "白・發・中のうち2種を3枚（刻子）、残り1種を2枚（雀頭）にする役。役牌2翻も必ずつくため満貫以上が確定します！"
    },
    honroutou: {
      name: "混老頭（ホンロウトウ）",
      tag: "2翻＋対々和/七対子＝実質4翻",
      desc: "「1・9・字牌」だけで14枚すべてを揃える役。必ず対々和か七対子が複合するため満貫クラスの大物手になります！"
    },
    honitsu: {
      name: "混一色（ホンイツ）",
      tag: "3翻（鳴き2翻）",
      desc: "数牌1種類（萬子・筒子・索子のどれか）と字牌だけで揃える高打点役。鳴いても満貫クラスが狙えます。"
    },
    chinitsu: {
      name: "清一色（チンイツ）",
      tag: "6翻（鳴き5翻）",
      desc: "字牌すら使わず、たった1種類の数牌だけで14枚すべてを揃える大物手！跳満以上の爆発力があります。"
    },
    kokushi: {
      name: "国士無双（コクシムソウ）",
      tag: "役満・門前のみ",
      desc: "1・9・字牌の全13種類を1枚ずつ揃え、そのうち1種だけ2枚にする伝説の役満（32,000点〜48,000点）です。"
    },
    daisangen: {
      name: "大三元（ダイサンゲン）",
      tag: "役満・鳴きOK",
      desc: "三元牌「白・發・中」の3種類すべてを3枚ずつ（刻子）揃える人気No.1の役満！ポンして揃えても成立します。"
    },
    suuankou: {
      name: "四暗刻（スーアンコウ）",
      tag: "役満・門前のみ",
      desc: "鳴かずに同じ牌3枚（暗刻）を4組＋雀頭で揃える役満。基本はツモ和了で成立（単騎待ちならロンでもOK）！"
    },
    shousuushii: {
      name: "小四喜（ショウスーシー）",
      tag: "役満・鳴きOK",
      desc: "風牌「東・南・西・北」のうち3種類を3枚（刻子）、残り1種類を2枚（雀頭）にする豪華な役満。ポンしても成立します。"
    },
    daisuushii: {
      name: "大四喜（ダイスーシー）",
      tag: "役満・鳴きOK",
      desc: "風牌「東・南・西・北」の全4種類すべてを3枚ずつ（刻子）揃える超ド級の役満！ポンを重ねて狙えます。"
    },
    tsuuiisou: {
      name: "字一色（ツーイーソー）",
      tag: "役満・鳴きOK",
      desc: "数牌を1枚も使わず、字牌（東・南・西・北・白・發・中）だけで手牌すべてを揃える美しい役満です。"
    },
    ryuuiisou: {
      name: "緑一色（リューイーソー）",
      tag: "役満・鳴きOK",
      desc: "緑色の牌（2・3・4・6・8索と發）だけで14枚すべてを揃えるおしゃれな役満！順子（234索）やポンも使えます。"
    },
    chinroutou: {
      name: "清老頭（チンロウトウ）",
      tag: "役満・鳴きOK",
      desc: "字牌を使わず、数牌の「1と9」だけで4刻子＋1雀頭を揃える豪快な役満。ポンで積極的に集められます。"
    },
    chuuren: {
      name: "九蓮宝燈（チューレンポウトウ）",
      tag: "役満・門前のみ",
      desc: "1種類の数牌だけで「1112345678999」＋同じ色のどれか1枚を鳴かずに揃える、究極のロマン役満です！"
    },
    defense: {
      name: "ベタオリ（守備戦術）",
      tag: "失点防止の基本",
      desc: "役ではありませんが超重要！相手のリーチに対して「現物（相手の捨て牌と同じ牌）」や「スジ」を切り、放銃を防ぐ技術です。"
    },
    dora_speed: {
      name: "ドラ活用・スピード和了",
      tag: "ドラ1枚＝+1翻",
      desc: "ドラ単体では上がれませんが、リーチ・役牌・タンヤオなどの1翻役と組み合わせるだけで一気に満貫（8,000点〜）になります。"
    }
  };

  // ========================================================================
  // 🎲 いんちき！役満練習モード：全9種の役満プリセット定義
  // ========================================================================
  const GREEN_SET = new Set([19, 20, 21, 23, 25, 32]); // 2s,3s,4s,6s,8s,發
  MJ.YAKUMAN_ORDER = [
    "kokushi", "daisangen", "suuankou", "shousuushii",
    "daisuushii", "tsuuiisou", "ryuuiisou", "chinroutou", "chuuren"
  ];
  MJ.YAKUMAN_PRESETS = {
    kokushi: {
      id: "kokushi",
      name: "国士無双（コクシムソウ）",
      shortName: "国士無双",
      menzenOnly: true,
      summary: "1・9・字牌の全13種を1枚ずつ＋どれか1種を2枚（門前のみ・鳴きNG）",
      isKeepTile: function (type, cntInHand, suit, handCounts) {
        if (!MJ.isYaochu(type)) return false;
        if (cntInHand >= 3) return false;
        if (cntInHand === 2) {
          // 既に他の么九牌にも対子がある場合は余剰対子側を整理してよい
          let yaoPairs = 0;
          for (let t = 0; t < 34; t++) if (MJ.isYaochu(t) && handCounts[t] >= 2) yaoPairs++;
          return yaoPairs <= 1;
        }
        return true;
      }
    },
    daisangen: {
      id: "daisangen",
      name: "大三元（ダイサンゲン）",
      shortName: "大三元",
      menzenOnly: false,
      summary: "白・發・中の三元牌すべてを3枚ずつ揃える（ポンOK！）",
      isKeepTile: function (type, cntInHand) {
        if (type >= 31) return true;
        return cntInHand >= 2;
      }
    },
    suuankou: {
      id: "suuankou",
      name: "四暗刻（スーアンコウ）",
      shortName: "四暗刻",
      menzenOnly: true,
      summary: "鳴かずに同じ牌3枚（暗刻）を4組＋雀頭でツモ和了（門前のみ）",
      isKeepTile: function (type, cntInHand) {
        return cntInHand >= 2;
      }
    },
    shousuushii: {
      id: "shousuushii",
      name: "小四喜（ショウスーシー）",
      shortName: "小四喜",
      menzenOnly: false,
      summary: "東・南・西・北のうち3種を刻子、残り1種を雀頭に（ポンOK！）",
      isKeepTile: function (type, cntInHand) {
        if (type >= 27 && type <= 30) return true;
        return cntInHand >= 2;
      }
    },
    daisuushii: {
      id: "daisuushii",
      name: "大四喜（ダイスーシー）",
      shortName: "大四喜",
      menzenOnly: false,
      summary: "東・南・西・北の風牌すべてを3枚ずつ揃える（ポンOK！）",
      isKeepTile: function (type, cntInHand) {
        if (type >= 27 && type <= 30) return true;
        return cntInHand >= 2;
      }
    },
    tsuuiisou: {
      id: "tsuuiisou",
      name: "字一色（ツーイーソー）",
      shortName: "字一色",
      menzenOnly: false,
      summary: "東南西北・白發中の字牌だけで揃える（ポンOK！）",
      isKeepTile: function (type) {
        return type >= 27;
      }
    },
    ryuuiisou: {
      id: "ryuuiisou",
      name: "緑一色（リューイーソー）",
      shortName: "緑一色",
      menzenOnly: false,
      summary: "緑の牌（2・3・4・6・8索と發）だけで揃える（ポン・チーOK！）",
      isKeepTile: function (type) {
        return GREEN_SET.has(type);
      }
    },
    chinroutou: {
      id: "chinroutou",
      name: "清老頭（チンロウトウ）",
      shortName: "清老頭",
      menzenOnly: false,
      summary: "1と9の数牌だけで4刻子＋1雀頭を揃える（ポンOK！）",
      isKeepTile: function (type) {
        return MJ.isTerminal(type);
      }
    },
    chuuren: {
      id: "chuuren",
      name: "九蓮宝燈（チューレンポウトウ）",
      shortName: "九蓮宝燈",
      menzenOnly: true,
      summary: "1種類の数牌で「1112345678999」＋同色1枚を門前で揃える",
      isKeepTile: function (type, cntInHand, suit) {
        if (type >= 27 || MJ.tileSuit(type) !== suit) return false;
        const n = type % 9;
        if (n === 0 || n === 8) return cntInHand <= 3;
        return cntInHand <= 2;
      }
    }
  };

  // ========================================================================
  // 4キャラクター別のしゃべり方テンプレート（性格・語尾・雰囲気の差別化）
  // ========================================================================
  MJ.ASSISTANT_PERSONAS = {
    f_blazer: {
      id: "f_blazer",
      name: "ナビちゃん",
      role: "丁寧・優等生コーチ",
      sample: "「この手ならタンヤオを狙うのがおすすめですよ！一緒に頑張りましょうね！」",
      drawHead: "ツモを確認中です…",
      ronHead: "ロン和了のチャンスです！",
      tsumoHead: "おめでとうございます！ツモ和了です！",
      riichiHead: function (t) { return "リーチがおすすめです！打 " + t; },
      foldHead: function (t) { return "ここは守備優先で " + t + " にしましょう"; },
      tenpaiHead: function (t) { return "テンパイです！打 " + t + " がおすすめ"; },
      bestHead: function (t) { return "おすすめ打牌：" + t; },
      passHead: "ここは「パス」がおすすめですよ",
      ponHead: "「ポン」で仕掛けるのがおすすめです！",
      chiHead: "「チー」して勝負に出ましょう！",
      thinkWaitHead: function (n) { return n + " さんの番を見守りましょう"; },
      selDangerHigh: function (d) { return "⚠ それは危ないです！（危険度" + d + "%）"; },
      selDangerMid: function (d) { return "💦 少し危ないかもしれません（危険度" + d + "%）"; },
      selBest: "✨ それはおすすめの一打です！",
      selBestRiichi: "🔥 それはおすすめです！リーチしましょう！",
      selBestSafe: "🛡 安全でおすすめの一打ですよ！",
      selSafe: "🛡 それは安全に通る牌ですよ！",
      selDoraWarn: "⚠ ドラを切るのはもったいないですよ！",
      selRegress: "⚠ 手が遠くなってしまいます！",
      selNarrow: "🤔 もう少し広い牌がありますよ",
      selOk: "👍 悪くない選択ですよ！",
      wrapPlan: function (isEarly, core) {
        return (isEarly ? "配牌チェックです！この状態だと" : "状況が変わりました。この状態だと") + core + "を狙うといいですよ。";
      },
      wrapSubYaku: function (names) {
        return "場合によっては『" + names.join("』や『") + "』も狙えますよ♪";
      },
      lookPrefix: "見てください。",
      maybeWaitEnd: "を待っている可能性がありますよ。",
      toneEnd: "ですよ。",
      goDiscard: "そのままもう一度クリックして打牌しましょうね！"
    },
    f_knit: {
      id: "f_knit",
      name: "ほのか",
      role: "おっとり優しいお姉さん",
      sample: "「あら、いい配牌ね♪ ゆっくりタンヤオを狙ってみましょうか？」",
      drawHead: "何が来るかしら…♪",
      ronHead: "まあ！ロンできるわよ♪",
      tsumoHead: "やったわね！ツモ和了よ♪",
      riichiHead: function (t) { return "さあリーチよ♪ " + t + " を切りましょう"; },
      foldHead: function (t) { return "無理は禁物よ…安全な " + t + " にしましょ"; },
      tenpaiHead: function (t) { return "テンパイね♪ " + t + " 切りが綺麗よ"; },
      bestHead: function (t) { return "私のおすすめは " + t + " ね♪"; },
      passHead: "ここは落ち着いてパスしましょ",
      ponHead: "あら、ここは「ポン」すると良さそうよ♪",
      chiHead: "「チー」してテンパイへ近づけましょ♪",
      thinkWaitHead: function (n) { return n + " さんの動きを見てみましょうね"; },
      selDangerHigh: function (d) { return "⚠ あらっ！それは危ないわよ（危険度" + d + "%）"; },
      selDangerMid: function (d) { return "💦 ちょっと心配な牌ね…（危険度" + d + "%）"; },
      selBest: "✨ 素敵！それが一番おすすめよ♪",
      selBestRiichi: "🔥 絶好のチャンスね！リーチしちゃいましょ♪",
      selBestSafe: "🛡 安全でとてもいい一打よ♪",
      selSafe: "🛡 大丈夫、それは安心して切れる牌よ♪",
      selDoraWarn: "⚠ あら、ドラは大事に残しておきたいわね",
      selRegress: "⚠ ちょっと手が遠くなっちゃうみたいよ？",
      selNarrow: "🤔 もっと受け入れが広い牌があるわよ",
      selOk: "👍 うん、悪くないと思うわ♪",
      wrapPlan: function (isEarly, core) {
        return (isEarly ? "あら、面白い配牌ね♪ この状態だと" : "手が変わってきたわね。今なら") + core + "を狙ってみるといいわよ♪";
      },
      wrapSubYaku: function (names) {
        return "場合によっては『" + names.join("』や『") + "』も狙えそうよ♪";
      },
      lookPrefix: "見てみて♪ ",
      maybeWaitEnd: "を待っている可能性があるわよ♪",
      toneEnd: "よ♪",
      goDiscard: "そのままもう一度クリックして切ってみてね♪"
    },
    m_casual: {
      id: "m_casual",
      name: "ハルト",
      role: "熱血フレンドリー兄貴系",
      sample: "「おっ、いい手じゃん！こいつはタンヤオで一気に攻めようぜ！」",
      drawHead: "いい牌こいよ…！",
      ronHead: "キタァ！ロンできるぜ！！",
      tsumoHead: "よっしゃあ！！ツモ和了だぜ！！",
      riichiHead: function (t) { return "勝負だ！打 " + t + " でリーチ行こうぜ！"; },
      foldHead: function (t) { return "ここは我慢だ！" + t + " で堅くオリようぜ"; },
      tenpaiHead: function (t) { return "テンパイだぜ！打 " + t + " で決まり！"; },
      bestHead: function (t) { return "俺のイチオシは " + t + " だぜ！"; },
      passHead: "ここはスルー（パス）が吉だぜ！",
      ponHead: "よし、「ポン」してスピード勝負だぜ！",
      chiHead: "「チー」して一気に押し切ろうぜ！",
      thinkWaitHead: function (n) { return n + " の捨て牌をしっかり見とけよ！"; },
      selDangerHigh: function (d) { return "⚠ おいおい！そいつは危ないぜ！（危険度" + d + "%）"; },
      selDangerMid: function (d) { return "💦 そいつはちょっと危ねえかも（危険度" + d + "%）"; },
      selBest: "✨ ナイス！そいつがベストだぜ！",
      selBestRiichi: "🔥 最高だぜ！そのままリーチぶちかまそう！",
      selBestSafe: "🛡 安全バッチリ＆最高の一打だぜ！",
      selSafe: "🛡 安心しな！そいつは安全牌だぜ！",
      selDoraWarn: "⚠ ちょっと待て！ドラ切るのはもったいないぜ！",
      selRegress: "⚠ おっと、それ切ると手が遠くなるぜ！",
      selNarrow: "🤔 もっといい待ちが残る牌があるぜ！",
      selOk: "👍 おう、悪くない選択だぜ！",
      wrapPlan: function (isEarly, core) {
        return (isEarly ? "おっ、配牌見せてみろ！これなら" : "おお、手が変わったな！今なら") + core + "を狙うのが熱いぜ！";
      },
      wrapSubYaku: function (names) {
        return "場合によっては『" + names.join("』や『") + "』も狙えるぜ！";
      },
      lookPrefix: "おい、見てみろ！",
      maybeWaitEnd: "を待ってる可能性があるぜ！",
      toneEnd: "だぜ！",
      goDiscard: "そのままもう一回クリックでバシッと切ろうぜ！"
    },
    m_suit: {
      id: "m_suit",
      name: "レイジ",
      role: "理論派・クール参謀",
      sample: "「期待値から見て、タンヤオ進行が最も合理的だ。冷静に進めよう。」",
      drawHead: "次巡のツモを解析中…",
      ronHead: "和了を確認。ロンを宣言せよ。",
      tsumoHead: "見事だ。ツモ和了が成立している。",
      riichiHead: function (t) { return "リーチ推奨。打 " + t + " が最適解だ。"; },
      foldHead: function (t) { return "撤退を推奨する。安全な " + t + " を切れ。"; },
      tenpaiHead: function (t) { return "聴牌到達。打 " + t + " を推奨する。"; },
      bestHead: function (t) { return "最適解：打 " + t; },
      passHead: "ここはパスが合理的だ。",
      ponHead: "ポンを推奨する。和了速度が大幅に上がる。",
      chiHead: "チーで聴牌へ迫る価値がある。",
      thinkWaitHead: function (n) { return n + " の河から手役を分析中だ。"; },
      selDangerHigh: function (d) { return "⚠ 警告する。極めて危険だ（危険度" + d + "%）"; },
      selDangerMid: function (d) { return "💦 リスクが高い牌だ（危険度" + d + "%）"; },
      selBest: "✨ 完璧だ。それが理論上の最適解だ。",
      selBestRiichi: "🔥 最善の聴牌だ。リーチ宣言を推奨する。",
      selBestSafe: "🛡 安全かつ最適。迷わず打牌してよい。",
      selSafe: "🛡 現物確認済み。放銃リスクはゼロだ。",
      selDoraWarn: "⚠ ドラの放出は打点期待値を大きく下げる。",
      selRegress: "⚠ シャンテン数が後退する。再考を勧める。",
      selNarrow: "🤔 有効牌枚数で劣る選択だ。",
      selOk: "👍 十分に許容範囲の選択だ。",
      wrapPlan: function (isEarly, core) {
        return (isEarly ? "配牌分析完了。この構成なら" : "盤面更新。現在の手牌では") + core + "を狙うのが最も合理的だ。";
      },
      wrapSubYaku: function (names) {
        return "場合によっては『" + names.join("』や『") + "』への変化も狙える。";
      },
      lookPrefix: "よく見てくれ。",
      maybeWaitEnd: "を待っている可能性が高い。",
      toneEnd: "だ。",
      goDiscard: "再クリックで打牌を実行してくれ。"
    }
  };

  function getActivePersona() {
    const prof = MJ.AssistantAvatar ? MJ.AssistantAvatar.getProfile() : null;
    const id = prof && prof.bodyId ? prof.bodyId : "f_blazer";
    return MJ.ASSISTANT_PERSONAS[id] || MJ.ASSISTANT_PERSONAS.f_blazer;
  }

  // ========================================================================
  // 他家の河（捨て牌）＆副露から「誰が何の役を狙っているか」を推測する読みエンジン
  // ========================================================================
  MJ.readOpponentTendency = function (opp, state) {
    const discards = opp.discards || [];
    const melds = opp.melds || [];
    const suitNames = ["萬子", "筒子", "索子"];

    // 捨て牌の統計
    const discSuits = [0, 0, 0];
    let discYaochu = 0;
    let discHonors = 0;
    let riichiTile = null;
    for (let i = 0; i < discards.length; i++) {
      const t = discards[i].tile.type;
      if (discards[i].isRiichiTile) riichiTile = discards[i].tile;
      if (t >= 27) discHonors++;
      else discSuits[MJ.tileSuit(t)]++;
      if (MJ.isYaochu(t)) discYaochu++;
    }

    // 副露の統計
    let ponKanCount = 0;
    let yakuhaiMeldName = "";
    const meldSuits = new Set();
    let meldHasHonor = false;
    let meldAllSimple = melds.length > 0;
    for (let m = 0; m < melds.length; m++) {
      const md = melds[m];
      if (md.kind === "pon" || md.kind === "daiminkan" || md.kind === "kakan" || md.kind === "ankan") {
        ponKanCount++;
      }
      const bt = md.baseType;
      if (bt >= 27) {
        meldHasHonor = true;
        meldAllSimple = false;
        if (bt >= 31 || bt === opp.seatWind || bt === state.roundWind) {
          yakuhaiMeldName = MJ.tileName(bt);
        }
      } else {
        meldSuits.add(MJ.tileSuit(bt));
        if (md.tiles.some(function (x) { return MJ.isYaochu(x.type); })) meldAllSimple = false;
      }
    }

    // 1. 染め手（混一色／清一色）の読み（門前序盤の誤爆を防ぎ、他2色の切り具合・副露・巡目を厳密評価）
    let bestDye = null;
    for (let s = 0; s < 3; s++) {
      const s1 = (s + 1) % 3;
      const s2 = (s + 2) % 3;
      const dTarget = discSuits[s];
      const d1 = discSuits[s1];
      const d2 = discSuits[s2];
      const otherDisc = d1 + d2;
      const meldsMatchSuit = melds.length === 0 || (meldSuits.size <= 1 && (meldSuits.size === 0 || meldSuits.has(s)));
      if (!meldsMatchSuit) continue;

      let conf = null;
      if (melds.length >= 2 && dTarget <= 1 && otherDisc >= 2) {
        conf = "high";
      } else if (melds.length === 1 && discards.length >= 4 && dTarget <= 1 &&
                 ((meldSuits.has(s) && otherDisc >= 3) || (d1 >= 1 && d2 >= 1 && otherDisc >= 4))) {
        conf = "mid";
      } else if (melds.length === 0 && opp.isRiichi && discards.length >= 6 &&
                 dTarget === 0 && d1 >= 2 && d2 >= 2 && otherDisc >= 5) {
        conf = "mid";
      } else if (melds.length === 0 && !opp.isRiichi && discards.length >= 9 &&
                 dTarget === 0 && d1 >= 2 && d2 >= 2 && otherDisc >= 6) {
        conf = "low";
      }

      if (conf) {
        const rankScore = (conf === "high" ? 300 : conf === "mid" ? 200 : 100) + otherDisc * 10 - dTarget * 25 + (meldSuits.has(s) ? 40 : 0);
        if (!bestDye || rankScore > bestDye.rankScore) {
          bestDye = { s, conf, rankScore, otherDisc };
        }
      }
    }
    if (bestDye) {
      const s = bestDye.s;
      const isChinitsu = discHonors >= 3 && !meldHasHonor;
      const yKey = isChinitsu ? "chinitsu" : "honitsu";
      const yName = isChinitsu ? "清一色（チンイツ）" : "混一色（ホンイツ）";
      const otherNames = suitNames[(s + 1) % 3] + "・" + suitNames[(s + 2) % 3];
      return {
        yakuKey: yKey,
        yakuName: yName,
        targetSuit: s,
        confidence: bestDye.conf,
        reason: opp.name + "さんの捨て牌は" + otherNames + "の両方が多く切られており" + suitNames[s] + "がほとんど見えないため、" + suitNames[s] + "の『" + yName + "』を狙っていると推測できます。",
        riichiTile
      };
    }

    // 2. 対々和（トイトイ）の読み（ポン・カン2回以上）
    if (ponKanCount >= 2) {
      return {
        yakuKey: "toitoi",
        yakuName: "対々和（トイトイ）",
        targetSuit: -1,
        reason: opp.name + "さんは同じ牌を3枚揃えるポン（刻子）を" + ponKanCount + "回仕掛けているため、『対々和（トイトイ）』で高打点を狙っていると推測できます。",
        riichiTile
      };
    }

    // 3. 国士無双の気配（中張牌ばかり切り、1・9・字牌がほぼゼロ）
    if (melds.length === 0 && discards.length >= 6 && discYaochu <= 1) {
      return {
        yakuKey: "kokushi",
        yakuName: "国士無双（コクシムソウ）",
        targetSuit: -1,
        reason: opp.name + "さんの捨て牌は2〜8の中張牌ばかりで1・9・字牌がほとんど切られていないため、『国士無双』や『七対子』など特殊な大物手を狙っている気配があります。",
        riichiTile
      };
    }

    // 4. 役牌の確定仕掛け
    if (yakuhaiMeldName) {
      return {
        yakuKey: "yakuhai",
        yakuName: "役牌（" + yakuhaiMeldName + "）",
        targetSuit: -1,
        reason: opp.name + "さんは『役牌（" + yakuhaiMeldName + "）』をすでにポンして役が確定しているため、テンパイが近いスピード仕掛けと推測できます。",
        riichiTile
      };
    }

    // 5. タンヤオ（断么九）の読み（1・9・字牌を多く切り、2〜8の副露またはリーチ）
    if ((meldAllSimple && melds.length >= 1) || (discards.length >= 5 && discYaochu >= 4 && (opp.isRiichi || melds.length >= 1))) {
      return {
        yakuKey: "tanyao",
        yakuName: "断么九（タンヤオ）",
        targetSuit: -1,
        reason: opp.name + "さんの捨て牌は1・9・字牌が多く切られているため、2〜8だけで揃える『断么九（タンヤオ）』を狙っていると推測できます。",
        riichiTile
      };
    }

    // 6. リーチ一般（門前・平和／リーチ＋手出し／ツモ切り・親リーチ警戒）
    if (opp.isRiichi) {
      const riichiDiscEntry = discards.find(function (d) { return d.isRiichiTile; });
      const tedashiNote = riichiDiscEntry && !riichiDiscEntry.isTsumogiri ? "手出しの" : "";
      const dealerNote = opp.isDealer ? "親のリーチなので失点1.5倍！特に慎重に。" : "";
      const rTxt = riichiTile ? tedashiNote + "リーチ宣言牌（横向き）の" + MJ.tileName(riichiTile.type, riichiTile.isRed) + "の周辺を含め、" : "";
      return {
        yakuKey: "riichi",
        yakuName: opp.isDealer ? "親の立直（リーチ）" : "立直（リーチ）",
        targetSuit: -1,
        reason: opp.name + "さんは門前で『立直（リーチ）』を宣言しています。" + dealerNote + rTxt + "捨て牌に通っていない牌（無スジ）は放銃リスクが高いです。",
        riichiTile
      };
    }

    // 7. 鳴いた直後の手出し／連続手出しによるテンパイ気配読み
    if (melds.length >= 2) {
      const recent3 = discards.slice(-3);
      const tedashiCnt = recent3.filter(function (d) { return !d.isTsumogiri; }).length;
      if (tedashiCnt >= 2) {
        return {
          yakuKey: yakuhaiMeldName ? "yakuhai" : "tanyao",
          yakuName: "仕掛けテンパイ警戒",
          targetSuit: -1,
          reason: opp.name + "さんは" + melds.length + "回鳴いたあとも手出しが続いており、手牌がテンパイ付近まで進んでいる気配があります。",
          riichiTile
        };
      }
    }

    return null;
  };

  // ---------------- 狙い役・あがりプラン随時診断（配牌直後〜毎巡更新） ----------------
  MJ.suggestTargetPlan = function (player, playerIdx, state) {
    const persona = getActivePersona();
    const all = player.hand.slice();
    for (let i = 0; i < player.melds.length; i++) {
      for (let j = 0; j < player.melds[i].tiles.length; j++) all.push(player.melds[i].tiles[j]);
    }
    const counts = MJ.countsFromTiles(all);
    const isMenzen = player.melds.every(function (m) { return m.kind === "ankan"; });
    const doraSet = getDoraTypeSet(state);
    const isEarly = player.discards.length === 0;
    const riichiOpps = state.players.filter(function (p, idx) { return idx !== playerIdx && p.isRiichi; });
    const curShanten = MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length);

    let doraCount = 0;
    for (let i = 0; i < all.length; i++) {
      if (all[i].isRed) doraCount++;
      if (doraSet.has(all[i].type)) doraCount++;
    }

    if (playerIdx === 0 && state.yakumanPractice && state.yakumanTarget && MJ.YAKUMAN_PRESETS[state.yakumanTarget]) {
      const yp = MJ.YAKUMAN_PRESETS[state.yakumanTarget];
      const ruleHint = yp.menzenOnly ? "（門前限定・鳴かずに！）" : "（ポン活用OK！）";
      return {
        yakuKey: yp.id,
        planTag: "👑 役満練習：" + yp.name,
        planText: persona.wrapPlan(isEarly, "役満『" + yp.name + "』" + ruleHint)
      };
    }

    if (riichiOpps.length > 0 && curShanten >= 2 && !player.isRiichi) {
      return {
        yakuKey: "defense",
        planTag: "🛡 方針：守備・ベタオリ",
        planText: persona.wrapPlan(false, "『ベタオリ（現物・安全牌で守備）』")
      };
    }

    if (player.isRiichi) {
      return {
        yakuKey: "riichi",
        planTag: "🔥 狙い：立直（リーチ）和了",
        planText: persona.wrapPlan(false, "『立直（リーチ）』でのツモ・ロン和了")
      };
    }

    const suitCounts = [0, 0, 0];
    let honors = 0, yaochuCount = 0, yaochuKinds = 0, pairCount = 0, tripletCount = 0;
    for (let t = 0; t < 34; t++) {
      const c = counts[t];
      if (c === 0) continue;
      if (t >= 27) honors += c;
      else suitCounts[MJ.tileSuit(t)] += c;
      if (MJ.isYaochu(t)) { yaochuCount += c; yaochuKinds++; }
      if (c >= 2) pairCount++;
      if (c >= 3) tripletCount++;
    }

    const yakuhaiTypes = [31, 32, 33, player.seatWind, state.roundWind];
    const seenYaku = new Set();
    const yakuTriplets = [];
    const yakuPairs = [];
    for (let i = 0; i < yakuhaiTypes.length; i++) {
      const yt = yakuhaiTypes[i];
      if (seenYaku.has(yt)) continue;
      seenYaku.add(yt);
      if (counts[yt] >= 3) yakuTriplets.push(MJ.tileName(yt));
      else if (counts[yt] === 2) yakuPairs.push(MJ.tileName(yt));
    }

    const suitNames = ["萬子", "筒子", "索子"];
    let bestSuit = 0;
    if (suitCounts[1] > suitCounts[bestSuit]) bestSuit = 1;
    if (suitCounts[2] > suitCounts[bestSuit]) bestSuit = 2;
    const maxSuitCnt = suitCounts[bestSuit];
    const doraSuffix = doraCount >= 2 ? "（ドラ" + doraCount + "枚で満貫クラス！）" : doraCount === 1 ? "（ドラ1枚付き）" : "";
    const hasChiMeld = player.melds.some(function (m) { return m.kind === "chi"; });
    const hasYaochuMeld = player.melds.some(function (m) { return m.tiles.some(function (x) { return MJ.isYaochu(x.type); }); });
    const hasMidMeld = player.melds.some(function (m) {
      return m.tiles.every(function (x) { return x.type < 27 && ((x.type % 9) + 1) >= 4 && ((x.type % 9) + 1) <= 6; });
    });

    // ---- 補助役・変化役スキャナ（三色同順・一気通貫・一盃口・チャンタ・七対子・対々和・三暗刻・小三元など） ----
    let bestSanshoku = null; // { k, total, label }
    for (let k = 0; k <= 6; k++) {
      let h0 = 0, h1 = 0, h2 = 0;
      for (let d = 0; d < 3; d++) {
        if (counts[k + d] > 0) h0++;
        if (counts[9 + k + d] > 0) h1++;
        if (counts[18 + k + d] > 0) h2++;
      }
      const tot = h0 + h1 + h2;
      if (h0 >= 1 && h1 >= 1 && h2 >= 1 && tot >= 6 && player.melds.length <= 2) {
        if (!bestSanshoku || tot > bestSanshoku.total) {
          bestSanshoku = { k, total: tot, label: "三色同順（" + (k + 1) + "・" + (k + 2) + "・" + (k + 3) + "）" };
        }
      }
    }

    let bestIttsu = null; // { s, kinds, label }
    for (let s = 0; s < 3; s++) {
      let kinds = 0, low = 0, mid = 0, high = 0;
      for (let n = 0; n < 9; n++) {
        if (counts[s * 9 + n] > 0) {
          kinds++;
          if (n <= 2) low++; else if (n <= 5) mid++; else high++;
        }
      }
      if (kinds >= 6 && low >= 1 && mid >= 1 && high >= 1) {
        if (!bestIttsu || kinds > bestIttsu.kinds) {
          bestIttsu = { s, kinds, label: "一気通貫（" + suitNames[s] + "）" };
        }
      }
    }

    let hasIipeikouChance = false;
    if (isMenzen) {
      for (let s = 0; s < 3 && !hasIipeikouChance; s++) {
        for (let k = 0; k <= 6; k++) {
          const dupSum = Math.min(2, counts[s * 9 + k]) + Math.min(2, counts[s * 9 + k + 1]) + Math.min(2, counts[s * 9 + k + 2]);
          if (dupSum >= 5) { hasIipeikouChance = true; break; }
        }
      }
    }

    let mid456Count = 0;
    for (let s = 0; s < 3; s++) {
      mid456Count += counts[s * 9 + 3] + counts[s * 9 + 4] + counts[s * 9 + 5];
    }

    const dragonPairs = (counts[31] >= 2 ? 1 : 0) + (counts[32] >= 2 ? 1 : 0) + (counts[33] >= 2 ? 1 : 0);
    const dragonTotal = counts[31] + counts[32] + counts[33];

    let bestDoukou = null;
    for (let n = 0; n < 9; n++) {
      const c0 = counts[n], c1 = counts[9 + n], c2 = counts[18 + n];
      const ge2 = (c0 >= 2 ? 1 : 0) + (c1 >= 2 ? 1 : 0) + (c2 >= 2 ? 1 : 0);
      if (ge2 >= 2 && c0 >= 1 && c1 >= 1 && c2 >= 1) {
        bestDoukou = { n, label: "三色同刻（" + (n + 1) + "）" };
        break;
      }
    }

    let shuntsuLike = 0;
    for (let s = 0; s < 3; s++) {
      for (let n = 0; n < 8; n++) {
        if (counts[s * 9 + n] > 0 && counts[s * 9 + n + 1] > 0) {
          shuntsuLike++;
          n++;
        }
      }
    }

    function buildSubYaku(primaryKey) {
      const list = [];
      const used = new Set([primaryKey]);
      function addSub(key, label) {
        if (used.has(key) || list.length >= 2) return;
        used.add(key);
        list.push({ key, label });
      }
      // 初心者が覚えたい高打点・手役ルートを優先的に提示
      if (bestSanshoku) addSub("sanshoku", bestSanshoku.label);
      if (bestIttsu) addSub("ittsu", bestIttsu.label);
      if (hasIipeikouChance) addSub("iipeikou", "一盃口");
      if (dragonPairs >= 2 && dragonTotal >= 5) addSub("shousangen", "小三元");
      if (bestDoukou) addSub("sanshoku_doukou", bestDoukou.label);
      if (!hasMidMeld && mid456Count <= 2 && yaochuCount >= 6) {
        if (honors === 0) addSub("junchan", "純全帯么九（ジュンチャン）");
        else addSub("chanta", "混全帯么九（チャンタ）");
      }
      if (isMenzen && tripletCount >= 2) addSub("sanankou", "三暗刻");
      if (isMenzen && pairCount >= 3) addSub("chiitoi", "七対子");
      if (!hasChiMeld && (tripletCount >= 2 || (tripletCount >= 1 && pairCount >= 3) || pairCount >= 4)) addSub("toitoi", "対々和");
      if (maxSuitCnt + honors >= 8 && maxSuitCnt >= 5 && primaryKey !== "chinitsu") addSub("honitsu", "混一色（" + suitNames[bestSuit] + "）");
      if (!hasYaochuMeld && yaochuCount <= 3) addSub("tanyao", "断么九（タンヤオ）");
      if (yakuPairs.length > 0 && primaryKey !== "yakuhai") addSub("yakuhai", "役牌（" + yakuPairs[0] + "）");
      if (isMenzen && yakuTriplets.length === 0 && tripletCount === 0 && honors <= 2 && shuntsuLike >= 2 && primaryKey !== "riichi") {
        addSub("pinfu", "平和（ピンフ）");
      }
      return list;
    }

    function finalizePlan(yakuKey, planTag, coreText) {
      const subYaku = buildSubYaku(yakuKey);
      const subNote = subYaku.length > 0
        ? " " + persona.wrapSubYaku(subYaku.map(function (x) { return x.label; }))
        : "";
      return {
        yakuKey: yakuKey,
        planTag: planTag,
        planText: persona.wrapPlan(isEarly, coreText) + doraSuffix + subNote,
        subYaku: subYaku
      };
    }

    if (isMenzen && isEarly && yaochuKinds >= 9) {
      return {
        yakuKey: "kokushi",
        planTag: "👑 狙い：国士無双",
        planText: persona.wrapPlan(isEarly, "么九牌" + yaochuKinds + "種の『国士無双（役満）』"),
        subYaku: []
      };
    }

    if (maxSuitCnt >= 10 && honors === 0) {
      return finalizePlan("chinitsu", "🎯 狙い：清一色（" + suitNames[bestSuit] + "）", suitNames[bestSuit] + "の『清一色（チンイツ）』");
    }
    if (maxSuitCnt + honors >= 10 && maxSuitCnt >= 7) {
      return finalizePlan("honitsu", "🎯 狙い：混一色（" + suitNames[bestSuit] + "）", suitNames[bestSuit] + "と字牌の『混一色（ホンイツ）』");
    }

    if (isMenzen && pairCount >= 4 && tripletCount <= 1) {
      return finalizePlan("chiitoi", "🎯 狙い：七対子（チートイツ）", "対子" + pairCount + "組を活かした『七対子（チートイツ）』");
    }

    if (!hasChiMeld && tripletCount >= 2 && pairCount >= 4) {
      return finalizePlan("toitoi", "🎯 狙い：対々和（トイトイ）", "ポンを活用した『対々和（トイトイ）』");
    }

    if (yakuTriplets.length > 0) {
      const yName = yakuTriplets.join("・");
      return finalizePlan("yakuhai", "🎯 狙い：役牌（" + yName + "）", "『役牌（" + yName + "）』でのスピード和了");
    }
    if (yakuPairs.length > 0 && (!isMenzen || yaochuCount >= 3 || pairCount === 1)) {
      const yName = yakuPairs[0];
      return finalizePlan("yakuhai", "🎯 狙い：役牌（" + yName + "）ポン", "『" + yName + "』ポンからの『役牌』和了");
    }

    if (bestSanshoku && bestSanshoku.total >= 7) {
      return finalizePlan("sanshoku", "🎯 狙い：" + bestSanshoku.label, "3色揃う『" + bestSanshoku.label + "』");
    }

    if (bestIttsu && bestIttsu.kinds >= 7) {
      return finalizePlan("ittsu", "🎯 狙い：" + bestIttsu.label, suitNames[bestIttsu.s] + "1〜9の『一気通貫（イッツー）』");
    }

    if (yaochuCount <= 2 && !hasYaochuMeld) {
      return finalizePlan("tanyao", "🎯 狙い：断么九（タンヤオ）" + (doraCount > 0 ? "・ドラ" + doraCount : ""), "2〜8だけで揃える『断么九（タンヤオ）』");
    }

    if (isMenzen) {
      const hasYakuHead = yakuPairs.length > 0;
      const yKey = doraCount >= 2 ? "dora_speed" : hasYakuHead ? "riichi" : "pinfu";
      const goalName = doraCount >= 2 ? "リーチ・ドラ" + doraCount + "（満貫）" : hasYakuHead ? "立直（リーチ）" : "立直・平和（ピンフ）";
      return finalizePlan(yKey, "🎯 狙い：" + goalName, "門前での『" + goalName + "』");
    }

    return finalizePlan("dora_speed", "🎯 狙い：スピード和了", "鳴きを活かした『スピード和了』");
  };

  // ---------------- アシスタント専用：最適打牌＆状況アドバイス解析（4キャラ別口調） ----------------
  MJ.analyzeForAssistant = function (state, playerIdx) {
    const persona = getActivePersona();
    const player = state.players[playerIdx];
    const visibleCounts = MJ.getVisibleCounts(state, playerIdx);
    const riichiOpps = state.players.filter(function (p, idx) { return idx !== playerIdx && p.isRiichi; });
    const plan = MJ.suggestTargetPlan(player, playerIdx, state);
    const yakuInfo = MJ.YAKU_GUIDE[plan.yakuKey] || MJ.YAKU_GUIDE.pinfu;

    if (state.phase === "player_draw" && state.turn === playerIdx) {
      const uk = MJ.calcUkeire(player.hand, player.melds.length, visibleCounts);
      return {
        mood: riichiOpps.length > 0 ? "warn" : uk.shanten === 0 ? "riichi" : "calm",
        shanten: uk.shanten,
        ukeire: uk.totalRem,
        waits: uk.waits,
        recommendedTile: null,
        topCandidates: [],
        planTag: plan.planTag,
        planText: plan.planText,
        yakuInfo,
        headline: persona.drawHead,
        message: plan.planText
      };
    }

    if (state.phase === "call_prompt" && state.pendingPlayerCall) {
      const opts = state.pendingPlayerCall.options;
      const tile = state.pendingPlayerCall.tile;
      const tName = MJ.tileName(tile.type, tile.isRed);
      if (opts.ron) {
        const isYakumanRon = opts.ron.isYakuman;
        const ronYakuInfo =
          state.yakumanPractice && state.yakumanTarget && MJ.YAKU_GUIDE[state.yakumanTarget]
            ? MJ.YAKU_GUIDE[state.yakumanTarget]
            : MJ.YAKU_GUIDE.riichi;
        return {
          mood: "celebrate",
          shanten: -1,
          ukeire: 0,
          waits: [],
          recommendedTile: null,
          topCandidates: [],
          planTag: isYakumanRon ? "👑 役満ロン和了チャンス！！" : "🎉 ロン和了チャンス！",
          planText: "和了可能！",
          yakuInfo: ronYakuInfo,
          headline: persona.ronHead,
          message: tName + " でロン可能（" + (isYakumanRon ? "役満・" : opts.ron.han + "翻・") + opts.ron.totalPoints.toLocaleString() + "点）" + persona.toneEnd
        };
      }
      // 役満練習モード時の鳴きナビゲーション
      if (state.yakumanPractice && state.yakumanTarget && MJ.YAKUMAN_PRESETS[state.yakumanTarget]) {
        const yp = MJ.YAKUMAN_PRESETS[state.yakumanTarget];
        if (yp.menzenOnly) {
          return {
            mood: "warn",
            shanten: MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length),
            ukeire: 0,
            waits: [],
            recommendedTile: null,
            topCandidates: [],
            planTag: plan.planTag,
            planText: plan.planText,
            yakuInfo,
            headline: "⚠ 門前限定の役満！ここはパス",
            message: "『" + yp.name + "』は鳴くと成立しない役満なので、ここは必ず「パス」を選びましょう！"
          };
        }
        const needCall = yp.isKeepTile(tile.type, 2, state.yakumanSuit || 0, MJ.countsFromTiles(player.hand));
        if (opts.pon && needCall) {
          return {
            mood: "push",
            shanten: MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length),
            ukeire: 0,
            waits: [],
            recommendedTile: null,
            topCandidates: [],
            planTag: plan.planTag,
            planText: plan.planText,
            yakuInfo,
            headline: "🔥 「ポン」して役満へ一気に前進！",
            message: tName + " は『" + yp.name + "』の必須牌！迷わず「ポン」して刻子を確定させましょう！"
          };
        }
      }
      const aiRec = MJ.chooseAiCall(player, playerIdx, opts, tile, state);
      if (aiRec.action === "pon") {
        return {
          mood: "push",
          shanten: MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length),
          ukeire: 0,
          waits: [],
          recommendedTile: null,
          topCandidates: [],
          planTag: plan.planTag,
          planText: plan.planText,
          yakuInfo,
          headline: persona.ponHead,
          message: tName + " をポンして進めるのが有効" + persona.toneEnd + " " + plan.planText
        };
      }
      if (aiRec.action === "chi") {
        return {
          mood: "push",
          shanten: MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length),
          ukeire: 0,
          waits: [],
          recommendedTile: null,
          topCandidates: [],
          planTag: plan.planTag,
          planText: plan.planText,
          yakuInfo,
          headline: persona.chiHead,
          message: tName + " をチーしてテンパイへ迫る手も有力" + persona.toneEnd
        };
      }
      return {
        mood: "calm",
        shanten: MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length),
        ukeire: 0,
        waits: [],
        recommendedTile: null,
        topCandidates: [],
        planTag: plan.planTag,
        planText: plan.planText,
        yakuInfo,
        headline: persona.passHead,
        message: "門前を保ったほうが有利" + persona.toneEnd + " " + plan.planText
      };
    }

    if (state.phase === "player_discard" && state.turn === playerIdx) {
      if (MJ.calcShanten(MJ.countsFromTiles(player.hand), player.melds.length) === -1) {
        const winTile = player.lastDrawn || player.hand[player.hand.length - 1];
        const res = MJ.evaluateWin({
          handTiles: player.hand,
          melds: player.melds,
          winTile,
          isTsumo: true,
          isRiichi: player.isRiichi,
          isDoubleRiichi: player.isDoubleRiichi,
          isIppatsu: player.ippatsuEligible,
          isHaitei: state.wall.length === 0,
          isRinshan: player.justDrewRinshan,
          isTenhou: state.firstTurnUninterrupted && player.isDealer && player.discards.length === 0,
          isChiihou: state.firstTurnUninterrupted && !player.isDealer && player.discards.length === 0,
          seatWind: player.seatWind,
          roundWind: state.roundWind,
          doraIndicators: state.doraIndicators,
          uraIndicators: state.uraIndicators,
          isDealer: player.isDealer,
          rules: state.rules
        });
        if (res) {
          return {
            mood: "celebrate",
            shanten: -1,
            ukeire: 0,
            waits: [],
            recommendedTile: null,
            topCandidates: [],
            planTag: "🎉 ツモ和了確定！",
            planText: "ツモ和了！",
            yakuInfo,
            headline: persona.tsumoHead,
            message: res.han + "翻（" + res.totalPoints + "点）で和了確定！上の「ツモ和了！」ボタンを押してください。"
          };
        }
      }

      if (player.isRiichi) {
        const t = player.lastDrawn || player.hand[player.hand.length - 1];
        return {
          mood: "riichi",
          shanten: 0,
          ukeire: 0,
          waits: [],
          recommendedTile: t,
          topCandidates: [],
          planTag: plan.planTag,
          planText: plan.planText,
          yakuInfo: MJ.YAKU_GUIDE.riichi,
          headline: "リーチ中：打 " + MJ.tileName(t.type, t.isRed),
          message: "リーチ中なのでツモった " + MJ.tileName(t.type, t.isRed) + " をそのまま切ります。和了牌を待ちましょう！"
        };
      }

      const scored = MJ.scoreDiscardCandidates(player, playerIdx, state, "pro");
      const best = scored[0];
      const top3 = scored.slice(0, 3);
      // 推奨打牌を切った後の手牌で狙い役を診断し、狙い役とおすすめ打牌の矛盾を完全に防ぐ
      const postBestPlayer = Object.assign({}, player, {
        hand: player.hand.filter(function (t) { return t.id !== best.tile.id; })
      });
      const consistentPlan = MJ.suggestTargetPlan(postBestPlayer, playerIdx, state);
      const consistentYaku = MJ.YAKU_GUIDE[consistentPlan.yakuKey] || yakuInfo;

      const riichiIds = MJ.getRiichiDiscardIds(player);
      const canRiichiBest = riichiIds.indexOf(best.tile.id) >= 0 && state.wall.length >= 4;
      const bName = MJ.tileName(best.tile.type, best.tile.isRed);
      const waitNames = best.waits.slice(0, 4).map(function (w) { return MJ.tileName(w.type); }).join("・");
      const moreWaits = best.waits.length > 4 ? " など" : "";
      const mySit = MJ.getScoreSituation(player, playerIdx, state);
      const jankiOpp = state.players.find(function (p, idx) { return idx !== playerIdx && p.aiLevel === "janki"; });
      const jankiAlert = jankiOpp && player.discards.length === 0
        ? " 【⚠最強ボス警告】相手は伝説の『" + jankiOpp.name + "』！ダマテンと絞りに要注意です！"
        : "";
      const sitPrefix = mySit.isAllLast
        ? (mySit.rank === 1 ? "【オーラス・1位】放銃厳禁！" : "【オーラス・" + mySit.rank + "位】逆転のチャンス！") + " "
        : (mySit.protectLead ? "【トップ目】無理せず安全重視。" + " " : mySit.needBigHand ? "【ラス目】ドラ・高打点を意識！" + " " : "");

      let mood = "think";
      let headline = persona.bestHead(bName);
      let msg = "";
      let activeYaku = consistentYaku;

      if (canRiichiBest && !best.isFolding) {
        mood = "riichi";
        headline = persona.riichiHead(bName);
        activeYaku = MJ.YAKU_GUIDE.riichi;
        const dealerPress = player.isDealer ? "親の先制リーチは相手を降ろす圧力も絶大！" : "";
        const damaNote = mySit.isAllLast && mySit.rank === 1 ? "（※役があればダマで逃げ切るのも有力！）" : "";
        msg = sitPrefix + dealerPress + bName + " を切ってリーチすると " + waitNames + moreWaits + " 待ち（残" + best.ukeire + "枚）" + persona.toneEnd + damaNote;
      } else if (best.isFolding) {
        mood = "warn";
        headline = persona.foldHead(bName);
        activeYaku = MJ.YAKU_GUIDE.defense;
        const anyDealerR = riichiOpps.some(function (o) { return o.isDealer; });
        const safetyWord = best.danger === 0 ? "相手の現物（完全安全牌）" : best.danger <= 25 ? "通りやすい牌" : "最も危険度が低い牌";
        msg = sitPrefix + (anyDealerR ? "親のリーチなので徹底ベタオリ推奨！ " : "") + consistentPlan.planText + " " + safetyWord + "の " + bName + "（危険度" + best.danger + "%）が安心" + persona.toneEnd;
      } else if (best.shanten === 0) {
        mood = "push";
        headline = persona.tenpaiHead(bName);
        msg = sitPrefix + bName + " 切りでテンパイ！待ちは " + waitNames + moreWaits + "（残" + best.ukeire + "枚）" + persona.toneEnd;
      } else {
        mood = riichiOpps.length > 0 ? "warn" : "think";
        const dangerTxt = riichiOpps.length > 0 ? "・危険度" + best.danger + "%" : "";
        let proNote = "";
        if (best.proCutReason === "early_cut_yakuhai") {
          proNote = "（好手の序盤なので、相手に重なる前に生牌の " + bName + " から先切りするのがプロ流！）";
        } else if (best.type < 27 && riichiOpps.length === 0) {
          const keptSafe = scored.find(function (c) { return c.proKeepReason === "safe_honor"; });
          const keptSqueeze = scored.find(function (c) { return c.proKeepReason === "squeeze_yakuhai"; });
          const keptVal = scored.find(function (c) { return c.proKeepReason === "value_honor"; });
          if (keptSqueeze) {
            proNote = "（生牌の " + MJ.tileName(keptSqueeze.type) + " は相手に鳴かれないよう絞って抱え、" + bName + " から切るのがプロ流！）";
          } else if (keptSafe) {
            proNote = "（" + MJ.tileName(keptSafe.type) + " はリーチ対策の安全牌（保険）として残し、先に " + bName + " を整理するのがプロ流！）";
          } else if (keptVal && MJ.isTerminal(best.type)) {
            proNote = "（重なれば役が確定する " + MJ.tileName(keptVal.type) + " を残し、端牌の " + bName + " から処理するのが有利！）";
          }
        }
        msg = sitPrefix + consistentPlan.planText + " まずは " + bName + " 切り（有効" + best.ukeire + "枚" + dangerTxt + "）がベスト" + persona.toneEnd + (proNote ? " " + proNote : "") + jankiAlert;
      }

      return {
        mood,
        shanten: best.shanten,
        ukeire: best.ukeire,
        waits: best.waits,
        recommendedTile: best.tile,
        topCandidates: top3,
        planTag: consistentPlan.planTag,
        planText: consistentPlan.planText,
        subYaku: consistentPlan.subYaku || [],
        yakuInfo: activeYaku,
        headline,
        message: msg
      };
    }

    const uk = MJ.calcUkeire(player.hand, player.melds.length, visibleCounts);
    const turnOpp = state.players[state.turn];
    const oppRead = turnOpp && state.turn !== playerIdx ? MJ.readOpponentTendency(turnOpp, state) : null;
    return {
      mood: riichiOpps.length > 0 ? "warn" : "calm",
      shanten: uk.shanten,
      ukeire: uk.totalRem,
      waits: uk.waits,
      recommendedTile: null,
      topCandidates: [],
      planTag: plan.planTag,
      planText: plan.planText,
      subYaku: plan.subYaku || [],
      yakuInfo: oppRead && MJ.YAKU_GUIDE[oppRead.yakuKey] ? MJ.YAKU_GUIDE[oppRead.yakuKey] : yakuInfo,
      headline: persona.thinkWaitHead(turnOpp ? turnOpp.name : "相手"),
      message: oppRead ? oppRead.reason : plan.planText
    };
  };

  // ---------------- 捨て牌から具体的な「根拠牌」と「待ち候補」を抽出する教育ヘルパー ----------------
  function describePredictedWaits(tile, opp, read) {
    const tName = MJ.tileName(tile.type, tile.isRed);
    const suitNames = ["萬子", "筒子", "索子"];
    // フリテン（相手本人の捨て牌）も必ず除外して矛盾を防ぐ
    const safeSet = new Set(opp.safeTypes || []);
    const oppDiscs = opp.discards || [];
    for (let i = 0; i < oppDiscs.length; i++) {
      safeSet.add(oppDiscs[i].tile.type);
    }

    // 染め手（混一色・清一色）
    if (read && (read.yakuKey === "honitsu" || read.yakuKey === "chinitsu") && read.targetSuit >= 0) {
      const sName = suitNames[read.targetSuit];
      if (tile.type < 27 && MJ.tileSuit(tile.type) === read.targetSuit) {
        const n = (tile.type % 9) + 1;
        const base = read.targetSuit * 9;
        const pairs = [];
        if (n >= 4 && !safeSet.has(base + n - 4)) pairs.push(MJ.tileName(base + n - 4) + "・" + tName);
        if (n <= 6 && !safeSet.has(base + n + 2)) pairs.push(tName + "・" + MJ.tileName(base + n + 2));
        if (pairs.length > 0) return "「" + pairs.join("」や「") + "」などの" + sName;
        return "「" + tName + "」をはじめとした" + sName;
      }
      return "「" + tName + "」などの字牌や" + sName;
    }

    // 国士無双
    if (read && read.yakuKey === "kokushi") {
      return "「" + tName + "」など場に少ない1・9・字牌";
    }

    // 対々和
    if (read && read.yakuKey === "toitoi") {
      return "「" + tName + "」などのシャンポン・単騎待ち";
    }

    // 断么九（タンヤオ）
    if (read && read.yakuKey === "tanyao" && tile.type < 27) {
      const n = (tile.type % 9) + 1;
      const base = MJ.tileSuit(tile.type) * 9;
      const pairs = [];
      if (n >= 5 && !safeSet.has(base + n - 4)) pairs.push(MJ.tileName(base + n - 4) + "・" + tName);
      if (n <= 5 && !safeSet.has(base + n + 2)) pairs.push(tName + "・" + MJ.tileName(base + n + 2));
      if (pairs.length > 0) return "「" + pairs.join("」や「") + "」など2〜8の中張牌";
      return "「" + tName + "」などの2〜8の中張牌";
    }

    // リーチ宣言牌のそば（またぎスジ・隣接牌）
    if (opp.isRiichi && read && read.riichiTile && tile.type < 27 && read.riichiTile.type < 27 &&
        MJ.tileSuit(tile.type) === MJ.tileSuit(read.riichiTile.type) &&
        Math.abs((tile.type % 9) - (read.riichiTile.type % 9)) <= 2) {
      const rSuit = MJ.tileSuit(read.riichiTile.type) * 9;
      const rn = (read.riichiTile.type % 9) + 1;
      const near = [];
      if (rn > 1) near.push(MJ.tileName(rSuit + rn - 2));
      if (rn < 9) near.push(MJ.tileName(rSuit + rn));
      const nearTxt = near.indexOf(tName) >= 0 ? near.join("・") : tName;
      return "宣言牌そばの「" + nearTxt + "」周辺";
    }

    // 数牌の一般的な両面スジ推測
    if (tile.type < 27) {
      const n = (tile.type % 9) + 1;
      const base = MJ.tileSuit(tile.type) * 9;
      const sujiWaits = [];
      if (n >= 4 && !safeSet.has(base + n - 4)) sujiWaits.push(MJ.tileName(base + n - 4) + "・" + tName);
      if (n <= 6 && !safeSet.has(base + n + 2)) sujiWaits.push(tName + "・" + MJ.tileName(base + n + 2));
      if (sujiWaits.length > 0) {
        return "「" + sujiWaits.join("」や「") + "」の両面待ちなど";
      }
      return "「" + tName + "」のカンチャン・単騎・シャンポン待ち";
    }

    return "「" + tName + "」のシャンポン・単騎待ち";
  }

  function extractRiverEvidence(opp, oppIdx, read, tile) {
    const discards = opp.discards || [];
    const melds = opp.melds || [];
    const picked = [];
    const seenIds = new Set();

    function addRiverTile(t) {
      if (!t || seenIds.has(t.id) || picked.length >= 3) return;
      seenIds.add(t.id);
      picked.push({ playerIdx: oppIdx, tileId: t.id, zone: "river", mode: "danger", name: MJ.tileName(t.type, t.isRed) });
    }
    function addMeldTile(t) {
      if (!t || seenIds.has(t.id) || picked.length >= 3) return;
      seenIds.add(t.id);
      picked.push({ playerIdx: oppIdx, tileId: t.id, zone: "meld", mode: "danger", name: MJ.tileName(t.type, t.isRed) });
    }

    // リーチ宣言牌は最優先の根拠！
    const riichiDisc = discards.find(function (d) { return d.isRiichiTile; });
    if (riichiDisc) addRiverTile(riichiDisc.tile);

    if (read && (read.yakuKey === "honitsu" || read.yakuKey === "chinitsu") && read.targetSuit >= 0) {
      // 他色の捨て牌（および余り牌があればそれも含める）を根拠として抽出
      for (let i = discards.length - 1; i >= 0 && picked.length < 3; i--) {
        const dt = discards[i].tile;
        if (dt.type < 27 && MJ.tileSuit(dt.type) !== read.targetSuit) addRiverTile(dt);
      }
    } else if (read && read.yakuKey === "tanyao") {
      // 1・9・字牌の捨て牌を根拠として抽出
      for (let i = 0; i < discards.length && picked.length < 3; i++) {
        if (MJ.isYaochu(discards[i].tile.type)) addRiverTile(discards[i].tile);
      }
    } else if (read && read.yakuKey === "kokushi") {
      // 2〜8の中張牌ばかりの捨て牌を根拠として抽出
      for (let i = discards.length - 1; i >= 0 && picked.length < 3; i--) {
        if (MJ.isSimple(discards[i].tile.type)) addRiverTile(discards[i].tile);
      }
    } else if (read && read.yakuKey === "toitoi") {
      // ポンしている副露牌＋直近の捨て牌
      for (let m = 0; m < melds.length && picked.length < 2; m++) {
        if (melds[m].tiles && melds[m].tiles[0]) addMeldTile(melds[m].tiles[0]);
      }
      if (discards.length > 0) addRiverTile(discards[discards.length - 1].tile);
    } else if (read && read.yakuKey === "yakuhai") {
      for (let m = 0; m < melds.length && picked.length < 2; m++) {
        if (melds[m].baseType >= 27 && melds[m].tiles && melds[m].tiles[0]) addMeldTile(melds[m].tiles[0]);
      }
      if (discards.length > 0) addRiverTile(discards[discards.length - 1].tile);
    }

    // まだ根拠牌が足りない場合は直近の捨て牌（または宣言牌と近い色）を補完
    if (picked.length === 0 && discards.length > 0) {
      addRiverTile(discards[discards.length - 1].tile);
      if (discards.length >= 2) addRiverTile(discards[discards.length - 2].tile);
    }

    const labelParts = picked.map(function (x) {
      if (riichiDisc && x.tileId === riichiDisc.tile.id) return "リーチ宣言牌の" + x.name;
      if (x.zone === "meld") return x.name + "の鳴き";
      return x.name;
    });
    return {
      evidenceTiles: picked,
      evidenceLabel: labelParts.join("・")
    };
  }

  function extractGenbutsuEvidence(state, playerIdx, tile) {
    const list = [];
    for (let p = 0; p < 4; p++) {
      if (p === playerIdx) continue;
      const opp = state.players[p];
      if (!opp.isRiichi) continue;
      const match = (opp.discards || []).find(function (d) { return d.tile.type === tile.type; });
      if (match) {
        list.push({ playerIdx: p, tileId: match.tile.id, zone: "river", mode: "safe", oppName: opp.name });
      }
    }
    return list;
  }

  // ---------------- 牌シングルクリック選択から1秒後の個別診断（河読み・役推測・根拠牌フラッシュ対応） ----------------
  MJ.evaluateSelectedTileForAssistant = function (state, playerIdx, tile) {
    const persona = getActivePersona();
    const player = state.players[playerIdx];
    const visibleCounts = MJ.getVisibleCounts(state, playerIdx);
    const doraSet = getDoraTypeSet(state);
    const plan = MJ.suggestTargetPlan(player, playerIdx, state);
    const planYaku = MJ.YAKU_GUIDE[plan.yakuKey] || MJ.YAKU_GUIDE.pinfu;
    const tName = MJ.tileName(tile.type, tile.isRed);
    const isDora = tile.isRed || doraSet.has(tile.type);

    if (player.isRiichi) {
      return {
        mood: "riichi",
        headline: "リーチ中：そのまま打牌OK！",
        message: tName + " をツモ切りします。" + persona.goDiscard,
        planTag: plan.planTag,
        yakuInfo: MJ.YAKU_GUIDE.riichi,
        evidenceTiles: []
      };
    }

    // 他家ごとの危険度＋河から推測した狙い役をチェック！
    let worstDanger = 0;
    let worstOpp = null;
    let worstOppIdx = -1;
    let worstIsRiichi = false;
    let worstRead = null;
    let anyRiichi = false;
    let allGenbutsu = true;
    let safeExplain = "";

    for (let p = 0; p < 4; p++) {
      if (p === playerIdx) continue;
      const opp = state.players[p];
      const read = MJ.readOpponentTendency(opp, state);
      const oppDiscSet = new Set();
      for (let k = 0; k < (opp.discards || []).length; k++) {
        oppDiscSet.add(opp.discards[k].tile.type);
      }
      let d = 0;

      if (opp.isRiichi) {
        anyRiichi = true;
        d = MJ.calcTileDangerAgainst(tile.type, opp, visibleCounts);
        if (d > 0) allGenbutsu = false;
        // スジ・壁などの理由も記録
        if (d === 0 && !safeExplain) {
          safeExplain = opp.name + "さんの捨て牌にすでに通っている『現物』";
        }
        // リーチ宣言牌のそばなら危険度上乗せ
        if (read && read.riichiTile && tile.type < 27 && read.riichiTile.type < 27 &&
            MJ.tileSuit(tile.type) === MJ.tileSuit(read.riichiTile.type) &&
            Math.abs((tile.type % 9) - (read.riichiTile.type % 9)) <= 2 && d > 0) {
          d = Math.min(96, d + 10);
        }
      } else if (oppDiscSet.has(tile.type)) {
        // 相手本人の捨て牌（現物・フリテン）はロンされない
        d = 0;
      } else if (read && read.targetSuit >= 0 && tile.type < 27 && MJ.tileSuit(tile.type) === read.targetSuit) {
        // 染め手（混一色／清一色）のターゲット色：副露数と巡目に応じて現実的に校正
        const dCnt = (opp.discards || []).length;
        if (opp.melds.length >= 2) {
          d = Math.min(76, 54 + Math.min(20, dCnt * 2));
        } else if (opp.melds.length === 1) {
          d = Math.min(58, 30 + Math.min(24, dCnt * 2));
        } else {
          // 門前・ノーリーチ（終盤9巡目以降の明確な染め河のみ）は控えめに表示
          d = Math.min(38, 22 + Math.max(0, (dCnt - 8) * 3));
        }
      } else if (read && read.yakuKey === "honitsu" && tile.type >= 27 && visibleCounts[tile.type] <= 2) {
        if (opp.melds.length >= 2) d = 54;
        else if (opp.melds.length === 1) d = 38;
        else d = 24;
      } else if (read && read.yakuKey === "kokushi" && MJ.isYaochu(tile.type) && visibleCounts[tile.type] <= 2) {
        d = (opp.discards || []).length >= 10 ? 64 : 42;
      } else if (opp.melds.length >= 2) {
        d = Math.round(MJ.calcTileDangerAgainst(tile.type, opp, visibleCounts) * 0.65);
      } else if (read && read.yakuKey === "tanyao" && opp.melds.length >= 1 && MJ.isSimple(tile.type)) {
        d = Math.round(MJ.calcTileDangerAgainst(tile.type, opp, visibleCounts) * 0.55);
      }

      if (d > worstDanger) {
        worstDanger = d;
        worstOpp = opp;
        worstOppIdx = p;
        worstIsRiichi = opp.isRiichi;
        worstRead = read;
      }
    }

    const scored = MJ.scoreDiscardCandidates(player, playerIdx, state, "pro");
    const best = scored[0];
    const selfOpt = scored.find(function (s) { return s.type === tile.type; }) || scored[0];
    const bestName = best ? MJ.tileName(best.tile.type, best.tile.isRed) : "";
    const shStr = selfOpt.shanten === 0 ? "テンパイ" : selfOpt.shanten === 1 ? "イーシャンテン" : selfOpt.shanten + "シャンテン";

    // 1. 高危険牌（リーチ無スジ／染め手本命色／国士警戒など）→ 根拠牌フラッシュ＋役＆待ち推測つきで丁寧に解説！
    if (worstOpp && worstDanger >= 50) {
      const ev = extractRiverEvidence(worstOpp, worstOppIdx, worstRead, tile);
      const yakuLabel = worstRead ? worstRead.yakuName : (worstIsRiichi ? "立直（リーチ）" : "テンパイ仕掛け");
      const waitDesc = describePredictedWaits(tile, worstOpp, worstRead);
      const evClause = ev.evidenceLabel
        ? worstOpp.name + "さんの捨て牌には「" + ev.evidenceLabel + "」があり、これは『" + yakuLabel + "』を狙っていて" + waitDesc + persona.maybeWaitEnd
        : worstOpp.name + "さんは『" + yakuLabel + "』を狙っていて" + waitDesc + persona.maybeWaitEnd;
      const altHint = best && best.type !== tile.type && best.danger < worstDanger
        ? " かわりに " + bestName + "（危険度" + best.danger + "%）が安全" + persona.toneEnd
        : "";
      const warnYaku = worstRead && MJ.YAKU_GUIDE[worstRead.yakuKey] ? MJ.YAKU_GUIDE[worstRead.yakuKey] : MJ.YAKU_GUIDE.defense;
      return {
        mood: "warn",
        headline: persona.selDangerHigh(worstDanger),
        message: persona.lookPrefix + evClause + (isDora ? " しかもドラなので放銃すると大失点になります！" : "") + altHint,
        planTag: "🚨 警戒：" + worstOpp.name + "（" + yakuLabel + "）",
        yakuInfo: warnYaku,
        evidenceTiles: ev.evidenceTiles
      };
    }

    // 2. 中危険牌（リーチや仕掛け・染め手傾向に注意）→ 根拠牌フラッシュ＋役＆待ち推測！
    if (worstOpp && worstDanger >= 30 && (!best || best.type !== tile.type || selfOpt.shanten >= 2 || worstIsRiichi)) {
      const ev = extractRiverEvidence(worstOpp, worstOppIdx, worstRead, tile);
      const yakuLabel = worstRead ? worstRead.yakuName : (worstIsRiichi ? "立直（リーチ）" : "テンパイ仕掛け");
      const waitDesc = describePredictedWaits(tile, worstOpp, worstRead);
      const evClause = ev.evidenceLabel
        ? worstOpp.name + "さんの捨て牌には「" + ev.evidenceLabel + "」があり、これは『" + yakuLabel + "』を狙っていて" + waitDesc + persona.maybeWaitEnd
        : worstOpp.name + "さんは『" + yakuLabel + "』を狙っていて" + waitDesc + persona.maybeWaitEnd;
      const altHint = best && best.type !== tile.type && best.danger < worstDanger
        ? " 守るなら " + bestName + "（危険度" + best.danger + "%）がおすすめ" + persona.toneEnd
        : "";
      const warnYaku = worstRead && MJ.YAKU_GUIDE[worstRead.yakuKey] ? MJ.YAKU_GUIDE[worstRead.yakuKey] : MJ.YAKU_GUIDE.defense;
      return {
        mood: "warn",
        headline: persona.selDangerMid(worstDanger),
        message: persona.lookPrefix + evClause + altHint,
        planTag: "⚠ 注意：" + worstOpp.name + "（" + yakuLabel + "）",
        yakuInfo: warnYaku,
        evidenceTiles: ev.evidenceTiles
      };
    }

    // 3. 最適おすすめ打牌を選んだ！
    if (best && best.type === tile.type) {
      const riichiIds = MJ.getRiichiDiscardIds(player);
      const canRiichi = riichiIds.indexOf(tile.id) >= 0 && state.wall.length >= 4;
      if (canRiichi && !best.isFolding) {
        return {
          mood: "riichi",
          headline: persona.selBestRiichi,
          message: tName + " を切ってテンパイ（残り" + selfOpt.ukeire + "枚待ち）！上の「リーチ」ボタンで勝負" + persona.toneEnd,
          planTag: plan.planTag,
          yakuInfo: MJ.YAKU_GUIDE.riichi,
          evidenceTiles: []
        };
      }
      if (anyRiichi && allGenbutsu) {
        const safeEv = extractGenbutsuEvidence(state, playerIdx, tile);
        const safeMsg = safeEv.length > 0
          ? persona.lookPrefix + safeEv[0].oppName + "さんの捨て牌に同じ「" + tName + "」があります。これは『現物』で放銃の心配がなく、いま最善の一打" + persona.toneEnd + " " + persona.goDiscard
          : tName + " は" + (safeExplain || "リーチ者の現物") + "なので放銃の心配がなく、いま最善の一打" + persona.toneEnd + " " + persona.goDiscard;
        return {
          mood: "push",
          headline: persona.selBestSafe,
          message: safeMsg,
          planTag: plan.planTag,
          yakuInfo: MJ.YAKU_GUIDE.defense,
          evidenceTiles: safeEv
        };
      }
      const curHC = MJ.countsFromTiles(player.hand);
      const seenOutBest = tile.type >= 27 && curHC[tile.type] === 1
        ? Math.max(0, (visibleCounts[tile.type] || 1) - 1)
        : 0;
      if (seenOutBest >= 1) {
        return {
          mood: "push",
          headline: persona.selBest,
          message: "場にすでに " + tName + " が" + seenOutBest + "枚切られているため、これから集めるのは難しく先に整理するのがベスト（" + shStr + "・有効牌" + selfOpt.ukeire + "枚）" + persona.toneEnd + " " + persona.goDiscard,
          planTag: plan.planTag,
          yakuInfo: planYaku,
          evidenceTiles: []
        };
      }
      return {
        mood: "push",
        headline: persona.selBest,
        message: tName + " 切りは " + shStr + "・有効牌" + selfOpt.ukeire + "枚でベスト！" + persona.goDiscard,
        planTag: plan.planTag,
        yakuInfo: planYaku,
        evidenceTiles: []
      };
    }

    // 4. リーチ者への現物（完全安全牌）→ 河にある現物を緑フラッシュで明示！
    if (anyRiichi && allGenbutsu) {
      const safeEv = extractGenbutsuEvidence(state, playerIdx, tile);
      const safeMsg = safeEv.length > 0
        ? persona.lookPrefix + safeEv[0].oppName + "さんの捨て牌に同じ「" + tName + "」がありますね。これは『現物』なので100%安全に切れます。" + persona.goDiscard
        : tName + " は" + (safeExplain || "リーチ者の現物") + "なので100%安全に切れます。" + persona.goDiscard;
      return {
        mood: "calm",
        headline: persona.selSafe,
        message: safeMsg,
        planTag: plan.planTag,
        yakuInfo: MJ.YAKU_GUIDE.defense,
        evidenceTiles: safeEv
      };
    }

    // 5. ドラ切り警告
    if (isDora && best && best.type !== tile.type) {
      return {
        mood: "warn",
        headline: persona.selDoraWarn,
        message: tName + " は貴重なドラ" + persona.toneEnd + " " + bestName + " 切りならドラを残しつつ有効牌" + best.ukeire + "枚で進められます。",
        planTag: plan.planTag,
        yakuInfo: MJ.YAKU_GUIDE.dora_speed
      };
    }

    // 5.4 役満練習モード：目標役満に必須な牌を切ろうとしたときの専用警告
    if (playerIdx === 0 && state.yakumanPractice && state.yakumanTarget && MJ.YAKUMAN_PRESETS[state.yakumanTarget] && best && best.type !== tile.type) {
      const yp = MJ.YAKUMAN_PRESETS[state.yakumanTarget];
      const hc = MJ.countsFromTiles(player.hand);
      if (yp.isKeepTile(tile.type, hc[tile.type] || 1, state.yakumanSuit || 0, hc)) {
        return {
          mood: "warn",
          headline: "⚠ 役満に必要な牌です！",
          message: tName + " は『" + yp.name + "』を作るために大事な牌" + persona.toneEnd + " 不要な " + bestName + " から先に切るのがおすすめ" + persona.toneEnd,
          planTag: plan.planTag,
          yakuInfo: MJ.YAKU_GUIDE[yp.id] || planYaku
        };
      }
    }

    // 5.5 狙い役（対々和・七対子・役牌）の要となる対子・刻子を崩す警告
    const curHandCounts = MJ.countsFromTiles(player.hand);
    const selCnt = curHandCounts[tile.type] || 1;
    const isSelYakuhai = tile.type >= 27 && (tile.type >= 31 || tile.type === player.seatWind || tile.type === state.roundWind);
    if (best && best.type !== tile.type) {
      if ((plan.yakuKey === "toitoi" || plan.yakuKey === "chiitoi") && selCnt >= 2) {
        return {
          mood: "warn",
          headline: "⚠ 対子が崩れてしまいます！",
          message: tName + " は『" + planYaku.name + "』に必要な" + (selCnt >= 3 ? "刻子" : "対子（ペア）") + "なので残すのがベスト" + persona.toneEnd + " かわりに " + bestName + " 切りがおすすめ" + persona.toneEnd,
          planTag: plan.planTag,
          yakuInfo: planYaku
        };
      }
      if (plan.yakuKey === "yakuhai" && isSelYakuhai && selCnt >= 2) {
        return {
          mood: "warn",
          headline: "⚠ 狙いの役牌が崩れます！",
          message: tName + " は役牌の" + (selCnt >= 3 ? "刻子" : "対子") + "なので残してポン・和了を狙うのがベスト" + persona.toneEnd + " かわりに " + bestName + " 切りがおすすめ" + persona.toneEnd,
          planTag: plan.planTag,
          yakuInfo: MJ.YAKU_GUIDE.yakuhai
        };
      }
    }

    // 5.6 プロ理論：安全牌（保険）や絞り役牌を先に切ろうとしたときの教育アドバイス
    if (best && best.type !== tile.type && selfOpt.proKeepReason) {
      if (selfOpt.proKeepReason === "safe_honor") {
        return {
          mood: "think",
          headline: "🛡 貴重な安全牌（保険）を残しませんか？",
          message: tName + " は相手からリーチが来たときに通りやすい貴重な安全牌" + persona.toneEnd + " 手がまだ遠いので " + tName + " は保険として抱え、" + bestName + " から先に切るのがプロ流" + persona.toneEnd,
          planTag: "🛡 プロ思考：安全牌（保険）の確保",
          yakuInfo: MJ.YAKU_GUIDE.defense,
          evidenceTiles: []
        };
      }
      if (selfOpt.proKeepReason === "squeeze_yakuhai") {
        return {
          mood: "warn",
          headline: "⚠ 相手に鳴かれやすい生牌の役牌です！",
          message: "生牌の " + tName + " を切ると相手にポンされて主導権を奪われる危険があります。ここは絞って抱え、かわりに " + bestName + " から切るのがプロ流" + persona.toneEnd,
          planTag: "🎯 プロ思考：役牌の絞り",
          yakuInfo: MJ.YAKU_GUIDE.yakuhai,
          evidenceTiles: []
        };
      }
      if (selfOpt.proKeepReason === "value_honor" && best.type < 27 && MJ.isTerminal(best.type)) {
        return {
          mood: "think",
          headline: "💡 役牌は端牌より価値が高いですよ！",
          message: "生牌の " + tName + " は重なればそれだけで役が確定し、混一色などの高打点にもつながります。孤立した端牌の " + bestName + " から先に切るのがおすすめ" + persona.toneEnd,
          planTag: plan.planTag,
          yakuInfo: MJ.YAKU_GUIDE.yakuhai,
          evidenceTiles: []
        };
      }
    }

    // 6. シャンテン戻し警告
    if (best && selfOpt.shanten > best.shanten) {
      return {
        mood: "warn",
        headline: persona.selRegress,
        message: tName + " を切るとシャンテン数が下がってしまうため、" + bestName + " 切り（有効牌" + best.ukeire + "枚）の方が有利" + persona.toneEnd,
        planTag: plan.planTag,
        yakuInfo: planYaku
      };
    }

    // 7. 受け入れ減少
    if (best && selfOpt.ukeire <= best.ukeire - 5) {
      return {
        mood: "think",
        headline: persona.selNarrow,
        message: tName + " 切りだと有効牌が" + selfOpt.ukeire + "枚に減ります。" + bestName + " 切り（有効" + best.ukeire + "枚）のほうがおすすめ" + persona.toneEnd,
        planTag: plan.planTag,
        yakuInfo: planYaku
      };
    }

    // 8. 十分に良い選択
    return {
      mood: "calm",
      headline: persona.selOk,
      message: tName + " 切りも " + shStr + "・有効牌" + selfOpt.ukeire + "枚で有力" + persona.toneEnd + " " + persona.goDiscard,
      planTag: plan.planTag,
      yakuInfo: planYaku
    };
  };

  // ---------------- 局終了時の振り返りワンポイント（上達の習慣#10） ----------------
  MJ.buildRoundReviewTip = function (state, winnerIdx, loserIdx, isTsumo, res) {
    const p0 = state.players && state.players[0];
    if (!p0) return "";
    const winner = state.players[winnerIdx];
    if (winnerIdx === 0) {
      if (res && res.han >= 5) return "素晴らしい高打点和了！5ブロックとドラ活用が見事に噛み合いました。";
      if (p0.isDealer) return "親番での和了で連荘！親の先制攻めは相手への圧力も大きいです。";
      return "ナイス和了！次局も「点数順位・ドラ・攻めか守りか」のチェックから入りましょう。";
    }
    if (!isTsumo && loserIdx === 0) {
      if (winner && winner.isDealer && winner.isRiichi) {
        return "親のリーチへの放銃は1.5倍の大失点。遠い手なら現物→2〜3枚切れ字牌→スジの順で徹底ベタオリが有効です！";
      }
      if (winner && winner.isRiichi) {
        return "リーチ相手には、自分の手が愚形・安い・遠い時は無理せず「現物・安牌」でオリ切る判断が成績アップのカギです！";
      }
      if (winner && winner.melds && winner.melds.length >= 2) {
        return "2回以上鳴いている相手はテンパイ濃厚。直前の手出し牌や染め色の周辺には注意してみましょう！";
      }
      return "放銃は学びのチャンス！相手の河（手出し・宣言牌）を少し振り返って次局に活かしましょう。";
    }
    if (isTsumo) {
      return "相手のツモ和了は防ぎにくいもの。結果より「自分の押し引き判断が正しかったか」を振り返るのが上級者の習慣です！";
    }
    return "他家同士の決着。今の順位と点差を確認して、次局の「攻め／守り」方針を決めましょう！";
  };
})();
