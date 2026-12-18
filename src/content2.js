const READ_CHAPTERS = [
/* ───────── Land: story ───────── */
{
  id: "landstory", area: "Tolstoy 1886", title: "How Much Land: the story",
  blurb: "Plot, characters and turning points of “How Much Land Does a Man Need?”",
  source: "Your handouts cover context and literary aspects, not the plot. This summary follows the story itself. Names and numbers can differ slightly between translations (Pahom / Pakhom, acres / desyatins).",
  notes: [
    ["In one line", "A peasant who believes land will solve everything keeps wanting more, until he dies trying to walk around too much of it."],
    ["Part 1: the boast", "Two sisters argue about <b>town life and country life</b>. Pahom, the younger sister's husband, listens from the top of the stove. He thinks that peasants have one problem, too little land: with enough of it, he <b>wouldn't fear the Devil himself</b>. The Devil, behind the stove, hears him and decides to give him land and catch him through it."],
    ["Part 2: first land", "A lady sells her estate. The commune tries to buy it together but can't agree, so each peasant buys alone. Pahom buys about <b>40 acres</b>, half of it paid for by selling animals, hiring out his son and borrowing. He farms well and clears his debts within a year."],
    ["Part 3: trouble", "Now an owner, he <b>fines neighbours</b> whose animals stray onto his land, and takes them to court. He quarrels with the judges too. He has more land but a <b>worse place in the commune</b>. A traveller tells him about rich land beyond the <b>Volga</b>."],
    ["Parts 4 and 5: never enough", "He moves and becomes many times better off, but soon feels crowded again. He is about to buy 1,300 acres when a passing <b>dealer</b> tells him about the <b>Bashkirs</b>, who sell land for almost nothing. He travels there with a servant, bringing tea, wine and other gifts."],
    ["Part 6: the deal", "The Bashkirs are cheerful and generous. Their <b>chief</b>, in a fox-fur cap, names the price: <b>1,000 roubles a day</b>. Pahom can have all the land he walks around in one day, marking it with a <b>spade</b>. But he must be <b>back at the start before sunset</b>, or he loses the money."],
    ["Part 7: the dream", "That night he dreams of someone laughing outside the tent. It is the chief, then the dealer, then the peasant from the Volga, and finally the <b>Devil</b>, sitting in front of a dead man. The dead man is <b>Pahom himself</b>. He ignores the dream."],
    ["Parts 8 and 9: the walk", "He walks too far because each new piece looks too good to leave. He turns back late, runs in the heat and reaches the hill as the sun goes down. He touches the cap and <b>falls dead</b>. His servant buries him: <b>six feet</b> of earth, head to heels, is all the land he needed."],
    ["Characters", "<b>Pahom</b>: hard-working, ambitious, never satisfied. <b>His wife</b>: defends the simple country life. <b>The elder sister</b>: a merchant's wife, proud of town life. <b>The Devil</b>: the tempter behind each new offer. <b>The Bashkirs and their chief</b>: carefree people who don't value land the way he does. <b>The servant</b>: digs the grave."],
    ["The pattern", "Each step repeats: <b>he gets land → he is happy → he feels cramped → a stranger brings news of more</b>. The amounts grow and so does the risk. In an essay, use this pattern to show that greed has no end point."]
  ],
  watch: [],
  cards: [
    ["Who is Pahom?", "A Russian peasant, the main character, whose hunger for land destroys him."],
    ["What do the two sisters argue about?", "Whether town life or country life is better."],
    ["What boast does Pahom make?", "That with plenty of land he wouldn't even fear the Devil."],
    ["Who overhears him?", "The Devil, sitting behind the stove."],
    ["What happens after Pahom first owns land?", "He fines and sues his neighbours, and his place in the commune gets worse."],
    ["Who tells him about the Bashkirs?", "A passing dealer."],
    ["What is the Bashkirs' price?", "1,000 roubles for as much land as he can walk around in a day."],
    ["What is the condition of the deal?", "He must return to the starting point before sunset, or he loses his money."],
    ["What does he see in the dream?", "The Devil laughing in front of a dead man, who is Pahom himself."],
    ["How does Pahom die?", "From exhaustion, just as he gets back to the starting point at sunset."],
    ["How much land does he need in the end?", "Six feet, enough for his grave."],
    ["What repeating pattern drives the plot?", "He gets land, feels happy, feels cramped, hears of more."]
  ],
  match: [["The sisters", "Debate town vs country"], ["The Devil", "Overhears the boast"], ["The dealer", "Brings news of the Bashkirs"], ["The chief", "Wears a fox-fur cap"], ["The spade", "Marks the land, digs the grave"], ["The servant", "Buries Pahom"]],
  quiz: [
    {q:"What does Pahom think is the peasants' only real problem?", o:["Not having enough land","High taxes","Bad weather","The Devil"], a:0, why:"That belief is what the Devil uses against him."},
    {q:"What changes once Pahom owns land?", o:["He starts fining his neighbours","He shares it with the commune","He gives it to his son","He stops farming"], a:0, why:"He now does to others what he once hated."},
    {q:"Why doesn't the commune buy the lady's land together?", o:["They can't agree","The lady refuses","They have no money at all","The law forbids it"], a:0, why:"The Devil sows discord, and each one buys alone."},
    {q:"What is unusual about the Bashkirs' price?", o:["It is per day, not per acre","It is paid in tea","It is paid after one year","It doubles every hour"], a:0, why:"1,000 roubles for what you can walk around in a day."},
    {q:"What happens if he isn't back by sunset?", o:["He loses his money","He pays double","He gets half the land","He must walk again"], a:0, why:"The sun is his deadline."},
    {q:"In the dream, who is the dead man?", o:["Pahom","The dealer","The chief","The servant"], a:0, why:"It foreshadows the ending."},
    {q:"Why does he walk too far?", o:["Each new piece of land looks too good to leave out","He gets lost","The chief tricks him with a map","He is chased"], a:0, why:"Greed, not accident."},
    {q:"The last line answers the title. How much land?", o:["Six feet","1,300 acres","40 acres","None at all"], a:0, why:"Just enough for a grave."},
    {q:"What does the younger sister believe?", o:["A simple country life is safer","Town life is better","Her husband should be a merchant","Land is worthless"], a:0, why:"She answers her sister's boasting about town life."}
  ],
  drills: [
    {order:true, title:"Put the story in order", intro:"Tap what happens first, then next.", items:[["The two sisters argue",""],["Pahom boasts and the Devil hears",""],["He buys 40 acres from the lady",""],["He quarrels with his neighbours",""],["He moves beyond the Volga",""],["A dealer tells him about the Bashkirs",""],["The chief sets the price: 1,000 roubles a day",""],["Pahom dreams of the Devil",""],["He walks too far and runs back",""],["He is buried in six feet of earth",""]]},
    {title:"Who is it?", intro:"Match the action to the character.", options:["Pahom","The Devil","Elder sister","Younger sister","The chief","The dealer","The servant"], items:[["Praises fine clothes and town life","Elder sister",""],["Says peasants live simply but safely","Younger sister",""],["Promises himself to win through land","The Devil",""],["Fines people for straying cattle","Pahom",""],["Laughs in the dream, holding his sides","The Devil","First he looks like the chief"],["Puts his fur cap on the ground as the starting mark","The chief",""],["Mentions very cheap land far away","The dealer",""],["Picks up the spade and digs","The servant",""],["Buys on credit and works hard to repay","Pahom",""]]}
  ],
  exam: [
    {q:"Summarise the story in six to eight sentences.", a:"Pahom, a peasant, believes that enough land would free him from all fear, even of the Devil. The Devil hears him and decides to tempt him with land. Pahom buys a first piece, prospers, but quarrels with his neighbours. He moves beyond the Volga and gains much more, yet soon feels cramped again. A dealer tells him about the Bashkirs, who offer him all the land he can walk around in a day, if he returns before sunset. He ignores a dream that shows his own death. He walks too far, runs back and dies at the finish. He is buried in six feet of earth, all the land he needed.", marks:5},
    {q:"How does Pahom change as he gains land?", a:"At first he is a hard-working peasant who suffers from his landlady's fines. As an owner he fines others, goes to court and loses his neighbours' friendship. Each success makes him less satisfied: what felt like plenty soon feels cramped. By the end he values land above rest, safety and even the warning in his dream. Land doesn't free him, it changes what he is.", marks:6}
  ]
},
/* ───────── Land: context ───────── */
{
  id: "landcontext", area: "Tolstoy 1886", title: "How Much Land: context",
  blurb: "Skaz, Tolstoy's beliefs and the peasant communes of 19th-century Russia.",
  notes: [
    ["Skaz", "A written story that <b>imitates oral storytelling</b>, with simple words and a conversational tone, as if someone were telling it to you. From Russian <i>skazat</i>, “to tell”. The narrator sounds rural and informal."],
    ["Borrowed from folklore", "The <b>Devil interferes</b>, the hero learns a <b>moral lesson</b>, and most characters are ordinary <b>peasants</b>."],
    ["Why Tolstoy tried it", "In the <b>1880s</b> he wrote stories for peasants. He felt that <i>War and Peace</i> (1865–69) and <i>Anna Karenina</i> (1875–77) served wealthy readers. He wanted writing that would <b>improve ordinary people's lives</b>."],
    ["The Intermediary", "In Russian, <i>Posrednik</i>: the publishing house he founded with <b>V. G. Chertkov</b> for educational and moral books."],
    ["Tolstoy's beliefs", "After his conversion in the <b>1870s</b> he followed his own form of Christianity: he joined no church, gave up drinking and smoking, and chose a <b>simple, communal life</b>. “Tolstoyan” communities grew up around the world."],
    ["Turning from his class", "Born an <b>aristocrat</b>, he did manual work on his estate, dressed like the peasants and enjoyed their company. He believed that peasants, who owned little, were in <b>better spiritual shape</b> than the rich."],
    ["How it shows in the story", "It warns against <b>greed</b>, shows God rather than man in control, and says possessions mean <b>nothing in the face of death</b>. Pahom gets into trouble exactly when he tries to profit from land."],
    ["The mir", "A self-governing <b>peasant commune</b>. Male heads of families met to decide for the group and elected an <b>elder</b>. Pahom belongs to one for most of the story."],
    ["1861: end of serfdom", "Until then peasants worked as <b>serfs</b> or tenants for landowners. The <b>Emancipation Act</b> of Emperor <b>Alexander II</b> freed them and gave each a small amount of land."],
    ["Free, but not rich", "Homes could be inherited, but the land still belonged to the <b>commune</b>, which sometimes shared it out again so taxes stayed fair. Peasants also owed the state <b>redemption payments</b>, so saving was hard, and free land was running out."],
    ["Kulaks", "Peasants who became <b>richer than the others</b>, with bigger farms, animals and paid workers. Poorer peasants resented them. Pahom lives this tension with his neighbours in <b>Parts 1 to 5</b>."]
  ],
  watch: ["The handout says Tolstoy's conversion came in the 1870s and that he wrote for peasants in the 1880s. This story is from <b>1886</b>, so it belongs to the later, moral period."],
  cards: [
    ["What is skaz?", "A written narrative that imitates oral storytelling, with simple language and a conversational tone."],
    ["Where does the word skaz come from?", "Russian skazat, “to tell”."],
    ["Two folklore elements in the story?", "The Devil interferes, and the hero learns a moral lesson. Most characters are also peasants."],
    ["Why did Tolstoy move away from his earlier novels?", "He felt they pandered to wealthy readers. He wanted to improve the lives of common people."],
    ["What was The Intermediary (Posrednik)?", "A publishing house for educational and moral writing that Tolstoy founded with V. G. Chertkov."],
    ["How did Tolstoy live after his conversion?", "Simply: manual work, peasant clothes, no drinking or smoking, no church membership."],
    ["What did he believe about peasants and aristocrats?", "That poor peasants were spiritually healthier than wealthy aristocrats."],
    ["What was a mir?", "A self-governing peasant commune led by an elected elder."],
    ["What happened in 1861?", "Alexander II's Emancipation Act abolished serfdom and gave peasants a little land."],
    ["What were redemption payments?", "Debts that freed peasants had to pay to the state."],
    ["Who were the kulaks?", "More prosperous peasants with larger farms and hired workers, resented by poorer ones."],
    ["How does the plot reflect real history?", "Pahom's quarrels with his neighbours mirror the tension between richer and poorer peasants over limited land."]
  ],
  match: [["Skaz", "Imitates oral storytelling"], ["Mir", "Self-governing commune"], ["Kulak", "Prosperous peasant"], ["Serf", "Peasant tied to a landowner until 1861"], ["Posrednik", "Publisher of moral writing"], ["Alexander II", "Ended serfdom"], ["Redemption payments", "Debts owed to the state"]],
  quiz: [
    {q:"Skaz is best described as…", o:["writing that sounds like spoken storytelling","a kind of Russian poem","a legal document","a play in three acts"], a:0, why:"Simple language, as if told to a listener."},
    {q:"Serfdom was abolished in…", o:["1861","1886","1875","1818"], a:0, why:"Twenty-five years before the story. 1818 is Alexander II's birth year."},
    {q:"Who was the story written for?", o:["Peasants and ordinary readers","The royal court","University critics","Foreign translators"], a:0, why:"Part of Tolstoy's project of the 1880s."},
    {q:"The head of a commune's assembly was…", o:["an elected elder","a priest","a kulak chosen by the Tsar","the landowner"], a:0, why:"Male heads of families met and elected him."},
    {q:"After 1861, who usually owned the farmland?", o:["The commune as a whole","Each peasant outright","The Church","The kulaks only"], a:0, why:"Homes were hereditary, the land was still communal."},
    {q:"Kulaks were resented because…", o:["their landholdings limited what others could farm","they were foreigners","they refused to farm","they ran the courts"], a:0, why:"More land for them meant less for the rest."},
    {q:"Which idea best fits Tolstoy's later beliefs?", o:["Possessions are meaningless in the face of death","Wealth is a sign of virtue","Peasants need more land to be good","Art should have no moral"], a:0, why:"That is the message of the ending."},
    {q:"With whom did Tolstoy found his publishing house?", o:["V. G. Chertkov","Alexander II","Fyodor Dostoevsky","Pahom"], a:0, why:"It was called The Intermediary."}
  ],
  drills: [
    {title:"Before or after 1861?", intro:"Is this typical of Russia before or after the Emancipation Act?", options:["Before 1861","After 1861"], items:[["Peasants work as serfs for landowners","Before 1861",""],["Redemption payments to the state","After 1861",""],["Communes govern themselves","After 1861","Relatively new when Tolstoy was writing"],["Each peasant receives a little land","After 1861",""],["Some peasants grow rich and are called kulaks","After 1861",""],["Pahom's story takes place","After 1861","It was written in 1886"]]},
    {title:"Evidence for which point?", intro:"Which part of the context does it support?", options:["Skaz and folklore","Tolstoy's beliefs","Peasant society"], items:[["The Devil listens behind the stove","Skaz and folklore",""],["Short, simple sentences","Skaz and folklore",""],["Pahom sues his neighbours","Peasant society","Tension over limited land"],["Six feet of earth is all he needs","Tolstoy's beliefs","Possessions mean nothing in death"],["The commune tries to buy land together","Peasant society",""],["Greed is punished","Tolstoy's beliefs",""],["The carefree Bashkirs are happier than Pahom","Tolstoy's beliefs","Simple life, better spirit"],["He struggles to raise money for his first land","Peasant society",""]]}
  ],
  exam: [
    {q:"What is skaz, and how does the story use it?", a:"Skaz is a form of written narrative that imitates oral storytelling. It comes from the Russian <i>skazat</i>, “to tell”. In this story Tolstoy uses simple language, a conversational tone and patterns from folklore: the Devil steps in, most characters are peasants, and the hero learns a moral lesson. The form suits the peasant readers he was writing for and makes the moral easy to follow.", marks:6},
    {q:"How does the story reflect the situation of Russian peasants after 1861?", a:"The Emancipation Act freed the serfs, but most land stayed with the commune, peasants owed redemption payments, and land was getting scarce. Some, the kulaks, grew richer and were resented. Pahom lives all of this: he belongs to a commune, struggles to pay for his first land, then quarrels with poorer neighbours as he grows richer. Tolstoy builds his moral tale on a reality his readers knew.", marks:8},
    {q:"How do Tolstoy's own beliefs appear in the story?", a:"After his conversion Tolstoy chose a simple life and believed that the poor were spiritually better off than the rich. The story warns against greed, shows that people don't control their fate, and presents possessions as meaningless in the face of death. Pahom is safe while he lives simply and is destroyed when he tries to own more and more.", marks:8}
  ]
},
/* ───────── Land: craft ───────── */
{
  id: "landcraft", area: "Tolstoy 1886", title: "How Much Land: literary aspects",
  blurb: "Parable, narrator, irony, symbols, foreshadowing and solar imagery.",
  notes: [
    ["Parable", "A short story that teaches a <b>moral lesson</b>. Here the lesson is about <b>greed, ambition and spiritual corruption</b>. It mixes realist fiction with the style of a folk tale."],
    ["Third-person omniscient narrator", "An outside voice that <b>knows everything</b>, including Pahom's thoughts and what the Devil plans. It follows his moral decline calmly, without long comments, so the reader judges him."],
    ["Situational irony", "The opposite of what is expected happens. Pahom says land would protect him from the Devil. Instead, his <b>hunger for land</b> is what puts him in the Devil's hands."],
    ["Verbal irony", "The gap between words and meaning. The <b>title asks a question</b>, and the last line answers it bitterly: the land he “needs” is a grave."],
    ["Symbol: the spade", "It has <b>two meanings</b>. He carries it to mark the land he wants to own. Then it digs his grave."],
    ["Symbol: the grave", "Six feet of earth stands for <b>human mortality</b>. Wealth, titles and borders disappear."],
    ["Symbol: the Bashkirs' deal", "A <b>temptation without a limit</b>. Nobody forces him to take more: the only limit is his own self-control. The sun works like an <b>hourglass</b>."],
    ["Foreshadowing: the dream", "The night before the walk he dreams of the Devil laughing at a corpse, which is himself. It <b>announces the ending</b> and shows he was never in control."],
    ["Solar imagery", "The sun follows <b>Pahom's energy</b>: fresh at dawn, heavy at midday when greed pushes him on, sinking as he collapses."],
    ["Themes", "Greed has no end · material wealth against spiritual health · death makes everyone equal · temptation · the illusion of control."],
    ["Writing about a device", "Use three steps. <b>Name it</b>: situational irony. <b>Show it</b>: he says land would protect him from the Devil. <b>Explain it</b>: his greed makes him the Devil's victim, so the story shows that what we think will save us can destroy us."]
  ],
  watch: ["Situational irony is about <b>events</b>, verbal irony is about <b>words</b>. The handout treats the ending as verbal irony because it answers the title. You can also call Pahom's death situational irony: he wins the land and dies in the same moment."],
  cards: [
    ["What is a parable?", "A short story that teaches a moral lesson."],
    ["What kind of narrator does the story have?", "Third-person omniscient: outside the story and all-knowing."],
    ["Situational irony in the story?", "Pahom thinks land will protect him from the Devil, but his greed for land delivers him to the Devil."],
    ["Verbal irony in the story?", "The title's question is answered by the ending: he needs only enough land for a grave."],
    ["Two meanings of the spade?", "His ambition to claim land, and the tool that digs his grave."],
    ["What does the six-foot grave symbolise?", "Mortality: death removes wealth, titles and borders."],
    ["What does the Bashkirs' deal represent?", "An open temptation, limited only by self-control."],
    ["How does the dream work in the story?", "It foreshadows his death and shows he isn't in control."],
    ["What is solar imagery doing?", "The sun's path mirrors Pahom's physical and spiritual energy and acts as a deadline."],
    ["Main themes?", "Greed, materialism vs spiritual health, mortality, temptation, the illusion of control."],
    ["Three steps for writing about a device?", "Name it, show it with evidence, explain its effect."]
  ],
  match: [["Spade", "Ambition, then the grave"], ["Dream", "Foreshadowing"], ["Sun", "Hourglass and energy"], ["Grave", "Mortality"], ["The deal", "Open temptation"], ["Omniscient narrator", "All-knowing outside voice"], ["Parable", "Story with a moral lesson"]],
  quiz: [
    {q:"Pahom's boast followed by his fate is an example of…", o:["situational irony","simile","skaz","alliteration"], a:0, why:"What he thinks will protect him destroys him."},
    {q:"The dream is mainly a…", o:["foreshadowing device","flashback","comic scene","symbol of hope"], a:0, why:"It announces his death."},
    {q:"The spade is a dual symbol because it…", o:["marks his land and digs his grave","belongs to two people","is both old and new","is used by the Devil and the chief"], a:0, why:"Ambition first, death after."},
    {q:"An omniscient narrator…", o:["knows every character's thoughts","is a character in the story","only knows what Pahom sees","is always unreliable"], a:0, why:"The narrator even knows the Devil's plan."},
    {q:"The sun in the final chapters acts like…", o:["an hourglass","a friend","a map","a weapon of the Bashkirs"], a:0, why:"It measures the time he has left."},
    {q:"A parable always contains…", o:["a moral lesson","a happy ending","a first-person narrator","a historical hero"], a:0, why:"That is what makes it a parable."},
    {q:"Which sentence explains a device, not only names it?", o:["The grave shows that death makes all wealth useless","There is a symbol in the story","Tolstoy uses a grave","The grave is six feet long"], a:0, why:"It says what the symbol means."},
    {q:"Which theme does the repeated search for more land express?", o:["Greed has no end","Family loyalty","The beauty of nature","The power of education"], a:0, why:"He is never satisfied."}
  ],
  drills: [
    {title:"Which device?", intro:"Name the literary device.", options:["Situational irony","Verbal irony","Symbol","Foreshadowing","Imagery","Skaz"], items:[["Pahom dreams of his own corpse","Foreshadowing",""],["The spade","Symbol",""],["Land was meant to protect him from the Devil","Situational irony",""],["The final line answers the title's question","Verbal irony",""],["The midday sun burns him","Imagery","Solar imagery"],["It sounds like a tale told aloud","Skaz",""],["Six feet of earth","Symbol","Mortality"],["The low red sun as he runs","Imagery",""],["The Devil laughs before the walk even begins","Foreshadowing",""]]},
    {title:"Name, show or explain?", intro:"Which step of a good paragraph is this sentence?", options:["Name","Show","Explain"], items:[["Tolstoy uses symbolism.","Name",""],["The servant buries Pahom with the same spade.","Show","Evidence from the story"],["This suggests that ambition prepared his death.","Explain",""],["The story contains foreshadowing.","Name",""],["In the dream, the Devil laughs in front of a body.","Show",""],["So the reader knows that Pahom has already lost.","Explain",""]]}
  ],
  exam: [
    {q:"Discuss the use of irony in “How Much Land Does a Man Need?”", a:"<b>Thesis:</b> Tolstoy uses irony to show that greed destroys what it promises to protect.<br><b>Situational irony:</b> Pahom says that with enough land he wouldn't fear the Devil. That very hunger puts him in the Devil's power, and each piece of land brings more trouble.<br><b>Verbal irony:</b> the title asks how much land a man needs. The ending answers: six feet, enough for a grave.<br><b>Effect:</b> the reader sees the trap before Pahom does, which makes the moral stronger.<br><b>Conclusion:</b> irony turns a simple tale into a warning.", marks:10},
    {q:"Explain the symbolism of the spade, the sun and the grave.", a:"The <b>spade</b> marks the borders of the land he wants and then digs his grave, so it joins ambition and death. The <b>sun</b> measures his time like an hourglass: it is kind in the morning, crushing when greed pushes him on, and it sets as he dies. The <b>grave</b> stands for mortality: six feet is the only land anyone finally keeps. Together they say that material success has a limit no one can cross.", marks:8},
    {q:"Is Pahom responsible for his fate, or is he the Devil's victim? Discuss.", a:"<b>Victim:</b> the Devil hears the boast, plans his fall, and appears in the dream behind the men who tempted him.<br><b>Responsible:</b> nobody forces him. He chooses to leave, ignores the dream and walks on when he could turn back. The deal has no limit except his own self-control.<br><b>Judgement:</b> the Devil offers, Pahom accepts. As a parable, the story needs him to be responsible, otherwise there is no lesson.", marks:10}
  ]
},
/* ───────── Three Questions ───────── */
{
  id: "threeq", area: "Tolstoy 1903", title: "Three Questions",
  blurb: "The king, the hermit and the wounded man: plot, answers and the themes from your notebook.",
  source: "The five themes come from your notebook page. The plot follows the story itself.",
  notes: [
    ["In one line", "A king looks for the answers to three questions and finds them by <b>living them</b> without noticing."],
    ["The three questions", "1. What is the <b>right time</b> to act? 2. Who are the <b>most necessary people</b>? 3. What is the <b>most important thing</b> to do?"],
    ["The learned men", "The king offers a reward. Each adviser answers differently: make a timetable, trust a council, ask magicians; listen to councillors, priests, doctors or warriors; value science, war or worship. He agrees with <b>none</b> of them and pays no reward."],
    ["The hermit", "A wise old man who only receives <b>simple people</b>. The king puts on plain clothes, leaves his bodyguard behind and finds him digging, weak and out of breath. The hermit doesn't answer. The king takes the spade and <b>digs for him</b>."],
    ["The wounded man", "A bearded man runs out of the wood, bleeding. The king washes and <b>bandages his wound</b> again and again, gives him water, and falls asleep, tired, at the door."],
    ["Forgiveness", "In the morning the man asks for pardon. He was the king's <b>enemy</b> and had come to kill him, because the king had executed his brother and taken his property. The bodyguard had wounded him. Now he offers to serve the king. The king <b>forgives him</b>, sends his doctor and promises to return his property."],
    ["The answers", "The hermit says the king has already been answered. <b>The most important time is now</b>, the only time we have any power. <b>The most necessary person is the one you are with.</b> <b>The most important thing is to do that person good.</b>"],
    ["How the events prove it", "If he hadn't stayed to dig, he would have met his enemy on the road. If he hadn't bandaged the man, the man would have died without making peace. Each time, the <b>right moment was the one he was in</b>."],
    ["Themes from your notes", "Kindness and compassion · the search for <b>wisdom through actions</b> · the <b>person right in front of you</b> · <b>forgiveness</b> · the importance of the <b>present time</b>."],
    ["Symbols", "<b>The plain clothes</b>: he meets the hermit as a human being, not as a king. <b>Digging</b>: humble work that teaches more than talk. <b>The seeds</b> the hermit sows at the end: good actions that will grow. <b>The wound</b>: hatred that kindness can heal."],
    ["Compare with Pahom", "Both stories are moral tales with a spade in them. Pahom thinks about the <b>next</b> piece of land and uses people. The king learns to care about <b>now</b> and about the person beside him. One ends in a grave, the other in peace."]
  ],
  watch: ["Your notebook says “the personal right in front of you”. The word is <b>person</b>: the person right in front of you."],
  cards: [
    ["What are the king's three questions?", "The right time to act, the most necessary people, the most important thing to do."],
    ["What is wrong with the learned men's answers?", "They all disagree, and they are theories with no action behind them."],
    ["Why does the king wear simple clothes?", "The hermit only receives common people."],
    ["What does the king do instead of getting an answer?", "He digs the hermit's garden."],
    ["Who is the bearded man?", "An enemy who came to kill the king, out of revenge for his brother and his property."],
    ["Who wounded him?", "The king's bodyguard, who recognised him."],
    ["How do the king and his enemy make peace?", "The king saves his life. The man asks for pardon, and the king forgives him."],
    ["Answer 1: the most important time?", "Now, because it is the only time we have any power."],
    ["Answer 2: the most necessary person?", "The one you are with."],
    ["Answer 3: the most important thing?", "To do that person good."],
    ["Five themes from your notes?", "Kindness and compassion, wisdom through actions, the person in front of you, forgiveness, the present time."],
    ["What does digging symbolise?", "Humility and learning through action."]
  ],
  match: [["Right time", "Now"], ["Right person", "The one you are with"], ["Right action", "Doing good to them"], ["Hermit", "Teaches without answering"], ["Bearded man", "Enemy who becomes a friend"], ["Seeds", "Good actions that will grow"]],
  quiz: [
    {q:"What does the king promise to whoever answers him?", o:["A great reward","His throne","Freedom","Land"], a:0, why:"Many learned men come, but he agrees with none."},
    {q:"What is the hermit doing when the king arrives?", o:["Digging","Praying","Writing","Sleeping"], a:0, why:"He is weak, so the king takes over."},
    {q:"Why had the bearded man come?", o:["To take revenge on the king","To visit the hermit","To ask for work","To hide from robbers"], a:0, why:"The king had executed his brother and taken his property."},
    {q:"What saved the king from being attacked on the road?", o:["He stayed to help the hermit","He had his bodyguard with him","He changed his route","He was warned in a dream"], a:0, why:"Kindness kept him there at the right moment."},
    {q:"According to the hermit, the most important time is…", o:["now","the future","the past","the hour fixed by a timetable"], a:0, why:"It is the only time we have power over."},
    {q:"How does the king learn the answers?", o:["Through his own actions","From a book","From magicians","From the bodyguard"], a:0, why:"Your notes call this wisdom through actions."},
    {q:"Which theme does the pardon scene show best?", o:["Forgiveness","Ambition","The power of money","Loneliness"], a:0, why:"Both men let go of the past."},
    {q:"What do this king and Pahom have in common?", o:["Both stories teach through a simple moral tale","Both die at the end","Both want land","Both meet the Devil"], a:0, why:"The form is similar, the fates are opposite."}
  ],
  drills: [
    {order:true, title:"Put the story in order", intro:"Tap from first to last.", items:[["The king offers a reward for three answers",""],["The learned men disagree",""],["He visits the hermit in simple clothes",""],["He digs for the hermit",""],["A wounded man runs out of the wood",""],["He bandages the wound",""],["The man asks for pardon",""],["The hermit explains the answers",""]]},
    {title:"Which theme?", intro:"Use the themes from your notebook.", options:["Kindness","Wisdom through action","The person in front of you","Forgiveness","The present"], items:[["The king washes a stranger's wound","Kindness",""],["He learns by digging, not by asking","Wisdom through action",""],["Two enemies make peace","Forgiveness",""],["“Now” is the only time we have power","The present",""],["The most necessary man is the one you are with","The person in front of you",""],["He promises to give back the man's property","Forgiveness",""],["The theories of learned men fail, deeds succeed","Wisdom through action",""],["He helps the tired hermit without being asked","Kindness",""]]},
    {title:"Which Tolstoy story?", intro:"Land, or Three Questions?", options:["How Much Land","Three Questions"], items:[["A spade digs a grave","How Much Land",""],["A spade turns a garden bed","Three Questions",""],["Written in 1886","How Much Land",""],["Dated 1903 in your notes","Three Questions",""],["The hero wants more","How Much Land",""],["The hero wants wisdom","Three Questions",""],["An enemy becomes an ally","Three Questions",""],["A dream warns the hero","How Much Land",""]]}
  ],
  exam: [
    {q:"What are the king's three questions, and how does the story answer them?", a:"He wants to know the right time to act, the most necessary people and the most important thing to do. The learned men give theories that contradict each other. The story answers through events: by digging for the hermit he avoids an ambush, and by caring for the wounded man he turns an enemy into a friend. The hermit then explains: the most important time is now, the most necessary person is the one you are with, and the most important thing is to do that person good.", marks:8},
    {q:"Discuss the theme of wisdom through action in “Three Questions”.", a:"<b>Thesis:</b> Tolstoy suggests that wisdom comes from what we do, not from what we are told.<br><b>Point 1:</b> the experts speak well, but their answers cancel each other out.<br><b>Point 2:</b> the hermit stays silent, and the king learns by digging.<br><b>Point 3:</b> caring for the wounded man teaches him compassion and leads to peace.<br><b>Conclusion:</b> the hermit only names what the king has already lived.", marks:10},
    {q:"Compare Pahom and the king.", a:"<b>Alike:</b> both search for something they think will solve their problems, and both hold a spade at a key moment.<br><b>Different:</b> Pahom always looks to the next piece of land, loses his neighbours and ignores a warning. The king stops, helps the people in front of him and forgives.<br><b>Outcome:</b> Pahom's spade digs his grave, the king's spade saves his life.<br><b>Meaning:</b> wanting more leads to loss, doing good now leads to peace.", marks:10}
  ]
}
];

