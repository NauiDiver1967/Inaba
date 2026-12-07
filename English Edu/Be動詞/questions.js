// Be動詞の基礎①：100個の日本文データ（Be動詞を使う文 50個 ＋ 一般動詞を使う文 50個）
// ※ 基礎学習として迷いが生じないよう、現在形の明確な文で構成しています。

window.BE_VERB_SENTENCES = [
  // ==========================================
  // Be動詞を使う文（50個）
  // ==========================================
  {
    id: 1,
    type: "be",
    ja: "私は中学生です。",
    en: "I am a junior high school student.",
    verbNote: "「〜です（職業・身分）」を表すため、Be動詞（am）を使います。"
  },
  {
    id: 2,
    type: "be",
    ja: "彼は親切な先生です。",
    en: "He is a kind teacher.",
    verbNote: "「〜です（人物の説明）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 3,
    type: "be",
    ja: "彼女は私の姉です。",
    en: "She is my sister.",
    verbNote: "「〜です（関係）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 4,
    type: "be",
    ja: "あなたはとても背が高いです。",
    en: "You are very tall.",
    verbNote: "「高い（tall）」は形容詞なので、Be動詞（are）を使います。"
  },
  {
    id: 5,
    type: "be",
    ja: "この本はとてもおもしろいです。",
    en: "This book is very interesting.",
    verbNote: "「おもしろい（interesting）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 6,
    type: "be",
    ja: "私たちは同じクラスです。",
    en: "We are in the same class.",
    verbNote: "「同じクラスにいる（所属）」を表すため、Be動詞（are）を使います。"
  },
  {
    id: 7,
    type: "be",
    ja: "彼らは私のクラスメートです。",
    en: "They are my classmates.",
    verbNote: "「〜です（複数）」を表すため、Be動詞（are）を使います。"
  },
  {
    id: 8,
    type: "be",
    ja: "今日はとても寒いです。",
    en: "It is very cold today.",
    verbNote: "天気・気温（cold）を表すときは、Be動詞（is）を使います。"
  },
  {
    id: 9,
    type: "be",
    ja: "私のかばんは机の上にあります。",
    en: "My bag is on the desk.",
    verbNote: "「〜にある（場所）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 10,
    type: "be",
    ja: "その犬はとてもかわいいです。",
    en: "The dog is very cute.",
    verbNote: "「かわいい（cute）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 11,
    type: "be",
    ja: "ケンは今、図書館にいます。",
    en: "Ken is in the library now.",
    verbNote: "「〜にいる（存在・場所）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 12,
    type: "be",
    ja: "私は今とても眠いです。",
    en: "I am very sleepy now.",
    verbNote: "「眠い（sleepy）」は形容詞（状態）なので、Be動詞（am）を使います。"
  },
  {
    id: 13,
    type: "be",
    ja: "あなたの部屋はとてもきれいです。",
    en: "Your room is very clean.",
    verbNote: "「きれい（clean）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 14,
    type: "be",
    ja: "私の父は医者です。",
    en: "My father is a doctor.",
    verbNote: "「〜です（職業）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 15,
    type: "be",
    ja: "このりんごは甘くておいしいです。",
    en: "This apple is sweet and delicious.",
    verbNote: "「甘い・おいしい（sweet / delicious）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 16,
    type: "be",
    ja: "あの山はとても有名です。",
    en: "That mountain is very famous.",
    verbNote: "「有名（famous）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 17,
    type: "be",
    ja: "ユキはピアノがとても上手です。",
    en: "Yuki is very good at playing the piano.",
    verbNote: "「〜が上手（be good at）」は形容詞 good を使うため、Be動詞（is）を使います。"
  },
  {
    id: 18,
    type: "be",
    ja: "その箱の中は空っぽです。",
    en: "The box is empty.",
    verbNote: "「空っぽ（empty）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 19,
    type: "be",
    ja: "私の誕生日は5月10日です。",
    en: "My birthday is May 10.",
    verbNote: "「〜は…です（日付）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 20,
    type: "be",
    ja: "子どもたちは公園にいます。",
    en: "The children are in the park.",
    verbNote: "「〜にいる（場所・複数）」を表すため、Be動詞（are）を使います。"
  },
  {
    id: 21,
    type: "be",
    ja: "この問題はかなり難しいです。",
    en: "This question is quite difficult.",
    verbNote: "「難しい（difficult）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 22,
    type: "be",
    ja: "トムはオーストラリア出身です。",
    en: "Tom is from Australia.",
    verbNote: "「〜出身です（be from）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 23,
    type: "be",
    ja: "私は今とてもお腹がすいています。",
    en: "I am very hungry now.",
    verbNote: "「お腹がすいている（hungry）」は形容詞なので、Be動詞（am）を使います。"
  },
  {
    id: 24,
    type: "be",
    ja: "これらの花は本当に美しいです。",
    en: "These flowers are really beautiful.",
    verbNote: "「美しい（beautiful）」は形容詞なので、Be動詞（are）を使います。"
  },
  {
    id: 25,
    type: "be",
    ja: "母は今、台所にいます。",
    en: "My mother is in the kitchen now.",
    verbNote: "「〜にいる（場所）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 26,
    type: "be",
    ja: "この川の水はとても冷たいです。",
    en: "The water in this river is very cold.",
    verbNote: "「冷たい（cold）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 27,
    type: "be",
    ja: "彼はいつも忙しいです。",
    en: "He is always busy.",
    verbNote: "「忙しい（busy）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 28,
    type: "be",
    ja: "英語は私の好きな教科です。",
    en: "English is my favorite subject.",
    verbNote: "「英語＝好きな教科（〜です）」なので、Be動詞（is）を使います。"
  },
  {
    id: 29,
    type: "be",
    ja: "あなたたちは本当に親切です。",
    en: "You are really kind.",
    verbNote: "「親切（kind）」は形容詞なので、Be動詞（are）を使います。"
  },
  {
    id: 30,
    type: "be",
    ja: "あの建物は古い病院です。",
    en: "That building is an old hospital.",
    verbNote: "「〜です（名詞の説明）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 31,
    type: "be",
    ja: "私の祖父は70歳です。",
    en: "My grandfather is seventy years old.",
    verbNote: "年齢を表すときは、Be動詞（is）を使います。"
  },
  {
    id: 32,
    type: "be",
    ja: "そのニュースを聞いて私はうれしいです。",
    en: "I am happy to hear the news.",
    verbNote: "「うれしい（happy）」は感情を表す形容詞なので、Be動詞（am）を使います。"
  },
  {
    id: 33,
    type: "be",
    ja: "駅は学校の近くにあります。",
    en: "The station is near the school.",
    verbNote: "「〜にある（場所）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 34,
    type: "be",
    ja: "この靴は私には大きすぎます。",
    en: "These shoes are too big for me.",
    verbNote: "「大きい（big）」は形容詞なので、Be動詞（are）を使います。"
  },
  {
    id: 35,
    type: "be",
    ja: "今、午後3時です。",
    en: "It is three p.m. now.",
    verbNote: "時刻を表すときは、主語 It と Be動詞（is）を使います。"
  },
  {
    id: 36,
    type: "be",
    ja: "彼女は音楽にとても興味があります。",
    en: "She is very interested in music.",
    verbNote: "「〜に興味がある（be interested in）」は Be動詞（is）を使います。"
  },
  {
    id: 37,
    type: "be",
    ja: "私たちの町はとても静かです。",
    en: "Our town is very quiet.",
    verbNote: "「静か（quiet）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 38,
    type: "be",
    ja: "その子猫たちはとても小さいです。",
    en: "Those kittens are very small.",
    verbNote: "「小さい（small）」は形容詞なので、Be動詞（are）を使います。"
  },
  {
    id: 39,
    type: "be",
    ja: "あなたは私の親友です。",
    en: "You are my best friend.",
    verbNote: "「〜です（関係）」を表すため、Be動詞（are）を使います。"
  },
  {
    id: 40,
    type: "be",
    ja: "彼の声はとても大きいです。",
    en: "His voice is very loud.",
    verbNote: "「大きい（loud）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 41,
    type: "be",
    ja: "このテストはとても簡単です。",
    en: "This test is very easy.",
    verbNote: "「簡単（easy）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 42,
    type: "be",
    ja: "私の自転車は新しいです。",
    en: "My bicycle is new.",
    verbNote: "「新しい（new）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 43,
    type: "be",
    ja: "彼らはとても良い選手たちです。",
    en: "They are very good players.",
    verbNote: "「〜です（複数名詞）」を表すため、Be動詞（are）を使います。"
  },
  {
    id: 44,
    type: "be",
    ja: "図書館は今日、閉まっています（休館です）。",
    en: "The library is closed today.",
    verbNote: "「閉まっている状態（closed）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 45,
    type: "be",
    ja: "この椅子はとても丈夫です。",
    en: "This chair is very strong.",
    verbNote: "「丈夫（strong）」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 46,
    type: "be",
    ja: "私は準備ができています。",
    en: "I am ready.",
    verbNote: "「準備ができている（ready）」は形容詞なので、Be動詞（am）を使います。"
  },
  {
    id: 47,
    type: "be",
    ja: "その映画館は駅の向かいにあります。",
    en: "The movie theater is across from the station.",
    verbNote: "「〜にある（場所）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 48,
    type: "be",
    ja: "春は暖かくて気持ちがいいです。",
    en: "Spring is warm and pleasant.",
    verbNote: "「暖かい・気持ちがいい」は形容詞なので、Be動詞（is）を使います。"
  },
  {
    id: 49,
    type: "be",
    ja: "あの背の高い男性は私の叔父です。",
    en: "That tall man is my uncle.",
    verbNote: "「〜です（人物の説明）」を表すため、Be動詞（is）を使います。"
  },
  {
    id: 50,
    type: "be",
    ja: "私たちはみんな元気です。",
    en: "We are all fine.",
    verbNote: "「元気（fine）」は形容詞なので、Be動詞（are）を使います。"
  },

  // ==========================================
  // 一般動詞を使う文（50個）
  // ==========================================
  {
    id: 51,
    type: "general",
    ja: "私は毎日サッカーをします。",
    en: "I play soccer every day.",
    verbNote: "「する（play）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 52,
    type: "general",
    ja: "彼は毎朝7時に起きます。",
    en: "He gets up at seven every morning.",
    verbNote: "「起きる（get up）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 53,
    type: "general",
    ja: "彼女は英語をよく勉強します。",
    en: "She studies English hard.",
    verbNote: "「勉強する（study）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 54,
    type: "general",
    ja: "私は音楽を聴くことが好きです。",
    en: "I like listening to music.",
    verbNote: "「好きだ（like）」は英語では一般動詞なので、Be動詞は使いません。"
  },
  {
    id: 55,
    type: "general",
    ja: "私たちは歩いて学校へ行きます。",
    en: "We walk to school.",
    verbNote: "「歩く（walk）／行く（go）」は動作なので、一般動詞を使います。"
  },
  {
    id: 56,
    type: "general",
    ja: "私の姉はギターをとても上手に弾きます。",
    en: "My sister plays the guitar very well.",
    verbNote: "「弾く（play）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 57,
    type: "general",
    ja: "彼らは大阪に住んでいます。",
    en: "They live in Osaka.",
    verbNote: "「住む（live）」は一般動詞なので、Be動詞は使いません。"
  },
  {
    id: 58,
    type: "general",
    ja: "私は朝ごはんにパンを食べます。",
    en: "I eat bread for breakfast.",
    verbNote: "「食べる（eat）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 59,
    type: "general",
    ja: "ケンはかわいい猫を2匹飼っています。",
    en: "Ken has two cute cats.",
    verbNote: "「飼っている・持っている（have）」は一般動詞を使います。"
  },
  {
    id: 60,
    type: "general",
    ja: "あなたは放課後にテニスをしますか。",
    en: "Do you play tennis after school?",
    verbNote: "「する（play）」という一般動詞の文です。"
  },
  {
    id: 61,
    type: "general",
    ja: "父は毎朝コーヒーを飲みます。",
    en: "My father drinks coffee every morning.",
    verbNote: "「飲む（drink）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 62,
    type: "general",
    ja: "私たちは放課後に図書館で本を読みます。",
    en: "We read books in the library after school.",
    verbNote: "「読む（read）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 63,
    type: "general",
    ja: "母はおいしいカレーを作ります。",
    en: "My mother cooks delicious curry.",
    verbNote: "「料理する・作る（cook / make）」は一般動詞を使います。"
  },
  {
    id: 64,
    type: "general",
    ja: "私は毎晩10時に寝ます。",
    en: "I go to bed at ten every night.",
    verbNote: "「寝る（go to bed）」という動作なので、一般動詞を使います。"
  },
  {
    id: 65,
    type: "general",
    ja: "彼はフランス語を少し話します。",
    en: "He speaks French a little.",
    verbNote: "「話す（speak）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 66,
    type: "general",
    ja: "彼女は毎日日記を書きます。",
    en: "She writes a diary every day.",
    verbNote: "「書く（write）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 67,
    type: "general",
    ja: "私はその映画を何度も見ます。",
    en: "I watch that movie many times.",
    verbNote: "「見る（watch）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 68,
    type: "general",
    ja: "兄は市内の病院で働いています。",
    en: "My brother works at a hospital in the city.",
    verbNote: "「働く（work）」は一般動詞なので、Be動詞は使いません。"
  },
  {
    id: 69,
    type: "general",
    ja: "彼らは日曜日に公園を走ります。",
    en: "They run in the park on Sundays.",
    verbNote: "「走る（run）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 70,
    type: "general",
    ja: "私は新しい自転車がほしいです。",
    en: "I want a new bicycle.",
    verbNote: "「ほしい（want）」は英語では一般動詞なので、Be動詞は使いません。"
  },
  {
    id: 71,
    type: "general",
    ja: "ユキはよく母の手伝いをします。",
    en: "Yuki often helps her mother.",
    verbNote: "「手伝う（help）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 72,
    type: "general",
    ja: "私はあなたの名前を知っています。",
    en: "I know your name.",
    verbNote: "「知っている（know）」は一般動詞なので、Be動詞は使いません。"
  },
  {
    id: 73,
    type: "general",
    ja: "その電車は毎時8時に出発します。",
    en: "The train leaves at eight every hour.",
    verbNote: "「出発する（leave）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 74,
    type: "general",
    ja: "私たちは夏休みに海で泳ぎます。",
    en: "We swim in the sea during summer vacation.",
    verbNote: "「泳ぐ（swim）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 75,
    type: "general",
    ja: "祖父は庭でたくさんの花を育てています。",
    en: "My grandfather grows many flowers in the garden.",
    verbNote: "「育てる（grow）」は一般動詞なので、Be動詞は使いません。"
  },
  {
    id: 76,
    type: "general",
    ja: "トムは毎週土曜日に部屋を掃除します。",
    en: "Tom cleans his room every Saturday.",
    verbNote: "「掃除する（clean）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 77,
    type: "general",
    ja: "私は学校へ行くためにバスに乗ります。",
    en: "I take a bus to go to school.",
    verbNote: "「乗る（take）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 78,
    type: "general",
    ja: "彼女は動物や自然の写真を撮ります。",
    en: "She takes pictures of animals and nature.",
    verbNote: "「撮る（take）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 79,
    type: "general",
    ja: "彼らは放課後に教室で歌を歌います。",
    en: "They sing songs in the classroom after school.",
    verbNote: "「歌う（sing）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 80,
    type: "general",
    ja: "私は月に一度、祖母に手紙を送ります。",
    en: "I send a letter to my grandmother once a month.",
    verbNote: "「送る（send）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 81,
    type: "general",
    ja: "その店は朝9時に開きます。",
    en: "The shop opens at nine in the morning.",
    verbNote: "「開く（open）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 82,
    type: "general",
    ja: "彼は冬に北海道でスキーをします。",
    en: "He skis in Hokkaido in winter.",
    verbNote: "「スキーをする（ski）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 83,
    type: "general",
    ja: "私は毎日お風呂に入る前に歯を磨きます。",
    en: "I brush my teeth every day before taking a bath.",
    verbNote: "「磨く（brush）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 84,
    type: "general",
    ja: "私たちのクラスは来週、博物館を訪れます。",
    en: "Our class visits the museum next week.",
    verbNote: "「訪れる（visit）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 85,
    type: "general",
    ja: "彼女はよく美術の時間に動物の絵を描きます。",
    en: "She often draws pictures of animals in art class.",
    verbNote: "「描く（draw）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 86,
    type: "general",
    ja: "私は毎朝、顔を洗います。",
    en: "I wash my face every morning.",
    verbNote: "「洗う（wash）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 87,
    type: "general",
    ja: "兄は新しいスマートフォンを使っています。",
    en: "My brother uses a new smartphone.",
    verbNote: "「使う（use）」は一般動詞なので、Be動詞は使いません。"
  },
  {
    id: 88,
    type: "general",
    ja: "授業は午前8時30分に始まります。",
    en: "Class starts at eight thirty a.m.",
    verbNote: "「始まる（start）」という動作・出来事を表すため、一般動詞を使います。"
  },
  {
    id: 89,
    type: "general",
    ja: "私は駅の前で友達を待ちます。",
    en: "I wait for my friend in front of the station.",
    verbNote: "「待つ（wait）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 90,
    type: "general",
    ja: "彼女は週末にスーパーで買い物をします。",
    en: "She shops at the supermarket on weekends.",
    verbNote: "「買い物をする（shop）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 91,
    type: "general",
    ja: "私たちはテレビのニュースを毎晩見ます。",
    en: "We watch the news on TV every night.",
    verbNote: "「見る（watch）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 92,
    type: "general",
    ja: "彼は自転車で駅まで行きます。",
    en: "He goes to the station by bike.",
    verbNote: "「行く（go）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 93,
    type: "general",
    ja: "私は今日、早く家に着きます。",
    en: "I arrive home early today.",
    verbNote: "「着く（arrive）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 94,
    type: "general",
    ja: "その男の子はいつも笑顔で挨拶をします。",
    en: "The boy always greets people with a smile.",
    verbNote: "「挨拶をする（greet）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 95,
    type: "general",
    ja: "私は寝る前に少しだけ漫画を読みます。",
    en: "I read manga for a little while before going to bed.",
    verbNote: "「読む（read）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 96,
    type: "general",
    ja: "母は毎日庭の植物に水をやります。",
    en: "My mother waters the plants in the garden every day.",
    verbNote: "「水をやる（water）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 97,
    type: "general",
    ja: "彼らは冬休みに雪だるまを作ります。",
    en: "They make a snowman during winter vacation.",
    verbNote: "「作る（make）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 98,
    type: "general",
    ja: "私はこの町がとても好きです。",
    en: "I like this town very much.",
    verbNote: "「好きだ（like）」は英語では一般動詞を使います。"
  },
  {
    id: 99,
    type: "general",
    ja: "彼女は先生に英語で質問をします。",
    en: "She asks her teacher a question in English.",
    verbNote: "「尋ねる・質問する（ask）」という動作を表すため、一般動詞を使います。"
  },
  {
    id: 100,
    type: "general",
    ja: "私は放課後に友達と公園で遊びます。",
    en: "I play with my friends in the park after school.",
    verbNote: "「遊ぶ（play）」という動作を表すため、一般動詞を使います。"
  }
];

