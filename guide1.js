// Guided lessons, part 1 (kana intro, lessons 1-6). Written for this site to walk a self-learner through each Genki I lesson.
// step: {t:title, b:html, ex:[[japanese, english]], tip:html, q:[[prompt, answers "/"-separated, hint, type]]}
// q type: omitted = fill/short answer graded on the spot, "tr" = translation (Claude can grade)
const G = {};

G[0] = {
 goal: "Get comfortable with how Japanese is written and how the sounds work, so the rest of the course has something to stand on.",
 book: "Textbook pp. 20–35 (Japanese Writing System, Greetings, Numbers)",
 steps: [
 {t:"Three scripts, one sentence",
  b:`<p>Japanese mixes three writing systems, often in the same sentence:</p>
  <ul><li><b>Hiragana</b> (ひらがな) — round, flowing characters. Used for grammar endings, particles and native words that have no kanji (or whose kanji you haven't learned yet).</li>
  <li><b>Katakana</b> (カタカナ) — angular characters. Used mostly for words borrowed from other languages and for foreign names: コーヒー (coffee), メアリー (Mary).</li>
  <li><b>Kanji</b> (漢字) — characters borrowed from Chinese that carry meaning. 日本 = Japan. You'll start learning these in Lesson 3.</li></ul>
  <p>Each kana stands for one <i>sound</i> (a syllable), not one letter. か is "ka", not "k". That makes Japanese very regular to pronounce once you know the chart.</p>`,
  ex:[["わたしは メアリーです。","I am Mary. (hiragana + katakana)"],["日本語を べんきょうします。","I study Japanese. (kanji + hiragana)"]],
  tip:`Don't try to learn kanji yet. Get hiragana solid first — every later lesson assumes you can read it quickly.`},
 {t:"Reading the hiragana chart",
  b:`<p>The chart is organised in rows of five, following the vowels <b>a i u e o</b>:</p>
  <p>あ い う え お / か き く け こ / さ し す せ そ / た ち つ て と …</p>
  <p>Most sounds are a consonant + vowel, but a few are irregular — learn these by heart: <b>し shi</b>, <b>ち chi</b>, <b>つ tsu</b>, <b>ふ fu</b>, and <b>ん n</b> (the only consonant that stands alone).</p>
  <p>Japanese vowels are short and pure: <i>a</i> as in "father", <i>i</i> as in "machine", <i>u</i> as in "flute" (lips relaxed), <i>e</i> as in "get", <i>o</i> as in "go" (without the "w" glide).</p>`,
  q:[["What is the romaji for し?","shi/si","irregular one","rom"],["What is the romaji for つ?","tsu/tu","irregular one","rom"],["Which vowel row does け belong to? Type the vowel in romaji.","e","k + ?","rom"]]},
 {t:"Little marks that change the sound",
  b:`<p>Two small marks turn one set of sounds into another:</p>
  <ul><li><b>゛ (dakuten)</b> voices the consonant: か→が (ka→ga), さ→ざ, た→だ, は→ば.</li>
  <li><b>゜ (handakuten)</b> works only on the は row and makes a "p": は→ぱ, ひ→ぴ.</li></ul>
  <p>Small characters matter too:</p>
  <ul><li>A small <b>ゃ ゅ ょ</b> after an い-sound blends into it: き+ゃ = きゃ (kya), し+ょ = しょ (sho). Compare びょういん (hospital) with びよういん (beauty parlor)!</li>
  <li>A small <b>っ</b> is a tiny pause that doubles the next consonant: きって (kitte, stamp) vs. きて (kite, come).</li></ul>`,
  ex:[["がっこう","gakkō — school (small っ, voiced が)"],["しゃしん","shashin — photograph"],["きっぷ","kippu — ticket"]],
  q:[["Add dakuten to か. Which character do you get?","が","voiced"],["How do you write \"kya\" in hiragana?","きゃ","き + small ゃ"]]},
 {t:"Long vowels",
  b:`<p>Holding a vowel for twice as long changes meaning, so it's written out:</p>
  <ul><li>In hiragana, add the vowel: おかあさん (okaasan, mother), おにいさん, すうがく.</li>
  <li>"ee" is usually written with い: せんせい (sensei, pronounced "sensee"), えいご.</li>
  <li>"oo" is usually written with う: こうこう (kōkō, high school), ありがとう.</li>
  <li>In katakana, a long vowel is a dash: コーヒー, ノート. The dash follows the text direction.</li></ul>`,
  tip:`おばさん (aunt) vs. おばあさん (grandmother) — the long vowel is the whole difference.`,
  q:[["Write \"sensei\" (teacher) in hiragana.","せんせい","the ee sound uses い"],["Write \"kōhī\" (coffee) in katakana.","コーヒー","dash for long vowels"]]},
 {t:"Greetings you'll hear every day",
  b:`<p>Greetings are set phrases — learn them as whole units and use them right away.</p>
  <ul><li>おはよう(ございます) — good morning. The short form is for friends; add ございます for teachers and strangers.</li>
  <li>こんにちは — hello / good afternoon. Note the last は is read <b>wa</b>.</li>
  <li>すみません — excuse me / I'm sorry. Also used to get someone's attention.</li>
  <li>いってきます / いってらっしゃい — said when leaving home and by the person staying.</li>
  <li>いただきます / ごちそうさま(でした) — before and after a meal.</li></ul>
  <p>Politeness is built into the language. As a rule: be polite (です/ます style) with anyone who isn't a close friend or family.</p>`,
  ex:[["はじめまして。メアリーです。よろしく おねがいします。","How do you do? I'm Mary. Nice to meet you."]],
  q:[["What do you say before eating?","いただきます",""],["You're leaving the house in the morning. What do you say?","いってきます",""]]},
 {t:"Counting to 100,000",
  b:`<p>Numbers are built like Lego: <b>にじゅう</b> = 2×10 = 20, <b>にじゅうさん</b> = 23, <b>さんびゃくよんじゅう</b> = 340.</p>
  <p>Some numbers have two readings: 4 = よん/し, 7 = なな/しち, 9 = きゅう/く. Use よん, なな, きゅう when counting larger numbers.</p>
  <p>Watch for sound changes with hundreds and thousands: <b>さんびゃく</b> (300), <b>ろっぴゃく</b> (600), <b>はっぴゃく</b> (800), <b>さんぜん</b> (3,000), <b>はっせん</b> (8,000).</p>
  <p>10,000 has its own word: <b>まん</b>. So 20,000 is にまん, and 15,000 is いちまんごせん.</p>`,
  q:[["Write 300 in hiragana.","さんびゃく","sound change"],["Write 8,000 in hiragana.","はっせん","sound change"],["Write 25 in hiragana.","にじゅうご",""]]}
 ]
};

