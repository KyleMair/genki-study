// Genki I study desk — lesson data (vocab from the Genki I textbook lists; grammar notes and drills written for this site)
const V = {
0: `おはよう|おはようございます|good morning
こんにちは||good afternoon, hello
こんばんは||good evening
さようなら||good-bye
おやすみ|おやすみなさい|good night
ありがとう|ありがとうございます|thank you
すみません||excuse me, I'm sorry
いいえ||no, not at all
いってきます||I'll go and come back
いってらっしゃい||please go and come back
ただいま||I'm home
おかえり|おかえりなさい|welcome home
いただきます||thank you for the meal (before eating)
ごちそうさま|ごちそうさまでした|thank you for the meal (after eating)
はじめまして||how do you do
よろしくおねがいします|よろしくお願いします|nice to meet you`,
1: `だいがく|大学|college, university
こうこう|高校|high school
がくせい|学生|student
だいがくせい|大学生|college student
りゅうがくせい|留学生|international student
せんせい|先生|teacher, professor
〜ねんせい|〜年生|... year student
いちねんせい|一年生|first-year student
せんこう|専攻|major
わたし|私|I
ともだち|友だち|friend
〜さん||Mr./Ms. ...
〜じん|〜人|... people
にほんじん|日本人|Japanese people
いま|今|now
ごぜん|午前|a.m.
ごご|午後|p.m.
〜じ|〜時|o'clock
いちじ|一時|one o'clock
はん|半|half
にじはん|二時半|half past two
にほん|日本|Japan
アメリカ||USA, America
〜ご|〜語|... language
にほんご|日本語|Japanese language
〜さい|〜歳|... years old
でんわ|電話|telephone
〜ばん|〜番|number ...
ばんごう|番号|number
なまえ|名前|name
なん/なに|何|what
あのう||um...
はい||yes
そうです||that's right
そうですか||I see, is that so?
イギリス||Britain
オーストラリア||Australia
かんこく|韓国|Korea
カナダ||Canada
ちゅうごく|中国|China
インド||India
エジプト||Egypt
フィリピン||Philippines
アジアけんきゅう|アジア研究|Asian studies
けいざい|経済|economics
こうがく|工学|engineering
こくさいかんけい|国際関係|international relations
コンピューター||computer
せいじ|政治|politics
せいぶつがく|生物学|biology
ビジネス||business
ぶんがく|文学|literature
れきし|歴史|history
いしゃ|医者|doctor
かいしゃいん|会社員|office worker`,
2: `これ||this one
それ||that one
あれ||that one (over there)
どれ||which one
この||this ...
その||that ...
あの||that ... (over there)
どの||which ...
ここ||here
そこ||there
あそこ||over there
どこ||where
だれ|誰|who
おいしい||delicious|i
さかな|魚|fish
とんかつ||pork cutlet
にく|肉|meat
メニュー||menu
やさい|野菜|vegetable
かさ|傘|umbrella
かばん||bag
くつ|靴|shoes
さいふ|財布|wallet
ジーンズ||jeans
じてんしゃ|自転車|bicycle
しんぶん|新聞|newspaper
スマホ||smartphone, mobile
Tシャツ||T-shirt
とけい|時計|watch, clock
ノート||notebook
ペン||pen
ぼうし|帽子|hat, cap
ほん|本|book
ぎんこう|銀行|bank
コンビニ||convenience store
トイレ||toilet, restroom
としょかん|図書館|library
ゆうびんきょく|郵便局|post office
えいご|英語|English (language)
おかあさん|お母さん|mother
おとうさん|お父さん|father
いくら||how much
〜えん|〜円|... yen
たかい|高い|expensive, high|i
いらっしゃいませ||welcome (to our store)
おねがいします|お願いします|..., please
ください||please give me ...
じゃあ||then ..., if that is the case
どうぞ||please, here it is
どうも||thank you`,
3: `えいが|映画|movie
おんがく|音楽|music
ざっし|雑誌|magazine
スポーツ||sports
デート||date (romantic)
テニス||tennis
テレビ||TV
アイスクリーム||ice cream
ハンバーガー||hamburger
おさけ|お酒|sake, alcoholic drink
おちゃ|お茶|green tea
コーヒー||coffee
みず|水|water
あさごはん|朝ご飯|breakfast
ひるごはん|昼ご飯|lunch
ばんごはん|晩ご飯|dinner
いえ|家|home, house
うち||home, house, my place
がっこう|学校|school
カフェ||cafe
あした|明日|tomorrow
きょう|今日|today
あさ|朝|morning
こんばん|今晩|tonight
まいにち|毎日|every day
まいばん|毎晩|every night
しゅうまつ|週末|weekend
どようび|土曜日|Saturday
にちようび|日曜日|Sunday
いつ||when
〜ごろ||at about ...
いく|行く|to go|u
かえる|帰る|to go back, to return|u
きく|聞く|to listen, to hear|u
のむ|飲む|to drink|u
はなす|話す|to speak, to talk|u
よむ|読む|to read|u
おきる|起きる|to get up|ru
たべる|食べる|to eat|ru
ねる|寝る|to sleep, to go to sleep|ru
みる|見る|to see, to look at, to watch|ru
くる|来る|to come|irr
する||to do|irr
べんきょうする|勉強する|to study|irr
いい||good|ii
はやい|早い|early|i
あまり||not much (with negative)
ぜんぜん|全然|not at all (with negative)
たいてい||usually
ちょっと||a little
ときどき|時々|sometimes
よく||often, much
そうですね||that's right, let me see
でも||but
どうですか||how about ...?, how is ...?
ええ||yes`,
4: `ゲーム||game
アルバイト||part-time job
かいもの|買い物|shopping
クラス||class
いぬ|犬|dog
ねこ|猫|cat
ひと|人|person
こども|子供|child
あなた||you
いす||chair
つくえ|机|desk
しゃしん|写真|picture, photograph
はな|花|flower
レポート||(term) paper
ごはん|ご飯|rice, meal
パン||bread
おてら|お寺|temple
こうえん|公園|park
スーパー||supermarket
バスてい|バス停|bus stop
びょういん|病院|hospital
ホテル||hotel
ほんや|本屋|bookstore
まち|町|town, city
レストラン||restaurant
きのう|昨日|yesterday
〜じかん|〜時間|... hours
いちじかん|一時間|one hour
せんしゅう|先週|last week
とき|時|when ..., at the time of ...
げつようび|月曜日|Monday
かようび|火曜日|Tuesday
すいようび|水曜日|Wednesday
もくようび|木曜日|Thursday
きんようび|金曜日|Friday
あう|会う|to meet, to see (a person)|u
ある||there is (a thing)|u
かう|買う|to buy|u
かく|書く|to write|u
とる|撮る|to take (a picture)|u
まつ|待つ|to wait|u
わかる|分かる|to understand|u
いる||(a person) is in ..., stays at ...|ru
〜ぐらい||about (approximate measurement)
ごめんなさい||I'm sorry
それから||and then
だから||so, therefore
たくさん||many, a lot
〜と||together with (a person), and
どうして||why
ひとりで|一人で|alone
もしもし||hello (on the phone)
みぎ|右|right
ひだり|左|left
まえ|前|front
うしろ|後ろ|back, behind
なか|中|inside
うえ|上|on, above
した|下|under, below
となり|隣|next to
ちかく|近く|nearby
あいだ|間|between`,
5: `たべもの|食べ物|food
のみもの|飲み物|drink
くだもの|果物|fruit
やすみ|休み|holiday, day off, absence
りょこう|旅行|travel
うみ|海|sea
サーフィン||surfing
おみやげ|お土産|souvenir
バス||bus
てんき|天気|weather
しゅくだい|宿題|homework
テスト||test
たんじょうび|誕生日|birthday
へや|部屋|room
ぼく|僕|I (used by men)
Lサイズ||size L
あたらしい|新しい|new|i
ふるい|古い|old (thing)|i
あつい|暑い|hot (weather)|i
さむい|寒い|cold (weather)|i
あつい|熱い|hot (thing)|i
いそがしい|忙しい|busy|i
おおきい|大きい|large|i
ちいさい|小さい|small|i
おもしろい|面白い|interesting, funny|i
つまらない||boring|i
やさしい||easy (problem), kind (person)|i
むずかしい|難しい|difficult|i
かっこいい||good-looking|ii
こわい|怖い|frightening|i
たのしい|楽しい|fun|i
やすい|安い|inexpensive, cheap|i
すき|好き|fond of, to like|na
きらい|嫌い|disgusted with, to dislike|na
だいすき|大好き|very fond of, to love|na
だいきらい|大嫌い|to hate|na
きれい||beautiful, clean|na
げんき|元気|healthy, energetic|na
しずか|静か|quiet|na
にぎやか||lively|na
ひま|暇|not busy, free (time)|na
およぐ|泳ぐ|to swim|u
きく|聞く|to ask|u
のる|乗る|to ride, to board|u
やる||to do, to perform|u
でかける|出かける|to go out|ru
いっしょに|一緒に|together
すごく||extremely
だいじょうぶ|大丈夫|it's okay, not to worry
とても||very
どんな||what kind of ...
〜まい|〜枚|(counter for flat objects)`,
6: `かんじ|漢字|kanji, Chinese character
きょうかしょ|教科書|textbook
ページ||page
つぎ|次|next
おかね|お金|money
にもつ|荷物|baggage
パソコン||personal computer
シャワー||shower
エアコン||air conditioner
でんき|電気|electricity, light
まど|窓|window
でんしゃ|電車|train
くに|国|country, place of origin
こんしゅう|今週|this week
らいしゅう|来週|next week
らいねん|来年|next year
よる|夜|night
たいへん|大変|tough (situation)|na
あそぶ|遊ぶ|to play, to spend time pleasantly|u
いそぐ|急ぐ|to hurry|u
かえす|返す|to return (a thing)|u
けす|消す|to turn off, to erase|u
しぬ|死ぬ|to die|u
すわる|座る|to sit down|u
たつ|立つ|to stand up|u
たばこをすう|たばこを吸う|to smoke|u
つかう|使う|to use|u
てつだう|手伝う|to help|u
はいる|入る|to enter|u
もつ|持つ|to carry, to hold|u
やすむ|休む|to be absent, to rest|u
あける|開ける|to open (something)|ru
しめる|閉める|to close (something)|ru
おしえる|教える|to teach, to instruct|ru
わすれる|忘れる|to forget, to leave behind|ru
おりる|降りる|to get off|ru
かりる|借りる|to borrow|ru
シャワーをあびる|シャワーを浴びる|to take a shower|ru
つける||to turn on|ru
でんわする|電話する|to call|irr
つれてくる|連れてくる|to bring (a person)|irr
もってくる|持ってくる|to bring (a thing)|irr
あとで|後で|later on
すぐ||right away
ゆっくり||slowly, leisurely
けっこうです|結構です|that would be fine, that wouldn't be necessary
ほんとうですか|本当ですか|really?`,
7: `かぞく|家族|family
おじいさん||grandfather, old man
おばあさん||grandmother, old woman
おにいさん|お兄さん|older brother
おねえさん|お姉さん|older sister
ちち|父|(my) father
はは|母|(my) mother
あに|兄|(my) older brother
あね|姉|(my) older sister
いもうと|妹|younger sister
おとうと|弟|younger brother
きょうだい|兄弟|brothers and sisters
おとこのひと|男の人|man
おんなのひと|女の人|woman
かいしゃ|会社|company
しょくどう|食堂|cafeteria
デパート||department store
かみ|髪|hair
くち|口|mouth
め|目|eye
めがね|眼鏡|glasses
うた|歌|song
サークル||club activity
くるま|車|car
ながい|長い|long|i
みじかい|短い|short (length)|i
はやい|速い|fast|i
せがたかい|背が高い|tall (stature)|i
せがひくい|背が低い|short (stature)|i
あたまがいい|頭がいい|bright, smart, clever|ii
かわいい||cute|i
しんせつ|親切|kind|na
べんり|便利|convenient|na
うたう|歌う|to sing|u
かぶる||to put on (a hat)|u
はく||to put on (items below your waist)|u
しる|知る|to get to know|u
すむ|住む|to live|u
はたらく|働く|to work|u
ふとる|太る|to gain weight|u
めがねをかける|眼鏡をかける|to put on (glasses)|ru
きる|着る|to put on (clothes above your waist)|ru
やせる||to lose weight|ru
けっこんする|結婚する|to get married|irr
〜が||..., but
なにも|何も|not ... anything (with negative)
〜にん|〜人|(counter for people)
ひとり|一人|one person
ふたり|二人|two people
べつに|別に|nothing in particular (with negative)
もちろん||of course
よかったら||if you like`,
8: `はれ|晴れ|sunny weather
あめ|雨|rain
くもり|曇り|cloudy weather
ゆき|雪|snow
てんきよほう|天気予報|weather forecast
きおん|気温|temperature (weather)
なつ|夏|summer
ふゆ|冬|winter
けさ|今朝|this morning
あさって||the day after tomorrow
まいしゅう|毎週|every week
こんげつ|今月|this month
らいげつ|来月|next month
かいしゃいん|会社員|office worker
しごと|仕事|job, work, occupation
カメラ||camera
カラオケ||karaoke
ところ|所|place
トマト||tomato
はし||chopsticks
パーティー||party
バーベキュー||barbecue
ホームステイ||homestay
おふろ|お風呂|bath
スペイン||Spain
なにか|何か|something
じょうず|上手|skillful, good at|na
へた|下手|clumsy, poor at|na
ゆうめい|有名|famous|na
あらう|洗う|to wash|u
いう|言う|to say|u
いる|要る|to need|u
おそくなる|遅くなる|to be late|u
おふろにはいる|お風呂に入る|to take a bath|u
おもう|思う|to think|u
きる|切る|to cut|u
つくる|作る|to make|u
ふる|降る|(rain, snow) to fall|u
もっていく|持っていく|to take (a thing)|u
すてる|捨てる|to throw away|ru
はじめる|始める|to begin (something)|ru
うんてんする|運転する|to drive|irr
せんたくする|洗濯する|to do laundry|irr
そうじする|掃除する|to clean|irr
りょうりする|料理する|to cook|irr
うん||uh-huh, yes
ううん||uh-uh, no
いつも||always
おそく|遅く|(do something) late
かんぱい|乾杯|cheers!
みんなで||all together
ざんねん|残念|that's too bad
まだ||not ... yet (with negative)
〜について||about ..., concerning ...
〜ど|〜度|... degrees (temperature)
どう||how`,
9: `たんご|単語|word, vocabulary
さくぶん|作文|essay, composition
しけん|試験|exam
てがみ|手紙|letter
メール||e-mail
ギター||guitar
ピアノ||piano
コンサート||concert
チケット||ticket
かぶき|歌舞伎|Kabuki
スキー||ski
おべんとう|お弁当|boxed lunch
ピザ||pizza
びょうき|病気|illness, sickness
くすり|薬|medicine
いいこ|いい子|good child
いろ|色|color
こんど|今度|near future
せんげつ|先月|last month
きょねん|去年|last year
あおい|青い|blue|i
あかい|赤い|red|i
くろい|黒い|black|i
しろい|白い|white|i
さびしい|寂しい|lonely|i
わかい|若い|young|i
いじわる|意地悪|mean-spirited|na
おどる|踊る|to dance|u
おわる|終わる|(something) ends|u
くすりをのむ|薬を飲む|to take medicine|u
にんきがある|人気がある|to be popular|u
はじまる|始まる|(something) begins|u
ひく|弾く|to play (a string instrument or piano)|u
もらう||to get (from somebody)|u
おぼえる|覚える|to memorize|ru
でる|出る|to appear, to attend, to exit|ru
うんどうする|運動する|to exercise|irr
さんぽする|散歩する|to take a walk|irr
そう||(I think) so
〜から||from ...
〜まで||to (a place, a time)
ぜひ|是非|by all means
ところで||by the way
みんな||all
もう||already
ひとつ|一つ|one
ふたつ|二つ|two
みっつ|三つ|three
よっつ|四つ|four
いつつ|五つ|five
むっつ|六つ|six
ななつ|七つ|seven
やっつ|八つ|eight
ここのつ|九つ|nine
とお|十|ten`,
10: `きせつ|季節|season
はる|春|spring
あき|秋|fall
ぎゅうにゅう|牛乳|milk
ケーキ||cake
すし||sushi
てんぷら|天ぷら|tempura
りんご||apple
りょうり|料理|cuisine
サッカー||soccer
やきゅう|野球|baseball
いしゃ|医者|doctor
おかねもち|お金持ち|rich person
ゆうめいじん|有名人|celebrity
かお|顔|face
としうえ|年上|someone older
えき|駅|station
しんかんせん|新幹線|Shinkansen, bullet train
ちかてつ|地下鉄|subway
ふね|船|ship, boat
ひこうき|飛行機|airplane
よやく|予約|reservation
ツアー||tour
どうぶつえん|動物園|zoo
じかん|時間|time
せかい|世界|world
びよういん|美容院|beauty parlor
てぶくろ|手袋|gloves
せいかつ|生活|life, living
ことし|今年|this year
あたたかい|暖かい|warm|i
すずしい|涼しい|cool (weather)|i
つめたい|冷たい|cold (things, people)|i
おそい|遅い|slow, late|i
ねむい|眠い|sleepy|i
かんたん|簡単|easy, simple|na
かかる||to take (amount of time or money)|u
とまる|泊まる|to stay (at a hotel, etc.)|u
なる||to become|u
きめる|決める|to decide|ru
ごろごろする||to chill out at home, to stay home and do nothing|irr
りょこうする|旅行する|to travel|irr
れんしゅうする|練習する|to practice|irr
いちばん|一番|best
どっち/どちら||which
はやく|早く/速く|(do something) early, fast
あるいて|歩いて|on foot
〜で||by (means of transportation), with (a tool)
どうやって||how, by what means
どのぐらい||how much, how long
〜しゅうかん|〜週間|for ... weeks
〜かげつ|〜か月|for ... months
〜ねん|〜年|... years
このごろ||these days
〜ご|〜後|in ... time, after ...
〜か〜||or`,
11: `がいこく|外国|foreign country
かわ|川|river
おんせん|温泉|spa, hot spring
つり||fishing
みずうみ|湖|lake
やま|山|mountain
キャンプ||camp
ドライブ||drive
じんじゃ|神社|shrine
びじゅつかん|美術館|art museum
しゃちょう|社長|president of a company
かしゅ|歌手|singer
ルームメイト||roommate
ホストファミリー||host family
しょうらい|将来|future
ゆめ|夢|dream
おまつり|お祭り|festival
おしょうがつ|お正月|New Year's
おかし|お菓子|snack, sweets
ビール||beer
おもちゃ||toy
こんがっき|今学期|this semester
らいがっき|来学期|next semester
じゅぎょう|授業|class
こちら||this person (polite)
うそをつく||to tell a lie|u
おなかがすく||to become hungry|u
かう|飼う|to own (a pet)|u
サボる||to cut (classes)|u
とる|取る|to take (a class), to get (a grade)|u
ならう|習う|to learn|u
のぼる|登る|to climb|u
はしる|走る|to run|u
つかれる|疲れる|to get tired|ru
やめる||to quit|ru
けんかする||to have a fight, to quarrel|irr
しょうかいする|紹介する|to introduce|irr
ダイエットする||to go on a diet|irr
ちこくする|遅刻する|to be late (for an appointment)|irr
りゅうがくする|留学する|to study abroad|irr
しゅっしん|出身|coming from
ひさしぶり|久しぶり|it has been a long time
まあまあ||okay, so-so
もっと||more
あと|後|after (an event)
そして||and then
〜だけ||just ..., only ...
〜てん|〜点|... points`,
12: `おなか||stomach
あし|足|leg, foot
のど||throat
は|歯|tooth
インフルエンザ||influenza
かぜ|風邪|cold
せき||cough
ふつかよい|二日酔い|hangover
ホームシック||homesickness
アレルギー||allergy
ジュース||juice
たまご|卵|egg
ふく|服|clothes
もの|物|thing (concrete object)
プレゼント||present
きっぷ|切符|train ticket
〜だい|〜代|charge, fee
ようじ|用事|business to take care of
おてあらい|お手洗い|restroom
しあい|試合|match, game
せいじ|政治|politics
せいせき|成績|grade (on a test, etc.)
かのじょ|彼女|she, girlfriend
かれ|彼|he, boyfriend
かれし|彼氏|boyfriend
いみ|意味|meaning
せまい|狭い|narrow, not spacious|i
ひろい|広い|wide, spacious|i
わるい|悪い|bad|i
いたい|痛い|hurt, painful|i
あまい|甘い|sweet|i
おおい|多い|there are many ...|i
すてき|素敵|nice|na
あるく|歩く|to walk|u
かぜをひく|風邪をひく|to catch a cold|u
ねつがある|熱がある|to have a fever|u
のどがかわく|のどが渇く|to become thirsty|u
はらう|払う|to pay|u
なくす||to lose|u
きょうみがある|興味がある|to be interested (in ...)|u
せきがでる|せきが出る|to cough|ru
わかれる|別れる|to break up, to separate|ru
きんちょうする|緊張する|to get nervous|irr
しんぱいする|心配する|to worry|irr
おだいじに|お大事に|get well soon
げんきがない|元気がない|don't look well
できるだけ||as much as possible
たぶん|多分|probably, maybe
もうすぐ||very soon, in a few moments/days
はじめて|初めて|for the first time
にさんにち|二三日|for two to three days
それに||moreover
おなじ|同じ|same`
};