// 後方互換エイリアス
window.BE_VERB_L1_SENTENCES = window.BE_VERB_SENTENCES;

// ==========================================
// Level 2：現在形のBe動詞穴埋め（50問：am / is / are）
// ※ 主語（subject）を強調表示して現在形の使い分けを練習します
// ==========================================
window.BE_VERB_L2_QUESTIONS = [
  {
    id: 201,
    sentence: "I ___ a member of the basketball club.",
    subject: "I",
    translation: "私はバスケットボール部の部員です。",
    answer: "am",
    explanation: "主語が「I（1人称単数）」の現在形なので「am」を使います。"
  },
  {
    id: 202,
    sentence: "You ___ very good at drawing pictures.",
    subject: "You",
    translation: "あなたは絵を描くのがとても上手ですね。",
    answer: "are",
    explanation: "主語が「You（2人称）」の現在形なので「are」を使います。"
  },
  {
    id: 203,
    sentence: "Ken ___ in the music room now.",
    subject: "Ken",
    translation: "ケンは今、音楽室にいます。",
    answer: "is",
    explanation: "主語が「Ken（3人称単数）」なので「is」を使います。"
  },
  {
    id: 204,
    sentence: "My sister ___ a university student in Kyoto.",
    subject: "My sister",
    translation: "私の姉は京都の大学生です。",
    answer: "is",
    explanation: "主語が「My sister（3人称単数＝she）」なので「is」を使います。"
  },
  {
    id: 205,
    sentence: "We ___ ready for the English speech contest.",
    subject: "We",
    translation: "私たちは英語スピーチコンテストの準備ができています。",
    answer: "are",
    explanation: "主語が「We（1人称複数）」なので「are」を使います。"
  },
  {
    id: 206,
    sentence: "They ___ from Canada.",
    subject: "They",
    translation: "彼らはカナダ出身です。",
    answer: "are",
    explanation: "主語が「They（3人称複数）」なので「are」を使います。"
  },
  {
    id: 207,
    sentence: "This library ___ open until eight o'clock.",
    subject: "This library",
    translation: "この図書館は8時まで開いています。",
    answer: "is",
    explanation: "主語が「This library（3人称単数＝it）」なので「is」を使います。"
  },
  {
    id: 208,
    sentence: "These apples ___ very sweet and juicy.",
    subject: "These apples",
    translation: "これらのりんごはとても甘くてジューシーです。",
    answer: "are",
    explanation: "主語が「These apples（複数）」なので「are」を使います。"
  },
  {
    id: 209,
    sentence: "I ___ not busy this afternoon.",
    subject: "I",
    translation: "私は今日の午後は忙しくありません。",
    answer: "am",
    explanation: "主語が「I」の否定文なので「am」を使います（I am not 〜）。"
  },
  {
    id: 210,
    sentence: "___ your father a dentist?",
    subject: "your father",
    translation: "あなたのお父さんは歯科医ですか。",
    answer: "is",
    explanation: "疑問文でも主語「your father（3人称単数）」を見て「Is」を選びます。"
  },
  {
    id: 211,
    sentence: "Tom and Yuki ___ in the same class.",
    subject: "Tom and Yuki",
    translation: "トムとユキは同じクラスです。",
    answer: "are",
    explanation: "主語が「Tom and Yuki（2人＝複数）」なので「are」を使います。"
  },
  {
    id: 212,
    sentence: "That tall building ___ our city hall.",
    subject: "That tall building",
    translation: "あの高い建物は私たちの市役所です。",
    answer: "is",
    explanation: "主語が「That tall building（単数）」なので「is」を使います。"
  },
  {
    id: 213,
    sentence: "___ you interested in Japanese history?",
    subject: "you",
    translation: "あなたは日本の歴史に興味がありますか。",
    answer: "are",
    explanation: "疑問文の主語が「you」なので「Are」を使います。"
  },
  {
    id: 214,
    sentence: "My cat ___ sleeping on the warm sofa.",
    subject: "My cat",
    translation: "私の猫は暖かいソファの上で眠っています。",
    answer: "is",
    explanation: "主語が「My cat（単数）」なので「is」を使います。"
  },
  {
    id: 215,
    sentence: "I ___ excited about the school trip.",
    subject: "I",
    translation: "私は修学旅行にワクワクしています。",
    answer: "am",
    explanation: "主語が「I」なので「am」を使います。"
  },
  {
    id: 216,
    sentence: "The students ___ quiet in the library.",
    subject: "The students",
    translation: "生徒たちは図書館で静かにしています。",
    answer: "are",
    explanation: "主語が「The students（複数）」なので「are」を使います。"
  },
  {
    id: 217,
    sentence: "It ___ sunny and warm today.",
    subject: "It",
    translation: "今日は晴れて暖かいです。",
    answer: "is",
    explanation: "天気の主語「It（3人称単数）」なので「is」を使います。"
  },
  {
    id: 218,
    sentence: "My shoes ___ under the chair.",
    subject: "My shoes",
    translation: "私の靴はいすの下にあります。",
    answer: "are",
    explanation: "shoes は2足1組で複数扱いなので、主語「My shoes」には「are」を使います。"
  },
  {
    id: 219,
    sentence: "Ms. Tanaka ___ our science teacher.",
    subject: "Ms. Tanaka",
    translation: "田中先生は私たちの理科の先生です。",
    answer: "is",
    explanation: "主語が「Ms. Tanaka（3人称単数）」なので「is」を使います。"
  },
  {
    id: 220,
    sentence: "___ I late for the meeting?",
    subject: "I",
    translation: "私は会議に遅れていますか。",
    answer: "am",
    explanation: "疑問文でも主語が「I」なので「Am」を使います。"
  },
  {
    id: 221,
    sentence: "Those boxes ___ too heavy for one person.",
    subject: "Those boxes",
    translation: "それらの箱は一人では重すぎます。",
    answer: "are",
    explanation: "主語が「Those boxes（複数）」なので「are」を使います。"
  },
  {
    id: 222,
    sentence: "English ___ my favorite subject at school.",
    subject: "English",
    translation: "英語は学校で私の一番好きな教科です。",
    answer: "is",
    explanation: "教科名「English（単数扱い）」が主語なので「is」を使います。"
  },
  {
    id: 223,
    sentence: "We ___ not hungry right now.",
    subject: "We",
    translation: "私たちは今、お腹がすいていません。",
    answer: "are",
    explanation: "主語が「We（複数）」なので「are」を使います。"
  },
  {
    id: 224,
    sentence: "The water in this lake ___ very clear.",
    subject: "The water in this lake",
    translation: "この湖の水はとても澄んでいます。",
    answer: "is",
    explanation: "主語の中心は数えられない名詞「The water（単数扱い）」なので「is」を使います。"
  },
  {
    id: 225,
    sentence: "My brother and I ___ good friends.",
    subject: "My brother and I",
    translation: "私の兄と私は仲の良い友達です。",
    answer: "are",
    explanation: "「兄と私（＝we）」で複数になるため「are」を使います。"
  },
  {
    id: 226,
    sentence: "___ this notebook yours?",
    subject: "this notebook",
    translation: "このノートはあなたのものですか。",
    answer: "is",
    explanation: "疑問文の主語が「this notebook（単数）」なので「Is」を使います。"
  },
  {
    id: 227,
    sentence: "I ___ very glad to meet you here.",
    subject: "I",
    translation: "ここであなたに会えてとてもうれしいです。",
    answer: "am",
    explanation: "主語が「I」なので「am」を使います。"
  },
  {
    id: 228,
    sentence: "The children ___ playing happily in the yard.",
    subject: "The children",
    translation: "子どもたちは庭で楽しそうに遊んでいます。",
    answer: "are",
    explanation: "children は child の複数形なので、主語「The children」には「are」を使います。"
  },
  {
    id: 229,
    sentence: "Your new bicycle ___ really cool.",
    subject: "Your new bicycle",
    translation: "あなたの新しい自転車は本当にかっこいいですね。",
    answer: "is",
    explanation: "主語が「Your new bicycle（単数）」なので「is」を使います。"
  },
  {
    id: 230,
    sentence: "___ those girls in the tennis club?",
    subject: "those girls",
    translation: "あの女の子たちはテニス部ですか。",
    answer: "are",
    explanation: "疑問文の主語が「those girls（複数）」なので「Are」を使います。"
  },
  {
    id: 231,
    sentence: "He ___ always kind to everyone.",
    subject: "He",
    translation: "彼はいつもみんなに親切です。",
    answer: "is",
    explanation: "主語が「He（3人称単数）」なので「is」を使います。"
  },
  {
    id: 232,
    sentence: "I ___ from a small town near the sea.",
    subject: "I",
    translation: "私は海の近くの小さな町の出身です。",
    answer: "am",
    explanation: "主語が「I」なので「am」を使います。"
  },
  {
    id: 233,
    sentence: "Both of my parents ___ teachers.",
    subject: "Both of my parents",
    translation: "私の両親は二人とも教師です。",
    answer: "are",
    explanation: "「両親の二人とも（複数）」が主語なので「are」を使います。"
  },
  {
    id: 234,
    sentence: "The station ___ about ten minutes away on foot.",
    subject: "The station",
    translation: "駅は歩いて約10分のところにあります。",
    answer: "is",
    explanation: "主語が「The station（単数）」なので「is」を使います。"
  },
  {
    id: 235,
    sentence: "You ___ my best friend.",
    subject: "You",
    translation: "あなたは私の親友です。",
    answer: "are",
    explanation: "主語が「You」なので「are」を使います。"
  },
  {
    id: 236,
    sentence: "Everyone in this room ___ very friendly.",
    subject: "Everyone in this room",
    translation: "この部屋の誰もがみなとても親しみやすいです。",
    answer: "is",
    explanation: "Everyone は意味が「みんな」でも文法上は3人称単数扱いなので「is」を使います。"
  },
  {
    id: 237,
    sentence: "I ___ sure that you will win the game.",
    subject: "I",
    translation: "私はあなたが試合に勝つと確信しています。",
    answer: "am",
    explanation: "主語が「I」なので「am」を使います。"
  },
  {
    id: 238,
    sentence: "These math problems ___ quite difficult.",
    subject: "These math problems",
    translation: "これらの数学の問題はかなり難しいです。",
    answer: "are",
    explanation: "主語が「These math problems（複数）」なので「are」を使います。"
  },
  {
    id: 239,
    sentence: "She ___ not at home right now.",
    subject: "She",
    translation: "彼女は今、家にいません。",
    answer: "is",
    explanation: "主語が「She（3人称単数）」なので「is」を使います。"
  },
  {
    id: 240,
    sentence: "How old ___ your little brother?",
    subject: "your little brother",
    translation: "あなたの弟さんは何歳ですか。",
    answer: "is",
    explanation: "主語が「your little brother（3人称単数）」なので「is」を使います。"
  },
  {
    id: 241,
    sentence: "Some books on the table ___ written in French.",
    subject: "Some books on the table",
    translation: "テーブルの上のいくつかの本はフランス語で書かれています。",
    answer: "are",
    explanation: "主語の中心が「Some books（複数）」なので「are」を使います。"
  },
  {
    id: 242,
    sentence: "That movie ___ very popular among teenagers.",
    subject: "That movie",
    translation: "あの映画は10代の間でとても人気があります。",
    answer: "is",
    explanation: "主語が「That movie（単数）」なので「is」を使います。"
  },
  {
    id: 243,
    sentence: "We ___ proud of our school soccer team.",
    subject: "We",
    translation: "私たちは学校のサッカー部を誇りに思っています。",
    answer: "are",
    explanation: "主語が「We（1人称複数）」なので「are」を使います。"
  },
  {
    id: 244,
    sentence: "I ___ thirsty after running five kilometers.",
    subject: "I",
    translation: "私は5キロ走ったあとでのどが渇いています。",
    answer: "am",
    explanation: "主語が「I」なので「am」を使います。"
  },
  {
    id: 245,
    sentence: "The flowers in the park ___ very colorful.",
    subject: "The flowers in the park",
    translation: "公園の花々はとても色鮮やかです。",
    answer: "are",
    explanation: "主語の中心が「The flowers（複数）」なので「are」を使います。"
  },
  {
    id: 246,
    sentence: "This coffee ___ too hot to drink now.",
    subject: "This coffee",
    translation: "このコーヒーは今飲むには熱すぎます。",
    answer: "is",
    explanation: "主語が「This coffee（不可算・単数扱い）」なので「is」を使います。"
  },
  {
    id: 247,
    sentence: "___ you and your sister ready to leave?",
    subject: "you and your sister",
    translation: "あなたとお姉さんは出発する準備ができていますか。",
    answer: "are",
    explanation: "主語が「you and your sister（2人＝複数）」なので「Are」を使います。"
  },
  {
    id: 248,
    sentence: "My grandfather ___ seventy-five years old.",
    subject: "My grandfather",
    translation: "私の祖父は75歳です。",
    answer: "is",
    explanation: "主語が「My grandfather（3人称単数）」なので「is」を使います。"
  },
  {
    id: 249,
    sentence: "I ___ happy to help you with your homework.",
    subject: "I",
    translation: "あなたの宿題を手伝えてうれしいです。",
    answer: "am",
    explanation: "主語が「I」なので「am」を使います。"
  },
  {
    id: 250,
    sentence: "All the windows in this classroom ___ open.",
    subject: "All the windows in this classroom",
    translation: "この教室のすべての窓が開いています。",
    answer: "are",
    explanation: "主語の中心が「All the windows（複数）」なので「are」を使います。"
  }
];