const COMP_CHAPTERS = [
/* ───────── Essay structure ───────── */
{
  id: "essay", area: "Structure", title: "Building an essay",
  blurb: "Introduction, body and conclusion, based on your Essay Writing handout.",
  notes: [
    ["The whole picture", "<b>Introduction</b>: asks a question and gives your answer, the thesis. <b>Body</b>: proves the thesis one point at a time. <b>Conclusion</b>: brings it together and says why it matters."],
    ["Introduction", "About <b>5 to 10%</b> of the essay. It moves from the general topic to your specific argument and shows <b>why the question is worth asking</b>."],
    ["1. Hook", "A clear, engaging first sentence about the topic. No clichés (“Since the beginning of time…”) and no huge generalisations."],
    ["2. Background", "Short context or definitions the reader needs to understand the question."],
    ["3. Thesis statement", "Your <b>central claim</b>: your answer to the essay question. One sentence, specific, and something a person could disagree with."],
    ["4. Roadmap", "A brief preview of your main points, also called <b>signposting</b>."],
    ["Body paragraphs", "<b>One main point each.</b> Start a new paragraph for a new point. The number of paragraphs depends on how many steps your argument needs, not on a fixed rule of three."],
    ["Topic sentence", "It does <b>two jobs</b>: it states the main idea of the paragraph, and it shows how the paragraph connects to the thesis."],
    ["Evidence", "What supports the claim: examples, quotations, paraphrases, data, results or primary sources."],
    ["Analysis", "The step most students forget. Tell the reader <b>what the evidence means</b> and how it supports the claim. Ask yourself: so what?"],
    ["Conclusion", "Three parts. <b>Restate the thesis</b> in new words. <b>Synthesise</b> the main points: show how they work together, don't just list them. <b>Broader significance</b>: why it matters beyond the essay."],
    ["Mini example", "<u>Topic sentence</u>: Rivers made city life possible. <u>Evidence</u>: In southern Mesopotamia, canals turned dry land into rich fields. <u>Analysis</u>: This surplus meant that some people could stop farming and become scribes or craftsmen, which is what separates a city from a village."]
  ],
  watch: ["The handout can look contradictory: it says you don't have to “hook” readers, then lists a hook as the first component. It means: <b>yes</b> to a clear opening sentence, <b>no</b> to dramatic promises and random surprising facts."],
  cards: [
    ["Four components of an introduction?", "Hook, background, thesis statement, roadmap."],
    ["How long should an introduction be?", "About 5 to 10% of the essay."],
    ["What is a thesis statement?", "The central claim: your specific answer to the essay question."],
    ["What makes a good hook?", "Clear and engaging, about the topic, with no cliché or broad generalisation."],
    ["What is signposting?", "Telling readers what is coming, for example with a roadmap."],
    ["Three elements of a strong paragraph?", "Topic sentence, evidence, analysis."],
    ["What two jobs does a topic sentence do?", "It states the paragraph's main idea and links it to the larger argument."],
    ["Evidence vs analysis?", "Evidence is the proof. Analysis explains what the proof means and how it supports the claim."],
    ["How many body paragraphs should you write?", "As many as your argument has steps, with one main point each."],
    ["Three parts of a conclusion?", "Restated thesis, synthesis of main points, broader significance."],
    ["What should you never do in a conclusion?", "Repeat the thesis word for word or start a new argument."]
  ],
  match: [["Hook", "Engaging opening sentence"], ["Background", "Context and definitions"], ["Thesis", "Your central claim"], ["Roadmap", "Preview of main points"], ["Topic sentence", "Main idea of a paragraph"], ["Analysis", "What the evidence means"], ["Synthesis", "Shows how the points work together"]],
  quiz: [
    {q:"Which is the best thesis?", o:["Rivers shaped early civilizations by creating surplus, states and beliefs","This essay is about rivers","Rivers are very important","What is a river?"], a:0, why:"It is specific, arguable, and previews the points."},
    {q:"What comes straight after evidence?", o:["Analysis","A new topic","The conclusion","Another hook"], a:0, why:"Evidence doesn't speak for itself."},
    {q:"Which hook should you avoid?", o:["Since the dawn of time, humans have always loved stories","Tolstoy's hero dies at the moment he wins","In 1861, millions of Russian serfs became free","One question ends Tolstoy's story: how much land?"], a:0, why:"It is a cliché and a broad generalisation."},
    {q:"A roadmap…", o:["previews the main points","defines difficult words","restates the thesis at the end","lists your sources"], a:0, why:"It is part of the introduction."},
    {q:"When do you start a new paragraph?", o:["When you move to a new point","Every five lines","After each quotation","When the page looks full"], a:0, why:"One paragraph, one main point."},
    {q:"The conclusion should…", o:["restate the thesis in new words","introduce new evidence","copy the introduction","end with a question you can't answer"], a:0, why:"Same idea, fresh wording."},
    {q:"“This matters because the same competition for land exists today.” This sentence gives…", o:["broader significance","background","a hook","a topic sentence"], a:0, why:"It answers “so what?”."},
    {q:"A 500-word essay needs an introduction of about…", o:["25 to 50 words","150 to 200 words","5 words","300 words"], a:0, why:"5 to 10%. In practice, many teachers accept a little more in short essays."}
  ],
  drills: [
    {title:"Name the part", intro:"Which part of the essay is this sentence?", options:["Hook","Background","Thesis","Topic sentence","Evidence","Analysis","Conclusion"], items:[["A man runs towards a hill to win land, and dies at the top.","Hook",""],["Serfdom ended in Russia in 1861, and many peasants wanted land of their own.","Background",""],["Tolstoy uses irony to show that greed destroys what it promises to protect.","Thesis",""],["The first sign of Pahom's decline is the way he treats his neighbours.","Topic sentence",""],["He fines them when their animals stray onto his fields.","Evidence",""],["This shows that ownership has turned him into the kind of person he once feared.","Analysis",""],["Overall, the story suggests that enough is a choice, not an amount.","Conclusion",""],["Pahom's dream shows him his own body.","Evidence",""],["In other words, he is warned and still chooses to go on.","Analysis",""]]},
    {order:true, title:"Build the essay", intro:"Tap the parts in the right order.", items:[["Hook",""],["Background",""],["Thesis statement",""],["Roadmap",""],["Topic sentence",""],["Evidence",""],["Analysis",""],["Restated thesis",""],["Broader significance",""]]}
  ],
  exam: [
    {q:"Write an introduction (4 to 5 sentences) on: “Is social media good for students?”", a:"Most students check their phones before they open a book. Social media has become part of university life, for friendship as well as for study groups and news. Whether it helps or harms learning is therefore a question that concerns every student. This essay argues that social media supports learning only when students control how they use it. It looks first at access to information, then at collaboration, and finally at distraction.<br><b>Check yours:</b> hook, background, thesis, roadmap.", marks:5},
    {q:"Turn this into a full paragraph: “Reading stories develops empathy.”", a:"Reading stories develops empathy because it lets us see through another person's eyes. <i>(topic sentence)</i> In “Three Questions”, for example, we follow a king who discovers that the stranger he saves is his enemy. <i>(evidence)</i> Because we share his surprise, we also understand why he chooses to forgive, a choice we might have rejected in real life. <i>(analysis)</i> Stories therefore let us practise understanding people before we have to do it ourselves. <i>(link to the thesis)</i>", marks:5}
  ]
},
/* ───────── Linkers ───────── */
{
  id: "linkers", area: "Language", title: "Transitions that work",
  blurb: "The right linking word for each job, from your handout.",
  notes: [
    ["What transitions do", "They show the reader <b>how two ideas connect</b>: inside a paragraph, between paragraphs, or between sections. Decide the relation first, then choose the word."],
    ["Comparison", "in the same way · similarly · likewise"],
    ["Contrast", "in contrast · yet · however · on the one hand… on the other hand"],
    ["Agreement, concession, disagreement", "<b>Concession</b> means you accept part of another view before you answer it: <i>admittedly, despite, nevertheless, nonetheless, still</i>. <b>Disagreement</b>: <i>on the contrary, however, actually</i>."],
    ["Cause and effect", "therefore · hence · consequently · thus · so. Check that there is a <b>real causal link</b>, not just two events in a row."],
    ["Explanation", "in other words · for example · for instance · in particular · that is · to illustrate"],
    ["Adding a point", "moreover · furthermore · in addition · also"],
    ["Conclusion", "in conclusion · as a result · ultimately · overall. A strong conclusion <b>doesn't need</b> these words. A sentence that connects the ideas is better than a label."],
    ["Punctuation", "<b>However, therefore, moreover, nevertheless</b> can't join two sentences with only a comma. Write: <i>He had land; however, he wanted more.</i> Or: <i>He had land. However, he wanted more.</i>"],
    ["Despite or although?", "<b>despite</b> + noun or -ing: <i>despite the warning</i>. <b>although</b> + full clause: <i>although he was warned</i>."]
  ],
  watch: ["The handout puts <b>moreover</b> with the words for explanation. Most grammars treat it as a word for <b>adding</b> a new point. Use <i>in other words</i> to explain and <i>moreover</i> to add."],
  cards: [
    ["Three transitions for cause and effect?", "Therefore, consequently, thus (also hence, so)."],
    ["Three transitions for examples?", "For example, for instance, to illustrate."],
    ["Which words show concession?", "Admittedly, nevertheless, nonetheless, despite, still."],
    ["“On the contrary” means…?", "The opposite is true. You are rejecting what was just said."],
    ["“On the contrary” vs “in contrast”?", "On the contrary rejects a claim. In contrast compares two different things."],
    ["“Moreover” does what?", "Adds another point in the same direction."],
    ["despite + ?", "A noun or -ing form: despite the rain, despite losing."],
    ["although + ?", "A full clause: although it was raining."],
    ["How do you punctuate “however” between two sentences?", "Full stop or semicolon before it, comma after it."],
    ["Do you need “In conclusion”?", "No. A sentence that connects your points is stronger."]
  ],
  match: [["therefore", "Result"], ["similarly", "Comparison"], ["for instance", "Example"], ["nevertheless", "Concession"], ["moreover", "Addition"], ["in contrast", "Difference"], ["ultimately", "Conclusion"]],
  quiz: [
    {q:"He was warned in a dream. ___, he went on.", o:["Nevertheless","Therefore","For example","Similarly"], a:0, why:"The second idea is unexpected after the first."},
    {q:"The land was dry. ___, farmers needed irrigation.", o:["Consequently","In contrast","On the contrary","Admittedly"], a:0, why:"A real cause and its effect."},
    {q:"Many symbols appear in the story, ___ the spade.", o:["for instance","however","thus","yet"], a:0, why:"The spade is an example."},
    {q:"Which sentence is correctly punctuated?", o:["He won the land; however, he died.","He won the land, however he died.","He won the land however, he died.","He won, the land however he died."], a:0, why:"Semicolon before, comma after."},
    {q:"___ the heat, he kept walking.", o:["Despite","Although","However","Because"], a:0, why:"“The heat” is a noun, so you need despite."},
    {q:"The Nile flooded regularly. ___, the Tigris was unpredictable.", o:["In contrast","Moreover","For example","As a result"], a:0, why:"Two different things compared."},
    {q:"Which pair belongs together?", o:["On the one hand / on the other hand","Firstly / however","Therefore / because of","Similarly / on the contrary"], a:0, why:"They introduce two sides of one question."},
    {q:"“___, online classes save time. Still, they isolate students.”", o:["Admittedly","Consequently","In other words","To illustrate"], a:0, why:"You concede a point before answering it."}
  ],
  drills: [
    {title:"What job does it do?", intro:"Sort the transition.", options:["Compare","Contrast","Cause / effect","Explain","Add","Concede"], items:[["similarly","Compare",""],["in the same way","Compare",""],["yet","Contrast",""],["on the other hand","Contrast",""],["hence","Cause / effect",""],["consequently","Cause / effect",""],["thus","Cause / effect",""],["that is","Explain",""],["in particular","Explain",""],["in other words","Explain",""],["furthermore","Add",""],["in addition","Add",""],["admittedly","Concede",""],["nonetheless","Concede",""]]},
    {type:true, title:"Fill the gap", intro:"Type one word that fits. The first letter is given.", items:[["He was tired. N___, he continued.","nevertheless|nonetheless","Unexpected result"],["It rained for weeks. T___, the river flooded.","therefore|thus","Cause and effect"],["D___ the warning, he went on.","despite","Followed by a noun"],["A___ he was warned, he went on.","although","Followed by a clause"],["Egypt had one river. S___, Mesopotamia depended on its rivers.","similarly","Comparison"],["The plan is cheap. M___, it is quick.","moreover","Adding a second advantage"],["He wanted more land; h___, he needed none.","however","Contrast, after a semicolon"]]}
  ],
  exam: [
    {q:"Link these ideas in three or four sentences: online learning is flexible / students feel isolated / group projects can help.", a:"Online learning is flexible, since students can study when it suits them. <b>However</b>, many feel isolated because they rarely meet. <b>For this reason</b>, teachers should include group projects. <b>In this way</b>, students keep their freedom without losing contact.", marks:4},
    {q:"Correct: “He had a lot of land, however he wanted more, despite he was rich.”", a:"“He had a lot of land; however, he wanted more, <b>although</b> he was rich.” Two errors: <i>however</i> needs a semicolon or full stop before it and a comma after it, and <i>despite</i> can't be followed by a full clause. “Despite being rich” is also correct.", marks:4}
  ]
},
/* ───────── Argumentative essay ───────── */
{
  id: "argessay", area: "Argument", title: "The argumentative essay",
  blurb: "Claim, arguments, evidence, the other side, and ethos, logos, pathos.",
  source: "Claim, arguments, evidence and ethos, logos, pathos come from your notebook, the structure from your handout. Counterarguments and fallacies are standard additions: check how much your teacher covered.",
  notes: [
    ["What it is", "You take a <b>position</b> on a question people disagree about, and you <b>prove</b> it with reasons and evidence, while answering the other side."],
    ["Claim, argument, evidence", "From your notebook. <b>Claim</b>: what you believe. <b>Argument</b>: the reason why. <b>Evidence</b>: the proof. <i>Phones should be banned in class (claim) because they break concentration (argument): students who keep their phone on the desk often stop listening when it lights up (evidence).</i>"],
    ["Kinds of evidence", "Examples, facts and statistics, expert opinion, historical cases, quotations. Your teacher's note says you can also use <b>other examples or a scientific fact</b>. In an exam, never invent a statistic: use an example you can defend."],
    ["Ethos", "Appeal to <b>trust</b>. You sound fair and well informed, and you use reliable sources."],
    ["Logos", "Appeal to <b>reason</b>: facts, logic, cause and effect. This should carry most of an academic essay."],
    ["Pathos", "Appeal to <b>emotion</b>: a short story, a vivid image. Use it lightly."],
    ["A debatable thesis", "Test it: could a reasonable person <b>disagree</b>? <i>Pollution is bad</i> fails. <i>Cities should close their centres to cars</i> passes. Useful frame: <b>Although</b> [other side], [your position] <b>because</b> [reason 1] and [reason 2]."],
    ["Thesis openings from class", "<i>This essay deals with…</i> and <i>This essay discusses…</i> announce the topic. In an <b>argumentative</b> essay, go one step further and take a side: <i>This essay argues that…</i>"],
    ["Counterargument and rebuttal", "<b>Counterargument</b>: the best point of the other side, presented fairly. <b>Rebuttal</b>: your answer to it. <i>Admittedly, phones can help with research. However, this is true only when the teacher plans it.</i>"],
    ["A plan that works", "1. <b>Introduction</b>: hook, background, thesis. 2. <b>Argument 1</b> + evidence. 3. <b>Argument 2</b> + evidence (your strongest). 4. <b>Counterargument + rebuttal</b>. 5. <b>Conclusion</b>: thesis in new words, synthesis, so what."],
    ["Mistakes in reasoning", "<b>Hasty generalisation</b>: one case proves everything. <b>Ad hominem</b>: attacking the person. <b>False dilemma</b>: only two choices. <b>Slippery slope</b>: one step leads to disaster. <b>Straw man</b>: twisting the other side to beat it easily."]
  ],
  watch: ["“Evidence” has no plural in English. Your notebook has “evidences”: write <b>evidence</b>, or <b>pieces of evidence</b>."],
  cards: [
    ["Claim vs argument vs evidence?", "Claim: what you believe. Argument: the reason why. Evidence: the proof."],
    ["What makes a thesis debatable?", "A reasonable person could disagree with it."],
    ["Ethos?", "Appeal to trust and credibility."],
    ["Logos?", "Appeal to reason: facts and logic."],
    ["Pathos?", "Appeal to emotion."],
    ["What is a counterargument?", "The best point of the opposing side, presented fairly."],
    ["What is a rebuttal?", "Your answer to the counterargument."],
    ["Useful thesis frame?", "Although [other side], [position] because [reason 1] and [reason 2]."],
    ["“This essay deals with…” or “This essay argues that…”?", "“Argues that” takes a position, so it is better for an argumentative essay."],
    ["What is a straw man?", "Misrepresenting the other side so it's easy to attack."],
    ["What is a hasty generalisation?", "Drawing a general conclusion from too few cases."],
    ["Plural of “evidence”?", "There isn't one. Say “pieces of evidence”."]
  ],
  match: [["Ethos", "Trust and credibility"], ["Logos", "Reason and facts"], ["Pathos", "Emotion"], ["Claim", "The position you defend"], ["Rebuttal", "Answer to the other side"], ["Ad hominem", "Attacking the person"], ["False dilemma", "Only two choices offered"]],
  quiz: [
    {q:"Which thesis is debatable?", o:["University attendance should be optional","Water boils at 100 degrees at sea level","Many students use phones","This essay is about attendance"], a:0, why:"Reasonable people disagree about it."},
    {q:"“As a nurse for twenty years, I have seen…” appeals to…", o:["ethos","logos","pathos","a fallacy"], a:0, why:"It builds credibility."},
    {q:"“Imagine a child who goes to bed hungry” appeals to…", o:["pathos","logos","ethos","evidence only"], a:0, why:"It aims at emotion."},
    {q:"Which sentence is a rebuttal?", o:["However, this advantage disappears when lessons are planned well","Admittedly, phones are useful","Phones were invented last century","This essay discusses phones"], a:0, why:"It answers the other side."},
    {q:"“You can't trust his view on diet, he is overweight” is…", o:["ad hominem","false dilemma","slippery slope","a valid argument"], a:0, why:"It attacks the person, not the idea."},
    {q:"“Either we ban cars or the planet dies” is a…", o:["false dilemma","straw man","statistic","concession"], a:0, why:"There are other options."},
    {q:"Why include a counterargument?", o:["It shows you considered the other side","It makes the essay longer","It replaces the conclusion","It is required in narratives"], a:0, why:"It makes you more credible and your case stronger."},
    {q:"Which is evidence?", o:["In southern Mesopotamia, canals made farming possible","Rivers are good","I believe rivers mattered","Therefore, rivers mattered"], a:0, why:"It is a concrete fact you can check."}
  ],
  drills: [
    {title:"Ethos, logos or pathos?", intro:"Which appeal is it?", options:["Ethos","Logos","Pathos"], items:[["Doctors from three hospitals agree on this","Ethos","Trusted sources"],["If prices rise, demand falls","Logos",""],["Think of your own grandmother alone at home","Pathos",""],["I have taught this subject for ten years","Ethos",""],["The survey compared two similar classes","Logos",""],["Their tears told us everything","Pathos",""],["Both cases had the same cause and the same result","Logos",""],["A letter from a father who lost his job","Pathos",""]]},
    {title:"Claim, argument or evidence?", intro:"Use the three words from your notebook.", options:["Claim","Argument","Evidence"], items:[["Public transport should be free for students","Claim",""],["because it would reduce absences","Argument",""],["In my class, three students miss Mondays because of bus fares","Evidence",""],["Museums should open at night","Claim",""],["since most people work during the day","Argument",""],["On open evenings, our museum had a queue at the door","Evidence",""],["Homework should be shorter","Claim",""],["as tired students learn less","Argument",""]]},
    {title:"Spot the fallacy", intro:"What is wrong with the reasoning?", options:["Hasty generalisation","Ad hominem","False dilemma","Slippery slope","Straw man"], items:[["My cousin failed online, so online courses don't work","Hasty generalisation",""],["Don't listen to her, she never even finished school","Ad hominem",""],["You are with us or against us","False dilemma",""],["If we allow one late essay, soon nobody will study","Slippery slope",""],["You want less homework? So you want students to learn nothing","Straw man",""],["Two tourists were rude, so tourists are rude","Hasty generalisation",""]]}
  ],
  exam: [
    {q:"Plan an argumentative essay: “Should university attendance be compulsory?”", a:"<b>Thesis:</b> Although regular classes help many students, attendance should not be compulsory, because adults should manage their own time and because presence doesn't guarantee learning.<br><b>Argument 1:</b> responsibility. Evidence: many students work or care for family.<br><b>Argument 2:</b> quality over presence. Evidence: a student on a phone in the last row is present but not learning.<br><b>Counterargument:</b> without rules, some students would disappear. <b>Rebuttal:</b> interesting classes and regular short tests bring them back better than a signature sheet.<br><b>Conclusion:</b> trust creates autonomy, which is what a university should teach.", marks:10},
    {q:"Write one paragraph with a claim, an argument, evidence and analysis on a topic you choose.", a:"Students should learn to cook at school <i>(claim)</i>, because cooking teaches skills they will use every day <i>(argument)</i>. Preparing one simple soup means reading instructions, measuring, planning time and working in a team <i>(evidence)</i>. These are the same abilities that teachers try to develop through projects, but here the result is immediate and useful <i>(analysis)</i>.", marks:6},
    {q:"Write a counterargument and a rebuttal for: “Children should not own smartphones.”", a:"<b>Admittedly</b>, a phone lets parents reach their child in an emergency, and this worry is legitimate. <b>However</b>, a basic phone that only makes calls solves this problem. The need to call home therefore doesn't justify giving a child the whole internet.", marks:4}
  ]
}
];