// kanji: char|readings (comma)|meaning  — Reading & Writing section, lessons 3-12
const K = {
3:"一|いち,ひと|one;二|に,ふた|two;三|さん,みっ|three;四|よん,し,よ,よっ|four;五|ご,いつ|five;六|ろく,むっ|six;七|なな,しち|seven;八|はち,やっ|eight;九|きゅう,く,ここの|nine;十|じゅう,とお|ten;百|ひゃく,びゃく,ぴゃく|hundred;千|せん,ぜん|thousand;万|まん|ten thousand;円|えん|yen, circle;時|じ,とき|time, o'clock",
4:"日|にち,に,ひ,び,か|day, sun;本|ほん,もと|book, origin;人|じん,にん,ひと|person;月|げつ,がつ,つき|month, moon;火|か,ひ|fire;水|すい,みず|water;木|もく,き|tree;金|きん,かね|gold, money;土|ど,つち|soil;曜|よう|day of the week;上|じょう,うえ|up;下|か,げ,した,くだ|down;中|ちゅう,なか|middle;半|はん|half",
5:"山|さん,やま|mountain;川|かわ,がわ,せん|river;元|げん,もと|origin;気|き|spirit;天|てん|heaven;私|し,わたし|I, private;今|こん,いま|now;田|た,だ,でん|rice field;女|じょ,おんな|woman;男|だん,なん,おとこ|man;見|けん,み|to see;行|こう,ぎょう,い|to go;食|しょく,た|to eat;飲|いん,の|to drink",
6:"東|とう,ひがし|east;西|せい,さい,にし|west;南|なん,みなみ|south;北|ほく,ぽく,きた|north;口|こう,くち,ぐち|mouth;出|しゅつ,で,だ|to exit;右|う,ゆう,みぎ|right;左|さ,ひだり|left;分|ふん,ぷん,ぶん,わ|minute, to divide;先|せん,さき|ahead;生|せい,う,い|birth, life;大|だい,たい,おお|big;学|がく|learning;外|がい,そと|outside;国|こく,くに|country",
7:"京|きょう|capital;子|し,こ|child;小|しょう,ちい,こ|small;会|かい,あ|to meet;社|しゃ,じゃ|company;父|ふ,ちち,とう|father;母|ぼ,はは,かあ|mother;高|こう,たか|high, expensive;校|こう|school;毎|まい|every;語|ご|word, language;文|ぶん|sentence;帰|き,かえ|to return;入|にゅう,い,はい|to enter",
8:"員|いん|member;新|しん,あたら|new;聞|ぶん,き|to listen;作|さく,つく|to make;仕|し|to serve;事|じ,こと,ごと|thing, matter;電|でん|electricity;車|しゃ,くるま|car;休|きゅう,やす|rest;言|げん,い|to say;読|どく,よ|to read;思|し,おも|to think;次|じ,つぎ|next;何|なに,なん|what",
9:"午|ご|noon;後|ご,うし,あと|after, behind;前|ぜん,まえ|before, front;名|めい,な|name;白|はく,しろ|white;雨|う,あめ|rain;書|しょ,か|to write;友|ゆう,とも|friend;間|かん,あいだ,ま|interval, between;家|か,いえ,うち|house;話|わ,はな,はなし|to talk, story;少|しょう,すこ,すく|a few, little;古|こ,ふる|old;知|ち,し|to know;来|らい,く,き,こ|to come",
10:"住|じゅう,す|to live;正|しょう,せい,ただ|correct;年|ねん,とし|year;売|ばい,う|to sell;買|ばい,か|to buy;町|ちょう,まち|town;長|ちょう,なが|long, chief;道|どう,みち|way, road;雪|せつ,ゆき|snow;立|りつ,た|to stand;自|じ|self;夜|や,よる|night;朝|ちょう,あさ|morning;持|じ,も|to hold",
11:"手|しゅ,て|hand;紙|し,かみ,がみ|paper;好|こう,す|to like;近|きん,ちか|near;明|めい,あか|bright;病|びょう|ill;院|いん|institution;映|えい,うつ|to reflect;画|が,かく|picture, stroke;歌|か,うた|song;市|し,いち|city;所|しょ,ところ,どころ|place;勉|べん|effort;強|きょう,つよ|strong;有|ゆう,あ|to exist;旅|りょ,たび|travel",
12:"昔|むかし|old times;神|じん,かみ|god;早|そう,はや|early;起|き,お|to get up;牛|ぎゅう,うし|cow;使|し,つか|to use;働|どう,はたら|to work;連|れん,つ|to take (someone);別|べつ,わか|to separate;度|ど|degree, times;赤|せき,あか|red;青|せい,あお|blue;色|しょく,いろ|color"
};