// ==========================================
// Level 3：現在・過去・未来（原形）のBe動詞穴埋め（50問）
// ※ 主語（subject）と時制を表す語句（tenseWords）を両方強調表示します
// ==========================================
window.BE_VERB_L3_QUESTIONS = [
  // --- 現在（am / is / are）17問 ---
  {
    id: 301,
    sentence: "I ___ in the library right now.",
    subject: "I",
    tenseWords: ["right now"],
    tenseType: "present",
    translation: "私はちょうど今、図書館にいます。",
    answer: "am",
    explanation: "時制が「right now（現在）」で、主語が「I」なので「am」を使います。"
  },
  {
    id: 302,
    sentence: "Ken ___ very busy today.",
    subject: "Ken",
    tenseWords: ["today"],
    tenseType: "present",
    translation: "ケンは今日、とても忙しいです。",
    answer: "is",
    explanation: "時制が「today（現在）」で、主語が「Ken（3人称単数）」なので「is」を使います。"
  },
  {
    id: 303,
    sentence: "We ___ in Hokkaido this week.",
    subject: "We",
    tenseWords: ["this week"],
    tenseType: "present",
    translation: "私たちは今週、北海道にいます。",
    answer: "are",
    explanation: "時制が「this week（現在）」で、主語が「We（複数）」なので「are」を使います。"
  },
  {
    id: 304,
    sentence: "The shop ___ closed at the moment.",
    subject: "The shop",
    tenseWords: ["at the moment"],
    tenseType: "present",
    translation: "その店は今のところ閉まっています。",
    answer: "is",
    explanation: "時制が「at the moment（現在）」で、主語が「The shop（単数）」なので「is」を使います。"
  },
  {
    id: 305,
    sentence: "You ___ always kind to new students.",
    subject: "You",
    tenseWords: ["always"],
    tenseType: "present",
    translation: "あなたはいつも新しい生徒に親切ですね。",
    answer: "are",
    explanation: "習慣の「always（現在形）」で、主語が「You」なので「are」を使います。"
  },
  {
    id: 306,
    sentence: "These days, smartphones ___ very useful for studying.",
    subject: "smartphones",
    tenseWords: ["These days"],
    tenseType: "present",
    translation: "最近では、スマートフォンは勉強にとても役立ちます。",
    answer: "are",
    explanation: "時制が「These days（最近・現在）」で、主語が「smartphones（複数）」なので「are」を使います。"
  },
  {
    id: 307,
    sentence: "I ___ very sleepy this morning.",
    subject: "I",
    tenseWords: ["this morning"],
    tenseType: "present",
    translation: "私は今朝とても眠いです。",
    answer: "am",
    explanation: "現在の状態を表す「this morning」で、主語が「I」なので「am」を使います。"
  },
  {
    id: 308,
    sentence: "My sister ___ a nurse at a hospital now.",
    subject: "My sister",
    tenseWords: ["now"],
    tenseType: "present",
    translation: "私の姉は今、病院で看護師をしています。",
    answer: "is",
    explanation: "時制が「now（現在）」で、主語が「My sister（3人称単数）」なので「is」を使います。"
  },
  {
    id: 309,
    sentence: "They ___ still in the classroom right now.",
    subject: "They",
    tenseWords: ["right now"],
    tenseType: "present",
    translation: "彼らはちょうど今、まだ教室にいます。",
    answer: "are",
    explanation: "時制が「right now（現在）」で、主語が「They（複数）」なので「are」を使います。"
  },
  {
    id: 310,
    sentence: "It ___ quite cool outside today.",
    subject: "It",
    tenseWords: ["today"],
    tenseType: "present",
    translation: "今日、外はかなり涼しいです。",
    answer: "is",
    explanation: "時制が「today（現在）」で、主語が「It（単数）」なので「is」を使います。"
  },
  {
    id: 311,
    sentence: "Both of the parks ___ crowded now.",
    subject: "Both of the parks",
    tenseWords: ["now"],
    tenseType: "present",
    translation: "その2つの公園は今、どちらも混雑しています。",
    answer: "are",
    explanation: "時制が「now（現在）」で、主語が「Both of the parks（複数）」なので「are」を使います。"
  },
  {
    id: 312,
    sentence: "I ___ ready to start the test now.",
    subject: "I",
    tenseWords: ["now"],
    tenseType: "present",
    translation: "私は今、テストを始める準備ができています。",
    answer: "am",
    explanation: "時制が「now（現在）」で、主語が「I」なので「am」を使います。"
  },
  {
    id: 313,
    sentence: "Yuki ___ very popular at school these days.",
    subject: "Yuki",
    tenseWords: ["these days"],
    tenseType: "present",
    translation: "ユキは最近、学校でとても人気があります。",
    answer: "is",
    explanation: "時制が「these days（現在）」で、主語が「Yuki（3人称単数）」なので「is」を使います。"
  },
  {
    id: 314,
    sentence: "___ you free right now?",
    subject: "you",
    tenseWords: ["right now"],
    tenseType: "present",
    translation: "あなたはちょうど今、暇ですか。",
    answer: "are",
    explanation: "時制が「right now（現在）」で、主語が「you」なので「Are」を使います。"
  },
  {
    id: 315,
    sentence: "The weather ___ very pleasant this month.",
    subject: "The weather",
    tenseWords: ["this month"],
    tenseType: "present",
    translation: "今月は天気がとても快適です。",
    answer: "is",
    explanation: "時制が「this month（現在）」で、主語が「The weather（単数扱い）」なので「is」を使います。"
  },
  {
    id: 316,
    sentence: "My parents ___ at work today.",
    subject: "My parents",
    tenseWords: ["today"],
    tenseType: "present",
    translation: "私の両親は今日、仕事に行っています（職場にいます）。",
    answer: "are",
    explanation: "時制が「today（現在）」で、主語が「My parents（複数）」なので「are」を使います。"
  },
  {
    id: 317,
    sentence: "___ Tom in his room now?",
    subject: "Tom",
    tenseWords: ["now"],
    tenseType: "present",
    translation: "トムは今、自分の部屋にいますか。",
    answer: "is",
    explanation: "時制が「now（現在）」で、主語が「Tom（3人称単数）」なので「Is」を使います。"
  },

  // --- 過去（was / were）18問 ---
  {
    id: 318,
    sentence: "I ___ very tired yesterday.",
    subject: "I",
    tenseWords: ["yesterday"],
    tenseType: "past",
    translation: "私は昨日、とても疲れていました。",
    answer: "was",
    explanation: "時制が「yesterday（過去）」で、主語が「I（単数）」なので「was」を使います。"
  },
  {
    id: 319,
    sentence: "You ___ absent from school last Monday.",
    subject: "You",
    tenseWords: ["last Monday"],
    tenseType: "past",
    translation: "あなたは先週の月曜日、学校を休んでいました。",
    answer: "were",
    explanation: "時制が「last Monday（過去）」で、主語が「You」なので「were」を使います。"
  },
  {
    id: 320,
    sentence: "She ___ in London two years ago.",
    subject: "She",
    tenseWords: ["two years ago"],
    tenseType: "past",
    translation: "彼女は2年前、ロンドンにいました。",
    answer: "was",
    explanation: "時制が「two years ago（過去）」で、主語が「She（3人称単数）」なので「was」を使います。"
  },
  {
    id: 321,
    sentence: "They ___ good friends ten years ago.",
    subject: "They",
    tenseWords: ["ten years ago"],
    tenseType: "past",
    translation: "彼らは10年前、仲の良い友達でした。",
    answer: "were",
    explanation: "時制が「ten years ago（過去）」で、主語が「They（複数）」なので「were」を使います。"
  },
  {
    id: 322,
    sentence: "It ___ very windy last night.",
    subject: "It",
    tenseWords: ["last night"],
    tenseType: "past",
    translation: "昨夜は風がとても強かったです。",
    answer: "was",
    explanation: "時制が「last night（過去）」で、主語が「It（単数）」なので「was」を使います。"
  },
  {
    id: 323,
    sentence: "The students ___ excited at the festival yesterday.",
    subject: "The students",
    tenseWords: ["yesterday"],
    tenseType: "past",
    translation: "生徒たちは昨日の祭りでワクワクしていました。",
    answer: "were",
    explanation: "時制が「yesterday（過去）」で、主語が「The students（複数）」なので「were」を使います。"
  },
  {
    id: 324,
    sentence: "My father ___ a soccer player in 2005.",
    subject: "My father",
    tenseWords: ["in 2005"],
    tenseType: "past",
    translation: "私の父は2005年にサッカー選手でした。",
    answer: "was",
    explanation: "時制が「in 2005（過去）」で、主語が「My father（3人称単数）」なので「was」を使います。"
  },
  {
    id: 325,
    sentence: "We ___ at the museum last Sunday.",
    subject: "We",
    tenseWords: ["last Sunday"],
    tenseType: "past",
    translation: "私たちは先週の日曜日、博物館にいました。",
    answer: "were",
    explanation: "時制が「last Sunday（過去）」で、主語が「We（複数）」なので「were」を使います。"
  },
  {
    id: 326,
    sentence: "___ Ken at home yesterday evening?",
    subject: "Ken",
    tenseWords: ["yesterday evening"],
    tenseType: "past",
    translation: "ケンは昨日の夕方、家にいましたか。",
    answer: "was",
    explanation: "時制が「yesterday evening（過去）」で、主語が「Ken（単数）」なので「Was」を使います。"
  },
  {
    id: 327,
    sentence: "___ those books on the shelf last week?",
    subject: "those books",
    tenseWords: ["last week"],
    tenseType: "past",
    translation: "それらの本は先週、棚の上にありましたか。",
    answer: "were",
    explanation: "時制が「last week（過去）」で、主語が「those books（複数）」なので「Were」を使います。"
  },
  {
    id: 328,
    sentence: "The math test ___ not easy yesterday.",
    subject: "The math test",
    tenseWords: ["yesterday"],
    tenseType: "past",
    translation: "昨日の数学のテストは簡単ではありませんでした。",
    answer: "was",
    explanation: "時制が「yesterday（過去）」で、主語が「The math test（単数）」なので「was」を使います。"
  },
  {
    id: 329,
    sentence: "Ken and Mika ___ in the same team last year.",
    subject: "Ken and Mika",
    tenseWords: ["last year"],
    tenseType: "past",
    translation: "ケンとミカは去年、同じチームにいました。",
    answer: "were",
    explanation: "時制が「last year（過去）」で、主語が「Ken and Mika（複数）」なので「were」を使います。"
  },
  {
    id: 330,
    sentence: "I ___ ten years old when we moved to Tokyo.",
    subject: "I",
    tenseWords: ["when we moved to Tokyo"],
    tenseType: "past",
    translation: "東京に引っ越したとき、私は10歳でした。",
    answer: "was",
    explanation: "過去の時を表す「when we moved to Tokyo」で、主語が「I」なので「was」を使います。"
  },
  {
    id: 331,
    sentence: "All the shops ___ closed three days ago.",
    subject: "All the shops",
    tenseWords: ["three days ago"],
    tenseType: "past",
    translation: "3日前、すべての店が閉まっていました。",
    answer: "were",
    explanation: "時制が「three days ago（過去）」で、主語が「All the shops（複数）」なので「were」を使います。"
  },
  {
    id: 332,
    sentence: "That small dog ___ very weak last month.",
    subject: "That small dog",
    tenseWords: ["last month"],
    tenseType: "past",
    translation: "あの小さな犬は先月、とても弱っていました。",
    answer: "was",
    explanation: "時制が「last month（過去）」で、主語が「That small dog（単数）」なので「was」を使います。"
  },
  {
    id: 333,
    sentence: "You and I ___ in Kyoto three years ago.",
    subject: "You and I",
    tenseWords: ["three years ago"],
    tenseType: "past",
    translation: "あなたと私は3年前、京都にいました。",
    answer: "were",
    explanation: "時制が「three years ago（過去）」で、主語が「You and I（複数）」なので「were」を使います。"
  },
  {
    id: 334,
    sentence: "The concert hall ___ completely full last Saturday.",
    subject: "The concert hall",
    tenseWords: ["last Saturday"],
    tenseType: "past",
    translation: "先週の土曜日、コンサートホールは完全に満員でした。",
    answer: "was",
    explanation: "時制が「last Saturday（過去）」で、主語が「The concert hall（単数）」なので「was」を使います。"
  },
  {
    id: 335,
    sentence: "Why ___ you late for class yesterday morning?",
    subject: "you",
    tenseWords: ["yesterday morning"],
    tenseType: "past",
    translation: "なぜ昨日の朝、あなたは授業に遅れたのですか。",
    answer: "were",
    explanation: "時制が「yesterday morning（過去）」で、主語が「you」なので「were」を使います。"
  },

  // --- 未来・Be動詞の原形（will + be）15問 ---
  {
    id: 336,
    sentence: "I will ___ busy tomorrow.",
    subject: "I",
    tenseWords: ["will", "tomorrow"],
    tenseType: "future",
    translation: "私は明日、忙しいでしょう。",
    answer: "be",
    explanation: "未来を表す助動詞「will」の後ろなので、主語に関係なくBe動詞の原形「be」を使います。"
  },
  {
    id: 337,
    sentence: "She will ___ sixteen years old next month.",
    subject: "She",
    tenseWords: ["will", "next month"],
    tenseType: "future",
    translation: "彼女は来月、16歳になります。",
    answer: "be",
    explanation: "未来を表す「will」と「next month」があり、will の後ろなので原形の「be」を使います。"
  },
  {
    id: 338,
    sentence: "It will ___ sunny and warm tomorrow.",
    subject: "It",
    tenseWords: ["will", "tomorrow"],
    tenseType: "future",
    translation: "明日は晴れて暖かくなるでしょう。",
    answer: "be",
    explanation: "助動詞「will」の後ろは原形になるため、主語が It でも is ではなく「be」を使います。"
  },
  {
    id: 339,
    sentence: "We will ___ in Osaka next week.",
    subject: "We",
    tenseWords: ["will", "next week"],
    tenseType: "future",
    translation: "私たちは来週、大阪にいる予定です。",
    answer: "be",
    explanation: "未来を表す「will」の後ろなので、原形の「be」を使います。"
  },
  {
    id: 340,
    sentence: "They will ___ ready for the concert soon.",
    subject: "They",
    tenseWords: ["will", "soon"],
    tenseType: "future",
    translation: "彼らはまもなくコンサートの準備が整うでしょう。",
    answer: "be",
    explanation: "「will ... soon（まもなく〜だろう）」の文で、will の後ろは原形「be」を使います。"
  },
  {
    id: 341,
    sentence: "My brother will ___ a high school student next April.",
    subject: "My brother",
    tenseWords: ["will", "next April"],
    tenseType: "future",
    translation: "私の弟は来年4月に高校生になります。",
    answer: "be",
    explanation: "助動詞「will」の後ろなので、主語が My brother でも原形「be」を使います。"
  },
  {
    id: 342,
    sentence: "You will ___ surprised at the news tonight.",
    subject: "You",
    tenseWords: ["will", "tonight"],
    tenseType: "future",
    translation: "あなたは今夜そのニュースに驚くでしょう。",
    answer: "be",
    explanation: "未来の「will ... tonight」の文なので、will の後ろに原形「be」を使います。"
  },
  {
    id: 343,
    sentence: "Will Ken ___ at the station at five?",
    subject: "Ken",
    tenseWords: ["Will"],
    tenseType: "future",
    translation: "ケンは5時に駅にいるでしょうか。",
    answer: "be",
    explanation: "未来の疑問文「Will ＋ 主語 ＋ 原形」の形なので「be」を使います。"
  },
  {
    id: 344,
    sentence: "The new library will ___ open next year.",
    subject: "The new library",
    tenseWords: ["will", "next year"],
    tenseType: "future",
    translation: "新しい図書館は来年開館する予定です。",
    answer: "be",
    explanation: "未来を表す「will」と「next year」があり、will の後ろなので原形「be」を使います。"
  },
  {
    id: 345,
    sentence: "I will not ___ at home this Sunday.",
    subject: "I",
    tenseWords: ["will", "this Sunday"],
    tenseType: "future",
    translation: "私は今週の日曜日、家にいないでしょう。",
    answer: "be",
    explanation: "未来の否定文「will not ＋ 原形」なので「be」を使います。"
  },
  {
    id: 346,
    sentence: "The weather will ___ cold tomorrow morning.",
    subject: "The weather",
    tenseWords: ["will", "tomorrow morning"],
    tenseType: "future",
    translation: "明日の朝は寒くなるでしょう。",
    answer: "be",
    explanation: "「will」の後ろは常に動詞の原形になるため「be」を使います。"
  },
  {
    id: 347,
    sentence: "Will you ___ free next Friday afternoon?",
    subject: "you",
    tenseWords: ["Will", "next Friday afternoon"],
    tenseType: "future",
    translation: "来週の金曜日の午後は暇でしょうか。",
    answer: "be",
    explanation: "未来の疑問文「Will you be 〜?」なので原形「be」を使います。"
  },
  {
    id: 348,
    sentence: "These flowers will ___ very beautiful in spring.",
    subject: "These flowers",
    tenseWords: ["will", "in spring"],
    tenseType: "future",
    translation: "これらの花は春になるととても美しくなるでしょう。",
    answer: "be",
    explanation: "「will」の後ろなので、主語が複数でも are ではなく原形「be」を使います。"
  },
  {
    id: 349,
    sentence: "Our team will ___ the champion someday.",
    subject: "Our team",
    tenseWords: ["will", "someday"],
    tenseType: "future",
    translation: "私たちのチームはいつかチャンピオンになるでしょう。",
    answer: "be",
    explanation: "未来の「will ... someday」の文で、will の後ろは原形「be」を使います。"
  },
  {
    id: 350,
    sentence: "He will ___ back from Tokyo in two days.",
    subject: "He",
    tenseWords: ["will", "in two days"],
    tenseType: "future",
    translation: "彼は2日後に東京から戻ってくるでしょう。",
    answer: "be",
    explanation: "未来を表す「will ... in two days」の文なので、will の後ろは原形「be」を使います。"
  }
];

