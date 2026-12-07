/**
 * 歴史タイムライン学習ソフト用データファイル
 *
 * データ構造:
 * window.HISTORY_DATA = {
 *   japan: { label, description, eras: [...] },
 *   world: { label, description, eras: [...] }
 * }
 *
 * 各時代 (era):
 *   id: 一意な識別子
 *   name: 時代名（横棒グラフに表示）
 *   shortName: 狭い幅のときに使う短縮名
 *   periodText: 期間表示（例: "710〜794年"）
 *   startYear: 開始年（紀元前は負の数）
 *   endYear: 終了年
 *   barWeight: グラフ表示時の見やすい相対幅（実年数だと縄文が長すぎるため調整値）
 *   color: テーマカラー（メイン）
 *   bgColor: 薄い背景色
 *   summary: 時代の特徴（拡大時に表示）
 *   events: 出来事の配列
 *
 * 各出来事 (event):
 *   id: 一意な識別子
 *   title: 出来事名（問題ブロックに表示）
 *   yearText: 年代表示（正解後や基準出来事に表示）
 *   sortYear: 並び順判定用の数値（紀元前は負の数、同年なら小数で区別）
 *   level: 'basic' (小・中学生レベル) または 'advanced' (高校レベルで追加される項目)
 *   isAnchor: true の場合、基準出来事として優先的に年表へ残す
 *   detail: ワンポイント解説
 */

