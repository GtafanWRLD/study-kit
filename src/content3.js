const FR_CHAPTERS = [
/* ───────── Émotions ───────── */
{
  id: "emotions", area: "Vocabulaire", title: "L'équilibre intérieur",
  blurb: "Les quatre thèmes du cours : contentement, estime de soi, confiance en soi, liberté interne.",
  source: "D'après les photos des diapositives. Le bas de la diapositive « Le contentement » est coupé : il manque peut-être un ou deux mots.",
  notes: [
    ["L'idée du cours", "Une même émotion peut être <b>équilibrée</b> ou <b>perturbée</b>. Trop ou pas assez : dans les deux cas, on perd l'équilibre. <i>(The same emotion can be healthy or out of balance.)</i>"],
    ["Les quatre signes", "<b>+</b> positif équilibré : la qualité saine.<br><b>++</b> positif perturbé : la qualité devient excessive.<br><b>−</b> négatif équilibré : la retenue, les limites, la mesure.<br><b>−−</b> négatif perturbé : la souffrance ou la destruction."],
    ["1. Le contentement", "<b>+</b> calme, sérénité, patience, bienveillance, simplicité.<br><b>++</b> s'oublier pour rendre l'autre heureux, quête excessive d'affection, attente de gratitude.<br><b>−</b> tenir parole, engagement clair, respect de soi et de l'autre, compromis avec auto-respect.<br><b>−−</b> colère, rancune, insatisfaction chronique, vide intérieur, ruminations."],
    ["2. L'estime de soi", "Ici les colonnes changent : <b>envers soi</b> ou <b>envers autrui</b>.<br><b>+</b> envers soi : dignité, fierté mesurée, persévérance, autonomie.<br><b>++</b> envers autrui : respect, empathie, équité, gratitude, altruisme.<br><b>−</b> envers soi : doute, honte, sentiment d'infériorité, peur de l'échec, perfectionnisme rigide.<br><b>−−</b> envers autrui : mépris, arrogance, intolérance, manipulation, sarcasme."],
    ["3. La confiance en soi", "<b>+</b> courage, compétence, enthousiasme, assertivité, capacité à encaisser l'échec.<br><b>++</b> vouloir impressionner, auto-admiration, besoin d'être envié, culture du paraître.<br><b>−</b> accepter ses limites, apprendre après un revers, préférer la qualité à la notoriété, se remettre en question.<br><b>−−</b> victimisation, hyper-comparaison, snobisme, frustration, fuite dans le déni."],
    ["4. La liberté interne", "<b>+</b> goût de l'essai, nouveauté, joie, créativité, humour.<br><b>++</b> fuite dans l'imaginaire, rêve éveillé, évitement du réel, absence de limites.<br><b>−</b> persévérance, constance dans l'effort, espoir, ambition, poursuite d'un objectif.<br><b>−−</b> peur, anxiété, dépendance au soutien, rumination sur le passé, vision limitée."],
    ["Mots à connaître", "<b>la bienveillance</b> : kindness · <b>la quiétude</b> : calm · <b>la rancune</b> : grudge · <b>le mépris</b> : contempt · <b>un revers</b> : setback · <b>l'épanouissement</b> : fulfilment · <b>autrui</b> : other people · <b>susciter</b> : to arouse · <b>surmonter</b> : to overcome · <b>la retenue</b> : restraint"],
    ["Confiance ou estime ?", "<b>L'estime de soi</b> : la <b>valeur</b> que je me donne (<i>je mérite le respect</i>). <b>La confiance en soi</b> : ma <b>capacité à agir</b> (<i>je peux le faire</i>)."],
    ["Pour l'examen", "Le sujet demande comment se manifestent <b>l'équilibre et le déséquilibre</b>. Choisis deux thèmes, donne un signe d'équilibre et un signe de déséquilibre pour chacun, puis un exemple concret."]
  ],
  watch: [
    "Attention aux signes : dans les thèmes 1, 3 et 4, <b>++</b> veut dire « trop », donc un <b>déséquilibre</b>. Dans « L'estime de soi », <b>++</b> veut dire « positif envers autrui », donc une <b>qualité</b>. Lis toujours le titre de la colonne.",
    "« Négatif équilibré (−) » ne veut pas dire mauvais. Cette colonne contient des qualités de retenue, comme accepter ses limites."
  ],
  cards: [
    ["Les quatre thèmes du cours ?", "Le contentement, l'estime de soi, la confiance en soi, la liberté interne."],
    ["Que veut dire « positif perturbé » ?", "Une qualité devenue excessive, par exemple s'oublier pour plaire à l'autre."],
    ["Que veut dire « négatif équilibré » ?", "La retenue saine : poser des limites, tenir parole, accepter ses limites."],
    ["Estime de soi ou confiance en soi ?", "Estime : la valeur que je me donne. Confiance : ma capacité à agir."],
    ["Trois signes d'un contentement équilibré ?", "Le calme, la patience, la bienveillance."],
    ["Trois signes d'un contentement perturbé (−−) ?", "La colère, la rancune, l'insatisfaction chronique."],
    ["Comment se montre le manque d'estime envers soi ?", "Le doute, la honte, la peur de l'échec, le sentiment d'infériorité."],
    ["Comment se montre le mépris envers autrui ?", "L'arrogance, l'intolérance, le sarcasme, la manipulation."],
    ["Une confiance excessive, c'est quoi ?", "Vouloir impressionner, s'admirer, dépendre du regard des autres."],
    ["La liberté interne équilibrée ?", "Le goût de l'essai, la créativité, la joie, l'humour."],
    ["La liberté interne excessive (++) ?", "La fuite dans l'imaginaire, l'évitement du réel, l'absence de limites."],
    ["« Autrui », ça veut dire… ?", "Les autres, other people. Ce mot est toujours singulier et sans article."],
    ["« Susciter » ?", "Faire naître : susciter une émotion (to arouse)."],
    ["« Surmonter un obstacle » ?", "Le vaincre, le dépasser (to overcome)."]
  ],
  match: [["la rancune", "grudge"], ["le mépris", "contempt"], ["la bienveillance", "kindness"], ["un revers", "setback"], ["autrui", "other people"], ["surmonter", "to overcome"], ["susciter", "to arouse"], ["la retenue", "restraint"]],
  quiz: [
    {q:"« Je veux que l'autre soit satisfait, même si je m'oublie. » C'est un contentement…", o:["positif perturbé (++)","positif équilibré (+)","négatif équilibré (−)","négatif perturbé (−−)"], a:0, why:"La gentillesse devient excessive : on s'efface."},
    {q:"Accepter ses limites et apprendre après un échec, c'est une confiance…", o:["négative équilibrée (−)","négative perturbée (−−)","positive perturbée (++)","absente"], a:0, why:"C'est la retenue saine."},
    {q:"Quel mot va avec « mépris envers autrui » ?", o:["arrogance","sérénité","altruisme","patience"], a:0, why:"Les autres mots sont des qualités."},
    {q:"L'estime de soi, c'est surtout…", o:["la valeur que je me donne","la capacité à courir vite","l'opinion du professeur","l'absence d'émotions"], a:0, why:"La confiance en soi concerne plutôt l'action."},
    {q:"« Rumination sur le passé » appartient à la liberté interne…", o:["perturbée (−−)","équilibrée (+)","équilibrée (−)","excessive (++)"], a:0, why:"La peur et le passé empêchent d'essayer."},
    {q:"Le contraire de « rancune » est…", o:["le pardon","la colère","le doute","la honte"], a:0, why:"La rancune, c'est garder de la colère contre quelqu'un."},
    {q:"« Hyper-comparaison » veut dire…", o:["se comparer sans cesse aux autres","aimer les différences","comparer les prix","réussir toujours"], a:0, why:"C'est un signe de confiance perturbée."},
    {q:"Que signifie « rêve éveillé » dans le cours ?", o:["une fuite hors du réel","un bon sommeil","un projet précis","un souvenir d'enfance"], a:0, why:"C'est la liberté interne excessive."},
    {q:"Dans « L'estime de soi », le signe ++ indique…", o:["des qualités envers autrui","un excès","un danger","une tristesse"], a:0, why:"C'est l'exception : ici ++ veut dire positif envers les autres."}
  ],
  drills: [
    {title:"Équilibre ou déséquilibre ?", intro:"Cette attitude est-elle saine ?", options:["Équilibre","Déséquilibre"], items:[["tenir sa parole","Équilibre",""],["la rancune","Déséquilibre",""],["s'oublier pour plaire","Déséquilibre","Positif, mais excessif"],["la persévérance","Équilibre",""],["le besoin d'être envié","Déséquilibre",""],["accepter ses limites","Équilibre","Négatif équilibré"],["la fuite dans l'imaginaire","Déséquilibre",""],["la fierté mesurée","Équilibre",""],["le perfectionnisme rigide","Déséquilibre",""],["le goût de l'essai","Équilibre",""],["la dépendance au regard des autres","Déséquilibre",""],["la remise en question","Équilibre",""]]},
    {title:"Quel thème ?", intro:"À quel thème du cours appartient cette expression ?", options:["Contentement","Estime de soi","Confiance en soi","Liberté interne"], items:[["sérénité et paix intérieure","Contentement",""],["« ce n'est jamais assez »","Contentement","−−"],["sens de la valeur personnelle","Estime de soi",""],["sentiment d'infériorité","Estime de soi","−"],["capacité à résoudre des problèmes","Confiance en soi",""],["« personne ne peut me faire ça »","Confiance en soi","−−"],["vouloir impressionner","Confiance en soi","++"],["créativité et nouveauté","Liberté interne",""],["évitement du réel","Liberté interne","++"],["crainte des problèmes futurs","Liberté interne","−−"],["respect et équité envers l'autre","Estime de soi","++"]]},
    {title:"Quel signe ? La confiance en soi", intro:"Classe chaque expression.", options:["+","++","−","−−"], items:[["courage et enthousiasme","+",""],["auto-admiration","++",""],["ajuster ses aspirations","−",""],["victimisation","−−",""],["communication directe","+",""],["culture du paraître","++",""],["préférer la qualité à la notoriété","−",""],["fuite dans le déni","−−",""],["besoin d'admiration","++",""],["encaisser l'échec sans s'effondrer","−",""]]}
  ],
  exam: [
    {q:"Expliquez la différence entre l'estime de soi et la confiance en soi, avec un exemple.", a:"L'estime de soi est la valeur qu'une personne se reconnaît. La confiance en soi est la certitude de pouvoir agir et réussir. Par exemple, une étudiante peut avoir confiance en ses capacités en anglais, mais penser qu'elle ne mérite pas d'être félicitée : elle a confiance en elle, mais son estime est fragile.", marks:3},
    {q:"Pourquoi une qualité peut-elle devenir un déséquilibre ? Donnez deux exemples du cours.", a:"Une qualité devient un déséquilibre quand elle est excessive. La générosité est saine, mais si l'on s'oublie pour satisfaire les autres, on perd le respect de soi. De même, la confiance est utile, mais si l'on cherche toujours à impressionner, on dépend du regard des autres. L'équilibre demande donc de la mesure.", marks:3}
  ]
},
/* ───────── Classes et fonctions ───────── */
{
  id: "classes", area: "Grammaire", title: "Classes et fonctions",
  blurb: "La nature d'un mot et son rôle dans la phrase : la partie II de l'examen.",
  source: "Ta liste de grammaire n'est pas arrivée avec les messages. Ce chapitre suit donc les questions de l'examen de S3. Envoie la liste s'il manque quelque chose.",
  notes: [
    ["Deux questions différentes", "<b>La classe</b> (ou nature) : <b>qu'est-ce que c'est ?</b> Un nom, un verbe, un groupe nominal… <b>La fonction</b> : <b>que fait-il dans la phrase ?</b> Sujet, COD, attribut… La classe ne change presque pas. La fonction change selon la phrase."],
    ["Classes variables", "<b>Nom</b> (étudiant) · <b>déterminant</b> (un, ses, cette) · <b>adjectif</b> (équilibré) · <b>pronom</b> (il, lui, qui) · <b>verbe</b> (analyser)."],
    ["Classes invariables", "<b>Adverbe</b> (calmement) · <b>préposition</b> (avec, à, de) · <b>conjonction de coordination</b> (mais, ou, et, donc, or, ni, car) · <b>conjonction de subordination</b> (que, quand, parce que)."],
    ["Les groupes", "<b>Groupe nominal (GN)</b> : déterminant + nom (+ adjectif) : <i>un étudiant équilibré</i>. <b>Groupe prépositionnel (GP)</b> : préposition + groupe : <i>avec persévérance</i>. <b>Groupe verbal</b>, <b>groupe adjectival</b>."],
    ["Sujet", "Question : <b>qui est-ce qui ?</b> ou <b>qu'est-ce qui ?</b> + verbe. <i><u>Nina</u> lit.</i> Astuce : <i>C'est Nina qui lit.</i>"],
    ["COD", "Question : verbe + <b>qui ?</b> ou <b>quoi ?</b> <i>Elle lit <u>un roman</u>.</i> Sans préposition. On peut le remplacer par <i>le, la, les</i>."],
    ["COI", "Question : verbe + <b>à qui ? à quoi ? de qui ? de quoi ?</b> <i>Elle parle <u>à son amie</u>.</i> On peut le remplacer par <i>lui, leur, en, y</i>."],
    ["Attribut du sujet", "Après un <b>verbe d'état</b> : être, paraître, sembler, devenir, demeurer, rester, avoir l'air. Il donne une qualité au <b>sujet</b>. <i>Elle semble <u>fatiguée</u>.</i>"],
    ["Compléments circonstanciels", "<b>Temps</b> (quand ?) · <b>lieu</b> (où ?) · <b>manière</b> (comment ?) · <b>cause</b> (pourquoi ?) · <b>but</b> (dans quel but ?) · <b>moyen</b> (avec quoi ?). Souvent, on peut les déplacer ou les supprimer."],
    ["Épithète ou attribut ?", "<b>Épithète</b> : à côté du nom, sans verbe : <i>un étudiant <u>calme</u></i>. <b>Attribut</b> : après un verbe d'état : <i>l'étudiant est <u>calme</u></i>."],
    ["La méthode à l'examen", "1. Trouve le <b>verbe</b>. 2. Pose la bonne question. 3. Écris <b>deux réponses</b> : d'abord la classe, puis la fonction. Pour un groupe, la classe est « groupe nominal » ou « groupe prépositionnel », pas « nom »."]
  ],
  watch: ["Après <i>sembler</i> ou <i>être</i>, il n'y a <b>jamais</b> de COD. C'est un <b>attribut du sujet</b>. C'est l'erreur la plus fréquente."],
  cards: [
    ["Classe ou fonction : quelle question ?", "Classe : qu'est-ce que c'est ? Fonction : que fait-il dans la phrase ?"],
    ["Comment trouver le sujet ?", "Qui est-ce qui ? ou qu'est-ce qui ? + verbe. C'est … qui."],
    ["Comment trouver le COD ?", "Verbe + qui ? ou quoi ? Sans préposition."],
    ["Comment trouver le COI ?", "Verbe + à qui, à quoi, de qui, de quoi ?"],
    ["Qu'est-ce qu'un attribut du sujet ?", "Un mot qui donne une qualité au sujet après un verbe d'état."],
    ["Cite cinq verbes d'état.", "Être, paraître, sembler, devenir, rester (aussi demeurer, avoir l'air)."],
    ["Épithète ou attribut : « une idée claire » ?", "Épithète : l'adjectif est à côté du nom, sans verbe."],
    ["Classe de « avec patience » ?", "Groupe prépositionnel."],
    ["Fonction de « avec patience » dans « Elle attend avec patience » ?", "Complément circonstanciel de manière."],
    ["Les sept conjonctions de coordination ?", "Mais, ou, et, donc, or, ni, car."],
    ["Classe de « ses » dans « ses amis » ?", "Déterminant possessif."],
    ["Classe et fonction de « lui » dans « Je lui parle » ?", "Pronom personnel, COI."]
  ],
  match: [["Sujet", "Qui est-ce qui ?"], ["COD", "Verbe + quoi ?"], ["COI", "Verbe + à qui ?"], ["CC de lieu", "Où ?"], ["CC de manière", "Comment ?"], ["CC de temps", "Quand ?"], ["Attribut", "Après un verbe d'état"]],
  quiz: [
    {q:"« Le professeur corrige <b>les copies</b>. » Fonction ?", o:["COD","COI","Sujet","Attribut du sujet"], a:0, why:"Il corrige quoi ? Les copies."},
    {q:"« Cette histoire paraît <b>simple</b>. » Fonction ?", o:["Attribut du sujet","COD","Épithète","CC de manière"], a:0, why:"« Paraître » est un verbe d'état."},
    {q:"« Elle répond <b>à la question</b>. » Fonction ?", o:["COI","COD","CC de lieu","Sujet"], a:0, why:"Elle répond à quoi ?"},
    {q:"« <b>Le soir</b>, nous révisons. » Fonction ?", o:["CC de temps","Sujet","COD","CC de lieu"], a:0, why:"Quand ? Le soir. Le sujet est « nous »."},
    {q:"Classe de « calmement » ?", o:["Adverbe","Adjectif","Nom","Préposition"], a:0, why:"Il est invariable et modifie le verbe."},
    {q:"Classe de « une grande décision » ?", o:["Groupe nominal","Groupe prépositionnel","Nom","Adjectif"], a:0, why:"Déterminant + adjectif + nom."},
    {q:"« Un étudiant <b>sérieux</b> réussit. » Fonction de l'adjectif ?", o:["Épithète du nom","Attribut du sujet","COD","CC de manière"], a:0, why:"Il est collé au nom, sans verbe d'état."},
    {q:"« Dans le couloir attendent <b>les étudiants</b>. » Fonction ?", o:["Sujet","COD","CC de lieu","COI"], a:0, why:"Qui est-ce qui attend ? Le sujet est inversé."},
    {q:"« Il tremble <b>de peur</b>. » Fonction ?", o:["CC de cause","CC de lieu","COD","Attribut"], a:0, why:"Pourquoi tremble-t-il ? À cause de la peur."}
  ],
  drills: [
    {title:"Quelle fonction ?", intro:"Donne la fonction du groupe en gras.", options:["Sujet","COD","COI","Attribut du sujet","CC de temps","CC de lieu","CC de manière"], items:[["<b>Les émotions</b> influencent nos choix.","Sujet",""],["Elle exprime <b>ses besoins</b>.","COD",""],["Il reste <b>calme</b>.","Attribut du sujet",""],["Nous pensons <b>à l'avenir</b>.","COI",""],["Elle travaille <b>avec courage</b>.","CC de manière",""],["Ils révisent <b>à la bibliothèque</b>.","CC de lieu",""],["<b>Chaque matin</b>, elle marche.","CC de temps",""],["Tu parles <b>à ta sœur</b>.","COI",""],["Cette solution devient <b>nécessaire</b>.","Attribut du sujet",""],["J'ai perdu <b>ma motivation</b>.","COD",""],["Demain partira <b>le dernier groupe</b>.","Sujet","Sujet inversé"],["Il a parlé <b>sans colère</b>.","CC de manière",""]]},
    {title:"Quelle classe ?", intro:"Donne la classe grammaticale.", options:["Nom","Déterminant","Adjectif","Pronom","Verbe","Adverbe","Préposition","Conjonction"], items:[["<b>cette</b> attitude","Déterminant",""],["une <b>attitude</b> saine","Nom",""],["une attitude <b>saine</b>","Adjectif",""],["<b>elle</b> progresse","Pronom",""],["elle <b>progresse</b>","Verbe",""],["elle progresse <b>lentement</b>","Adverbe",""],["<b>sans</b> peur","Préposition",""],["calme <b>mais</b> ferme","Conjonction",""],["<b>leurs</b> projets","Déterminant",""],["je <b>les</b> vois","Pronom","Devant un verbe, « les » est un pronom"],["<b>parce que</b> j'ai peur","Conjonction",""]]},
    {title:"Épithète ou attribut ?", intro:"L'adjectif est-il collé au nom ou après un verbe d'état ?", options:["Épithète","Attribut"], items:[["une décision <b>difficile</b>","Épithète",""],["La décision est <b>difficile</b>.","Attribut",""],["Il semble <b>inquiet</b>.","Attribut",""],["un regard <b>inquiet</b>","Épithète",""],["Elles sont devenues <b>autonomes</b>.","Attribut",""],["des étudiantes <b>autonomes</b>","Épithète",""],["Tu as l'air <b>heureux</b>.","Attribut",""]]}
  ],
  exam: [
    {q:"Donnez la classe et la fonction des éléments en gras : a) <b>Une bonne amie</b> écoute. b) Elle pose <b>des questions</b>. c) Son conseil paraît <b>utile</b>. d) Elle répond <b>avec douceur</b>.", a:"a) Groupe nominal, sujet. b) Groupe nominal, COD. c) Adjectif qualificatif, attribut du sujet. d) Groupe prépositionnel, complément circonstanciel de manière.", marks:4},
    {q:"Expliquez pourquoi « fatiguée » n'est pas un COD dans « Elle semble fatiguée ».", a:"« Sembler » est un verbe d'état. « Fatiguée » donne une qualité au sujet « elle » et s'accorde avec lui. C'est donc un attribut du sujet. Un COD désignerait un autre élément, sur lequel porte l'action.", marks:2}
  ]
},
/* ───────── Conjugaison ───────── */
{
  id: "conjugaison", area: "Grammaire", title: "Les huit temps de l'indicatif",
  blurb: "Tous les temps de l'examen, avec des exercices où tu écris la forme.",
  source: "Ce chapitre couvre les huit temps demandés à l'examen de S3 : quatre temps simples et quatre temps composés.",
  notes: [
    ["Le secret : 4 + 4", "Chaque temps simple a un temps composé. On met <b>l'auxiliaire au temps simple</b> et on ajoute le <b>participe passé</b>.<table><tr><th>Temps simple</th><th>Temps composé</th></tr><tr><td>présent : il finit</td><td>passé composé : il <b>a</b> fini</td></tr><tr><td>imparfait : il finissait</td><td>plus-que-parfait : il <b>avait</b> fini</td></tr><tr><td>futur simple : il finira</td><td>futur antérieur : il <b>aura</b> fini</td></tr><tr><td>passé simple : il finit</td><td>passé antérieur : il <b>eut</b> fini</td></tr></table>"],
    ["Présent", "Action actuelle ou vérité générale. <i>finir</i> : je finis, nous finissons. <i>prendre</i> : je prends, il prend, nous prenons, ils <b>prennent</b>."],
    ["Imparfait", "Description ou habitude au passé. Radical de <b>nous</b> au présent + <b>ais, ais, ait, ions, iez, aient</b>. <i>nous finissons → je finissais</i>. Exception : être → <i>j'étais</i>."],
    ["Futur simple", "Infinitif + <b>ai, as, a, ons, ez, ont</b>. Irréguliers : <i>être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, pouvoir → pourr-, voir → verr-, devoir → devr-, savoir → saur-, courir → courr-, mourir → mourr-</i>."],
    ["Passé simple", "Action passée et terminée, dans un récit écrit. Verbes en -er : <b>ai, as, a, âmes, âtes, èrent</b>. Type -is : <i>il finit, ils finirent, il prit, il fit, il vit</i>. Type -us : <i>il fut, il eut, il voulut, il put</i>. Type -ins : <i>il vint, il tint</i>."],
    ["Passé composé", "avoir ou être au présent + participe passé. <i>elle a parlé, elle est partie</i>."],
    ["Plus-que-parfait", "Auxiliaire à l'<b>imparfait</b> + participe passé. Une action passée <b>avant</b> une autre. <i>Elle avait révisé avant l'examen.</i>"],
    ["Futur antérieur", "Auxiliaire au <b>futur</b> + participe passé. Une action terminée <b>avant</b> un moment du futur. <i>J'aurai fini avant midi.</i>"],
    ["Passé antérieur", "Auxiliaire au <b>passé simple</b> + participe passé. Après <b>dès que, quand, lorsque, après que</b>, avec un verbe au passé simple. <i>Quand elle eut parlé, il sourit.</i>"],
    ["Être ou avoir ?", "<b>Être</b> avec les verbes pronominaux (se lever) et : naître, mourir, aller, venir, entrer, sortir, arriver, partir, monter, descendre, rester, tomber, retourner, devenir, passer. Tous les autres : <b>avoir</b>."],
    ["L'accord du participe passé", "Avec <b>être</b> : accord avec le sujet, <i>elles sont venu<b>es</b></i>. Avec <b>avoir</b> : pas d'accord avec le sujet, mais accord avec le <b>COD placé avant</b> : <i>les lettres qu'il a écrit<b>es</b></i>."],
    ["Les auxiliaires à savoir par cœur", "<b>avoir</b> : il a, avait, aura, <b>eut</b>. <b>être</b> : il est, était, sera, <b>fut</b>. Avec ces huit formes, tu peux construire tous les temps composés."]
  ],
  watch: ["Ne confonds pas <b>eut</b> (passé antérieur, indicatif, sans accent) et <b>eût</b> (subjonctif, avec accent). Après <i>dès que</i> : <i>il eut mangé</i>."],
  cards: [
    ["Comment former le plus-que-parfait ?", "Auxiliaire à l'imparfait + participe passé : il avait fini."],
    ["Comment former le futur antérieur ?", "Auxiliaire au futur + participe passé : il aura fini."],
    ["Comment former le passé antérieur ?", "Auxiliaire au passé simple + participe passé : il eut fini."],
    ["Terminaisons de l'imparfait ?", "ais, ais, ait, ions, iez, aient."],
    ["Terminaisons du futur simple ?", "ai, as, a, ons, ez, ont."],
    ["Passé simple de « être » et « avoir » (il) ?", "Il fut, il eut."],
    ["Passé simple de « venir » (il, ils) ?", "Il vint, ils vinrent."],
    ["Futur de « pouvoir » (je) ?", "Je pourrai."],
    ["Futur de « voir » (nous) ?", "Nous verrons."],
    ["Participe passé de « vivre » ?", "Vécu."],
    ["Participe passé de « recevoir » ?", "Reçu."],
    ["« Elles sont (partir) » : participe passé ?", "Parties, accord avec le sujet."],
    ["Quel temps après « dès que » si le verbe principal est au passé simple ?", "Le passé antérieur."],
    ["Quel temps pour une action passée avant une autre action passée ?", "Le plus-que-parfait."]
  ],
  match: [["il a lu", "passé composé"], ["il avait lu", "plus-que-parfait"], ["il aura lu", "futur antérieur"], ["il eut lu", "passé antérieur"], ["il lisait", "imparfait"], ["il lut", "passé simple"], ["il lira", "futur simple"], ["il lit", "présent"]],
  quiz: [
    {q:"« Nous aurons fini » est au…", o:["futur antérieur","futur simple","plus-que-parfait","passé antérieur"], a:0, why:"Auxiliaire au futur + participe passé."},
    {q:"« Ils vinrent » est au…", o:["passé simple","imparfait","présent","passé composé"], a:0, why:"Venir, type -ins."},
    {q:"Quelle forme est correcte ?", o:["tu courras","tu courreras","tu couriras","tu coureras"], a:0, why:"Courir → courr- + as, avec deux r."},
    {q:"« Vous aviez choisi » est au…", o:["plus-que-parfait","imparfait","passé composé","futur antérieur"], a:0, why:"Auxiliaire à l'imparfait."},
    {q:"Imparfait de « étudier » avec « nous » ?", o:["nous étudiions","nous étudions","nous étudierons","nous étudiâmes"], a:0, why:"Radical étudi- + ions, donc deux i."},
    {q:"Quelle phrase est correcte ?", o:["Elles sont restées","Elles ont restées","Elles sont resté","Elles ont resté"], a:0, why:"Rester prend être, et le participe s'accorde."},
    {q:"« Dès qu'elle eut parlé, il… »", o:["sortit","sortait","sortira","sort"], a:0, why:"Passé antérieur + passé simple."},
    {q:"« Les lettres que j'ai… »", o:["écrites","écrit","écrits","écrite"], a:0, why:"Le COD « les lettres » est placé avant : féminin pluriel."},
    {q:"Passé simple de « parler » avec « ils » ?", o:["ils parlèrent","ils parlaient","ils parlirent","ils parlent"], a:0, why:"Verbes en -er : -èrent."}
  ],
  drills: [
    {type:true, fr:true, title:"Écris : temps simples", intro:"Conjugue le verbe. Les accents comptent, comme à l'examen.", items:[["Nous (choisir) ___ bien. <small>présent</small>","choisissons",""],["Elles (comprendre) ___ vite. <small>présent</small>","comprennent","Deux n, comme prennent"],["Je (faire) ___ du sport. <small>imparfait</small>","faisais","nous faisons → je faisais"],["Vous (grandir) ___ à la campagne. <small>imparfait</small>","grandissiez",""],["Elle (pouvoir) ___ venir. <small>futur simple</small>","pourra","Deux r"],["Nous (voir) ___ demain. <small>futur simple</small>","verrons",""],["Tu (courir) ___ plus vite. <small>futur simple</small>","courras","Radical courr-"],["Il (prendre) ___ son sac. <small>passé simple</small>","prit",""],["Ils (parler) ___ longtemps. <small>passé simple</small>","parlèrent","Accent grave"],["Elle (vouloir) ___ partir. <small>passé simple</small>","voulut",""],["Nous (être) ___ jeunes. <small>imparfait</small>","étions",""]]},
    {type:true, fr:true, title:"Écris : temps composés", intro:"Écris l'auxiliaire et le participe passé.", items:[["Il (réussir) ___. <small>passé composé</small>","a réussi",""],["Elle (partir) ___. <small>passé composé</small>","est partie","Être : accord avec elle"],["Nous (finir) ___. <small>plus-que-parfait</small>","avions fini",""],["Tu (apprendre) ___. <small>plus-que-parfait</small>","avais appris",""],["Je (lire) ___. <small>futur antérieur</small>","aurai lu",""],["Elles (arriver) ___. <small>futur antérieur</small>","seront arrivées","Être : accord au féminin pluriel"],["Quand il (manger) ___, il sortit. <small>passé antérieur</small>","eut mangé",""],["Dès qu'ils (comprendre) ___, ils sourirent. <small>passé antérieur</small>","eurent compris",""],["Vous (voir) ___. <small>passé composé</small>","avez vu",""],["Elle (venir) ___. <small>plus-que-parfait</small>","était venue",""]]},
    {title:"Quel temps ?", intro:"Reconnais le temps du verbe.", options:["Présent","Imparfait","Futur simple","Passé simple","Passé composé","Plus-que-parfait","Futur antérieur","Passé antérieur"], items:[["nous prenions","Imparfait",""],["elle aura compris","Futur antérieur",""],["ils eurent terminé","Passé antérieur",""],["tu as grandi","Passé composé",""],["il voulut","Passé simple",""],["vous serez","Futur simple",""],["j'avais oublié","Plus-que-parfait",""],["elles prennent","Présent",""],["nous étions partis","Plus-que-parfait",""],["ils chantèrent","Passé simple",""],["tu seras arrivé","Futur antérieur",""]]}
  ],
  exam: [
    {q:"Conjuguez : 1. Je (recevoir) une lettre, présent. 2. Elles (choisir) leur voie, passé simple. 3. Nous (venir) te voir, futur simple. 4. Tu (écrire) avant de partir, plus-que-parfait.", a:"1. Je <b>reçois</b>. 2. Elles <b>choisirent</b>. 3. Nous <b>viendrons</b>. 4. Tu <b>avais écrit</b>.", marks:2},
    {q:"Expliquez la différence entre le plus-que-parfait et le passé antérieur.", a:"Les deux expriment une action passée terminée avant une autre. Le <b>plus-que-parfait</b> (auxiliaire à l'imparfait) est courant et s'utilise à l'oral comme à l'écrit : <i>Il avait fini quand je suis arrivée.</i> Le <b>passé antérieur</b> (auxiliaire au passé simple) appartient au récit écrit, après <i>dès que, quand, après que</i>, avec un verbe au passé simple : <i>Dès qu'il eut fini, elle entra.</i>", marks:3}
  ]
},
/* ───────── Rédaction ───────── */
{
  id: "redaction", area: "Expression écrite", title: "Compréhension et texte argumentatif",
  blurb: "Répondre aux questions sur un texte, puis écrire 200 à 250 mots bien structurés.",
  source: "Construit à partir des consignes et du barème de l'examen de S3.",
  notes: [
    ["Le barème", "Compréhension : <b>6 points</b>. Production écrite : <b>6 points</b>, dont pertinence et argumentation <b>3</b>, organisation et cohérence <b>1</b>, maîtrise de la langue <b>2</b>. La grammaire et la conjugaison valent 4 points chacune."],
    ["Les verbes de consigne", "<b>Relevez</b> : copiez des mots du texte. <b>Identifiez</b> : trouvez et nommez. <b>Expliquez</b> : donnez la raison, avec <i>parce que</i> ou <i>car</i>. <b>Reformulez</b> : même idée, <b>vos</b> mots."],
    ["Le thème principal", "Une réponse courte et complète : <i>Le texte traite de… et montre que…</i> Pas un seul mot, pas tout un paragraphe."],
    ["Reformuler", "1. Lis le passage. 2. Cache-le. 3. Écris l'idée avec d'autres mots. 4. Vérifie que le sens est le même. Change les mots <b>et</b> la construction."],
    ["Le plan du texte argumentatif", "<b>Introduction</b> : le sujet, la question, l'annonce du plan. <b>Développement</b> : un paragraphe sur l'équilibre, un paragraphe sur le déséquilibre. <b>Conclusion</b> : bilan et ouverture."],
    ["Un paragraphe solide", "<b>Idée</b> + <b>explication</b> + <b>exemple précis</b>. <i>L'équilibre se voit dans la façon de vivre un échec. Une personne équilibrée cherche ce qu'elle peut améliorer. Ainsi, après une mauvaise note, elle relit sa copie au lieu d'abandonner.</i>"],
    ["Connecteurs", "<b>Commencer</b> : tout d'abord, en premier lieu. <b>Ajouter</b> : de plus, par ailleurs. <b>Opposer</b> : cependant, en revanche, à l'inverse. <b>Cause</b> : car, en effet, puisque. <b>Conséquence</b> : donc, ainsi, c'est pourquoi. <b>Exemple</b> : par exemple, notamment. <b>Conclure</b> : en somme, pour conclure."],
    ["Gérer 200 à 250 mots", "Introduction 40, deux paragraphes de 75 environ, conclusion 35. Compte les mots d'une ligne, puis multiplie par le nombre de lignes."],
    ["Relecture en cinq points", "1. Accords sujet et verbe. 2. Accords de l'adjectif. 3. Participes passés. 4. <i>a / à, et / est, ou / où, ces / ses</i>. 5. Accents et majuscules."]
  ],
  watch: ["« Malgré » est suivi d'un <b>nom</b> : <i>malgré la peur</i>. « Bien que » est suivi du <b>subjonctif</b> : <i>bien qu'il ait peur</i>."],
  cards: [
    ["« Relevez » veut dire… ?", "Copiez des mots ou des phrases exactes du texte."],
    ["« Reformulez » veut dire… ?", "Redites l'idée avec vos propres mots."],
    ["Trois parties de l'introduction ?", "Le sujet, la question, l'annonce du plan."],
    ["Trois éléments d'un paragraphe argumentatif ?", "Idée, explication, exemple précis."],
    ["Trois connecteurs d'opposition ?", "Cependant, en revanche, à l'inverse."],
    ["Trois connecteurs de conséquence ?", "Donc, ainsi, c'est pourquoi."],
    ["« En effet » sert à… ?", "Expliquer ou confirmer ce qu'on vient de dire."],
    ["« Malgré » + ?", "Un nom : malgré la difficulté."],
    ["« Bien que » + ?", "Le subjonctif : bien qu'il soit tard."],
    ["« a » ou « à » ?", "Si on peut dire « avait », on écrit a. Sinon, à."],
    ["« ces » ou « ses » ?", "Ses = les siens. Ces = on montre (ceux-là)."]
  ],
  match: [["cependant", "opposition"], ["car", "cause"], ["ainsi", "conséquence"], ["de plus", "addition"], ["notamment", "exemple"], ["en somme", "conclusion"], ["tout d'abord", "début"]],
  quiz: [
    {q:"« Relevez deux comportements » : il faut…", o:["copier des éléments du texte","inventer deux exemples","donner son avis","résumer tout le texte"], a:0, why:"Relever, c'est prendre dans le texte."},
    {q:"Il était malade. ___, il a passé l'examen.", o:["Cependant","Donc","Car","Par exemple"], a:0, why:"La deuxième idée s'oppose à la première."},
    {q:"Elle réussit ___ elle travaille régulièrement.", o:["car","donc","cependant","malgré"], a:0, why:"On donne la cause."},
    {q:"Quelle phrase annonce bien un plan ?", o:["Nous verrons d'abord les signes de l'équilibre, puis ceux du déséquilibre","Voilà mon texte","L'équilibre est important","Je vais parler de beaucoup de choses"], a:0, why:"Le lecteur connaît les deux parties."},
    {q:"Complète : « Il ___ peur ___ chaque examen. »", o:["a / à","à / a","a / a","à / à"], a:0, why:"Il avait peur → a. Devant « chaque examen » → à."},
    {q:"___ la fatigue, elle continue.", o:["Malgré","Bien que","Cependant","Puisque"], a:0, why:"Malgré + nom."},
    {q:"Combien de points pour « pertinence et argumentation » ?", o:["3 sur 6","1 sur 6","2 sur 6","6 sur 6"], a:0, why:"C'est la moitié de la note : soigne tes exemples."},
    {q:"La conclusion doit…", o:["faire le bilan et ouvrir","ajouter un nouvel argument","recopier l'introduction","poser dix questions"], a:0, why:"Un bilan court, puis une ouverture."}
  ],
  drills: [
    {title:"Quel lien logique ?", intro:"Classe le connecteur.", options:["Addition","Opposition","Cause","Conséquence","Exemple","Conclusion"], items:[["de plus","Addition",""],["par ailleurs","Addition",""],["en revanche","Opposition",""],["toutefois","Opposition",""],["puisque","Cause",""],["parce que","Cause",""],["c'est pourquoi","Conséquence",""],["par conséquent","Conséquence",""],["notamment","Exemple",""],["par exemple","Exemple",""],["en somme","Conclusion",""],["pour conclure","Conclusion",""]]},
    {title:"Les homophones", intro:"Quel mot complète la phrase ?", options:["a","à","et","est","ou","où","ces","ses"], items:[["Elle ___ confiance en elle.","a","Elle avait"],["Il pense ___ son avenir.","à",""],["Le calme ___ la patience","et","et puis"],["Ce choix ___ difficile.","est","était"],["Le lieu ___ j'étudie","où","Le lieu"],["Aujourd'hui ___ demain ?","ou","ou bien"],["Elle range ___ affaires, les siennes.","ses",""],["Regarde ___ montagnes, là-bas !","ces",""]]},
    {order:true, title:"Reconstruis le texte", intro:"Touche les phrases dans l'ordre logique.", items:[["Chacun traverse des moments de calme et des moments de doute.","accroche"],["Comment reconnaître l'équilibre et le déséquilibre intérieurs ?","question"],["Tout d'abord, une personne équilibrée accepte ses émotions.","idée 1"],["Par exemple, elle demande de l'aide quand elle est dépassée.","exemple 1"],["À l'inverse, le déséquilibre se voit dans la peur constante de l'échec.","idée 2"],["Ainsi, certains n'osent plus répondre en classe.","exemple 2"],["En somme, l'équilibre s'apprend pas à pas.","conclusion"]]}
  ],
  exam: [
    {q:"Rédigez un texte argumentatif de 200 à 250 mots : comment se manifestent l'équilibre et le déséquilibre intérieurs chez l'être humain ?", a:"Tout être humain connaît la joie, la peur et la colère. Pourtant, nous ne vivons pas tous ces émotions de la même façon. Comment reconnaître une personne équilibrée, et quels signes révèlent un déséquilibre ? Nous répondrons à ces deux questions l'une après l'autre.<br><br>Tout d'abord, l'équilibre intérieur se manifeste par l'acceptation de soi. Une personne équilibrée ne cache pas ses émotions : elle les comprend et les exprime avec mesure. De plus, elle connaît ses limites sans se dévaloriser. Par exemple, une étudiante qui obtient une mauvaise note peut être déçue, mais elle relit sa copie, demande conseil et change sa méthode. Elle garde ainsi confiance en elle et respecte les autres.<br><br>À l'inverse, le déséquilibre apparaît lorsque l'émotion prend toute la place. Il peut s'agir d'un manque, comme le doute permanent ou la honte, ou d'un excès, comme le besoin constant d'être admiré. Un jeune qui se compare sans cesse à ses amis sur les réseaux sociaux finit, par exemple, par se sentir inférieur. Il devient irritable, s'isole et n'ose plus essayer.<br><br>En somme, l'équilibre n'est pas l'absence de difficultés, mais la capacité d'y répondre avec calme. Il se construit chaque jour, grâce à la connaissance de soi et au soutien des autres. L'école ne devrait-elle pas, elle aussi, nous apprendre à comprendre nos émotions ?<br><br><b>Vérifie le tien :</b> introduction avec question et plan, deux paragraphes avec exemple, connecteurs, conclusion avec ouverture.", marks:6},
    {q:"Reformulez avec vos propres mots : « La patience permet de mieux comprendre les autres. »", a:"Exemple : Quand on prend le temps d'écouter, on saisit plus facilement ce que vivent les gens. <i>(Autres mots et autre construction, même sens.)</i>", marks:1}
  ]
}
];