const SPEAK_CHAPTERS = [
{
  id: "informative", area: "To inform", title: "Informative speech",
  blurb: "Choose a focus, organise it, and help the audience understand and remember.",
  source: "I only had the topic names for Public Speaking, so this is standard course material. Check it against your lessons, especially the structure your teacher wants.",
  notes: [
    ["The goal", "To <b>teach</b> the audience something. You stay neutral: you explain, you don't try to change their opinion."],
    ["Four common types", "Speeches about <b>objects</b> (a person, place or thing), <b>processes</b> (how something works or is done), <b>events</b> (something that happened), <b>concepts</b> (an idea or belief)."],
    ["Purpose and central idea", "<b>General purpose</b>: to inform. <b>Specific purpose</b>: what exactly, in one sentence: <i>to inform my audience about three stages of making argan oil</i>. <b>Central idea</b>: the message they should remember."],
    ["Introduction", "1. <b>Get attention</b> (question, short story, surprising fact, image). 2. <b>Say the topic.</b> 3. <b>Show credibility</b>: why should they trust you? 4. <b>Connect</b>: why does it matter to them? 5. <b>Preview</b> the main points."],
    ["Body: 2 to 4 main points", "Choose one pattern. <b>Chronological</b>: time or steps. <b>Spatial</b>: place or direction. <b>Topical</b>: categories. <b>Causal</b>: causes and effects."],
    ["Signposts", "Listeners can't turn back the page, so tell them where you are: <i>First… That was the history. Now let's look at… To sum up this part…</i>"],
    ["Conclusion", "<b>Signal</b> the end, <b>review</b> the main points, and finish with a <b>memorable last line</b>. Returning to your opening story works well. Never end with “That's it”."],
    ["Delivery: voice", "Speak slower than feels natural. Change your <b>volume, pace and pitch</b>. Use <b>pauses</b> instead of “euh” and “um”."],
    ["Delivery: body", "Look at people in <b>different parts</b> of the room, stand still with both feet on the ground, use natural gestures. Speak from <b>keywords</b>, don't read."],
    ["Visual aids", "One idea per slide, big text, few words. Talk to the <b>audience</b>, not to the screen."],
    ["Nerves", "Normal. Rehearse out loud and time yourself, learn your first and last sentences, breathe out slowly before you start."]
  ],
  watch: [],
  cards: [
    ["Goal of an informative speech?", "To teach the audience something, without trying to change their opinion."],
    ["Four types of informative speech?", "Objects, processes, events, concepts."],
    ["General vs specific purpose?", "General: to inform. Specific: exactly what you want the audience to learn, in one sentence."],
    ["Five jobs of the introduction?", "Attention, topic, credibility, relevance to the audience, preview."],
    ["Four organisational patterns?", "Chronological, spatial, topical, causal."],
    ["Why do speeches need more signposts than essays?", "Listeners can't go back and reread."],
    ["Three jobs of the conclusion?", "Signal the end, review the points, close memorably."],
    ["How many main points?", "Two to four."],
    ["What should you have in your hand?", "Keywords, not a full text."],
    ["What replaces “um”?", "A silent pause."]
  ],
  match: [["Chronological", "Order of time or steps"], ["Spatial", "Order of place"], ["Topical", "Categories"], ["Causal", "Causes and effects"], ["Preview", "Announces the main points"], ["Signpost", "Tells listeners where you are"]],
  quiz: [
    {q:"Which topic suits an informative speech?", o:["How Moroccan mint tea is prepared","Why everyone must stop drinking tea","Vote for our club","Tea is better than coffee"], a:0, why:"It explains. The others try to persuade."},
    {q:"“From the kitchen, to the hall, to the garden” follows which pattern?", o:["Spatial","Chronological","Causal","Topical"], a:0, why:"It moves through space."},
    {q:"A speech on three types of dance uses which pattern?", o:["Topical","Spatial","Causal","Chronological"], a:0, why:"It is organised by category."},
    {q:"Which is a signpost?", o:["Now that we've seen the causes, let's turn to the effects","Good morning","Thank you","I am nervous"], a:0, why:"It guides the listener from one part to the next."},
    {q:"The best last line…", o:["leaves the audience with a clear image or idea","says “That's all”","introduces a new point","apologises"], a:0, why:"People remember the end."},
    {q:"You forget a word. What should you do?", o:["Pause, then continue with your next keyword","Apologise for a minute","Start again","Read the whole text"], a:0, why:"Pauses look calm. Most people won't notice."},
    {q:"Which is a specific purpose?", o:["To inform my audience about three stages of making argan oil","To inform","Argan oil","Argan oil is wonderful"], a:0, why:"It is precise and limited."},
    {q:"Speaking from keywords helps because…", o:["you keep eye contact and sound natural","it is faster to write","teachers prefer short notes","you can improvise the topic"], a:0, why:"Reading breaks contact with the audience."}
  ],
  drills: [
    {title:"Inform or persuade?", intro:"What is the purpose of this speech?", options:["Inform","Persuade"], items:[["The life of a honeybee","Inform",""],["Why our campus needs a library open at night","Persuade",""],["How earthquakes happen","Inform",""],["Everyone should learn first aid","Persuade",""],["The history of the Amazigh alphabet","Inform",""],["Three reasons to stop using plastic bags","Persuade",""],["What is Ramadan? An introduction for visitors","Inform",""]]},
    {order:true, title:"Order the speech", intro:"Tap the parts in the order you would say them.", items:[["Attention getter",""],["Topic and credibility",""],["Preview of main points",""],["Main point 1",""],["Transition",""],["Main point 2",""],["Review of main points",""],["Memorable last line",""]]},
    {title:"Which pattern?", intro:"How is the body organised?", options:["Chronological","Spatial","Topical","Causal"], items:[["Steps of making pottery","Chronological",""],["The rooms of a riad","Spatial",""],["Three kinds of renewable energy","Topical",""],["Why rivers flood and what follows","Causal",""],["The life of Ibn Battuta","Chronological",""],["The regions of Morocco from north to south","Spatial",""],["Causes of stress and its effects","Causal",""],["Types of headache","Topical",""]]}
  ],
  exam: [
    {q:"Write the outline of a 3-minute informative speech on a topic you know well.", a:"<b>Example: making mint tea.</b><br><b>Attention:</b> “How many glasses of tea did you drink this week?”<br><b>Topic and credibility:</b> “I learned to make it from my grandmother.”<br><b>Preview:</b> ingredients, method, meaning.<br><b>1. Ingredients:</b> green tea, fresh mint, sugar. <i>Now that we have everything, let's make it.</i><br><b>2. Method:</b> rinse the tea, boil, add mint and sugar, pour from high. <i>But tea is more than a recipe.</i><br><b>3. Meaning:</b> welcome and hospitality.<br><b>Review and last line:</b> “So next time someone pours you a glass, remember: they are saying welcome.”", marks:10},
    {q:"Explain three delivery techniques and why they matter.", a:"<b>Eye contact:</b> it makes listeners feel addressed and shows you if they follow. <b>Pauses:</b> they give people time to think and replace filler words. <b>Vocal variety:</b> changing pace and volume shows what matters and keeps attention. All three make a speech easier to follow, because listeners can't reread it.", marks:6}
  ]
},
{
  id: "argspeech", area: "To convince", title: "Argumentative speech",
  blurb: "Take a position out loud: claims, proof, the other side, and a call to action.",
  source: "I only had the topic names for Public Speaking, so this is standard course material. Check it against your lessons.",
  notes: [
    ["The goal", "To <b>convince</b> the audience to accept your position, or to act. You take a side and defend it."],
    ["Three kinds of question", "<b>Fact</b>: is it true? (<i>Social media reduces sleep.</i>) <b>Value</b>: is it good or right? (<i>Zoos are cruel.</i>) <b>Policy</b>: what should we do? (<i>Our university should ban plastic cups.</i>) Policy claims usually contain <b>should</b>."],
    ["A complete argument", "<b>Claim</b>: what you want them to accept. <b>Evidence</b>: the facts behind it. <b>Warrant</b>: the link that explains why the evidence supports the claim. The warrant is often left out, and that's where arguments break."],
    ["Ethos, logos, pathos", "The same three appeals as in the essay. In a speech, <b>ethos</b> also comes from your voice and posture, and <b>pathos</b> is stronger because people can see you."],
    ["Monroe's motivated sequence", "Five steps for a speech that asks for action. 1. <b>Attention</b>. 2. <b>Need</b>: there's a problem. 3. <b>Satisfaction</b>: here's the solution. 4. <b>Visualisation</b>: imagine life with it, or without it. 5. <b>Action</b>: do this now."],
    ["Problem, cause, solution", "A simpler structure: show the problem, explain where it comes from, propose what would fix it."],
    ["Answer the other side", "<i>You may be thinking that this costs too much. In fact…</i> If you ignore the objection in people's heads, they stop listening."],
    ["Rhetorical tools", "<b>Rule of three</b>: cheaper, cleaner, quicker. <b>Repetition</b> of a key phrase. <b>Rhetorical question</b>: who pays for this? <b>Contrast</b>: not tomorrow, today."],
    ["Call to action", "Make it <b>specific and possible</b>. Weak: <i>we should all care more</i>. Strong: <i>bring your own cup on Monday</i>."],
    ["Speech vs essay", "Shorter sentences, more repetition, direct <i>you</i> and <i>we</i>, one memorable example rather than five small ones."]
  ],
  watch: [],
  cards: [
    ["Informative vs argumentative speech?", "Informative explains and stays neutral. Argumentative takes a side and tries to convince."],
    ["Questions of fact, value and policy?", "Is it true? Is it right? What should we do?"],
    ["What is a warrant?", "The link that explains why the evidence supports the claim."],
    ["Five steps of Monroe's motivated sequence?", "Attention, need, satisfaction, visualisation, action."],
    ["What makes a good call to action?", "It is specific and possible: one clear thing to do."],
    ["Why mention the other side?", "Listeners already have the objection in mind. Answering it keeps their trust."],
    ["What is the rule of three?", "Grouping ideas in threes so they are easy to remember."],
    ["How is speech language different from essay language?", "Shorter sentences, more repetition, direct address, fewer and bigger examples."],
    ["Which word often signals a policy claim?", "Should."]
  ],
  match: [["Fact", "Is it true?"], ["Value", "Is it right?"], ["Policy", "What should we do?"], ["Warrant", "Links evidence to claim"], ["Need", "Shows the problem"], ["Satisfaction", "Gives the solution"], ["Action", "Tells them what to do"]],
  quiz: [
    {q:"“Our faculty should open on Saturdays” is a claim of…", o:["policy","fact","value","definition"], a:0, why:"It proposes an action."},
    {q:"“Homework is unfair” is a claim of…", o:["value","policy","fact","cause"], a:0, why:"It judges whether something is right."},
    {q:"In Monroe's sequence, what follows Need?", o:["Satisfaction","Action","Attention","Visualisation"], a:0, why:"After the problem comes the solution."},
    {q:"“Picture this street without rubbish” belongs to…", o:["visualisation","need","action","attention only"], a:0, why:"It lets the audience see the result."},
    {q:"Which call to action is strongest?", o:["Sign the list at the door today","Let's all be better people","Think about it","Something should be done"], a:0, why:"It is specific and can be done now."},
    {q:"“Cleaner, cheaper, quicker” uses…", o:["the rule of three","a warrant","a counterargument","irony"], a:0, why:"Three items are easy to remember."},
    {q:"The warrant answers which question?", o:["Why does this evidence support the claim?","Who is speaking?","When did it happen?","What is the title?"], a:0, why:"It connects the two."},
    {q:"A listener thinks: “This costs too much.” You should…", o:["raise the objection yourself and answer it","ignore it","say that money is boring","end the speech"], a:0, why:"You gain trust by facing it."}
  ],
  drills: [
    {title:"Fact, value or policy?", intro:"What kind of claim is it?", options:["Fact","Value","Policy"], items:[["The city should plant more trees","Policy",""],["Trees lower the temperature of streets","Fact",""],["Cutting old trees is wrong","Value",""],["Classes should start at nine","Policy",""],["Teenagers need more sleep than adults","Fact",""],["Reading is better than watching films","Value",""],["Phones should stay outside exam rooms","Policy",""],["Honesty matters more than success","Value",""]]},
    {order:true, title:"Monroe's motivated sequence", intro:"Tap the five steps in order.", items:[["Attention","make them listen"],["Need","show the problem"],["Satisfaction","give the solution"],["Visualisation","let them see the result"],["Action","tell them what to do"]]},
    {title:"Which step of Monroe?", intro:"Topic: plastic cups on campus.", options:["Attention","Need","Satisfaction","Visualisation","Action"], items:[["Holds up a bag of cups: “This is one morning.”","Attention",""],["“They end up in the grass, and nobody collects them.”","Need",""],["“The cafeteria can give a small discount for your own cup.”","Satisfaction",""],["“Imagine sitting on clean grass in spring.”","Visualisation",""],["“On Monday, bring your own cup.”","Action",""],["“How many cups did you use this week?”","Attention",""]]}
  ],
  exam: [
    {q:"Outline a 3-minute speech with Monroe's motivated sequence: “Students should volunteer once a month.”", a:"<b>Attention:</b> “When did a stranger last help you for nothing?”<br><b>Need:</b> local associations lack hands, and many students feel alone.<br><b>Satisfaction:</b> two hours a month, organised by the student club.<br><b>Visualisation:</b> “Imagine fifty of us at the children's hospital, each reading one story.”<br><b>Objection:</b> “You may think you have no time. It is two hours out of a whole month.”<br><b>Action:</b> “Put your name on the list by the door before you leave.”", marks:10},
    {q:"Compare an informative and an argumentative speech.", a:"<b>Goal:</b> one explains, the other convinces. <b>Position:</b> neutral vs taking a side. <b>Structure:</b> chronological, spatial or topical vs problem and solution or Monroe's sequence. <b>Evidence:</b> facts that clarify vs proof that supports a claim, with an answer to the other side. <b>Ending:</b> a summary and a last image vs a call to action. <b>Same in both:</b> attention getter, preview, signposts and good delivery.", marks:8}
  ]
}
];