G[1] = {
 goal: "Introduce yourself, ask simple questions about someone, and say what time it is.",
 book: "Textbook pp. 36–55",
 steps: [
 {t:"What this lesson is about",
  b:`<p>In the dialogue, Mary, an international student, meets Takeshi, a Japanese student, at the university. They trade the basics: name, school, year, major, where they're from.</p>
  <p>By the end of this lesson you'll be able to have that same conversation. You need three tools: a way to say "X is Y" (<b>は…です</b>), a way to ask questions (<b>か</b>), and a way to connect nouns (<b>の</b>).</p>
  <p>Before you start: skim the Lesson 1 word list (Word list tab). Focus on がくせい, せんせい, だいがく, 〜ねんせい, せんこう, なまえ, にほんじん.</p>`},
 {t:"X は Y です — the backbone sentence",
  b:`<p>The most useful pattern in Japanese: <b>X は Y です</b> — "X is Y".</p>
  <ul><li><b>は</b> marks the <b>topic</b>: what you're talking about. It's written は but pronounced <b>wa</b> when used this way.</li>
  <li><b>です</b> goes at the end and makes the sentence polite. Think of it as a polite "is / am / are".</li></ul>
  <p>Notice what's <i>missing</i>: Japanese has no "a/the", no plural, and です doesn't change for I/you/he. The same です works for "I am", "she is", "they are".</p>
  <p>Japanese also drops the topic when it's obvious. If someone asks about you, you can just answer <i>がくせいです</i> ("[I] am a student").</p>`,
  ex:[["わたしは がくせいです。","I am a student."],["たけしさんは にほんじんです。","Takeshi is Japanese."],["メアリーさんは にねんせいです。","Mary is a second-year student."],["やましたせんせいは せんせいです。","Professor Yamashita is a teacher."]],
  tip:`Never use 〜さん about yourself. わたしは メアリーさんです sounds like you're honouring yourself. Just say メアリーです.`,
  q:[["わたし＿りゅうがくせいです。","は","topic marker"],["たけしさんは にほんじん＿。","です","polite 'is'"],["I am a first-year student.","いちねんせいです/わたしはいちねんせいです","",'tr']]},
 {t:"Asking questions with か",
  b:`<p>Turning a statement into a question is easy: <b>add か at the end</b>. No word-order change, no "do/does".</p>
  <p>メアリーさんは アメリカじんです。 → メアリーさんは アメリカじんです<b>か</b>。 "Is Mary American?"</p>
  <p>Answer with <b>はい</b> (yes) or <b>いいえ</b> (no). Japanese doesn't use a question mark in formal writing — か already does that job (you'll see ？ in casual writing).</p>
  <p><b>Question words</b> go exactly where the answer will go:</p>
  <ul><li>せんこうは <b>なん</b>ですか。— What's your major? → せんこうは <b>けいざい</b>です。</li>
  <li>おなまえは？ / なまえは なんですか。— What's your name?</li></ul>
  <p>なに becomes <b>なん</b> before です and before counters (なんじ, なんさい, なんねんせい).</p>`,
  ex:[["りゅうがくせいですか。— はい、そうです。","Are you an international student? — Yes, that's right."],["いま なんじですか。","What time is it now?"],["なんさいですか。— じゅうきゅうさいです。","How old are you? — I'm 19."]],
  q:[["Make it a question: たけしさんは にほんじんです＿。","か",""],["せんこうは ＿ですか。","なん","what?"],["Are you a teacher?","せんせいですか","",'tr']]},
 {t:"Linking nouns with の",
  b:`<p><b>の</b> joins two nouns. The first noun describes or owns the second, so read it as "the second one, which belongs to / relates to the first".</p>
  <ul><li>たけしさん<b>の</b> でんわばんごう — Takeshi's phone number (possession)</li>
  <li>にほんご<b>の</b> せんせい — a teacher of Japanese (what kind of teacher)</li>
  <li>さくらだいがく<b>の</b> がくせい — a student at Sakura University (affiliation)</li></ul>
  <p><b>Word order is the reverse of English "of":</b> the describing noun always comes first. "The teacher of Japanese" = にほんごのせんせい, never せんせいのにほんご.</p>
  <p>You can chain them: わたしの ともだちの なまえ — my friend's name.</p>`,
  ex:[["わたしの せんこうは れきしです。","My major is history."],["メアリーさんは アリゾナだいがくの がくせいです。","Mary is a student at the University of Arizona."]],
  tip:`の is only for joining nouns. When adjectives arrive in Lesson 5 they attach directly (おもしろい ほん), with no の.`,
  q:[["たけしさん＿ ともだち","の","Takeshi's friend"],["a Japanese-language student","にほんごのがくせい","describing noun first",'tr'],["What is your friend's name?","ともだちのなまえはなんですか","",'tr']]},
 {t:"Telling the time",
  b:`<p>Time = number + <b>じ</b> (o'clock). Half past = add <b>はん</b>. Before noon is <b>ごぜん</b>, after noon is <b>ごご</b>, and they come <i>first</i>: ごご さんじ = 3 p.m.</p>
  <p>Three hours have special readings — these are the ones learners get wrong:</p>
  <ul><li>4:00 = <b>よじ</b> (not よんじ)</li><li>7:00 = <b>しちじ</b> (not ななじ)</li><li>9:00 = <b>くじ</b> (not きゅうじ)</li></ul>
  <p>Phone numbers are read digit by digit, joined with の for the dashes: 012-3456 → ゼロいちにの さんよんごろく.</p>`,
  ex:[["いま なんじですか。— ごご にじはんです。","What time is it? — It's 2:30 p.m."]],
  q:[["Say 4:00.","よじ","special reading"],["Say 9:30.","くじはん",""],["Say 7 a.m.","ごぜんしちじ","ごぜん goes first"]]},
 {t:"Putting it together",
  b:`<p>Here's a typical self-introduction using everything from this lesson. Read it aloud, then write your own version below and ask the teacher to check it.</p>`,
  ex:[["はじめまして。","How do you do?"],["わたしは ジョンです。","I'm John."],["カナダじんです。","I'm Canadian."],["トロントだいがくの さんねんせいです。","I'm a third-year student at the University of Toronto."],["せんこうは けいざいです。","My major is economics."],["よろしく おねがいします。","Nice to meet you."]],
  q:[["Introduce yourself in Japanese: your name, nationality, year and major.","","Write 3–5 sentences",'free']]}
 ]
};

