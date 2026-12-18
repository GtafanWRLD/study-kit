// Draws a small syntax tree from nested arrays: ["S", ["NP", ["N","cats"]], ...]
const TREE = n => `<ul class="tree">${(function f(x){ const [lab, ...kids] = x; return `<li><span>${lab}</span>${typeof kids[0] === "string" ? `<em>${kids[0]}</em>` : `<ul>${kids.map(f).join("")}</ul>`}</li>`; })(n)}</ul>`;

const LING_NEW = [
/* ───────── Vowels & sound classes ───────── */
{
  id: "vowels", area: "Phonetics", title: "Vowels & sound classes",
  blurb: "Describing vowels the way the exam wants, and grouping sounds into classes.",
  source: "The February 2026 paper asks for vowel descriptions and sound classes, which the earlier phonetics notes don't cover. This chapter uses the standard textbook description. Check the labels against your lesson.",
  notes: [
    ["Four labels for a vowel", "Consonants get voicing, place and manner. Vowels get <b>height</b> (how high the tongue is), <b>backness</b> (front, central, back), <b>tenseness</b> (tense or lax) and <b>rounding</b> (are the lips round?). English vowels are all voiced, so you don't need to say it."],
    ["Vowel chart", "<table><tr><th></th><th>Front</th><th>Central</th><th>Back</th></tr><tr><th>High</th><td class=ipa>i ɪ</td><td></td><td class=ipa>u ʊ</td></tr><tr><th>Mid</th><td class=ipa>e ɛ</td><td class=ipa>ə ʌ</td><td class=ipa>o ɔ</td></tr><tr><th>Low</th><td class=ipa>æ</td><td class=ipa>a</td><td class=ipa>ɑ</td></tr></table>"],
    ["Front vowels", "<span class=ipa>[i]</span> <i>see</i>, <span class=ipa>[ɪ]</span> <i>sit</i>, <span class=ipa>[e]</span> the start of <i>say</i>, <span class=ipa>[ɛ]</span> <i>bed</i>, <span class=ipa>[æ]</span> <i>cat</i>. The tongue is pushed forward. All are <b>unrounded</b>."],
    ["Back vowels", "<span class=ipa>[u]</span> <i>food</i>, <span class=ipa>[ʊ]</span> <i>book</i>, <span class=ipa>[o]</span> the start of <i>go</i>, <span class=ipa>[ɔ]</span> <i>law</i>, <span class=ipa>[ɑ]</span> <i>father</i>. All are <b>rounded</b> except <span class=ipa>[ɑ]</span>."],
    ["Tense and lax", "<b>Tense</b> vowels are longer and made with more effort: <span class=ipa>[i e u o]</span>. <b>Lax</b> vowels are shorter and more relaxed: <span class=ipa>[ɪ ɛ æ ʊ ʌ ə]</span>. <i>seat / sit</i> is tense / lax."],
    ["Two model descriptions", "<span class=ipa>[ɛ]</span> = <b>mid front lax unrounded vowel</b>. <span class=ipa>[ɪ]</span> = <b>high front lax unrounded vowel</b>. Order: height, backness, tense or lax, rounding, then the word “vowel”."],
    ["What is a sound class?", "A group of sounds that <b>share a feature</b>. <span class=ipa>[p t k]</span> are all voiceless stops. <span class=ipa>[m n ŋ]</span> are all nasals. Also called a <b>natural class</b>."],
    ["Useful consonant classes", "<b>Stops</b> p b t d k g · <b>Fricatives</b> f v θ ð s z ʃ ʒ h · <b>Affricates</b> tʃ dʒ · <b>Nasals</b> m n ŋ · <b>Liquids</b> l r · <b>Glides</b> w j · <b>Approximants</b> = liquids + glides."],
    ["Splitting a mixed set", "1. Separate vowels from consonants. 2. If they are all consonants, sort by <b>manner</b>. 3. If that fails, try <b>place</b>, then <b>voicing</b>. 4. If they are all vowels, try <b>front or back</b>, then <b>height</b>. Each group must be complete: one label has to fit every sound in it."]
  ],
  watch: ["“Stop” and “plosive” mean the same thing. Your notes say <b>plosive</b>, the exam paper says <b>stop</b> (“voiceless bilabial stop”). In the exam, copy the word the paper uses."],
  cards: [
    ["Which four labels describe a vowel?", "Height, backness, tense or lax, rounding."],
    ["Describe <span class=ipa>[i]</span>.", "High front tense unrounded vowel (<i>see</i>)."],
    ["Describe <span class=ipa>[ɪ]</span>.", "High front lax unrounded vowel (<i>sit</i>)."],
    ["Describe <span class=ipa>[ɛ]</span>.", "Mid front lax unrounded vowel (<i>bed</i>)."],
    ["Describe <span class=ipa>[æ]</span>.", "Low front lax unrounded vowel (<i>cat</i>)."],
    ["Describe <span class=ipa>[u]</span>.", "High back tense rounded vowel (<i>food</i>)."],
    ["Describe <span class=ipa>[ʊ]</span>.", "High back lax rounded vowel (<i>book</i>)."],
    ["Describe <span class=ipa>[ə]</span>.", "Mid central lax unrounded vowel, the <i>a</i> in <i>about</i>. Its name is schwa."],
    ["Which English vowels are rounded?", "<span class=ipa>[u ʊ o ɔ]</span>, all of them back vowels."],
    ["What is a natural class?", "A group of sounds that share a phonetic feature, like the nasals [m n ŋ]."],
    ["Liquids, glides, approximants?", "Liquids [l r], glides [w j]. Together they are the approximants."],
    ["Name the voiceless fricatives.", "<span class=ipa>[f θ s ʃ h]</span>"],
    ["Name the voiced stops.", "<span class=ipa>[b d g]</span>"]
  ],
  match: [["[i]", "High front tense"], ["[ɛ]", "Mid front lax"], ["[u]", "High back tense rounded"], ["[æ]", "Low front"], ["[ə]", "Mid central (schwa)"], ["[l r]", "Liquids"], ["[w j]", "Glides"], ["[b d g]", "Voiced stops"]],
  quiz: [
    {q:"<span class=ipa>[ɛ]</span> as in <i>bed</i> is a…", o:["mid front lax vowel","high front tense vowel","low back vowel","mid central vowel"], a:0, why:"Tongue forward, middle height, relaxed, lips not rounded."},
    {q:"What separates <span class=ipa>[i]</span> from <span class=ipa>[ɪ]</span>?", o:["Tense vs lax","Front vs back","High vs low","Rounded vs unrounded"], a:0, why:"Both are high front unrounded. Only tenseness differs."},
    {q:"Which set contains only back vowels?", o:["[u ʊ ɔ]","[i ɛ æ]","[u i ə]","[ɪ ʊ æ]"], a:0, why:"[i ɪ ɛ æ] are front, [ə] is central."},
    {q:"Which set contains only low vowels?", o:["[æ a ɑ]","[i ɪ u]","[e o ə]","[ɛ ɔ ʊ]"], a:0, why:"The tongue is at its lowest for these three."},
    {q:"<span class=ipa>[l r w j]</span> are all…", o:["approximants","fricatives","nasals","stops"], a:0, why:"The organs come close without friction."},
    {q:"Which label fits <span class=ipa>[m b p]</span>?", o:["Bilabials","Nasals","Voiceless sounds","Fricatives"], a:0, why:"All three use both lips. Only [m] is nasal, only [p] is voiceless."},
    {q:"<span class=ipa>[f θ s h]</span> share which class?", o:["Voiceless fricatives","Voiced fricatives","Alveolars","Voiceless stops"], a:0, why:"Friction, no vibration. Their places are all different."},
    {q:"Which label is <b>not</b> used for vowels?", o:["Manner of articulation","Height","Backness","Rounding"], a:0, why:"Manner belongs to consonants."},
    {q:"The odd one out in <span class=ipa>[t d s k]</span>, by place, is…", o:["[k]","[t]","[d]","[s]"], a:0, why:"[t d s] are alveolar, [k] is velar."}
  ],
  drills: [
    {title:"Front, central or back?", intro:"Where is the tongue?", options:["Front","Central","Back"], items:[["[i] <i>see</i>","Front",""],["[ɪ] <i>sit</i>","Front",""],["[ɛ] <i>bed</i>","Front",""],["[æ] <i>cat</i>","Front",""],["[ə] <i>about</i>","Central","Schwa"],["[ʌ] <i>cup</i>","Central",""],["[u] <i>food</i>","Back",""],["[ʊ] <i>book</i>","Back",""],["[ɔ] <i>law</i>","Back",""],["[ɑ] <i>father</i>","Back",""]]},
    {title:"High, mid or low?", intro:"How high is the tongue?", options:["High","Mid","Low"], items:[["[i] <i>see</i>","High",""],["[ɪ] <i>sit</i>","High",""],["[u] <i>food</i>","High",""],["[ʊ] <i>book</i>","High",""],["[ɛ] <i>bed</i>","Mid",""],["[ə] <i>about</i>","Mid",""],["[o] <i>go</i> (start)","Mid",""],["[ɔ] <i>law</i>","Mid",""],["[æ] <i>cat</i>","Low",""],["[ɑ] <i>father</i>","Low",""]]},
    {title:"Name the class", intro:"One label must fit every sound in the group.", options:["Voiceless stops","Voiced stops","Fricatives","Nasals","Approximants","Affricates","Front vowels","Back vowels"], items:[["[p t k]","Voiceless stops",""],["[b d g]","Voiced stops",""],["[m n ŋ]","Nasals",""],["[f z ʃ h]","Fricatives","Mixed voicing, same manner"],["[l r j]","Approximants","Two liquids and a glide"],["[tʃ dʒ]","Affricates",""],["[i ɛ æ]","Front vowels",""],["[u o ɔ]","Back vowels",""],["[θ ð v]","Fricatives",""],["[w l j]","Approximants",""]]}
  ],
  exam: [
    {q:"Give the full phonetic description of [i], [ʊ], [æ] and [ə].", a:"[i] high front tense unrounded vowel. [ʊ] high back lax rounded vowel. [æ] low front lax unrounded vowel. [ə] mid central lax unrounded vowel (schwa).", marks:4},
    {q:"Split this set into two classes and name each: [n, i, ŋ, ɪ, m, ɛ].", a:"[n, ŋ, m] nasals. [i, ɪ, ɛ] front vowels.", marks:2},
    {q:"Split this set into two classes and name each: [z, k, v, t, ð, p].", a:"[z, v, ð] voiced fricatives. [k, t, p] voiceless stops.", marks:2},
    {q:"Why do we describe vowels differently from consonants?", a:"Consonants are made by blocking or narrowing the air, so we can name a place and a manner. In vowels the air flows freely, so there is no point of contact to name. We describe the shape of the mouth instead: tongue height, tongue backness, tenseness and lip rounding.", marks:4}
  ]
},
/* ───────── Syntax ───────── */
{
  id: "syntax", area: "Syntax", title: "Syntax",
  blurb: "How words combine into phrases and sentences: word classes, phrases, trees and ambiguity.",
  source: "Syntax is on your exam list but there were no class notes for it, so this is the standard introduction to the topic. Check which terms and tree style your teacher uses.",
  notes: [
    ["Syntax", "The study of <b>how words combine</b> into phrases and sentences. From Greek, “a putting together”. Morphology looks inside words, syntax looks at how words are arranged."],
    ["Grammatical or not", "Speakers of a language know which strings are sentences. <i>The girl read a book</i> is grammatical. <i>*Girl the book a read</i> is not. Linguists put an <b>asterisk *</b> before ungrammatical strings."],
    ["Grammar is not meaning", "Chomsky's famous example, <i>Colorless green ideas sleep furiously</i>, is <b>grammatical but meaningless</b>. So syntax works separately from meaning."],
    ["Word classes", "<b>Noun</b> (girl, idea) · <b>Verb</b> (read, be) · <b>Adjective</b> (happy) · <b>Adverb</b> (quickly) · <b>Article / determiner</b> (the, a, this) · <b>Pronoun</b> (she, it) · <b>Preposition</b> (in, with) · <b>Conjunction</b> (and, because)."],
    ["Constituent", "A word or group of words that works as <b>one unit</b>. In <i>The old man sat on the bench</i>, the units are <i>the old man</i> and <i>sat on the bench</i>, and inside that, <i>on the bench</i>."],
    ["Tests for a constituent", "<b>Replace it</b> with one word: <i>the old man</i> → <i>he</i>. <b>Move it</b>: <i>On the bench sat the old man</i>. <b>Use it as an answer</b>: <i>Where did he sit? On the bench.</i> If it passes, it is a unit."],
    ["Phrases and heads", "A phrase is named after its most important word, the <b>head</b>. <b>NP</b> the old <u>man</u> · <b>VP</b> <u>read</u> a book · <b>PP</b> <u>on</u> the bench · <b>AP</b> very <u>happy</u>."],
    ["Phrase structure rules", "S → NP VP<br>NP → (Art) (Adj) N (PP), or a pronoun, or a proper noun<br>VP → V (NP) (PP) (Adv)<br>PP → Prep NP<br>Read the arrow as “consists of”. <b>Brackets</b> mean optional."],
    ["Tree diagram", "A picture of the structure of <i>The girl read a book</i>:" + TREE(["S",["NP",["Art","the"],["N","girl"]],["VP",["V","read"],["NP",["Art","a"],["N","book"]]]])],
    ["Subject, verb, object", "English is an <b>SVO</b> language: <i>The girl</i> (S) <i>read</i> (V) <i>a book</i> (O). Japanese is SOV. Classical Arabic is often VSO."],
    ["Structural ambiguity", "One string, <b>two structures</b>, two meanings. <i>I saw the man with the telescope</i>: did I use the telescope, or did the man have it? The words don't change, only what <i>with the telescope</i> attaches to. If one <b>word</b> has two meanings (<i>bank</i>), that is <b>lexical</b> ambiguity instead."],
    ["Recursion", "A rule can apply again and again: a PP inside an NP inside a PP… <i>the book on the table in the room near the door</i>. That is why there is <b>no longest sentence</b>."],
    ["Deep and surface structure", "<i>Ali broke the window</i> and <i>The window was broken by Ali</i> look different on the surface but share one underlying, <b>deep</b> structure. The form we say is the <b>surface</b> structure."]
  ],
  watch: [],
  cards: [
    ["What is syntax?", "The study of how words combine into phrases and sentences."],
    ["Syntax vs morphology?", "Morphology: the structure inside words. Syntax: the arrangement of words in sentences."],
    ["What does * before a sentence mean?", "It is ungrammatical."],
    ["What does <i>Colorless green ideas sleep furiously</i> show?", "A sentence can be grammatical without making sense, so syntax is separate from meaning."],
    ["What is a constituent?", "A word or group of words that works as one unit."],
    ["Three constituency tests?", "Replace it with one word, move it, use it as a short answer."],
    ["What is the head of a phrase?", "Its most important word, which gives the phrase its name. The head of an NP is a noun."],
    ["S → ?", "NP VP"],
    ["PP → ?", "Prep NP"],
    ["What do brackets mean in NP → (Art) (Adj) N?", "The element is optional."],
    ["What is structural ambiguity?", "One string of words has two structures and two meanings: <i>I saw the man with the telescope</i>."],
    ["Structural vs lexical ambiguity?", "Structural: two ways of grouping the words. Lexical: one word with two meanings (<i>bank</i>)."],
    ["What is recursion?", "A rule that can apply again to its own result, so sentences have no maximum length."],
    ["Deep vs surface structure?", "Deep: the underlying structure. Surface: the form we say. An active sentence and its passive share a deep structure."]
  ],
  match: [["NP", "the old man"], ["VP", "read a book"], ["PP", "on the bench"], ["AP", "very happy"], ["Head", "Main word of a phrase"], ["Recursion", "A rule applied again and again"], ["*", "Ungrammatical"]],
  quiz: [
    {q:"Syntax studies…", o:["how words combine into sentences","how words are built","how sounds are made","where words come from"], a:0, why:"Those are morphology, phonetics and etymology."},
    {q:"<i>on the old bench</i> is a…", o:["prepositional phrase","noun phrase","verb phrase","sentence"], a:0, why:"Its head is the preposition <i>on</i>."},
    {q:"The head of <i>the very tall student</i> is…", o:["student","the","tall","very"], a:0, why:"It is a noun phrase, so its head is the noun."},
    {q:"Which string is ungrammatical?", o:["Book the read she","Colorless green ideas sleep furiously","She read the book","The book slept"], a:0, why:"The second and fourth are strange in meaning but fine in structure."},
    {q:"Complete the rule: S → …", o:["NP VP","VP PP","Art N","V NP"], a:0, why:"A sentence consists of a noun phrase and a verb phrase."},
    {q:"<i>I saw the man with the telescope</i> is ambiguous because…", o:["“with the telescope” can attach to two places","“saw” has two spellings","“man” is irregular","it is ungrammatical"], a:0, why:"It goes with <i>saw</i> or with <i>the man</i>."},
    {q:"<i>She went to the bank</i> shows…", o:["lexical ambiguity","structural ambiguity","recursion","no ambiguity at all"], a:0, why:"One word, two meanings: money or river."},
    {q:"Which group is a constituent in <i>The cat slept under the table</i>?", o:["under the table","cat slept","slept under","the cat slept under"], a:0, why:"You can replace it with <i>there</i>."},
    {q:"English basic word order is…", o:["SVO","SOV","VSO","OVS"], a:0, why:"Subject, verb, object."},
    {q:"There is no longest sentence because of…", o:["recursion","aspiration","clipping","agreement"], a:0, why:"You can always add one more phrase."}
  ],
  drills: [
    {title:"Which phrase is it?", intro:"Find the head, then name the phrase.", options:["NP","VP","PP","AP"], items:[["the little house","NP","Head: house"],["in the garden","PP","Head: in"],["ate a sandwich","VP","Head: ate"],["very proud","AP","Head: proud"],["my best friend","NP","Head: friend"],["with her sister","PP","Head: with"],["slept quietly","VP","Head: slept"],["extremely cold","AP","Head: cold"],["she","NP","A pronoun replaces a whole NP"],["under the old bridge","PP","Head: under"],["gave him a present","VP","Head: gave"],["that story about Tolstoy","NP","Head: story"]]},
    {title:"Word class in context", intro:"What is the bold word doing in this sentence?", options:["Noun","Verb","Adjective","Adverb","Preposition","Determiner"], items:[["She <b>waters</b> the plants","Verb",""],["The <b>water</b> is cold","Noun",""],["He drives a <b>fast</b> car","Adjective","It describes the noun car"],["He drives <b>fast</b>","Adverb","It describes the verb"],["The cat is <b>under</b> the bed","Preposition",""],["<b>This</b> book is mine","Determiner",""],["They <b>text</b> every day","Verb",""],["I got your <b>text</b>","Noun",""],["She spoke <b>softly</b>","Adverb",""],["<b>The</b> exam starts at nine","Determiner",""],["A <b>happy</b> ending","Adjective",""],["We talked <b>about</b> it","Preposition",""]]},
    {title:"Structural or lexical ambiguity?", intro:"Two ways to group the words, or one word with two meanings?", options:["Structural","Lexical"], items:[["I saw the man with the telescope","Structural","Who has the telescope?"],["She went to the bank","Lexical","Money or river"],["old men and women","Structural","Are the women old too?"],["He found a bat","Lexical","Animal or sports bat"],["The chicken is ready to eat","Structural","Is it eating or being eaten?"],["That is a nice ring","Lexical","Jewellery or a sound"],["She hit the boy with the book","Structural","Who has the book?"],["Visiting relatives can be boring","Structural","Going to see them, or relatives who visit"]]}
  ],
  exam: [
    {q:"Define syntax and explain the difference between syntax and morphology, with examples.", a:"Syntax studies how words combine into phrases and sentences. Morphology studies how words are built from morphemes. <i>teach + -er + -s</i> is morphology. Saying that <i>the teachers left</i> is grammatical and <i>*left teachers the</i> is not is syntax.", marks:5},
    {q:"Draw the tree for: <i>The student read a book.</i>", a:TREE(["S",["NP",["Art","the"],["N","student"]],["VP",["V","read"],["NP",["Art","a"],["N","book"]]]]) + "Check: S splits into NP and VP, every word sits under its word class, and <i>a book</i> is an NP inside the VP.", marks:5},
    {q:"Explain why <i>I saw the man with the telescope</i> is ambiguous.", a:"It is structurally ambiguous: one string, two structures. (1) <i>with the telescope</i> belongs to the verb phrase: I used a telescope to see him. (2) It belongs to the noun phrase <i>the man with the telescope</i>: he had it. No word changes its meaning, so it is not lexical ambiguity.", marks:5},
    {q:"What does <i>Colorless green ideas sleep furiously</i> prove?", a:"It follows the rules of English (NP + VP, adjectives before the noun, an adverb after the verb), so speakers accept its structure, yet it makes no sense. This shows that grammaticality and meaning are separate.", marks:4},
    {q:"Draw the tree for: <i>She sat on the bench.</i>", a:TREE(["S",["NP",["Pro","she"]],["VP",["V","sat"],["PP",["Prep","on"],["NP",["Art","the"],["N","bench"]]]]]) + "A pronoun fills the whole NP. The PP consists of a preposition and an NP.", marks:5}
  ]
},
/* ───────── Exam skills ───────── */
{
  id: "examskills", area: "Exam skills", title: "How the linguistics paper asks it",
  blurb: "The question types from the past paper, a method for each one, and fresh words to practise on.",
  source: "Built from the February 2026 make-up exam. The words here are new, so the real paper stays a fair test. You'll find it under Past papers.",
  notes: [
    ["What the paper looks like", "2 hours, 20 points. <b>Phonetics 6</b> (describe sounds, name sound classes) · <b>Phonology 6</b> (compare final consonants, solve a data problem) · <b>Morphology 8</b> (split words into morphs, name word-formation processes). It asks you to <b>do</b> things, not to recite definitions."],
    ["Describe a sound", "Consonant: <b>voicing + place + manner</b>, like “voiceless bilabial stop”. Vowel: <b>height + backness + tense or lax</b>, then rounding. Each sound is worth half a point, so never leave one empty."],
    ["Name the two classes", "Six sounds, two groups. Look for vowels first, then manner, then place, then voicing. Write the sounds <b>and</b> the label: <i>[p, t, k] voiceless stops</i>."],
    ["Same or different manner", "Say the word and listen to its <b>last sound, not its last letter</b>. <i>adage</i> ends in <span class=ipa>/dʒ/</span>, <i>waste</i> ends in <span class=ipa>/t/</span>. Then write: “Different; stop, affricate”."],
    ["Solve a data problem", "1. Look for a <b>minimal pair or set</b> for the sounds. 2. Found one → <b>separate phonemes</b>: quote the words as evidence. 3. None → list what comes before and after each sound. They never share a place → <b>allophones of one phoneme</b>. 4. Finish with the number of phonemes."],
    ["Split into morphs", "Take off the prefixes, then take off the suffixes <b>one at a time from the end</b>. What's left is the root. Spelling may change: <i>beauty</i> → <i>beauti-ful</i>. Write every affix separately: <i>hope-less-ly</i>, not <i>hope-lessly</i>."],
    ["Name the process", "Ask in this order: Are there two <b>full words</b>? Compounding. <b>Parts</b> of two words? Blending. One word <b>cut short</b>? Clipping. <b>First letters</b>? Acronym. Same form, <b>new class</b>? Conversion. A verb made by <b>removing an ending</b> from a noun? Back-formation."],
    ["The tricky one: put (past)", "<i>put → put</i> adds nothing you can see or hear. The past tense is there as a <b>zero morph</b>, like the plural of <i>sheep</i>. It is inflection, not a new word."]
  ],
  watch: ["<i>sitcom</i> (<u>sit</u>uation + <u>com</u>edy) is usually called a <b>blend</b>, but some books call it a clipped compound, because it keeps the start of both words. Use your teacher's label."],
  cards: [
    ["Formula for a consonant description?", "Voicing + place + manner."],
    ["Formula for a vowel description?", "Height + backness + tense or lax (+ rounding)."],
    ["First thing to look for in a phonology data problem?", "A minimal pair or minimal set."],
    ["You found a minimal set for three sounds. Conclusion?", "They are three separate phonemes."],
    ["Two sounds never appear in the same environment. Conclusion?", "Complementary distribution: allophones of one phoneme."],
    ["Final sound of <i>bridge</i>?", "/dʒ/, an affricate. The letter e is silent."],
    ["Split <i>unhelpfulness</i>.", "un- + help + -ful + -ness"],
    ["Split <i>rearrangement</i>.", "re- + arrange + -ment"],
    ["How is past tense shown in <i>put</i> or <i>cut</i>?", "By a zero morph: no visible change."],
    ["Compound or blend: what do you check?", "Full words = compound (toothbrush). Parts of words = blend (motel)."]
  ],
  match: [["(to) babysit", "Back-formation"], ["(to) bottle", "Conversion"], ["gym", "Clipping"], ["toothbrush", "Compounding"], ["motel", "Blending"], ["UNICEF", "Acronym"], ["cut (past)", "Zero morph"]],
  quiz: [
    {q:"Last <b>sound</b> of <i>laugh</i>?", o:["/f/, fricative","/h/, fricative","/g/, stop","/x/, fricative"], a:0, why:"Listen, don't read: /læf/ or /lɑːf/."},
    {q:"<i>bridge – catch</i>: the final consonants are…", o:["same; affricate","different; stop, affricate","same; stop","different; affricate, fricative"], a:0, why:"/dʒ/ and /tʃ/ are both affricates."},
    {q:"The root of <i>deforestation</i> is…", o:["forest","deforest","station","fore"], a:0, why:"de- + forest + -ation."},
    {q:"How many suffixes does <i>hopelessly</i> have?", o:["2","1","3","0"], a:0, why:"-less and -ly."},
    {q:"<i>workaholic</i> is a…", o:["blend","compound","clipping","back-formation"], a:0, why:"work + (alco)holic: only part of the second word."},
    {q:"<i>(to) total</i>, as in “to total the bill”, is…", o:["conversion","back-formation","clipping","derivation"], a:0, why:"The form stays the same, the class changes."},
    {q:"In a language [tam] is “sun” and [dam] is “sea”. [t] and [d] are…", o:["separate phonemes","allophones","in complementary distribution","free variants"], a:0, why:"A minimal pair: same environment, different meaning."},
    {q:"[ʃ] appears only before [i], [s] appears everywhere else. They are…", o:["allophones of one phoneme","two phonemes","a minimal pair","two morphemes"], a:0, why:"They never share an environment."},
    {q:"Which answer would score best for [z]?", o:["voiced alveolar fricative","alveolar sound","voiced fricative","a buzzing sound"], a:0, why:"All three labels are needed."},
    {q:"<i>whiteboard</i> is formed by…", o:["compounding","blending","derivation","coinage"], a:0, why:"Two full words."}
  ],
  drills: [
    {title:"Same or different manner?", intro:"Compare the manner of the two final sounds.", options:["Same","Different"], items:[["roof – bath","Same","/f/ and /θ/: fricatives"],["back – stop","Same","/k/ and /p/: stops"],["ring – come","Same","/ŋ/ and /m/: nasals"],["judge – bush","Different","/dʒ/ affricate, /ʃ/ fricative"],["bridge – catch","Same","/dʒ/ and /tʃ/: affricates"],["leave – nose","Same","/v/ and /z/: fricatives"],["bag – fish","Different","/g/ stop, /ʃ/ fricative"],["clean – cheap","Different","/n/ nasal, /p/ stop"],["tomb – sing","Same","The b is silent: /m/ and /ŋ/ are nasals"],["laugh – red","Different","/f/ fricative, /d/ stop"],["wife – love","Same","/f/ and /v/: fricatives"],["school – thin","Different","/l/ approximant, /n/ nasal"]]},
    {type:true, title:"Type the root", intro:"Take off every prefix and suffix. Type what's left as a full word.", items:[["unbreakable","break","un- + break + -able"],["disagreement","agree","dis- + agree + -ment"],["unhelpfulness","help","un- + help + -ful + -ness"],["international","nation","inter- + nation + -al"],["unemployment","employ","un- + employ + -ment"],["hopelessly","hope","hope + -less + -ly"],["disrespectful","respect","dis- + respect + -ful"],["immaturity","mature","im- + mature + -ity"],["deforestation","forest","de- + forest + -ation"],["rearrangement","arrange","re- + arrange + -ment"],["preheated","heat","pre- + heat + -ed"],["irreplaceable","place","ir- + re- + place + -able"]]},
    {title:"Exam-style word formation", intro:"Name the process.", options:["Clipping","Back-formation","Conversion","Compounding","Blending","Acronym","Zero morph"], items:[["(to) babysit","Back-formation","From babysitter"],["(to) bottle","Conversion","Noun → verb"],["gym","Clipping","gymnasium"],["bookshop","Compounding","book + shop"],["podcast","Blending","iPod + broadcast"],["UNICEF","Acronym",""],["cut (simple past)","Zero morph","No visible change"],["(to) edit","Back-formation","From editor"],["homework","Compounding","home + work"],["(to) text","Conversion","Noun → verb"],["vlog","Blending","video + blog"],["fridge","Clipping","refrigerator"],["sheep (plural)","Zero morph",""],["laser","Acronym","From the first letters of a longer phrase"]]}
  ],
  exam: [
    {q:"Language Z (invented): [tal] “hand”, [dal] “door”, [thal] “salt”, [kat] “bird”, [kad] “road”. Are [t], [th] and [d] one, two or three phonemes? Give your evidence.", a:"<b>Three phonemes</b>: /t/, /tʰ/ and /d/. Evidence: the minimal set [tal] “hand”, [dal] “door”, [thal] “salt”. The sounds appear in the same environment (word-initial, before [al]) and changing one changes the meaning. The pair [kat] / [kad] confirms /t/ vs /d/ at the end of a word.", marks:3},
    {q:"Split into prefix, root and suffix: misplacement, unforgettable, inactivity.", a:"mis- + place + -ment. un- + forget + -able. in- + act + -ive + -ity.", marks:3},
    {q:"State whether the final consonants have the same manner: <i>song – palm</i>, <i>peach – leave</i>.", a:"song /ŋ/ – palm /m/: same; nasal. peach /tʃ/ – leave /v/: different; affricate, fricative.", marks:2}
  ]
}
];