/* ───────── Papers: section items are { q, a, pts } or { q, rows:[[label, answer, key]], each } ─────────
   key = words that must all appear in what she typed ("/" separates alternatives) */
const PAPERS = [
{
  id: "lingfeb", subject: "ling", kind: "past", title: "Make-up exam, February 2026", time: 120, total: 20,
  intro: "The real questions, in order. The answers are worked out here, not an official key.",
  sections: [
    { title: "I. Phonetics", pts: 6, items: [
      { q: "1. Give the phonetic description of each sound. Example: [p] voiceless bilabial stop.", each: .5, rows: [["[θ]","voiceless dental (or interdental) fricative","voiceless dental fricative"],["[l]","voiced alveolar lateral approximant (liquid)","alveolar lateral/liquid/approximant"],["[z]","voiced alveolar fricative","voiced alveolar fricative"],["[ɛ]","mid front lax unrounded vowel","mid front lax"],["[ɪ]","high front lax unrounded vowel","high front lax"],["[dʒ]","voiced postalveolar affricate (also called palato-alveolar)","voiced alveolar affricate"]] },
      { q: "2. Split each set into two classes and name them. Example: [i, ɯ, u] high vowels, [p, t, k] voiceless stops.", each: .5, rows: [["[l, s, j, f, h, w]","[l, j, w] approximants (liquid and glides) · [s, f, h] voiceless fricatives","approximant/glide fricative"],["[ʃ, m, θ, v, b, p]","[m, b, p] bilabials · [ʃ, θ, v] fricatives","bilabial fricative"],["[o, ɛ, æ, u, ɔ, i]","[o, u, ɔ] back vowels · [ɛ, æ, i] front vowels","back front"],["[r, f, v, t, d, θ]","[r, t, d] alveolars · [f, v, θ] fricatives","alveolar fricative"],["[j, r, i, l, e, ɪ]","[j, r, l] approximants · [i, e, ɪ] front vowels","approximant/liquid/glide front"],["[s, a, t, d, ɑ, æ]","[s, t, d] alveolars · [a, ɑ, æ] low vowels","alveolar low"]] }
    ]},
    { title: "II. Phonology", pts: 6, items: [
      { q: "1. Is the manner of the final consonants the same or different? Name the manner. Example: boom – ten: same; nasal.", each: .5, rows: [["brown – lawyer","different; nasal /n/, approximant (liquid) /r/. In British English the final r is silent, but the paper underlines it.","different nasal approximant/liquid"],["variable – watch","different; lateral approximant /l/, affricate /tʃ/","different affricate"],["waste – adage","different; stop /t/, affricate /dʒ/","different stop/plosive affricate"],["barometer – finish","different; approximant /r/, fricative /ʃ/","different fricative"],["inch – gauge","same; affricate (/tʃ/ and /dʒ/)","same affricate"],["barb – relief","different; stop /b/, fricative /f/","different stop/plosive fricative"]] },
      { q: "2. Hindi: do [t], [th] and [d] belong to one, two or three phonemes? State your evidence.<br><span class=ipa>[tantrik] “tantra” · [dan] “donate” · [tal] “beat” · [pathak] “student” · [dal] “lentil” · [than] “a bolt of cloth” · [bath] “words” · [thal] “plate” · [bad] “later” · [phatak] “a gate”</span>", pts: 3, a: "<b>Three phonemes: /t/, /tʰ/ and /d/.</b><br>Evidence: the minimal set <b>[tal] “beat”, [thal] “plate”, [dal] “lentil”</b>. The three sounds appear in the same environment (word-initial, before [al]) and each change gives a new meaning, so they are in contrastive distribution.<br>Extra evidence: [dan] / [than] at the start of a word, [bath] / [bad] at the end.<br><b>Full marks need:</b> the number, the words quoted, and the reason." }
    ]},
    { title: "III. Morphology", pts: 8, items: [
      { q: "1. Analyse into morphs: prefix(es), root, suffix(es). Example: inequality: in- / equal / -ity.", each: .5, rows: [["invisibly","in- / vis / -ibl(e) + -y (the adverb suffix -ly)","in vis"],["uninteresting","un- / interest / -ing","un interest ing"],["postcolonial","post- / colon(y) / -ial (or coloni + -al)","post colon al"],["unlikelihood","un- / like / -ly + -hood (y is written i)","un like hood"],["transcontinental","trans- / continent / -al","trans continent al"],["asymmetrical","a- / symmetr(y) / -ic + -al","a symmetr ic al"],["reinforcement","re- + in- (en-) / force / -ment","re in force ment"],["hypersensitivity","hyper- / sens(e) / -itiv(e) + -ity","hyper sens ity"],["prototypical","proto- / typ(e) / -ic + -al","proto typ ic al"],["unfriendliness","un- / friend / -ly + -ness (y is written i)","un friend ness"]] },
      { q: "2. Name the word-formation process. Example: ad(vertisement): clipping.", each: .5, rows: [["(to) televise","back-formation, from television","back"],["(to) work","conversion: noun and verb share one form","conversion/zero"],["put (simple past)","zero morph: past tense with no visible change (inflection)","zero/no change"],["lab","clipping, from laboratory","clipping"],["workforce","compounding: work + force","compound"],["greenhouse","compounding: green + house","compound"]] }
    ]}
  ]
},
{
  id: "lingwords", subject: "ling", kind: "past", title: "Word formation question, another paper", time: 8, total: 3,
  intro: "One question from a different exam. The answers are worked out here, not an official key.",
  sections: [{ title: "Word formation", pts: 3, items: [{ q: "Name the process. Example: ad(vertisement): clipping.", each: .5, rows: [["sit-com","blending: situation + comedy (some books say clipped compound)","blend/clipped"],["(to) total","conversion","conversion/zero"],["(to) edit","back-formation, from editor","back"],["ITM","acronym, read letter by letter (an alphabetism or initialism)","acronym/initialism/alphabetism"],["workaholic","blending: work + alcoholic","blend"],["whiteboard","compounding: white + board","compound"]] }] }]
},
{
  id: "lingpractice", subject: "ling", kind: "practice", title: "Practice exam in the same format", time: 120, total: 20,
  intro: "New questions with the same sections and points as the February paper. Do this one after it.",
  sections: [
    { title: "I. Phonetics", pts: 6, items: [
      { q: "1. Give the phonetic description of each sound.", each: .5, rows: [["[ʃ]","voiceless postalveolar fricative","voiceless alveolar fricative"],["[ŋ]","voiced velar nasal","velar nasal"],["[v]","voiced labiodental fricative","voiced labiodental fricative"],["[g]","voiced velar stop","voiced velar stop/plosive"],["[u]","high back tense rounded vowel","high back tense"],["[æ]","low front lax unrounded vowel","low front"]] },
      { q: "2. Split each set into two classes and name them.", each: .5, rows: [["[m, z, n, v, ŋ, ð]","[m, n, ŋ] nasals · [z, v, ð] voiced fricatives","nasal fricative"],["[k, u, g, ʊ, ŋ, ɔ]","[k, g, ŋ] velars · [u, ʊ, ɔ] back vowels","velar back"],["[p, s, b, z, m, t]","[p, b, m] bilabials · [s, z, t] alveolars","bilabial alveolar"],["[f, i, θ, e, s, æ]","[f, θ, s] voiceless fricatives · [i, e, æ] front vowels","fricative front"],["[b, h, d, ʃ, g, s]","[b, d, g] voiced stops · [h, ʃ, s] voiceless fricatives","stop/plosive fricative"],["[l, t, r, k, w, p]","[l, r, w] approximants · [t, k, p] voiceless stops","approximant stop/plosive"]] }
    ]},
    { title: "II. Phonology", pts: 6, items: [
      { q: "1. Final consonants: same or different manner? Name it.", each: .5, rows: [["roof – breathe","same; fricative (/f/ and /ð/)","same fricative"],["song – palm","same; nasal (/ŋ/ and /m/)","same nasal"],["bridge – wash","different; affricate /dʒ/, fricative /ʃ/","different affricate fricative"],["hotel – kitchen","different; lateral approximant /l/, nasal /n/","different nasal"],["desk – drop","same; stop (/k/ and /p/)","same stop/plosive"],["peach – leave","different; affricate /tʃ/, fricative /v/","different affricate fricative"]] },
      { q: "2. Invented language: are [s] and [ʃ] one phoneme or two? State your evidence.<br><span class=ipa>[ʃima] “bird” · [sata] “fire” · [kaʃi] “stone” · [kasu] “rain” · [paʃi] “hand” · [moso] “tree” · [ʃipo] “boat” · [sula] “moon”</span>", pts: 3, a: "<b>One phoneme, /s/</b>, with two allophones.<br>Evidence: [ʃ] appears <b>only before [i]</b> ([ʃima], [kaʃi], [paʃi], [ʃipo]). [s] appears <b>elsewhere</b>, before [a, o, u]. They never share an environment, so this is complementary distribution, and there is no minimal pair." }
    ]},
    { title: "III. Morphology", pts: 8, items: [
      { q: "1. Analyse into morphs: prefix(es), root, suffix(es).", each: .5, rows: [["disrespectful","dis- / respect / -ful","dis respect ful"],["unemployment","un- / employ / -ment","un employ ment"],["irreplaceable","ir- + re- / place / -able","ir re place able"],["preheated","pre- / heat / -ed","pre heat ed"],["international","inter- / nation / -al","inter nation al"],["hopelessly","no prefix / hope / -less + -ly","hope less ly"],["deforestation","de- / forest / -ation","de forest ation"],["unhelpfulness","un- / help / -ful + -ness","un help ful ness"],["misplacement","mis- / place / -ment","mis place ment"],["immaturity","im- / matur(e) / -ity","im matur ity"]] },
      { q: "2. Name the word-formation process.", each: .5, rows: [["(to) babysit","back-formation, from babysitter","back"],["(to) bottle","conversion","conversion/zero"],["UNICEF","acronym","acronym"],["motel","blending: motor + hotel","blend"],["toothbrush","compounding","compound"],["flu","clipping, from influenza","clipping"]] }
    ]}
  ]
},
{
  id: "cultessay", subject: "cult", kind: "past", title: "Final 2025, essay paper", time: 120, total: 20,
  intro: "One essay out of two. The time and the points are my guess, since the paper doesn't show them. Write a plan first, then compare it with this one.",
  sections: [{ title: "Essay", pts: 20, choose: true, items: [
    { q: "1. What roles did rivers play in the rise and flourishing of ancient civilizations?", pts: 20, a: "<b>Thesis:</b> Rivers did more than provide water. They created the surplus, organisation and beliefs on which the first civilizations were built.<br><b>1. Food and surplus.</b> The Nile flood left black silt that gave Egypt the richest farmland of the ancient world. In southern Mesopotamia, canals from the Tigris and Euphrates turned dry land into plenty. In China, the Yellow River supported dry grain and the Yangzi wet rice.<br><b>2. Organisation and cities.</b> Canals needed planning and shared work. Surplus fed priests, craftsmen and scribes, so cities like Uruk grew, and writing appeared to record goods.<br><b>3. Ways of seeing the world.</b> The regular Nile suggested an ordered universe (ma'at) and rebirth. The irregular, destructive Mesopotamian floods went with fatalism and gods who could not be predicted.<br><b>4. Limits.</b> Rivers also destroyed, and they don't explain everything: Greece had no navigable rivers and grew through the sea, trade and colonies.<br><b>Conclusion:</b> rivers gave the opportunity, and people's organisation turned it into civilization." },
    { q: "2. To what extent did Muslims contribute to the birth of European culture and the emergence of the Enlightenment?", pts: 20, a: "<b>Thesis:</b> Muslim scholars contributed greatly, by preserving, improving and passing on knowledge, although the Enlightenment also had causes inside Europe.<br><b>1. Preserving and translating.</b> The House of Wisdom in Baghdad (830) translated Greek, Persian and Indian works. Many Arabic texts were put into Latin in the 12th century.<br><b>2. New knowledge.</b> Al-Khwarizmi's algebra and the spread of Indian numerals and zero, Ibn Sina's <i>Canon of Medicine</i> used in European medical schools, al-Razi on smallpox and measles, better maps, compass and astrolabe.<br><b>3. Tools and places of contact.</b> Paper making passed from China through the Muslim world to Europe. In Cordoba, Muslims, Christians and Jews studied together.<br><b>4. Reason.</b> Al-Kindi and Ibn Sina argued that reason and faith could work together, a debate Europe continued.<br><b>5. The limit: “to what extent?”</b> The Enlightenment (about 1740 to 1780) grew directly from Bacon, Descartes, Locke and Newton, and from criticism of Church and kings. The Muslim role was an essential foundation, not the only cause.<br><b>Conclusion:</b> European culture is the result of exchange, not of isolation." }
  ]}]
},
{
  id: "cultfinal", subject: "cult", kind: "past", title: "Final 2025, paragraph and essay", time: 120, total: 20,
  intro: "Part I: one paragraph out of two. Part II: one essay out of two. The time is my guess.",
  sections: [
    { title: "I. Concise paragraph", pts: 4, choose: true, items: [
      { q: "1. Reflect on Hofstede's idea (1991) that culture is a “collective programming of the mind” that separates one group from another.", pts: 4, a: "Hofstede compares culture to a programme in the mind. The image is useful for three reasons. Culture is <b>collective</b>: it is shared, not personal. It is <b>learned</b>: family and school teach it from childhood, often without our noticing. And it <b>sets groups apart</b>, which explains why the same gesture can be polite in one country and rude in another. However, the word “programming” goes too far. People are not machines: they question their culture, mix it with others and change it. Culture therefore guides us without fully controlling us." },
      { q: "2. Explain the difference between society and culture.", pts: 4, a: "Society is a group of <b>people</b> who live together in an organised way and share institutions. Culture is <b>what they share</b>: values, beliefs, norms, language and customs. In short, society is who we are together, and culture is how we live and give meaning to life. The two need each other, but they are not the same: one society, such as Morocco, can contain several cultures, and one culture can exist in several societies." }
    ]},
    { title: "II. Essay", pts: 16, choose: true, items: [
      { q: "1. To what extent was the discovery of agriculture a turning point that changed early civilizations and the social lives of their people?", pts: 16, a: "<b>Thesis:</b> Agriculture was a decisive turning point, because it changed where people lived, how they worked and who held power, even though the change took thousands of years.<br><b>1. Settled life.</b> People stayed near their fields. Villages such as Jarmo appeared, with houses, pottery and temples.<br><b>2. Surplus and specialisation.</b> Extra food meant that some people could be craftsmen, priests or scribes. Cities such as Uruk and Eridu followed, with granaries and shrines.<br><b>3. Power and inequality.</b> Someone had to manage canals, land and stores. This led to hierarchy, kings, bureaucracy and law.<br><b>4. Writing and belief.</b> The first tablets list goods. Religion followed the farming year, as with the Nile.<br><b>5. Limits.</b> It was gradual, not a sudden discovery. Other factors mattered too: rivers, trade and metal.<br><b>Conclusion:</b> agriculture did not create civilization alone, but without it the rest would have been impossible." },
      { q: "2. Using the ancient civilizations studied in class, explain how the idea that Greece is the cradle of human civilization is both inaccurate and Eurocentric.", pts: 16, a: "<b>Thesis:</b> The claim is inaccurate because older civilizations existed, and Eurocentric because it makes Europe's past the measure of all human history.<br><b>1. Mesopotamia.</b> Cities and cuneiform around 3200 BC, law codes, base-60 mathematics, and Pythagoras's rule in use long before Pythagoras.<br><b>2. Egypt.</b> United around 3100 BC, with pyramids, medicine and a complex religion more than 2,000 years before classical Athens.<br><b>3. China.</b> Its own writing, philosophy and bureaucracy, developed without Greece.<br><b>4. Greece itself borrowed.</b> Its alphabet came from the Phoenicians, its coinage probably from Lydia, and many ideas from Egypt and the Middle East.<br><b>5. Why the idea survives.</b> Europe traced its identity to Greece and forgot the rest, including the Islamic world, which preserved and developed Greek texts.<br><b>6. Balance.</b> Greek democracy, drama and philosophy were real and original achievements.<br><b>Conclusion:</b> Greece is one cradle of European culture, not the cradle of humanity." }
    ]}
  ]
},
{
  id: "cultmakeup", subject: "cult", kind: "past", title: "Make-up exam 2025", time: 120, total: 20,
  intro: "Part I: one paragraph out of two. Part II: one essay out of two. The time is my guess.",
  sections: [
    { title: "I. Concise paragraph", pts: 4, choose: true, items: [
      { q: "1. How do you perceive the difference between “high culture” and “low culture”? How is it reflected in Moroccan society?", pts: 4, a: "High culture refers to forms linked to education and prestige, such as classical music, fine art and literary classics. Low or popular culture is what most people enjoy every day. In Morocco, Andalusian music, theatre and literature in classical Arabic or French often carry prestige, while chaabi songs, aita, rap and comedy in Darija are called popular. In my view, the difference says more about <b>social class than about quality</b>. The line also moves: the halqa of Jemaa el-Fnaa was simple street entertainment and is now recognised by UNESCO as heritage." },
      { q: "2. Explain the concept of social norms using one ancient culture studied in class.", pts: 4, a: "Social norms are shared rules, often unwritten, that tell people how to behave. Ancient Egypt gives a good example. Egyptians were expected to live by <b>ma'at</b>, meaning truth, justice and order. This norm guided daily behaviour and was believed to decide a person's fate: after death the heart was weighed against the Feather of Truth, and the dead had to swear before 42 gods that they had not done wrong. The norm was powerful because it joined social order with religious belief." }
    ]},
    { title: "II. Essay", pts: 16, choose: true, items: [
      { q: "1. To what extent did geographical, political and moral conditions contribute to the development of a distinctive Chinese civilization?", pts: 16, a: "<b>Thesis:</b> China's distinctiveness came from all three conditions working together: geography protected it, politics organised it, and moral thought held it together.<br><b>1. Geography.</b> Deserts, the Himalayas and the ocean isolated China, which came to see itself as the centre of civilization (the sino-centric view). Inside, the Yellow River (dry grain) and the Yangzi (wet rice) created diversity.<br><b>2. Politics.</b> One ruler, a strong hierarchy, an early bureaucracy and later the civil service exam. Social harmony was the highest goal. The Han made Confucianism the state philosophy.<br><b>3. Morality.</b> Filiality and ancestor worship put family before the individual. Confucianism taught duty and ritual, Taoism harmony with nature.<br><b>4. Limits.</b> China was never sealed: Buddhism arrived from India, and the culture absorbed many local ones.<br><b>Conclusion:</b> isolation gave China its own path, but its political and moral ideas made that path last." },
      { q: "2. Discuss the view that the history and culture of the Iberian Peninsula (today's Spain and Portugal) can't be understood without its Islamic legacy.", pts: 16, a: "<b>Thesis:</b> The statement is largely justified, because Muslim rule shaped the peninsula's knowledge, cities, arts and language for centuries, although other heritages matter too.<br><b>1. Cordoba.</b> Founded as an Umayyad power by Abd al-Rahman, it became one of the largest and richest cities in the world, with a library of up to 400,000 books.<br><b>2. Knowledge.</b> Muslims, Christians and Jews studied together. Through Spain, Arabic science reached Latin Europe.<br><b>3. Arts and daily life.</b> Ziryab's music school in Cordoba, arabesque and geometric decoration, and words of Arabic origin: Spanish <i>azúcar</i> (sugar) and <i>arroz</i> (rice).<br><b>4. Beyond the coursepack.</b> The Alhambra in Granada, and the fall of Granada in 1492, which ended Muslim rule in Spain but not its influence.<br><b>5. Nuance.</b> Roman, Christian and Jewish legacies are also essential, and living together was not always peaceful.<br><b>Conclusion:</b> the Islamic period is a foundation of Iberian culture, not a parenthesis in it." }
    ]}
  ]
},
{
  id: "cultpractice", subject: "cult", kind: "practice", title: "Practice exam in the same format", time: 120, total: 20,
  intro: "New questions in the style of the 2025 papers, on the civilizations from your list.",
  sections: [
    { title: "I. Concise paragraph", pts: 4, choose: true, items: [
      { q: "1. What is Eurocentrism? Explain it with one example.", pts: 4, a: "Eurocentrism means looking at the world from a European viewpoint and treating Europe as the centre of history. A clear example is calling Greece “the cradle of civilization”. This forgets that Mesopotamia had cities and writing around 3200 BC and that the Greeks took their alphabet from the Phoenicians. The idea is a problem because it turns one region's story into everybody's story and hides the contribution of others." },
      { q: "2. Explain how Egyptian beliefs about death reflect Egyptian values.", pts: 4, a: "Egyptians believed that life continued after death for those who had lived justly. The heart was weighed against the Feather of Truth, and the dead swore before 42 gods that they had not done wrong. This shows how important <b>ma'at</b>, meaning justice and order, was to them. The hope of a green paradise also mirrors the land itself, reborn every year by the Nile." }
    ]},
    { title: "II. Essay", pts: 16, choose: true, items: [
      { q: "1. Compare the influence of geography on Egypt and Mesopotamia.", pts: 16, a: "<b>Thesis:</b> Both civilizations grew from rivers, but different landscapes produced different states and different views of the world.<br><b>1. Shared base.</b> Rivers, silt, farming, surplus, writing, hierarchy.<br><b>2. Floods.</b> Regular and kind on the Nile, irregular and destructive on the Tigris and Euphrates.<br><b>3. Borders.</b> Deserts, sea and cataracts protected Egypt: one long-lasting state. Mesopotamia was open: many unstable states.<br><b>4. Resources.</b> Mesopotamia lacked wood, stone and metal, so it traded from the start.<br><b>5. Beliefs.</b> Egyptian order, rebirth and a green afterlife. Mesopotamian fatalism and a dark afterlife for all.<br><b>6. Nuance.</b> Geography influences, it doesn't decide everything.<br><b>Conclusion:</b> similar rivers, different worlds." },
      { q: "2. How did the Greeks turn borrowed ideas into something new?", pts: 16, a: "<b>Thesis:</b> Greek originality lies less in inventing from nothing than in transforming what they borrowed.<br><b>1. Alphabet.</b> Phoenician letters, with vowels added: easier to learn, so laws, poetry and prose could be written.<br><b>2. Coinage.</b> Probably from Lydia. In Greece it let commoners grow rich and weakened the aristocracy.<br><b>3. Contact.</b> Colonies and trade brought Egyptian and Middle Eastern models (the Orientalizing period).<br><b>4. New results.</b> Democracy in Athens (Solon, Cleisthenes), drama, philosophy.<br><b>5. Nuance.</b> Women and slaves were excluded.<br><b>Conclusion:</b> Greece shows that civilizations grow through exchange." }
    ]}
  ]
},
{
  id: "readpractice", subject: "read", kind: "practice", title: "Practice exam on the two stories", time: 90, total: 20,
  intro: "I had no past paper for Extensive Reading, so the format is my own. The content comes from your handouts and notebook.",
  sections: [
    { title: "I. Identify", pts: 6, items: [{ q: "Explain each term or name in one sentence.", each: 1, rows: [["skaz","a written story that imitates oral storytelling","oral/spoken"],["mir","a self-governing peasant commune in Russia","commune/village"],["the Bashkirs","the people who offer Pahom all the land he can walk around in a day","land"],["kulak","a peasant who became richer than the others","rich/wealth/prosper"],["the hermit","the wise man who helps the king find his answers","wise/king"],["the bearded man","the king's enemy, who is healed and forgiven","enemy/king/wound"]] }]},
    { title: "II. Short answers", pts: 6, items: [
      { q: "1. Explain one example of irony in “How Much Land Does a Man Need?”", pts: 3, a: "Situational irony: Pahom says that with enough land he would not fear the Devil. In fact his hunger for land puts him in the Devil's power. The thing he thinks will protect him is the thing that destroys him." },
      { q: "2. What are the three answers in “Three Questions”, and which event proves one of them?", pts: 3, a: "The most important time is now, the most necessary person is the one you are with, and the most important thing is to do that person good. Event: by staying to dig for the hermit, the king avoids his enemy on the road, so the right moment was the one he was in." }
    ]},
    { title: "III. Essay", pts: 8, choose: true, items: [
      { q: "1. Discuss how Tolstoy uses symbols to criticise greed.", pts: 8, a: "<b>Thesis:</b> Through the spade, the sun and the grave, Tolstoy shows that greed leads to the loss of everything.<br><b>Spade:</b> it marks land, then digs the grave.<br><b>Sun:</b> an hourglass; his strength falls with it.<br><b>Grave:</b> six feet, the only land he keeps.<br><b>Link to Tolstoy:</b> he believed simple peasants were spiritually richer than the wealthy.<br><b>Conclusion:</b> the symbols turn one man's story into a universal warning." },
      { q: "2. Compare what Pahom and the king learn, or fail to learn.", pts: 8, a: "<b>Thesis:</b> The king learns because he stops and helps. Pahom doesn't, because he never stops.<br><b>Time:</b> the king discovers the present, Pahom lives for the next piece of land.<br><b>People:</b> the king cares for a stranger, Pahom fines his neighbours.<br><b>Warnings:</b> the king listens, Pahom ignores his dream.<br><b>Endings:</b> forgiveness and a new friend, against a grave.<br><b>Conclusion:</b> together the stories define a good life: less wanting, more caring." }
    ]}
  ]
},
{
  id: "comppractice", subject: "comp", kind: "practice", title: "Practice: argumentative essay", time: 90, total: 20,
  intro: "I had no past paper for Composition, so the format and points are my own. Choose one topic, write it on paper, then mark it with the checklist.",
  sections: [{ title: "Essay", pts: 20, choose: true, items: ["Should phones be banned in university classrooms?", "Is it better to study alone or in a group?", "Should students work while they study?"].map((t, i) => ({ q: `${i + 1}. ${t}`, pts: 20, a: "<b>Mark it out of 20:</b><br><b>Introduction, 5:</b> clear hook, background, debatable thesis, roadmap.<br><b>Arguments, 6:</b> two separate reasons, each with evidence <b>and</b> analysis.<br><b>The other side, 3:</b> a fair counterargument and a real rebuttal.<br><b>Conclusion, 3:</b> thesis in new words, synthesis, wider significance.<br><b>Language, 3:</b> varied transitions, correct punctuation with <i>however</i>, few grammar errors.<br><br>" + ["<b>Possible thesis:</b> Although phones can support research, they should be put away during lectures because they divide attention and weaken discussion.", "<b>Possible thesis:</b> Although groups can be noisy, studying together is more effective because explaining an idea tests understanding and because a group keeps you motivated.", "<b>Possible thesis:</b> Although work takes time from study, a part-time job benefits students because it builds independence and teaches them to organise their week."][i] })) }]
},
{
  id: "speakpractice", subject: "speak", kind: "practice", title: "Practice: prepare and give a speech", time: 30, total: 20,
  intro: "Choose one speech. Prepare it with keywords only, say it out loud in three minutes, then mark yourself. The format and points are my own.",
  sections: [{ title: "Speech", pts: 20, choose: true, items: [
    { q: "1. Informative: teach us how to do something you do well.", pts: 20, a: "<b>Mark it out of 20:</b><br><b>Opening, 4:</b> attention getter, topic, credibility, preview.<br><b>Body, 6:</b> 2 to 4 clear points, one pattern, signposts between them.<br><b>Closing, 3:</b> review and a memorable last line.<br><b>Voice, 3:</b> pace, pauses, volume.<br><b>Body language, 2:</b> eye contact, steady posture.<br><b>Purpose, 2:</b> you explained, you didn't try to persuade." },
    { q: "2. Argumentative: convince us to change one habit on campus.", pts: 20, a: "<b>Mark it out of 20:</b><br><b>Opening, 4:</b> attention and a clear position.<br><b>Reasons, 6:</b> claim, evidence and the link between them.<br><b>The other side, 3:</b> you raised and answered one objection.<br><b>Call to action, 3:</b> specific and possible today.<br><b>Delivery, 4:</b> voice, pauses, eye contact." }
  ]}]
},
{
  id: "frexam", subject: "fr", kind: "past", fr: true, title: "Examen de français, S3", time: 90, total: 20,
  intro: "Garde ta feuille près de toi : le texte « L'équilibre intérieur » est dessus. Les réponses sont proposées ici, ce n'est pas un corrigé officiel.",
  sections: [
    { title: "I. Compréhension de l'écrit", pts: 6, items: [
      { q: "1. Quel est le thème principal du texte ?", pts: 1, a: "Le texte traite de l'équilibre intérieur : il montre qu'il se construit en apprenant à reconnaître et à gérer ses émotions." },
      { q: "2. Pourquoi l'équilibre intérieur ne signifie-t-il pas la suppression des émotions difficiles ?", pts: 1, a: "Parce que ces émotions font partie de la vie. Être équilibré, c'est les reconnaître et apprendre à les réguler, pas les faire disparaître." },
      { q: "3. Relevez deux comportements d'un étudiant équilibré.", pts: 1, a: "Par exemple : il connaît ses limites, il analyse ses erreurs, il sait demander de l'aide, il garde son autonomie. (Deux suffisent. Comme la consigne dit « relevez », copie les mots exacts de ta feuille.)" },
      { q: "4. Identifiez deux manifestations du déséquilibre intérieur.", pts: 1, a: "Par exemple : une inquiétude qui dure, une grande irritabilité, une perte de motivation, la recherche constante de l'approbation des autres, l'évitement des difficultés. (Deux suffisent.)" },
      { q: "5. Quel est le lien entre la régulation émotionnelle et les apprentissages ?", pts: 1, a: "Quand un étudiant gère ses émotions, il se concentre mieux et persévère. Au contraire, la peur de l'échec ou l'inquiétude perturbent son travail." },
      { q: "6. Reformulez l'idée principale du dernier paragraphe.", pts: 1, a: "Exemple : Trouver son équilibre prend du temps. Il faut se connaître, écouter ses besoins et savoir s'adapter pour mieux vivre avec soi et avec les autres." }
    ]},
    { title: "II. Classes et fonctions grammaticales", pts: 4, items: [
      { q: "Donnez la classe et la fonction de l'élément en gras.", each: 1, rows: [["<b>Un étudiant équilibré</b> reconnaît ses limites.","groupe nominal, sujet (du verbe reconnaître)","nominal sujet"],["Il analyse <b>ses erreurs</b>.","groupe nominal, COD (du verbe analyser)","nominal cod/direct"],["Cette attitude semble <b>bénéfique</b>.","adjectif qualificatif, attribut du sujet","adjectif attribut"],["Il travaille <b>avec persévérance</b>.","groupe prépositionnel, complément circonstanciel de manière","prépositionnel manière"]] }
    ]},
    { title: "III. Conjugaison", pts: 4, items: [
      { q: "Conjuguez au temps indiqué.", each: .5, rows: [["1. Les étudiants (apprendre) … <small>présent</small>","apprennent","=apprennent"],["2. Nous (réagir) … <small>imparfait</small>","réagissions","=réagissions"],["3. Tu (acquérir) … <small>futur simple</small>","acquerras","=acquerras"],["4. Il (comprendre) … <small>passé simple</small>","comprit","=comprit"],["5. Elle (surmonter) … <small>passé composé</small>","a surmonté","=a surmonté"],["6. Vous (prendre) … <small>plus-que-parfait</small>","aviez pris","=aviez pris"],["7. Ils (terminer) … <small>futur antérieur</small>","auront terminé","=auront terminé"],["8. Dès qu'il (finir) … <small>passé antérieur</small>","eut fini","=eut fini"]] }
    ]},
    { title: "IV. Production écrite", pts: 6, items: [
      { q: "Texte argumentatif de 200 à 250 mots : comment se manifestent l'équilibre et le déséquilibre intérieurs chez l'humain ?", pts: 6, lines: 10, a: "<b>Note-toi sur 6 :</b><br><b>Pertinence et argumentation, 3 :</b> les deux aspects sont traités, chacun avec un exemple précis.<br><b>Organisation, 1 :</b> introduction, développement, conclusion, connecteurs.<br><b>Langue, 2 :</b> accords, temps, accents.<br><br>Un texte modèle complet se trouve dans le chapitre <a href='#redaction-exam'>Compréhension et texte argumentatif</a>." }
    ]}
  ]
},
{
  id: "frpractice", subject: "fr", kind: "practice", fr: true, title: "Examen d'entraînement, même format", time: 90, total: 20,
  intro: "Un nouveau texte et de nouvelles phrases, avec le même barème que l'examen de S3.",
  text: "<h3>Oser essayer</h3><p>Avant de prendre la parole devant la classe, Salma a toujours les mains froides. Elle a longtemps cru que les autres étaient calmes et qu'elle seule avait peur. Un jour, une camarade lui a avoué qu'elle tremblait, elle aussi. Cette confidence a tout changé.</p><p>La confiance ne consiste pas à ne jamais douter. Elle consiste à agir malgré le doute. Celui qui attend d'être parfaitement prêt n'essaie rien, et celui qui n'essaie rien n'apprend pas. L'erreur devient alors une étape, et non une honte.</p><p>À l'inverse, la peur du jugement peut enfermer. On évite les questions, on se compare, on se tait. Peu à peu, le silence donne l'impression d'être incapable, alors qu'on manque seulement d'entraînement.</p><p>Salma a commencé par une phrase, puis par un court exposé. Aujourd'hui, ses mains sont encore froides, mais sa voix ne s'arrête plus.</p>",
  sections: [
    { title: "I. Compréhension de l'écrit", pts: 6, items: [
      { q: "1. Quel est le thème principal du texte ?", pts: 1, a: "Le texte traite de la confiance en soi et montre qu'elle se gagne en agissant malgré la peur." },
      { q: "2. Pourquoi la confidence de la camarade a-t-elle « tout changé » ?", pts: 1, a: "Parce que Salma a compris qu'elle n'était pas la seule à avoir peur." },
      { q: "3. Relevez deux effets de la peur du jugement.", pts: 1, a: "Deux parmi : « On évite les questions », « on se compare », « on se tait »." },
      { q: "4. Comment le texte définit-il la confiance ?", pts: 1, a: "La confiance n'est pas l'absence de doute, c'est la capacité d'agir même quand on doute." },
      { q: "5. Expliquez : « L'erreur devient alors une étape, et non une honte. »", pts: 1, a: "Se tromper fait partie de l'apprentissage. Il ne faut pas en avoir honte, car l'erreur aide à progresser." },
      { q: "6. Reformulez l'idée principale du dernier paragraphe.", pts: 1, a: "Exemple : Salma a avancé petit à petit. Elle ressent encore du stress, mais il ne l'empêche plus de parler." }
    ]},
    { title: "II. Classes et fonctions grammaticales", pts: 4, items: [
      { q: "Donnez la classe et la fonction de l'élément en gras.", each: 1, rows: [["<b>La peur du jugement</b> enferme.","groupe nominal, sujet","nominal sujet"],["Elle prépare <b>un court exposé</b>.","groupe nominal, COD","nominal cod/direct"],["Salma devient <b>courageuse</b>.","adjectif qualificatif, attribut du sujet","adjectif attribut"],["Elle parle <b>devant la classe</b>.","groupe prépositionnel, complément circonstanciel de lieu","prépositionnel lieu"]] }
    ]},
    { title: "III. Conjugaison", pts: 4, items: [
      { q: "Conjuguez au temps indiqué.", each: .5, rows: [["1. Elles (prendre) … la parole. <small>présent</small>","prennent","=prennent"],["2. Vous (choisir) … le silence. <small>imparfait</small>","choisissiez","=choisissiez"],["3. Je (pouvoir) … répondre. <small>futur simple</small>","pourrai","=pourrai"],["4. Il (vouloir) … essayer. <small>passé simple</small>","voulut","=voulut"],["5. Elle (venir) … au tableau. <small>passé composé</small>","est venue","=est venue"],["6. Nous (comprendre) … la leçon. <small>plus-que-parfait</small>","avions compris","=avions compris"],["7. Tu (réussir) … avant l'été. <small>futur antérieur</small>","auras réussi","=auras réussi"],["8. Quand ils (parler) …, elle sourit. <small>passé antérieur</small>","eurent parlé","=eurent parlé"]] }
    ]},
    { title: "IV. Production écrite", pts: 6, items: [
      { q: "Texte argumentatif de 200 à 250 mots : la confiance en soi est-elle nécessaire pour réussir ses études ?", pts: 6, lines: 10, a: "<b>Plan possible :</b><br><b>Introduction :</b> la peur de se tromper touche beaucoup d'étudiants. La confiance est-elle indispensable ?<br><b>1. Oui, elle aide :</b> elle permet de participer, de poser des questions, de persévérer. Exemple : un exposé préparé et présenté malgré le stress.<br><b>2. Mais elle ne suffit pas :</b> sans travail, elle devient de l'orgueil. Exemple : un étudiant trop sûr de lui qui ne révise pas.<br><b>Conclusion :</b> la confiance et l'effort vont ensemble.<br><br><b>Note-toi sur 6 :</b> argumentation 3, organisation 1, langue 2." }
    ]}
  ]
}
];

/* Chapters that match the list of exam topics */
const ON_LIST = ["sounds","distribution","syllables","phonetics","vowels","coarticulation","morphemes","morphs","wordformation","syntax","meso","egypt","china","pillars","greece","islam"];