G[2] = {
 goal: "Point at things and places, ask what they are and how much they cost, and say what something is not.",
 book: "Textbook pp. 56–81",
 steps: [
 {t:"What this lesson is about",
  b:`<p>Mary goes shopping: at a market and at a shop, asking about items and prices. Shopping is all about <i>pointing</i> — "this one", "that one over there", "where is…" — so this lesson gives you Japanese's pointing words.</p>
  <p>You'll also learn も ("also"), じゃないです (negative "is not"), and the sentence endings ね and よ that make you sound natural.</p>`},
 {t:"これ / それ / あれ / どれ — this, that, that over there",
  b:`<p>Japanese splits "this/that" into <b>three</b> distances, all starting with the same set of sounds — <b>こ-, そ-, あ-, ど-</b>. You'll see this pattern again and again.</p>
  <ul><li><b>これ</b> — this thing, near <b>me</b> (the speaker)</li>
  <li><b>それ</b> — that thing, near <b>you</b> (the listener)</li>
  <li><b>あれ</b> — that thing over there, far from both of us</li>
  <li><b>どれ</b> — which one (out of three or more)</li></ul>
  <p>These are nouns, so they stand on their own as the topic: <b>それは</b> いくらですか。</p>`,
  ex:[["これは わたしの かさです。","This is my umbrella."],["それは なんですか。","What is that (near you)?"],["あれは ぎんこうです。","That (over there) is a bank."]],
  tip:`If the shop assistant is holding the item and you're asking about it, it's それ (near them), not これ.`,
  q:[["You're holding a book: ＿は わたしの ほんです。","これ","near me"],["Asking about something the clerk is holding: ＿は いくらですか。","それ","near the listener"],["What is that (over there)?","あれはなんですか","",'tr']]},
 {t:"この / その / あの / どの + noun",
  b:`<p>Same distances, but now the word <b>must be followed by a noun</b>. Compare:</p>
  <ul><li><b>これ</b>は いくらですか。— How much is this?</li>
  <li><b>この とけい</b>は いくらですか。— How much is this watch?</li></ul>
  <p>Rule of thumb: <b>-れ</b> words stand alone; <b>-の</b> words need a noun after them. どの means "which…" (どの かばんですか — which bag?).</p>`,
  ex:[["この Tシャツは いくらですか。","How much is this T-shirt?"],["あの ひとは だれですか。","Who is that person over there?"]],
  q:[["＿ かばんは いくらですか。(this bag)","この","needs a noun after it"],["How much is that (over there) watch?","あのとけいはいくらですか","",'tr']]},
 {t:"ここ / そこ / あそこ / どこ — places",
  b:`<p>The same こ/そ/あ/ど system, now for <b>places</b>:</p>
  <ul><li><b>ここ</b> — here (near me)</li><li><b>そこ</b> — there (near you)</li><li><b>あそこ</b> — over there (note the extra そ)</li><li><b>どこ</b> — where</li></ul>
  <p>"Where is X?" = <b>X は どこですか</b>. The answer replaces どこ: トイレは あそこです.</p>
  <p>And "whose?" is <b>だれの</b> + noun: これは だれの さいふですか — Whose wallet is this?</p>`,
  ex:[["すみません。トイレは どこですか。— あそこです。","Excuse me, where is the restroom? — It's over there."],["これは だれの かさですか。— たけしさんのです。","Whose umbrella is this? — It's Takeshi's."]],
  tip:`In the answer "It's Takeshi's", the noun can be dropped: たけしさんのです (= たけしさんの かさです).`,
  q:[["ゆうびんきょくは ＿ですか。","どこ","where?"],["これは ＿の ペンですか。","だれ","whose?"],["The library is over there.","としょかんはあそこです","",'tr']]},
 {t:"も — \"also\"",
  b:`<p><b>も</b> means "also / too". It <b>replaces</b> は (you never say はも):</p>
  <p>たけしさんは にほんじんです。ゆいさん<b>も</b> にほんじんです。— Yui is Japanese, too.</p>
  <p>It attaches to whichever item is "also" the case. If both sentences have the same comment, も goes on the second topic.</p>`,
  ex:[["わたしも がくせいです。","I'm a student, too."],["この かばんも たかいです。","This bag is expensive, too."]],
  q:[["メアリーさんは りゅうがくせいです。ロバートさん＿ りゅうがくせいです。","も","also"],["My friend is also American.","ともだちもアメリカじんです/わたしのともだちもアメリカじんです","",'tr']]},
 {t:"じゃないです — \"is not\"",
  b:`<p>The negative of です is <b>じゃないです</b>:</p>
  <p>たけしさんは がくせい<b>じゃないです</b>。— Takeshi is not a student.</p>
  <p>There are a few equally correct versions. じゃないです is conversational; <b>ではありません</b> is more formal and common in writing. じゃありません is in between. Any of them is fine for now.</p>
  <p>A natural pattern: deny, then correct yourself — いいえ、アメリカじんじゃないです。イギリスじんです。</p>`,
  ex:[["それは わたしの ほんじゃないです。","That is not my book."],["いいえ、にほんじんじゃないです。","No, I'm not Japanese."]],
  q:[["わたしは せんせい＿。(I'm not a teacher)","じゃないです/ではありません/じゃありません",""],["That is not my umbrella.","それはわたしのかさじゃないです/それはわたしのかさではありません","",'tr']]},
 {t:"ね and よ — sounding human",
  b:`<p>These little words go at the very end of a sentence and add feeling:</p>
  <ul><li><b>ね</b> — "isn't it? / right?" You expect the listener to agree. この すし、おいしいですね。</li>
  <li><b>よ</b> — "you know / I tell you". You're giving information the listener doesn't have. あれは ぎんこうですよ。</li></ul>
  <p>Without them, Japanese can sound flat or blunt. But don't overuse よ with teachers — it can sound like you're correcting them.</p>`,
  ex:[["いい てんきですね。","Nice weather, isn't it?"],["この とけいは たかいですよ。","This watch is expensive, you know."]],
  q:[["Agreeing about the food: おいしいです＿。","ね","seeking agreement"],["Telling a friend something new: あそこは ぎんこうです＿。","よ","giving information"]]},
 {t:"Putting it together: at a shop",
  b:`<p>Read this shop exchange aloud. Notice こ/そ/あ, the price, and the polite request at the end.</p>`,
  ex:[["すみません。この かばんは いくらですか。","Excuse me. How much is this bag?"],["それは さんぜんえんです。","That is 3,000 yen."],["じゃあ、あの かばんは？","Then, what about that bag over there?"],["あれは はっせんえんです。","That one is 8,000 yen."],["じゃあ、これを ください。","Then, I'll take this, please."]],
  q:[["Write a short exchange of your own asking the price of two items and buying one.","","Use この/その/あの and ください",'free']]}
 ]
};