// Lessons: title, workbook pages (conversation & grammar section), grammar notes, fill-in drills, translation drills
// fill: [sentence with ＿ for the blank, answers separated by /, hint]
// tr: [English, model answers separated by /]
const L = [
{t:"Kana, greetings & numbers", pg:"pp. 11–15, 23",
 g:[{t:"Hiragana and katakana",n:["Hiragana write native words and grammar endings; katakana write loanwords and foreign names.","゛(dakuten) voices a sound: か→が, さ→ざ, た→だ, は→ば. ゜(handakuten) turns は-row into ぱ-row.","A small っ doubles the next consonant (きって); a long vowel in katakana is ー (コーヒー)."]},
    {t:"Numbers",n:["Watch the sound changes: さんびゃく, ろっぴゃく, はっぴゃく, さんぜん, はっせん.","10,000 is its own unit: いちまん. 25,000 = にまんごせん."]}],
 fill:[], tr:[]},
{t:"New friends", pg:"pp. 16–22",
 g:[{t:"X は Y です",n:["“As for X, it is Y.” は marks the topic, です ends a polite statement.","たけしさんは にほんじんです。 — Takeshi is Japanese."]},
    {t:"Questions with か",n:["Add か to the end to make a yes/no question; no word-order change.","Question words sit where the answer goes: せんこうは なんですか。"]},
    {t:"Noun の Noun",n:["の links nouns; the first describes or owns the second.","にほんごの せんせい (a teacher of Japanese), たけしさんの でんわばんごう."]},
    {t:"Time",n:["Hour + じ: よじ (4), しちじ (7), くじ (9) are the tricky ones. Half past = はん: さんじはん."]}],
 fill:[["たけしさん＿にほんじんです。","は","topic"],["メアリーさんは アメリカじんです＿。","か","make it a question"],["わたしは にほんだいがく＿がくせいです。","の","links nouns"],["メアリーさんの せんこう＿なんですか。","は","topic"],["いま なんじですか。— ４:００ → ＿です。","よじ","four o'clock"],["いま ９:３０です。→ ＿です。","くじはん","nine thirty"]],
 tr:[["Mr. Kimura is a teacher.","きむらさんはせんせいです"],["I am an international student.","わたしはりゅうがくせいです/りゅうがくせいです"],["Is Mary a third-year student?","メアリーさんはさんねんせいですか"],["What is your major?","せんこうはなんですか/あなたのせんこうはなんですか"],["It is 3:30 now.","いまさんじはんです"],["a teacher of Japanese","にほんごのせんせい"]]},
{t:"Shopping", pg:"pp. 25–31",
 g:[{t:"これ / それ / あれ / どれ",n:["これ near me, それ near you, あれ far from both, どれ which one. They stand alone as nouns.","それは いくらですか。"]},
    {t:"この / その / あの / どの + noun",n:["Same distances, but always followed by a noun: このとけい, あのかばん."]},
    {t:"ここ / そこ / あそこ / どこ",n:["Places: here / there / over there / where. トイレは どこですか。"]},
    {t:"だれの + noun",n:["Whose: これは だれの かさですか。"]},
    {t:"Noun も",n:["も (“also”) replaces は or が: ゆいさんも にほんじんです。"]},
    {t:"Noun じゃないです",n:["Negative of です: じゃないです (casual-polite) or ではありません (formal)."]}],
 fill:[["＿は いくらですか。","それ","the thing near the listener"],["＿とけいは いくらですか。","あの","the watch over there"],["トイレは ＿ですか。","どこ","where?"],["これは ＿のかさですか。","だれ","whose?"],["たけしさんは にほんじんです。ゆいさん＿にほんじんです。","も","also"],["わたしは がくせい＿。","じゃないです/ではありません/じゃありません","I'm not a student"]],
 tr:[["How much is this bag?","このかばんはいくらですか"],["Whose umbrella is that (over there)?","あれはだれのかさですか"],["The bank is over there.","ぎんこうはあそこです"],["That is not my book.","それはわたしのほんじゃないです/それはわたしのほんではありません"],["Is that a Japanese-language dictionary?","それはにほんごのじしょですか"]]},
{t:"Making a date", pg:"pp. 32–40",
 g:[{t:"Verb conjugation",n:["Three groups: る-verbs (たべる→たべます), う-verbs (のむ→のみます: last sound moves to the い-row), irregular (する→します, くる→きます).","Watch for う-verbs that end in る: かえる→かえります, はいる→はいります."]},
    {t:"Present tense: ます / ません",n:["The polite present covers habits and the future: まいにち べんきょうします。あした いきません。"]},
    {t:"Particles を, で, に, へ",n:["を marks the object (コーヒーを のみます). で marks where the action happens (としょかんで).","に / へ mark the destination of movement (がっこうに いきます)."]},
    {t:"Time reference",n:["Clock times and days take に: しちじに おきます, どようびに. Relative words (あした, まいにち, こんばん) take none."]},
    {t:"〜ませんか",n:["“Won't you…?” — a polite invitation: いっしょに えいがを みませんか。"]},
    {t:"Frequency adverbs",n:["よく, ときどき, たいてい with positive verbs; あまり and ぜんぜん with negative verbs."]}],
 fill:[["としょかん＿ほんを よみます。","で","place of action"],["こんばん うち＿かえります。","に/へ","destination"],["コーヒー＿のみます。","を","object"],["どようび＿テニスを します。","に","day of the week"],["いっしょに えいがを みません＿。","か","invitation"],["わたしは ぜんぜん テレビを ＿。","みません","watch — negative"]],
 tr:[["I usually get up at seven.","たいていしちじにおきます/わたしはたいていしちじにおきます"],["I sometimes drink coffee at a cafe.","ときどききっさてんでコーヒーをのみます"],["Would you like to see a movie tonight?","こんばんえいがをみませんか"],["I don't read magazines much.","あまりざっしをよみません"],["I go to school every day.","まいにちがっこうにいきます/まいにちがっこうへいきます"]]},
{t:"The first date", pg:"pp. 41–49",
 g:[{t:"あります / います",n:["あります for things and events; います for people and animals. ねこが います。テストが あります。"]},
    {t:"Location words",n:["X は Y の [まえ / うしろ / なか / うえ / した / みぎ / ひだり / となり / そば] です。","X は Y と Z の あいだ です。"]},
    {t:"Past tense of です",n:["でした (was) / じゃなかったです (was not)."]},
    {t:"Past tense of verbs",n:["ました / ませんでした: きのう テレビを みました。"]},
    {t:"も, ぐらい, と",n:["も can follow other particles: にも, でも.","ぐらい = about (an amount): にじかんぐらい.","と = together with: ともだちと いきました。"]}],
 fill:[["あそこに ねこが ＿。","います","exists — animal"],["としょかんは ぎんこうの ＿です。","となり","next to"],["きのうは にちようび＿。","でした","was"],["きのう テレビを ＿。","みませんでした","didn't watch"],["ともだち＿にほんに いきました。","と","together with"],["にじかん＿べんきょうしました。","ぐらい/くらい","about"]],
 tr:[["There is a bookstore in front of the hotel.","ホテルのまえにほんやがあります"],["My dog is under the desk.","わたしのいぬはつくえのしたにいます"],["I bought a souvenir at the department store yesterday.","きのうデパートでおみやげをかいました"],["Yesterday was not Monday.","きのうはげつようびじゃなかったです/きのうはげつようびではありませんでした"],["Did you take pictures in Kyoto?","きょうとでしゃしんをとりましたか"]]},
{t:"A trip to Okinawa", pg:"pp. 50–58",
 g:[{t:"Adjectives (present)",n:["い-adjectives: たかいです / たかくないです. な-adjectives: しずかです / しずかじゃないです.","いい is irregular: よくないです."]},
    {t:"Adjectives (past)",n:["い: たかかったです / たかくなかったです. な: しずかでした / しずかじゃなかったです.","いい → よかったです."]},
    {t:"Adjective + noun",n:["い-adjectives attach directly (おもしろい ほん); な-adjectives keep な (しずかな へや)."]},
    {t:"すき / きらい",n:["The liked thing takes が: わたしは さかなが すきです。"]},
    {t:"〜ましょう",n:["“Let's…”: いっしょに およぎましょう。"]},
    {t:"Counting flat things",n:["〜まい: きってを にまい ください。"]}],
 fill:[["このほんは ＿です。","おもしろい","interesting"],["きのうは ＿です。","さむかった","was cold"],["テストは ＿。","むずかしくなかったです/むずかしくありませんでした","wasn't difficult"],["わたしは さかな＿すきです。","が","liked thing"],["いっしょに およぎ＿。","ましょう","let's"],["てんきは ＿です。","よかった","was good (いい)"],["＿へやが すきです。","しずかな","quiet (before a noun)"]],
 tr:[["It was a very fun trip.","とてもたのしいりょこうでした"],["I like quiet rooms.","しずかなへやがすきです/わたしはしずかなへやがすきです"],["Let's go to the sea together.","いっしょにうみにいきましょう/いっしょにうみへいきましょう"],["The homework was not easy.","しゅくだいはやさしくなかったです/しゅくだいはやさしくありませんでした"],["Please give me two stamps.","きってをにまいください"]]},
{t:"A day in Robert's life", pg:"pp. 59–68",
 g:[{t:"The te-form",n:["る-verbs: たべる→たべて. Irregular: して, きて.","う-verbs by ending: う/つ/る→って, む/ぶ/ぬ→んで, く→いて, ぐ→いで, す→して. Exception: いく→いって."]},
    {t:"〜てください",n:["A polite request: まどを あけてください。"]},
    {t:"〜てもいいです / 〜てはいけません",n:["Permission: しゃしんを とってもいいですか。 Prohibition: ここで たばこを すってはいけません。"]},
    {t:"Joining actions with te",n:["Te-form links actions in order: うちに かえって、ねました。"]},
    {t:"〜から and 〜ましょうか",n:["Sentence + から = because: テストが あるから、べんきょうします。","ましょうか offers help: てつだいましょうか。"]}],
 fill:[["まどを ＿ください。","あけて","open"],["ここで しゃしんを ＿もいいですか。","とって","take"],["ここで たばこを ＿はいけません。","すって","smoke"],["うちに ＿、ねました。","かえって","go home"],["でんきを ＿ましょうか。","つけ","shall I turn on…"],["あした テストが ある＿、べんきょうします。","から","because"]],
 tr:[["Please teach me kanji.","かんじをおしえてください"],["May I borrow your textbook?","きょうかしょをかりてもいいですか"],["You must not use a dictionary.","じしょをつかってはいけません"],["Shall I help you?","てつだいましょうか"],["I went to the library and studied.","としょかんにいって、べんきょうしました/としょかんへいって、べんきょうしました"]]},
{t:"Family picture", pg:"pp. 69–77",
 g:[{t:"〜ている (action in progress)",n:["いま テレビを みています。 — I'm watching TV now."]},
    {t:"〜ている (resulting state)",n:["Change-of-state verbs describe a current state: けっこんしています (is married), すんでいます (lives), しっています (knows).","しる negative is しりません, not しっていません."]},
    {t:"Describing people",n:["Person は body-part が adjective: メアリーさんは かみが ながいです。"]},
    {t:"Joining adjectives and nouns",n:["い: やすくて. な / noun: しんせつで, がくせいで.","このへやは おおきくて、きれいです。"]},
    {t:"Verb stem + にいく",n:["Purpose of going: コーヒーを のみに いきます。"]},
    {t:"Counting people",n:["ひとり, ふたり, then number + にん: さんにん, よにん."]}],
 fill:[["いま テレビを ＿。","みています","watching"],["あねは とうきょうに ＿。","すんでいます","lives"],["メアリーさんは かみ＿ながいです。","が","body part"],["このへやは ＿、きれいです。","おおきくて","big and…"],["たけしさんは ＿、かっこいいです。","しんせつで","kind and…"],["デパートに かいもの＿いきます。","に","purpose"],["ともだちが ＿います。","さんにん","three people"],["わたしは その ひとを ＿。","しりません","don't know"]],
 tr:[["My father works at a company.","ちちはかいしゃではたらいています"],["My older sister is married.","あねはけっこんしています"],["Takeshi is tall and smart.","たけしさんはせがたかくて、あたまがいいです"],["I went to the cafe to drink coffee.","きっさてんにコーヒーをのみにいきました"],["What are you doing now?","いまなにをしていますか"]]},
{t:"Barbecue", pg:"pp. 78–86",
 g:[{t:"Short forms (present)",n:["Verbs: dictionary form / ない form. いく→いかない, たべる→たべない, する→しない, くる→こない, ある→ない.","う-verbs ending in う use わ: かう→かわない.","Adjectives: たかい / たかくない; しずかだ / しずかじゃない. Nouns: がくせいだ / がくせいじゃない."]},
    {t:"Informal speech",n:["With friends, drop です/ます and use short forms: あした いく？ — うん、いく。"]},
    {t:"〜とおもいます / 〜といっていました",n:["Short form + と おもいます (I think…). Short form + と いっていました (someone said…).","For な-adjectives and nouns keep だ: いいせんせいだと おもいます."]},
    {t:"〜ないでください",n:["Please don't…: しゃしんを とらないでください。"]},
    {t:"Verb のが すき / じょうず",n:["Nominalize with の: りょうりを するのが すきです。"]},
    {t:"が, なにか, なにも",n:["が marks the subject after question words: だれが いきますか。","なにか (something) with positive; なにも (nothing) with negative."]}],
 fill:[["あした あめが ＿と おもいます。","ふる","will fall"],["たけしさんは あしたは いそがしい＿いっていました。","と","quotation"],["しゃしんを ＿ください。","とらないで","please don't take"],["わたしは りょうりを する＿が すきです。","の","nominalizer"],["だれ＿えいごを はなしますか。","が","subject after a question word"],["きのうは ＿たべませんでした。","なにも","nothing"],["メアリーさんは にほんじん＿と おもいます。","じゃない/ではない","is not"],["あした がっこうに ＿？","いく","informal: are you going?"]],
 tr:[["I think Professor Yamashita is a good teacher.","やましたせんせいはいいせんせいだとおもいます"],["Mary said that she would not come tomorrow.","メアリーさんはあしたこないといっていました"],["Please don't forget your homework.","しゅくだいをわすれないでください"],["I like cooking.","りょうりがすきです/りょうりをするのがすきです"],["Who drank my coffee?","だれがわたしのコーヒーをのみましたか"]]},
{t:"Kabuki", pg:"pp. 87–95",
 g:[{t:"Short forms (past)",n:["Verbs: た / なかった, built from the te-form: のんで→のんだ, みて→みた. のまない→のまなかった.","い-adjectives: たかかった / たかくなかった. な / noun: しずかだった / しずかじゃなかった."]},
    {t:"Past in informal speech and quotes",n:["きのう なにを した？ — えいがを みた。","テストは むずかしかったと おもいます。"]},
    {t:"Verbs modifying nouns",n:["A verb clause goes before the noun: めがねを かけている ひと (the person wearing glasses)."]},
    {t:"まだ〜ていません",n:["Not yet: まだ ひるごはんを たべていません。"]},
    {t:"Reason から with short forms",n:["しけんが あったから、いそがしかったです。"]}],
 fill:[["きのう テレビを ＿。","みた","informal: watched"],["しゅくだいを ＿。","しなかった","informal: didn't do"],["テストは むずかしかった＿おもいます。","と","quotation"],["あそこで ほんを ＿ひとは だれですか。","よんでいる","reading"],["まだ ひるごはんを ＿。","たべていません","haven't eaten yet"],["しけんが あった＿、いそがしかったです。","から","because"],["きのうの パーティーは ＿。","たのしかった","informal: was fun"],["せんしゅうは びょうき＿。","だった","informal: was"]],
 tr:[["I think the movie started at seven.","えいがはしちじにはじまったとおもいます"],["Takeshi said he went to a concert.","たけしさんはコンサートにいったといっていました/たけしさんはコンサートへいったといっていました"],["Who is the person wearing a hat?","ぼうしをかぶっているひとはだれですか"],["I haven't memorized the kanji yet.","まだかんじをおぼえていません"],["I bought two tickets.","チケットをにまいかいました/チケットをふたつかいました"]]},
{t:"Winter vacation plans", pg:"pp. 96–104",
 g:[{t:"Comparing two things",n:["A のほうが B より adjective: しんかんせんのほうが バスより はやいです。","Asking: A と B と どちらのほうが …ですか。"]},
    {t:"Superlatives",n:["[group] の なかで X が いちばん …: くだもののなかで りんごが いちばん すきです。"]},
    {t:"Adjective + の",n:["の replaces a noun already understood: あかいのを ください (the red one)."]},
    {t:"〜つもりだ",n:["Plan to: らいねん にほんに いくつもりです。 Not planning: いかないつもりです."]},
    {t:"Adjective + なる",n:["い: さむく なりました. な / noun: きれいに なりました, せんせいに なりました."]},
    {t:"どこかに / どこにも, で (means), かかる",n:["どこかに いきましたか。— いいえ、どこにも いきませんでした。","で = by means of: バスで いきます. かかる = to take (time/money)."]}],
 fill:[["ふゆ＿なつのほうが すきです。","より","than"],["くだもの＿なかで りんごが いちばん すきです。","の","among"],["このかばんは たかいです。もっと やすい＿を ください。","の","one"],["なつやすみに にほんに いく＿です。","つもり","plan to"],["さむく ＿ました。","なり","became"],["しゅうまつ どこ＿いきませんでした。","にも","nowhere"],["バス＿がっこうに いきます。","で","by"],["うちから がっこうまで じゅっぷん ＿。","かかります","takes"]],
 tr:[["The Shinkansen is faster than the bus.","しんかんせんはバスよりはやいです/しんかんせんのほうがバスよりはやいです"],["Which season do you like best?","どのきせつがいちばんすきですか/きせつのなかでどれがいちばんすきですか"],["I plan to study Japanese next year.","らいねんにほんごをべんきょうするつもりです"],["My room became clean.","へやがきれいになりました"],["How long does it take from Tokyo to Kyoto by Shinkansen?","とうきょうからきょうとまでしんかんせんでどのぐらいかかりますか"]]},
{t:"After the vacation", pg:"pp. 105–110",
 g:[{t:"〜たい",n:["Want to do: stem + たい, which conjugates like an い-adjective: いきたいです, いきたくないです, いきたかったです."]},
    {t:"〜たり〜たりする",n:["Doing things like A and B: えいがを みたり、かいものを したりします。"]},
    {t:"〜ことがある",n:["Past short form + ことが ある = have done before: ふじさんに のぼった ことが あります。"]},
    {t:"Noun や Noun",n:["や lists examples (and so on): すしや てんぷらを たべました。"]}],
 fill:[["にほんに ＿です。","いきたい","want to go"],["しゅうまつは そうじを ＿、せんたくを したりしました。","したり","did things like"],["ふじさんに のぼった＿が ありますか。","こと","experience"],["すし＿てんぷらを たべました。","や","and (examples)"],["あまり はたらき＿ないです。","たく","don't want to"],["なつやすみに いぬと ＿、ほんを よんだりしました。","あそんだり","played"]],
 tr:[["I want to become a singer.","かしゅになりたいです"],["Have you ever eaten sushi?","すしをたべたことがありますか"],["I have never been to a hot spring.","おんせんにいったことがありません/おんせんにいったことはありません"],["On weekends I do things like watch movies and go shopping.","しゅうまつはえいがをみたり、かいものをしたりします"],["I want to own a cat.","ねこをかいたいです"]]},
{t:"Feeling ill", pg:"pp. 111–118",
 g:[{t:"〜んです",n:["Explains or asks for an explanation: どうしたんですか。— あたまが いたいんです。","な-adjectives and nouns use な: びょうきなんです."]},
    {t:"〜すぎる",n:["Too much: たべすぎました. Adjectives drop い / な: たかすぎます, しずかすぎます."]},
    {t:"〜ほうがいいです",n:["Advice: past short form + ほうがいい (くすりを のんだほうがいいです). Negative: のまないほうがいいです."]},
    {t:"〜ので",n:["Because (softer than から): かぜを ひいたので、やすみました。 な / noun: ひまなので."]},
    {t:"〜なければいけません / 〜なきゃいけない",n:["Must: ない form minus い + ければいけません: べんきょうしなければいけません。"]},
    {t:"〜でしょう",n:["Probably: あしたは あめが ふるでしょう。"]}],
 fill:[["どうしたんですか。— あたまが いたい＿です。","ん/の","explanation"],["きのう たべ＿ました。","すぎ","too much"],["くすりを のんだ＿が いいですよ。","ほう","advice"],["かぜを ひいた＿、がっこうを やすみました。","ので/から","because"],["あした はやく おき＿いけません。","なければ/なきゃ","have to"],["あしたは あめが ふる＿。","でしょう","probably"],["このへやは ＿すぎます。","せま","too small"]],
 tr:[["You had better not drink alcohol.","おさけをのまないほうがいいです"],["I have to study because there is an exam tomorrow.","あしたしけんがあるので、べんきょうしなければいけません/あしたしけんがあるから、べんきょうしなければいけません"],["This test is too difficult.","このテストはむずかしすぎます"],["It will probably be cold tomorrow.","あしたはさむいでしょう"],["I have a fever (explaining).","ねつがあるんです"]]}
];