const CULT_NEW = [
{
  id: "culture", area: "Key ideas", title: "Culture, society & norms",
  blurb: "The short 4-point questions: Hofstede, culture vs society, high and low culture, social norms.",
  source: "These ideas come up in Part I of the 2025 exams but weren't in the notes I had, so this uses standard definitions. Check them against your first lectures.",
  notes: [
    ["Culture", "The <b>shared way of life</b> of a group: its values, beliefs, norms, language, customs, symbols and art. It is <b>learned</b>, shared and passed on, not inherited through genes."],
    ["Hofstede's definition", "Geert Hofstede (1991) called culture a “collective programming of the mind” that sets one group apart from another. <b>Collective</b>: shared, not personal. <b>Programming</b>: learned from childhood through family, school and community, like mental software. <b>Sets apart</b>: it marks who belongs to which group."],
    ["Reflecting on Hofstede", "He puts culture between <b>human nature</b> (universal, inherited) and <b>personality</b> (individual). <b>Strong point</b>: it explains why people of one group think in similar ways without noticing. <b>Weak point</b>: people are not computers. They question their culture, change it and belong to several groups."],
    ["Society", "A <b>group of people</b> who live together in an organised way, share a territory and institutions, and interact."],
    ["Society vs culture", "<b>Society = the people</b> and how they are organised. <b>Culture = what they share</b>: their meanings and way of life. A simple image: society is the hardware, culture is the software. Each needs the other. One society can contain <b>many cultures</b>: Morocco has Amazigh, Arab, Saharan, Andalusian and other strands."],
    ["Social norms", "The <b>shared rules</b> about how to behave in a group, often unwritten. <b>Folkways</b>: everyday manners (how you greet people). <b>Mores</b>: moral rules (don't lie or steal). <b>Taboos</b>: strongly forbidden acts. <b>Laws</b>: rules that are written down and enforced."],
    ["Norms in ancient cultures", "<b>China</b>: filiality, meaning obedience and care for your parents, and sacrifices to ancestors. <b>Egypt</b>: living by ma'at, as the negative confession shows. <b>Mesopotamia</b>: norms turned into written law in the Code of Hammurabi. <b>Greece</b>: the citizen's duty to fight beside others in the phalanx."],
    ["High culture", "Cultural forms linked to <b>prestige, education and elites</b>: classical music, opera, literary classics, fine art."],
    ["Low or popular culture", "Forms enjoyed by the <b>majority</b> in everyday life: pop music, TV series, street food, football. “Low” is a <b>judgement</b>, so many scholars prefer <b>popular culture</b>."],
    ["High and low culture in Morocco", "Seen as high: Andalusian music, theatre and gallery openings, literature in classical Arabic or French. Seen as popular: chaabi and aita songs, the storytelling circle (<i>halqa</i>), rap, comedy in Darija. The line <b>moves</b>: the halqa of Jemaa el-Fnaa is now recognised by UNESCO as world heritage."],
    ["Eurocentrism", "Judging the world from a <b>European point of view</b> and treating Europe as the centre of history. The claim that Greece is “the cradle of human civilization” ignores Mesopotamia, Egypt and China, which were centuries or millennia older."]
  ],
  watch: ["Don't write that culture and society are the same thing. The 4 points come from showing the <b>difference</b>, then how they depend on each other."],
  cards: [
    ["Define culture.", "The shared, learned way of life of a group: values, beliefs, norms, language, customs, symbols and art."],
    ["Hofstede's three key ideas?", "Culture is collective (shared), programmed (learned) and sets groups apart."],
    ["One criticism of Hofstede's definition?", "People are not programmed like machines: they can question and change their culture, and belong to several."],
    ["Define society.", "A group of people living together in an organised way, sharing territory and institutions."],
    ["Society vs culture in one line?", "Society is the people and their organisation. Culture is what they share: meanings, values and ways of life."],
    ["What are social norms?", "Shared, often unwritten rules about how to behave in a group."],
    ["Folkways, mores, taboos, laws?", "Everyday manners, moral rules, strongly forbidden acts, written and enforced rules."],
    ["An example of a norm from ancient China?", "Filiality: obedience and care for parents, plus regular sacrifices to ancestors."],
    ["High vs low culture?", "High: prestige, education, elites. Low or popular: everyday forms enjoyed by the majority."],
    ["Why is “low culture” a problematic term?", "It is a value judgement that reflects class and power, not quality. “Popular culture” is more neutral."],
    ["An example where the high/low line moved in Morocco?", "The halqa of Jemaa el-Fnaa: street storytelling that UNESCO now recognises as heritage."],
    ["What is Eurocentrism?", "Seeing the world from a European viewpoint and treating Europe as the centre of history."]
  ],
  match: [["Culture", "Shared, learned way of life"], ["Society", "Organised group of people"], ["Norm", "Rule of behaviour"], ["Taboo", "Strongly forbidden act"], ["Folkway", "Everyday custom"], ["Filiality", "Norm in ancient China"], ["Eurocentrism", "Europe as the centre of history"]],
  quiz: [
    {q:"In Hofstede's definition, “programming” means culture is…", o:["learned","inherited through genes","chosen by each person","written down as law"], a:0, why:"We absorb it from childhood, like mental software."},
    {q:"Which is the best contrast?", o:["Society = people, culture = what they share","Society = art, culture = law","Society = old, culture = modern","They mean the same"], a:0, why:"This is the core of the 4-point answer."},
    {q:"A greeting custom is a…", o:["folkway","law","taboo","more"], a:0, why:"An everyday custom, with no serious punishment."},
    {q:"Norms that are written down and enforced are…", o:["laws","folkways","taboos","values"], a:0, why:"Like the Code of Hammurabi."},
    {q:"Which norm belongs to ancient China?", o:["Filiality","The negative confession","The phalanx","The ziggurat"], a:0, why:"Obedience and dutiful care towards parents."},
    {q:"Why do many scholars avoid “low culture”?", o:["It is a value judgement","It is too long","It only applies to music","It is a legal term"], a:0, why:"“Popular culture” is more neutral."},
    {q:"Which statement is Eurocentric?", o:["Civilization began in Greece","Writing began in Mesopotamia","The Greek alphabet came from the Phoenicians","China developed bureaucracy early"], a:0, why:"It ignores older civilizations."},
    {q:"Can one society contain several cultures?", o:["Yes, Morocco is an example","No, never","Only in modern times","Only if it has no laws"], a:0, why:"Amazigh, Arab, Saharan and Andalusian strands, among others."}
  ],
  drills: [
    {title:"Society or culture?", intro:"The people and their organisation, or what they share?", options:["Society","Culture"], items:[["Values and beliefs","Culture",""],["A population living in one territory","Society",""],["Schools, courts, government","Society","Institutions"],["Language and symbols","Culture",""],["Wedding customs","Culture",""],["Social classes","Society","Organisation of people"],["Proverbs and stories","Culture",""],["Citizens who interact and cooperate","Society",""],["Food traditions","Culture",""]]},
    {title:"What kind of norm?", intro:"Folkway, more, taboo or law?", options:["Folkway","More","Taboo","Law"], items:[["Saying good morning","Folkway",""],["Not lying to your friends","More","A moral rule"],["Incest","Taboo","Strongly forbidden almost everywhere"],["Stopping at a red light","Law",""],["Taking off your shoes at the door","Folkway",""],["A punishment in the Code of Hammurabi","Law",""],["Being faithful to your word","More",""],["Cannibalism","Taboo",""]]},
    {title:"Which civilization's norm?", intro:"Use these as examples in your answer.", options:["China","Egypt","Mesopotamia","Greece"], items:[["Obedience to parents","China","Filiality"],["Living by ma'at","Egypt",""],["Written law code protecting the weak","Mesopotamia","Code of Hammurabi"],["Citizens fight side by side","Greece","The phalanx"],["Sacrifices to ancestors","China",""],["Swearing what you have not done","Egypt","The negative confession"],["Everyone may speak in the assembly","Greece",""]]}
  ],
  exam: [
    {q:"Explain the difference between society and culture. (one paragraph)", a:"<b>Society</b> is a group of people who live together in an organised way and share institutions. <b>Culture</b> is what those people share: values, beliefs, norms, language and customs. Society is therefore the people, culture is their way of life. The two depend on each other, since a society needs shared meanings to hold together and a culture needs people to carry it. They do not always match: Moroccan society, for example, brings together Amazigh, Arab, Saharan and Andalusian cultures.", marks:4},
    {q:"Explain the concept of social norms with one ancient culture. (one paragraph)", a:"Social norms are the shared rules, often unwritten, that tell members of a group how to behave. Ancient China is a clear example. Its central norm was <b>filiality</b>: children owed their parents obedience and care, and this duty continued after death through regular sacrifices to ancestors. Those who respected it expected blessings, while neglect could bring the ancestors' revenge. The norm therefore did more than guide behaviour: it held the family together and supported social harmony.", marks:4},
    {q:"What is Eurocentrism, and how does the study of ancient civilizations challenge it?", a:"Eurocentrism judges the world from a European viewpoint and places Europe at the centre of history. Ancient history challenges it: writing appeared in Mesopotamia around 3200 BC, Egypt was united around 3100 BC, and the Greeks themselves took their alphabet from the Phoenicians. Greek achievements were real, but they were built on older ones.", marks:4}
  ]
}
];