G[3] = {
 goal: "Talk about what you do: daily routines, plans, how often — and invite someone out.",
 book: "Textbook pp. 82–101",
 steps: [
 {t:"What this lesson is about",
  b:`<p>Takeshi works up the courage to ask Mary out. To get there, you need <b>verbs</b> — and this is the lesson where Japanese really opens up.</p>
  <p>You'll learn: how verbs are grouped and conjugated, the polite present tense (ます / ません), the particles that tell you <i>where</i>, <i>what</i> and <i>when</i>, how to invite someone (ませんか), and words for "often", "sometimes" and "never".</p>
  <p>This is the most important lesson in the first half of the book. Go slowly.</p>`},
 {t:"Three kinds of verbs",
  b:`<p>Every Japanese verb has a <b>dictionary form</b> ending in an -u sound (たべる, のむ, いく). To conjugate it, you need to know which of three groups it belongs to:</p>
  <ul><li><b>る-verbs</b>: end in -iru or -eru (たべる, みる, ねる, おきる). Conjugate by dropping る.</li>
  <li><b>う-verbs</b>: everything else (のむ, いく, はなす, よむ). The last sound changes.</li>
  <li><b>Irregular</b>: just two — <b>する</b> (do) and <b>くる</b> (come). Memorise them.</li></ul>
  <p>The catch: some verbs end in -iru/-eru but are <b>う-verbs</b>. In this lesson: <b>かえる</b> (to return). Later: はいる, しる, きる (cut), はしる. The word list tells you each verb's group — always learn the group with the verb.</p>`,
  tip:`If a verb doesn't end in る at all (のむ, いく, はなす), it's definitely a う-verb.`,
  q:[["Which group is たべる? (ru / u / irregular)","ru/る/るverb/ru-verb",""],["Which group is のむ?","u/う/うverb/u-verb",""],["Which group is かえる? (careful!)","u/う/うverb/u-verb","an exception"]]},
 {t:"The polite present: ます and ません",
  b:`<p>To make the polite form, find the <b>stem</b>, then add <b>ます</b> (do) or <b>ません</b> (don't).</p>
  <ul><li><b>る-verbs</b>: drop る → たべる → たべ<b>ます</b> / たべ<b>ません</b></li>
  <li><b>う-verbs</b>: change the last -u to -i → の<b>む</b> → の<b>み</b>ます; い<b>く</b> → い<b>き</b>ます; はな<b>す</b> → はな<b>し</b>ます; かえ<b>る</b> → かえ<b>り</b>ます</li>
  <li><b>Irregular</b>: する → <b>します</b>, くる → <b>きます</b>. べんきょうする → べんきょうします.</li></ul>
  <p>This one form covers both <b>habits</b> and the <b>future</b>. Japanese has no separate future tense: まいにち コーヒーを のみます (I drink coffee every day) / あした テニスを します (I will play tennis tomorrow).</p>`,
  ex:[["まいばん ほんを よみます。","I read books every night."],["あした がっこうに いきません。","I won't go to school tomorrow."]],
  q:[["のむ → polite present","のみます",""],["おきる → polite present","おきます",""],["くる → polite negative","きません",""],["かえる → polite present","かえります","う-verb!"]]},
 {t:"Particles: を, で, に, へ",
  b:`<p>Particles come <b>after</b> a word and tell you its role in the sentence. Because of particles, Japanese word order is flexible — but the verb always comes last.</p>
  <ul><li><b>を</b> (pronounced "o") marks the <b>object</b> — the thing the action is done to: コーヒー<b>を</b> のみます.</li>
  <li><b>で</b> marks <b>where an action happens</b>: としょかん<b>で</b> べんきょうします.</li>
  <li><b>に</b> and <b>へ</b> mark the <b>destination</b> of movement (いく, くる, かえる): がっこう<b>に</b> いきます = がっこう<b>へ</b> いきます. へ is read "e".</li></ul>
  <p>The difference between で and に trips people up: で = "the place where I <i>do</i> something", に = "the place I'm <i>going to</i>".</p>`,
  ex:[["うちで テレビを みます。","I watch TV at home."],["としょかんで ほんを よみます。","I read books at the library."],["あした きょうとに いきます。","I'll go to Kyoto tomorrow."]],
  tip:`うち and いえ don't need particles for "go home": うちに かえります is the standard phrase.`,
  q:[["カフェ＿ コーヒーを のみます。","で","place of action"],["がっこう＿ いきます。","に/へ","destination"],["おんがく＿ ききます。","を","object"],["I study Japanese at the library.","としょかんでにほんごをべんきょうします","",'tr']]},
 {t:"Time words: when do you need に?",
  b:`<p>Specific time points take <b>に</b>: clock times and days of the week.</p>
  <ul><li>しちじ<b>に</b> おきます — I get up at 7.</li><li>どようび<b>に</b> テニスを します — I play tennis on Saturday.</li></ul>
  <p>Relative time words — words whose meaning depends on <i>now</i> — take <b>no particle</b>: きょう, あした, まいにち, こんばん, いま.</p>
  <ul><li>あした いきます (not あしたに).</li></ul>
  <p><b>〜ごろ</b> means "around" a time: じゅうにじごろ ねます — I go to bed around 12. (You can say ごろに or just ごろ.)</p>
  <p>A typical sentence order: <b>[topic] [time] [place] [object] [verb]</b>. わたしは あした としょかんで にほんごを べんきょうします.</p>`,
  q:[["じゅういちじ＿ ねます。","に","clock time"],["にちようび＿ えいがを みます。","に","day of the week"],["I'll watch a movie tonight.","こんばんえいがをみます","no particle after こんばん",'tr']]},
 {t:"Inviting: 〜ませんか",
  b:`<p>To invite someone politely, use the <b>negative question</b>: 〜ませんか — literally "won't you…?"</p>
  <p>いっしょに えいがを み<b>ませんか</b>。— Would you like to see a movie (with me)?</p>
  <p>It sounds softer than a direct question because it leaves room to say no. To accept: ええ、いいですね (Yes, that sounds good). To decline politely without saying no outright: ちょっと… (lit. "a little…" — trailing off is a polite refusal).</p>`,
  ex:[["どようびに テニスを しませんか。— いいですね。","How about playing tennis on Saturday? — Sounds good."],["こんばん カフェに いきませんか。— こんばんは ちょっと…","Want to go to a cafe tonight? — Tonight's a bit…"]],
  q:[["Invite someone: いっしょに ひるごはんを たべ＿か。","ません",""],["Would you like to drink coffee?","コーヒーをのみませんか","",'tr']]},
 {t:"How often: frequency words",
  b:`<p>Put these before the verb phrase:</p>
  <ul><li><b>よく</b> — often</li><li><b>ときどき</b> — sometimes</li><li><b>たいてい</b> — usually</li></ul>
  <p>Two of them only work with <b>negative</b> verbs:</p>
  <ul><li><b>あまり</b> + ません — not much / not often</li><li><b>ぜんぜん</b> + ません — not at all / never</li></ul>
  <p>あまり テレビを みません — I don't watch much TV. ぜんぜん おさけを のみません — I don't drink at all.</p>`,
  tip:`ぜんぜん with a positive verb is common in casual speech, but in this course always pair it with a negative.`,
  q:[["I sometimes read magazines.","ときどきざっしをよみます","",'tr'],["わたしは ＿ テレビを みません。(not at all)","ぜんぜん",""],["I usually get up at 8.","たいていはちじにおきます","",'tr']]},
 {t:"Putting it together: a date",
  b:`<p>Here's an invitation dialogue in the style of this lesson. Then try describing your own typical day.</p>`,
  ex:[["メアリーさん、しゅうまつは たいてい なにを しますか。","Mary, what do you usually do on weekends?"],["そうですね。よく としょかんで べんきょうします。","Let me see. I often study at the library."],["そうですか。どようびに えいがを みませんか。","I see. Would you like to see a movie on Saturday?"],["どようびは ちょっと…。にちようびは どうですか。","Saturday's a bit… How about Sunday?"],["いいですね。","Sounds good."]],
  q:[["Describe your typical day in 4–5 sentences: when you get up, what you eat, where you go, when you sleep.","","Use に with times, で with places",'free']]}
 ]
};