window.HISTORY_DATA = {
  japan: {
    id: 'japan',
    label: '日本史',
    description: '縄文時代から平成・令和までの日本の歴史の流れを確認します。',
    eras: [
      {
        id: 'jp-jomon-yayoi',
        name: '縄文・弥生',
        shortName: '縄文・弥生',
        periodText: '前14000頃〜3世紀頃',
        startYear: -14000,
        endYear: 250,
        barWeight: 9,
        color: '#8D6E63',
        bgColor: '#EFEBE9',
        summary: '狩猟・採集の縄文文化から、稲作と金属器が広まった弥生文化へ移行した時代。',
        events: [
          {
            id: 'jp-jy-1',
            title: '縄文土器の使用と竪穴住居での定住',
            yearText: '約1万6000年前〜',
            sortYear: -14000,
            level: 'basic',
            isAnchor: true,
            detail: '縄目模様の土器で煮炊きを行い、狩猟や採集による定住生活が始まりました。'
          },
          {
            id: 'jp-jy-2',
            title: '三内丸山遺跡の集落が栄える',
            yearText: '約5500年前頃',
            sortYear: -3500,
            level: 'advanced',
            isAnchor: false,
            detail: '青森県にある縄文時代の大規模集落遺跡で、大型掘立柱建物跡などが発見されています。'
          },
          {
            id: 'jp-jy-3',
            title: '大陸から稲作と金属器が伝わる',
            yearText: '紀元前4世紀頃',
            sortYear: -400,
            level: 'basic',
            isAnchor: false,
            detail: '九州北部から水田稲作と青銅器・鉄器が広まり、弥生時代が始まりました。'
          },
          {
            id: 'jp-jy-4',
            title: '漢の武帝が朝鮮に楽浪郡などを設置（『漢書』地理志の時代）',
            yearText: '紀元前108年',
            sortYear: -108,
            level: 'advanced',
            isAnchor: false,
            detail: '『漢書』地理志には、倭人が100余りの国に分かれていたと記されています。'
          },
          {
            id: 'jp-jy-5',
            title: '倭の奴国王が後漢から金印を授かる',
            yearText: '57年',
            sortYear: 57,
            level: 'basic',
            isAnchor: false,
            detail: '光武帝から授けられた「漢委奴国王」の金印は、福岡県の志賀島で発見されました。'
          },
          {
            id: 'jp-jy-6',
            title: '邪馬台国の卑弥呼が魏に使いを送る',
            yearText: '239年',
            sortYear: 239,
            level: 'basic',
            isAnchor: true,
            detail: '卑弥呼は魏の皇帝から「親魏倭王」の称号と銅鏡100枚などを贈られました。'
          }
        ]
      },
      {
        id: 'jp-kofun',
        name: '古墳',
        shortName: '古墳',
        periodText: '3世紀後半〜6世紀',
        startYear: 250,
        endYear: 592,
        barWeight: 7,
        color: '#689F38',
        bgColor: '#F1F8E9',
        summary: '大和政権（ヤマト王権）が各地をまとめ、前方後円墳などの巨大な古墳が造られた時代。',
        events: [
          {
            id: 'jp-kf-1',
            title: '大和政権の成立と前方後円墳の出現',
            yearText: '3世紀後半',
            sortYear: 270,
            level: 'basic',
            isAnchor: true,
            detail: '奈良盆地を中心にヤマト王権が成立し、大王や豪族の墓として古墳が造られました。'
          },
          {
            id: 'jp-kf-2',
            title: '高句麗の好太王（広開土王）碑が建てられる',
            yearText: '414年',
            sortYear: 414,
            level: 'advanced',
            isAnchor: false,
            detail: '倭が朝鮮半島へ出兵し、高句麗と戦った様子が碑文に刻まれています。'
          },
          {
            id: 'jp-kf-3',
            title: '大仙古墳（仁徳天皇陵）の築造・倭の五王の朝貢',
            yearText: '5世紀頃',
            sortYear: 450,
            level: 'basic',
            isAnchor: false,
            detail: '日本最大の前方後円墳が築かれ、倭の五王が中国南朝へ使いを送りました。'
          },
          {
            id: 'jp-kf-4',
            title: '磐井の乱が起こる',
            yearText: '527年',
            sortYear: 527,
            level: 'advanced',
            isAnchor: false,
            detail: '筑紫国造の磐井が新羅と結んでヤマト王権に反乱を起こしましたが鎮圧されました。'
          },
          {
            id: 'jp-kf-5',
            title: '百済から日本へ仏教が公伝する',
            yearText: '538年（552年説も）',
            sortYear: 538,
            level: 'basic',
            isAnchor: true,
            detail: '百済の聖明王から仏像や経典が贈られ、蘇我氏と物部氏の対立へとつながりました。'
          }
        ]
      },
      {
        id: 'jp-asuka',
        name: '飛鳥',
        shortName: '飛鳥',
        periodText: '592〜710年',
        startYear: 592,
        endYear: 710,
        barWeight: 8,
        color: '#00897B',
        bgColor: '#E0F2F1',
        summary: '聖徳太子の政治や大化の改新を経て、天皇中心の律令国家が形成された時代。',
        events: [
          {
            id: 'jp-as-1',
            title: '聖徳太子が摂政となり冠位十二階・十七条の憲法を制定',
            yearText: '603〜604年',
            sortYear: 604,
            level: 'basic',
            isAnchor: true,
            detail: '家柄にとらわれず才能で登用する仕組みや、役人の心構えを定めました。'
          },
          {
            id: 'jp-as-2',
            title: '小野妹子を遣隋使として派遣',
            yearText: '607年',
            sortYear: 607,
            level: 'basic',
            isAnchor: false,
            detail: '中国（隋）の進んだ制度や仏教文化を取り入れるため使節を送りました。'
          },
          {
            id: 'jp-as-3',
            title: '大化の改新（乙巳の変）',
            yearText: '645年',
            sortYear: 645,
            level: 'basic',
            isAnchor: false,
            detail: '中大兄皇子と中臣鎌足らが蘇我入鹿を倒し、公地公民などの政治改革を進めました。'
          },
          {
            id: 'jp-as-4',
            title: '白村江の戦いで唐・新羅連合軍に敗れる',
            yearText: '663年',
            sortYear: 663,
            level: 'advanced',
            isAnchor: false,
            detail: '百済復興を支援して出兵しましたが大敗し、九州北部に大宰府や水城を築いて防備を固めました。'
          },
          {
            id: 'jp-as-5',
            title: '壬申の乱が起こり、大海人皇子が天武天皇となる',
            yearText: '672年',
            sortYear: 672,
            level: 'advanced',
            isAnchor: false,
            detail: '天智天皇の死後の皇位継承争いで勝利した天武天皇のもと、天皇の権威が強まりました。'
          },
          {
            id: 'jp-as-6',
            title: '大宝律令が制定される',
            yearText: '701年',
            sortYear: 701,
            level: 'basic',
            isAnchor: true,
            detail: '刑罰（律）と行政（令）の基本法典が整い、日本の律令国家が完成しました。'
          }
        ]
      },
      {
        id: 'jp-nara',
        name: '奈良',
        shortName: '奈良',
        periodText: '710〜794年',
        startYear: 710,
        endYear: 794,
        barWeight: 7,
        color: '#0288D1',
        bgColor: '#E1F5FE',
        summary: '平城京に都が置かれ、唐の影響を受けた国際色豊かな天平文化が花開いた時代。',
        events: [
          {
            id: 'jp-nr-1',
            title: '平城京への遷都',
            yearText: '710年',
            sortYear: 710,
            level: 'basic',
            isAnchor: true,
            detail: '唐の長安にならった本格的な都城が現在の奈良市に造られました。'
          },
          {
            id: 'jp-nr-2',
            title: '『古事記』『日本書紀』の編纂',
            yearText: '712・720年',
            sortYear: 712,
            level: 'advanced',
            isAnchor: false,
            detail: '日本の神話や天皇家の歴史をまとめた歴史書が相次いで完成しました。'
          },
          {
            id: 'jp-nr-3',
            title: '三世一身の法が出される',
            yearText: '723年',
            sortYear: 723,
            level: 'advanced',
            isAnchor: false,
            detail: '人口増加による口分田不足を補うため、開墾地の3世代までの私有を認めました。'
          },
          {
            id: 'jp-nr-4',
            title: '聖武天皇が国分寺・国分尼寺建立の詔を出す',
            yearText: '741年',
            sortYear: 741,
            level: 'basic',
            isAnchor: false,
            detail: '仏教の力で国家を鎮め守る「鎮護国家」の思想のもと全国に寺院を建てました。'
          },
          {
            id: 'jp-nr-5',
            title: '墾田永年私財法が制定される',
            yearText: '743年',
            sortYear: 743,
            level: 'basic',
            isAnchor: false,
            detail: '新しく開墾した土地の永久私有を認めたことで、荘園が広がるきっかけとなりました。'
          },
          {
            id: 'jp-nr-6',
            title: '東大寺の大仏開眼供養が行われる',
            yearText: '752年',
            sortYear: 752,
            level: 'basic',
            isAnchor: true,
            detail: '聖武上皇や光明皇太后のもと、天平文化を象徴する盧舎那仏が完成しました。'
          }
        ]
      },
      {
        id: 'jp-heian',
        name: '平安',
        shortName: '平安',
        periodText: '794〜1185年',
        startYear: 794,
        endYear: 1185,
        barWeight: 10,
        color: '#5E35B1',
        bgColor: '#EDE7F6',
        summary: '摂関政治と国風文化が栄え、やがて武士が台頭して院政・平氏政権へと移り変わった時代。',
        events: [
          {
            id: 'jp-he-1',
            title: '桓武天皇が平安京へ遷都',
            yearText: '794年',
            sortYear: 794,
            level: 'basic',
            isAnchor: true,
            detail: '奈良の仏教勢力の影響を避け、約400年続く平安時代が始まりました。'
          },
          {
            id: 'jp-he-2',
            title: '菅原道真の建議で遣唐使が廃止される',
            yearText: '894年',
            sortYear: 894,
            level: 'basic',
            isAnchor: false,
            detail: '唐の衰退もあり遣唐使が停止され、日本独自の国風文化が発達しました。'
          },
          {
            id: 'jp-he-3',
            title: '承平・天慶の乱（平将門・藤原純友の乱）',
            yearText: '935〜941年',
            sortYear: 939,
            level: 'advanced',
            isAnchor: false,
            detail: '関東と瀬戸内海で反乱が起き、鎮圧に活躍した地方武士の力が注目されました。'
          },
          {
            id: 'jp-he-4',
            title: '藤原道長・頼通による摂関政治の全盛（平等院鳳凰堂など）',
            yearText: '1016〜1053年頃',
            sortYear: 1016,
            level: 'basic',
            isAnchor: false,
            detail: '天皇の外祖父として権力を握った藤原氏が栄華を極め、『源氏物語』なども生まれました。'
          },
          {
            id: 'jp-he-5',
            title: '白河上皇が院政を開始する',
            yearText: '1086年',
            sortYear: 1086,
            level: 'basic',
            isAnchor: false,
            detail: '天皇を退いた上皇が政治の実権を握る院政が始まり、摂関家の力が衰えました。'
          },
          {
            id: 'jp-he-6',
            title: '保元の乱・平治の乱を経て平清盛が太政大臣となる',
            yearText: '1156〜1167年',
            sortYear: 1167,
            level: 'advanced',
            isAnchor: false,
            detail: '京都での武力衝突を制した平清盛が、武士として初めて太政大臣に就任しました。'
          },
          {
            id: 'jp-he-7',
            title: '壇ノ浦の戦いで平氏が滅亡する',
            yearText: '1185年',
            sortYear: 1185,
            level: 'basic',
            isAnchor: true,
            detail: '源義経らの活躍で平氏が滅び、源頼朝による武家政権の時代が幕を開けます。'
          }
        ]
      },
      {
        id: 'jp-kamakura',
        name: '鎌倉',
        shortName: '鎌倉',
        periodText: '1185〜1333年',
        startYear: 1185,
        endYear: 1333,
        barWeight: 8,
        color: '#2E7D32',
        bgColor: '#E8F5E9',
        summary: '初の武家政権である鎌倉幕府が成立し、御恩と奉公の封建制度や鎌倉仏教が広まった時代。',
        events: [
          {
            id: 'jp-km-1',
            title: '源頼朝が征夷大将軍に任じられる',
            yearText: '1192年',
            sortYear: 1192,
            level: 'basic',
            isAnchor: true,
            detail: '1185年の守護・地頭設置に続き、鎌倉幕府の体制が名実ともに整いました。'
          },
          {
            id: 'jp-km-2',
            title: '承久の乱が起こり、幕府が朝廷側を破る',
            yearText: '1221年',
            sortYear: 1221,
            level: 'basic',
            isAnchor: false,
            detail: '後鳥羽上皇の討幕の挙兵を北条政子らの結束で退け、京都に六波羅探題を置きました。'
          },
          {
            id: 'jp-km-3',
            title: '北条泰時が御成敗式目（貞永式目）を制定',
            yearText: '1232年',
            sortYear: 1232,
            level: 'basic',
            isAnchor: false,
            detail: '武士社会の慣習や道理に基づいた日本初の武家法が定められました。'
          },
          {
            id: 'jp-km-4',
            title: '元寇（文永の役・弘安の役）',
            yearText: '1274・1281年',
            sortYear: 1274,
            level: 'basic',
            isAnchor: false,
            detail: 'フビライ・ハン率いる元軍が2度来襲しましたが撃退しました。その後、恩賞不足から御家人が困窮します。'
          },
          {
            id: 'jp-km-5',
            title: '永仁の徳政令が出される',
            yearText: '1297年',
            sortYear: 1297,
            level: 'advanced',
            isAnchor: false,
            detail: '困窮した御家人を救うため借金の帳消しや売却地の無償返還を命じましたが、かえって経済が混乱しました。'
          },
          {
            id: 'jp-km-6',
            title: '後醍醐天皇や足利尊氏らにより鎌倉幕府が滅亡',
            yearText: '1333年',
            sortYear: 1333,
            level: 'basic',
            isAnchor: true,
            detail: '新田義貞が鎌倉を攻め落とし、北条氏が滅びて建武の新政へと移りました。'
          }
        ]
      },
      {
        id: 'jp-muromachi',
        name: '室町',
        shortName: '室町',
        periodText: '1336〜1573年',
        startYear: 1336,
        endYear: 1573,
        barWeight: 9,
        color: '#D84315',
        bgColor: '#FBE9E7',
        summary: '南北朝の動乱から足利義満の全盛期を経て、応仁の乱以降は下剋上の戦国時代へと突入した時代。',
        events: [
          {
            id: 'jp-mr-1',
            title: '足利尊氏が室町幕府を開く',
            yearText: '1336〜1338年',
            sortYear: 1338,
            level: 'basic',
            isAnchor: true,
            detail: '建武の新政に不満を持つ武士をまとめ、京都に幕府を開きました。'
          },
          {
            id: 'jp-mr-2',
            title: '足利義満が南北朝を合一し、日明貿易（勘合貿易）を開始',
            yearText: '1392〜1404年',
            sortYear: 1392,
            level: 'basic',
            isAnchor: false,
            detail: '鹿苑寺金閣に象徴される北山文化が栄え、明との貿易で莫大な利益を得ました。'
          },
          {
            id: 'jp-mr-3',
            title: '正長の土一揆が起こる',
            yearText: '1428年',
            sortYear: 1428,
            level: 'advanced',
            isAnchor: false,
            detail: '近江の馬借や農民が徳政を求めて蜂起し、民衆の自治意識の高まりを示しました。'
          },
          {
            id: 'jp-mr-4',
            title: '応仁の乱が起こり、戦国時代が始まる',
            yearText: '1467年',
            sortYear: 1467,
            level: 'basic',
            isAnchor: false,
            detail: '将軍家の跡継ぎ争いから京都が焼け野原となり、全国各地で戦国大名が争う時代になりました。'
          },
          {
            id: 'jp-mr-5',
            title: '種子島に鉄砲が伝来する',
            yearText: '1543年',
            sortYear: 1543,
            level: 'basic',
            isAnchor: false,
            detail: 'ポルトガル人によって火縄銃が伝わり、戦国の戦い方を大きく変えました。'
          },
          {
            id: 'jp-mr-6',
            title: 'フランシスコ・ザビエルがキリスト教を伝える',
            yearText: '1549年',
            sortYear: 1549,
            level: 'basic',
            isAnchor: false,
            detail: '鹿児島に上陸したイエズス会宣教師ザビエルによって南蛮貿易と布教が始まりました。'
          },
          {
            id: 'jp-mr-7',
            title: '織田信長が足利義昭を京都から追放し室町幕府が滅亡',
            yearText: '1573年',
            sortYear: 1573,
            level: 'basic',
            isAnchor: true,
            detail: '15代将軍・足利義昭の追放により、約230年続いた室町幕府が終わりました。'
          }
        ]
      },
      {
        id: 'jp-azuchi',
        name: '安土桃山',
        shortName: '安土桃山',
        periodText: '1573〜1603年',
        startYear: 1573,
        endYear: 1603,
        barWeight: 6,
        color: '#F9A825',
        bgColor: '#FFFDE7',
        summary: '織田信長と豊臣秀吉による天下統一が進み、豪華絢爛な桃山文化が栄えた時代。',
        events: [
          {
            id: 'jp-az-1',
            title: '長篠の戦いで織田・徳川連合軍が武田軍を破る',
            yearText: '1575年',
            sortYear: 1575,
            level: 'basic',
            isAnchor: true,
            detail: '馬防柵と大量の鉄砲を活用した戦術で、武田勝頼の騎馬隊を打ち破りました。'
          },
          {
            id: 'jp-az-2',
            title: '本能寺の変で織田信長が倒れる',
            yearText: '1582年',
            sortYear: 1582,
            level: 'basic',
            isAnchor: false,
            detail: '明智光秀の謀反により信長が自害し、直後に豊臣秀吉が光秀を破りました。'
          },
          {
            id: 'jp-az-3',
            title: '豊臣秀吉が刀狩令を出し、太閤検地で兵農分離を進める',
            yearText: '1588年',
            sortYear: 1588,
            level: 'basic',
            isAnchor: false,
            detail: '農民から武器を没収し、全国の土地を統一基準で測量して武士と農民の身分を分けました。'
          },
          {
            id: 'jp-az-4',
            title: '豊臣秀吉が小田原の北条氏を滅ぼし全国統一を達成',
            yearText: '1590年',
            sortYear: 1590,
            level: 'basic',
            isAnchor: false,
            detail: '奥州の伊達政宗らも服属し、約100年続いた戦国の乱世に終止符が打たれました。'
          },
          {
            id: 'jp-az-5',
            title: '文禄・慶長の役（朝鮮出兵）',
            yearText: '1592〜1598年',
            sortYear: 1592,
            level: 'advanced',
            isAnchor: false,
            detail: '明の征服をめざして朝鮮へ出兵しましたが、秀吉の病死により撤退しました。'
          },
          {
            id: 'jp-az-6',
            title: '関ヶ原の戦いで徳川家康が勝利する',
            yearText: '1600年',
            sortYear: 1600,
            level: 'basic',
            isAnchor: true,
            detail: '東軍の徳川家康が西軍の石田三成らを破り、天下の実権を掌握しました。'
          }
        ]
      },
      {
        id: 'jp-edo',
        name: '江戸',
        shortName: '江戸',
        periodText: '1603〜1868年',
        startYear: 1603,
        endYear: 1868,
        barWeight: 11,
        color: '#3949AB',
        bgColor: '#E8EAF6',
        summary: '約260年にわたり戦乱のない泰平の世が続き、鎖国のもとで独自の町人文化が成熟した時代。',
        events: [
          {
            id: 'jp-ed-1',
            title: '徳川家康が江戸幕府を開く',
            yearText: '1603年',
            sortYear: 1603,
            level: 'basic',
            isAnchor: true,
            detail: '征夷大将軍に任じられた家康が江戸に幕府を開き、幕藩体制を築きました。'
          },
          {
            id: 'jp-ed-2',
            title: '武家諸法度・参勤交代の制度化と鎖国の完成',
            yearText: '1635〜1639年',
            sortYear: 1639,
            level: 'basic',
            isAnchor: false,
            detail: '3代将軍家光の時代に大名統制と対外制限（長崎出島など4つの口）が完成しました。'
          },
          {
            id: 'jp-ed-3',
            title: '徳川綱吉の生類憐れみの令と元禄文化',
            yearText: '1685〜1700年頃',
            sortYear: 1690,
            level: 'advanced',
            isAnchor: false,
            detail: '上方を中心に井原西鶴・近松門左衛門・松尾芭蕉らの町人文化が栄えました。'
          },
          {
            id: 'jp-ed-4',
            title: '徳川吉宗による享保の改革',
            yearText: '1716年〜',
            sortYear: 1716,
            level: 'basic',
            isAnchor: false,
            detail: '財政再建をめざし、目安箱の設置、公事方御定書の制定、新田開発などを行いました。'
          },
          {
            id: 'jp-ed-5',
            title: '田沼意次の政治から松平定信の寛政の改革へ',
            yearText: '1772〜1787年',
            sortYear: 1787,
            level: 'advanced',
            isAnchor: false,
            detail: '商業重視の田沼政治ののち、天明の飢饉を経て緊縮財政の寛政の改革が行われました。'
          },
          {
            id: 'jp-ed-6',
            title: '大塩平八郎の乱と水野忠邦の天保の改革',
            yearText: '1837〜1841年',
            sortYear: 1841,
            level: 'advanced',
            isAnchor: false,
            detail: '大坂での反乱に衝撃を受けた幕府は株仲間の解散などを進めましたが短期間で挫折しました。'
          },
          {
            id: 'jp-ed-7',
            title: 'ペリーが浦賀に来航（黒船来航）',
            yearText: '1853年',
            sortYear: 1853,
            level: 'basic',
            isAnchor: false,
            detail: 'アメリカ東インド艦隊の来航を契機に、翌年の日米和親条約で開国しました。'
          },
          {
            id: 'jp-ed-8',
            title: '大政奉還と王政復古の大号令',
            yearText: '1867年',
            sortYear: 1867,
            level: 'basic',
            isAnchor: true,
            detail: '15代将軍・徳川慶喜が政権を朝廷に返上し、明治維新へと進みました。'
          }
        ]
      },
      {
        id: 'jp-meiji',
        name: '明治',
        shortName: '明治',
        periodText: '1868〜1912年',
        startYear: 1868,
        endYear: 1912,
        barWeight: 9,
        color: '#C2185B',
        bgColor: '#FCE4EC',
        summary: '文明開化・富国強兵のもと急速に近代化を遂げ、立憲国家の成立と対外戦争を経験した時代。',
        events: [
          {
            id: 'jp-mj-1',
            title: '五箇条の御誓文と廃藩置県',
            yearText: '1868〜1871年',
            sortYear: 1871,
            level: 'basic',
            isAnchor: true,
            detail: '新政府の基本方針が示され、藩を廃止して中央集権体制が確立されました。'
          },
          {
            id: 'jp-mj-2',
            title: '学制・徴兵令・地租改正の実施',
            yearText: '1872〜1873年',
            sortYear: 1873,
            level: 'basic',
            isAnchor: false,
            detail: '近代的な教育・軍隊・税制の三大改革が相次いでスタートしました。'
          },
          {
            id: 'jp-mj-3',
            title: '西南戦争が起こる',
            yearText: '1877年',
            sortYear: 1877,
            level: 'advanced',
            isAnchor: false,
            detail: '西郷隆盛を擁した鹿児島士族の反乱が鎮圧され、以降反政府運動は自由民権運動へ移りました。'
          },
          {
            id: 'jp-mj-4',
            title: '大日本帝国憲法の発布',
            yearText: '1889年',
            sortYear: 1889,
            level: 'basic',
            isAnchor: false,
            detail: 'アジア初の近代憲法が発布され、翌1890年に第1回帝国議会が開かれました。'
          },
          {
            id: 'jp-mj-5',
            title: '日清戦争と下関条約',
            yearText: '1894〜1895年',
            sortYear: 1894,
            level: 'basic',
            isAnchor: false,
            detail: '朝鮮をめぐる対立から清と戦い勝利。賠償金をもとに八幡製鉄所などが建設されました。'
          },
          {
            id: 'jp-mj-6',
            title: '日露戦争とポーツマス条約',
            yearText: '1904〜1905年',
            sortYear: 1904,
            level: 'basic',
            isAnchor: false,
            detail: '満州・韓国をめぐりロシアと戦い、アメリカの仲介で講和しました。'
          },
          {
            id: 'jp-mj-7',
            title: '関税自主権の完全回復（不平等条約の解消）',
            yearText: '1911年',
            sortYear: 1911,
            level: 'basic',
            isAnchor: true,
            detail: '小村寿太郎外相らの交渉により、幕末以来の不平等条約改正が完了しました。'
          }
        ]
      },
      {
        id: 'jp-taisho',
        name: '大正',
        shortName: '大正',
        periodText: '1912〜1926年',
        startYear: 1912,
        endYear: 1926,
        barWeight: 6,
        color: '#8E24AA',
        bgColor: '#F3E5F5',
        summary: '第一次世界大戦による好景気と大正デモクラシーにより、政党政治や市民文化が広がった時代。',
        events: [
          {
            id: 'jp-ts-1',
            title: '第一次世界大戦に参戦（大戦景気）',
            yearText: '1914年',
            sortYear: 1914,
            level: 'basic',
            isAnchor: true,
            detail: '日英同盟を理由に参戦し、ヨーロッパ向けの輸出急増で日本経済が急成長しました。'
          },
          {
            id: 'jp-ts-2',
            title: '米騒動が起こり、原敬の本格的政党内閣が成立',
            yearText: '1918年',
            sortYear: 1918,
            level: 'basic',
            isAnchor: false,
            detail: 'シベリア出兵を見込んだ米価高騰で全国に騒動が広がり、平民宰相・原敬が首相になりました。'
          },
          {
            id: 'jp-ts-3',
            title: '全国水平社の結成',
            yearText: '1922年',
            sortYear: 1922,
            level: 'advanced',
            isAnchor: false,
            detail: '「人の世に熱あれ、人間に光あれ」を掲げ、部落差別撤廃をめざす人権運動が始まりました。'
          },
          {
            id: 'jp-ts-4',
            title: '関東大震災が発生する',
            yearText: '1923年',
            sortYear: 1923,
            level: 'basic',
            isAnchor: false,
            detail: '東京・横浜を中心に甚大な被害が発生し、その後の金融恐慌の一因となりました。'
          },
          {
            id: 'jp-ts-5',
            title: '普通選挙法と治安維持法が制定される',
            yearText: '1925年',
            sortYear: 1925,
            level: 'basic',
            isAnchor: true,
            detail: '満25歳以上の全男性に選挙権が認められた一方、社会主義運動などを取り締まる法律も作られました。'
          }
        ]
      },
      {
        id: 'jp-showa',
        name: '昭和',
        shortName: '昭和',
        periodText: '1926〜1989年',
        startYear: 1926,
        endYear: 1989,
        barWeight: 10,
        color: '#00796B',
        bgColor: '#E0F2F1',
        summary: '戦争と敗戦の苦難を乗り越え、日本国憲法の制定と高度経済成長を経て経済大国となった時代。',
        events: [
          {
            id: 'jp-sw-1',
            title: '満州事変が起こる',
            yearText: '1931年',
            sortYear: 1931,
            level: 'basic',
            isAnchor: true,
            detail: '柳条湖事件をきっかけに関東軍が満州を占領し、翌年満州国が建国されました。'
          },
          {
            id: 'jp-sw-2',
            title: '日中戦争が始まり、国家総動員法が制定される',
            yearText: '1937〜1938年',
            sortYear: 1937,
            level: 'basic',
            isAnchor: false,
            detail: '盧溝橋事件から全面戦争となり、国民生活のすべてが戦時体制に組み込まれました。'
          },
          {
            id: 'jp-sw-3',
            title: '太平洋戦争の開戦（真珠湾攻撃）',
            yearText: '1941年',
            sortYear: 1941,
            level: 'basic',
            isAnchor: false,
            detail: '日本がアメリカ・イギリスなどに宣戦布告し、アジア・太平洋全域で激しい戦争となりました。'
          },
          {
            id: 'jp-sw-4',
            title: 'ポツダム宣言受諾・終戦と日本国憲法公布',
            yearText: '1945〜1946年',
            sortYear: 1945,
            level: 'basic',
            isAnchor: false,
            detail: '国民主権・基本的人権の尊重・平和主義を掲げる新しい憲法のもとで再出発しました。'
          },
          {
            id: 'jp-sw-5',
            title: 'サンフランシスコ平和条約調印（主権回復）',
            yearText: '1951年',
            sortYear: 1951,
            level: 'basic',
            isAnchor: false,
            detail: '翌年の発効によりGHQの占領が終了し、同時に日米安全保障条約も結ばれました。'
          },
          {
            id: 'jp-sw-6',
            title: '東京オリンピック開催と東海道新幹線開通',
            yearText: '1964年',
            sortYear: 1964,
            level: 'basic',
            isAnchor: false,
            detail: '高度経済成長の象徴となり、日本の戦後復興を世界に印象づけました。'
          },
          {
            id: 'jp-sw-7',
            title: '沖縄返還と日中国交正常化',
            yearText: '1972年',
            sortYear: 1972,
            level: 'advanced',
            isAnchor: false,
            detail: '戦後アメリカ統治下にあった沖縄が日本に復帰し、田中角栄首相が訪中して日中共同声明に調印しました。'
          },
          {
            id: 'jp-sw-8',
            title: 'プラザ合意とバブル景気の始まり',
            yearText: '1985〜1986年',
            sortYear: 1985,
            level: 'advanced',
            isAnchor: true,
            detail: '急激な円高と低金利政策を背景に、株価や地価が高騰するバブル経済へ向かいました。'
          }
        ]
      },
      {
        id: 'jp-heisei-reiwa',
        name: '平成・令和',
        shortName: '平成・令和',
        periodText: '1989年〜現在',
        startYear: 1989,
        endYear: 2026,
        barWeight: 7,
        color: '#1976D2',
        bgColor: '#E3F2FD',
        summary: 'バブル崩壊後の経済構造変化、大震災からの復興、デジタル化と国際化が進んだ現代。',
        events: [
          {
            id: 'jp-hr-1',
            title: '消費税導入（3%）とバブル経済の崩壊',
            yearText: '1989〜1991年',
            sortYear: 1991,
            level: 'basic',
            isAnchor: true,
            detail: '平成の幕開けとともに消費税が始まり、その後バブル崩壊により長期の景気低迷に入りました。'
          },
          {
            id: 'jp-hr-2',
            title: '阪神・淡路大震災が発生する',
            yearText: '1995年',
            sortYear: 1995,
            level: 'basic',
            isAnchor: false,
            detail: '神戸を中心に大きな被害が生じ、防災意識やボランティア活動が広がる転機となりました。'
          },
          {
            id: 'jp-hr-3',
            title: 'リーマン・ショックによる世界同時不況',
            yearText: '2008年',
            sortYear: 2008,
            level: 'advanced',
            isAnchor: false,
            detail: 'アメリカの金融危機が世界へ波及し、日本の輸出産業や雇用にも大きな影響が出ました。'
          },
          {
            id: 'jp-hr-4',
            title: '東日本大震災が発生する',
            yearText: '2011年',
            sortYear: 2011,
            level: 'basic',
            isAnchor: false,
            detail: '巨大地震と津波により東北地方沿岸が被災し、原子力発電やエネルギー政策が見直されました。'
          },
          {
            id: 'jp-hr-5',
            title: '改元により令和時代が始まる',
            yearText: '2019年',
            sortYear: 2019,
            level: 'basic',
            isAnchor: true,
            detail: '憲政史上初の退位による皇位継承が行われ、万葉集を出典とする「令和」が始まりました。'
          }
        ]
      }
    ]
  },

  world: {
    id: 'world',
    label: '世界史',
    description: '四大文明から冷戦終結・現代までの世界の大きな歴史の流れを確認します。',
    eras: [
      {
        id: 'wd-ancient-orient',
        name: '古代文明・ギリシア',
        shortName: '古代文明',
        periodText: '前3000頃〜前146年',
        startYear: -3000,
        endYear: -146,
        barWeight: 12,
        color: '#8D6E63',
        bgColor: '#EFEBE9',
        summary: '大河流域に四大文明が誕生し、地中海ではギリシアのポリスとヘレニズム文化が栄えた時代。',
        events: [
          {
            id: 'wd-ao-1',
            title: 'メソポタミア・エジプト文明の成立（楔形文字・ピラミッド）',
            yearText: '紀元前3000年頃',
            sortYear: -3000,
            level: 'basic',
            isAnchor: true,
            detail: 'ティグリス・ユーフラテス川やナイル川の流域で文字や国家が誕生しました。'
          },
          {
            id: 'wd-ao-2',
            title: 'ハンムラビ法典が制定される',
            yearText: '紀元前18世紀頃',
            sortYear: -1750,
            level: 'basic',
            isAnchor: false,
            detail: '古バビロニア王国のハンムラビ王が「目には目を、歯には歯を」で知られる成文法を定めました。'
          },
          {
            id: 'wd-ao-3',
            title: '中国で殷（商）が栄え、甲骨文字や青銅器が使われる',
            yearText: '紀元前16世紀頃〜',
            sortYear: -1500,
            level: 'basic',
            isAnchor: false,
            detail: '黄河流域で栄えた殷の遺跡（殷墟）からは、占いに使われた甲骨文字や精巧な青銅器が出土しています。'
          },
          {
            id: 'wd-ao-4',
            title: 'ペルシア戦争とアテネ民主政の全盛（ペリクレス）',
            yearText: '紀元前5世紀',
            sortYear: -450,
            level: 'basic',
            isAnchor: false,
            detail: 'ギリシアのポリス連合がアケメネス朝ペルシアを撃退し、パルテノン神殿などが建てられました。'
          },
          {
            id: 'wd-ao-5',
            title: 'アレクサンドロス大王の東方遠征',
            yearText: '紀元前334年〜',
            sortYear: -334,
            level: 'basic',
            isAnchor: true,
            detail: 'ギリシア文化とオリエント文化が融合したヘレニズム文化が広まりました。'
          }
        ]
      },
      {
        id: 'wd-rome-asia',
        name: 'ローマ・古代アジア',
        shortName: 'ローマ・アジア',
        periodText: '前221年〜476年',
        startYear: -221,
        endYear: 476,
        barWeight: 12,
        color: '#689F38',
        bgColor: '#F1F8E9',
        summary: '東では秦・漢が中国を統一し、西ではローマ帝国が地中海世界を支配した古典古代の時代。',
        events: [
          {
            id: 'wd-ra-1',
            title: '始皇帝が中国を初めて統一する（秦の成立）',
            yearText: '紀元前221年',
            sortYear: -221,
            level: 'basic',
            isAnchor: true,
            detail: '文字・貨幣・度量衡を統一し、北方の遊牧民に備えて万里の長城を整備しました。'
          },
          {
            id: 'wd-ra-2',
            title: '漢の武帝が張騫を西域に派遣（シルクロードの開拓）',
            yearText: '紀元前139年',
            sortYear: -139,
            level: 'advanced',
            isAnchor: false,
            detail: '東西を結ぶ交易路が開かれ、絹や馬、仏教などがユーラシア大陸を行き交いました。'
          },
          {
            id: 'wd-ra-3',
            title: 'オクタウィアヌス（アウグストゥス）によるローマ帝政の開始',
            yearText: '紀元前27年',
            sortYear: -27,
            level: 'basic',
            isAnchor: false,
            detail: 'カエサル暗殺後の内乱を収め、約200年続く「ローマの平和（パクス・ロマーナ）」が始まりました。'
          },
          {
            id: 'wd-ra-4',
            title: 'キリスト教の成立とミラノ勅令による公認',
            yearText: '1世紀〜313年',
            sortYear: 313,
            level: 'basic',
            isAnchor: false,
            detail: 'イエスの教えは迫害を乗り越え、コンスタンティヌス帝のミラノ勅令で公認されました。'
          },
          {
            id: 'wd-ra-5',
            title: 'ゲルマン民族の大移動と西ローマ帝国の滅亡',
            yearText: '375〜476年',
            sortYear: 476,
            level: 'basic',
            isAnchor: true,
            detail: 'フン人の西進を契機にゲルマン人が移動し、西ローマ帝国が滅んでヨーロッパ中世が始まりました。'
          }
        ]
      },
      {
        id: 'wd-medieval',
        name: '中世世界・イスラーム',
        shortName: '中世・イスラーム',
        periodText: '476〜1453年',
        startYear: 476,
        endYear: 1453,
        barWeight: 13,
        color: '#00897B',
        bgColor: '#E0F2F1',
        summary: 'イスラーム世界の拡大、唐やモンゴル帝国の興隆、ヨーロッパの封建社会と十字軍が展開した時代。',
        events: [
          {
            id: 'wd-md-1',
            title: 'ムハンマドがイスラーム教を開く（ヒジュラ）',
            yearText: '622年',
            sortYear: 622,
            level: 'basic',
            isAnchor: true,
            detail: 'アラビア半島から始まったイスラーム世界は、西アジアからイベリア半島まで拡大しました。'
          },
          {
            id: 'wd-md-2',
            title: 'フランク王国のカール大帝が西ローマ皇帝として戴冠',
            yearText: '800年',
            sortYear: 800,
            level: 'advanced',
            isAnchor: false,
            detail: '教皇レオ3世から帝冠を受け、のちのフランス・ドイツ・イタリアの原型となる西欧世界を築きました。'
          },
          {
            id: 'wd-md-3',
            title: '十字軍の遠征が始まる',
            yearText: '1096年',
            sortYear: 1096,
            level: 'basic',
            isAnchor: false,
            detail: '聖地イェルサレムの奪回をめざした遠征により、東方貿易が活発化し、封建領主の力が衰えました。'
          },
          {
            id: 'wd-md-4',
            title: 'チンギス・ハンがモンゴル帝国を建国',
            yearText: '1206年',
            sortYear: 1206,
            level: 'basic',
            isAnchor: false,
            detail: 'ユーラシア大陸の大部分を統一し、駅伝制のもとでマルコ・ポーロら東西の交流が活発になりました。'
          },
          {
            id: 'wd-md-5',
            title: 'イギリスでマグナ・カルタ（大憲章）が制定される',
            yearText: '1215年',
            sortYear: 1215,
            level: 'advanced',
            isAnchor: false,
            detail: '国王ジョンに法の支配を認めさせた文書で、のちの議会政治の出発点とされます。'
          },
          {
            id: 'wd-md-6',
            title: 'オスマン帝国がビザンツ帝国を滅ぼす',
            yearText: '1453年',
            sortYear: 1453,
            level: 'basic',
            isAnchor: true,
            detail: 'コンスタンティノープルの陥落により東ローマ帝国が滅亡し、ヨーロッパの東方航路開拓を促しました。'
          }
        ]
      },
      {
        id: 'wd-renaissance',
        name: 'ルネサンス・大航海',
        shortName: 'ルネサンス',
        periodText: '1450〜1648年',
        startYear: 1450,
        endYear: 1648,
        barWeight: 12,
        color: '#D84315',
        bgColor: '#FBE9E7',
        summary: 'ルネサンスや宗教改革で価値観が刷新され、大航海時代によって世界が一つに結ばれた時代。',
        events: [
          {
            id: 'wd-rn-1',
            title: 'グーテンベルクの活版印刷術の発明とルネサンスの興隆',
            yearText: '1450年頃',
            sortYear: 1450,
            level: 'basic',
            isAnchor: true,
            detail: 'イタリアを中心に人間中心の文化が花開き、活版印刷術が知識の普及を加速させました。'
          },
          {
            id: 'wd-rn-2',
            title: 'コロンブスがアメリカ大陸（西インド諸島）に到達',
            yearText: '1492年',
            sortYear: 1492,
            level: 'basic',
            isAnchor: false,
            detail: 'スペインの支援で西回り航路を探検し、大航海時代と新大陸植民地化の幕開けとなりました。'
          },
          {
            id: 'wd-rn-3',
            title: 'ヴァスコ・ダ・ガマがインド航路を開拓',
            yearText: '1498年',
            sortYear: 1498,
            level: 'basic',
            isAnchor: false,
            detail: 'アフリカ南端の喜望峰を回り、直接インドへ到達して香辛料貿易を拡大しました。'
          },
          {
            id: 'wd-rn-4',
            title: 'ルターが「九十五か条の論題」を発表（宗教改革の始まり）',
            yearText: '1517年',
            sortYear: 1517,
            level: 'basic',
            isAnchor: false,
            detail: '免罪符（贖宥状）の販売を批判したことでプロテスタントが誕生し、キリスト教世界が分裂しました。'
          },
          {
            id: 'wd-rn-5',
            title: 'マゼラン艦隊による世界一周の達成',
            yearText: '1519〜1522年',
            sortYear: 1522,
            level: 'advanced',
            isAnchor: false,
            detail: '地球が丸いことを実証し、太平洋・インド洋を結ぶ地球規模の航路が開かれました。'
          },
          {
            id: 'wd-rn-6',
            title: '三十年戦争の終結（ウェストファリア条約）',
            yearText: '1648年',
            sortYear: 1648,
            level: 'advanced',
            isAnchor: true,
            detail: '最後の大規模宗教戦争が終わり、主権国家が並立する近代国際秩序の出発点となりました。'
          }
        ]
      },
      {
        id: 'wd-revolution',
        name: '絶対王政・市民革命',
        shortName: '市民革命',
        periodText: '1648〜1815年',
        startYear: 1648,
        endYear: 1815,
        barWeight: 12,
        color: '#5E35B1',
        bgColor: '#EDE7F6',
        summary: '国王の強い権力に対抗し、イギリス・アメリカ・フランスで自由と平等を掲げる市民革命が起きた時代。',
        events: [
          {
            id: 'wd-rv-1',
            title: 'イギリスで清教徒革命（ピューリタン革命）が起こる',
            yearText: '1642〜1649年',
            sortYear: 1642,
            level: 'basic',
            isAnchor: true,
            detail: 'クロムウェルら議会派が国王チャールズ1世を処刑し、一時的に共和政が樹立されました。'
          },
          {
            id: 'wd-rv-2',
            title: 'ルイ14世が親政を開始し、フランス絶対王政が全盛となる',
            yearText: '1661年',
            sortYear: 1661,
            level: 'advanced',
            isAnchor: false,
            detail: '「太陽王」と呼ばれたルイ14世はヴェルサイユ宮殿を築き、重商主義と常備軍で強大な王権を確立しました。'
          },
          {
            id: 'wd-rv-2b',
            title: 'イギリスで名誉革命が起こり「権利の章典」が制定される',
            yearText: '1688〜1689年',
            sortYear: 1689,
            level: 'basic',
            isAnchor: false,
            detail: '無血革命ののち国王が権利の章典を承認し、議会が主権を持つ立憲君主制の基礎が築かれました。'
          },
          {
            id: 'wd-rv-3',
            title: 'イギリスで産業革命が始まる（蒸気機関の改良など）',
            yearText: '1760年代〜',
            sortYear: 1765,
            level: 'basic',
            isAnchor: false,
            detail: '綿織物工業の機械化やワットの蒸気機関改良により、工場制機械工業が世界に広がりました。'
          },
          {
            id: 'wd-rv-4',
            title: 'アメリカ独立宣言が採択される',
            yearText: '1776年',
            sortYear: 1776,
            level: 'basic',
            isAnchor: false,
            detail: '基本的人権と国民主権をうたい、イギリスからの独立戦争を経て合衆国が誕生しました。'
          },
          {
            id: 'wd-rv-5',
            title: 'フランス革命の勃発と人権宣言の採択',
            yearText: '1789年',
            sortYear: 1789,
            level: 'basic',
            isAnchor: false,
            detail: 'バスティーユ牢獄襲撃から絶対王政と身分制度が崩壊し、自由・平等・博愛の理念が広がりました。'
          },
          {
            id: 'wd-rv-6',
            title: 'ナポレオンの失脚とウィーン会議',
            yearText: '1814〜1815年',
            sortYear: 1815,
            level: 'basic',
            isAnchor: true,
            detail: 'ヨーロッパ全土を席巻したナポレオンの敗北後、戦後秩序を話し合うウィーン会議が開かれました。'
          }
        ]
      },
      {
        id: 'wd-imperialism',
        name: '国民国家・帝国主義',
        shortName: '帝国主義',
        periodText: '1815〜1914年',
        startYear: 1815,
        endYear: 1914,
        barWeight: 12,
        color: '#C2185B',
        bgColor: '#FCE4EC',
        summary: '欧米列強がアジア・アフリカを植民地化する一方、各地で国民国家の形成や民族運動が進んだ時代。',
        events: [
          {
            id: 'wd-im-1',
            title: 'アヘン戦争が勃発し、南京条約が結ばれる',
            yearText: '1840〜1842年',
            sortYear: 1840,
            level: 'basic',
            isAnchor: true,
            detail: 'イギリスに敗れた清は香港を割譲し、欧米列強のアジア進出が本格化しました。'
          },
          {
            id: 'wd-im-2',
            title: 'インド大反乱（セポイの反乱）とムガル帝国の滅亡',
            yearText: '1857〜1858年',
            sortYear: 1857,
            level: 'advanced',
            isAnchor: false,
            detail: 'イギリス東インド会社に対する反乱ののち、インドはイギリス本国の直接統治下に置かれました。'
          },
          {
            id: 'wd-im-3',
            title: 'アメリカ南北戦争とリンカーンの奴隷解放宣言',
            yearText: '1861〜1865年',
            sortYear: 1863,
            level: 'basic',
            isAnchor: false,
            detail: '奴隷制や関税をめぐる南北の対立で北部が勝利し、アメリカの工業化が加速しました。'
          },
          {
            id: 'wd-im-4',
            title: 'ビスマルクのもとでドイツ帝国が成立する',
            yearText: '1871年',
            sortYear: 1871,
            level: 'advanced',
            isAnchor: false,
            detail: 'プロイセンの宰相ビスマルクが「鉄血政策」と普仏戦争での勝利によりドイツ統一を果たしました。'
          },
          {
            id: 'wd-im-5',
            title: '欧米列強によるアフリカ分割の本格化（ベルリン会議）',
            yearText: '1884〜1885年',
            sortYear: 1884,
            level: 'basic',
            isAnchor: false,
            detail: '帝国主義のもとで列強がアフリカ各地を植民地化し、列強間の対立が深まりました。'
          },
          {
            id: 'wd-im-6',
            title: '辛亥革命により中華民国が成立（孫文）',
            yearText: '1911〜1912年',
            sortYear: 1912,
            level: 'basic',
            isAnchor: true,
            detail: '2000年以上続いた中国の王朝支配（清）が終わり、アジア初の共和国が誕生しました。'
          }
        ]
      },
      {
        id: 'wd-worldwars',
        name: '二つの世界大戦',
        shortName: '世界大戦',
        periodText: '1914〜1945年',
        startYear: 1914,
        endYear: 1945,
        barWeight: 13,
        color: '#E65100',
        bgColor: '#FFF3E0',
        summary: '二度の世界大戦と世界恐慌が人類に甚大な被害をもたらし、国際協調の枠組みが模索された時代。',
        events: [
          {
            id: 'wd-ww-1',
            title: 'サラエヴォ事件をきっかけに第一次世界大戦が開戦',
            yearText: '1914年',
            sortYear: 1914,
            level: 'basic',
            isAnchor: true,
            detail: '三国同盟と三国協商の対立が爆発し、戦車・飛行機など新兵器が使われる総力戦となりました。'
          },
          {
            id: 'wd-ww-2',
            title: 'ロシア革命が起こり、世界初の社会主義政権が成立',
            yearText: '1917年',
            sortYear: 1917,
            level: 'basic',
            isAnchor: false,
            detail: 'レーニン率いるボリシェヴィキが政権を握り、1922年にソビエト連邦が樹立されました。'
          },
          {
            id: 'wd-ww-3',
            title: 'ヴェルサイユ条約の調印と国際連盟の設立',
            yearText: '1919〜1920年',
            sortYear: 1920,
            level: 'basic',
            isAnchor: false,
            detail: '第一次世界大戦の講和と世界平和維持をめざしましたが、アメリカの不参加などの弱点もありました。'
          },
          {
            id: 'wd-ww-4',
            title: 'ニューヨーク株価大暴落から世界恐慌が始まる',
            yearText: '1929年',
            sortYear: 1929,
            level: 'basic',
            isAnchor: false,
            detail: '世界的な失業と不況に対し、米国のニューディール政策や独伊のファシズム台頭が起こりました。'
          },
          {
            id: 'wd-ww-5',
            title: 'ドイツのポーランド侵攻により第二次世界大戦が開戦',
            yearText: '1939年',
            sortYear: 1939,
            level: 'basic',
            isAnchor: false,
            detail: 'ヒトラー率いるナチス・ドイツの侵略に対し英仏が宣戦布告し、全世界を巻き込む大戦となりました。'
          },
          {
            id: 'wd-ww-6',
            title: '第二次世界大戦の終結と国際連合の設立',
            yearText: '1945年',
            sortYear: 1945,
            level: 'basic',
            isAnchor: true,
            detail: 'ドイツ・日本の降伏により大戦が終結し、平和と安全を守る国際連合が発足しました。'
          }
        ]
      },
      {
        id: 'wd-coldwar-modern',
        name: '冷戦と現代',
        shortName: '冷戦・現代',
        periodText: '1945年〜現在',
        startYear: 1945,
        endYear: 2026,
        barWeight: 14,
        color: '#1976D2',
        bgColor: '#E3F2FD',
        summary: '米ソ冷戦とアジア・アフリカの独立を経て、冷戦終結後のグローバル化と多極化が進む現代。',
        events: [
          {
            id: 'wd-cm-1',
            title: '中華人民共和国の建国とNATO・東西陣営の対立（冷戦）',
            yearText: '1949年',
            sortYear: 1949,
            level: 'basic',
            isAnchor: true,
            detail: 'アメリカ中心の資本主義陣営とソ連中心の社会主義陣営が激しく対立する冷戦構造が固まりました。'
          },
          {
            id: 'wd-cm-2',
            title: '「アフリカの年」にアフリカ17か国が相次いで独立する',
            yearText: '1960年',
            sortYear: 1960,
            level: 'advanced',
            isAnchor: false,
            detail: 'アジア・アフリカ会議（1955年）以降の独立運動が高まり、植民地支配からの解放が大きく進みました。'
          },
          {
            id: 'wd-cm-3',
            title: 'キューバ危機が発生する',
            yearText: '1962年',
            sortYear: 1962,
            level: 'basic',
            isAnchor: false,
            detail: 'ソ連のミサイル配備をめぐり核戦争の瀬戸際まで緊張が高まりましたが、米ソ首脳の交渉で回避されました。'
          },
          {
            id: 'wd-cm-4',
            title: 'ベルリンの壁崩壊とマルタ会談（冷戦終結）',
            yearText: '1989年',
            sortYear: 1989,
            level: 'basic',
            isAnchor: false,
            detail: '東欧革命のうねりの中で東西ベルリンの壁が崩れ、米ソ首脳が冷戦の終結を宣言しました。'
          },
          {
            id: 'wd-cm-5',
            title: 'ソビエト連邦の解体とヨーロッパ連合（EU）の発足',
            yearText: '1991〜1993年',
            sortYear: 1991,
            level: 'basic',
            isAnchor: false,
            detail: 'ソ連崩壊でロシア連邦などが独立し、西欧では経済・政治統合を進めるEUが発足しました。'
          },
          {
            id: 'wd-cm-6',
            title: 'アメリカ同時多発テロと21世紀のグローバル化・SDGs採択',
            yearText: '2001〜2015年',
            sortYear: 2001,
            level: 'basic',
            isAnchor: true,
            detail: '国際テロや気候変動など地球規模の課題に対し、持続可能な開発目標（SDGs）など国際協力が模索されています。'
          }
        ]
      }
    ]
  }
};