G[4] = {
 goal: "Say where things and people are, and talk about what you did in the past.",
 book: "Textbook pp. 102–127",
 steps: [
 {t:"What this lesson is about",
  b:`<p>Mary and Takeshi's first date. Takeshi waits, they visit a temple, and later they talk about what happened. That needs two big tools: saying <b>where things are</b>, and the <b>past tense</b>.</p>
  <p>You'll also learn も with other particles, how to talk about durations (いちじかん), たくさん (a lot), and と (with).</p>`},
 {t:"あります vs. います — there is",
  b:`<p>Japanese has <b>two</b> verbs for "there is / to exist", and the choice depends on what exists:</p>
  <ul><li><b>あります</b> — for things that don't move on their own: objects, plants, buildings, and also events (a test, a party).</li>
  <li><b>います</b> — for people and animals.</li></ul>
  <p>The thing that exists is marked with <b>が</b>; the place takes <b>に</b>:</p>
  <p>あそこ<b>に</b> コンビニ<b>が</b> あります。— There's a convenience store over there.<br>こうえん<b>に</b> いぬ<b>が</b> います。— There's a dog in the park.</p>
  <p>It also means "to have": テストが あります (I have a test), こどもが います (I have a child).</p>`,
  ex:[["あしたは クラスが ありません。","I have no class tomorrow."],["にほんに ともだちが います。","I have a friend in Japan."]],
  tip:`A taxi with a driver? Still a thing: タクシーが あります. Robots and dolls also take あります. Fish swimming in a pond take います.`,
  q:[["あそこに ねこが ＿。","います","animal"],["わたしの へやに テレビが ＿。","あります","thing"],["There is a bookstore in front of the station.","えきのまえにほんやがあります","",'tr']]},
 {t:"Saying where something is",
  b:`<p>To say where something is relative to something else, use <b>Y の [position]</b>:</p>
  <ul><li>まえ (front), うしろ (back), なか (inside), うえ (on/above), した (under), みぎ (right), ひだり (left), となり (next to), ちかく (near)</li></ul>
  <p>Two ways to use them:</p>
  <ul><li><b>X は Y の position です</b> — "X is [position] Y": ほんやは えきの まえです (The bookstore is in front of the station).</li>
  <li><b>Y の position に X が あります/います</b> — "In [position] Y there is X": つくえの うえに ほんが あります.</li></ul>
  <p>"Between X and Y" is <b>X と Y の あいだ</b>: ぎんこうは ほんやと ホテルの あいだです.</p>`,
  ex:[["わたしの かさは いすの したです。","My umbrella is under the chair."],["スーパーは びょういんの となりです。","The supermarket is next to the hospital."]],
  q:[["ねこは つくえの ＿です。(under)","した",""],["The cat is next to the dog.","ねこはいぬのとなりです/ねこはいぬのとなりにいます","",'tr']]},
 {t:"Past tense of です",
  b:`<p>です → <b>でした</b> (was). じゃないです → <b>じゃなかったです</b> (was not).</p>
  <p>きのうは にちようび<b>でした</b>。— Yesterday was Sunday.<br>きのうは げつようび<b>じゃなかったです</b>。— Yesterday wasn't Monday.</p>
  <p>(The formal version is ではありませんでした.)</p>`,
  q:[["せんしゅうは やすみ＿。(was)","でした",""],["It was not a test.","テストじゃなかったです/テストではありませんでした","",'tr']]},
 {t:"Past tense of verbs",
  b:`<p>Easy once you know ます: <b>ます → ました</b>, <b>ません → ませんでした</b>.</p>
  <ul><li>たべます → たべ<b>ました</b> (ate) / たべ<b>ませんでした</b> (didn't eat)</li>
  <li>いきます → いき<b>ました</b> / いき<b>ませんでした</b></li></ul>
  <p>Past time words like きのう, せんしゅう, けさ will usually go with this form.</p>`,
  ex:[["きのう デパートで かいものを しました。","I went shopping at the department store yesterday."],["せんしゅう しゃしんを とりませんでした。","I didn't take pictures last week."]],
  q:[["かう → polite past","かいました",""],["みる → polite past negative","みませんでした",""],["I wrote a letter yesterday.","きのうてがみをかきました","",'tr']]},
 {t:"も with other particles, たくさん, と, 〜じかん",
  b:`<p><b>も after other particles.</b> も replaces は, が, and を, but it <i>stacks</i> after に, で, へ, と: きょうとに いきました。おおさか<b>にも</b> いきました (I went to Osaka, too).</p>
  <p><b>Duration.</b> Number + <b>じかん</b> = hours: にじかん (two hours). Add <b>ぐらい</b> for "about": さんじかんぐらい. No particle is needed: にじかん べんきょうしました.</p>
  <p><b>たくさん</b> (a lot) can go right before the verb or before a noun with の: しゃしんを たくさん とりました / たくさんの しゃしん.</p>
  <p><b>と</b> (together with): ともだち<b>と</b> えいがを みました. It also means "and" between nouns: パンと コーヒー.</p>`,
  q:[["ともだち＿ こうえんに いきました。(with)","と",""],["きのう にじかん＿ べんきょうしました。(about)","ぐらい/くらい",""],["I went to the library. I also went to the bank.","としょかんにいきました。ぎんこうにもいきました","",'tr']]},
 {t:"Putting it together: what did you do?",
  b:`<p>Describe a past day. Notice the mix of です-past and verb-past.</p>`,
  ex:[["きのうは どようびでした。","Yesterday was Saturday."],["あさ じゅうじに おきました。","I got up at 10 in the morning."],["ともだちと おてらに いきました。","I went to a temple with a friend."],["しゃしんを たくさん とりました。","I took lots of photos."],["よる うちで さんじかんぐらい べんきょうしました。","At night I studied for about three hours at home."]],
  q:[["Write 4–5 sentences about what you did last weekend.","","Use ました / ませんでした",'free']]}
 ]
};

G[5] = {
 goal: "Describe things and experiences with adjectives, say what you like, and suggest doing things together.",
 book: "Textbook pp. 128–145",
 steps: [
 {t:"What this lesson is about",
  b:`<p>Robert and Mary take a trip to Okinawa. To talk about a trip you need <b>adjectives</b> — the weather was hot, the sea was beautiful, the food was delicious.</p>
  <p>Japanese adjectives come in two types and, unlike English ones, they <b>conjugate</b> for tense and negation themselves. You'll also learn すき/きらい (like/dislike) and ましょう (let's).</p>`},
 {t:"Two types of adjectives",
  b:`<p><b>い-adjectives</b> end in い: たかい, おもしろい, あつい, さむい.</p>
  <p><b>な-adjectives</b> are listed without an ending, but take な before nouns: しずか(な), げんき(な), きれい(な), すき(な).</p>
  <p>Watch out: <b>きれい</b> and <b>きらい</b> end in い but are な-adjectives. The word list marks each one.</p>
  <p>Present tense, polite:</p>
  <ul><li>い: たかい<b>です</b> / たか<b>くないです</b> (drop い, add くない)</li>
  <li>な: しずか<b>です</b> / しずか<b>じゃないです</b> (just like a noun)</li></ul>`,
  ex:[["この ほんは おもしろいです。","This book is interesting."],["この へやは しずかじゃないです。","This room isn't quiet."],["きょうは さむくないです。","It's not cold today."]],
  q:[["たかい → negative (polite)","たかくないです/たかくありません",""],["げんき → negative (polite)","げんきじゃないです/げんきではありません",""],["Is きれい an い-adjective or a な-adjective? (i / na)","na/な",""]]},
 {t:"Adjectives in the past",
  b:`<p><b>い-adjectives</b> carry the tense themselves:</p>
  <ul><li>たかい → たか<b>かったです</b> (was expensive)</li><li>たかい → たか<b>くなかったです</b> (wasn't expensive)</li></ul>
  <p><b>な-adjectives</b> behave like nouns:</p>
  <ul><li>しずか → しずか<b>でした</b> / しずか<b>じゃなかったです</b></li></ul>
  <p>The big mistake: <s>たかいでした</s>. For い-adjectives, the past is inside the adjective (たかかった), and です stays as it is.</p>
  <p><b>いい</b> (good) is irregular — it conjugates from an older form よい: <b>よくないです</b>, <b>よかったです</b>, <b>よくなかったです</b>. The same goes for かっこいい → かっこよかった.</p>`,
  ex:[["りょこうは たのしかったです。","The trip was fun."],["てんきは よくなかったです。","The weather wasn't good."],["うみは きれいでした。","The sea was beautiful."]],
  tip:`Say たのしかったです, never たのしいでした.`,
  q:[["さむい → past (polite)","さむかったです",""],["いい → past (polite)","よかったです","irregular"],["にぎやか → past (polite)","にぎやかでした",""],["The test was not difficult.","テストはむずかしくなかったです/テストはむずかしくありませんでした","",'tr']]},
 {t:"Adjective + noun",
  b:`<p>To put an adjective in front of a noun:</p>
  <ul><li><b>い-adjectives</b> attach directly: おもしろい えいが (an interesting movie)</li>
  <li><b>な-adjectives</b> add な: しずかな へや (a quiet room), きれいな うみ</li></ul>
  <p>This is where the name "な-adjective" comes from. No の!</p>`,
  ex:[["げんきな こどもですね。","What an energetic child!"],["たかい とけいを かいました。","I bought an expensive watch."]],
  q:[["＿ まち (a lively town)","にぎやかな",""],["a new bag","あたらしいかばん","",'tr'],["It was a very fun trip.","とてもたのしいりょこうでした","",'tr']]},
 {t:"すき and きらい — liking things",
  b:`<p>In Japanese, "like" is an <b>adjective</b>, not a verb. すき(な) means "pleasing", so the thing you like is marked with <b>が</b>, not を:</p>
  <p>わたしは にく<b>が</b> すきです。— I like meat.<br>メアリーさんは さかな<b>が</b> きらいです。— Mary dislikes fish.</p>
  <p>For extra strength: <b>だいすき</b> (love) and <b>だいきらい</b> (hate). To describe a moderate liking, use あまり with the negative: あまり すきじゃないです.</p>
  <p>Before a noun: すきな たべもの — a favourite food. A great question: すきな おんがくは なんですか.</p>`,
  q:[["わたしは おんがく＿ すきです。","が",""],["I don't like vegetables much.","やさいがあまりすきじゃないです/やさいはあまりすきじゃないです/やさいがあまりすきではありません","",'tr'],["What kind of movies do you like?","どんなえいががすきですか","",'tr']]},
 {t:"〜ましょう and 〜ましょうか",
  b:`<p><b>〜ましょう</b> = "let's…". Replace ます with ましょう: いきます → いき<b>ましょう</b>。</p>
  <p><b>〜ましょうか</b> = "shall we…?" — a softer suggestion that asks for agreement: いっしょに たべ<b>ましょうか</b>.</p>
  <p>Compare with ませんか from Lesson 3: ませんか invites the other person; ましょう assumes you're already doing it together.</p>`,
  ex:[["いっしょに しゃしんを とりましょう。","Let's take a picture together."],["どこで たべましょうか。","Where shall we eat?"]],
  q:[["いっしょに およぎ＿。(let's)","ましょう",""],["Let's go to the sea.","うみにいきましょう/うみへいきましょう","",'tr']]},
 {t:"Counting flat things with 〜まい",
  b:`<p>Japanese uses <b>counters</b>: different endings for counting different kinds of things. Lesson 5 introduces <b>〜まい</b> for flat things — tickets, stamps, T-shirts, sheets of paper.</p>
  <p>いちまい, にまい, さんまい, よんまい, ごまい… The number goes <b>after</b> the noun and particle: きってを <b>にまい</b> ください.</p>`,
  q:[["きってを ＿ ください。(three)","さんまい",""],["Please give me two tickets.","きっぷをにまいください/チケットをにまいください","",'tr']]},
 {t:"Putting it together: a trip",
  b:`<p>Describe a trip you took. Mix present and past, い and な adjectives.</p>`,
  ex:[["なつやすみに おきなわに いきました。","I went to Okinawa during summer vacation."],["てんきは とても よかったです。","The weather was really good."],["うみは すごく きれいでした。","The sea was extremely beautiful."],["たべものも おいしかったです。","The food was delicious, too."],["また いきましょう！","Let's go again!"]],
  q:[["Write 4–5 sentences about a trip or day out: where you went, what it was like, what you liked.","","Use past adjectives",'free']]}
 ]
};

G[6] = {
 goal: "Master the te-form and use it to make requests, ask permission, forbid things and link actions together.",
 book: "Textbook pp. 146–165",
 steps: [
 {t:"What this lesson is about",
  b:`<p>A day in Robert's life: class, forgetting his homework, helping out. This lesson introduces the <b>te-form</b> — the single most useful verb form in Japanese. Once you have it, you can make requests (てください), ask permission (てもいいです), forbid (てはいけません) and string actions together.</p>
  <p>Learning the te-form takes practice. Use the Verb conjugation drill (Study tab) until it's automatic.</p>`},
 {t:"Making the te-form",
  b:`<p><b>る-verbs</b>: drop る, add て. たべる → たべ<b>て</b>, みる → み<b>て</b>.</p>
  <p><b>Irregular</b>: する → <b>して</b>, くる → <b>きて</b>.</p>
  <p><b>う-verbs</b> depend on the last sound. Many learners memorise it as a song:</p>
  <ul><li><b>う, つ, る → って</b>: かう → かって, まつ → まって, かえる → かえって</li>
  <li><b>む, ぶ, ぬ → んで</b>: よむ → よんで, あそぶ → あそんで, しぬ → しんで</li>
  <li><b>く → いて</b>: かく → かいて</li>
  <li><b>ぐ → いで</b>: いそぐ → いそいで</li>
  <li><b>す → して</b>: はなす → はなして</li></ul>
  <p>One exception: <b>いく → いって</b> (not いいて).</p>`,
  tip:`Practise with a verb from each row until you can say them without thinking: かって, よんで, かいて, いそいで, はなして, いって.`,
  q:[["よむ → te-form","よんで",""],["かく → te-form","かいて",""],["まつ → te-form","まって",""],["いく → te-form","いって","exception"],["はなす → te-form","はなして",""]]},
 {t:"〜てください — please do…",
  b:`<p>te-form + <b>ください</b> = a polite request: "please do…".</p>
  <p>まどを あけ<b>てください</b>。— Please open the window.</p>
  <p>Add すみません or ちょっと in front to soften it: すみません、ちょっと まってください。</p>
  <p>Teachers use this constantly: きいてください (please listen), よんでください (please read), かいてください (please write).</p>`,
  ex:[["もういちど いってください。","Please say it once more."],["ゆっくり はなしてください。","Please speak slowly."]],
  q:[["Please teach me kanji.","かんじをおしえてください","",'tr'],["でんきを ＿ください。(turn on)","つけて",""]]},
 {t:"Linking actions with te",
  b:`<p>The te-form joins actions in sequence: "do A <i>and then</i> B". The tense is decided by the <b>last</b> verb only.</p>
  <p>あさ おき<b>て</b>、シャワーを あび<b>て</b>、がっこうに いきました。<br>— I got up, took a shower and went to school.</p>
  <p>It can also show how something is done: あるいて いきます — I go on foot (walking).</p>`,
  ex:[["としょかんに いって、べんきょうします。","I'll go to the library and study."],["うちに かえって、ねました。","I went home and went to sleep."]],
  q:[["I ate breakfast and drank coffee.","あさごはんをたべて、コーヒーをのみました","",'tr']]},
 {t:"〜てもいいです — permission",
  b:`<p>te-form + <b>もいいです</b> = "it's okay to…". Ask with か:</p>
  <p>しゃしんを とっ<b>てもいいですか</b>。— May I take a picture?</p>
  <p>Answers: ええ、いいですよ (Sure) / すみません、ちょっと… (Sorry, that's a bit…).</p>`,
  q:[["ここに すわっ＿ いいですか。","ても",""],["May I borrow your textbook?","きょうかしょをかりてもいいですか","",'tr']]},
 {t:"〜てはいけません — prohibition",
  b:`<p>te-form + <b>はいけません</b> = "you must not…". It's strong — the kind of thing written on signs or said by people in authority.</p>
  <p>ここで たばこを すっ<b>てはいけません</b>。— You must not smoke here.</p>
  <p>Answering a permission question with "no": いいえ、とってはいけません — No, you may not take [photos].</p>`,
  tip:`It's は (wa) after て, not が: てはいけません.`,
  q:[["ここで しゃしんを とって＿いけません。","は",""],["You must not use a dictionary.","じしょをつかってはいけません","",'tr']]},
 {t:"〜から (because) and 〜ましょうか (offering help)",
  b:`<p><b>から</b> after a sentence means "because". The reason comes first:</p>
  <p>あした テストが あります<b>から</b>、べんきょうします。— I'll study because I have a test tomorrow.</p>
  <p>You can also answer どうして (why) questions with just the reason + から: どうして いきませんか。— いそがしいですから。</p>
  <p><b>〜ましょうか</b> also means "shall I…?" when offering help: てつだい<b>ましょうか</b> — Shall I help? にもつを もちましょうか — Shall I carry your bag?</p>`,
  q:[["さむいです＿、まどを しめてください。","から","because"],["Shall I turn off the light?","でんきをけしましょうか","",'tr']]},
 {t:"Putting it together: in class",
  b:`<p>A short classroom scene using requests, permission and から.</p>`,
  ex:[["せんせい、すみません。しゅくだいを わすれました。","Teacher, I'm sorry. I forgot my homework."],["そうですか。あした もってきてください。","I see. Please bring it tomorrow."],["はい。あのう、トイレに いってもいいですか。","Yes. Um, may I go to the restroom?"],["ええ、いいですよ。","Sure."]],
  q:[["Write 3–4 sentences: a request, a permission question, and one rule (something you must not do) at your school or workplace.","","てください / てもいいですか / てはいけません",'free']]}
 ]
};
