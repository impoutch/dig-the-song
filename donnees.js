// Tout le contenu de l’appli. Pour ajouter un album : une entrée dans albums, ses morceaux dans chansons,
// et au besoin un artiste, une référence et ses éléments. Une référence peut être un livre, un événement, un film,
// un mythe, un lieu, une personne… : son champ genre décide où elle se range (auteur est facultatif).
const DATA={
 "artistes": {
  "angra": {
   "nom": "Angra",
   "info": "Power métal progressif · Brésil",
   "liens": [
    {
     "titre": "Angra, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Angra_(groupe)",
     "note": "En français"
    }
   ]
  },
  "u2": {
   "nom": "U2",
   "info": "Rock · Irlande",
   "liens": [
    {
     "titre": "Site officiel de U2",
     "url": "https://www.u2.com/",
     "note": "En anglais"
    },
    {
     "titre": "U2, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/U2",
     "note": "En français"
    }
   ]
  },
  "lennon": {
   "nom": "John Lennon et Yoko Ono",
   "info": "Rock · Royaume-Uni, Japon, États-Unis",
   "liens": [
    {
     "titre": "Site officiel de John Lennon",
     "url": "https://www.johnlennon.com/",
     "note": "En anglais"
    },
    {
     "titre": "John Lennon, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/John_Lennon",
     "note": "En français"
    },
    {
     "titre": "Yoko Ono, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Yoko_Ono",
     "note": "En français"
    }
   ]
  },
  "wings": {
   "nom": "Wings",
   "info": "Rock · Royaume-Uni",
   "liens": [
    {
     "titre": "Site officiel de Paul McCartney",
     "url": "https://www.paulmccartney.com/",
     "note": "En anglais"
    },
    {
     "titre": "Wings, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Wings_(groupe)",
     "note": "En français"
    }
   ]
  },
  "maiden": {
   "nom": "Iron Maiden",
   "info": "Heavy métal · Angleterre",
   "liens": [
    {
     "titre": "Site officiel d’Iron Maiden",
     "url": "https://www.ironmaiden.com/",
     "note": "En anglais"
    },
    {
     "titre": "Iron Maiden, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Iron_Maiden",
     "note": "En français"
    }
   ]
  },
  "rush": {
   "nom": "Rush",
   "info": "Rock progressif · Canada",
   "liens": [
    {
     "titre": "Site officiel de Rush",
     "url": "https://www.rush.com/",
     "note": "En anglais"
    },
    {
     "titre": "Rush, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Rush_(groupe)",
     "note": "En français"
    }
   ]
  },
  "direstraits": {
   "nom": "Dire Straits",
   "info": "Rock · Royaume-Uni",
   "liens": [
    {
     "titre": "Site officiel de Mark Knopfler",
     "url": "https://www.markknopfler.com/",
     "note": "En anglais"
    },
    {
     "titre": "Dire Straits, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Dire_Straits",
     "note": "En français"
    }
   ]
  },
  "shaman": {
   "nom": "Shaman",
   "info": "Power métal progressif · Brésil",
   "liens": [
    {
     "titre": "Chaîne officielle de Shaman",
     "url": "https://www.youtube.com/channel/UC8CDQoCmPXX4XnWlLplQ1OA",
     "note": "Sur YouTube"
    },
    {
     "titre": "Shaman, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Shaman_(band)",
     "note": "En anglais"
    }
   ]
  },
  "avantasia": {
   "nom": "Avantasia",
   "info": "Metal opera · Allemagne",
   "liens": [
    {
     "titre": "Chaîne officielle d’Avantasia",
     "url": "https://www.youtube.com/channel/UCNEStAEX0fKYbZIXTAW8Juw",
     "note": "Sur YouTube"
    },
    {
     "titre": "Avantasia, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Avantasia",
     "note": "En français"
    }
   ]
  }
 },
 "albums": {
  "somewhereintime": {
   "titre": "Somewhere in Time",
   "artiste": "maiden",
   "annee": 1986,
   "info": "Sixième album studio",
   "couleur": "#4f7fb8",
   "texte": "",
   "sources": [
    "siwp",
    "siit"
   ]
  },
  "ironmaiden1980": {
   "titre": "Iron Maiden",
   "artiste": "maiden",
   "annee": 1980,
   "info": "Premier album studio",
   "couleur": "#b8953f",
   "texte": "",
   "sources": [
    "iawp",
    "iait"
   ]
  },
  "killers": {
   "titre": "Killers",
   "artiste": "maiden",
   "annee": 1981,
   "info": "Deuxième album studio",
   "couleur": "#c77b3a",
   "texte": "",
   "sources": [
    "klwp",
    "klit"
   ]
  },
  "numberofthebeast": {
   "titre": "The Number of the Beast",
   "artiste": "maiden",
   "annee": 1982,
   "info": "Troisième album studio",
   "couleur": "#4f7fb0",
   "texte": "",
   "sources": [
    "nbwp",
    "nbit"
   ]
  },
  "pieceofmind": {
   "titre": "Piece of Mind",
   "artiste": "maiden",
   "annee": 1983,
   "info": "Quatrième album studio",
   "couleur": "#c9b27a",
   "texte": "",
   "sources": [
    "pmwp",
    "pmbg"
   ]
  },
  "powerslave": {
   "titre": "Powerslave",
   "artiste": "maiden",
   "annee": 1984,
   "info": "Cinquième album studio",
   "couleur": "#d9a441",
   "texte": "",
   "sources": [
    "pswp",
    "pshf"
   ]
  },
  "communique": {
   "titre": "Communiqué",
   "artiste": "direstraits",
   "annee": 1979,
   "info": "Deuxième album studio",
   "couleur": "#5b8fb5",
   "texte": "",
   "sources": [
    "cqwp"
   ]
  },
  "direstraits1978": {
   "titre": "Dire Straits",
   "artiste": "direstraits",
   "annee": 1978,
   "info": "Premier album studio",
   "couleur": "#b5654a",
   "texte": "",
   "sources": [
    "dswp",
    "dslou"
   ]
  },
  "oneverystreet": {
   "titre": "On Every Street",
   "artiste": "direstraits",
   "annee": 1991,
   "info": "Sixième et dernier album studio",
   "couleur": "#c99a5b",
   "texte": "",
   "sources": [
    "oewp",
    "oebbc"
   ]
  },
  "loveovergold": {
   "titre": "Love over Gold",
   "artiste": "direstraits",
   "annee": 1982,
   "info": "Quatrième album studio",
   "couleur": "#8f84c9",
   "texte": "",
   "sources": [
    "lgwp",
    "lgsan"
   ]
  },
  "brothersinarms": {
   "titre": "Brothers in Arms",
   "artiste": "direstraits",
   "annee": 1985,
   "info": "Cinquième album studio",
   "couleur": "#6f93c4",
   "texte": "",
   "sources": [
    "bawp",
    "baloud"
   ]
  },
  "lostinspace1": {
   "titre": "Lost in Space (Part I)",
   "artiste": "avantasia",
   "annee": 2007,
   "info": "Mini-album",
   "couleur": "#5a6fa8",
   "texte": "",
   "autres": [
    {
     "no": 1,
     "id": "lost-in-space",
     "duree": "3:52"
    },
    {
     "no": 3,
     "id": "another-angel-down",
     "duree": "5:42"
    }
   ],
   "sources": [
    "lawp"
   ]
  },
  "lostinspace2": {
   "titre": "Lost in Space (Part II)",
   "artiste": "avantasia",
   "annee": 2007,
   "info": "Mini-album",
   "couleur": "#8a5aa8",
   "texte": "",
   "autres": [
    {
     "no": 1,
     "id": "lost-in-space",
     "duree": "3:52"
    },
    {
     "no": 2,
     "id": "promised-land",
     "duree": "4:52"
    },
    {
     "no": 6,
     "id": "lost-in-space",
     "titre": "Lost in Space (en direct du studio)",
     "duree": "4:36"
    }
   ],
   "sources": [
    "lbwp"
   ]
  },
  "herebedragons": {
   "titre": "Here Be Dragons",
   "artiste": "avantasia",
   "annee": 2025,
   "info": "Dixième album studio",
   "couleur": "#b0603f",
   "texte": "",
   "sources": [
    "hdwp",
    "hdbc",
    "hdlm"
   ]
  },
  "moonflower": {
   "titre": "A Paranormal Evening with the Moonflower Society",
   "artiste": "avantasia",
   "annee": 2022,
   "info": "Neuvième album studio",
   "couleur": "#8a7fb8",
   "texte": "Un album proche de Moonglow, par son ambiance et ses thèmes. Il n’y a pas une seule grande histoire : chaque chanson raconte la sienne. La « Moonflower Society », la société de la fleur de lune, ce sont les amis invisibles que Tobias Sammet imaginait autour de lui, la nuit, dans son studio, pendant la pandémie. Un thème revient souvent : rester soi-même dans un monde qui veut nous mettre dans un moule.",
   "sources": [
    "mfwp",
    "mflg",
    "mflm",
    "mfm1"
   ]
  },
  "moonglow": {
   "titre": "Moonglow",
   "artiste": "avantasia",
   "annee": 2019,
   "info": "Huitième album studio",
   "couleur": "#4f8f8a",
   "texte": "Une créature est jetée dans un monde brillant où elle ne trouve pas sa place. Elle se cache dans la nuit, à la lumière de la lune, et y découvre un autre monde. Ce n’est pas une histoire racontée étape par étape : chaque chanson est une image de ce que la créature a dans la tête. Tobias Sammet y a aussi mis ses propres sentiments. Il s’est inspiré de vieux romans d’horreur, surtout ceux de l’Angleterre de la fin du 19e siècle.",
   "sources": [
    "mgwp",
    "mgmr",
    "mgtu",
    "mgmn"
   ]
  },
  "ghostlights": {
   "titre": "Ghostlights",
   "artiste": "avantasia",
   "annee": 2016,
   "info": "Septième album studio",
   "couleur": "#6f8fb5",
   "texte": "La fin de l’histoire commencée sur The Mystery of Time. Aaron Blackwell, un jeune scientifique du 19e siècle, a rejoint un groupe de savants. Ils veulent changer la façon dont les gens sentent passer le temps, pour que tout le monde se comprenne mieux. Mais leur chef cherche en fait à contrôler la société. Chaque chanson est une étape du voyage d’Aaron, toujours partagé entre la science et la foi. Tobias Sammet chante Aaron. Les invités jouent des savants, un horloger ou des voix comme la Tentation et le Cauchemar. La fin reste ouverte : Sammet laisse chacun l’imaginer.",
   "sources": [
    "ghwp",
    "ghnb",
    "ghmg",
    "bvwp"
   ]
  },
  "mysteryoftime": {
   "titre": "The Mystery of Time",
   "artiste": "avantasia",
   "annee": 2013,
   "info": "Sixième album studio",
   "couleur": "#7f9a6b",
   "texte": "Une petite ville d’Angleterre, au 19e siècle. Aaron Blackwell, un jeune scientifique, remarque que le temps passe de plus en plus vite et que les gens ne pensent plus à l’essentiel. Quelqu’un semble leur voler du temps. Il cherche à comprendre le lien entre le temps, la science et Dieu. Un vieil antiquaire le met sur une piste, mais des hommes puissants veulent l’attirer dans leur projet. Tobias Sammet chante Aaron. Les invités jouent les autres personnages, et certains sont des voix dans sa tête. La fin de l’histoire se trouve sur l’album suivant, Ghostlights.",
   "sources": [
    "bvhi",
    "bvmg",
    "bvtm",
    "bvgh",
    "bvwp"
   ]
  },
  "angelofbabylon": {
   "titre": "Angel of Babylon",
   "artiste": "avantasia",
   "annee": 2010,
   "info": "Cinquième album studio",
   "couleur": "#c98a4b",
   "texte": "La fin de l’histoire commencée sur The Scarecrow et poursuivie sur The Wicked Symphony. L’Épouvantail, un musicien mal aimé, a tout sacrifié pour la gloire. Il passe de l’ivresse du pouvoir aux regrets, et il se demande si cela en valait la peine. Tobias Sammet chante l’Épouvantail et Jørn Lande, Méphistophélès, le démon qui le tente. À la fin, il part chercher un endroit où être enfin en paix : l’Arcadie.",
   "sources": [
    "bumi",
    "bugr",
    "bupe",
    "buwp"
   ]
  },
  "wickedsymphony": {
   "titre": "The Wicked Symphony",
   "artiste": "avantasia",
   "annee": 2010,
   "info": "Quatrième album studio",
   "couleur": "#b0566a",
   "texte": "La suite de l’histoire de The Scarecrow. L’Épouvantail, un musicien isolé et mal aimé, est devenu célèbre. Plus il a de succès, plus la tentation est forte. Chaque chanson montre un moment de sa vie : sa colère, son ivresse, ses regrets. Tobias Sammet chante l’Épouvantail. Les invités sont les voix autour de lui ou dans sa tête, comme Méphistophélès, chanté par Jørn Lande. L’histoire se termine sur Angel of Babylon, sorti le même jour.",
   "sources": [
    "btmi",
    "btgr",
    "btpe",
    "btwp"
   ]
  },
  "scarecrow": {
   "titre": "The Scarecrow",
   "artiste": "avantasia",
   "annee": 2008,
   "info": "Troisième album studio",
   "couleur": "#d8a548",
   "texte": "Une nouvelle histoire, sans lien avec The Metal Opera. Un jeune homme ne perçoit pas le monde comme les autres. Il grandit seul et coupé des autres : c’est lui, l’Épouvantail. La femme qu’il aime ne l’aime pas en retour. Alors il crée de la musique pour se faire aimer. Il devient célèbre, mais plus il monte, plus il s’approche de la tentation. Tobias Sammet chante l’Épouvantail. L’histoire continue sur deux autres albums, The Wicked Symphony et Angel of Babylon.",
   "sources": [
    "bsmr",
    "bsbb",
    "bswp",
    "bsgr"
   ]
  },
  "metalopera2": {
   "titre": "The Metal Opera Part II",
   "artiste": "avantasia",
   "annee": 2002,
   "info": "Deuxième album studio",
   "couleur": "#5f8fb5",
   "texte": "La suite et la fin de l’histoire commencée sur The Metal Opera. On est toujours en 1602. Gabriel, le jeune religieux, a volé un sceau au pape pour sauver le monde d’Avantasia. Mais Anna, sa sœur par alliance, est encore en prison à Mayence. Gabriel veut comprendre, puis libérer des âmes prisonnières sous Rome, avant de la retrouver. Tobias Sammet chante Gabriel. Un nouveau personnage arrive : l’Arbre de la connaissance, chanté par Bob Catley, du groupe Magnum.",
   "sources": [
    "awde",
    "awwp",
    "awa2"
   ]
  },
  "metalopera": {
   "titre": "The Metal Opera",
   "artiste": "avantasia",
   "annee": 2001,
   "info": "Premier album studio",
   "couleur": "#b5872c",
   "texte": "Mayence, en Allemagne, en 1602. Gabriel Laymann, un jeune religieux débutant, participe à la chasse aux sorcières. Puis il découvre qu’Anna, sa sœur par alliance, est accusée elle aussi. Il lit un livre interdit et finit en prison, où un druide, Lugaid, lui parle d’un autre monde : Avantasia. Chaque personnage a son chanteur : Tobias Sammet est Gabriel, Michael Kiske, la voix de Helloween à la fin des années 1980, est Lugaid et Andre Matos est l’elfe Elderane. Sammet dit s’être servi de cette époque pour parler de la nôtre. L’histoire continue sur un deuxième album.",
   "sources": [
    "avde",
    "avwp",
    "avwd",
    "avbw"
   ]
  },
  "whenforever": {
   "titre": "When Forever Comes",
   "artiste": "shaman",
   "annee": 2026,
   "info": "Single",
   "couleur": "#5b86d8"
  },
  "rescue": {
   "titre": "Rescue",
   "artiste": "shaman",
   "annee": 2022,
   "info": "Cinquième album studio",
   "couleur": "#c9a13b",
   "texte": "Andre Matos, le premier chanteur du groupe, meurt en juin 2019, en pleine tournée de retrouvailles. Alírio Netto prend sa place. Selon lui, les paroles parlent de la perte et des étapes du deuil, mais sans être négatives. Un critique rapporte qu’Alírio a fait parler les autres musiciens de ce qu’ils ressentaient, sans qu’ils s’en aperçoivent. Il a ensuite écrit des paroles inspirées de chacun.",
   "sources": [
    "saan",
    "sabr",
    "sawm"
   ]
  },
  "origins": {
   "titre": "Origins",
   "artiste": "shaman",
   "annee": 2010,
   "info": "Quatrième album studio",
   "couleur": "#3aa7b8",
   "texte": "L’histoire d’Amagat, le vieux chaman qu’on voit sur les pochettes précédentes du groupe. Il est ici un jeune garçon de Sibérie. Arrivé à l’âge de devenir guerrier, il croit qu’il n’a pas sa place dans sa tribu et il s’enfuit. Il passe par dix étapes, une par titre, jusqu’à l’illumination. Il revient alors chez lui comme guide spirituel. C’est la vision du groupe, pas un vieux récit de Sibérie.",
   "sources": [
    "orit",
    "orbl",
    "orrb"
   ]
  },
  "immortal": {
   "titre": "Immortal",
   "artiste": "shaman",
   "annee": 2007,
   "info": "Troisième album studio",
   "couleur": "#d9652b",
   "texte": "Le premier album sans Andre Matos. Le nouveau chanteur s’appelle Thiago Bianchi. Plusieurs chansons parlent du chamanisme. Le batteur, Ricardo Confessori, y tient : c’est pour ça qu’il a voulu garder le nom Shaman. La chanson Immortal, dit-il, affirme que notre volonté est immortelle : quand on met toute son énergie dans une pensée, elle résonne pour toujours dans l’univers.",
   "sources": [
    "imit",
    "imdc"
   ]
  },
  "reason": {
   "titre": "Reason",
   "artiste": "shaman",
   "annee": 2005,
   "info": "Deuxième album studio, sous le nom Shaaman",
   "couleur": "#b9a48a",
   "sources": [
    "rndc",
    "rnig",
    "rnit",
    "reci"
   ],
   "texte": "En 2005, le groupe ajoute un « a » à son nom et devient Shaaman. Selon Andre Matos, c’est une précaution : plusieurs sociétés s’appelaient déjà Shaman. Le nom se prononce pareil. Le groupe redevient Shaman en 2007 avec Immortal, mais seul le batteur Ricardo Confessori est encore là."
  },
  "ritual": {
   "titre": "Ritual",
   "artiste": "shaman",
   "annee": 2002,
   "info": "Premier album studio",
   "couleur": "#e0662f",
   "texte": "Pendant un an, Andre Matos lit des livres sur les rites et les croyances du monde entier. Il en retient une idée : partout et à toutes les époques, les humains ont les mêmes besoins spirituels. Il compare l’album à un livre. Chaque chanson est un chapitre, entre chamanisme, mysticisme, rituels et religions.",
   "sources": [
    "rimt",
    "riwh"
   ]
  },
  "cyclesofpain": {
   "titre": "Cycles of Pain",
   "artiste": "angra",
   "annee": 2023,
   "info": "Dixième album studio",
   "couleur": "#d9694f",
   "texte": "« Les cycles de la douleur ». En 2019, le guitariste Rafael Bittencourt perd son père, puis Andre Matos, le premier chanteur d’Angra. La pandémie arrive ensuite. L’album regarde la douleur sous plusieurs angles : ce qui blesse, ce qui reste et ce qui guérit.",
   "sources": [
    "cphf",
    "cprm"
   ]
  },
  "omni2018": {
   "titre": "ØMNI",
   "artiste": "angra",
   "annee": 2018,
   "info": "Neuvième album studio",
   "couleur": "#5fb0c9",
   "texte": "« Omni » veut dire « tout » en latin. L’album raconte de petites histoires de science-fiction qui se passent toutes en même temps, à des époques différentes. En 2046, une intelligence artificielle permet aux humains d’aujourd’hui de parler avec ceux du futur. On croise des voyageurs du temps, des hommes des cavernes et des guerriers.",
   "sources": [
    "oman",
    "omot"
   ]
  },
  "secretgarden": {
   "titre": "Secret Garden",
   "artiste": "angra",
   "annee": 2014,
   "info": "Huitième album studio",
   "couleur": "#8f7bd0",
   "texte": "L’album raconte une histoire inventée, celle de Morten. Ce scientifique ne croit pas en Dieu. Il perd sa femme dans un accident de voiture. Il conduisait et se sent coupable. Un ange vient le consoler, mais il se demande si c’est son cerveau qui l’invente.",
   "sources": [
    "sgmm",
    "sgwh",
    "sgan"
   ]
  },
  "auroraconsurgens": {
   "titre": "Aurora Consurgens",
   "artiste": "angra",
   "annee": 2006,
   "info": "Sixième album studio",
   "couleur": "#d98e3f",
   "texte": "La plupart des chansons parlent de ce qui se passe dans la tête : la peur, la tristesse, la folie. L’album ne raconte pas une seule histoire. Son titre et l’image de sa pochette viennent d’un vieux livre d’alchimie.",
   "sources": [
    "acurb",
    "acubl",
    "acwh",
    "acuwe"
   ]
  },
  "huntersandprey": {
   "titre": "Hunters and Prey",
   "artiste": "angra",
   "annee": 2002,
   "info": "EP, un disque plus court qu’un album",
   "couleur": "#8fae4b",
   "sources": [
    "hpdc",
    "hpdd"
   ]
  },
  "rebirth": {
   "titre": "Rebirth",
   "artiste": "angra",
   "annee": 2001,
   "info": "Quatrième album studio",
   "couleur": "#6fb1d6",
   "texte": "Une histoire racontée à l’envers. Le monde a été détruit, et les survivants le reconstruisent. Elle commence avec la dernière chanson, « Visions Prelude », et se termine avec « Nova Era ». C’est aussi l’histoire du groupe, qui venait de perdre trois musiciens sur cinq.",
   "sources": [
    "rewh",
    "rers",
    "rera"
   ]
  },
  "fireworks": {
   "titre": "Fireworks",
   "artiste": "angra",
   "annee": 1998,
   "info": "Troisième album studio",
   "couleur": "#e2a13a",
   "sources": [
    "fwdc",
    "fwim",
    "fwrf"
   ]
  },
  "freedomcall": {
   "titre": "Freedom Call",
   "artiste": "angra",
   "annee": 1996,
   "info": "EP, un disque plus court qu’un album",
   "couleur": "#3f86c4",
   "sources": [
    "fcdc",
    "fcdf",
    "fcub"
   ]
  },
  "angelscry": {
   "titre": "Angels Cry",
   "artiste": "angra",
   "annee": 1993,
   "info": "Premier album studio",
   "couleur": "#e0763f",
   "sources": [
    "acdc",
    "acwp",
    "acim",
    "acrb",
    "acmm"
   ]
  },
  "templeofshadows": {
   "titre": "Temple of Shadows",
   "artiste": "angra",
   "annee": 2004,
   "info": "Cinquième album studio",
   "couleur": "#b8433a",
   "texte": "L’histoire inventée d’un croisé, le Chasseur d’ombres, qui se met à douter de l’Église. Rafael Bittencourt s’en sert pour parler du fanatisme religieux et des guerres de son époque, comme celle d’Irak. Le livret raconte l’histoire entre les chansons, avec des retours en arrière et des sauts dans le temps.",
   "sources": [
    "tsli",
    "tscr",
    "tsim"
   ]
  },
  "holyland": {
   "titre": "Holy Land",
   "artiste": "angra",
   "annee": 1996,
   "info": "Deuxième album studio",
   "couleur": "#e3b35c",
   "texte": "Un album sur l’arrivée des Européens au Brésil. Pour l’écrire, Andre Matos s’est plongé dans de vieilles encyclopédies et des livres, puis le groupe a imaginé la rencontre avec les peuples autochtones et la nature sauvage. Le livret cite deux vers de « <a href=\"https://en.wikipedia.org/wiki/Mar_Português\">Mar Português</a> », de Fernando Pessoa : la mer porte le danger, mais le ciel s’y reflète.",
   "sources": [
    "hlrc",
    "hlrh",
    "hldc"
   ]
  },
  "aqua": {
   "titre": "Aqua",
   "artiste": "angra",
   "annee": 2010,
   "info": "Septième album studio",
   "texte": "L’album s’inspire de La Tempête, une pièce de Shakespeare. Prospero, un magicien, vit en exil sur une île avec sa fille Miranda. Il déchaîne une tempête pour se venger du frère qui lui a volé sa place. Il a deux serviteurs : Ariel, un esprit de l’air, et Caliban, né sur l’île. Un ami du groupe voulait en tirer une bande dessinée et leur a raconté la pièce. Fascinés, les musiciens l’ont lue, puis ont écrit les paroles à plusieurs.",
   "sources": [
    "sot",
    "bl"
   ],
   "couleur": "#ff8a70"
  },
  "war": {
   "titre": "War",
   "artiste": "u2",
   "annee": 1983,
   "info": "Troisième album studio",
   "couleur": "#e0554a"
  },
  "nyc": {
   "titre": "Some Time in New York City",
   "artiste": "lennon",
   "annee": 1972,
   "info": "Double album ; ici, le disque studio",
   "couleur": "#e8d9a8"
  },
  "ireland": {
   "titre": "Give Ireland Back to the Irish",
   "artiste": "wings",
   "annee": 1972,
   "info": "Single",
   "couleur": "#7fc08a"
  },
  "seventhson": {
   "titre": "Seventh Son of a Seventh Son",
   "artiste": "maiden",
   "annee": 1988,
   "info": "Septième album studio",
   "couleur": "#8fd0ea",
   "texte": "Un album sur le septième fils d’un septième fils, à qui le folklore prête des pouvoirs. Steve Harris lit un roman sur le sujet et en parle à Bruce Dickinson, qui propose d’en tirer tout un disque. Mais Dickinson reconnaît que l’histoire n’est pas allée jusqu’au bout : certaines chansons suivent ce personnage, d’autres non.",
   "sources": [
    "wss7",
    "lou"
   ]
  },
  "moving": {
   "titre": "Moving Pictures",
   "artiste": "rush",
   "annee": 1981,
   "info": "Huitième album studio",
   "couleur": "#d9573c"
  },
  "movies": {
   "titre": "Making Movies",
   "artiste": "direstraits",
   "annee": 1980,
   "info": "Troisième album studio",
   "couleur": "#e6a4b8"
  }
 },
 "references": {
  "bloodysunday": {
   "titre": "Le Bloody Sunday de Derry",
   "genre": "Événements",
   "info": "30 janvier 1972 · Irlande du Nord",
   "texte": "Le 30 janvier 1972, à Derry, en Irlande du Nord, des soldats britanniques tirent sur des gens qui manifestent pour leurs droits. Treize personnes meurent. En 2010, une enquête conclut qu’aucune des victimes ne menaçait les soldats.",
   "sources": [
    "sav",
    "sv2",
    "jud",
    "cain",
    "wbs"
   ],
   "mini": "Le 30 janvier 1972, à Derry, en Irlande du Nord, des soldats britanniques tirent sur des gens qui manifestent pour leurs droits. Treize personnes meurent. En 2010, une enquête conclut qu’aucune des victimes ne menaçait les soldats.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Bloody_Sunday_(1972)"
   ]
  },
  "tempete": {
   "titre": "La Tempête",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1611",
   "texte": "Une pièce de Shakespeare. Prospero, un magicien exilé sur une île avec sa fille, déclenche une tempête pour faire échouer ses ennemis chez lui. Va-t-il se venger ou pardonner ?",
   "mini": "Une pièce de Shakespeare. Prospero, un magicien exilé sur une île avec sa fille, déclenche une tempête pour faire échouer ses ennemis chez lui. Va-t-il se venger ou pardonner ?",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Temp%C3%AAte_(Shakespeare)"
   ]
  },
  "cesar": {
   "titre": "Jules César",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1599",
   "texte": "Une pièce de Shakespeare. Des sénateurs tuent Jules César de peur qu’il devienne roi. Puis Marc Antoine, son ami, parle à la foule, et tout Rome se retourne contre eux.",
   "mini": "Une pièce de Shakespeare. Des sénateurs tuent Jules César de peur qu’il devienne roi. Puis Marc Antoine, son ami, parle à la foule, et tout Rome se retourne contre eux.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Jules_C%C3%A9sar_(Shakespeare)"
   ]
  },
  "commeilvousplaira": {
   "titre": "Comme il vous plaira",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1599",
   "texte": "Une comédie de Shakespeare. Chassés de la cour, des exilés vivent en forêt, où l’on se déguise et où l’on tombe amoureux. L’un d’eux y compare la vie à une pièce de théâtre.",
   "mini": "Une comédie de Shakespeare. Chassés de la cour, des exilés vivent en forêt, où l’on se déguise et où l’on tombe amoureux. L’un d’eux y compare la vie à une pièce de théâtre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Comme_il_vous_plaira"
   ]
  },
  "romeo": {
   "titre": "Roméo et Juliette",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1595",
   "texte": "Une pièce de Shakespeare. À Vérone, deux jeunes gens de familles ennemies s’aiment et se marient en secret. Leur histoire finit très mal.",
   "mini": "Une pièce de Shakespeare. À Vérone, deux jeunes gens de familles ennemies s’aiment et se marient en secret. Leur histoire finit très mal.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Rom%C3%A9o_et_Juliette"
   ]
  },
  "psaume77": {
   "titre": "Le psaume 77",
   "genre": "Textes sacrés",
   "auteur": "bible",
   "info": "Poème biblique",
   "texte": "Un poème de la Bible. La nuit, un homme se demande si Dieu l’a oublié. Puis il se rappelle la puissance de Dieu, celle qui fait trembler les eaux, et reprend confiance.",
   "mini": "Un poème de la Bible. La nuit, un homme se demande si Dieu l’a oublié. Puis il se rappelle la puissance de Dieu, celle qui fait trembler les eaux, et reprend confiance.",
   "lire": [
    "sur Lueur",
    "https://lueur.org/bible/psaumes77"
   ]
  },
  "psaume40": {
   "titre": "Le psaume 40",
   "genre": "Textes sacrés",
   "auteur": "bible",
   "info": "Poème biblique",
   "texte": "Un poème de la Bible. Quelqu’un remercie Dieu de l’avoir tiré d’une fosse pleine de boue. Mais ses malheurs continuent, et il l’appelle encore à l’aide.",
   "mini": "Un poème de la Bible. Quelqu’un remercie Dieu de l’avoir tiré d’une fosse pleine de boue. Mais ses malheurs continuent, et il l’appelle encore à l’aide.",
   "lire": [
    "sur Lueur",
    "https://lueur.org/bible/psaumes40"
   ]
  },
  "paques": {
   "titre": "Le dimanche de Pâques",
   "genre": "Textes sacrés",
   "auteur": "bible",
   "info": "Récit des Évangiles",
   "texte": "La plus grande fête chrétienne. Selon la Bible, Jésus meurt sur la croix, puis son tombeau est retrouvé vide. Pour les chrétiens, c’est la victoire de la vie sur la mort.",
   "mini": "La plus grande fête chrétienne. Selon la Bible, Jésus meurt sur la croix, puis son tombeau est retrouvé vide. Pour les chrétiens, c’est la victoire de la vie sur la mort.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/P%C3%A2ques"
   ]
  },
  "westsidestory": {
   "titre": "West Side Story",
   "genre": "Comédies musicales",
   "info": "Comédie musicale · 1957",
   "texte": "Une comédie musicale de 1957 : Roméo et Juliette, mais dans le New York des années 1950. Tony et Maria s’aiment, alors que leurs proches appartiennent à deux bandes ennemies.",
   "mini": "Une comédie musicale de 1957 : Roméo et Juliette, mais dans le New York des années 1950. Tony et Maria s’aiment, alors que leurs proches appartiennent à deux bandes ennemies.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/West_Side_Story"
   ]
  },
  "solidarnosc": {
   "titre": "Solidarność et la loi martiale en Pologne",
   "genre": "Événements",
   "info": "1980-1983 · Pologne",
   "texte": "Un syndicat né en Pologne en 1980, pendant une grève d’ouvriers, face au pouvoir communiste. En décembre 1981, le régime envoie l’armée et enferme des milliers d’opposants. En 1989, Solidarność arrive au gouvernement.",
   "sources": [
    "wmlp"
   ],
   "mini": "Un syndicat né en Pologne en 1980, pendant une grève d’ouvriers, face au pouvoir communiste. En décembre 1981, le régime envoie l’armée et enferme des milliers d’opposants. En 1989, Solidarność arrive au gouvernement.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Solidarność"
   ]
  },
  "attica": {
   "titre": "La mutinerie de la prison d’Attica",
   "genre": "Événements",
   "info": "9 au 13 septembre 1971 · État de New York",
   "texte": "En septembre 1971, des détenus d’une prison de l’État de New York se révoltent contre leurs conditions de vie et prennent des otages. Quatre jours plus tard, les autorités donnent l’assaut. En tout, 43 personnes meurent, presque toutes sous les balles des forces de l’ordre.",
   "sources": [
    "wari"
   ],
   "mini": "En septembre 1971, des détenus d’une prison de l’État de New York se révoltent contre leurs conditions de vie et prennent des otages. Quatre jours plus tard, les autorités donnent l’assaut. En tout, 43 personnes meurent, presque toutes sous les balles des forces de l’ordre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Mutinerie_de_la_prison_d%27Attica"
   ]
  },
  "soldiergirls": {
   "titre": "Soldier Girls",
   "genre": "Films",
   "info": "Documentaire · 1981 · États-Unis",
   "texte": "Un documentaire de 1981. Une caméra suit de jeunes Américaines pendant leur dur entraînement à l’armée, et on en voit plusieurs s’endurcir peu à peu.",
   "sources": [
    "wsg"
   ],
   "mini": "Un documentaire de 1981. Une caméra suit de jeunes Américaines pendant leur dur entraînement à l’armée, et on en voit plusieurs s’endurcir peu à peu.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Soldier_Girls"
   ]
  },
  "isaie40": {
   "titre": "Livre d’Isaïe, chapitre 40",
   "genre": "Textes sacrés",
   "info": "Ancien Testament · Bible",
   "texte": "Un passage de la Bible écrit pour un peuple épuisé. Il promet à ceux qui espèrent en Dieu de nouvelles forces : ils s’envoleront comme des aigles.",
   "auteur": "bible",
   "mini": "Un passage de la Bible écrit pour un peuple épuisé. Il promet à ceux qui espèrent en Dieu de nouvelles forces : ils s’envoleront comme des aigles.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Livre_d%27Isaïe"
   ]
  },
  "tomsawyer": {
   "titre": "Les Aventures de Tom Sawyer",
   "genre": "Romans et nouvelles",
   "info": "Mark Twain · Roman · 1876",
   "texte": "Un roman de Mark Twain, sorti en 1876. Au bord du Mississippi, Tom, un orphelin malin et rebelle, sèche l’école et cherche l’aventure. Une nuit, il est témoin d’un meurtre.",
   "mini": "Un roman de Mark Twain, sorti en 1876. Au bord du Mississippi, Tom, un orphelin malin et rebelle, sèche l’école et cherche l’aventure. Une nuit, il est témoin d’un meurtre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Les_Aventures_de_Tom_Sawyer"
   ]
  },
  "nicemorning": {
   "titre": "A Nice Morning Drive",
   "genre": "Romans et nouvelles",
   "info": "Richard Foster · Nouvelle · 1973",
   "texte": "Une nouvelle de Richard Foster, parue dans un magazine automobile en 1973. Dans le futur, les conducteurs d’énormes voitures très sûres s’amusent à percuter les vieux modèles. Un homme sort quand même sa petite décapotable, une MG.",
   "sources": [
    "nmd"
   ],
   "mini": "Une nouvelle de Richard Foster, parue dans un magazine automobile en 1973. Dans le futur, les conducteurs d’énormes voitures très sûres s’amusent à percuter les vieux modèles. Un homme sort quand même sa petite décapotable, une MG.",
   "lire": [
    "en lisant la nouvelle (en anglais)",
    "https://pwrwindows.2112.net/transcripts/19731100roadandtrack.htm"
   ]
  },
  "usa": {
   "titre": "La trilogie U.S.A.",
   "genre": "Romans et nouvelles",
   "info": "John Dos Passos · Trois romans · 1930-1936",
   "texte": "Trois romans de John Dos Passos sur l’Amérique du début du 20e siècle. L’histoire est montée comme un film. Dans les passages appelés « The Camera Eye », l’auteur livre ses propres souvenirs.",
   "sources": [
    "wusa"
   ],
   "mini": "Trois romans de John Dos Passos sur l’Amérique du début du 20e siècle. L’histoire est montée comme un film. Dans les passages appelés « The Camera Eye », l’auteur livre ses propres souvenirs.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/U.S.A._(trilogie)"
   ]
  },
  "septiemefils": {
   "titre": "Le Septième Fils",
   "genre": "Romans et nouvelles",
   "info": "Orson Scott Card · Roman · 1987",
   "texte": "Un roman d’Orson Scott Card, sorti en 1987. Alvin est le septième fils d’un septième fils : une vieille croyance dit que ces enfants ont des pouvoirs. Une force mystérieuse veut sa mort.",
   "mini": "Un roman d’Orson Scott Card, sorti en 1987. Alvin est le septième fils d’un septième fils : une vieille croyance dit que ces enfants ont des pouvoirs. Une force mystérieuse veut sa mort.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Septième_Fils"
   ]
  },
  "moonchild": {
   "titre": "Moonchild",
   "genre": "Romans et nouvelles",
   "info": "Aleister Crowley · Roman · écrit en 1917, publié en 1929",
   "texte": "Un roman d’Aleister Crowley, un écrivain anglais passionné de magie. Deux camps de magiciens se font la guerre pour un enfant à naître, hors du commun.",
   "sources": [
    "wmoo"
   ],
   "mini": "Un roman d’Aleister Crowley, un écrivain anglais passionné de magie. Deux camps de magiciens se font la guerre pour un enfant à naître, hors du commun.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Moonchild_(novel)"
   ]
  },
  "carousel": {
   "titre": "Carousel",
   "genre": "Comédies musicales",
   "info": "Comédie musicale · 1945",
   "texte": "Une comédie musicale américaine de 1945. Une ouvrière tombe amoureuse d’un homme qui travaille dans une fête foraine. Le spectacle s’ouvre sur une valse de manège.",
   "mini": "Une comédie musicale américaine de 1945. Une ouvrière tombe amoureuse d’un homme qui travaille dans une fête foraine. Le spectacle s’ouvre sur une valse de manège.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Carousel_(comédie_musicale)"
   ]
  },
  "yyz": {
   "titre": "L’aéroport Pearson de Toronto",
   "genre": "Lieux",
   "info": "Toronto · Canada",
   "texte": "Chaque aéroport a un code de trois lettres. Celui de Toronto, la ville de Rush, est YYZ. Une balise le répète en morse, un code fait de sons courts et longs, pour guider les avions.",
   "mini": "Chaque aéroport a un code de trois lettres. Celui de Toronto, la ville de Rush, est YYZ. Une balise le répète en morse, un code fait de sons courts et longs, pour guider les avions.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Aéroport_international_Pearson_de_Toronto"
   ]
  },
  "spanishcity": {
   "titre": "Spanish City",
   "genre": "Lieux",
   "info": "Whitley Bay · Angleterre",
   "texte": "Une ancienne fête foraine au bord de la mer, dans le nord-est de l’Angleterre. Mark Knopfler a grandi tout près et y a entendu pour la première fois du rock joué très fort.",
   "sources": [
    "wspc",
    "sftol"
   ],
   "mini": "Une ancienne fête foraine au bord de la mer, dans le nord-est de l’Angleterre. Mark Knopfler a grandi tout près et y a entendu pour la première fois du rock joué très fort.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Spanish_City"
   ]
  },
  "connolly": {
   "titre": "James Connolly",
   "genre": "Personnes",
   "info": "1868-1916 · Irlande",
   "texte": "Un révolutionnaire irlandais (1868-1916) qui défendait les ouvriers, l’indépendance de l’Irlande et les femmes. Il a été fusillé après avoir aidé à mener l’insurrection de Pâques contre les Britanniques.",
   "sources": [
    "wwom"
   ],
   "mini": "Un révolutionnaire irlandais (1868-1916) qui défendait les ouvriers, l’indépendance de l’Irlande et les femmes. Il a été fusillé après avoir aidé à mener l’insurrection de Pâques contre les Britanniques.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/James_Connolly_(Irlande)"
   ]
  },
  "sinclair": {
   "titre": "John Sinclair",
   "genre": "Personnes",
   "info": "1941-2024 · États-Unis",
   "texte": "Un poète et militant américain. En 1969, il est condamné à dix ans de prison pour avoir donné deux joints à une policière infiltrée. Il sort trois jours après un grand concert où Lennon a chanté pour lui.",
   "sources": [
    "wjsp",
    "wsin"
   ],
   "mini": "Un poète et militant américain. En 1969, il est condamné à dix ans de prison pour avoir donné deux joints à une policière infiltrée. Il sort trois jours après un grand concert où Lennon a chanté pour lui.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/John_Sinclair_(poète)"
   ]
  },
  "davis": {
   "titre": "Angela Davis",
   "genre": "Personnes",
   "info": "Née en 1944 · États-Unis",
   "texte": "Une philosophe et militante noire américaine, née en 1944. Accusée de meurtre, d’enlèvement et de complot après une prise d’otages mortelle en 1970, elle passe environ seize mois en prison. En 1972, un jury l’acquitte de toutes les accusations.",
   "sources": [
    "wdav"
   ],
   "mini": "Une philosophe et militante noire américaine, née en 1944. Accusée de meurtre, d’enlèvement et de complot après une prise d’otages mortelle en 1970, elle passe environ seize mois en prison. En 1972, un jury l’acquitte de toutes les accusations.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Angela_Davis"
   ]
  },
  "watertalk": {
   "titre": "Water Talk",
   "genre": "Poèmes",
   "info": "Yoko Ono · Poème · 1967",
   "texte": "Un court poème de Yoko Ono, paru en 1967. Il dit que nous sommes tous de l’eau, dans des récipients différents.",
   "sources": [
    "wwat"
   ],
   "mini": "Un court poème de Yoko Ono, paru en 1967. Il dit que nous sommes tous de l’eau, dans des récipients différents.",
   "lire": [
    "sur Yoko Ono (Wikipédia)",
    "https://fr.wikipedia.org/wiki/Yoko_Ono"
   ]
  },
  "stokes": {
   "titre": "Doris Stokes",
   "genre": "Personnes",
   "info": "1920-1987 · Angleterre",
   "texte": "Une médium anglaise très célèbre dans les années 1980. Elle disait entendre les morts et remplissait de grandes salles. Des policiers ont démenti l’aide qu’elle disait leur avoir apportée, et un auteur l’a accusée de tricher.",
   "sources": [
    "wsto"
   ],
   "mini": "Une médium anglaise très célèbre dans les années 1980. Elle disait entendre les morts et remplissait de grandes salles. Des policiers ont démenti l’aide qu’elle disait leur avoir apportée, et un auteur l’a accusée de tricher.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Doris_Stokes"
   ]
  },
  "bresil1500": {
   "titre": "L’arrivée des Portugais au Brésil",
   "genre": "Événements",
   "info": "Avril 1500 · Brésil",
   "texte": "En avril 1500, la flotte portugaise de Pedro Álvares Cabral touche la côte du Brésil. Des peuples y vivent depuis des milliers d’années. Les maladies, les guerres et l’esclavage en tueront une très grande partie.",
   "sources": [
    "cab1",
    "cab2",
    "cab3",
    "cab4",
    "cab6",
    "cab5",
    "cab7"
   ],
   "mini": "En avril 1500, la flotte portugaise de Pedro Álvares Cabral touche la côte du Brésil. Des peuples y vivent depuis des milliers d’années. Les maladies, les guerres et l’esclavage en tueront une très grande partie.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Pedro_Álvares_Cabral"
   ]
  },
  "navigations": {
   "titre": "Les grandes navigations",
   "genre": "Événements",
   "info": "15e et 16e siècles · Atlantique",
   "texte": "Aux 15e et 16e siècles, des navires européens partent vers des mers mal connues. Tempêtes, naufrages, maladies : beaucoup de marins ne reviennent pas.",
   "sources": [
    "nav1",
    "nav2",
    "nav3",
    "cab1"
   ],
   "mini": "Aux 15e et 16e siècles, des navires européens partent vers des mers mal connues. Tempêtes, naufrages, maladies : beaucoup de marins ne reviennent pas.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Grandes_découvertes"
   ]
  },
  "cruxave": {
   "titre": "Vexilla Regis",
   "genre": "Musique",
   "info": "Chant latin · 6e siècle",
   "texte": "Un très vieux chant d’église en latin sur la croix de Jésus. Il date du 6e siècle, et des couplets ont été ajoutés ensuite.",
   "sources": [
    "cru1",
    "cru2",
    "vex1"
   ],
   "mini": "Un très vieux chant d’église en latin sur la croix de Jésus. Il date du 6e siècle, et des couplets ont été ajoutés ensuite.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vexilla_Regis"
   ]
  },
  "renaissance": {
   "titre": "La Renaissance",
   "genre": "Événements",
   "info": "14e au 16e siècle · Italie, puis Europe",
   "texte": "Une époque où les arts changent complètement en Europe, du 14e au 16e siècle. C’est le temps de Léonard de Vinci et de Michel-Ange, et aussi celui des grands voyages sur l’océan.",
   "sources": [
    "ren1"
   ],
   "mini": "Une époque où les arts changent complètement en Europe, du 14e au 16e siècle. C’est le temps de Léonard de Vinci et de Michel-Ange, et aussi celui des grands voyages sur l’océan.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Renaissance"
   ]
  },
  "omni": {
   "titre": "ØMNI",
   "genre": "Musique",
   "info": "Angra · 2018",
   "texte": "Un album d’Angra sorti en 2018. Son idée vient en partie d’un vieux rêve du guitariste Rafael Bittencourt, où un extraterrestre emmenait le groupe en balade.",
   "sources": [
    "hlrv",
    "hlom",
    "hlow"
   ],
   "mini": "Un album d’Angra sorti en 2018. Son idée vient en partie d’un vieux rêve du guitariste Rafael Bittencourt, où un extraterrestre emmenait le groupe en balade.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Omni_(Angra_album)"
   ]
  },
  "iemanja": {
   "titre": "Iemanjá",
   "genre": "Croyances",
   "info": "Divinité de la mer · Brésil",
   "texte": "La reine de la mer dans les religions afro-brésiliennes. Son culte a été apporté au Brésil par des Africains réduits en esclavage. Chaque 2 février, à Salvador, la foule lui offre des fleurs.",
   "sources": [
    "iem1",
    "iem2",
    "iem3",
    "iem4"
   ],
   "mini": "La reine de la mer dans les religions afro-brésiliennes. Son culte a été apporté au Brésil par des Africains réduits en esclavage. Chaque 2 février, à Salvador, la foule lui offre des fleurs.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Iemanja"
   ]
  },
  "bebe": {
   "titre": "« Bebê »",
   "genre": "Musique",
   "info": "Hermeto Pascoal · 1973",
   "texte": "Un instrumental de Hermeto Pascoal, sorti en 1973. Ce Brésilien très inventif jouait de presque tout, même avec des objets du quotidien.",
   "sources": [
    "hlhp",
    "hlhm"
   ],
   "mini": "Un instrumental de Hermeto Pascoal, sorti en 1973. Ce Brésilien très inventif jouait de presque tout, même avec des objets du quotidien.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Hermeto_Pascoal"
   ]
  },
  "ondekoza": {
   "titre": "Les tambours d’Ondekoza",
   "genre": "Musique",
   "info": "Tambours taiko · Japon",
   "texte": "Un groupe japonais né autour de 1970, connu pour ses grands tambours traditionnels, les taiko.",
   "sources": [
    "ond1"
   ],
   "mini": "Un groupe japonais né autour de 1970, connu pour ses grands tambours traditionnels, les taiko.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Ondekoza"
   ]
  },
  "paje": {
   "titre": "Le chaman, ou pajé",
   "genre": "Croyances",
   "info": "Peuples autochtones du Brésil",
   "texte": "Chez de nombreux peuples autochtones du Brésil, le pajé est la personne qui soigne et qui parle avec les esprits. On dit aussi « chaman », un mot venu de Sibérie.",
   "sources": [
    "paj1",
    "paj2"
   ],
   "mini": "Chez de nombreux peuples autochtones du Brésil, le pajé est la personne qui soigne et qui parle avec les esprits. On dit aussi « chaman », un mot venu de Sibérie.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Peuples_indigènes_du_Brésil"
   ]
  },
  "musiquenorte": {
   "titre": "Música Popular do Norte n° 4",
   "genre": "Musique",
   "info": "Disque · Brésil, 1976",
   "texte": "Un disque brésilien de 1976 qui rassemble des musiques traditionnelles, surtout du nord du pays. On y entend notamment le chant d’un pajé, un guérisseur autochtone.",
   "sources": [
    "hlno",
    "mpn1"
   ],
   "mini": "Un disque brésilien de 1976 qui rassemble des musiques traditionnelles, surtout du nord du pays. On y entend notamment le chant d’un pajé, un guérisseur autochtone.",
   "lire": [
    "sur Discogs (en anglais)",
    "https://www.discogs.com/release/3297181-Various-M%C3%BAsica-Popular-Do-Norte-4"
   ]
  },
  "lucifer": {
   "titre": "Lucifer",
   "genre": "Croyances",
   "info": "Du latin, « porteur de lumière »",
   "texte": "En latin, ce nom veut dire « porteur de lumière ». C’était d’abord celui de l’étoile du matin, la planète Vénus. Il est devenu peu à peu un nom du diable.",
   "sources": [
    "luc1",
    "luc2"
   ],
   "mini": "En latin, ce nom veut dire « porteur de lumière ». C’était d’abord celui de l’étoile du matin, la planète Vénus. Il est devenu peu à peu un nom du diable.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Lucifer"
   ]
  },
  "dieuleveut": {
   "titre": "« Dieu le veut »",
   "genre": "Événements",
   "info": "Clermont · 1095",
   "texte": "Le cri des croisés, des chrétiens partis prendre Jérusalem. On raconte que la foule l’a lancé en 1095, quand le pape a appelé à la première croisade.",
   "sources": [
    "dlv1",
    "dlv2",
    "dlv3"
   ],
   "mini": "Le cri des croisés, des chrétiens partis prendre Jérusalem. On raconte que la foule l’a lancé en 1095, quand le pape a appelé à la première croisade.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Dieu_le_veut"
   ]
  },
  "jerusalem1099": {
   "titre": "La prise de Jérusalem",
   "genre": "Événements",
   "info": "Juillet 1099",
   "texte": "En juillet 1099, les croisés prennent Jérusalem et massacrent une grande partie des musulmans et des juifs de la ville. On ne connaît pas le nombre exact de morts.",
   "sources": [
    "jer1",
    "jer2",
    "jer3"
   ],
   "mini": "En juillet 1099, les croisés prennent Jérusalem et massacrent une grande partie des musulmans et des juifs de la ville. On ne connaît pas le nombre exact de morts.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Siège_de_Jérusalem_(1099)"
   ]
  },
  "templiers": {
   "titre": "Les Templiers",
   "genre": "Événements",
   "info": "D’environ 1119 à 1312",
   "texte": "Des moines qui étaient aussi des soldats. À partir d’environ 1119, ils protègent les pèlerins sur les routes de Jérusalem. Leur ordre devient très riche, puis le pape le supprime en 1312.",
   "sources": [
    "tem1",
    "tem2"
   ],
   "mini": "Des moines qui étaient aussi des soldats. À partir d’environ 1119, ils protègent les pèlerins sur les routes de Jérusalem. Leur ordre devient très riche, puis le pape le supprime en 1312.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ordre_du_Temple"
   ]
  },
  "salomon": {
   "titre": "Le Temple de Salomon",
   "genre": "Lieux",
   "info": "Jérusalem",
   "texte": "Selon la Bible, le premier grand temple des Hébreux, à Jérusalem. Il abritait le coffre des Dix Commandements. On n’en a retrouvé aucun vestige certain.",
   "sources": [
    "sal1"
   ],
   "mini": "Selon la Bible, le premier grand temple des Hébreux, à Jérusalem. Il abritait le coffre des Dix Commandements. On n’en a retrouvé aucun vestige certain.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Temple_de_Salomon"
   ]
  },
  "xerigordon": {
   "titre": "La défaite de Xérigordon",
   "genre": "Événements",
   "info": "1096 · Turquie actuelle",
   "texte": "En 1096, des croisés mal préparés prennent cette forteresse, dans l’actuelle Turquie. Les Turcs les encerclent et leur coupent l’eau. Ils se rendent après huit jours de soif.",
   "sources": [
    "xer1",
    "xer3",
    "xer2"
   ],
   "mini": "En 1096, des croisés mal préparés prennent cette forteresse, dans l’actuelle Turquie. Les Turcs les encerclent et leur coupent l’eau. Ils se rendent après huit jours de soif.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Croisade_populaire"
   ]
  },
  "mermorte": {
   "titre": "Les manuscrits de la mer Morte",
   "genre": "Textes sacrés",
   "info": "Découverts à partir de 1947",
   "texte": "De très vieux textes juifs, cachés dans des grottes pendant près de deux mille ans et retrouvés à partir de 1947. On y trouve de très anciennes copies de livres de la Bible.",
   "sources": [
    "mer1"
   ],
   "mini": "De très vieux textes juifs, cachés dans des grottes pendant près de deux mille ans et retrouvés à partir de 1947. On y trouve de très anciennes copies de livres de la Bible.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Manuscrits_de_la_mer_Morte"
   ]
  },
  "ecclesiaste": {
   "titre": "L’Ecclésiaste",
   "genre": "Textes sacrés",
   "info": "Bible",
   "texte": "Un livre de la Bible. Un sage regarde le travail, la richesse et le plaisir, et conclut que tout passe. On lui doit la phrase « vanité des vanités, tout est vanité ».",
   "sources": [
    "ecc1",
    "ecc2"
   ],
   "mini": "Un livre de la Bible. Un sage regarde le travail, la richesse et le plaisir, et conclut que tout passe. On lui doit la phrase « vanité des vanités, tout est vanité ».",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Eccl%C3%A9siaste"
   ]
  },
  "graal": {
   "titre": "Le Graal",
   "genre": "Romans et nouvelles",
   "info": "À partir du 12e siècle",
   "texte": "L’objet mystérieux que cherchent les chevaliers du roi Arthur. Dans beaucoup de récits, c’est la coupe du dernier repas de Jésus. « Chercher le Graal » veut dire poursuivre un but presque impossible.",
   "sources": [
    "gra1",
    "gra2"
   ],
   "mini": "L’objet mystérieux que cherchent les chevaliers du roi Arthur. Dans beaucoup de récits, c’est la coupe du dernier repas de Jésus. « Chercher le Graal » veut dire poursuivre un but presque impossible.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Graal"
   ]
  },
  "apocalypse": {
   "titre": "L’Apocalypse",
   "genre": "Textes sacrés",
   "info": "Bible · 1er siècle",
   "texte": "Le dernier livre de la Bible chrétienne. Un homme appelé Jean y raconte ses visions : des catastrophes, des monstres, puis la victoire de Dieu. Le mot veut dire « révélation » en grec.",
   "sources": [
    "apo1",
    "apo2",
    "arm1"
   ],
   "mini": "Le dernier livre de la Bible chrétienne. Un homme appelé Jean y raconte ses visions : des catastrophes, des monstres, puis la victoire de Dieu. Le mot veut dire « révélation » en grec.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Apocalypse"
   ]
  },
  "angedelamort": {
   "titre": "L’Ange de la mort",
   "genre": "Croyances",
   "info": "Judaïsme, islam",
   "texte": "Dans les traditions juives et musulmanes, l’ange qui vient chercher les mourants. Des traditions musulmanes l’appellent Azraël.",
   "sources": [
    "azr1",
    "azr2"
   ],
   "mini": "Dans les traditions juives et musulmanes, l’ange qui vient chercher les mourants. Des traditions musulmanes l’appellent Azraël.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Azra%C3%ABl"
   ]
  },
  "ouroboros": {
   "titre": "L’ouroboros",
   "genre": "Croyances",
   "info": "Depuis l’Égypte ancienne",
   "texte": "Un serpent qui se mord la queue, dessiné depuis l’Égypte ancienne. Il forme un cercle sans fin : il représente ce qui recommence toujours, comme la vie, la mort et le temps.",
   "sources": [
    "our1"
   ],
   "mini": "Un serpent qui se mord la queue, dessiné depuis l’Égypte ancienne. Il forme un cercle sans fin : il représente ce qui recommence toujours, comme la vie, la mort et le temps.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ouroboros"
   ]
  },
  "hurlevent": {
   "titre": "Les Hauts de Hurlevent",
   "genre": "Romans et nouvelles",
   "info": "Emily Brontë · 1847",
   "texte": "Le seul roman d’Emily Brontë, sorti en 1847. Heathcliff, un enfant recueilli, et Catherine sont inséparables, mais elle en épouse un autre. Il se venge, même après la mort de Catherine. Une nuit, un visiteur rêve que son fantôme gratte à la fenêtre.",
   "sources": [
    "hur1",
    "hur2",
    "hur3"
   ],
   "mini": "Le seul roman d’Emily Brontë, sorti en 1847. Heathcliff, un enfant recueilli, et Catherine sont inséparables, mais elle en épouse un autre. Il se venge, même après la mort de Catherine. Une nuit, un visiteur rêve que son fantôme gratte à la fenêtre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Les_Hauts_de_Hurlevent"
   ]
  },
  "katebush": {
   "titre": "« Wuthering Heights » de Kate Bush",
   "genre": "Musique",
   "info": "1978",
   "texte": "La chanson qui a rendu Kate Bush célèbre à 19 ans, en 1978. Elle y joue Catherine, le fantôme du roman Les Hauts de Hurlevent, qui demande qu’on lui ouvre la fenêtre.",
   "sources": [
    "ackb",
    "wut1"
   ],
   "mini": "La chanson qui a rendu Kate Bush célèbre à 19 ans, en 1978. Elle y joue Catherine, le fantôme du roman Les Hauts de Hurlevent, qui demande qu’on lui ouvre la fenêtre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Wuthering_Heights_(chanson)"
   ]
  },
  "inachevee": {
   "titre": "La Symphonie inachevée",
   "genre": "Musique",
   "info": "Franz Schubert · 1822",
   "texte": "Une symphonie de Franz Schubert à qui il manque la fin. En 1822, il en termine deux parties, commence la troisième, puis s’arrête. Personne ne sait vraiment pourquoi.",
   "sources": [
    "sch1",
    "sch2"
   ],
   "mini": "Une symphonie de Franz Schubert à qui il manque la fin. En 1822, il en termine deux parties, commence la troisième, puis s’arrête. Personne ne sait vraiment pourquoi.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Symphonie_n%C2%BA_8_de_Schubert"
   ]
  },
  "caprice24": {
   "titre": "Le Caprice nº 24",
   "genre": "Musique",
   "info": "Niccolò Paganini · début du 19e siècle",
   "texte": "Un morceau pour violon seul de Niccolò Paganini, souvent cité parmi les plus difficiles. Un petit air simple y est transformé onze fois. Des guitaristes de metal l’ont repris.",
   "sources": [
    "pag1"
   ],
   "mini": "Un morceau pour violon seul de Niccolò Paganini, souvent cité parmi les plus difficiles. Un petit air simple y est transformé onze fois. Des guitaristes de metal l’ont repris.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Caprice_No._24_(Paganini)"
   ]
  },
  "hiver": {
   "titre": "L’Hiver",
   "genre": "Musique",
   "info": "Antonio Vivaldi · 1725",
   "texte": "Un des quatre concertos des Quatre Saisons d’Antonio Vivaldi, sortis en 1725. La musique imite les dents qui claquent, le vent glacé et les pas prudents sur la glace.",
   "sources": [
    "viv1",
    "viv2"
   ],
   "mini": "Un des quatre concertos des Quatre Saisons d’Antonio Vivaldi, sortis en 1725. La musique imite les dents qui claquent, le vent glacé et les pas prudents sur la glace.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Les_Quatre_Saisons"
   ]
  },
  "asabranca": {
   "titre": "« Asa Branca »",
   "genre": "Musique",
   "info": "Luiz Gonzaga et Humberto Teixeira · 1947",
   "texte": "Une des chansons les plus connues du Brésil, sortie en 1947. Dans une région très sèche, il ne pleut plus. Même l’asa branca, un pigeon sauvage, est parti. Un homme s’en va à son tour et promet à celle qu’il aime de revenir.",
   "sources": [
    "asa1",
    "asa2"
   ],
   "mini": "Une des chansons les plus connues du Brésil, sortie en 1947. Dans une région très sèche, il ne pleut plus. Même l’asa branca, un pigeon sauvage, est parti. Un homme s’en va à son tour et promet à celle qu’il aime de revenir.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Asa_Branca"
   ]
  },
  "variationsserieuses": {
   "titre": "Les Variations sérieuses",
   "genre": "Musique",
   "info": "Felix Mendelssohn · 1841",
   "texte": "Une pièce pour piano de Felix Mendelssohn, écrite en 1841, sombre et très difficile. Il y transforme dix-sept fois le même petit air.",
   "sources": [
    "men1"
   ],
   "mini": "Une pièce pour piano de Felix Mendelssohn, écrite en 1841, sombre et très difficile. Il y transforme dix-sept fois le même petit air.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Variations_s%C3%A9rieuses"
   ]
  },
  "jugementdernier": {
   "titre": "Le Jugement dernier",
   "genre": "Croyances",
   "info": "Christianisme, islam, judaïsme",
   "texte": "Dans plusieurs religions, le jour où Dieu jugera les actes de tous les humains, à la fin des temps.",
   "sources": [
    "jug1"
   ],
   "mini": "Dans plusieurs religions, le jour où Dieu jugera les actes de tous les humains, à la fin des temps.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Jugement_dernier"
   ]
  },
  "faimbresil": {
   "titre": "La faim au Brésil",
   "genre": "Événements",
   "info": "Début des années 1990",
   "texte": "En 1993, une étude estime que 32 millions de Brésiliens sont trop pauvres pour se nourrir correctement. La même année, une grande campagne contre la faim commence dans tout le pays.",
   "sources": [
    "fai1",
    "fai2",
    "fai3"
   ],
   "mini": "En 1993, une étude estime que 32 millions de Brésiliens sont trop pauvres pour se nourrir correctement. La même année, une grande campagne contre la faim commence dans tout le pays.",
   "lire": [
    "sur le site de la campagne (en portugais)",
    "https://www.acaodacidadania.org.br/nossa-historia"
   ]
  },
  "esclavagebresil": {
   "titre": "L’esclavage au Brésil",
   "genre": "Événements",
   "info": "16e au 19e siècle",
   "texte": "Pendant plus de trois siècles, environ cinq millions d’Africains ont été emmenés de force au Brésil et réduits en esclavage. C’est le dernier pays des Amériques à avoir aboli l’esclavage, en 1888.",
   "sources": [
    "esc1",
    "esc2",
    "esc3"
   ],
   "mini": "Pendant plus de trois siècles, environ cinq millions d’Africains ont été emmenés de force au Brésil et réduits en esclavage. C’est le dernier pays des Amériques à avoir aboli l’esclavage, en 1888.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Esclavage_au_Br%C3%A9sil"
   ]
  },
  "painkiller": {
   "titre": "« Painkiller » de Judas Priest",
   "genre": "Musique",
   "info": "1990",
   "texte": "Un des morceaux les plus célèbres du heavy metal, sorti en 1990 par les Anglais de Judas Priest. Un héros mi-homme, mi-machine descend du ciel et sauve l’humanité.",
   "sources": [
    "pkl1",
    "pkl2"
   ],
   "mini": "Un des morceaux les plus célèbres du heavy metal, sorti en 1990 par les Anglais de Judas Priest. Un héros mi-homme, mi-machine descend du ciel et sauve l’humanité.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Painkiller_(Judas_Priest_song)"
   ]
  },
  "chainoffools": {
   "titre": "« Chain of Fools »",
   "genre": "Musique",
   "info": "Aretha Franklin · 1967",
   "texte": "Un grand succès d’Aretha Franklin, sorti en 1967. Une femme découvre que l’homme qu’elle aime en a beaucoup d’autres : elle n’est qu’un maillon de la chaîne.",
   "sources": [
    "cof1",
    "cof2"
   ],
   "mini": "Un grand succès d’Aretha Franklin, sorti en 1967. Une femme découvre que l’homme qu’elle aime en a beaucoup d’autres : elle n’est qu’un maillon de la chaîne.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Chain_of_Fools"
   ]
  },
  "hymnebresil": {
   "titre": "L’hymne national du Brésil",
   "genre": "Musique",
   "info": "Francisco Manuel da Silva · vers 1831",
   "texte": "Sa musique date sans doute de 1831, mais ses paroles d’aujourd’hui ont été écrites en 1909. Elles racontent comment le Brésil est devenu indépendant.",
   "sources": [
    "hym1"
   ],
   "mini": "Sa musique date sans doute de 1831, mais ses paroles d’aujourd’hui ont été écrites en 1909. Elles racontent comment le Brésil est devenu indépendant.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Hino_Nacional_Brasileiro"
   ]
  },
  "boncombat": {
   "titre": "Le « bon combat »",
   "genre": "Textes sacrés",
   "info": "Lettres à Timothée, dans la Bible",
   "texte": "Une expression venue de la Bible : « combattre le bon combat ». Dans une lettre qui porte le nom de l’apôtre Paul, elle invite son compagnon Timothée à tenir bon dans sa foi. En anglais, elle se dit de toute personne qui défend une cause juste.",
   "sources": [
    "bon3",
    "bon1",
    "bon2"
   ],
   "mini": "Une expression venue de la Bible : « combattre le bon combat ». Dans une lettre qui porte le nom de l’apôtre Paul, elle invite son compagnon Timothée à tenir bon dans sa foi. En anglais, elle se dit de toute personne qui défend une cause juste.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Premi%C3%A8re_%C3%A9p%C3%AEtre_%C3%A0_Timoth%C3%A9e"
   ]
  },
  "selisbonne": {
   "titre": "La cathédrale de Lisbonne",
   "genre": "Lieux",
   "info": "Portugal · 12e siècle",
   "texte": "La plus vieille église de Lisbonne, commencée en 1147. Les Portugais l’appellent la Sé. Le grand tremblement de terre de 1755 l’a en partie détruite.",
   "sources": [
    "lis1",
    "lis2"
   ],
   "mini": "La plus vieille église de Lisbonne, commencée en 1147. Les Portugais l’appellent la Sé. Le grand tremblement de terre de 1755 l’a en partie détruite.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Sainte-Marie-Majeure_de_Lisbonne"
   ]
  },
  "fado": {
   "titre": "Le fado",
   "genre": "Musique",
   "info": "Portugal · depuis le 19e siècle",
   "texte": "Un chant né dans les quartiers populaires de Lisbonne, souvent triste. Il parle d’exil, d’amours perdues et de « saudade », le manque de ce qu’on a aimé.",
   "sources": [
    "fad1",
    "fad2"
   ],
   "mini": "Un chant né dans les quartiers populaires de Lisbonne, souvent triste. Il parle d’exil, d’amours perdues et de « saudade », le manque de ce qu’on a aimé.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Fado"
   ]
  },
  "icare": {
   "titre": "Icare",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "texte": "Dans la mythologie grecque, un garçon qui s’envole avec des ailes de plumes et de cire. Il s’approche trop du soleil, la cire fond et il tombe dans la mer.",
   "sources": [
    "ica1"
   ],
   "mini": "Dans la mythologie grecque, un garçon qui s’envole avec des ailes de plumes et de cire. Il s’approche trop du soleil, la cire fond et il tombe dans la mer.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Icare"
   ]
  },
  "flightoficarus": {
   "titre": "« Flight of Icarus » d’Iron Maiden",
   "genre": "Musique",
   "info": "1983",
   "texte": "Une chanson d’Iron Maiden de 1983, tirée du mythe d’Icare. En janvier 1999, à Paris, le chanteur Bruce Dickinson est monté sur scène avec Angra pour la chanter.",
   "sources": [
    "foi1",
    "fwim"
   ],
   "mini": "Une chanson d’Iron Maiden de 1983, tirée du mythe d’Icare. En janvier 1999, à Paris, le chanteur Bruce Dickinson est monté sur scène avec Angra pour la chanter.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Flight_of_Icarus"
   ]
  },
  "gladiateurs": {
   "titre": "Les gladiateurs",
   "genre": "Événements",
   "info": "Rome antique",
   "texte": "Dans la Rome antique, des combattants qui risquaient leur vie devant un public. Beaucoup étaient des esclaves ou des prisonniers. Le vaincu n’était pas toujours tué : il pouvait demander grâce.",
   "sources": [
    "gla1"
   ],
   "mini": "Dans la Rome antique, des combattants qui risquaient leur vie devant un public. Beaucoup étaient des esclaves ou des prisonniers. Le vaincu n’était pas toujours tué : il pouvait demander grâce.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Gladiateur"
   ]
  },
  "feuartifice": {
   "titre": "Les feux d’artifice",
   "genre": "Sciences",
   "info": "Chine, il y a environ mille ans",
   "texte": "Une invention chinoise vieille d’environ mille ans, faite avec de la poudre noire. Aujourd’hui, on en tire pour la nouvelle année dans beaucoup de pays.",
   "sources": [
    "feu1",
    "feu2"
   ],
   "mini": "Une invention chinoise vieille d’environ mille ans, faite avec de la poudre noire. Aujourd’hui, on en tire pour la nouvelle année dans beaucoup de pays.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Feu_d%27artifice"
   ]
  },
  "vitesselumiere": {
   "titre": "La vitesse de la lumière",
   "genre": "Sciences",
   "info": "Environ 300 000 km par seconde",
   "texte": "Environ 300 000 km par seconde : plus de sept fois le tour de la Terre en une seconde. Depuis Einstein, on pense que rien ne peut aller plus vite dans l’espace.",
   "sources": [
    "lum1"
   ],
   "mini": "Environ 300 000 km par seconde : plus de sept fois le tour de la Terre en une seconde. Depuis Einstein, on pense que rien ne peut aller plus vite dans l’espace.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vitesse_de_la_lumi%C3%A8re"
   ]
  },
  "alchimie": {
   "titre": "L’alchimie",
   "genre": "Croyances",
   "info": "De l’Antiquité au 18e siècle",
   "texte": "L’ancêtre de la chimie, mélangée de magie et de croyances. Les alchimistes cherchaient la pierre philosophale, qui devait changer un métal ordinaire en or et allonger la vie.",
   "sources": [
    "alc1",
    "phi1"
   ],
   "mini": "L’ancêtre de la chimie, mélangée de magie et de croyances. Les alchimistes cherchaient la pierre philosophale, qui devait changer un métal ordinaire en or et allonger la vie.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Alchimie"
   ]
  },
  "gloria": {
   "titre": "Gloria in excelsis Deo",
   "genre": "Textes sacrés",
   "info": "Prière chrétienne en latin",
   "texte": "Une vieille prière chrétienne en latin. Elle commence par « Gloire à Dieu au plus haut des cieux », les mots des anges la nuit où Jésus naît. On entend aussi ces mots latins dans le refrain des « Anges dans nos campagnes ».",
   "sources": [
    "glo1"
   ],
   "mini": "Une vieille prière chrétienne en latin. Elle commence par « Gloire à Dieu au plus haut des cieux », les mots des anges la nuit où Jésus naît. On entend aussi ces mots latins dans le refrain des « Anges dans nos campagnes ».",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Gloria_in_excelsis_Deo"
   ]
  },
  "phenix": {
   "titre": "Le phénix",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "texte": "Un oiseau de la mythologie grecque. Il vit plusieurs siècles, brûle dans son nid, puis un jeune phénix sort de ses cendres. C’est un symbole de ceux qui repartent après un échec.",
   "sources": [
    "phe1"
   ],
   "mini": "Un oiseau de la mythologie grecque. Il vit plusieurs siècles, brûle dans son nid, puis un jeune phénix sort de ses cendres. C’est un symbole de ceux qui repartent après un échec.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ph%C3%A9nix"
   ]
  },
  "an2000": {
   "titre": "Le passage à l’an 2000",
   "genre": "Événements",
   "info": "1999-2001",
   "texte": "Un nouveau millénaire, avec ses fêtes et ses peurs. On craignait que les ordinateurs se croient en 1900 et tombent en panne. Il n’y a pas eu de gros incident.",
   "sources": [
    "bug1"
   ],
   "mini": "Un nouveau millénaire, avec ses fêtes et ses peurs. On craignait que les ordinateurs se croient en 1900 et tombent en panne. Il n’y a pas eu de gros incident.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Passage_informatique_%C3%A0_l%27an_2000"
   ]
  },
  "pluieacide": {
   "titre": "Les pluies acides",
   "genre": "Sciences",
   "info": "Pollution de l’air",
   "texte": "Une pluie polluée par les gaz des usines, des centrales à charbon et des voitures. Elle abîme les forêts, les lacs et les monuments.",
   "sources": [
    "plu1"
   ],
   "mini": "Une pluie polluée par les gaz des usines, des centrales à charbon et des voitures. Elle abîme les forêts, les lacs et les monuments.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Pluie_acide"
   ]
  },
  "sanctus": {
   "titre": "Le Sanctus",
   "genre": "Textes sacrés",
   "info": "Prière de la messe en latin",
   "texte": "Une prière de la messe en latin, qui dit trois fois que Dieu est saint. Son début vient de la Bible : ce sont les mots que des anges chantent autour de Dieu.",
   "sources": [
    "san1"
   ],
   "mini": "Une prière de la messe en latin, qui dit trois fois que Dieu est saint. Son début vient de la Bible : ce sont les mots que des anges chantent autour de Dieu.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Sanctus"
   ]
  },
  "maracatu": {
   "titre": "Le maracatu",
   "genre": "Musique",
   "info": "Pernambouc, Brésil",
   "texte": "Un défilé royal au son de gros tambours, né à Recife, au Brésil. Il vient des cérémonies où des Africains et leurs descendants couronnaient leurs propres rois, au temps de l’esclavage.",
   "sources": [
    "mar1"
   ],
   "mini": "Un défilé royal au son de gros tambours, né à Recife, au Brésil. Il vient des cérémonies où des Africains et leurs descendants couronnaient leurs propres rois, au temps de l’esclavage.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Maracatu"
   ]
  },
  "notrepere": {
   "titre": "Le Notre Père",
   "genre": "Textes sacrés",
   "info": "Prière chrétienne · Bible",
   "texte": "La prière la plus connue des chrétiens. Dans la Bible, c’est Jésus qui l’apprend à ses disciples. Elle demande le pain de chaque jour et le pardon des fautes.",
   "sources": [
    "pat1"
   ],
   "mini": "La prière la plus connue des chrétiens. Dans la Bible, c’est Jésus qui l’apprend à ses disciples. Elle demande le pain de chaque jour et le pardon des fautes.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Notre_P%C3%A8re"
   ]
  },
  "pardonneleur": {
   "titre": "« Pardonne-leur, car ils ne savent pas ce qu’ils font »",
   "genre": "Textes sacrés",
   "info": "Évangile de Luc, dans la Bible",
   "texte": "Une phrase de Jésus dans la Bible. Cloué à la croix, il demande à Dieu de pardonner à ses bourreaux. On la cite quand des gens font du mal sans s’en rendre compte.",
   "sources": [
    "luc3"
   ],
   "mini": "Une phrase de Jésus dans la Bible. Cloué à la croix, il demande à Dieu de pardonner à ses bourreaux. On la cite quand des gens font du mal sans s’en rendre compte.",
   "lire": [
    "sur TopBible",
    "https://topbible.topchretien.com/luc.23.34/S21/"
   ]
  },
  "tupa": {
   "titre": "Tupã",
   "genre": "Croyances",
   "info": "Peuples tupi et guarani, Amérique du Sud",
   "texte": "Pour les peuples tupi et guarani d’Amérique du Sud, une force divine liée au tonnerre et aux éclairs. Dans un mythe guarani, il crée le monde et les premiers humains.",
   "sources": [
    "tup1",
    "tup2"
   ],
   "mini": "Pour les peuples tupi et guarani d’Amérique du Sud, une force divine liée au tonnerre et aux éclairs. Dans un mythe guarani, il crée le monde et les premiers humains.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Tup%C3%A3_(mythology)"
   ]
  },
  "peinedemort": {
   "titre": "La peine de mort",
   "genre": "Événements",
   "info": "Encore appliquée dans certains pays",
   "texte": "Une condamnation où l’État tue le condamné. En 2025, 113 pays l’avaient abolie pour tous les crimes. Le Brésil ne la garde que pour des crimes commis en temps de guerre.",
   "sources": [
    "pdm1",
    "pdm2",
    "pdm3"
   ],
   "mini": "Une condamnation où l’État tue le condamné. En 2025, 113 pays l’avaient abolie pour tous les crimes. Le Brésil ne la garde que pour des crimes commis en temps de guerre.",
   "lire": [
    "sur Vie publique",
    "https://www.vie-publique.fr/eclairage/19492-la-peine-de-mort-dans-le-monde"
   ]
  },
  "departmatos": {
   "titre": "Le départ d’Andre Matos",
   "genre": "Événements",
   "info": "Août 2000",
   "texte": "En août 2000, le chanteur Andre Matos quitte Angra avec le bassiste et le batteur. Tous les trois fondent ensuite le groupe Shaman. Les deux guitaristes recrutent trois nouveaux musiciens, dont le chanteur Edu Falaschi, et sortent Rebirth, « renaissance » en anglais.",
   "sources": [
    "mat1",
    "sha1",
    "rera",
    "rers"
   ],
   "mini": "En août 2000, le chanteur Andre Matos quitte Angra avec le bassiste et le batteur. Tous les trois fondent ensuite le groupe Shaman. Les deux guitaristes recrutent trois nouveaux musiciens, dont le chanteur Edu Falaschi, et sortent Rebirth, « renaissance » en anglais.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Andre_Matos"
   ]
  },
  "chopin20": {
   "titre": "Le Prélude nº 20 de Chopin",
   "genre": "Musique",
   "info": "Frédéric Chopin · publié en 1839",
   "texte": "Un morceau de piano très court, lent et triste, publié en 1839. De gros accords y avancent comme un cortège. Un chef d’orchestre l’a surnommé « Marche funèbre ».",
   "sources": [
    "cho1",
    "cho2",
    "cho3"
   ],
   "mini": "Un morceau de piano très court, lent et triste, publié en 1839. De gros accords y avancent comme un cortège. Un chef d’orchestre l’a surnommé « Marche funèbre ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Prelude,_Op._28,_No._20_(Chopin)"
   ]
  },
  "baiao": {
   "titre": "Le baião",
   "genre": "Musique",
   "info": "Nordeste du Brésil",
   "texte": "Une musique et une danse du Nordeste, une région du Brésil. On y entend un accordéon, un triangle et un gros tambour. Luiz Gonzaga l’a rendue célèbre à la radio dans les années 1940.",
   "sources": [
    "bai1"
   ],
   "mini": "Une musique et une danse du Nordeste, une région du Brésil. On y entend un accordéon, un triangle et un gros tambour. Luiz Gonzaga l’a rendue célèbre à la radio dans les années 1940.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Bai%C3%A3o_(musique)"
   ]
  },
  "carcara": {
   "titre": "Le carcará",
   "genre": "Croyances",
   "info": "Oiseau d’Amérique du Sud",
   "texte": "Un oiseau de proie d’Amérique du Sud, cousin des faucons. Il mange presque de tout, même des animaux morts. Au Brésil, une chanson célèbre en a fait un symbole de la lutte pour survivre.",
   "sources": [
    "car1",
    "car2",
    "car3"
   ],
   "mini": "Un oiseau de proie d’Amérique du Sud, cousin des faucons. Il mange presque de tout, même des animaux morts. Au Brésil, une chanson célèbre en a fait un symbole de la lutte pour survivre.",
   "lire": [
    "sur Wikipédia (en portugais)",
    "https://pt.wikipedia.org/wiki/Carcar%C3%A1"
   ]
  },
  "provchasse": {
   "titre": "« Un jour pour la proie, un jour pour le chasseur »",
   "genre": "Croyances",
   "info": "Proverbe en portugais",
   "texte": "Un dicton courant au Brésil et au Portugal. Il veut dire que la chance tourne : un jour on gagne, un jour on perd.",
   "sources": [
    "pro1",
    "pro2"
   ],
   "mini": "Un dicton courant au Brésil et au Portugal. Il veut dire que la chance tourne : un jour on gagne, un jour on perd.",
   "lire": [
    "sur Maiores e Melhores (en portugais)",
    "https://www.maioresemelhores.com/ditados-populares-mais-utilizados-no-brasil/"
   ]
  },
  "christ": {
   "titre": "Jésus-Christ",
   "genre": "Croyances",
   "info": "Christianisme · 1er siècle",
   "texte": "Pour les chrétiens, le fils de Dieu, venu sauver les humains. La Bible raconte sa vie : il soigne des malades, défend les pauvres, meurt sur la croix, puis ressuscite.",
   "sources": [
    "chr1"
   ],
   "mini": "Pour les chrétiens, le fils de Dieu, venu sauver les humains. La Bible raconte sa vie : il soigne des malades, défend les pauvres, meurt sur la croix, puis ressuscite.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/J%C3%A9sus-Christ"
   ]
  },
  "mamagenesis": {
   "titre": "« Mama » de Genesis",
   "genre": "Musique",
   "info": "1983",
   "texte": "Une chanson inquiétante de Genesis, sortie en 1983. Un très jeune homme est obsédé par une prostituée plus âgée, qu’il appelle « Mama ».",
   "sources": [
    "mam1",
    "mam2",
    "mam3"
   ],
   "mini": "Une chanson inquiétante de Genesis, sortie en 1983. Un très jeune homme est obsédé par une prostituée plus âgée, qu’il appelle « Mama ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Mama_(Genesis_song)"
   ]
  },
  "niven": {
   "titre": "The Moon’s a Balloon",
   "genre": "Romans et nouvelles",
   "info": "David Niven · 1971",
   "texte": "Les souvenirs de l’acteur anglais David Niven, sortis en 1971. Il y raconte entre autres son histoire, très jeune, avec une prostituée plus âgée que lui.",
   "sources": [
    "niv1",
    "niv2",
    "mam2"
   ],
   "mini": "Les souvenirs de l’acteur anglais David Niven, sortis en 1971. Il y raconte entre autres son histoire, très jeune, avec une prostituée plus âgée que lui.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_Moon%27s_a_Balloon"
   ]
  },
  "themessage": {
   "titre": "« The Message »",
   "genre": "Musique",
   "info": "Grandmaster Flash and the Furious Five · 1982",
   "texte": "Un des premiers grands raps à parler de la misère dans les villes, sorti en 1982. Il décrit la vie dure dans un quartier pauvre de New York.",
   "sources": [
    "msg1"
   ],
   "mini": "Un des premiers grands raps à parler de la misère dans les villes, sorti en 1982. Il décrit la vie dure dans un quartier pauvre de New York.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_Message_(Grandmaster_Flash_and_the_Furious_Five_song)"
   ]
  },
  "auroralivre": {
   "titre": "Aurora consurgens",
   "genre": "Textes sacrés",
   "info": "Traité d’alchimie · 15e siècle",
   "texte": "Un livre d’alchimie en latin, du 15e siècle. L’alchimie est l’ancêtre de la chimie, et elle rêvait de fabriquer de l’or. Dans ses peintures étranges, l’or est un soleil et l’argent une lune.",
   "sources": [
    "aur1",
    "aur2"
   ],
   "mini": "Un livre d’alchimie en latin, du 15e siècle. L’alchimie est l’ancêtre de la chimie, et elle rêvait de fabriquer de l’or. Dans ses peintures étranges, l’or est un soleil et l’argent une lune.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Aurora_consurgens"
   ]
  },
  "jung": {
   "titre": "Carl Jung",
   "genre": "Personnes",
   "info": "Psychiatre suisse · 1875-1961",
   "texte": "Il cherchait dans les rêves ce que l’esprit nous cache. C’est lui qui a fait redécouvrir le livre Aurora consurgens.",
   "sources": [
    "jun1",
    "aur1"
   ],
   "mini": "Il cherchait dans les rêves ce que l’esprit nous cache. C’est lui qui a fait redécouvrir le livre Aurora consurgens.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Carl_Gustav_Jung"
   ]
  },
  "troublesmentaux": {
   "titre": "Les troubles psychiques",
   "genre": "Sciences",
   "info": "Près d’une personne sur sept dans le monde",
   "texte": "Des maladies qui touchent les pensées, les émotions ou le comportement. Près d’une personne sur sept dans le monde en a une, et elles se soignent.",
   "sources": [
    "oms1"
   ],
   "mini": "Des maladies qui touchent les pensées, les émotions ou le comportement. Près d’une personne sur sept dans le monde en a une, et elles se soignent.",
   "lire": [
    "sur le site de l’OMS",
    "https://www.who.int/fr/news-room/fact-sheets/detail/mental-disorders"
   ]
  },
  "berimbau": {
   "titre": "Le berimbau",
   "genre": "Musique",
   "info": "Instrument du Brésil, venu d’Afrique",
   "texte": "Un arc avec une seule corde, qu’on frappe avec une baguette. Il donne le rythme de la capoeira, un art martial brésilien qui ressemble à une danse.",
   "sources": [
    "ber1"
   ],
   "mini": "Un arc avec une seule corde, qu’on frappe avec une baguette. Il donne le rythme de la capoeira, un art martial brésilien qui ressemble à une danse.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Berimbau"
   ]
  },
  "marchandsable": {
   "titre": "Le marchand de sable",
   "genre": "Croyances",
   "info": "Folklore du nord de l’Europe",
   "texte": "Dans les légendes du nord de l’Europe, il endort les enfants en leur jetant du sable dans les yeux.",
   "sources": [
    "mds1",
    "mds2"
   ],
   "mini": "Dans les légendes du nord de l’Europe, il endort les enfants en leur jetant du sable dans les yeux.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Marchand_de_sable_(folklore)"
   ]
  },
  "marcospontes": {
   "titre": "Marcos Pontes",
   "genre": "Personnes",
   "info": "Astronaute brésilien · né en 1963",
   "texte": "Le premier Brésilien à aller dans l’espace. Son voyage vers la Station spatiale internationale, en 2006, a duré environ dix jours.",
   "sources": [
    "pon1",
    "acmp"
   ],
   "mini": "Le premier Brésilien à aller dans l’espace. Son voyage vers la Station spatiale internationale, en 2006, a duré environ dix jours.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Marcos_Pontes"
   ]
  },
  "billebleue": {
   "titre": "La Bille bleue",
   "genre": "Sciences",
   "info": "Photo de la mission Apollo 17 · 1972",
   "texte": "Une photo très célèbre de la Terre entière, prise en 1972 par les astronautes d’Apollo 17 en route vers la Lune. Vue de là, elle ressemble à une bille de verre.",
   "sources": [
    "bil1"
   ],
   "mini": "Une photo très célèbre de la Terre entière, prise en 1972 par les astronautes d’Apollo 17 en route vers la Lune. Vue de là, elle ressemble à une bille de verre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Bille_bleue"
   ]
  },
  "policesync": {
   "titre": "« Synchronicity II » de The Police",
   "genre": "Musique",
   "info": "1983",
   "mini": "Une chanson de The Police, le groupe de Sting. Un père de famille étouffe entre sa maison et son travail. Au même moment, très loin de là, un monstre sort d’un lac écossais.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Synchronicity_II"
   ],
   "texte": "Une chanson de The Police, le groupe de Sting. Un père de famille étouffe entre sa maison et son travail. Au même moment, très loin de là, un monstre sort d’un lac écossais."
  },
  "synchronicite": {
   "titre": "La synchronicité",
   "genre": "Croyances",
   "info": "Idée de Carl Jung",
   "mini": "Deux événements arrivent ensemble, sans que l’un cause l’autre, et la coïncidence semble avoir un sens. Jung racontait qu’une patiente lui décrivait un rêve de scarabée doré quand un insecte presque pareil a cogné à la fenêtre. Ce n’est pas prouvé par la science.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Synchronicit%C3%A9"
   ],
   "texte": "Deux événements arrivent ensemble, sans que l’un cause l’autre, et la coïncidence semble avoir un sens. Jung racontait qu’une patiente lui décrivait un rêve de scarabée doré quand un insecte presque pareil a cogné à la fenêtre. Ce n’est pas prouvé par la science."
  },
  "lochness": {
   "titre": "Le monstre du loch Ness",
   "genre": "Croyances",
   "info": "Écosse",
   "mini": "Une créature géante qui vivrait dans un lac d’Écosse, le loch Ness. Elle est devenue célèbre dans les années 1930. La photo la plus connue, publiée en 1934, était un trucage.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Monstre_du_Loch_Ness"
   ],
   "texte": "Une créature géante qui vivrait dans un lac d’Écosse, le loch Ness. Elle est devenue célèbre dans les années 1930. La photo la plus connue, publiée en 1934, était un trucage."
  },
  "agnusdei": {
   "titre": "Agnus Dei",
   "genre": "Textes sacrés",
   "info": "Prière de la messe en latin",
   "mini": "« Agneau de Dieu » en latin : un nom donné à Jésus. C’est aussi une prière de la messe, qui demande à Dieu d’avoir pitié de nous et de nous donner la paix.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Agnus_Dei"
   ],
   "texte": "« Agneau de Dieu » en latin : un nom donné à Jésus. C’est aussi une prière de la messe, qui demande à Dieu d’avoir pitié de nous et de nous donner la paix."
  },
  "hemispheres": {
   "titre": "Les hémisphères du cerveau",
   "genre": "Sciences",
   "info": "Le gauche et le droit",
   "mini": "Notre cerveau est fait de deux moitiés, l’hémisphère gauche et l’hémisphère droit. Chacun commande le côté opposé du corps : c’est le gauche qui fait bouger la main droite. Un épais faisceau de nerfs les relie, pour qu’ils travaillent ensemble.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/H%C3%A9misph%C3%A8re_c%C3%A9r%C3%A9bral"
   ],
   "texte": "Notre cerveau est fait de deux moitiés, l’hémisphère gauche et l’hémisphère droit. Chacun commande le côté opposé du corps : c’est le gauche qui fait bouger la main droite. Un épais faisceau de nerfs les relie, pour qu’ils travaillent ensemble."
  },
  "soleilminuit": {
   "titre": "Le soleil de minuit",
   "genre": "Sciences",
   "info": "Près des pôles, en été",
   "mini": "Tout au nord de la Terre, en été, le Soleil ne se couche pas : il fait jour même à minuit. C’est parce que la Terre est penchée. On peut le voir dans le nord de la Suède.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Soleil_de_minuit"
   ],
   "texte": "Tout au nord de la Terre, en été, le Soleil ne se couche pas : il fait jour même à minuit. C’est parce que la Terre est penchée. On peut le voir dans le nord de la Suède."
  },
  "atabaque": {
   "titre": "L’atabaque",
   "genre": "Musique",
   "info": "Tambour du Brésil",
   "mini": "Un grand tambour en bois qu’on frappe avec les mains. Au Brésil, il accompagne la capoeira et les cérémonies des religions afro-brésiliennes.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Atabaque"
   ],
   "texte": "Un grand tambour en bois qu’on frappe avec les mains. Au Brésil, il accompagne la capoeira et les cérémonies des religions afro-brésiliennes."
  },
  "caverne": {
   "titre": "La caverne de Platon",
   "genre": "Philosophie",
   "info": "Platon · philosophe grec",
   "mini": "Des prisonniers vivent enchaînés au fond d’une grotte. Ils ne voient que des ombres sur un mur et croient que c’est le monde réel. L’un d’eux sort, découvre la lumière et revient le raconter, mais personne ne le croit.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/All%C3%A9gorie_de_la_caverne"
   ],
   "texte": "Des prisonniers vivent enchaînés au fond d’une grotte. Ils ne voient que des ombres sur un mur et croient que c’est le monde réel. L’un d’eux sort, découvre la lumière et revient le raconter, mais personne ne le croit."
  },
  "bigbang": {
   "titre": "Le Big Bang",
   "genre": "Sciences",
   "info": "Il y a environ 13,8 milliards d’années",
   "mini": "Au début, l’Univers était très chaud et très serré. Il a grandi d’un coup, et il grandit encore aujourd’hui. C’est l’explication des scientifiques pour les débuts de l’Univers.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Big_Bang"
   ],
   "texte": "Au début, l’Univers était très chaud et très serré. Il a grandi d’un coup, et il grandit encore aujourd’hui. C’est l’explication des scientifiques pour les débuts de l’Univers."
  },
  "veuvenoire": {
   "titre": "La veuve noire",
   "genre": "Sciences",
   "info": "Araignée venimeuse",
   "mini": "Une araignée noire avec une tache rouge en forme de sablier. Sa piqûre fait très mal, mais elle tue rarement. Son nom vient d’une croyance : la femelle mangerait toujours le mâle. En vrai, c’est rare.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Veuve_noire"
   ],
   "texte": "Une araignée noire avec une tache rouge en forme de sablier. Sa piqûre fait très mal, mais elle tue rarement. Son nom vient d’une croyance : la femelle mangerait toujours le mâle. En vrai, c’est rare."
  },
  "rush": {
   "titre": "Rush",
   "genre": "Musique",
   "info": "Groupe de rock canadien",
   "mini": "Un trio de Toronto, connu pour sa virtuosité et ses morceaux complexes. Geddy Lee est à la basse et au chant, Alex Lifeson à la guitare. Leur batteur célèbre, Neil Peart, est mort en 2020.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Rush_(groupe)"
   ],
   "texte": "Un trio de Toronto, connu pour sa virtuosité et ses morceaux complexes. Geddy Lee est à la basse et au chant, Alex Lifeson à la guitare. Leur batteur célèbre, Neil Peart, est mort en 2020."
  },
  "matthieu24": {
   "titre": "La fin du monde selon Matthieu",
   "genre": "Textes sacrés",
   "info": "Bible · Évangile de Matthieu, chapitre 24",
   "mini": "Assis sur le mont des Oliviers, Jésus décrit la fin du monde à ses disciples. Le soleil devient noir, les étoiles tombent, et des anges rassemblent les élus au son de la trompette.",
   "lire": [
    "dans la Bible en ligne",
    "https://www.bibleserver.com/LSG.BDS/Matthieu24"
   ],
   "texte": "Assis sur le mont des Oliviers, Jésus décrit la fin du monde à ses disciples. Le soleil devient noir, les étoiles tombent, et des anges rassemblent les élus au son de la trompette."
  },
  "swaggart": {
   "titre": "Le sermon de Jimmy Swaggart",
   "genre": "Personnes",
   "info": "États-Unis · 1972",
   "mini": "Jimmy Swaggart était un pasteur américain devenu une vedette de la télévision. En 1972, il sort un disque où il prêche. Son titre parle de missiles, de bombes atomiques et du retour de Jésus.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Jimmy_Swaggart"
   ],
   "texte": "Jimmy Swaggart était un pasteur américain devenu une vedette de la télévision. En 1972, il sort un disque où il prêche. Son titre parle de missiles, de bombes atomiques et du retour de Jésus."
  },
  "premierepierre": {
   "titre": "La première pierre",
   "genre": "Textes sacrés",
   "info": "Bible · Évangile de Jean, chapitre 8",
   "mini": "On amène à Jésus une femme infidèle, qu’on veut tuer à coups de pierres. Il répond que celui qui n’a jamais rien fait de mal peut lancer la première. Tout le monde s’en va.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/J%C3%A9sus_et_la_femme_adult%C3%A8re"
   ],
   "texte": "On amène à Jésus une femme infidèle, qu’on veut tuer à coups de pierres. Il répond que celui qui n’a jamais rien fait de mal peut lancer la première. Tout le monde s’en va."
  },
  "pasdegeant": {
   "titre": "Le premier pas sur la Lune",
   "genre": "Événements",
   "info": "Apollo 11 · juillet 1969",
   "mini": "L’Américain Neil Armstrong est le premier humain à marcher sur la Lune. Il dit alors que c’est un petit pas pour un homme, mais un bond de géant pour l’humanité.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Neil_Armstrong"
   ],
   "texte": "L’Américain Neil Armstrong est le premier humain à marcher sur la Lune. Il dit alors que c’est un petit pas pour un homme, mais un bond de géant pour l’humanité."
  },
  "etoilesneutrons": {
   "titre": "Les étoiles à neutrons",
   "genre": "Sciences",
   "info": "Restes d’étoiles géantes",
   "mini": "Ce qui reste quand une étoile géante explose : une boule grande comme une ville, mais plus lourde que le Soleil. En août 2017, des scientifiques ont capté pour la première fois le signal de deux étoiles à neutrons qui se percutaient.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/%C3%89toile_%C3%A0_neutrons"
   ],
   "texte": "Ce qui reste quand une étoile géante explose : une boule grande comme une ville, mais plus lourde que le Soleil. En août 2017, des scientifiques ont capté pour la première fois le signal de deux étoiles à neutrons qui se percutaient."
  },
  "jericho": {
   "titre": "Les murs de Jéricho",
   "genre": "Textes sacrés",
   "info": "Bible · Livre de Josué, chapitre 6",
   "mini": "Pendant sept jours, le peuple de Josué fait le tour de la ville de Jéricho. Le dernier jour, ils en font sept fois le tour, les prêtres sonnent de la trompette, tout le monde crie, et les murs s’écroulent. Pour beaucoup d’historiens, c’est une légende.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Bataille_de_J%C3%A9richo"
   ],
   "texte": "Pendant sept jours, le peuple de Josué fait le tour de la ville de Jéricho. Le dernier jour, ils en font sept fois le tour, les prêtres sonnent de la trompette, tout le monde crie, et les murs s’écroulent. Pour beaucoup d’historiens, c’est une légende."
  },
  "vidassecas": {
   "titre": "Vidas secas",
   "genre": "Romans et nouvelles",
   "info": "Graciliano Ramos · 1938",
   "mini": "Un grand roman brésilien, traduit en français sous le titre Vies arides. Une famille pauvre et sa chienne marchent dans une région du Brésil ravagée par la sécheresse. La fin peut se lire comme un retour au début, comme si la misère ne s’arrêtait jamais.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vies_arides"
   ],
   "texte": "Un grand roman brésilien, traduit en français sous le titre Vies arides. Une famille pauvre et sa chienne marchent dans une région du Brésil ravagée par la sécheresse. La fin peut se lire comme un retour au début, comme si la misère ne s’arrêtait jamais."
  },
  "mortmatos": {
   "titre": "La mort d’Andre Matos",
   "genre": "Événements",
   "info": "8 juin 2019",
   "mini": "Andre Matos a été le premier chanteur d’Angra, de 1991 à 2000, puis celui de Shaman. Il est mort d’une crise cardiaque à São Paulo, à 47 ans, pendant la tournée de retrouvailles de Shaman.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Andre_Matos"
   ],
   "texte": "Andre Matos a été le premier chanteur d’Angra, de 1991 à 2000, puis celui de Shaman. Il est mort d’une crise cardiaque à São Paulo, à 47 ans, pendant la tournée de retrouvailles de Shaman."
  },
  "covidbresil": {
   "titre": "La pandémie de Covid-19 au Brésil",
   "genre": "Événements",
   "info": "À partir de 2020",
   "mini": "Le virus arrive au Brésil au début de 2020. Le pays devient l’un des plus touchés du monde, avec plus de 700 000 morts.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Pand%C3%A9mie_de_Covid-19_au_Br%C3%A9sil"
   ],
   "texte": "Le virus arrive au Brésil au début de 2020. Le pays devient l’un des plus touchés du monde, avec plus de 700 000 morts."
  },
  "soislechangement": {
   "titre": "« Sois le changement que tu veux voir dans le monde »",
   "genre": "Personnes",
   "info": "Phrase attribuée à Gandhi",
   "mini": "On la prête souvent à Gandhi, qui a mené l’Inde à l’indépendance par la non-violence. On n’en a trouvé aucune trace dans ses écrits, même si sa famille affirme qu’il le disait. Une enseignante américaine, Arleen Lorrance, a publié une phrase très proche en 1974.",
   "lire": [
    "sur Quote Investigator (en anglais)",
    "https://quoteinvestigator.com/2017/10/23/be-change/"
   ],
   "texte": "On la prête souvent à Gandhi, qui a mené l’Inde à l’indépendance par la non-violence. On n’en a trouvé aucune trace dans ses écrits, même si sa famille affirme qu’il le disait. Une enseignante américaine, Arleen Lorrance, a publié une phrase très proche en 1974."
  },
  "chamanisme": {
   "titre": "Le chamanisme",
   "genre": "Croyances",
   "info": "Le mot vient de Sibérie",
   "mini": "Un ensemble de croyances où une personne, le chaman, sert d’intermédiaire entre les humains et les esprits. Il entre en transe pour leur parler et aider sa communauté. On trouve des pratiques de ce type en Sibérie, en Mongolie, dans les Amériques et ailleurs.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Chamanisme"
   ],
   "texte": "Un ensemble de croyances où une personne, le chaman, sert d’intermédiaire entre les humains et les esprits. Il entre en transe pour leur parler et aider sa communauté. On trouve des pratiques de ce type en Sibérie, en Mongolie, dans les Amériques et ailleurs."
  },
  "peuplementamerique": {
   "titre": "Le premier peuplement de l’Amérique",
   "genre": "Événements",
   "info": "Préhistoire",
   "mini": "Les premiers habitants de l’Amérique sont venus d’Asie. Pendant la dernière glaciation, la mer était plus basse : une bande de terre reliait la Sibérie à l’Alaska, là où se trouve aujourd’hui le détroit de Béring. Les scientifiques discutent encore de la date et du chemin suivi.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Premier_peuplement_de_l%27Am%C3%A9rique"
   ],
   "texte": "Les premiers habitants de l’Amérique sont venus d’Asie. Pendant la dernière glaciation, la mer était plus basse : une bande de terre reliait la Sibérie à l’Alaska, là où se trouve aujourd’hui le détroit de Béring. Les scientifiques discutent encore de la date et du chemin suivi."
  },
  "musiqueandine": {
   "titre": "La musique andine",
   "genre": "Musique",
   "info": "Pérou, Bolivie, Équateur…",
   "mini": "La musique traditionnelle des Andes, née chez des peuples comme les Quechuas et les Aymaras. On la reconnaît à ses flûtes en roseau (la quena et la flûte de Pan), à son grand tambour et au charango, une petite guitare aiguë.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Musique_andine"
   ],
   "texte": "La musique traditionnelle des Andes, née chez des peuples comme les Quechuas et les Aymaras. On la reconnaît à ses flûtes en roseau (la quena et la flûte de Pan), à son grand tambour et au charango, une petite guitare aiguë."
  },
  "westernspaghetti": {
   "titre": "Le western spaghetti",
   "genre": "Films",
   "info": "Surtout les années 1960 et 1970",
   "mini": "Des westerns faits par des Italiens, souvent tournés dans le désert de Tabernas, en Espagne. Les plus célèbres sont ceux de Sergio Leone, comme Il était une fois dans l’Ouest. Ennio Morricone en a composé la musique, avec des sons inattendus comme la guimbarde ou les carillons.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Western_spaghetti"
   ],
   "texte": "Des westerns faits par des Italiens, souvent tournés dans le désert de Tabernas, en Espagne. Les plus célèbres sont ceux de Sergio Leone, comme Il était une fois dans l’Ouest. Ennio Morricone en a composé la musique, avec des sons inattendus comme la guimbarde ou les carillons."
  },
  "tchaikovski": {
   "titre": "Tchaïkovski",
   "genre": "Personnes",
   "info": "Compositeur russe · 1840-1893",
   "mini": "Un des grands compositeurs de musique classique. On lui doit les ballets Le Lac des cygnes et Casse-Noisette, et un concerto pour piano très célèbre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Piotr_Ilitch_Tcha%C3%AFkovski"
   ],
   "texte": "Un des grands compositeurs de musique classique. On lui doit les ballets Le Lac des cygnes et Casse-Noisette, et un concerto pour piano très célèbre."
  },
  "faust": {
   "titre": "Faust",
   "genre": "Théâtre",
   "info": "Goethe · 1808 et 1832",
   "mini": "Un savant, déçu par tout ce qu’il a appris, fait un pacte avec un démon, Méphistophélès. Le démon le servira sur terre et lui fera goûter tous les plaisirs. En échange, il aura son âme après sa mort. Mais à la fin de la seconde partie, Faust est sauvé.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Faust_(Goethe)"
   ],
   "texte": "Un savant, déçu par tout ce qu’il a appris, fait un pacte avec un démon, Méphistophélès. Le démon le servira sur terre et lui fera goûter tous les plaisirs. En échange, il aura son âme après sa mort. Mais à la fin de la seconde partie, Faust est sauvé."
  },
  "rouefortune": {
   "titre": "La roue de la Fortune",
   "genre": "Croyances",
   "info": "Antiquité et Moyen Âge",
   "mini": "Chez les Romains, Fortuna est la déesse du hasard. Elle fait tourner une roue : ceux qui sont en haut finissent en bas, et l’inverse. Au Moyen Âge, l’image sert à rappeler que la chance ne dure pas.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Wheel_of_Fortune_(medieval)"
   ],
   "texte": "Chez les Romains, Fortuna est la déesse du hasard. Elle fait tourner une roue : ceux qui sont en haut finissent en bas, et l’inverse. Au Moyen Âge, l’image sert à rappeler que la chance ne dure pas."
  },
  "dilruba": {
   "titre": "Le dilruba",
   "genre": "Musique",
   "info": "Instrument indien",
   "mini": "Un instrument à cordes qu’on joue avec un archet, comme un violon, mais assis par terre. Sous les cordes frottées, d’autres cordes vibrent toutes seules et donnent un son qui résonne longtemps.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Dilruba"
   ],
   "texte": "Un instrument à cordes qu’on joue avec un archet, comme un violon, mais assis par terre. Sous les cordes frottées, d’autres cordes vibrent toutes seules et donnent un son qui résonne longtemps."
  },
  "cornemuse": {
   "titre": "La cornemuse écossaise",
   "genre": "Musique",
   "info": "Instrument écossais",
   "mini": "Un instrument à vent avec une poche qu’on remplit d’air. Un tuyau joue la mélodie, et trois autres, les bourdons, tiennent toujours la même note. On l’entend aussi dans l’armée britannique.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Great_Highland_bagpipe"
   ],
   "texte": "Un instrument à vent avec une poche qu’on remplit d’air. Un tuyau joue la mélodie, et trois autres, les bourdons, tiennent toujours la même note. On l’entend aussi dans l’armée britannique."
  },
  "darbouka": {
   "titre": "La darbouka",
   "genre": "Musique",
   "info": "Afrique du Nord et Moyen-Orient",
   "mini": "Un tambour en forme de vase, en terre cuite ou en métal, qu’on frappe avec les mains. C’est un des instruments de base de la musique arabe. On écrit aussi derbouka ou derbak.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Darbouka"
   ],
   "texte": "Un tambour en forme de vase, en terre cuite ou en métal, qu’on frappe avec les mains. C’est un des instruments de base de la musique arabe. On écrit aussi derbouka ou derbak."
  },
  "moresisters": {
   "titre": "« More » de The Sisters of Mercy",
   "genre": "Musique",
   "info": "1990",
   "mini": "Une chanson des Anglais de The Sisters of Mercy, un groupe très influent du rock gothique. Le groupe n’a pas de batteur : il joue avec une boîte à rythmes. Le chanteur, Andrew Eldritch, l’a écrite avec Jim Steinman, l’auteur de « Total Eclipse of the Heart ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/More_(The_Sisters_of_Mercy_song)"
   ],
   "texte": "Une chanson des Anglais de The Sisters of Mercy, un groupe très influent du rock gothique. Le groupe n’a pas de batteur : il joue avec une boîte à rythmes. Le chanteur, Andrew Eldritch, l’a écrite avec Jim Steinman, l’auteur de « Total Eclipse of the Heart »."
  },
  "sitar": {
   "titre": "Le sitar",
   "genre": "Musique",
   "info": "Instrument indien",
   "mini": "Un grand instrument à cordes du nord de l’Inde, avec un très long manche. On pince les cordes du dessus, et d’autres, placées dessous, vibrent toutes seules. Dans les années 1960, les Beatles l’ont utilisé dans plusieurs chansons.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Sitar"
   ],
   "texte": "Un grand instrument à cordes du nord de l’Inde, avec un très long manche. On pince les cordes du dessus, et d’autres, placées dessous, vibrent toutes seules. Dans les années 1960, les Beatles l’ont utilisé dans plusieurs chansons."
  },
  "angesdechus": {
   "titre": "Les anges déchus",
   "genre": "Croyances",
   "info": "Judaïsme, christianisme, islam",
   "mini": "Des anges chassés du paradis parce qu’ils ont désobéi à Dieu ou se sont révoltés contre lui. Le plus connu est Lucifer, qu’on a fini par confondre avec Satan.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ange_d%C3%A9chu"
   ],
   "texte": "Des anges chassés du paradis parce qu’ils ont désobéi à Dieu ou se sont révoltés contre lui. Le plus connu est Lucifer, qu’on a fini par confondre avec Satan."
  },
  "pistelarmes": {
   "titre": "La Piste des larmes",
   "genre": "Événements",
   "info": "États-Unis · années 1830",
   "mini": "Les États-Unis chassent de leurs terres plusieurs peuples autochtones, dont les Cherokees, pour donner ces terres à des colons. Ils les forcent à partir à l’ouest du fleuve Mississippi. Des milliers de personnes meurent en chemin. En anglais, on dit Trail of Tears.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Piste_des_larmes"
   ],
   "texte": "Les États-Unis chassent de leurs terres plusieurs peuples autochtones, dont les Cherokees, pour donner ces terres à des colons. Ils les forcent à partir à l’ouest du fleuve Mississippi. Des milliers de personnes meurent en chemin. En anglais, on dit Trail of Tears."
  },
  "couronneepines": {
   "titre": "La couronne d’épines",
   "genre": "Croyances",
   "info": "Christianisme",
   "mini": "Dans les Évangiles, des soldats romains posent une couronne d’épines sur la tête de Jésus avant de le crucifier. Ils veulent se moquer de lui, parce qu’il se dirait roi des Juifs.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Sainte_Couronne"
   ],
   "texte": "Dans les Évangiles, des soldats romains posent une couronne d’épines sur la tête de Jésus avant de le crucifier. Ils veulent se moquer de lui, parce qu’il se dirait roi des Juifs."
  },
  "quichua": {
   "titre": "Le quichua",
   "genre": "Langues",
   "info": "Équateur et pays voisins",
   "mini": "Une langue autochtone des Andes et de l’Amazonie, parlée surtout en Équateur. Elle est très proche du quechua, la langue officielle de l’Empire inca au 15e siècle. On écrit aussi kichwa.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Kichwa"
   ],
   "texte": "Une langue autochtone des Andes et de l’Amazonie, parlée surtout en Équateur. Elle est très proche du quechua, la langue officielle de l’Empire inca au 15e siècle. On écrit aussi kichwa."
  },
  "magicienoz": {
   "titre": "Le Magicien d’Oz",
   "genre": "Romans et nouvelles",
   "info": "L. Frank Baum · 1900",
   "mini": "Une tornade emporte la petite Dorothy au pays d’Oz. Pour rentrer chez elle, elle doit suivre une route de briques jaunes jusqu’à la Cité d’Émeraude, où vit le magicien. On connaît surtout cette route par le film de 1939, avec Judy Garland.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Magicien_d%27Oz"
   ],
   "texte": "Une tornade emporte la petite Dorothy au pays d’Oz. Pour rentrer chez elle, elle doit suivre une route de briques jaunes jusqu’à la Cité d’Émeraude, où vit le magicien. On connaît surtout cette route par le film de 1939, avec Judy Garland."
  },
  "amagyat": {
   "titre": "L’ämägyat",
   "genre": "Croyances",
   "info": "Iakoutes · Sibérie",
   "mini": "Chez les Iakoutes, un peuple de Sibérie, c’est l’esprit qui protège le chaman. Il reste près de lui, le conseille et le défend. C’est en général l’esprit d’un chaman mort. Le même mot désigne le disque de fer que le chaman porte sur la poitrine.",
   "lire": [
    "dans le livre de Maria Czaplicka, 1914 (en anglais)",
    "https://sacred-texts.com/sha/sis/sis04.htm"
   ],
   "texte": "Chez les Iakoutes, un peuple de Sibérie, c’est l’esprit qui protège le chaman. Il reste près de lui, le conseille et le défend. C’est en général l’esprit d’un chaman mort. Le même mot désigne le disque de fer que le chaman porte sur la poitrine."
  },
  "narcisse": {
   "titre": "Narcisse",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "mini": "Un jeune homme si beau que tout le monde l’aime, mais qui n’aime personne. Un jour, il voit son reflet dans l’eau et en tombe amoureux. Il ne peut plus s’en détacher et finit par en mourir.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Narcisse_(mythologie)"
   ],
   "texte": "Un jeune homme si beau que tout le monde l’aime, mais qui n’aime personne. Un jour, il voit son reflet dans l’eau et en tombe amoureux. Il ne peut plus s’en détacher et finit par en mourir."
  },
  "twilightzone": {
   "titre": "The Twilight Zone",
   "genre": "Séries télé",
   "info": "Rod Serling · 1959-1964",
   "mini": "Une série américaine en noir et blanc, appelée La Quatrième Dimension en français. Chaque épisode plonge des gens ordinaires dans une situation étrange, souvent avec une fin surprenante. En anglais, la série a rendu ce nom célèbre pour parler d’un moment irréel.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Quatri%C3%A8me_Dimension_(s%C3%A9rie_t%C3%A9l%C3%A9vis%C3%A9e)"
   ],
   "texte": "Une série américaine en noir et blanc, appelée La Quatrième Dimension en français. Chaque épisode plonge des gens ordinaires dans une situation étrange, souvent avec une fin surprenante. En anglais, la série a rendu ce nom célèbre pour parler d’un moment irréel."
  },
  "prierecommune": {
   "titre": "Le Livre de la prière commune",
   "genre": "Textes sacrés",
   "info": "Église d’Angleterre · 1549",
   "mini": "Le livre de prières de l’Église d’Angleterre. C’est de là que vient une phrase qu’on dit encore aux enterrements : « cendres aux cendres, poussière à la poussière ». Elle rappelle que notre corps retourne à la terre.",
   "lire": [
    "sur GotQuestions (en anglais)",
    "https://www.gotquestions.org/ashes-to-ashes-dust-to-dust.html"
   ],
   "texte": "Le livre de prières de l’Église d’Angleterre. C’est de là que vient une phrase qu’on dit encore aux enterrements : « cendres aux cendres, poussière à la poussière ». Elle rappelle que notre corps retourne à la terre."
  },
  "signedsealed": {
   "titre": "Signed, sealed and delivered",
   "genre": "Langues",
   "info": "Expression anglaise",
   "mini": "« Signé, scellé et remis ». Autrefois, en Angleterre, la vente d’un terrain n’était valable qu’après ces trois étapes : on signait le contrat, on y mettait son sceau, puis on le remettait à l’autre personne. Aujourd’hui, l’expression veut dire que tout est réglé.",
   "lire": [
    "sur The Phrase Finder (en anglais)",
    "https://www.phrases.org.uk/bulletin_board/47/messages/154.html"
   ],
   "texte": "« Signé, scellé et remis ». Autrefois, en Angleterre, la vente d’un terrain n’était valable qu’après ces trois étapes : on signait le contrat, on y mettait son sceau, puis on le remettait à l’autre personne. Aujourd’hui, l’expression veut dire que tout est réglé."
  },
  "kurenai": {
   "titre": "Kurenai",
   "genre": "Musique",
   "info": "X Japan · 1989",
   "mini": "L’une des chansons les plus connues de X Japan, un groupe de metal japonais. Elle est écrite par Yoshiki, le batteur et pianiste. Le titre veut dire « rouge cramoisi ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Kurenai_(song)"
   ],
   "texte": "L’une des chansons les plus connues de X Japan, un groupe de metal japonais. Elle est écrite par Yoshiki, le batteur et pianiste. Le titre veut dire « rouge cramoisi »."
  },
  "etapesdeuil": {
   "titre": "Les étapes du deuil",
   "genre": "Sciences",
   "info": "Élisabeth Kübler-Ross · 1969",
   "mini": "Selon cette psychiatre suisse, une personne qui va mourir peut passer par cinq étapes : le refus d’y croire, la colère, le marchandage, la tristesse et l’acceptation. On a ensuite appliqué l’idée au deuil. Elle est célèbre, mais beaucoup de chercheurs la critiquent : chacun vit son deuil à sa façon.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Mod%C3%A8le_de_K%C3%BCbler-Ross"
   ],
   "texte": "Selon cette psychiatre suisse, une personne qui va mourir peut passer par cinq étapes : le refus d’y croire, la colère, le marchandage, la tristesse et l’acceptation. On a ensuite appliqué l’idée au deuil. Elle est célèbre, mais beaucoup de chercheurs la critiquent : chacun vit son deuil à sa façon."
  },
  "bootson": {
   "titre": "Die with your boots on",
   "genre": "Langues",
   "info": "Expression anglaise",
   "mini": "« Mourir avec ses bottes aux pieds ». L’expression vient de l’Ouest américain. Elle veut dire mourir debout, en se battant jusqu’au bout. Iron Maiden en a fait le titre d’une chanson en 1983.",
   "lire": [
    "sur Songfacts (en anglais)",
    "https://www.songfacts.com/facts/iron-maiden/die-with-your-boots-on"
   ],
   "texte": "« Mourir avec ses bottes aux pieds ». L’expression vient de l’Ouest américain. Elle veut dire mourir debout, en se battant jusqu’au bout. Iron Maiden en a fait le titre d’une chanson en 1983."
  },
  "carryonangra": {
   "titre": "« Carry On » d’Angra",
   "genre": "Musique",
   "info": "Andre Matos · 1993",
   "mini": "Une chanson d’Angels Cry, le premier album d’Angra. Andre Matos en a écrit les paroles. Elle encourage à continuer malgré la solitude et les épreuves.",
   "lire": [
    "sur la page de la chanson",
    "#chanson-carry-on"
   ],
   "texte": "Une chanson d’Angels Cry, le premier album d’Angra. Andre Matos en a écrit les paroles. Elle encourage à continuer malgré la solitude et les épreuves."
  },
  "fairytaleshaman": {
   "titre": "« Fairy Tale » de Shaman",
   "genre": "Musique",
   "info": "Andre Matos · 2002",
   "mini": "Une chanson de Ritual, le premier album de Shaman, et l’un de ses plus grands succès. Andre Matos y raconte l’attente d’une dame dont l’amour ne reviendra pas.",
   "lire": [
    "sur la page de la chanson",
    "#chanson-fairy-tale"
   ],
   "texte": "Une chanson de Ritual, le premier album de Shaman, et l’un de ses plus grands succès. Andre Matos y raconte l’attente d’une dame dont l’amour ne reviendra pas."
  },
  "rescuematos": {
   "titre": "« Rescue » d’Andre Matos",
   "genre": "Musique",
   "info": "2007",
   "mini": "Une chanson de Time to Be Free, le premier album qu’Andre Matos sort sous son propre nom, après avoir quitté Shaman. Il l’a composée avec les frères Hugo et Luis Mariutti.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Time_to_Be_Free"
   ],
   "texte": "Une chanson de Time to Be Free, le premier album qu’Andre Matos sort sous son propre nom, après avoir quitté Shaman. Il l’a composée avec les frères Hugo et Luis Mariutti."
  },
  "heureuxtoujours": {
   "titre": "« Ils vécurent heureux pour toujours »",
   "genre": "Langues",
   "info": "Formule de fin des contes",
   "mini": "La phrase qui ferme beaucoup de contes de fées : les épreuves sont finies et le bonheur ne s’arrêtera plus. En anglais, on dit « happily ever after ». En portugais, la langue des musiciens, on dit « viveram felizes para sempre ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Happy_ending"
   ],
   "texte": "La phrase qui ferme beaucoup de contes de fées : les épreuves sont finies et le bonheur ne s’arrêtera plus. En anglais, on dit « happily ever after ». En portugais, la langue des musiciens, on dit « viveram felizes para sempre »."
  },
  "shawadawa": {
   "titre": "Les Shawãdawa, le peuple de l’ara",
   "genre": "Croyances",
   "info": "Acre, Amazonie brésilienne",
   "mini": "Un peuple autochtone du Brésil qui vit dans l’État de l’Acre, en Amazonie. Son nom est lié à l’ara, un grand perroquet coloré. Il compte quelques centaines de personnes. Sa langue est menacée, et il travaille à la faire revivre.",
   "lire": [
    "sur le site de la CPI-Acre (en portugais)",
    "https://cpiacre.org.br/shawadawa/"
   ],
   "texte": "Un peuple autochtone du Brésil qui vit dans l’État de l’Acre, en Amazonie. Son nom est lié à l’ara, un grand perroquet coloré. Il compte quelques centaines de personnes. Sa langue est menacée, et il travaille à la faire revivre."
  },
  "ritualshaman": {
   "titre": "« Ritual », le premier album de Shaman",
   "genre": "Musique",
   "info": "2002",
   "mini": "Le disque qui a lancé le groupe, avec Andre Matos au chant. Il parle de chamanisme et des croyances de nombreux peuples.",
   "lire": [
    "sur la page de l’album",
    "#album-ritual"
   ],
   "texte": "Le disque qui a lancé le groupe, avec Andre Matos au chant. Il parle de chamanisme et des croyances de nombreux peuples."
  },
  "malleus": {
   "titre": "Malleus Maleficarum",
   "genre": "Textes sacrés",
   "info": "Heinrich Kramer · vers 1486",
   "mini": "« Le Marteau des sorcières », en latin. Ce livre écrit par un religieux dominicain explique comment repérer, juger et torturer les personnes accusées de sorcellerie. Il a été réimprimé pendant près de deux siècles.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Malleus_Maleficarum"
   ],
   "texte": "« Le Marteau des sorcières », en latin. Ce livre écrit par un religieux dominicain explique comment repérer, juger et torturer les personnes accusées de sorcellerie. Il a été réimprimé pendant près de deux siècles."
  },
  "processorcieres": {
   "titre": "Les procès de sorcières de Fulda et de Mayence",
   "genre": "Événements",
   "info": "Allemagne · 16e et 17e siècles",
   "mini": "À cette époque, des milliers de personnes accusées de sorcellerie sont exécutées dans les régions allemandes, surtout des femmes. Rien qu’à Fulda, environ 250 personnes meurent entre 1603 et 1606.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Fulda_witch_trials"
   ],
   "texte": "À cette époque, des milliers de personnes accusées de sorcellerie sont exécutées dans les régions allemandes, surtout des femmes. Rien qu’à Fulda, environ 250 personnes meurent entre 1603 et 1606."
  },
  "dominicains": {
   "titre": "Les dominicains",
   "genre": "Croyances",
   "info": "Ordre religieux catholique · 1215",
   "mini": "Des religieux qui vivent en communauté et voyagent pour prêcher. Saint Dominique a fondé leur ordre à Toulouse. Au 13e siècle, le pape leur confie l’Inquisition, le tribunal de l’Église qui juge ceux qui s’écartent de la foi.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ordre_des_Pr%C3%AAcheurs"
   ],
   "texte": "Des religieux qui vivent en communauté et voyagent pour prêcher. Saint Dominique a fondé leur ordre à Toulouse. Au 13e siècle, le pape leur confie l’Inquisition, le tribunal de l’Église qui juge ceux qui s’écartent de la foi."
  },
  "bicken": {
   "titre": "Johann Adam von Bicken",
   "genre": "Personnes",
   "info": "Archevêque de Mayence · 1564-1604",
   "mini": "Il dirige l’archevêché et la région de Mayence de 1601 à sa mort. Environ 650 personnes accusées de sorcellerie y sont exécutées pendant ces années-là.",
   "lire": [
    "sur Wikipédia (en allemand)",
    "https://de.wikipedia.org/wiki/Johann_Adam_von_Bicken"
   ],
   "texte": "Il dirige l’archevêché et la région de Mayence de 1601 à sa mort. Environ 650 personnes accusées de sorcellerie y sont exécutées pendant ces années-là."
  },
  "clement8": {
   "titre": "Le pape Clément VIII",
   "genre": "Personnes",
   "info": "Pape de 1592 à 1605",
   "mini": "Un pape italien. Sous son règne, l’Inquisition de Rome condamne le philosophe Giordano Bruno, brûlé vif en 1600 pour ses idées.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cl%C3%A9ment_VIII"
   ],
   "texte": "Un pape italien. Sous son règne, l’Inquisition de Rome condamne le philosophe Giordano Bruno, brûlé vif en 1600 pour ses idées."
  },
  "druides": {
   "titre": "Les druides",
   "genre": "Croyances",
   "info": "Antiquité celtique",
   "mini": "Chez les Celtes, le druide s’occupe de la religion, mais il est aussi professeur, juge et conseiller du roi. Les druides ont disparu avec l’arrivée des Romains, puis du christianisme.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Druide"
   ],
   "texte": "Chez les Celtes, le druide s’occupe de la religion, mais il est aussi professeur, juge et conseiller du roi. Les druides ont disparu avec l’arrivée des Romains, puis du christianisme."
  },
  "cerclespierres": {
   "titre": "Les cercles de pierres",
   "genre": "Lieux",
   "info": "Préhistoire",
   "mini": "De grandes pierres dressées en rond, il y a plusieurs milliers d’années. Stonehenge, en Angleterre, est le plus célèbre. On ne sait pas vraiment à quoi ils servaient.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cromlech"
   ],
   "texte": "De grandes pierres dressées en rond, il y a plusieurs milliers d’années. Stonehenge, en Angleterre, est le plus célèbre. On ne sait pas vraiment à quoi ils servaient."
  },
  "avalon": {
   "titre": "Avalon",
   "genre": "Croyances",
   "info": "Légende du roi Arthur",
   "mini": "L’île où l’on emmène le roi Arthur, blessé dans sa dernière bataille. La fée Morgane l’y soigne. La légende de l’île apparaît dans un livre du 12e siècle.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Avalon"
   ],
   "texte": "L’île où l’on emmène le roi Arthur, blessé dans sa dernière bataille. La fée Morgane l’y soigne. La légende de l’île apparaît dans un livre du 12e siècle."
  },
  "gnose": {
   "titre": "La gnose",
   "genre": "Croyances",
   "info": "2e et 3e siècles",
   "mini": "« Connaissance », en grec. Selon les gnostiques, notre monde matériel est une prison pour l’âme. On s’en libère grâce à un savoir caché, réservé à ceux qui y sont préparés.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Gnosticisme"
   ],
   "texte": "« Connaissance », en grec. Selon les gnostiques, notre monde matériel est une prison pour l’âme. On s’en libère grâce à un savoir caché, réservé à ceux qui y sont préparés."
  },
  "elfesnains": {
   "titre": "Les elfes et les nains",
   "genre": "Croyances",
   "info": "Légendes du nord de l’Europe",
   "mini": "Dans les vieilles légendes nordiques, les elfes sont des esprits de la nature et les nains, des forgerons qui vivent sous terre. L’écrivain J. R. R. Tolkien a beaucoup changé l’image des elfes : chez lui, ils sont beaux et sages.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Elfe"
   ],
   "texte": "Dans les vieilles légendes nordiques, les elfes sont des esprits de la nature et les nains, des forgerons qui vivent sous terre. L’écrivain J. R. R. Tolkien a beaucoup changé l’image des elfes : chez lui, ils sont beaux et sages."
  },
  "hades": {
   "titre": "Hadès",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "mini": "Le dieu grec qui règne sur les morts, sous la terre. C’est le frère de Zeus. Son nom désigne aussi le monde des morts lui-même.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Had%C3%A8s"
   ],
   "texte": "Le dieu grec qui règne sur les morts, sous la terre. C’est le frère de Zeus. Son nom désigne aussi le monde des morts lui-même."
  },
  "mammon": {
   "titre": "Mammon",
   "genre": "Textes sacrés",
   "info": "Bible · Évangile selon Matthieu",
   "mini": "Dans la Bible, c’est l’argent, présenté comme un faux dieu. Jésus dit qu’on ne peut pas servir à la fois Dieu et Mammon.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Mammon"
   ],
   "texte": "Dans la Bible, c’est l’argent, présenté comme un faux dieu. Jésus dit qu’on ne peut pas servir à la fois Dieu et Mammon."
  },
  "horeb": {
   "titre": "Le mont Horeb",
   "genre": "Textes sacrés",
   "info": "Bible · Ancien Testament",
   "mini": "La montagne où, dans la Bible, Dieu donne les Dix Commandements à Moïse. On pense souvent que c’est le même lieu que le mont Sinaï.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Mont_Horeb"
   ],
   "texte": "La montagne où, dans la Bible, Dieu donne les Dix Commandements à Moïse. On pense souvent que c’est le même lieu que le mont Sinaï."
  },
  "signedecroix": {
   "titre": "Le signe de croix",
   "genre": "Croyances",
   "info": "Geste chrétien",
   "mini": "Un geste de prière : on trace une croix sur soi avec la main en disant « Au nom du Père, et du Fils, et du Saint-Esprit ». En latin, la phrase commence par « In nomine Patris ».",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Signe_de_croix"
   ],
   "texte": "Un geste de prière : on trace une croix sur soi avec la main en disant « Au nom du Père, et du Fils, et du Saint-Esprit ». En latin, la phrase commence par « In nomine Patris »."
  },
  "catacombes": {
   "titre": "Les catacombes de Rome",
   "genre": "Lieux",
   "info": "À partir du 2e siècle",
   "mini": "Des cimetières creusés sous la terre, autour de Rome, où les premiers chrétiens enterraient leurs morts. On en connaît une soixantaine, avec des centaines de kilomètres de galeries.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Catacombes_de_Rome"
   ],
   "texte": "Des cimetières creusés sous la terre, autour de Rome, où les premiers chrétiens enterraient leurs morts. On en connaît une soixantaine, avec des centaines de kilomètres de galeries."
  },
  "kosovo": {
   "titre": "La guerre du Kosovo",
   "genre": "Événements",
   "info": "1998-1999",
   "mini": "Un conflit dans les Balkans entre les forces yougoslaves et des combattants albanais du Kosovo. En 1999, l’OTAN, une alliance militaire occidentale, bombarde la Yougoslavie pendant 78 jours.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Guerre_du_Kosovo"
   ],
   "texte": "Un conflit dans les Balkans entre les forces yougoslaves et des combattants albanais du Kosovo. En 1999, l’OTAN, une alliance militaire occidentale, bombarde la Yougoslavie pendant 78 jours."
  },
  "kingdomedguy": {
   "titre": "« The Kingdom » d’Edguy",
   "genre": "Musique",
   "info": "Tobias Sammet · 1997",
   "mini": "Une chanson de plus de 18 minutes, qui ferme l’album Kingdom of Madness. Edguy est le premier groupe de Tobias Sammet, fondé quand il était adolescent.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Kingdom_of_Madness_(Edguy_album)"
   ],
   "texte": "Une chanson de plus de 18 minutes, qui ferme l’album Kingdom of Madness. Edguy est le premier groupe de Tobias Sammet, fondé quand il était adolescent."
  },
  "arbreconnaissance": {
   "titre": "L’arbre de la connaissance",
   "genre": "Textes sacrés",
   "info": "Bible · Livre de la Genèse",
   "mini": "Dans la Bible, un arbre du jardin d’Éden dont Dieu interdit de manger le fruit. Un serpent convainc Ève d’y goûter, et elle en donne à Adam. Dieu les chasse alors du paradis.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Arbre_de_la_connaissance_du_bien_et_du_mal"
   ],
   "texte": "Dans la Bible, un arbre du jardin d’Éden dont Dieu interdit de manger le fruit. Un serpent convainc Ève d’y goûter, et elle en donne à Adam. Dieu les chasse alors du paradis."
  },
  "pachelbel": {
   "titre": "Le Canon de Pachelbel",
   "genre": "Musique",
   "info": "Johann Pachelbel · vers 1680",
   "mini": "Une pièce pour trois violons et basse. Les violons jouent la même mélodie, mais en décalé, au-dessus de quelques notes graves qui se répètent. Des chansons pop et rock reprennent sa suite d’accords, comme Basket Case de Green Day.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Canon_de_Pachelbel"
   ],
   "texte": "Une pièce pour trois violons et basse. Les violons jouent la même mélodie, mais en décalé, au-dessus de quelques notes graves qui se répètent. Des chansons pop et rock reprennent sa suite d’accords, comme Basket Case de Green Day."
  },
  "paysimaginaire": {
   "titre": "Le Pays imaginaire de Peter Pan",
   "genre": "Théâtre",
   "info": "J. M. Barrie · 1904",
   "mini": "« Neverland », en anglais. C’est l’île où vit Peter Pan, le garçon qui ne veut pas grandir, avec des fées et des pirates. J. M. Barrie l’a inventée pour sa pièce de théâtre, puis en a fait un roman.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Pays_imaginaire_(Peter_Pan)"
   ],
   "texte": "« Neverland », en anglais. C’est l’île où vit Peter Pan, le garçon qui ne veut pas grandir, avec des fées et des pirates. J. M. Barrie l’a inventée pour sa pièce de théâtre, puis en a fait un roman."
  },
  "edward": {
   "titre": "Edward aux mains d’argent",
   "genre": "Films",
   "info": "Tim Burton · 1990",
   "mini": "Edward est un jeune homme fabriqué par un inventeur, mort avant d’avoir fini son travail. Il a des ciseaux à la place des mains. Son talent plaît d’abord à tout le monde, puis les gens le rejettent.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Edward_aux_mains_d%27argent"
   ],
   "texte": "Edward est un jeune homme fabriqué par un inventeur, mort avant d’avoir fini son travail. Il a des ciseaux à la place des mains. Son talent plaît d’abord à tout le monde, puis les gens le rejettent."
  },
  "nefdesfous": {
   "titre": "La nef des fous",
   "genre": "Romans et nouvelles",
   "info": "Sébastien Brant · 1494",
   "mini": "Un bateau rempli de fous, sans personne de sérieux pour le diriger. Sébastien Brant en a fait un livre pour se moquer des défauts des humains. L’image est encore plus ancienne : on la trouve déjà chez le philosophe grec Platon.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Ship_of_fools"
   ],
   "texte": "Un bateau rempli de fous, sans personne de sérieux pour le diriger. Sébastien Brant en a fait un livre pour se moquer des défauts des humains. L’image est encore plus ancienne : on la trouve déjà chez le philosophe grec Platon."
  },
  "corinthiens13": {
   "titre": "L’hymne à l’amour de saint Paul",
   "genre": "Textes sacrés",
   "info": "Bible · Première lettre aux Corinthiens, chapitre 13",
   "mini": "Un texte de la Bible souvent lu aux mariages. Paul y écrit qu’on peut parler toutes les langues, même celle des anges : sans amour, cela ne vaut rien.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/1_Corinthians_13"
   ],
   "texte": "Un texte de la Bible souvent lu aux mariages. Paul y écrit qu’on peut parler toutes les langues, même celle des anges : sans amour, cela ne vaut rien."
  },
  "nuitorage": {
   "titre": "« C’était une nuit sombre et orageuse »",
   "genre": "Romans et nouvelles",
   "info": "Edward Bulwer-Lytton · 1830",
   "mini": "Le début du roman anglais Paul Clifford. Cette phrase est devenue une blague : elle sert d’exemple de mauvais début d’histoire. Snoopy l’utilise souvent quand il écrit ses romans.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/It_was_a_dark_and_stormy_night"
   ],
   "texte": "Le début du roman anglais Paul Clifford. Cette phrase est devenue une blague : elle sert d’exemple de mauvais début d’histoire. Snoopy l’utilise souvent quand il écrit ses romans."
  },
  "rockyhorror": {
   "titre": "The Rocky Horror Picture Show",
   "genre": "Films",
   "info": "Jim Sharman · 1975",
   "mini": "Un film musical drôle et bizarre, tiré d’un spectacle. Un couple tombe en panne et se réfugie dans le château d’un savant excentrique. D’abord un échec, il est devenu un film culte.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/The_Rocky_Horror_Picture_Show"
   ],
   "texte": "Un film musical drôle et bizarre, tiré d’un spectacle. Un couple tombe en panne et se réfugie dans le château d’un savant excentrique. D’abord un échec, il est devenu un film culte."
  },
  "alice": {
   "titre": "Alice au pays des merveilles",
   "genre": "Romans et nouvelles",
   "info": "Lewis Carroll · 1865",
   "mini": "En suivant un lapin blanc, une petite fille tombe dans un terrier. Elle arrive dans un monde absurde, le pays des merveilles : « Wonderland », en anglais.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Les_Aventures_d%27Alice_au_pays_des_merveilles"
   ],
   "texte": "En suivant un lapin blanc, une petite fille tombe dans un terrier. Elle arrive dans un monde absurde, le pays des merveilles : « Wonderland », en anglais."
  },
  "diablebeffroi": {
   "titre": "Le Diable dans le beffroi",
   "genre": "Romans et nouvelles",
   "info": "Edgar Allan Poe · 1839",
   "mini": "Une petite ville vit au rythme de son horloge, toujours à l’heure. Un jour, un étranger diabolique entre dans le beffroi, la tour de l’horloge, et lui fait sonner treize coups. C’est la panique.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_Devil_in_the_Belfry"
   ],
   "texte": "Une petite ville vit au rythme de son horloge, toujours à l’heure. Un jour, un étranger diabolique entre dans le beffroi, la tour de l’horloge, et lui fait sonner treize coups. C’est la panique."
  },
  "terrepromise": {
   "titre": "La Terre promise",
   "genre": "Textes sacrés",
   "info": "Bible · Ancien Testament",
   "mini": "Dans la Bible, le pays que Dieu promet à Abraham et à ses descendants. Moïse guide son peuple jusqu’à ses portes. L’expression désigne aussi un endroit idéal, où tout ira enfin mieux.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Terre_promise_(religion)"
   ],
   "texte": "Dans la Bible, le pays que Dieu promet à Abraham et à ses descendants. Moïse guide son peuple jusqu’à ses portes. L’expression désigne aussi un endroit idéal, où tout ira enfin mieux."
  },
  "babylone": {
   "titre": "Babylone",
   "genre": "Lieux",
   "info": "Irak actuel · Antiquité",
   "mini": "Une des plus grandes villes de l’Antiquité, au bord de l’Euphrate. La Bible en parle surtout en mal : elle y devient le symbole de la richesse et du vice.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Babylone"
   ],
   "texte": "Une des plus grandes villes de l’Antiquité, au bord de l’Euphrate. La Bible en parle surtout en mal : elle y devient le symbole de la richesse et du vice."
  },
  "souffledivin": {
   "titre": "Le souffle divin",
   "genre": "Croyances",
   "info": "Rome antique · Cicéron",
   "mini": "« Afflatus », en latin. Chez les Romains, une idée géniale était comme un vent envoyé par les dieux, qui souffle d’un coup sur l’artiste. Le mot « inspiration » vient de la même image.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Afflatus"
   ],
   "texte": "« Afflatus », en latin. Chez les Romains, une idée géniale était comme un vent envoyé par les dieux, qui souffle d’un coup sur l’artiste. Le mot « inspiration » vient de la même image."
  },
  "frankenstein": {
   "titre": "Frankenstein",
   "genre": "Romans et nouvelles",
   "info": "Mary Shelley · 1818",
   "mini": "Un jeune savant, Victor Frankenstein, fabrique un être vivant avec des morceaux de cadavres. Horrifié par sa créature, il l’abandonne. Rejetée par tous, elle se retourne contre lui.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Frankenstein_ou_le_Prom%C3%A9th%C3%A9e_moderne"
   ],
   "texte": "Un jeune savant, Victor Frankenstein, fabrique un être vivant avec des morceaux de cadavres. Horrifié par sa créature, il l’abandonne. Rejetée par tous, elle se retourne contre lui."
  },
  "damejustice": {
   "titre": "La balance de la Justice",
   "genre": "Croyances",
   "info": "Rome antique",
   "mini": "On représente la Justice comme une femme. Sa balance pèse le pour et le contre, et son épée montre son autorité. Le bandeau sur ses yeux, ajouté au 16e siècle, veut dire aujourd’hui qu’elle juge tout le monde de la même façon.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Lady_Justice"
   ],
   "texte": "On représente la Justice comme une femme. Sa balance pèse le pour et le contre, et son épée montre son autorité. Le bandeau sur ses yeux, ajouté au 16e siècle, veut dire aujourd’hui qu’elle juge tout le monde de la même façon."
  },
  "acedie": {
   "titre": "L’acédie",
   "genre": "Croyances",
   "info": "Christianisme · à partir du 4e siècle",
   "mini": "Le fait de ne plus prendre soin de soi ni de ce qu’on a dans le cœur. Des moines du désert en parlaient comme d’un démon. Plus tard, on l’a classée dans les sept péchés capitaux, sous le nom de paresse.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ac%C3%A9die"
   ],
   "texte": "Le fait de ne plus prendre soin de soi ni de ce qu’on a dans le cœur. Des moines du désert en parlaient comme d’un démon. Plus tard, on l’a classée dans les sept péchés capitaux, sous le nom de paresse."
  },
  "audacieux": {
   "titre": "« La fortune sourit aux audacieux »",
   "genre": "Poèmes",
   "info": "Virgile, L’Énéide · 1er siècle avant J.-C.",
   "mini": "Un proverbe latin : la chance aide ceux qui osent. Il existait déjà avant Virgile. Dans son grand poème, c’est le guerrier Turnus qui le lance.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Fortune_favours_the_bold"
   ],
   "texte": "Un proverbe latin : la chance aide ceux qui osent. Il existait déjà avant Virgile. Dans son grand poème, c’est le guerrier Turnus qui le lance."
  },
  "paveenfer": {
   "titre": "« L’enfer est pavé de bonnes intentions »",
   "genre": "Langues",
   "info": "Proverbe",
   "mini": "Un proverbe connu en français et en anglais. Il veut dire qu’on peut faire beaucoup de mal en croyant bien faire.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_road_to_hell_is_paved_with_good_intentions"
   ],
   "texte": "Un proverbe connu en français et en anglais. Il veut dire qu’on peut faire beaucoup de mal en croyant bien faire."
  },
  "queenforever": {
   "titre": "« Who Wants to Live Forever » de Queen",
   "genre": "Musique",
   "info": "Queen · 1986",
   "mini": "« Qui veut vivre pour toujours ? » Brian May a écrit cette chanson pour le film Highlander. Le héros du film est immortel, et il voit vieillir et mourir la femme qu’il aime.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Who_Wants_to_Live_Forever"
   ],
   "texte": "« Qui veut vivre pour toujours ? » Brian May a écrit cette chanson pour le film Highlander. Le héros du film est immortel, et il voit vieillir et mourir la femme qu’il aime."
  },
  "temperance": {
   "titre": "La tempérance",
   "genre": "Philosophie",
   "info": "Antiquité",
   "mini": "L’une des quatre grandes vertus, avec la prudence, la force et la justice. Elle consiste à garder la mesure : profiter des bonnes choses sans se laisser mener par ses envies.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vertus_cardinales"
   ],
   "texte": "L’une des quatre grandes vertus, avec la prudence, la force et la justice. Elle consiste à garder la mesure : profiter des bonnes choses sans se laisser mener par ses envies."
  },
  "kybalion": {
   "titre": "Le Kybalion",
   "genre": "Philosophie",
   "info": "« Trois Initiés » · 1908",
   "mini": "Un livre mystérieux, signé par des inconnus. Il dit que l’univers entier est un seul esprit, « le Tout », et que tout vibre. Les contraires, comme l’amour et la haine, seraient la même chose à des degrés différents.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Kybalion"
   ],
   "texte": "Un livre mystérieux, signé par des inconnus. Il dit que l’univers entier est un seul esprit, « le Tout », et que tout vibre. Les contraires, comme l’amour et la haine, seraient la même chose à des degrés différents."
  },
  "venus": {
   "titre": "Vénus",
   "genre": "Croyances",
   "info": "Mythologie romaine",
   "mini": "La déesse romaine de l’amour et de la beauté. Chez les Grecs, elle s’appelle Aphrodite.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/V%C3%A9nus_(mythologie)"
   ],
   "texte": "La déesse romaine de l’amour et de la beauté. Chez les Grecs, elle s’appelle Aphrodite."
  },
  "acheron": {
   "titre": "L’Achéron",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "mini": "Un fleuve du monde des morts, dans les légendes grecques. Un vieux passeur, Charon, fait traverser les âmes sur sa barque.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ach%C3%A9ron"
   ],
   "texte": "Un fleuve du monde des morts, dans les légendes grecques. Un vieux passeur, Charon, fait traverser les âmes sur sa barque."
  },
  "timburton": {
   "titre": "Tim Burton",
   "genre": "Films",
   "info": "Cinéaste américain · né en 1958",
   "mini": "Le réalisateur de Beetlejuice et d’Edward aux mains d’argent. Ses films mélangent le macabre et le drôle : des maisons tordues, des fantômes attachants et des héros que personne ne comprend.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Tim_Burton"
   ],
   "texte": "Le réalisateur de Beetlejuice et d’Edward aux mains d’argent. Ses films mélangent le macabre et le drôle : des maisons tordues, des fantômes attachants et des héros que personne ne comprend."
  },
  "voldemort": {
   "titre": "Voldemort, dans Harry Potter",
   "genre": "Romans et nouvelles",
   "info": "J. K. Rowling · 1997 à 2007",
   "mini": "Le grand ennemi de Harry Potter. Les sorciers ont si peur de lui qu’ils n’osent pas dire son nom. Ils l’appellent « Celui-dont-on-ne-doit-pas-prononcer-le-nom ».",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Voldemort"
   ],
   "texte": "Le grand ennemi de Harry Potter. Les sorciers ont si peur de lui qu’ils n’osent pas dire son nom. Ils l’appellent « Celui-dont-on-ne-doit-pas-prononcer-le-nom »."
  },
  "kublakhan": {
   "titre": "« Kubla Khan »",
   "genre": "Poèmes",
   "info": "Samuel Taylor Coleridge · 1816",
   "mini": "Un poème sur un empereur qui fait bâtir un palais des plaisirs à Xanadu. Coleridge racontait qu’il l’avait composé en rêvant, après avoir pris de l’opium, et qu’un visiteur l’avait interrompu.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Kubla_Khan"
   ],
   "texte": "Un poème sur un empereur qui fait bâtir un palais des plaisirs à Xanadu. Coleridge racontait qu’il l’avait composé en rêvant, après avoir pris de l’opium, et qu’un visiteur l’avait interrompu."
  },
  "jerusalem": {
   "titre": "Jérusalem",
   "genre": "Lieux",
   "info": "Ville sainte",
   "mini": "Une ville sacrée pour les juifs, les chrétiens et les musulmans. Depuis des siècles, des croyants font un long voyage pour y prier.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/J%C3%A9rusalem"
   ],
   "texte": "Une ville sacrée pour les juifs, les chrétiens et les musulmans. Depuis des siècles, des croyants font un long voyage pour y prier."
  },
  "arcadie": {
   "titre": "L’Arcadie",
   "genre": "Lieux",
   "info": "Grèce · pays idéal des poètes",
   "mini": "Une région de montagnes en Grèce. Le poète romain Virgile en a fait un pays rêvé, où des bergers vivent heureux au milieu de la nature. Depuis, son nom évoque un pays où l’on vit simplement et heureux.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Arcadie"
   ],
   "texte": "Une région de montagnes en Grèce. Le poète romain Virgile en a fait un pays rêvé, où des bergers vivent heureux au milieu de la nature. Depuis, son nom évoque un pays où l’on vit simplement et heureux."
  },
  "ecailles": {
   "titre": "Les écailles tombées des yeux",
   "genre": "Textes sacrés",
   "info": "Bible · Actes des Apôtres, chapitre 9",
   "mini": "Saul pourchasse les chrétiens quand une lumière le rend aveugle. Trois jours plus tard, quelque chose comme des écailles tombe de ses yeux, et il voit à nouveau. Il deviendra saint Paul.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Conversion_of_Paul_the_Apostle"
   ],
   "texte": "Saul pourchasse les chrétiens quand une lumière le rend aveugle. Trois jours plus tard, quelque chose comme des écailles tombe de ses yeux, et il voit à nouveau. Il deviendra saint Paul."
  },
  "julesverne": {
   "titre": "Jules Verne",
   "genre": "Romans et nouvelles",
   "info": "Écrivain français · 1828 à 1905",
   "mini": "L’auteur de Vingt mille lieues sous les mers et du Tour du monde en quatre-vingts jours. Ses héros sont souvent des savants ou des explorateurs, lancés dans des voyages extraordinaires avec des machines étonnantes.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Jules_Verne"
   ],
   "texte": "L’auteur de Vingt mille lieues sous les mers et du Tour du monde en quatre-vingts jours. Ses héros sont souvent des savants ou des explorateurs, lancés dans des voyages extraordinaires avec des machines étonnantes."
  },
  "fantasmagorie": {
   "titre": "La fantasmagorie",
   "genre": "Théâtre",
   "info": "Spectacle d’épouvante · fin du 18e et 19e siècle",
   "mini": "Un spectacle qui faisait apparaître des fantômes, des squelettes et des démons devant le public. Les images étaient projetées dans le noir par une lanterne magique, l’ancêtre du projecteur.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Phantasmagoria"
   ],
   "texte": "Un spectacle qui faisait apparaître des fantômes, des squelettes et des démons devant le public. Les images étaient projetées dans le noir par une lanterne magique, l’ancêtre du projecteur."
  },
  "workhouse": {
   "titre": "Les maisons de pauvres",
   "genre": "Lieux",
   "info": "Angleterre · 19e siècle",
   "mini": "En Angleterre, les pauvres étaient logés et nourris dans des « workhouses ». En échange, ils devaient travailler dur. Les familles y étaient séparées, et la vie y était pénible exprès, pour décourager les gens d’y entrer.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Workhouse"
   ],
   "texte": "En Angleterre, les pauvres étaient logés et nourris dans des « workhouses ». En échange, ils devaient travailler dur. Les familles y étaient séparées, et la vie y était pénible exprès, pour décourager les gens d’y entrer."
  },
  "tourbabel": {
   "titre": "La tour de Babel",
   "genre": "Textes sacrés",
   "info": "Bible · Genèse, chapitre 11",
   "mini": "Les humains parlent tous la même langue et bâtissent une tour qui doit toucher le ciel. Dieu mélange alors leurs langues. Ils ne se comprennent plus, se dispersent, et le chantier s’arrête.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Tour_de_Babel"
   ],
   "texte": "Les humains parlent tous la même langue et bâtissent une tour qui doit toucher le ciel. Dieu mélange alors leurs langues. Ils ne se comprennent plus, se dispersent, et le chantier s’arrête."
  },
  "tableemeraude": {
   "titre": "La Table d’émeraude",
   "genre": "Croyances",
   "info": "Texte d’alchimie · 9e siècle au plus tard",
   "mini": "Un texte très court et mystérieux, adoré des alchimistes. La légende dit qu’il était gravé sur une émeraude, dans le tombeau du sage Hermès Trismégiste. Sa phrase la plus connue dit que ce qui est en bas est comme ce qui est en haut.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Table_d%27%C3%A9meraude"
   ],
   "texte": "Un texte très court et mystérieux, adoré des alchimistes. La légende dit qu’il était gravé sur une émeraude, dans le tombeau du sage Hermès Trismégiste. Sa phrase la plus connue dit que ce qui est en bas est comme ce qui est en haut."
  },
  "sleepyhollow": {
   "titre": "« La Légende de Sleepy Hollow »",
   "genre": "Romans et nouvelles",
   "info": "Washington Irving · 1820",
   "mini": "Un maître d’école rentre seul, la nuit, dans une vallée qu’on dit hantée. Un cavalier sans tête se met à le poursuivre. Tim Burton en a tiré un film en 1999.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_L%C3%A9gende_de_Sleepy_Hollow"
   ],
   "texte": "Un maître d’école rentre seul, la nuit, dans une vallée qu’on dit hantée. Un cavalier sans tête se met à le poursuivre. Tim Burton en a tiré un film en 1999."
  },
  "grimm": {
   "titre": "Les frères Grimm",
   "genre": "Romans et nouvelles",
   "info": "Jacob et Wilhelm Grimm · contes publiés dès 1812",
   "mini": "Deux frères allemands qui ont réuni des contes populaires dans un livre célèbre. On y trouve Blanche-Neige, Hansel et Gretel et Cendrillon.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Fr%C3%A8res_Grimm"
   ],
   "texte": "Deux frères allemands qui ont réuni des contes populaires dans un livre célèbre. On y trouve Blanche-Neige, Hansel et Gretel et Cendrillon."
  },
  "oiseaux": {
   "titre": "Les Oiseaux, d’Aristophane",
   "genre": "Théâtre",
   "info": "Comédie grecque · 414 avant J.-C.",
   "mini": "Deux Athéniens convainquent les oiseaux de bâtir une ville dans le ciel : Coucouville-les-Nuées. En anglais, « cloud-cuckoo-land » désigne aujourd’hui le monde imaginaire de quelqu’un qui n’a pas les pieds sur terre.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Cloud_cuckoo_land"
   ],
   "texte": "Deux Athéniens convainquent les oiseaux de bâtir une ville dans le ciel : Coucouville-les-Nuées. En anglais, « cloud-cuckoo-land » désigne aujourd’hui le monde imaginaire de quelqu’un qui n’a pas les pieds sur terre."
  },
  "zeitgeist": {
   "titre": "L’esprit du temps (Zeitgeist)",
   "genre": "Philosophie",
   "info": "Idée née en Allemagne · 18e siècle",
   "mini": "Une façon de penser partagée par toute une époque. Les gens la suivent souvent sans s’en rendre compte. Des philosophes allemands, comme Herder et Hegel, ont écrit sur cette idée, et le mot allemand est resté.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Zeitgeist"
   ],
   "texte": "Une façon de penser partagée par toute une époque. Les gens la suivent souvent sans s’en rendre compte. Des philosophes allemands, comme Herder et Hegel, ont écrit sur cette idée, et le mot allemand est resté."
  },
  "hawking": {
   "titre": "Une brève histoire du temps",
   "genre": "Sciences",
   "info": "Stephen Hawking · 1988",
   "mini": "Un livre qui explique l’univers à tout le monde : le Big Bang, les trous noirs, la nature du temps. Son auteur est un grand physicien britannique.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Une_br%C3%A8ve_histoire_du_temps"
   ],
   "texte": "Un livre qui explique l’univers à tout le monde : le Big Bang, les trous noirs, la nature du temps. Son auteur est un grand physicien britannique."
  },
  "bouledecristal": {
   "titre": "La boule de cristal",
   "genre": "Croyances",
   "info": "Objet de voyance",
   "mini": "Une boule de verre ou de cristal. Les voyants la fixent pour y voir l’avenir ou des choses cachées.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Boule_de_cristal"
   ],
   "texte": "Une boule de verre ou de cristal. Les voyants la fixent pour y voir l’avenir ou des choses cachées."
  },
  "passion": {
   "titre": "Les mystères de la Passion",
   "genre": "Théâtre",
   "info": "Théâtre religieux · depuis le Moyen Âge",
   "mini": "De grands spectacles qui racontent le procès, les souffrances et la mort de Jésus. Au Moyen Âge, les habitants d’une ville jouaient eux-mêmes les rôles. Le village d’Oberammergau, en Allemagne, en joue encore un tous les dix ans.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Passion_Play"
   ],
   "texte": "De grands spectacles qui racontent le procès, les souffrances et la mort de Jésus. Au Moyen Âge, les habitants d’une ville jouaient eux-mêmes les rôles. Le village d’Oberammergau, en Allemagne, en joue encore un tous les dix ans."
  },
  "meatloaf": {
   "titre": "Meat Loaf",
   "genre": "Musique",
   "info": "Chanteur américain · mort en 2022",
   "mini": "Une énorme voix et des chansons de rock très longues, jouées comme des scènes de théâtre. Son album Bat Out of Hell, sorti en 1977, est l’un des plus vendus de l’histoire.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Meat_Loaf"
   ],
   "texte": "Une énorme voix et des chansons de rock très longues, jouées comme des scènes de théâtre. Son album Bat Out of Hell, sorti en 1977, est l’un des plus vendus de l’histoire."
  },
  "eurovision": {
   "titre": "L’Eurovision",
   "genre": "Événements",
   "info": "Concours de chansons · édition 2016 à Stockholm",
   "mini": "Un grand concours à la télévision, où chaque pays présente une chanson. Avant, beaucoup de pays organisent leur propre finale pour choisir la leur.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Eurovision_Song_Contest_2016"
   ],
   "texte": "Un grand concours à la télévision, où chaque pays présente une chanson. Avant, beaucoup de pays organisent leur propre finale pour choisir la leur."
  },
  "feuxfollets": {
   "titre": "Les feux follets",
   "genre": "Croyances",
   "info": "Légendes de nombreux pays",
   "mini": "De petites lueurs qui flottent la nuit au-dessus des marais ou des cimetières. Autrefois, on y voyait des esprits qui cherchaient à égarer les voyageurs. Ce serait plutôt du gaz qui prend feu au contact de l’air.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Feu_follet"
   ],
   "texte": "De petites lueurs qui flottent la nuit au-dessus des marais ou des cimetières. Autrefois, on y voyait des esprits qui cherchaient à égarer les voyageurs. Ce serait plutôt du gaz qui prend feu au contact de l’air."
  },
  "attrapeenfants": {
   "titre": "Le voleur d’enfants de Chitty Chitty Bang Bang",
   "genre": "Films",
   "info": "Film de Ken Hughes · 1968",
   "mini": "Dans ce film musical, un méchant attrape les enfants dans la rue pour les enfermer. Il travaille pour un baron et une baronne. Il n’existe pas dans le livre dont le film est tiré.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Child_Catcher"
   ],
   "texte": "Dans ce film musical, un méchant attrape les enfants dans la rue pour les enfermer. Il travaille pour un baron et une baronne. Il n’existe pas dans le livre dont le film est tiré."
  },
  "blackdog": {
   "titre": "« Black Dog » de Led Zeppelin",
   "genre": "Musique",
   "info": "Led Zeppelin · 1971",
   "mini": "Une chanson de rock où la voix et les guitares se répondent à tour de rôle. Son titre vient d’un labrador noir qui traînait autour du studio. Elle ne parle pas du tout de chien.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Black_Dog_(Led_Zeppelin_song)"
   ],
   "texte": "Une chanson de rock où la voix et les guitares se répondent à tour de rôle. Son titre vient d’un labrador noir qui traînait autour du studio. Elle ne parle pas du tout de chien."
  },
  "opposes": {
   "titre": "La coïncidence des opposés",
   "genre": "Philosophie",
   "info": "Nicolas de Cues · 1440",
   "mini": "L’idée que les contraires vont ensemble. Le chaud n’a de sens que parce que le froid existe. Une route en pente monte et descend à la fois. Nicolas de Cues, un savant allemand, a utilisé cette idée pour parler de Dieu.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Coincidentia_oppositorum"
   ],
   "texte": "L’idée que les contraires vont ensemble. Le chaud n’a de sens que parce que le froid existe. Une route en pente monte et descend à la fois. Nicolas de Cues, un savant allemand, a utilisé cette idée pour parler de Dieu."
  },
  "tillich": {
   "titre": "Dieu, « fondement de l’être »",
   "genre": "Philosophie",
   "info": "Paul Tillich · 20e siècle",
   "mini": "Pour ce penseur chrétien, né en Allemagne et devenu américain, Dieu n’est pas une personne cachée quelque part. Il est la base sur laquelle tout existe. En anglais, il l’appelle « ground of being ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Paul_Tillich"
   ],
   "texte": "Pour ce penseur chrétien, né en Allemagne et devenu américain, Dieu n’est pas une personne cachée quelque part. Il est la base sur laquelle tout existe. En anglais, il l’appelle « ground of being »."
  },
  "dracon": {
   "titre": "Dracon",
   "genre": "Personnes",
   "info": "Athènes · 7e siècle avant J.-C.",
   "mini": "Un homme chargé d’écrire les lois d’Athènes. Elles étaient si dures que son nom est resté : on dit encore « draconien » pour parler d’une règle très sévère.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Dracon"
   ],
   "texte": "Un homme chargé d’écrire les lois d’Athènes. Elles étaient si dures que son nom est resté : on dit encore « draconien » pour parler d’une règle très sévère."
  },
  "rockofages": {
   "titre": "« Rock of Ages »",
   "genre": "Musique",
   "info": "Chant religieux anglais · Augustus Toplady, 18e siècle",
   "mini": "Un chant très connu dans les églises de langue anglaise. Jésus y est comparé à un rocher où l’on peut s’abriter. Une légende dit que l’auteur a eu l’idée en se cachant d’un orage dans une fente de rocher, mais les spécialistes n’y croient guère.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Rock_of_Ages_(Christian_hymn)"
   ],
   "texte": "Un chant très connu dans les églises de langue anglaise. Jésus y est comparé à un rocher où l’on peut s’abriter. Une légende dit que l’auteur a eu l’idée en se cachant d’un orage dans une fente de rocher, mais les spécialistes n’y croient guère."
  },
  "anciendesjours": {
   "titre": "L’Ancien des jours",
   "genre": "Textes sacrés",
   "info": "Bible · livre de Daniel, chapitre 7",
   "mini": "Un nom donné à Dieu dans la Bible, pour dire qu’il existe depuis toujours. Le prophète Daniel le voit en rêve : un vieillard aux cheveux blancs, assis sur un trône de feu.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Ancient_of_Days"
   ],
   "texte": "Un nom donné à Dieu dans la Bible, pour dire qu’il existe depuis toujours. Le prophète Daniel le voit en rêve : un vieillard aux cheveux blancs, assis sur un trône de feu."
  },
  "vampires": {
   "titre": "Les vampires",
   "genre": "Croyances",
   "info": "Folklore d’Europe de l’Est, puis romans",
   "mini": "Des morts qui sortent de leur tombe pour boire le sang des vivants. Au 18e siècle, des histoires venues de Serbie font peur à toute l’Europe. Le roman Dracula, en 1897, les rend célèbres partout.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vampire"
   ],
   "texte": "Des morts qui sortent de leur tombe pour boire le sang des vivants. Au 18e siècle, des histoires venues de Serbie font peur à toute l’Europe. Le roman Dracula, en 1897, les rend célèbres partout."
  },
  "orarcenciel": {
   "titre": "L’or au pied de l’arc-en-ciel",
   "genre": "Croyances",
   "info": "Légende irlandaise",
   "mini": "En Irlande, on raconte que de petits lutins, les leprechauns, cachent un chaudron plein d’or au pied de l’arc-en-ciel. Mais personne n’atteint jamais le bout d’un arc-en-ciel.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Leprechaun"
   ],
   "texte": "En Irlande, on raconte que de petits lutins, les leprechauns, cachent un chaudron plein d’or au pied de l’arc-en-ciel. Mais personne n’atteint jamais le bout d’un arc-en-ciel."
  },
  "sacrecoeur": {
   "titre": "Le Sacré-Cœur",
   "genre": "Croyances",
   "info": "Religion catholique",
   "mini": "Le cœur de Jésus, que des catholiques prient comme le symbole de son amour pour les humains. On le dessine souvent entouré d’épines, avec des flammes.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Sacr%C3%A9-C%C5%93ur"
   ],
   "texte": "Le cœur de Jésus, que des catholiques prient comme le symbole de son amour pour les humains. On le dessine souvent entouré d’épines, avec des flammes."
  },
  "rubicon": {
   "titre": "Le Rubicon",
   "genre": "Événements",
   "info": "Italie · 49 avant J.-C.",
   "mini": "Une petite rivière qu’aucun général romain n’avait le droit de passer avec son armée. Jules César l’a fait quand même, et une guerre a commencé. Depuis, « franchir le Rubicon » veut dire faire un choix sans retour possible.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Rubicon"
   ],
   "texte": "Une petite rivière qu’aucun général romain n’avait le droit de passer avec son armée. Jules César l’a fait quand même, et une guerre a commencé. Depuis, « franchir le Rubicon » veut dire faire un choix sans retour possible."
  },
  "chevaltroie": {
   "titre": "Le cheval de Troie",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "mini": "Après dix ans de guerre, les Grecs offrent un immense cheval de bois à la ville de Troie. Des soldats sont cachés dedans. La nuit, ils sortent et ouvrent les portes à leur armée.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cheval_de_Troie"
   ],
   "texte": "Après dix ans de guerre, les Grecs offrent un immense cheval de bois à la ville de Troie. Des soldats sont cachés dedans. La nuit, ils sortent et ouvrent les portes à leur armée."
  },
  "morphee": {
   "titre": "Morphée",
   "genre": "Croyances",
   "info": "Mythologie grecque et romaine",
   "mini": "Un dieu des rêves, fils du Sommeil. Il prend l’apparence d’un humain pour visiter les gens endormis. On dit encore « être dans les bras de Morphée » pour dire que l’on dort.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Morph%C3%A9e"
   ],
   "texte": "Un dieu des rêves, fils du Sommeil. Il prend l’apparence d’un humain pour visiter les gens endormis. On dit encore « être dans les bras de Morphée » pour dire que l’on dort."
  },
  "grimshaw": {
   "titre": "John Atkinson Grimshaw",
   "genre": "Personnes",
   "info": "Peintre anglais · 1836 à 1893",
   "mini": "Un peintre connu pour ses scènes de nuit. Il montre des rues mouillées, des arbres sans feuilles et des ports, éclairés par la lune et les réverbères.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/John_Atkinson_Grimshaw"
   ],
   "texte": "Un peintre connu pour ses scènes de nuit. Il montre des rues mouillées, des arbres sans feuilles et des ports, éclairés par la lune et les réverbères."
  },
  "oldfield": {
   "titre": "Mike Oldfield",
   "genre": "Musique",
   "info": "Musicien anglais · né en 1953",
   "mini": "Il joue lui-même d’un grand nombre d’instruments. On le connaît pour Tubular Bells, en 1973, et pour le tube « Moonlight Shadow », chanté par Maggie Reilly en 1983.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Mike_Oldfield"
   ],
   "texte": "Il joue lui-même d’un grand nombre d’instruments. On le connaît pour Tubular Bells, en 1973, et pour le tube « Moonlight Shadow », chanté par Maggie Reilly en 1983."
  },
  "montsegur": {
   "titre": "La chute de Montségur",
   "genre": "Événements",
   "info": "Sud de la France · 1244",
   "mini": "Les cathares étaient des chrétiens que l’Église jugeait hérétiques. Des centaines de personnes se sont réfugiées dans le château de Montségur, en haut d’une montagne. Après dix mois de siège, environ 220 cathares qui refusaient de changer de religion ont été brûlés.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Monts%C3%A9gur"
   ],
   "texte": "Les cathares étaient des chrétiens que l’Église jugeait hérétiques. Des centaines de personnes se sont réfugiées dans le château de Montségur, en haut d’une montagne. Après dix mois de siège, environ 220 cathares qui refusaient de changer de religion ont été brûlés."
  },
  "ecrituremur": {
   "titre": "L’écriture sur le mur",
   "genre": "Textes sacrés",
   "info": "Bible · livre de Daniel, chapitre 5",
   "mini": "Pendant une fête, une main sans corps écrit des mots étranges sur le mur du roi de Babylone. Le prophète Daniel les traduit : son règne est fini. En anglais, « the writing is on the wall » veut dire qu’un malheur est annoncé.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Belshazzar%27s_feast"
   ],
   "texte": "Pendant une fête, une main sans corps écrit des mots étranges sur le mur du roi de Babylone. Le prophète Daniel les traduit : son règne est fini. En anglais, « the writing is on the wall » veut dire qu’un malheur est annoncé."
  },
  "granddieupan": {
   "titre": "Le Grand Dieu Pan",
   "genre": "Romans et nouvelles",
   "info": "Arthur Machen · 1894",
   "mini": "Un médecin opère une jeune femme pour qu’elle puisse voir le dieu Pan, caché derrière notre monde. Elle en perd la raison. Des années plus tard, une femme mystérieuse sème la mort et la folie à Londres.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_Great_God_Pan"
   ],
   "texte": "Un médecin opère une jeune femme pour qu’elle puisse voir le dieu Pan, caché derrière notre monde. Elle en perd la raison. Des années plus tard, une femme mystérieuse sème la mort et la folie à Londres."
  },
  "ventsaules": {
   "titre": "Le Vent dans les saules",
   "genre": "Romans et nouvelles",
   "info": "Kenneth Grahame · 1908",
   "mini": "Un roman pour enfants avec une taupe, un rat, un crapaud et un blaireau. Dans le chapitre 7, « The Piper at the Gates of Dawn », la taupe et le rat cherchent un bébé loutre perdu. Ils le retrouvent auprès du dieu Pan, qui joue de la flûte à l’aube.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_Wind_in_the_Willows"
   ],
   "texte": "Un roman pour enfants avec une taupe, un rat, un crapaud et un blaireau. Dans le chapitre 7, « The Piper at the Gates of Dawn », la taupe et le rat cherchent un bébé loutre perdu. Ils le retrouvent auprès du dieu Pan, qui joue de la flûte à l’aube."
  },
  "requiemfilm": {
   "titre": "Requiem for a Dream",
   "genre": "Films",
   "info": "Roman de Hubert Selby Jr. · 1978 ; film de Darren Aronofsky · 2000",
   "mini": "Quatre personnes rêvent d’une vie meilleure, mais la drogue et les médicaments détruisent peu à peu leurs espoirs. Un requiem est une messe pour les morts : ici, c’est un rêve qui meurt.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Requiem_for_a_Dream"
   ],
   "texte": "Quatre personnes rêvent d’une vie meilleure, mais la drogue et les médicaments détruisent peu à peu leurs espoirs. Un requiem est une messe pour les morts : ici, c’est un rêve qui meurt."
  },
  "flashdance": {
   "titre": "Flashdance",
   "genre": "Films",
   "info": "Film d’Adrian Lyne · 1983",
   "mini": "Alex est soudeuse dans une usine le jour et danseuse dans un cabaret le soir. Elle rêve d’entrer dans une grande école de danse. La chanson « Maniac » accompagne une scène où elle s’entraîne.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Flashdance"
   ],
   "texte": "Alex est soudeuse dans une usine le jour et danseuse dans un cabaret le soir. Elle rêve d’entrer dans une grande école de danse. La chanson « Maniac » accompagne une scène où elle s’entraîne."
  },
  "lunesang": {
   "titre": "La lune de sang",
   "genre": "Sciences",
   "info": "Éclipse de Lune",
   "mini": "Pendant une éclipse totale, la Terre passe entre le Soleil et la Lune. La Lune devient alors rousse, parce que la lumière rouge du Soleil l’éclaire encore un peu en traversant l’air autour de la Terre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Lune_cuivr%C3%A9e"
   ],
   "texte": "Pendant une éclipse totale, la Terre passe entre le Soleil et la Lune. La Lune devient alors rousse, parce que la lumière rouge du Soleil l’éclaire encore un peu en traversant l’air autour de la Terre."
  },
  "parlerlangues": {
   "titre": "Le parler en langues",
   "genre": "Croyances",
   "info": "Christianisme",
   "mini": "Prier à voix haute avec des mots que personne ne comprend, comme dans une langue inconnue. La Bible en parle déjà, et des chrétiens le font encore aujourd’hui. Ils y voient un don de Dieu.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Glossolalie"
   ],
   "texte": "Prier à voix haute avec des mots que personne ne comprend, comme dans une langue inconnue. La Bible en parle déjà, et des chrétiens le font encore aujourd’hui. Ils y voient un don de Dieu."
  },
  "inmostlight": {
   "titre": "The Inmost Light",
   "genre": "Romans et nouvelles",
   "info": "Arthur Machen · 1894",
   "mini": "Un médecin de Londres enferme l’âme de sa femme dans un bijou brillant. Quelque chose d’inhumain prend alors la place de l’âme dans son corps. L’histoire est parue dans le même livre que Le Grand Dieu Pan.",
   "lire": [
    "sur Standard Ebooks, le texte complet (en anglais)",
    "https://standardebooks.org/ebooks/arthur-machen/short-fiction/text/the-inmost-light"
   ],
   "texte": "Un médecin de Londres enferme l’âme de sa femme dans un bijou brillant. Quelque chose d’inhumain prend alors la place de l’âme dans son corps. L’histoire est parue dans le même livre que Le Grand Dieu Pan."
  },
  "fleurdelune": {
   "titre": "La fleur de lune",
   "genre": "Sciences",
   "info": "Plante d’Amérique tropicale",
   "mini": "Une plante grimpante aux grandes fleurs blanches et parfumées. Elles s’ouvrent au début de la nuit, quand les autres fleurs sont fermées. C’est de là que vient son nom : « moonflower », en anglais.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ipomoea_alba"
   ],
   "texte": "Une plante grimpante aux grandes fleurs blanches et parfumées. Elles s’ouvrent au début de la nuit, quand les autres fleurs sont fermées. C’est de là que vient son nom : « moonflower », en anglais."
  },
  "chantdenoel": {
   "titre": "Un chant de Noël",
   "genre": "Romans et nouvelles",
   "info": "Charles Dickens · 1843",
   "mini": "Scrooge est un vieil avare qui déteste Noël. Une nuit, trois esprits viennent le voir : celui des Noëls passés, celui du Noël présent et celui des Noëls à venir. Au matin, il est devenu généreux.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Un_chant_de_No%C3%ABl"
   ],
   "texte": "Scrooge est un vieil avare qui déteste Noël. Une nuit, trois esprits viennent le voir : celui des Noëls passés, celui du Noël présent et celui des Noëls à venir. Au matin, il est devenu généreux."
  },
  "cabinetcuriosites": {
   "titre": "Le cabinet de curiosités",
   "genre": "Lieux",
   "info": "Europe · à partir de la Renaissance",
   "mini": "Une pièce ou un meuble où l’on rangeait des objets rares et étranges : coquillages, fossiles, animaux empaillés, statues, machines. Ces collections sont les ancêtres de nos musées.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cabinet_de_curiosit%C3%A9s"
   ],
   "texte": "Une pièce ou un meuble où l’on rangeait des objets rares et étranges : coquillages, fossiles, animaux empaillés, statues, machines. Ces collections sont les ancêtres de nos musées."
  },
  "alcyone": {
   "titre": "Les jours d’Alcyone",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "mini": "Alcyone perd son mari en mer, et les dieux les changent tous les deux en martins-pêcheurs. Chaque hiver, les vents se calment pour qu’elle puisse faire son nid. En anglais, « halcyon days » veut dire une époque heureuse et tranquille.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Alcyone_and_Ceyx"
   ],
   "texte": "Alcyone perd son mari en mer, et les dieux les changent tous les deux en martins-pêcheurs. Chaque hiver, les vents se calment pour qu’elle puisse faire son nid. En anglais, « halcyon days » veut dire une époque heureuse et tranquille."
  },
  "snark": {
   "titre": "La Chasse au Snark",
   "genre": "Poèmes",
   "info": "Lewis Carroll · 1876",
   "mini": "Une équipe absurde, avec un boucher, un castor et un boulanger, part en bateau chasser le Snark. Personne ne sait vraiment à quoi ressemble cet animal. Un long poème drôle où rien n’a de sens, par l’auteur d’Alice.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Chasse_au_Snark"
   ],
   "texte": "Une équipe absurde, avec un boucher, un castor et un boulanger, part en bateau chasser le Snark. Personne ne sait vraiment à quoi ressemble cet animal. Un long poème drôle où rien n’a de sens, par l’auteur d’Alice."
  },
  "goutteeau": {
   "titre": "La goutte d’eau creuse la pierre",
   "genre": "Langues",
   "info": "Proverbe latin · poète Ovide",
   "mini": "« Gutta cavat lapidem », en latin. Une petite chose finit par faire un grand effet si elle se répète assez longtemps.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/List_of_Latin_phrases_(G)"
   ],
   "texte": "« Gutta cavat lapidem », en latin. Une petite chose finit par faire un grand effet si elle se répète assez longtemps."
  },
  "arabesque": {
   "titre": "L’arabesque",
   "genre": "Arts",
   "info": "Art islamique · à partir du 10e siècle environ",
   "mini": "Un décor fait de tiges et de feuilles qui s’enroulent et se croisent. Le motif se répète et semble ne jamais finir. On en trouve sur les murs des palais et des mosquées.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Arabesque"
   ],
   "texte": "Un décor fait de tiges et de feuilles qui s’enroulent et se croisent. Le motif se répète et semble ne jamais finir. On en trouve sur les murs des palais et des mosquées."
  },
  "carminaburana": {
   "titre": "Carmina Burana",
   "genre": "Musique",
   "info": "Carl Orff · composé en 1935 et 1936",
   "mini": "Une grande œuvre pour chœur et orchestre, sur des poèmes du Moyen Âge. Son début, « O Fortuna », est très connu : on l’entend souvent dans les films et les publicités.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Carmina_Burana_(Orff)"
   ],
   "texte": "Une grande œuvre pour chœur et orchestre, sur des poèmes du Moyen Âge. Son début, « O Fortuna », est très connu : on l’entend souvent dans les films et les publicités."
  },
  "charfeu": {
   "titre": "Le char de feu",
   "genre": "Textes sacrés",
   "info": "Bible · deuxième livre des Rois, chapitre 2",
   "mini": "Le prophète Élie marche avec son élève Élisée. Un char de feu, tiré par des chevaux de feu, les sépare. Élie est emporté au ciel dans un tourbillon, sans mourir.",
   "lire": [
    "sur Bible Gateway (en anglais)",
    "https://www.biblegateway.com/verse/en/2%20Kings%202:11"
   ],
   "texte": "Le prophète Élie marche avec son élève Élisée. Un char de feu, tiré par des chevaux de feu, les sépare. Élie est emporté au ciel dans un tourbillon, sans mourir."
  },
  "icidragons": {
   "titre": "« Ici sont les dragons »",
   "genre": "Langues",
   "info": "Expression ancienne",
   "mini": "Une phrase pour dire : attention, lieu inconnu et dangereux. On croit qu’elle était partout sur les vieilles cartes. En fait, on ne la connaît en latin, « hic sunt dracones », que sur le globe de Hunt-Lenox, fabriqué vers 1508.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Here_be_dragons"
   ],
   "texte": "Une phrase pour dire : attention, lieu inconnu et dangereux. On croit qu’elle était partout sur les vieilles cartes. En fait, on ne la connaît en latin, « hic sunt dracones », que sur le globe de Hunt-Lenox, fabriqué vers 1508."
  },
  "balvampires": {
   "titre": "Le Bal des vampires",
   "genre": "Comédies musicales",
   "info": "Musique de Jim Steinman · 1997",
   "mini": "Un professeur un peu fou et son élève vont en Transylvanie pour prouver que les vampires existent. L’élève tombe amoureux d’une jeune fille, mais un comte vampire l’emmène dans son château. Le spectacle est tiré d’un film de 1967.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Bal_des_vampires_(com%C3%A9die_musicale)"
   ],
   "texte": "Un professeur un peu fou et son élève vont en Transylvanie pour prouver que les vampires existent. L’élève tombe amoureux d’une jeune fille, mais un comte vampire l’emmène dans son château. Le spectacle est tiré d’un film de 1967."
  },
  "abime": {
   "titre": "Regarder l’abîme",
   "genre": "Philosophie",
   "info": "Friedrich Nietzsche · Par-delà bien et mal · 1886",
   "mini": "Le philosophe allemand prévient : celui qui combat des monstres risque d’en devenir un. Il ajoute que si tu regardes longtemps un abîme, l’abîme te regarde aussi.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Beyond_Good_and_Evil"
   ],
   "texte": "Le philosophe allemand prévient : celui qui combat des monstres risque d’en devenir un. Il ajoute que si tu regardes longtemps un abîme, l’abîme te regarde aussi."
  },
  "tonyclarkin": {
   "titre": "Tony Clarkin",
   "genre": "Musique",
   "info": "Guitariste anglais · 1946 à 2024",
   "mini": "Le guitariste du groupe de rock Magnum. Il en a écrit toutes les chansons, et Bob Catley les chantait. Les deux hommes ont commencé à travailler ensemble en 1972.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Tony_Clarkin"
   ],
   "texte": "Le guitariste du groupe de rock Magnum. Il en a écrit toutes les chansons, et Bob Catley les chantait. Les deux hommes ont commencé à travailler ensemble en 1972."
  },
  "kraken": {
   "titre": "Le kraken",
   "genre": "Croyances",
   "info": "Légendes de Scandinavie",
   "mini": "Un monstre marin géant avec de longs tentacules. Selon les marins, il attrapait les bateaux et les entraînait au fond. La légende vient peut-être des vrais calmars géants.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Kraken"
   ],
   "texte": "Un monstre marin géant avec de longs tentacules. Selon les marins, il attrapait les bateaux et les entraînait au fond. La légende vient peut-être des vrais calmars géants."
  },
  "cornouailles": {
   "titre": "Les Cornouailles",
   "genre": "Lieux",
   "info": "Sud-ouest de l’Angleterre",
   "mini": "Une région presque entourée par la mer, avec de hautes falaises. Plusieurs légendes s’y passent, dont une partie de celle de Tristan et Iseult.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cornouailles"
   ],
   "texte": "Une région presque entourée par la mer, avec de hautes falaises. Plusieurs légendes s’y passent, dont une partie de celle de Tristan et Iseult."
  },
  "champselysees": {
   "titre": "Les Champs Élysées",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "mini": "Le coin paisible du monde des morts, réservé aux héros et aux gens bons.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Champs_%C3%89lys%C3%A9es_(mythologie)"
   ],
   "texte": "Le coin paisible du monde des morts, réservé aux héros et aux gens bons."
  },
  "bettyford": {
   "titre": "Le centre Betty Ford",
   "genre": "Lieux",
   "info": "Californie · ouvert en 1982",
   "mini": "Une clinique pour les gens dépendants de l’alcool ou des drogues. Betty Ford, l’épouse de l’ancien président américain Gerald Ford, l’a cofondée après avoir vaincu sa propre dépendance.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Betty_Ford_Center"
   ],
   "texte": "Une clinique pour les gens dépendants de l’alcool ou des drogues. Betty Ford, l’épouse de l’ancien président américain Gerald Ford, l’a cofondée après avoir vaincu sa propre dépendance."
  },
  "abbalay": {
   "titre": "« Lay All Your Love on Me » d’ABBA",
   "genre": "Musique",
   "info": "ABBA · 1980",
   "mini": "Une chanson du groupe suédois, écrite par Benny Andersson et Björn Ulvaeus. Au refrain, une partie des voix est transformée par une machine pour imiter une foule qui chante à l’église. On l’entend aussi dans la comédie musicale Mamma Mia !",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Lay_All_Your_Love_on_Me"
   ],
   "texte": "Une chanson du groupe suédois, écrite par Benny Andersson et Björn Ulvaeus. Au refrain, une partie des voix est transformée par une machine pour imiter une foule qui chante à l’église. On l’entend aussi dans la comédie musicale Mamma Mia !"
  },
  "luciferride": {
   "titre": "« Ride the Sky » de Lucifer’s Friend",
   "genre": "Musique",
   "info": "Lucifer’s Friend · enregistrée en 1970",
   "mini": "La première chanson du premier album de ce groupe de rock allemand, chantée par John Lawton. On y entend un cor d’harmonie, un instrument de cuivre que l’on trouve surtout dans les orchestres classiques.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Lucifer%27s_Friend_(album)"
   ],
   "texte": "La première chanson du premier album de ce groupe de rock allemand, chantée par John Lawton. On y entend un cor d’harmonie, un instrument de cuivre que l’on trouve surtout dans les orchestres classiques."
  },
  "ultravoxdancing": {
   "titre": "« Dancing with Tears in My Eyes » d’Ultravox",
   "genre": "Musique",
   "info": "Ultravox · 1984",
   "mini": "Un succès du groupe britannique. Le clip montre un homme qui rentre vite chez lui pour passer ses derniers instants avec sa famille, avant l’explosion d’une centrale nucléaire.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Dancing_with_Tears_in_My_Eyes"
   ],
   "texte": "Un succès du groupe britannique. Le clip montre un homme qui rentre vite chez lui pour passer ses derniers instants avec sa famille, avant l’explosion d’une centrale nucléaire."
  },
  "dernierrivage": {
   "titre": "Le Dernier Rivage",
   "genre": "Romans et nouvelles",
   "info": "Nevil Shute · 1957",
   "mini": "Après une guerre nucléaire, plus personne n’est vivant dans la moitié nord de la Terre. En Australie, des gens savent que les poussières radioactives vont bientôt les atteindre. Chacun choisit comment passer le temps qui lui reste. Le titre anglais est « On the Beach ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/On_the_Beach_(novel)"
   ],
   "texte": "Après une guerre nucléaire, plus personne n’est vivant dans la moitié nord de la Terre. En Australie, des gens savent que les poussières radioactives vont bientôt les atteindre. Chacun choisit comment passer le temps qui lui reste. Le titre anglais est « On the Beach »."
  },
  "ispy": {
   "titre": "Le jeu « I spy »",
   "genre": "Langues",
   "info": "Jeu d’enfants en anglais",
   "mini": "Un joueur choisit en secret un objet que tout le monde peut voir. Il dit « I spy… », « j’aperçois… », et donne la première lettre. Les autres doivent deviner. On y joue souvent en voiture.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/I_spy"
   ],
   "texte": "Un joueur choisit en secret un objet que tout le monde peut voir. Il dit « I spy… », « j’aperçois… », et donne la première lettre. Les autres doivent deviner. On y joue souvent en voiture."
  },
  "timemusical": {
   "titre": "Time",
   "genre": "Comédies musicales",
   "info": "Dave Clark, David Soames et Jeff Daniels · Londres · 1986",
   "mini": "Un chanteur de rock et son groupe sont emmenés devant un tribunal de l’univers. Ils doivent y défendre la Terre. Le spectacle a été joué pendant deux ans à Londres.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Time_(musical)"
   ],
   "texte": "Un chanteur de rock et son groupe sont emmenés devant un tribunal de l’univers. Ils doivent y défendre la Terre. Le spectacle a été joué pendant deux ans à Londres."
  },
  "mtv": {
   "titre": "MTV",
   "genre": "Télévision",
   "info": "Chaîne américaine · lancée en 1981",
   "mini": "Une chaîne de télévision qui, à ses débuts, passait des clips toute la journée. En 1982, sa publicité demande aux gens de réclamer la chaîne avec une phrase simple : « I want my MTV », je veux ma MTV.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/MTV"
   ],
   "texte": "Une chaîne de télévision qui, à ses débuts, passait des clips toute la journée. En 1982, sa publicité demande aux gens de réclamer la chaîne avec une phrase simple : « I want my MTV », je veux ma MTV."
  },
  "dontstand": {
   "titre": "« Don’t Stand So Close to Me » de The Police",
   "genre": "Musique",
   "info": "The Police · 1980",
   "mini": "Une chanson écrite par Sting. Un professeur est troublé par une élève, et il a peur. Quand les autres adultes l’apprennent, tout le monde en parle.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Don%27t_Stand_So_Close_to_Me"
   ],
   "texte": "Une chanson écrite par Sting. Un professeur est troublé par une élève, et il a peur. Quand les autres adultes l’apprennent, tout le monde en parle."
  },
  "bebopalula": {
   "titre": "« Be-Bop-a-Lula » de Gene Vincent",
   "genre": "Musique",
   "info": "Gene Vincent · 1956",
   "mini": "Un des premiers grands succès du rock’n’roll. Gene Vincent raconte l’avoir commencée à l’hôpital, où il se remettait d’un accident de moto.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Be-Bop-a-Lula"
   ],
   "texte": "Un des premiers grands succès du rock’n’roll. Gene Vincent raconte l’avoir commencée à l’hôpital, où il se remettait d’un accident de moto."
  },
  "whatdisay": {
   "titre": "« What’d I Say » de Ray Charles",
   "genre": "Musique",
   "info": "Ray Charles · 1959",
   "mini": "Un soir de concert, Ray Charles a joué toutes ses chansons et il lui reste 12 minutes. Il invente celle-ci sur place, et le public adore. C’est une des premières chansons de musique soul.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/What%27d_I_Say"
   ],
   "texte": "Un soir de concert, Ray Charles a joué toutes ses chansons et il lui reste 12 minutes. Il invente celle-ci sur place, et le public adore. C’est une des premières chansons de musique soul."
  },
  "igotawoman": {
   "titre": "« I Got a Woman » de Ray Charles",
   "genre": "Musique",
   "info": "Ray Charles · 1954",
   "mini": "Ray Charles entend une chanson d’église à la radio. Il s’en sert pour écrire une chanson d’amour, avec le trompettiste Renald Richard.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/I_Got_a_Woman"
   ],
   "texte": "Ray Charles entend une chanson d’église à la radio. Il s’en sert pour écrire une chanson d’amour, avec le trompettiste Renald Richard."
  },
  "macktheknife": {
   "titre": "« Mack the Knife »",
   "genre": "Musique",
   "info": "Kurt Weill et Bertolt Brecht · 1928",
   "mini": "Une chanson allemande qui raconte les crimes de Mackie, un bandit toujours armé d’un couteau. Elle vient d’une pièce de théâtre avec musique, L’Opéra de quat’sous. Louis Armstrong et Bobby Darin l’ont rendue célèbre en anglais.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Mack_the_Knife"
   ],
   "texte": "Une chanson allemande qui raconte les crimes de Mackie, un bandit toujours armé d’un couteau. Elle vient d’une pièce de théâtre avec musique, L’Opéra de quat’sous. Louis Armstrong et Bobby Darin l’ont rendue célèbre en anglais."
  },
  "monstermash": {
   "titre": "« Monster Mash »",
   "genre": "Musique",
   "info": "Bobby Pickett · 1962",
   "mini": "Une chanson drôle, souvent jouée à l’Halloween. Un savant fou voit son monstre se lever et inventer une danse. Dracula et le loup-garou viennent faire la fête.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Monster_Mash"
   ],
   "texte": "Une chanson drôle, souvent jouée à l’Halloween. Un savant fou voit son monstre se lever et inventer une danse. Dracula et le loup-garou viennent faire la fête."
  },
  "bowery": {
   "titre": "Le Bowery",
   "genre": "Lieux",
   "info": "Rue et quartier de New York",
   "mini": "Un quartier du sud de Manhattan. Des années 1940 aux années 1970, il est connu pour sa misère : beaucoup d’hommes sans maison et malades de l’alcool y vivent. Aujourd’hui, il est devenu chic.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Bowery"
   ],
   "texte": "Un quartier du sud de Manhattan. Des années 1940 aux années 1970, il est connu pour sa misère : beaucoup d’hommes sans maison et malades de l’alcool y vivent. Aujourd’hui, il est devenu chic."
  },
  "judas": {
   "titre": "Judas",
   "genre": "Textes sacrés",
   "info": "Bible · Évangiles",
   "mini": "Un des douze compagnons de Jésus. Il le livre à ses ennemis contre trente pièces d’argent, et le désigne aux gardes en l’embrassant. Depuis, on appelle « Judas » quelqu’un qui trahit.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Judas_Iscariote"
   ],
   "texte": "Un des douze compagnons de Jésus. Il le livre à ses ennemis contre trente pièces d’argent, et le désigne aux gardes en l’embrassant. Depuis, on appelle « Judas » quelqu’un qui trahit."
  },
  "malouines": {
   "titre": "La guerre des Malouines",
   "genre": "Événements",
   "info": "Avril à juin 1982",
   "mini": "L’Argentine envahit les îles Malouines, un petit territoire britannique au large de ses côtes. Le Royaume-Uni envoie son armée et reprend les îles. En un peu plus de deux mois, environ 900 personnes meurent.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Guerre_des_Malouines"
   ],
   "texte": "L’Argentine envahit les îles Malouines, un petit territoire britannique au large de ses côtes. Le Royaume-Uni envoie son armée et reprend les îles. En un peu plus de deux mois, environ 900 personnes meurent."
  },
  "mistmountains": {
   "titre": "« The Mist-Covered Mountains »",
   "genre": "Musique",
   "info": "Chanson écossaise · 1856",
   "mini": "Un homme loin de chez lui rêve de revoir ses montagnes dans la brume. La chanson est en gaélique, une vieille langue d’Écosse. On a joué l’air à la cornemuse à l’enterrement du président Kennedy.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Ch%C3%AC_mi_na_m%C3%B2rbheanna"
   ],
   "texte": "Un homme loin de chez lui rêve de revoir ses montagnes dans la brume. La chanson est en gaélique, une vieille langue d’Écosse. On a joué l’air à la cornemuse à l’enterrement du président Kennedy."
  },
  "johnmoore": {
   "titre": "L’enterrement de sir John Moore",
   "genre": "Poèmes",
   "info": "Charles Wolfe · 1817",
   "mini": "Un général britannique est tué en 1809 à La Corogne, en Espagne, dans la guerre contre Napoléon. Ses soldats l’enterrent en secret, la nuit, sans tambour ni cercueil, avant de partir.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Charles_Wolfe"
   ],
   "texte": "Un général britannique est tué en 1809 à La Corogne, en Espagne, dans la guerre contre Napoléon. Ses soldats l’enterrent en secret, la nuit, sans tambour ni cercueil, avant de partir."
  },
  "everly": {
   "titre": "The Everly Brothers",
   "genre": "Musique",
   "info": "Don et Phil Everly · duo américain",
   "mini": "Deux frères qui chantent ensemble, avec des voix très proches et très douces. Leurs plus grands succès datent de la fin des années 1950. Les Beatles se sont inspirés d’eux.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/The_Everly_Brothers"
   ],
   "texte": "Deux frères qui chantent ensemble, avec des voix très proches et très douces. Leurs plus grands succès datent de la fin des années 1950. Les Beatles se sont inspirés d’eux."
  },
  "telegraphroad": {
   "titre": "Telegraph Road",
   "genre": "Lieux",
   "info": "Route du Michigan, aux États-Unis",
   "mini": "Une longue route qui passe à côté de Detroit, la ville des voitures. Au 19e siècle, c’est un chemin de terre qui suit les fils du télégraphe. Plus tard, elle devient une grande route à plusieurs voies.",
   "lire": [
    "sur Forgotten Lands (en anglais)",
    "https://www.frrandp.com/2021/09/telegraph-road.html"
   ],
   "texte": "Une longue route qui passe à côté de Detroit, la ville des voitures. Au 19e siècle, c’est un chemin de terre qui suit les fils du télégraphe. Plus tard, elle devient une grande route à plusieurs voies."
  },
  "hamsun": {
   "titre": "L’Éveil de la glèbe",
   "genre": "Romans et nouvelles",
   "info": "Knut Hamsun · Norvège · 1917",
   "mini": "Un homme s’installe seul dans la nature sauvage. Il défriche la terre et construit sa ferme. Puis d’autres gens arrivent, et la vie change autour de lui.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Growth_of_the_Soil"
   ],
   "texte": "Un homme s’installe seul dans la nature sauvage. Il défriche la terre et construit sa ferme. Puis d’autres gens arrivent, et la vie change autour de lui."
  },
  "chandler": {
   "titre": "Raymond Chandler",
   "genre": "Romans et nouvelles",
   "info": "Écrivain américain · 1888 à 1959",
   "mini": "L’auteur des enquêtes de Philip Marlowe, un détective privé de Los Angeles. Marlowe boit trop, parle peu et découvre partout des mensonges, mais il continue à chercher la vérité.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Raymond_Chandler"
   ],
   "texte": "L’auteur des enquêtes de Philip Marlowe, un détective privé de Los Angeles. Marlowe boit trop, parle peu et découvre partout des mensonges, mais il continue à chercher la vérité."
  },
  "speakerscorner": {
   "titre": "Speakers’ Corner",
   "genre": "Lieux",
   "info": "Hyde Park · Londres",
   "mini": "Un coin d’un grand parc de Londres où chacun peut venir parler devant les passants. On y entend de la politique, de la religion et des idées très bizarres.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Speakers%27_Corner"
   ],
   "texte": "Un coin d’un grand parc de Londres où chacun peut venir parler devant les passants. On y entend de la politique, de la religion et des idées très bizarres."
  },
  "rulebritannia": {
   "titre": "« Rule, Britannia! »",
   "genre": "Musique",
   "info": "Chant patriotique britannique · 1740",
   "mini": "Une chanson à la gloire de la Grande-Bretagne et de sa marine. Elle dit que le pays doit régner sur les mers.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Rule,_Britannia!"
   ],
   "texte": "Une chanson à la gloire de la Grande-Bretagne et de sa marine. Elle dit que le pays doit régner sur les mers."
  },
  "bettedaviseyes": {
   "titre": "« Bette Davis Eyes » de Kim Carnes",
   "genre": "Musique",
   "info": "Kim Carnes · 1981",
   "mini": "Un énorme succès, un an avant l’album de Dire Straits. La chanson parle d’une femme qui a les yeux de Bette Davis, une grande actrice américaine.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Bette_Davis_Eyes"
   ],
   "texte": "Un énorme succès, un an avant l’album de Dire Straits. La chanson parle d’une femme qui a les yeux de Bette Davis, une grande actrice américaine."
  },
  "brewersdroop": {
   "titre": "Brewers Droop",
   "genre": "Musique",
   "info": "Groupe anglais · 1971 à 1973",
   "mini": "Un petit groupe qui jouait dans les pubs. Mark Knopfler y a joué de la guitare quelques mois, en 1973, avant Dire Straits. Le nom est une blague : c’est la panne sexuelle de celui qui a trop bu.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Brewers_Droop"
   ],
   "texte": "Un petit groupe qui jouait dans les pubs. Mark Knopfler y a joué de la guitare quelques mois, en 1973, avant Dire Straits. Le nom est une blague : c’est la panne sexuelle de celui qui a trop bu."
  },
  "deptford": {
   "titre": "Le graffiti de Deptford",
   "genre": "Lieux",
   "info": "Quartier du sud-est de Londres",
   "mini": "Trois mots peints sur un mur : « love over gold », l’amour plutôt que l’or. C’est là que Mark Knopfler et son groupe habitaient, dans une cité en mauvais état. En 1989, des artistes et des enfants du quartier en ont fait une grande fresque.",
   "lire": [
    "sur le site du Creekside Centre (en anglais)",
    "https://www.creeksidecentre.org.uk/love-over-gold/"
   ],
   "texte": "Trois mots peints sur un mur : « love over gold », l’amour plutôt que l’or. C’est là que Mark Knopfler et son groupe habitaient, dans une cité en mauvais état. En 1989, des artistes et des enfants du quartier en ont fait une grande fresque."
  },
  "beefheart": {
   "titre": "Captain Beefheart",
   "genre": "Musique",
   "info": "Musicien américain · 1941 à 2010",
   "mini": "Un chanteur de rock très original, aussi peintre, de son vrai nom Don Van Vliet. Les mots « love over gold » sont écrits sur la pochette d’un de ses albums, en 1974.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Captain_Beefheart"
   ],
   "texte": "Un chanteur de rock très original, aussi peintre, de son vrai nom Don Van Vliet. Les mots « love over gold » sont écrits sur la pochette d’un de ses albums, en 1974."
  },
  "proverbepluie": {
   "titre": "« It never rains but it pours »",
   "genre": "Langues",
   "info": "Proverbe anglais · connu depuis le 18e siècle",
   "mini": "Mot à mot : il ne pleut jamais sans pleuvoir à verse. Les ennuis arrivent tous en même temps. En français, on dit qu’un malheur n’arrive jamais seul.",
   "lire": [
    "sur The Phrase Finder (en anglais)",
    "https://phrases.org.uk/meanings/205100.html"
   ],
   "texte": "Mot à mot : il ne pleut jamais sans pleuvoir à verse. Les ennuis arrivent tous en même temps. En français, on dit qu’un malheur n’arrive jamais seul."
  },
  "surlesquais": {
   "titre": "Sur les quais",
   "genre": "Films",
   "info": "Elia Kazan · 1954",
   "mini": "Un ancien boxeur travaille au port de New York, tenu par des bandits. Joué par Marlon Brando, il dit une phrase restée célèbre : il aurait pu devenir un « contender », un boxeur qui a sa chance pour le titre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Sur_les_quais"
   ],
   "texte": "Un ancien boxeur travaille au port de New York, tenu par des bandits. Joué par Marlon Brando, il dit une phrase restée célèbre : il aurait pu devenir un « contender », un boxeur qui a sa chance pour le titre."
  },
  "loiparkinson": {
   "titre": "La loi de Parkinson",
   "genre": "Sciences",
   "info": "C. Northcote Parkinson · 1955",
   "mini": "Un historien britannique se moque des bureaux et des administrations. Sa loi dit qu’un travail prend toujours tout le temps qu’on lui donne, même s’il pourrait être fini bien plus vite.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Loi_de_Parkinson"
   ],
   "texte": "Un historien britannique se moque des bureaux et des administrations. Sa loi dit qu’un travail prend toujours tout le temps qu’on lui donne, même s’il pourrait être fini bien plus vite."
  },
  "septpeches": {
   "titre": "Les sept péchés capitaux",
   "genre": "Croyances",
   "info": "Religion catholique",
   "mini": "L’orgueil, l’avarice, la luxure, l’envie, la gourmandise, la colère et la paresse. On les appelle « capitaux » parce qu’ils en entraînent d’autres.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/P%C3%A9ch%C3%A9_capital"
   ],
   "texte": "L’orgueil, l’avarice, la luxure, l’envie, la gourmandise, la colère et la paresse. On les appelle « capitaux » parce qu’ils en entraînent d’autres."
  },
  "tinpanalley": {
   "titre": "Tin Pan Alley",
   "genre": "Lieux",
   "info": "New York · fin du 19e siècle",
   "mini": "La rue des éditeurs, qui vendaient les partitions des chansons. Le nom veut dire « l’allée des casseroles ». Il viendrait du bruit de tous leurs pianos. Le nom désigne aussi tout le commerce de la chanson.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Tin_Pan_Alley"
   ],
   "texte": "La rue des éditeurs, qui vendaient les partitions des chansons. Le nom veut dire « l’allée des casseroles ». Il viendrait du bruit de tous leurs pianos. Le nom désigne aussi tout le commerce de la chanson."
  },
  "elvis": {
   "titre": "Elvis Presley",
   "genre": "Musique",
   "info": "Chanteur américain · 1935 à 1977",
   "mini": "On l’appelle « le King », le roi du rock’n’roll. Ses chansons ont rendu ce style célèbre dans le monde entier. Il meurt à 42 ans dans sa maison de Graceland. Depuis, des gens croient encore qu’il est vivant.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Elvis_Presley"
   ],
   "texte": "On l’appelle « le King », le roi du rock’n’roll. Ses chansons ont rendu ce style célèbre dans le monde entier. Il meurt à 42 ans dans sa maison de Graceland. Depuis, des gens croient encore qu’il est vivant."
  },
  "elvisleft": {
   "titre": "« Elvis has left the building »",
   "genre": "Langues",
   "info": "Expression américaine · 1956",
   "mini": "En français : Elvis a quitté le bâtiment. On le disait au micro à la fin de ses concerts, pour que les fans rentrent chez eux. Aujourd’hui, on le dit en riant quand quelqu’un est parti pour de bon.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Elvis_has_left_the_building"
   ],
   "texte": "En français : Elvis a quitté le bâtiment. On le disait au micro à la fin de ses concerts, pour que les fans rentrent chez eux. Aujourd’hui, on le dit en riant quand quelqu’un est parti pour de bon."
  },
  "thunderbirds": {
   "titre": "Les Sentinelles de l’air",
   "genre": "Séries télé",
   "info": "Thunderbirds · années 1960",
   "mini": "Une série britannique jouée par des marionnettes. Une famille de pilotes secourt des gens en danger avec des fusées et des engins du futur. Elle a été créée par Gerry et Sylvia Anderson.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Les_Sentinelles_de_l%27air"
   ],
   "texte": "Une série britannique jouée par des marionnettes. Une famille de pilotes secourt des gens en danger avec des fusées et des engins du futur. Elle a été créée par Gerry et Sylvia Anderson."
  },
  "coldheart": {
   "titre": "« Cold, Cold Heart » de Hank Williams",
   "genre": "Musique",
   "info": "Hank Williams · 1951",
   "mini": "Un classique de la musique country. Un homme souffre, car la femme qu’il aime reste froide avec lui.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Cold,_Cold_Heart"
   ],
   "texte": "Un classique de la musique country. Un homme souffre, car la femme qu’il aime reste froide avec lui."
  },
  "louisville": {
   "titre": "Le Louisville Slugger",
   "genre": "Objets",
   "info": "Batte de baseball américaine",
   "mini": "La batte de baseball la plus connue des États-Unis, fabriquée à Louisville, dans le Kentucky. De grands champions, comme Babe Ruth, l’ont utilisée.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Louisville_Slugger"
   ],
   "texte": "La batte de baseball la plus connue des États-Unis, fabriquée à Louisville, dans le Kentucky. De grands champions, comme Babe Ruth, l’ont utilisée."
  },
  "moneyamis": {
   "titre": "Money, Money",
   "genre": "Romans et nouvelles",
   "info": "Martin Amis · 1984",
   "mini": "John Self tourne des publicités et gagne beaucoup d’argent. Il boit, mange et dépense trop, entre Londres et New York. Il fonce vers la catastrophe sans rien voir venir.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Money_(novel)"
   ],
   "texte": "John Self tourne des publicités et gagne beaucoup d’argent. Il boit, mange et dépense trop, entre Londres et New York. Il fonce vers la catastrophe sans rien voir venir."
  },
  "orgreave": {
   "titre": "La bataille d’Orgreave",
   "genre": "Événements",
   "info": "Angleterre · 18 juin 1984",
   "mini": "Pendant une grande grève, des milliers de mineurs veulent bloquer une usine. Des milliers de policiers les attendent, et certains chargent à cheval. Il y a beaucoup de blessés. Le procès des mineurs s’effondre, car les preuves de la police ne sont pas fiables.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Battle_of_Orgreave"
   ],
   "texte": "Pendant une grande grève, des milliers de mineurs veulent bloquer une usine. Des milliers de policiers les attendent, et certains chargent à cheval. Il y a beaucoup de blessés. Le procès des mineurs s’effondre, car les preuves de la police ne sont pas fiables."
  },
  "blakejerusalem": {
   "titre": "« Jerusalem » de William Blake",
   "genre": "Poèmes",
   "info": "Poème du début du 19e siècle · hymne en 1916",
   "mini": "Le poète rêve de bâtir un monde meilleur en Angleterre, « ce pays vert et plaisant ». Mis en musique en 1916, le poème est devenu une des chansons préférées des Anglais.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/And_did_those_feet_in_ancient_time"
   ],
   "texte": "Le poète rêve de bâtir un monde meilleur en Angleterre, « ce pays vert et plaisant ». Mis en musique en 1916, le poème est devenu une des chansons préférées des Anglais."
  },
  "televangelistes": {
   "titre": "Les télévangélistes",
   "genre": "Croyances",
   "info": "États-Unis · surtout les années 1980",
   "mini": "Des prêcheurs qui parlent de Dieu à la télévision et demandent des dons. Certains sont devenus très riches. Dans les années 1980, de gros scandales éclatent : Jim Bakker, par exemple, est condamné pour fraude.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/T%C3%A9l%C3%A9vang%C3%A9lisme"
   ],
   "texte": "Des prêcheurs qui parlent de Dieu à la télévision et demandent des dons. Certains sont devenus très riches. Dans les années 1980, de gros scandales éclatent : Jim Bakker, par exemple, est condamné pour fraude."
  },
  "yellowribbon": {
   "titre": "« Tie a Yellow Ribbon Round the Ole Oak Tree »",
   "genre": "Musique",
   "info": "Tony Orlando et Dawn · 1973",
   "mini": "Un homme sort de prison et rentre en bus. Il a demandé à sa femme d’accrocher un ruban jaune à un arbre si elle l’aime encore. À l’arrivée, l’arbre est couvert de rubans.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Tie_a_Yellow_Ribbon_Round_the_Ole_Oak_Tree"
   ],
   "texte": "Un homme sort de prison et rentre en bus. Il a demandé à sa femme d’accrocher un ruban jaune à un arbre si elle l’aime encore. À l’arrivée, l’arbre est couvert de rubans."
  },
  "americabeautiful": {
   "titre": "« America the Beautiful »",
   "genre": "Musique",
   "info": "Chant patriotique américain · 1910",
   "mini": "Une chanson qui célèbre les paysages et la grandeur des États-Unis. Les paroles viennent d’un poème écrit en 1893 par Katharine Lee Bates.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/America_the_Beautiful"
   ],
   "texte": "Une chanson qui célèbre les paysages et la grandeur des États-Unis. Les paroles viennent d’un poème écrit en 1893 par Katharine Lee Bates."
  },
  "nouvelleorleans": {
   "titre": "Le Vieux Carré",
   "genre": "Lieux",
   "info": "La Nouvelle-Orléans · Louisiane",
   "mini": "Le plus vieux quartier de la ville, fondé par les Français au 18e siècle. Il est connu pour ses balcons en fer, ses cours cachées et ses bars. Beaucoup de rues ont gardé un nom français.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vieux_Carr%C3%A9_fran%C3%A7ais"
   ],
   "texte": "Le plus vieux quartier de la ville, fondé par les Français au 18e siècle. Il est connu pour ses balcons en fer, ses cours cachées et ses bars. Beaucoup de rues ont gardé un nom français."
  },
  "mojo": {
   "titre": "Le mojo",
   "genre": "Croyances",
   "info": "Magie des Noirs américains",
   "mini": "Un petit sac porte-bonheur, souvent rouge, rempli de racines et d’herbes. On le porte sur soi pour trouver l’amour, avoir de la chance ou se protéger. La tradition vient d’Afrique centrale.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Mojo_(African-American_culture)"
   ],
   "texte": "Un petit sac porte-bonheur, souvent rouge, rempli de racines et d’herbes. On le porte sur soi pour trouver l’amour, avoir de la chance ou se protéger. La tradition vient d’Afrique centrale."
  },
  "dogleap": {
   "titre": "Dog Leap Stairs",
   "genre": "Lieux",
   "info": "Escalier de Newcastle · Angleterre",
   "mini": "Un vieil escalier de pierre, raide et étroit, près du château de Newcastle. Il descend vers une rue qui mène aux quais. Selon la légende, deux amoureux en fuite l’ont grimpé à cheval en 1772. On croit lire « le saut du chien », mais le nom viendrait d’un vieux mot pour un bout de terrain étroit entre des maisons.",
   "lire": [
    "chez Icy Sedgwick (en anglais)",
    "https://www.icysedgwick.com/street-names-2/"
   ],
   "texte": "Un vieil escalier de pierre, raide et étroit, près du château de Newcastle. Il descend vers une rue qui mène aux quais. Selon la légende, deux amoureux en fuite l’ont grimpé à cheval en 1772. On croit lire « le saut du chien », mais le nom viendrait d’un vieux mot pour un bout de terrain étroit entre des maisons."
  },
  "tyne": {
   "titre": "La Tyne",
   "genre": "Lieux",
   "info": "Fleuve du nord-est de l’Angleterre",
   "mini": "Le fleuve qui traverse Newcastle, la grande ville de l’enfance de Mark Knopfler. Plusieurs ponts le franchissent. L’un d’eux, le High Level Bridge, a deux étages : les trains passent en haut et la route est en bas.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/River_Tyne"
   ],
   "texte": "Le fleuve qui traverse Newcastle, la grande ville de l’enfance de Mark Knopfler. Plusieurs ponts le franchissent. L’un d’eux, le High Level Bridge, a deux étages : les trains passent en haut et la route est en bas."
  },
  "dixieland": {
   "titre": "Le dixieland",
   "genre": "Musique",
   "info": "Jazz de La Nouvelle-Orléans · début du 20e siècle",
   "mini": "Un des tout premiers styles de jazz. La trompette, le trombone et la clarinette jouent ensemble et improvisent en même temps. C’est une musique joyeuse, qui vient en partie des fanfares de rue.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Dixieland"
   ],
   "texte": "Un des tout premiers styles de jazz. La trompette, le trombone et la clarinette jouent ensemble et improvisent en même temps. C’est une musique joyeuse, qui vient en partie des fanfares de rue."
  },
  "harryphillips": {
   "titre": "Harry Phillips",
   "genre": "Personnes",
   "info": "Sculpteur anglais · 1911 à 1976",
   "mini": "Il sculpte des personnages que l’on reconnaît, pas de l’art abstrait. En 1950, il devient responsable de la sculpture à l’école d’art de Leeds. Une de ses œuvres montre un mineur, comme dans la chanson. Son fils, Steve Phillips, est un ami musicien de Mark Knopfler.",
   "lire": [
    "sur Art UK (en anglais)",
    "https://artuk.org/discover/artists/phillips-harry-19111976"
   ],
   "texte": "Il sculpte des personnages que l’on reconnaît, pas de l’art abstrait. En 1950, il devient responsable de la sculpture à l’école d’art de Leeds. Une de ses œuvres montre un mineur, comme dans la chanson. Son fils, Steve Phillips, est un ami musicien de Mark Knopfler."
  },
  "angelucci": {
   "titre": "Angelucci",
   "genre": "Lieux",
   "info": "Marchand de café · Soho, à Londres",
   "mini": "Une minuscule boutique tenue par la même famille italienne depuis 1929. On y vendait du café en grains, avec un mélange maison gardé secret. Elle a quitté Soho depuis.",
   "lire": [
    "sur le blogue No Crowds (en anglais)",
    "https://nocrowds.blogspot.com/2008/02/soho-rediscovered.html"
   ],
   "texte": "Une minuscule boutique tenue par la même famille italienne depuis 1929. On y vendait du café en grains, avec un mélange maison gardé secret. Elle a quitté Soho depuis."
  },
  "shaftesbury": {
   "titre": "Shaftesbury Avenue",
   "genre": "Lieux",
   "info": "Londres · West End",
   "mini": "La grande rue des théâtres de Londres. Elle passe au cœur du West End, le quartier des spectacles et des sorties, entre Soho et Chinatown.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Shaftesbury_Avenue"
   ],
   "texte": "La grande rue des théâtres de Londres. Elle passe au cœur du West End, le quartier des spectacles et des sorties, entre Soho et Chinatown."
  },
  "farwest": {
   "titre": "Le Far West",
   "genre": "Événements",
   "info": "États-Unis · 19e siècle",
   "mini": "En anglais, on dit « Wild West », l’Ouest sauvage. C’est l’époque des pionniers, des cow-boys et des saloons, dans des régions où la loi était encore peu présente.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Conqu%C3%AAte_de_l%27Ouest"
   ],
   "texte": "En anglais, on dit « Wild West », l’Ouest sauvage. C’est l’époque des pionniers, des cow-boys et des saloons, dans des régions où la loi était encore peu présente."
  },
  "trafalgarlions": {
   "titre": "Les lions de Trafalgar Square",
   "genre": "Lieux",
   "info": "Londres · 1867",
   "mini": "Quatre énormes lions de bronze couchés sur une grande place de Londres. Ils gardent la colonne de l’amiral Nelson, un héros de la marine anglaise.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Trafalgar_Square"
   ],
   "texte": "Quatre énormes lions de bronze couchés sur une grande place de Londres. Ils gardent la colonne de l’amiral Nelson, un héros de la marine anglaise."
  },
  "retiredcolonel": {
   "titre": "« The Retired Colonel » de Ted Hughes",
   "genre": "Poèmes",
   "info": "Ted Hughes, poète anglais · 1930 à 1998",
   "mini": "En français : le colonel à la retraite. Un vieux militaire grincheux s’accroche à un monde qui disparaît. Le poème le compare au lion britannique, autrefois si fort, dont il ne reste qu’une tête accrochée comme un trophée.",
   "lire": [
    "sur Transatlantic Times (en anglais)",
    "https://transatlantictimes.substack.com/p/mark-knopflers-literary-inspirations"
   ],
   "texte": "En français : le colonel à la retraite. Un vieux militaire grincheux s’accroche à un monde qui disparaît. Le poème le compare au lion britannique, autrefois si fort, dont il ne reste qu’une tête accrochée comme un trophée."
  },
  "chinatown": {
   "titre": "Chinatown",
   "genre": "Lieux",
   "info": "Londres · près de Soho",
   "mini": "Le quartier chinois de Londres, autour de Gerrard Street, avec ses restaurants et ses boutiques. Il s’est vraiment formé dans les années 1970, peu avant la chanson.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Chinatown,_London"
   ],
   "texte": "Le quartier chinois de Londres, autour de Gerrard Street, avec ses restaurants et ses boutiques. Il s’est vraiment formé dans les années 1970, peu avant la chanson."
  },
  "evensong": {
   "titre": "L’evensong",
   "genre": "Croyances",
   "info": "Office du soir de l’Église anglicane",
   "mini": "Une prière chantée en fin de journée dans les églises anglaises. Le chœur y chante des psaumes, des poèmes de la Bible.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Evensong"
   ],
   "texte": "Une prière chantée en fin de journée dans les églises anglaises. Le chœur y chante des psaumes, des poèmes de la Bible."
  },
  "ilouest": {
   "titre": "Il était une fois dans l’Ouest",
   "genre": "Films",
   "info": "Sergio Leone · 1968",
   "mini": "Un des plus célèbres westerns. Un homme mystérieux, qui joue de l’harmonica, veut se venger d’un tueur. Autour d’eux, tout le monde se bat pour un terrain où doit passer le train. En anglais, le film s’appelle « Once Upon a Time in the West ».",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Il_%C3%A9tait_une_fois_dans_l%27Ouest"
   ],
   "texte": "Un des plus célèbres westerns. Un homme mystérieux, qui joue de l’harmonica, veut se venger d’un tueur. Autour d’eux, tout le monde se bat pour un terrain où doit passer le train. En anglais, le film s’appelle « Once Upon a Time in the West »."
  },
  "viergemarie": {
   "titre": "La Vierge Marie",
   "genre": "Croyances",
   "info": "Christianisme",
   "mini": "La mère de Jésus. Les catholiques et les orthodoxes la prient beaucoup et lui demandent de protéger les gens. On la voit dans des milliers de tableaux et de statues.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Marie_(m%C3%A8re_de_J%C3%A9sus)"
   ],
   "texte": "La mère de Jésus. Les catholiques et les orthodoxes la prient beaucoup et lui demandent de protéger les gens. On la voit dans des milliers de tableaux et de statues."
  },
  "yorkshirepost": {
   "titre": "Le Yorkshire Evening Post",
   "genre": "Objets",
   "info": "Journal de Leeds · Angleterre",
   "mini": "Le journal local de la ville de Leeds, dans le nord de l’Angleterre. Mark Knopfler y a travaillé comme jeune reporter, bien avant d’être célèbre.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Yorkshire_Evening_Post"
   ],
   "texte": "Le journal local de la ville de Leeds, dans le nord de l’Angleterre. Mark Knopfler y a travaillé comme jeune reporter, bien avant d’être célèbre."
  },
  "marinawarner": {
   "titre": "Marina Warner",
   "genre": "Personnes",
   "info": "Écrivaine britannique née en 1946",
   "mini": "Elle écrit sur les mythes et les contes. En 1976, elle publie un livre qui raconte comment la Vierge Marie est devenue si importante au fil des siècles.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Marina_Warner"
   ],
   "texte": "Elle écrit sur les mythes et les contes. En 1976, elle publie un livre qui raconte comment la Vierge Marie est devenue si importante au fil des siècles."
  },
  "peterpan": {
   "titre": "Peter Pan",
   "genre": "Théâtre",
   "info": "J. M. Barrie · 1904",
   "mini": "Le garçon qui ne veut pas grandir. Il sait voler. Une nuit, il emmène Wendy et ses frères au Pays imaginaire, où il se bat contre le capitaine Crochet.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Peter_Pan"
   ],
   "texte": "Le garçon qui ne veut pas grandir. Il sait voler. Une nuit, il emmène Wendy et ses frères au Pays imaginaire, où il se bat contre le capitaine Crochet."
  },
  "saintgeorges": {
   "titre": "Saint Georges et le dragon",
   "genre": "Croyances",
   "info": "Légende chrétienne du Moyen Âge",
   "mini": "Un dragon terrorise une ville et va dévorer la fille du roi. Le chevalier Georges arrive à cheval et le bat. Georges est le saint patron de l’Angleterre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Georges_de_Lydda"
   ],
   "texte": "Un dragon terrorise une ville et va dévorer la fille du roi. Le chevalier Georges arrive à cheval et le bat. Georges est le saint patron de l’Angleterre."
  },
  "cielrouge": {
   "titre": "« Red sky at night, shepherd’s delight »",
   "genre": "Langues",
   "info": "Dicton anglais sur la météo",
   "mini": "En français : ciel rouge le soir, le berger est content. Un ciel rouge au coucher du soleil annonce souvent du beau temps pour le lendemain, en Angleterre par exemple. L’idée est déjà dans la Bible.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Red_sky_at_morning"
   ],
   "texte": "En français : ciel rouge le soir, le berger est content. Un ciel rouge au coucher du soleil annonce souvent du beau temps pour le lendemain, en Angleterre par exemple. L’idée est déjà dans la Bible."
  },
  "portobelloroad": {
   "titre": "Portobello Road",
   "genre": "Lieux",
   "info": "Notting Hill · Londres",
   "mini": "Une longue rue de Londres, connue pour son grand marché. Le samedi, les gens y viennent surtout pour les antiquités.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Portobello_Road"
   ],
   "texte": "Une longue rue de Londres, connue pour son grand marché. Le samedi, les gens y viennent surtout pour les antiquités."
  },
  "belladone": {
   "titre": "La belladone",
   "genre": "Sciences",
   "info": "Plante très toxique",
   "mini": "Une plante dont les baies noires ressemblent à des cerises, mais qui sont un poison dangereux. Son nom vient de l’italien « bella donna », qui veut dire « belle dame ».",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Atropa_belladonna"
   ],
   "texte": "Une plante dont les baies noires ressemblent à des cerises, mais qui sont un poison dangereux. Son nom vient de l’italien « bella donna », qui veut dire « belle dame »."
  },
  "englishrose": {
   "titre": "« English rose »",
   "genre": "Langues",
   "info": "Expression anglaise",
   "mini": "En français : une rose anglaise. On le dit d’une femme anglaise à la beauté naturelle.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/English_rose_(epithet)"
   ],
   "texte": "En français : une rose anglaise. On le dit d’une femme anglaise à la beauté naturelle."
  },
  "gipsymoth": {
   "titre": "Le Gipsy Moth IV",
   "genre": "Objets",
   "info": "Voilier de Francis Chichester · 1966",
   "mini": "Le bateau avec lequel Francis Chichester a fait le tour du monde tout seul, en s’arrêtant une seule fois. Il avait 65 ans à l’arrivée, en 1967. La reine l’a fait chevalier. Le voilier a ensuite été exposé à Greenwich, à Londres.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Gipsy_Moth_IV"
   ],
   "texte": "Le bateau avec lequel Francis Chichester a fait le tour du monde tout seul, en s’arrêtant une seule fois. Il avait 65 ans à l’arrivée, en 1967. La reine l’a fait chevalier. Le voilier a ensuite été exposé à Greenwich, à Londres."
  },
  "cuttysark": {
   "titre": "Le Cutty Sark",
   "genre": "Objets",
   "info": "Grand voilier · 1869",
   "mini": "Un des voiliers les plus rapides de son époque. Il transportait du thé depuis la Chine, puis de la laine depuis l’Australie. C’est aujourd’hui un musée, posé au sec à Greenwich, à Londres.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cutty_Sark"
   ],
   "texte": "Un des voiliers les plus rapides de son époque. Il transportait du thé depuis la Chine, puis de la laine depuis l’Australie. C’est aujourd’hui un musée, posé au sec à Greenwich, à Londres."
  },
  "genet": {
   "titre": "Jean Genet",
   "genre": "Personnes",
   "info": "Écrivain français · 1910 à 1986",
   "mini": "Un écrivain qui a connu la prison pour plusieurs vols. Ses livres et ses pièces parlent de voyous, de prisonniers et d’amours entre hommes, ce qui a souvent fait scandale.",
   "texte": "Un écrivain qui a connu la prison pour plusieurs vols. Ses livres et ses pièces parlent de voyous, de prisonniers et d’amours entre hommes, ce qui a souvent fait scandale.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Jean_Genet"
   ]
  },
  "superman78": {
   "titre": "Superman",
   "genre": "Films",
   "info": "Richard Donner · 1978",
   "mini": "Superman vient d’une autre planète. Il vit à Metropolis, où il se fait passer pour un journaliste timide, Clark Kent, et il sauve les gens grâce à ses pouvoirs.",
   "texte": "Superman vient d’une autre planète. Il vit à Metropolis, où il se fait passer pour un journaliste timide, Clark Kent, et il sauve les gens grâce à ses pouvoirs.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Superman_(film)"
   ]
  },
  "batailleangleterre": {
   "titre": "La bataille d’Angleterre",
   "genre": "Événements",
   "info": "Royaume-Uni · 1940",
   "mini": "Pendant la Seconde Guerre mondiale, l’aviation allemande attaque le Royaume-Uni pour préparer une invasion. Les pilotes de l’armée de l’air britannique lui résistent pendant des mois. L’Allemagne renonce à envahir le pays.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Bataille_d%27Angleterre"
   ],
   "texte": "Pendant la Seconde Guerre mondiale, l’aviation allemande attaque le Royaume-Uni pour préparer une invasion. Les pilotes de l’armée de l’air britannique lui résistent pendant des mois. L’Allemagne renonce à envahir le pays."
  },
  "aceshighfilm": {
   "titre": "Aces High",
   "genre": "Films",
   "info": "Jack Gold · 1976",
   "mini": "Un film sur des pilotes de chasse britanniques pendant la Première Guerre mondiale. En une semaine, un tout jeune pilote découvre une escadrille où l’on meurt très vite.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Aces_High_(film)"
   ],
   "texte": "Un film sur des pilotes de chasse britanniques pendant la Première Guerre mondiale. En une semaine, un tout jeune pilote découvre une escadrille où l’on meurt très vite."
  },
  "churchillplages": {
   "titre": "« Nous nous battrons sur les plages »",
   "genre": "Événements",
   "info": "Discours de Winston Churchill · juin 1940",
   "mini": "Les soldats britanniques viennent d’être évacués en catastrophe de Dunkerque, en France. Le premier ministre Winston Churchill reconnaît un désastre militaire, mais promet que le pays se battra partout et ne se rendra jamais.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/We_shall_fight_on_the_beaches"
   ],
   "texte": "Les soldats britanniques viennent d’être évacués en catastrophe de Dunkerque, en France. Le premier ministre Winston Churchill reconnaît un désastre militaire, mais promet que le pays se battra partout et ne se rendra jamais."
  },
  "horlogefin": {
   "titre": "L’horloge de la fin du monde",
   "genre": "Sciences",
   "info": "Bulletin of the Atomic Scientists · depuis 1947",
   "mini": "Une horloge symbolique, tenue par une revue américaine fondée par des spécialistes de l’atome. Minuit représente une catastrophe mondiale causée par les humains. Plus l’aiguille s’en approche, plus le danger est grand.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Horloge_de_la_fin_du_monde"
   ],
   "texte": "Une horloge symbolique, tenue par une revue américaine fondée par des spécialistes de l’atome. Minuit représente une catastrophe mondiale causée par les humains. Plus l’aiguille s’en approche, plus le danger est grand."
  },
  "dispatches": {
   "titre": "Putain de mort",
   "genre": "Romans et nouvelles",
   "info": "Michael Herr · 1977",
   "mini": "Un reporter américain raconte la guerre du Viêt Nam au milieu des soldats, entre souvenirs et fiction. Il a ensuite travaillé sur les films Apocalypse Now et Full Metal Jacket. Le titre anglais est « Dispatches ».",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Dispatches_(book)"
   ],
   "texte": "Un reporter américain raconte la guerre du Viêt Nam au milieu des soldats, entre souvenirs et fiction. Il a ensuite travaillé sur les films Apocalypse Now et Full Metal Jacket. Le titre anglais est « Dispatches »."
  },
  "bergenbelsen": {
   "titre": "Le camp de Bergen-Belsen",
   "genre": "Lieux",
   "info": "Allemagne · Seconde Guerre mondiale",
   "mini": "Un camp de concentration nazi, dans le nord de l’Allemagne. Des dizaines de milliers de personnes y sont mortes, dont Anne Frank. Les images de sa libération, en 1945, ont fait le tour du monde.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Bergen-Belsen"
   ],
   "texte": "Un camp de concentration nazi, dans le nord de l’Allemagne. Des dizaines de milliers de personnes y sont mortes, dont Anne Frank. Les images de sa libération, en 1945, ont fait le tour du monde."
  },
  "pouleoeufsor": {
   "titre": "La Poule aux œufs d’or",
   "genre": "Romans et nouvelles",
   "info": "Fable d’Ésope, reprise par La Fontaine",
   "mini": "Un homme possède un oiseau qui pond des œufs d’or. Pour tout avoir d’un coup, il le tue, et ne trouve rien à l’intérieur. Chez La Fontaine, c’est une poule ; en anglais, c’est une oie.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Poule_aux_%C5%93ufs_d%27or_(La_Fontaine)"
   ],
   "texte": "Un homme possède un oiseau qui pond des œufs d’or. Pour tout avoir d’un coup, il le tue, et ne trouve rien à l’intérieur. Chez La Fontaine, c’est une poule ; en anglais, c’est une oie."
  },
  "davidgoliath": {
   "titre": "David et Goliath",
   "genre": "Textes sacrés",
   "info": "Bible · Premier livre de Samuel",
   "mini": "Goliath, un géant en armure, défie toute une armée. Seul le jeune berger David ose l’affronter. Il l’abat avec une fronde et un caillou, puis l’achève à l’épée.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Goliath_(Bible)"
   ],
   "texte": "Goliath, un géant en armure, défie toute une armée. Seul le jeune berger David ose l’affronter. Il l’abat avec une fronde et un caillou, puis l’achève à l’épée."
  },
  "duellistes": {
   "titre": "Les Duellistes",
   "genre": "Films",
   "info": "Ridley Scott · 1977",
   "mini": "Le premier film de Ridley Scott, tiré d’une nouvelle de Joseph Conrad. Deux officiers de Napoléon se battent en duel pour une affaire d’honneur, puis recommencent pendant des années, à chaque fois qu’ils se croisent.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Les_Duellistes"
   ],
   "texte": "Le premier film de Ridley Scott, tiré d’une nouvelle de Joseph Conrad. Deux officiers de Napoléon se battent en duel pour une affaire d’honneur, puis recommencent pendant des années, à chaque fois qu’ils se croisent."
  },
  "leprisonnier": {
   "titre": "Le Prisonnier",
   "genre": "Séries télé",
   "info": "Patrick McGoohan · 1967-1968",
   "mini": "Un agent secret britannique démissionne. Il se réveille dans un village étrange dont on ne peut pas sortir, où chacun porte un numéro. Lui devient le Numéro 6, et il refuse d’être « un numéro ».",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Prisonnier"
   ],
   "texte": "Un agent secret britannique démissionne. Il se réveille dans un village étrange dont on ne peut pas sortir, où chacun porte un numéro. Lui devient le Numéro 6, et il refuse d’être « un numéro »."
  },
  "pharaon": {
   "titre": "Le pharaon",
   "genre": "Croyances",
   "info": "Égypte antique",
   "mini": "Le roi de l’Égypte antique. De son vivant, on voyait en lui le dieu Horus. Après sa mort, on conservait son corps en momie pour qu’il vive dans l’au-delà.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Pharaon"
   ],
   "texte": "Le roi de l’Égypte antique. De son vivant, on voyait en lui le dieu Horus. Après sa mort, on conservait son corps en momie pour qu’il vive dans l’au-delà."
  },
  "osiris": {
   "titre": "Osiris",
   "genre": "Croyances",
   "info": "Égypte antique",
   "mini": "Le dieu égyptien des morts. Son frère Seth le tue et découpe son corps. Sa femme Isis le rassemble et le ranime, et il règne ensuite sur l’au-delà.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Osiris"
   ],
   "texte": "Le dieu égyptien des morts. Son frère Seth le tue et découpe son corps. Sa femme Isis le rassemble et le ranime, et il règne ensuite sur l’au-delà."
  },
  "oeilhorus": {
   "titre": "L’œil d’Horus",
   "genre": "Croyances",
   "info": "Égypte antique",
   "mini": "Le dieu faucon Horus perd un œil en combattant Seth, puis l’œil est réparé. Les Égyptiens en faisaient des amulettes pour se protéger, et le dessinaient sur les cercueils.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/%C5%92il_oudjat"
   ],
   "texte": "Le dieu faucon Horus perd un œil en combattant Seth, puis l’œil est réparé. Les Égyptiens en faisaient des amulettes pour se protéger, et le dessinaient sur les cercueils."
  },
  "vieuxmarin": {
   "titre": "La Complainte du vieux marin",
   "genre": "Poèmes",
   "info": "Samuel Taylor Coleridge · 1798",
   "mini": "Un marin tue sans raison l’albatros qui portait chance à son navire. Une malédiction s’abat sur l’équipage, et lui seul survit. Il doit ensuite errer et raconter son histoire.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Complainte_du_vieux_marin"
   ],
   "texte": "Un marin tue sans raison l’albatros qui portait chance à son navire. Une malédiction s’abat sur l’équipage, et lui seul survit. Il doit ensuite errer et raconter son histoire."
  },
  "aiglesattaquent": {
   "titre": "Quand les aigles attaquent",
   "genre": "Films",
   "info": "Brian G. Hutton · 1968",
   "mini": "Pendant la Seconde Guerre mondiale, un commando saute en parachute dans les Alpes. Il doit entrer dans un château tenu par les nazis, qu’on ne peut atteindre qu’en téléphérique. Richard Burton et Clint Eastwood jouent les héros. L’histoire est d’Alistair MacLean, qui en a aussi fait un roman.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Quand_les_aigles_attaquent"
   ],
   "texte": "Pendant la Seconde Guerre mondiale, un commando saute en parachute dans les Alpes. Il doit entrer dans un château tenu par les nazis, qu’on ne peut atteindre qu’en téléphérique. Richard Burton et Clint Eastwood jouent les héros. L’histoire est d’Alistair MacLean, qui en a aussi fait un roman."
  },
  "chestertonhymne": {
   "titre": "« O God of Earth and Altar »",
   "genre": "Musique",
   "info": "Paroles de G. K. Chesterton · 1906",
   "mini": "Un hymne chanté dans les églises anglaises. L’écrivain G. K. Chesterton y demande à Dieu de secouer un pays où les dirigeants se trompent, où l’argent enferme les gens et où le mépris les divise.",
   "lire": [
    "sur Hymnology (en anglais)",
    "https://hymnology.hymnsam.co.uk/o/o-god-of-earth-and-altar"
   ],
   "texte": "Un hymne chanté dans les églises anglaises. L’écrivain G. K. Chesterton y demande à Dieu de secouer un pays où les dirigeants se trompent, où l’argent enferme les gens et où le mépris les divise."
  },
  "pendutarot": {
   "titre": "Le Pendu",
   "genre": "Croyances",
   "info": "Carte du tarot",
   "mini": "Une carte du tarot, un jeu qui sert aussi à prédire l’avenir. Un homme y est suspendu par un pied, la tête en bas, souvent avec un visage calme. Elle fait souvent penser au sacrifice ou au malheur.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Pendu_(tarot)"
   ],
   "texte": "Une carte du tarot, un jeu qui sert aussi à prédire l’avenir. Un homme y est suspendu par un pied, la tête en bas, souvent avec un visage calme. Elle fait souvent penser au sacrifice ou au malheur."
  },
  "kundalini": {
   "titre": "La kundalini",
   "genre": "Croyances",
   "info": "Yoga, Inde",
   "mini": "Dans le yoga, une énergie qui dort en bas de la colonne vertébrale. On l’imagine comme un serpent enroulé. Quand elle se réveille, elle monte jusqu’à la tête et la personne voit le monde autrement.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Kundalini"
   ],
   "texte": "Dans le yoga, une énergie qui dort en bas de la colonne vertébrale. On l’imagine comme un serpent enroulé. Quand elle se réveille, elle monte jusqu’à la tête et la personne voit le monde autrement."
  },
  "crowley": {
   "titre": "Aleister Crowley",
   "genre": "Personnes",
   "info": "Écrivain et occultiste anglais · 1875-1947",
   "mini": "Un écrivain anglais passionné de magie, qui a fondé sa propre religion. Il aimait choquer et se faisait appeler « la Grande Bête 666 ». Il a inspiré beaucoup de musiciens rock.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Aleister_Crowley"
   ],
   "texte": "Un écrivain anglais passionné de magie, qui a fondé sa propre religion. Il aimait choquer et se faisait appeler « la Grande Bête 666 ». Il a inspiré beaucoup de musiciens rock."
  },
  "nostradamus": {
   "titre": "Nostradamus",
   "genre": "Personnes",
   "info": "Michel de Nostredame · 1503-1566",
   "mini": "Un apothicaire français qui a publié des centaines de petits poèmes obscurs, présentés comme des prédictions. Depuis, des gens croient y reconnaître des guerres et des catastrophes, le plus souvent après coup.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Nostradamus"
   ],
   "texte": "Un apothicaire français qui a publié des centaines de petits poèmes obscurs, présentés comme des prédictions. Depuis, des gens croient y reconnaître des guerres et des catastrophes, le plus souvent après coup."
  },
  "brigadelegere": {
   "titre": "La charge de la brigade légère",
   "genre": "Événements",
   "info": "Bataille de Balaklava · 25 octobre 1854",
   "mini": "Pendant la guerre de Crimée, un ordre mal compris envoie plus de 600 cavaliers britanniques droit sur les canons russes. Environ 120 sont tués et autant sont blessés. Cette erreur est devenue un symbole de courage, mais aussi de l’absurdité de la guerre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Charge_de_la_brigade_l%C3%A9g%C3%A8re"
   ],
   "texte": "Pendant la guerre de Crimée, un ordre mal compris envoie plus de 600 cavaliers britanniques droit sur les canons russes. Environ 120 sont tués et autant sont blessés. Cette erreur est devenue un symbole de courage, mais aussi de l’absurdité de la guerre."
  },
  "tennysoncharge": {
   "titre": "« The Charge of the Light Brigade »",
   "genre": "Poèmes",
   "info": "Alfred Tennyson · 1854",
   "mini": "Un poème écrit quelques semaines après la bataille. Tennyson y salue des cavaliers qui obéissent sans discuter, alors qu’ils savent que l’ordre est une erreur et qu’ils vont mourir.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_Charge_of_the_Light_Brigade_(poem)"
   ],
   "texte": "Un poème écrit quelques semaines après la bataille. Tennyson y salue des cavaliers qui obéissent sans discuter, alors qu’ils savent que l’ordre est une erreur et qu’ils vont mourir."
  },
  "brigadefilm": {
   "titre": "La Charge de la brigade légère (le film)",
   "genre": "Films",
   "info": "Michael Curtiz · 1936",
   "mini": "Un film d’aventures américain avec Errol Flynn et Olivia de Havilland. Il raconte très librement la célèbre charge et se termine par une grande scène de cavalerie.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Charge_de_la_brigade_l%C3%A9g%C3%A8re_(film,_1936)"
   ],
   "texte": "Un film d’aventures américain avec Errol Flynn et Olivia de Havilland. Il raconte très librement la célèbre charge et se termine par une grande scène de cavalerie."
  },
  "habitantlac": {
   "titre": "« The Inhabitant of the Lake »",
   "genre": "Romans et nouvelles",
   "info": "Ramsey Campbell · 1964",
   "mini": "Une nouvelle d’horreur britannique, dans la lignée de H. P. Lovecraft. Elle se passe au bord d’un lac où vit quelque chose d’inquiétant.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/The_Inhabitant_of_the_Lake_and_Less_Welcome_Tenants"
   ],
   "texte": "Une nouvelle d’horreur britannique, dans la lignée de H. P. Lovecraft. Elle se passe au bord d’un lac où vit quelque chose d’inquiétant."
  },
  "backmasking": {
   "titre": "Le message à l’envers",
   "genre": "Musique",
   "info": "Technique d’enregistrement",
   "mini": "Enregistrer une voix, puis la mettre à l’envers sur un disque. Dans les années 1980, des groupes religieux accusaient le rock de cacher ainsi des messages sataniques. Certains musiciens en ont mis exprès, pour rire.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Backmasking"
   ],
   "texte": "Enregistrer une voix, puis la mettre à l’envers sur un disque. Dans les années 1980, des groupes religieux accusaient le rock de cacher ainsi des messages sataniques. Certains musiciens en ont mis exprès, pour rire."
  },
  "guerredufeu": {
   "titre": "La Guerre du feu",
   "genre": "Films",
   "info": "Jean-Jacques Annaud · 1981",
   "mini": "À la préhistoire, une tribu perd le feu qu’elle gardait, mais ne sait pas comment le rallumer. Trois hommes partent en chercher un autre. Le film est tiré d’un roman de J.-H. Rosny aîné.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Guerre_du_feu_(film,_1981)"
   ],
   "texte": "À la préhistoire, une tribu perd le feu qu’elle gardait, mais ne sait pas comment le rallumer. Trois hommes partent en chercher un autre. Le film est tiré d’un roman de J.-H. Rosny aîné."
  },
  "musashi": {
   "titre": "Miyamoto Musashi",
   "genre": "Personnes",
   "info": "Japon · vers 1584-1645",
   "mini": "Un des plus célèbres samouraïs. On raconte qu’il a tué son premier adversaire en duel à 13 ans et qu’il en a livré une soixantaine sans perdre. À la fin de sa vie, il a peint et écrit.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Miyamoto_Musashi"
   ],
   "texte": "Un des plus célèbres samouraïs. On raconte qu’il a tué son premier adversaire en duel à 13 ans et qu’il en a livré une soixantaine sans perdre. À la fin de sa vie, il a peint et écrit."
  },
  "cinqanneaux": {
   "titre": "Le Livre des cinq anneaux",
   "genre": "Philosophie",
   "info": "Miyamoto Musashi · vers 1645",
   "mini": "Un traité sur l’art du sabre et sur la façon de gagner un combat, écrit par Musashi à la fin de sa vie. Il a cinq parties : Terre, Eau, Feu, Vent et Vide.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Livre_des_cinq_anneaux"
   ],
   "texte": "Un traité sur l’art du sabre et sur la façon de gagner un combat, écrit par Musashi à la fin de sa vie. Il a cinq parties : Terre, Eau, Feu, Vent et Vide."
  },
  "mishimaacier": {
   "titre": "Le Soleil et l’Acier",
   "genre": "Philosophie",
   "info": "Yukio Mishima · 1968",
   "mini": "Un essai de l’écrivain japonais Yukio Mishima. Il y raconte comment le soleil et les poids de musculation lui ont fait découvrir son corps, après une jeunesse passée dans les livres.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Soleil_et_l%27Acier"
   ],
   "texte": "Un essai de l’écrivain japonais Yukio Mishima. Il y raconte comment le soleil et les poids de musculation lui ont fait découvrir son corps, après une jeunesse passée dans les livres."
  },
  "dune": {
   "titre": "Dune",
   "genre": "Romans et nouvelles",
   "info": "Frank Herbert · 1965",
   "mini": "Un grand roman de science-fiction. Sur une planète désertique pleine de vers géants, on récolte l’épice, la substance la plus précieuse de l’univers. Le jeune Paul Atréides y devient le chef et le prophète du peuple du désert.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Dune_(roman)"
   ],
   "texte": "Un grand roman de science-fiction. Sur une planète désertique pleine de vers géants, on récolte l’épice, la substance la plus précieuse de l’univers. Le jeune Paul Atréides y devient le chef et le prophète du peuple du désert."
  },
  "asturias": {
   "titre": "« Asturias (Leyenda) »",
   "genre": "Musique",
   "info": "Isaac Albéniz · années 1890",
   "mini": "Un morceau espagnol écrit pour le piano, mais surtout connu à la guitare. Une même note y revient très vite, comme dans le flamenco.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Asturias_(%C5%93uvre_musicale)"
   ],
   "texte": "Un morceau espagnol écrit pour le piano, mais surtout connu à la guitare. Une même note y revient très vite, comme dans le flamenco."
  },
  "vikings": {
   "titre": "Les Vikings",
   "genre": "Personnes",
   "info": "Scandinavie · 8e au 11e siècle",
   "mini": "Des navigateurs venus du Danemark, de Norvège et de Suède. Certains faisaient du commerce, d’autres pillaient les côtes d’Europe avec leurs longs bateaux rapides.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vikings"
   ],
   "texte": "Des navigateurs venus du Danemark, de Norvège et de Suède. Certains faisaient du commerce, d’autres pillaient les côtes d’Europe avec leurs longs bateaux rapides."
  },
  "anglosaxons": {
   "titre": "Les Anglo-Saxons",
   "genre": "Personnes",
   "info": "Angleterre · à partir du 5e siècle",
   "mini": "Des peuples venus du nord de l’Europe, comme les Angles et les Saxons, qui se sont installés en Grande-Bretagne. L’Angleterre doit son nom aux Angles.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Anglo-Saxons"
   ],
   "texte": "Des peuples venus du nord de l’Europe, comme les Angles et les Saxons, qui se sont installés en Grande-Bretagne. L’Angleterre doit son nom aux Angles."
  },
  "enfantsdamnes": {
   "titre": "Les Enfants des damnés",
   "genre": "Films",
   "info": "Anton M. Leader · 1964",
   "mini": "Six enfants de pays différents ont la même intelligence hors du commun et communiquent par la pensée. Les gouvernements veulent s’en servir, puis les voient comme un danger.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Les_Enfants_des_damn%C3%A9s"
   ],
   "texte": "Six enfants de pays différents ont la même intelligence hors du commun et communiquent par la pensée. Les gouvernements veulent s’en servir, puis les voient comme un danger."
  },
  "villagedamnes": {
   "titre": "Le Village des damnés",
   "genre": "Films",
   "info": "Wolf Rilla · 1960",
   "mini": "Dans un village anglais, tout le monde s’endort d’un coup. Plus tard, des femmes mettent au monde des enfants étranges, sans émotions, qui contrôlent les gens par la pensée. Le film est tiré d’un roman de John Wyndham.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Village_des_damn%C3%A9s_(film,_1960)"
   ],
   "texte": "Dans un village anglais, tout le monde s’endort d’un coup. Plus tard, des femmes mettent au monde des enfants étranges, sans émotions, qui contrôlent les gens par la pensée. Le film est tiré d’un roman de John Wyndham."
  },
  "childrensea": {
   "titre": "« Children of the Sea » de Black Sabbath",
   "genre": "Musique",
   "info": "Album Heaven and Hell · 1980",
   "mini": "Une chanson de Black Sabbath, un des groupes qui ont inventé le heavy metal. Elle est chantée par Ronnie James Dio, qui en a écrit les paroles.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Children_of_the_Sea_(song)"
   ],
   "texte": "Une chanson de Black Sabbath, un des groupes qui ont inventé le heavy metal. Elle est chantée par Ronnie James Dio, qui en a écrit les paroles."
  },
  "acaciaavenue": {
   "titre": "Acacia Avenue",
   "genre": "Langues",
   "info": "Cliché britannique",
   "mini": "En Grande-Bretagne, c’est le nom de rue qu’on invente pour parler d’une rue de banlieue banale, tranquille, où il ne se passe rien.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Acacia_Avenue"
   ],
   "texte": "En Grande-Bretagne, c’est le nom de rue qu’on invente pour parler d’une rue de banlieue banale, tranquille, où il ne se passe rien."
  },
  "charlotteharlot": {
   "titre": "« Charlotte the Harlot » d’Iron Maiden",
   "genre": "Musique",
   "info": "Premier album du groupe · 1980",
   "mini": "Une chanson du guitariste Dave Murray sur Charlotte, une prostituée. Le personnage est revenu ensuite dans d’autres chansons d’Iron Maiden.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Iron_Maiden_(album)"
   ],
   "texte": "Une chanson du guitariste Dave Murray sur Charlotte, une prostituée. Le personnage est revenu ensuite dans d’autres chansons d’Iron Maiden."
  },
  "damien2": {
   "titre": "Damien : La Malédiction 2",
   "genre": "Films",
   "info": "Don Taylor · 1978",
   "mini": "Damien, un adolescent élevé par son oncle, découvre qu’il est le fils du Diable. C’est la suite du film d’horreur La Malédiction.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Damien_:_La_Mal%C3%A9diction_2"
   ],
   "texte": "Damien, un adolescent élevé par son oncle, découvre qu’il est le fils du Diable. C’est la suite du film d’horreur La Malédiction."
  },
  "tamoshanter": {
   "titre": "« Tam o’ Shanter »",
   "genre": "Poèmes",
   "info": "Robert Burns · 1790",
   "mini": "Un fermier écossais rentre ivre du pub, la nuit, à cheval. Il surprend des sorcières qui dansent dans une église en ruine, pendant que le Diable joue de la cornemuse. Elles le voient et le poursuivent.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Tam_o%27_Shanter_(poem)"
   ],
   "texte": "Un fermier écossais rentre ivre du pub, la nuit, à cheval. Il surprend des sorcières qui dansent dans une église en ruine, pendant que le Diable joue de la cornemuse. Elles le voient et le poursuivent."
  },
  "nosferatufilm": {
   "titre": "Nosferatu le vampire",
   "genre": "Films",
   "info": "F. W. Murnau · 1922",
   "mini": "Un film muet allemand, adapté du roman Dracula sans autorisation. Le vampire y est chauve, avec de longs doigts et des oreilles pointues.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Nosferatu_le_vampire"
   ],
   "texte": "Un film muet allemand, adapté du roman Dracula sans autorisation. Le vampire y est chauve, avec de longs doigts et des oreilles pointues."
  },
  "guerresindiennes": {
   "titre": "Les guerres indiennes",
   "genre": "Événements",
   "info": "Amérique du Nord · surtout 18e et 19e siècles",
   "mini": "Une longue suite de combats entre les peuples autochtones et les colons, puis l’armée américaine. Les autochtones y ont perdu la plus grande partie de leurs terres.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Guerres_indiennes"
   ],
   "texte": "Une longue suite de combats entre les peuples autochtones et les colons, puis l’armée américaine. Les autochtones y ont perdu la plus grande partie de leurs terres."
  },
  "louislamour": {
   "titre": "Louis L’Amour",
   "genre": "Personnes",
   "info": "Écrivain américain · 1908-1988",
   "mini": "Un auteur américain très lu, connu surtout pour ses romans western : des cow-boys, des pionniers et les grands espaces de l’Ouest.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Louis_L%27Amour"
   ],
   "texte": "Un auteur américain très lu, connu surtout pour ses romans western : des cow-boys, des pionniers et les grands espaces de l’Ouest."
  },
  "cris": {
   "titre": "Les Cris",
   "genre": "Personnes",
   "info": "Peuple autochtone du Canada",
   "mini": "Un des plus grands peuples autochtones du Canada. Ils vivent du Québec jusqu’aux Rocheuses et sont formés de plusieurs nations, chacune avec son nom.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Cris"
   ],
   "texte": "Un des plus grands peuples autochtones du Canada. Ils vivent du Québec jusqu’aux Rocheuses et sont formés de plusieurs nations, chacune avec son nom."
  },
  "lifesshadow": {
   "titre": "« Life’s Shadow » de Beckett",
   "genre": "Musique",
   "info": "Groupe anglais · 1973",
   "mini": "Une chanson de Beckett, un groupe de rock progressif du nord de l’Angleterre qui n’a sorti qu’un seul album.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Beckett_(band)"
   ],
   "texte": "Une chanson de Beckett, un groupe de rock progressif du nord de l’Angleterre qui n’a sorti qu’un seul album."
  },
  "idesdemars": {
   "titre": "Les ides de mars",
   "genre": "Événements",
   "info": "Rome · 15 mars 44 avant J.-C.",
   "mini": "Dans le calendrier romain, c’est le 15 mars. Ce jour-là, Jules César a été poignardé à mort par un groupe de sénateurs qui le trouvaient trop puissant.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Ides_de_mars"
   ],
   "texte": "Dans le calendrier romain, c’est le 15 mars. Ce jour-là, Jules César a été poignardé à mort par un groupe de sénateurs qui le trouvaient trop puissant."
  },
  "thunderburst": {
   "titre": "« Thunderburst » de Samson",
   "genre": "Musique",
   "info": "Album Head On · 1980",
   "mini": "Un instrumental de Samson, un groupe de heavy metal anglais. Le futur chanteur d’Iron Maiden, Bruce Dickinson, en faisait alors partie.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Head_On_(Samson_album)"
   ],
   "texte": "Un instrumental de Samson, un groupe de heavy metal anglais. Le futur chanteur d’Iron Maiden, Bruce Dickinson, en faisait alors partie."
  },
  "ruemorgue": {
   "titre": "Double assassinat dans la rue Morgue",
   "genre": "Romans et nouvelles",
   "info": "Edgar Allan Poe · 1841",
   "mini": "Une mère et sa fille sont tuées à Paris, dans une pièce fermée de l’intérieur. La police n’y comprend rien, mais Auguste Dupin résout l’énigme en observant bien. C’est une des premières histoires de détective.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Double_Assassinat_dans_la_rue_Morgue"
   ],
   "texte": "Une mère et sa fille sont tuées à Paris, dans une pièce fermée de l’intérieur. La police n’y comprend rien, mais Auguste Dupin résout l’énigme en observant bien. C’est une des premières histoires de détective."
  },
  "gengiskhan": {
   "titre": "Gengis Khan",
   "genre": "Personnes",
   "info": "Chef mongol · mort en 1227",
   "mini": "Il a réuni les tribus de Mongolie, puis conquis une énorme partie de l’Asie avec une armée de cavaliers. Ses descendants ont encore agrandi son empire.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Gengis_Khan"
   ],
   "texte": "Il a réuni les tribus de Mongolie, puis conquis une énorme partie de l’Asie avec une armée de cavaliers. Ses descendants ont encore agrandi son empire."
  },
  "filsprodigue": {
   "titre": "Le Fils prodigue",
   "genre": "Textes sacrés",
   "info": "Évangile de Luc",
   "mini": "Une histoire racontée par Jésus. Un fils part avec sa part d’héritage, dépense tout et revient chez lui honteux. Son père lui pardonne et fait une grande fête.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Fils_prodigue"
   ],
   "texte": "Une histoire racontée par Jésus. Un fils part avec sa part d’héritage, dépense tout et revient chez lui honteux. Son père lui pardonne et fait une grande fête."
  },
  "lamia": {
   "titre": "Lamia",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "mini": "Une princesse de Libye aimée par Zeus. Héra, l’épouse jalouse de Zeus, tue ses enfants. Folle de douleur, Lamia devient un monstre qui s’en prend aux enfants des autres.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Lamia_(mythologie)"
   ],
   "texte": "Une princesse de Libye aimée par Zeus. Héra, l’épouse jalouse de Zeus, tue ses enfants. Folle de douleur, Lamia devient un monstre qui s’en prend aux enfants des autres."
  },
  "purgatoire": {
   "titre": "Le purgatoire",
   "genre": "Croyances",
   "info": "Religion catholique",
   "mini": "L’endroit ou l’état où les âmes se purifient après la mort, avant d’entrer au paradis.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Purgatoire"
   ],
   "texte": "L’endroit ou l’état où les âmes se purifient après la mort, avant d’entrer au paradis."
  },
  "fantomeopera": {
   "titre": "Le Fantôme de l’Opéra",
   "genre": "Romans et nouvelles",
   "info": "Gaston Leroux · 1910",
   "mini": "Un homme au visage monstrueux vit caché sous l’Opéra de Paris et se fait passer pour un fantôme. Amoureux d’une jeune chanteuse, Christine, il sème la terreur. Le roman a donné plusieurs films d’horreur.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Le_Fant%C3%B4me_de_l%27Op%C3%A9ra"
   ],
   "texte": "Un homme au visage monstrueux vit caché sous l’Opéra de Paris et se fait passer pour un fantôme. Amoureux d’une jeune chanteuse, Christine, il sème la terreur. Le roman a donné plusieurs films d’horreur."
  },
  "transylvanie": {
   "titre": "La Transylvanie",
   "genre": "Lieux",
   "info": "Région de Roumanie",
   "mini": "Une région de montagnes et de forêts, au centre de la Roumanie. Elle est connue dans le monde entier comme le pays des vampires, à cause du roman Dracula.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Transylvanie_(r%C3%A9gion)"
   ],
   "texte": "Une région de montagnes et de forêts, au centre de la Roumanie. Elle est connue dans le monde entier comme le pays des vampires, à cause du roman Dracula."
  },
  "draculalivre": {
   "titre": "Dracula",
   "genre": "Romans et nouvelles",
   "info": "Bram Stoker · 1897",
   "mini": "Un jeune Anglais se rend dans un château de Transylvanie et découvre que le comte Dracula est un vampire. Le comte part ensuite chercher de nouvelles victimes en Angleterre.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Dracula"
   ],
   "texte": "Un jeune Anglais se rend dans un château de Transylvanie et découvre que le comte Dracula est un vampire. Le comte part ensuite chercher de nouvelles victimes en Angleterre."
  },
  "viergedefer": {
   "titre": "La vierge de fer",
   "genre": "Objets",
   "info": "Instrument de torture",
   "mini": "Une sorte de sarcophage garni de longues pointes, censées transpercer la victime quand on referme le couvercle. On la croit du Moyen Âge, mais c’est sans doute une légende inventée plus tard : rien ne prouve qu’elle ait servi.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Vierge_de_fer"
   ],
   "texte": "Une sorte de sarcophage garni de longues pointes, censées transpercer la victime quand on referme le couvercle. On la croit du Moyen Âge, mais c’est sans doute une légende inventée plus tard : rien ne prouve qu’elle ait servi."
  },
  "masquedeferfilm": {
   "titre": "L’Homme au masque de fer",
   "genre": "Films",
   "info": "James Whale · 1939",
   "mini": "Louis XIV, un roi cruel, découvre qu’il a un frère jumeau. Il le fait emprisonner, la tête enfermée dans un masque de fer. Les mousquetaires délivrent le frère et mettent le roi à sa place.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/L%27Homme_au_masque_de_fer_(film,_1939)"
   ],
   "texte": "Louis XIV, un roi cruel, découvre qu’il a un frère jumeau. Il le fait emprisonner, la tête enfermée dans un masque de fer. Les mousquetaires délivrent le frère et mettent le roi à sa place."
  },
  "cetaitdemain": {
   "titre": "C’était demain",
   "genre": "Films",
   "info": "Nicholas Meyer · 1979",
   "mini": "À Londres, l’écrivain H. G. Wells a construit une machine à voyager dans le temps. Jack l’Éventreur la vole et s’enfuit en 1979, à San Francisco. Wells part à sa poursuite dans un monde qu’il ne comprend pas.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/C%27%C3%A9tait_demain"
   ],
   "texte": "À Londres, l’écrivain H. G. Wells a construit une machine à voyager dans le temps. Jack l’Éventreur la vole et s’enfuit en 1979, à San Francisco. Wells part à sa poursuite dans un monde qu’il ne comprend pas."
  },
  "mortimminente": {
   "titre": "L’expérience de mort imminente",
   "genre": "Sciences",
   "info": "Récits de patients",
   "mini": "Des gens qui ont failli mourir racontent des choses semblables : ils se voient d’en haut, traversent un tunnel, aperçoivent une lumière. Les chercheurs y voient souvent un effet du cerveau en détresse, mais le débat continue.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Exp%C3%A9rience_de_mort_imminente"
   ],
   "texte": "Des gens qui ont failli mourir racontent des choses semblables : ils se voient d’en haut, traversent un tunnel, aperçoivent une lumière. Les chercheurs y voient souvent un effet du cerveau en détresse, mais le débat continue."
  },
  "coureurdefond": {
   "titre": "La Solitude du coureur de fond",
   "genre": "Films",
   "info": "Tony Richardson · 1962",
   "mini": "Colin, un jeune Anglais enfermé pour un vol, court mieux que tout le monde. Le directeur compte sur lui pour gagner une grande course. Tout près de l’arrivée, Colin s’arrête exprès et laisse gagner l’autre. Le film vient d’une nouvelle d’Alan Sillitoe.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/La_Solitude_du_coureur_de_fond_(film)"
   ],
   "texte": "Colin, un jeune Anglais enfermé pour un vol, court mieux que tout le monde. Le directeur compte sur lui pour gagner une grande course. Tout près de l’arrivée, Colin s’arrête exprès et laisse gagner l’autre. Le film vient d’une nouvelle d’Alan Sillitoe."
  },
  "toughtrack": {
   "titre": "The Tough of the Track",
   "genre": "Romans et nouvelles",
   "info": "Bande dessinée britannique · dès 1949",
   "mini": "Les aventures d’Alf Tupper, un jeune ouvrier pauvre et bagarreur qui court plus vite que les champions. Il arrive souvent en retard à la course, mais finit par gagner. Les garçons anglais l’ont suivi dans leurs magazines pendant une quarantaine d’années.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Alf_Tupper"
   ],
   "texte": "Les aventures d’Alf Tupper, un jeune ouvrier pauvre et bagarreur qui court plus vite que les champions. Il arrive souvent en retard à la course, mais finit par gagner. Les garçons anglais l’ont suivi dans leurs magazines pendant une quarantaine d’années."
  },
  "loupbrebis": {
   "titre": "Le loup déguisé en brebis",
   "genre": "Textes sacrés",
   "info": "Bible · Évangile de Matthieu",
   "mini": "Dans la Bible, Jésus dit de se méfier des faux prophètes : ils ont l’air de brebis, mais ce sont des loups. L’image désigne aujourd’hui quelqu’un qui cache de mauvaises intentions sous un air gentil.",
   "lire": [
    "sur Wikipédia (en anglais)",
    "https://en.wikipedia.org/wiki/Wolf_in_sheep%27s_clothing"
   ],
   "texte": "Dans la Bible, Jésus dit de se méfier des faux prophètes : ils ont l’air de brebis, mais ce sont des loups. L’image désigne aujourd’hui quelqu’un qui cache de mauvaises intentions sous un air gentil."
  },
  "franklin": {
   "titre": "L’expédition Franklin",
   "genre": "Événements",
   "info": "Arctique · 1845",
   "mini": "Deux navires anglais partent chercher un passage par le nord du Canada. Les glaces les bloquent et aucun des 129 hommes ne revient. En 1984, des chercheurs ouvrent la tombe du marin John Torrington : le froid a conservé son corps.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Exp%C3%A9dition_Franklin"
   ],
   "texte": "Deux navires anglais partent chercher un passage par le nord du Canada. Les glaces les bloquent et aucun des 129 hommes ne revient. En 1984, des chercheurs ouvrent la tombe du marin John Torrington : le froid a conservé son corps."
  },
  "terreetrangere": {
   "titre": "En terre étrangère",
   "genre": "Romans et nouvelles",
   "info": "Robert A. Heinlein · 1961",
   "mini": "Un garçon né pendant une mission vers Mars est élevé par les Martiens. Ramené adulte sur la Terre, il découvre les humains et fonde sa propre religion. Le titre anglais, Stranger in a Strange Land, vient de la Bible.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/En_terre_%C3%A9trang%C3%A8re_(roman)"
   ],
   "texte": "Un garçon né pendant une mission vers Mars est élevé par les Martiens. Ramené adulte sur la Terre, il découvre les humains et fonde sa propre religion. Le titre anglais, Stranger in a Strange Land, vient de la Bible."
  },
  "dejavu": {
   "titre": "Le déjà-vu",
   "genre": "Sciences",
   "info": "Phénomène de la mémoire",
   "mini": "L’impression d’avoir déjà vécu ce qui est en train d’arriver. Beaucoup de gens la ressentent un jour. On ne sait pas vraiment pourquoi. Une idée : le cerveau se trompe et prend une chose nouvelle pour un souvenir.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/D%C3%A9j%C3%A0-vu"
   ],
   "texte": "L’impression d’avoir déjà vécu ce qui est en train d’arriver. Beaucoup de gens la ressentent un jour. On ne sait pas vraiment pourquoi. Une idée : le cerveau se trompe et prend une chose nouvelle pour un souvenir."
  },
  "alexandre": {
   "titre": "Alexandre le Grand",
   "genre": "Personnes",
   "info": "Roi de Macédoine · 356-323 avant J.-C.",
   "mini": "Roi à vingt ans, il part du nord de la Grèce et conquiert en dix ans environ l’immense Empire perse, de l’Égypte jusqu’aux portes de l’Inde. Il meurt à Babylone à 32 ans, sans doute de maladie.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Alexandre_le_Grand"
   ],
   "texte": "Roi à vingt ans, il part du nord de la Grèce et conquiert en dix ans environ l’immense Empire perse, de l’Égypte jusqu’aux portes de l’Inde. Il meurt à Babylone à 32 ans, sans doute de maladie."
  },
  "philippe2": {
   "titre": "Philippe II de Macédoine",
   "genre": "Personnes",
   "info": "Père d’Alexandre le Grand",
   "mini": "Le roi qui a fait de la Macédoine, au nord de la Grèce, une grande puissance. Il meurt assassiné, et son fils Alexandre prend sa place.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Philippe_II_(roi_de_Mac%C3%A9doine)"
   ],
   "texte": "Le roi qui a fait de la Macédoine, au nord de la Grèce, une grande puissance. Il meurt assassiné, et son fils Alexandre prend sa place."
  },
  "darius3": {
   "titre": "Darius III",
   "genre": "Personnes",
   "info": "Dernier grand roi de Perse",
   "mini": "Il règne sur l’Empire perse quand Alexandre l’attaque. Battu deux fois, il s’enfuit les deux fois. Il finit assassiné par ses propres hommes.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Darius_III"
   ],
   "texte": "Il règne sur l’Empire perse quand Alexandre l’attaque. Battu deux fois, il s’enfuit les deux fois. Il finit assassiné par ses propres hommes."
  },
  "gaugameles": {
   "titre": "La bataille de Gaugamèles",
   "genre": "Événements",
   "info": "Irak actuel · 331 avant J.-C.",
   "mini": "La grande victoire d’Alexandre sur Darius III, contre une armée bien plus nombreuse que la sienne. Elle met fin à la puissance des Perses. On l’appelle aussi bataille d’Arbèles, du nom d’une ville située à une centaine de kilomètres, où Darius s’est enfui.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Bataille_de_Gaugam%C3%A8les"
   ],
   "texte": "La grande victoire d’Alexandre sur Darius III, contre une armée bien plus nombreuse que la sienne. Elle met fin à la puissance des Perses. On l’appelle aussi bataille d’Arbèles, du nom d’une ville située à une centaine de kilomètres, où Darius s’est enfui."
  },
  "alexandrie": {
   "titre": "Alexandrie",
   "genre": "Lieux",
   "info": "Égypte",
   "mini": "Un grand port d’Égypte, fondé par Alexandre, qui lui a donné son nom. Après lui, la ville devient célèbre pour son phare, une des Sept Merveilles du monde, et pour son immense bibliothèque.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Alexandrie"
   ],
   "texte": "Un grand port d’Égypte, fondé par Alexandre, qui lui a donné son nom. Après lui, la ville devient célèbre pour son phare, une des Sept Merveilles du monde, et pour son immense bibliothèque."
  },
  "persepolis": {
   "titre": "Persépolis",
   "genre": "Lieux",
   "info": "Iran",
   "mini": "La cité royale des Perses, avec ses palais et ses portes gardées par d’immenses taureaux de pierre. Alexandre la prend, puis y met le feu. Ses ruines se visitent encore.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/Pers%C3%A9polis"
   ],
   "texte": "La cité royale des Perses, avec ses palais et ses portes gardées par d’immenses taureaux de pierre. Alexandre la prend, puis y met le feu. Ses ruines se visitent encore."
  },
  "noeudgordien": {
   "titre": "Le nœud gordien",
   "genre": "Croyances",
   "info": "Légende antique",
   "mini": "Un nœud impossible à défaire fermait l’attelage du char de Gordios, le père du roi Midas. On disait que celui qui le déferait serait maître de l’Asie. Alexandre l’aurait tranché d’un coup d’épée. Depuis, « trancher le nœud gordien » veut dire régler un problème d’un coup.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/N%C5%93ud_gordien"
   ],
   "texte": "Un nœud impossible à défaire fermait l’attelage du char de Gordios, le père du roi Midas. On disait que celui qui le déferait serait maître de l’Asie. Alexandre l’aurait tranché d’un coup d’épée. Depuis, « trancher le nœud gordien » veut dire régler un problème d’un coup."
  }
 },
 "elements": {
  "pro": {
   "nom": "Prospero",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Duc déchu et magicien",
   "reference": "tempete",
   "mini": "Le personnage principal. Duc de Milan, il préférait ses livres au pouvoir, et son frère lui a volé sa place. Exilé sur une île avec sa fille, il y est devenu un puissant magicien."
  },
  "mir": {
   "nom": "Miranda",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Fille de Prospero",
   "reference": "tempete",
   "mini": "La fille de Prospero. Arrivée sur l’île toute petite, elle n’a presque aucun souvenir de sa vie d’avant. Elle tombe amoureuse de Ferdinand, le fils du roi de Naples, dès qu’elle le voit."
  },
  "fer": {
   "nom": "Ferdinand",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Prince naufragé",
   "reference": "tempete",
   "mini": "Le fils du roi de Naples. Séparé des autres par le naufrage, il croit son père noyé. Une musique magique le guide jusqu’à Miranda, et c’est le coup de foudre."
  },
  "ari": {
   "nom": "Ariel",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Esprit de l’air",
   "reference": "tempete",
   "mini": "Un esprit que Prospero a délivré d’un arbre, mais qu’il garde à son service. C’est lui qui déclenche la tempête et crée les illusions. Il réclame sa liberté."
  },
  "cal": {
   "nom": "Caliban",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Habitant de l’île, asservi",
   "reference": "tempete",
   "mini": "Il vivait sur l’île avant Prospero, qui en a fait son esclave après qu’il a tenté de violer sa fille Miranda. Il soutient que l’île est à lui et complote pour la reprendre."
  },
  "ant": {
   "nom": "Antonio",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Frère de Prospero, le traître",
   "reference": "tempete",
   "mini": "Le traître. Il a volé le duché de Milan à son frère Prospero, puis l’a fait abandonner en mer avec la petite Miranda, sa propre nièce. Il est à bord du navire pris dans la tempête."
  },
  "gon": {
   "nom": "Gonzalo",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Vieux conseiller loyal",
   "reference": "tempete",
   "mini": "Le vieux conseiller du roi de Naples. Chargé d’exiler Prospero, il lui a donné en cachette de l’eau, des vivres et ses précieux livres. Il lui a sauvé la vie."
  },
  "tri": {
   "nom": "Trinculo et Stephano",
   "type": "personnages",
   "groupe": "Personnages",
   "role": "Bouffon et sommelier",
   "reference": "tempete",
   "mini": "Deux domestiques rescapés du naufrage et vite ivres. Caliban prend Stephano pour un dieu à cause de son vin et lui propose de tuer Prospero. C’est le duo comique de la pièce."
  },
  "ile": {
   "nom": "L’île enchantée",
   "type": "lieu",
   "groupe": "Lieu",
   "role": "Où se passe presque toute la pièce",
   "reference": "tempete",
   "mini": "Une île sans nom, quelque part en Méditerranée. Prospero y règne, Caliban la réclame et des esprits l’habitent. On y entend des musiques dont on ne voit pas la source."
  },
  "tem": {
   "nom": "La tempête",
   "type": "événement",
   "groupe": "Événement",
   "role": "Le naufrage du début",
   "reference": "tempete",
   "mini": "La première scène de la pièce. Prospero soulève un orage magique contre le navire de ses ennemis. Tout le monde croit mourir, mais personne n’est blessé."
  },
  "par": {
   "nom": "Vengeance et pardon",
   "type": "thème",
   "groupe": "Thèmes",
   "role": "Le choix de Prospero",
   "reference": "tempete",
   "mini": "La grande question de la pièce : que faire quand on tient enfin ceux qui nous ont trahis ? Prospero prépare sa revanche, puis choisit le pardon."
  },
  "liv": {
   "nom": "Livres et magie",
   "type": "thème",
   "groupe": "Thèmes",
   "role": "Le pouvoir de Prospero",
   "reference": "tempete",
   "mini": "Prospero tire sa magie de ses livres. Ils lui ont coûté son duché, puis lui ont donné le pouvoir sur l’île."
  },
  "mer": {
   "nom": "La mer",
   "type": "thème",
   "groupe": "Thèmes",
   "role": "De la colère au calme",
   "reference": "tempete",
   "mini": "Dans la pièce, elle emporte Prospero en exil, fait échouer ses ennemis, puis se calme. Angra en a fait le centre de l’album : « aqua » veut dire « eau » en latin."
  },
  "psa": {
   "nom": "Le psaume 77",
   "type": "texte biblique",
   "groupe": "Texte biblique",
   "role": "Le texte biblique de l’ouverture",
   "reference": "psaume77"
  },
  "fusillade": {
   "nom": "Le Bloody Sunday de Derry",
   "type": "événement",
   "groupe": "Événement",
   "role": "30 janvier 1972",
   "reference": "bloodysunday"
  },
  "marcantoine": {
   "nom": "Marc Antoine",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "L’ami fidèle de César",
   "reference": "cesar",
   "mini": "L’ami fidèle de Jules César, dans la pièce de Shakespeare. Il promet de ne pas accuser les assassins, puis son discours plein d’ironie soulève Rome contre eux."
  },
  "jaques": {
   "nom": "Jaques",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Un seigneur mélancolique",
   "reference": "commeilvousplaira",
   "mini": "Un personnage mélancolique de Shakespeare, qui observe les autres sans se mêler à eux. Dans une tirade célèbre, il compare la vie à une pièce de théâtre en sept âges."
  },
  "amants": {
   "nom": "Roméo et Juliette",
   "type": "personnages",
   "groupe": "Personnages",
   "role": "Les amants maudits",
   "reference": "romeo"
  },
  "psaume40": {
   "nom": "Le psaume 40",
   "type": "texte biblique",
   "groupe": "Texte biblique",
   "role": "Un chant de délivrance",
   "reference": "psaume40"
  },
  "paques": {
   "nom": "Le dimanche de Pâques",
   "type": "récit biblique",
   "groupe": "Texte biblique",
   "role": "La résurrection de Jésus",
   "reference": "paques"
  },
  "wss": {
   "nom": "West Side Story",
   "type": "comédie musicale",
   "groupe": "Comédie musicale",
   "role": "Roméo et Juliette à New York",
   "reference": "westsidestory"
  },
  "solidarnosc": {
   "nom": "Solidarność",
   "type": "événement",
   "groupe": "Événement",
   "role": "La Pologne se soulève contre le régime",
   "reference": "solidarnosc"
  },
  "attica": {
   "nom": "La mutinerie de la prison d’Attica",
   "type": "événement",
   "groupe": "Événement",
   "role": "Une révolte de prisonniers, 43 morts",
   "reference": "attica"
  },
  "soldiergirls": {
   "nom": "Soldier Girls",
   "type": "film",
   "groupe": "Film",
   "role": "Des recrues américaines à l’entraînement",
   "reference": "soldiergirls"
  },
  "isaie40": {
   "nom": "Isaïe 40",
   "type": "texte biblique",
   "groupe": "Texte biblique",
   "role": "Courir sans se lasser, comme des aigles",
   "reference": "isaie40"
  },
  "tomsawyer": {
   "nom": "Tom Sawyer",
   "type": "personnage de roman",
   "groupe": "Roman ou nouvelle",
   "role": "Le garçon libre et rebelle de Mark Twain",
   "reference": "tomsawyer"
  },
  "nicemorning": {
   "nom": "A Nice Morning Drive",
   "type": "nouvelle",
   "groupe": "Roman ou nouvelle",
   "role": "Une course-poursuite dans un futur trop prudent",
   "reference": "nicemorning"
  },
  "usa": {
   "nom": "« The Camera Eye » (trilogie U.S.A.)",
   "type": "passages d’un roman",
   "groupe": "Roman ou nouvelle",
   "role": "Regarder une ville comme une caméra",
   "reference": "usa"
  },
  "septiemefils": {
   "nom": "Le Septième Fils",
   "type": "roman",
   "groupe": "Roman ou nouvelle",
   "role": "L’enfant aux pouvoirs surnaturels",
   "reference": "septiemefils"
  },
  "moonchild": {
   "nom": "Moonchild",
   "type": "roman",
   "groupe": "Roman ou nouvelle",
   "role": "Une guerre de magiciens pour un enfant",
   "reference": "moonchild"
  },
  "carousel": {
   "nom": "Carousel",
   "type": "comédie musicale",
   "groupe": "Comédie musicale",
   "role": "Un amour né dans une fête foraine",
   "reference": "carousel"
  },
  "yyz": {
   "nom": "L’aéroport de Toronto (YYZ)",
   "type": "lieu",
   "groupe": "Lieu",
   "role": "Trois lettres en morse",
   "reference": "yyz"
  },
  "spanishcity": {
   "nom": "Spanish City",
   "type": "lieu",
   "groupe": "Lieu",
   "role": "La fête foraine de l’enfance de Knopfler",
   "reference": "spanishcity"
  },
  "connolly": {
   "nom": "James Connolly",
   "type": "personne",
   "groupe": "Personne",
   "role": "« L’esclave de l’esclave »",
   "reference": "connolly"
  },
  "sinclair": {
   "nom": "John Sinclair",
   "type": "personne",
   "groupe": "Personne",
   "role": "Dix ans de prison pour deux joints",
   "reference": "sinclair"
  },
  "davis": {
   "nom": "Angela Davis",
   "type": "personne",
   "groupe": "Personne",
   "role": "La militante emprisonnée puis acquittée",
   "reference": "davis"
  },
  "watertalk": {
   "nom": "Water Talk",
   "type": "poème",
   "groupe": "Poème",
   "role": "Nous sommes tous de l’eau",
   "reference": "watertalk"
  },
  "stokes": {
   "nom": "Doris Stokes",
   "type": "personne",
   "groupe": "Personne",
   "role": "La médium morte en 1987",
   "reference": "stokes"
  },
  "hlbresil": {
   "nom": "L’arrivée des Portugais au Brésil",
   "type": "événement",
   "groupe": "Événement",
   "role": "Avril 1500",
   "reference": "bresil1500"
  },
  "hlmarins": {
   "nom": "Les marins disparus",
   "type": "thème historique",
   "groupe": "Thème",
   "role": "Ceux qui ne sont pas revenus",
   "reference": "navigations",
   "mini": "Aux 15e et 16e siècles, beaucoup de marins ne revenaient pas. En 1500, le Portugais Cabral part pour l’Inde avec treize navires. Un disparaît dès le début, et quatre coulent dans une tempête après l’escale au Brésil."
  },
  "hlnavig": {
   "nom": "Les grandes navigations",
   "type": "époque",
   "groupe": "Thème",
   "role": "Quitter la terre pour l’océan",
   "reference": "navigations"
  },
  "hlrenais": {
   "nom": "La Renaissance",
   "type": "époque",
   "groupe": "Époque",
   "role": "Une époque qui se termine",
   "reference": "renaissance"
  },
  "hlreve": {
   "nom": "Le rêve de l’extraterrestre",
   "type": "rêve du parolier",
   "groupe": "Musique",
   "role": "À l’origine de Z.I.T.O. et d’ØMNI",
   "reference": "omni",
   "mini": "Pendant la préparation de Holy Land, le guitariste Rafael Bittencourt rêve qu’un extraterrestre emmène le groupe en balade et lui parle de l’esprit humain. Plus de vingt ans après, ce rêve inspire aussi l’album ØMNI."
  },
  "hlzito18": {
   "nom": "La version de 2018",
   "type": "nouvel enregistrement",
   "groupe": "Musique",
   "role": "Avec Fabio Lione au chant",
   "reference": "omni",
   "mini": "Angra a réenregistré Z.I.T.O. pour son album ØMNI, sorti en 2018. On l’entend en bonus sur certaines éditions, avec l’Italien Fabio Lione au chant."
  },
  "hlcrux": {
   "nom": "« O Crux ave » de Palestrina",
   "type": "chant sacré",
   "groupe": "Musique",
   "role": "Une prière ancienne, mise en musique au 16e siècle",
   "reference": "cruxave",
   "mini": "« Salut, ô Croix » : un couplet en latin ajouté au Moyen Âge à un très vieux chant d’église. Au 16e siècle, l’Italien Palestrina lui a donné une nouvelle musique pour chœur."
  },
  "hliemanja": {
   "nom": "Iemanjá",
   "type": "divinité",
   "groupe": "Divinité",
   "role": "Reine de la mer",
   "reference": "iemanja"
  },
  "hlbebe": {
   "nom": "« Bebê » de Hermeto Pascoal",
   "type": "instrumental",
   "groupe": "Musique",
   "role": "Le solo de flûte",
   "reference": "bebe"
  },
  "hlonde": {
   "nom": "Les tambours d’Ondekoza",
   "type": "tambours japonais",
   "groupe": "Musique",
   "role": "Des taiko dans un album brésilien",
   "reference": "ondekoza"
  },
  "hlpaje": {
   "nom": "Le chaman, ou pajé",
   "type": "rôle spirituel",
   "groupe": "Croyance",
   "role": "Celui qui parle avec les esprits",
   "reference": "paje"
  },
  "hlnorte": {
   "nom": "Música Popular do Norte n° 4",
   "type": "disque",
   "groupe": "Musique",
   "role": "Des voix et des sons enregistrés",
   "reference": "musiquenorte"
  },
  "hllucifer": {
   "nom": "Lucifer",
   "type": "figure religieuse",
   "groupe": "Croyance",
   "role": "« Porteur de lumière », puis nom du diable",
   "reference": "lucifer"
  },
  "tscri": {
   "nom": "« Dieu le veut »",
   "type": "cri des croisés",
   "groupe": "Événement",
   "role": "Le cri de la première croisade",
   "reference": "dieuleveut"
  },
  "tssalve": {
   "nom": "« Salve ara »",
   "type": "chant sacré",
   "groupe": "Musique",
   "role": "Un couplet en latin du 6e siècle",
   "reference": "cruxave",
   "mini": "« Salut, autel » : un couplet en latin d’un chant d’église du 6e siècle sur la croix de Jésus. Il a longtemps été remplacé par d’autres."
  },
  "tsordre": {
   "nom": "L’ordre du Temple",
   "type": "ordre de chevaliers",
   "groupe": "Événement",
   "role": "Le héros en ferait partie",
   "reference": "templiers"
  },
  "tsjer": {
   "nom": "La prise de Jérusalem",
   "type": "événement",
   "groupe": "Événement",
   "role": "Juillet 1099",
   "reference": "jerusalem1099"
  },
  "tsapo": {
   "nom": "L’Apocalypse",
   "type": "livre de la Bible",
   "groupe": "Texte",
   "role": "« Revelation » en anglais",
   "reference": "apocalypse"
  },
  "tsxer": {
   "nom": "Xérigordon",
   "type": "bataille",
   "groupe": "Événement",
   "role": "Là où le héros est blessé",
   "reference": "xerigordon"
  },
  "tsmer": {
   "nom": "Les manuscrits de la mer Morte",
   "type": "textes anciens",
   "groupe": "Texte",
   "role": "Cachés dans des grottes",
   "reference": "mermorte"
  },
  "tsecc": {
   "nom": "L’Ecclésiaste",
   "type": "livre de la Bible",
   "groupe": "Texte",
   "role": "Tout est vanité",
   "reference": "ecclesiaste"
  },
  "tsgraal": {
   "nom": "Le Graal",
   "type": "objet de légende",
   "groupe": "Légende",
   "role": "Ce que cherche le héros",
   "reference": "graal"
  },
  "tssalomon": {
   "nom": "Le Temple de Salomon",
   "type": "lieu",
   "groupe": "Lieu",
   "role": "Des ruines pleines de secrets",
   "reference": "salomon"
  },
  "tstempliers": {
   "nom": "Les neuf chevaliers",
   "type": "ordre de chevaliers",
   "groupe": "Événement",
   "role": "Ils gardent les ruines du Temple",
   "reference": "templiers",
   "mini": "Selon les récits anciens, l’ordre des Templiers aurait commencé vers 1119 avec environ neuf chevaliers. Ils promettaient de protéger les pèlerins sur les routes de Jérusalem."
  },
  "tsange": {
   "nom": "L’Ange de la mort",
   "type": "figure religieuse",
   "groupe": "Croyance",
   "role": "Celui qui vient chercher les mourants",
   "reference": "angedelamort"
  },
  "tsetoile": {
   "nom": "L’étoile du matin",
   "type": "étoile",
   "groupe": "Croyance",
   "role": "Le signe annoncé au héros",
   "reference": "lucifer",
   "mini": "Le nom donné à la planète Vénus quand elle brille avant le lever du soleil. En latin, on l’appelait « lucifer », « porteur de lumière », bien avant que ce soit un nom du diable."
  },
  "tsserpent": {
   "nom": "Le serpent qui se mord la queue",
   "type": "symbole",
   "groupe": "Croyance",
   "role": "La fin est un début",
   "reference": "ouroboros"
  },
  "acinach": {
   "nom": "La Symphonie inachevée",
   "type": "musique classique",
   "groupe": "Musique",
   "role": "De Franz Schubert",
   "reference": "inachevee"
  },
  "acfaim": {
   "nom": "La faim au Brésil",
   "type": "thème social",
   "groupe": "Événement",
   "role": "L’enfant derrière les anges",
   "reference": "faimbresil"
  },
  "accap": {
   "nom": "Le Caprice nº 24",
   "type": "musique classique",
   "groupe": "Musique",
   "role": "De Niccolò Paganini",
   "reference": "caprice24"
  },
  "acjug": {
   "nom": "Le Jugement dernier",
   "type": "croyance",
   "groupe": "Croyance",
   "role": "Le jour où tout se paie",
   "reference": "jugementdernier"
  },
  "acasa": {
   "nom": "« Asa Branca »",
   "type": "chanson brésilienne",
   "groupe": "Musique",
   "role": "De Luiz Gonzaga et Humberto Teixeira",
   "reference": "asabranca"
  },
  "ackate": {
   "nom": "« Wuthering Heights » de Kate Bush",
   "type": "chanson originale",
   "groupe": "Musique",
   "role": "La version d’origine",
   "reference": "katebush"
  },
  "achur": {
   "nom": "Les Hauts de Hurlevent",
   "type": "roman",
   "groupe": "Livre",
   "role": "D’Emily Brontë",
   "reference": "hurlevent"
  },
  "achiv": {
   "nom": "L’Hiver",
   "type": "musique classique",
   "groupe": "Musique",
   "role": "D’Antonio Vivaldi",
   "reference": "hiver"
  },
  "acvar": {
   "nom": "Les Variations sérieuses",
   "type": "musique classique",
   "groupe": "Musique",
   "role": "De Felix Mendelssohn",
   "reference": "variationsserieuses"
  },
  "fcescl": {
   "nom": "L’esclavage au Brésil",
   "type": "événement",
   "groupe": "Événement",
   "role": "Les rois de l’esclavage",
   "reference": "esclavagebresil"
  },
  "fcpain": {
   "nom": "« Painkiller » de Judas Priest",
   "type": "chanson originale",
   "groupe": "Musique",
   "role": "La version d’origine",
   "reference": "painkiller"
  },
  "fcarma": {
   "nom": "Armageddon",
   "type": "lieu de la Bible",
   "groupe": "Lieu",
   "role": "La dernière bataille",
   "reference": "apocalypse",
   "mini": "Dans l’Apocalypse, le dernier livre de la Bible, c’est le lieu où les rois de la terre se rassemblent pour la dernière bataille."
  },
  "fcchain": {
   "nom": "« Chain of Fools »",
   "type": "chanson",
   "groupe": "Musique",
   "role": "D’Aretha Franklin",
   "reference": "chainoffools"
  },
  "fchymne": {
   "nom": "L’hymne national du Brésil",
   "type": "musique",
   "groupe": "Musique",
   "role": "De Francisco Manuel da Silva",
   "reference": "hymnebresil"
  },
  "fwbon": {
   "nom": "Le « bon combat »",
   "type": "expression de la Bible",
   "groupe": "Croyance",
   "role": "Se battre pour une cause juste",
   "reference": "boncombat"
  },
  "fwse": {
   "nom": "La cathédrale de Lisbonne",
   "type": "lieu",
   "groupe": "Lieu",
   "role": "Là où tout a commencé",
   "reference": "selisbonne"
  },
  "fwfado": {
   "nom": "Le fado",
   "type": "musique portugaise",
   "groupe": "Musique",
   "role": "L’air du début",
   "reference": "fado"
  },
  "fwica": {
   "nom": "Icare",
   "type": "personnage de la mythologie grecque",
   "groupe": "Personnage",
   "role": "Les ailes brûlées",
   "reference": "icare"
  },
  "fwfoi": {
   "nom": "« Flight of Icarus » d’Iron Maiden",
   "type": "chanson",
   "groupe": "Musique",
   "role": "Le groupe salué",
   "reference": "flightoficarus"
  },
  "fwgla": {
   "nom": "Les gladiateurs",
   "type": "Rome antique",
   "groupe": "Époque",
   "role": "Le sang comme spectacle",
   "reference": "gladiateurs"
  },
  "fwfeu": {
   "nom": "Les feux d’artifice",
   "type": "invention",
   "groupe": "Objet",
   "role": "Le ciel du Nouvel An",
   "reference": "feuartifice"
  },
  "fwlum": {
   "nom": "La vitesse de la lumière",
   "type": "science",
   "groupe": "Science",
   "role": "La course de la pensée",
   "reference": "vitesselumiere"
  },
  "fwphi": {
   "nom": "L’alchimie",
   "type": "ancienne science",
   "groupe": "Croyance",
   "role": "Fabriquer de l’or",
   "reference": "alchimie"
  },
  "reex": {
   "nom": "Gloria in excelsis Deo",
   "type": "prière en latin",
   "groupe": "Croyance",
   "role": "Les deux mots du titre",
   "reference": "gloria"
  },
  "rephe": {
   "nom": "Le phénix",
   "type": "oiseau mythologique",
   "groupe": "Personnage",
   "role": "Renaître de ses cendres",
   "reference": "phenix"
  },
  "rean": {
   "nom": "Le passage à l’an 2000",
   "type": "événement",
   "groupe": "Événement",
   "role": "La fin d’un siècle",
   "reference": "an2000"
  },
  "replu": {
   "nom": "Les pluies acides",
   "type": "pollution",
   "groupe": "Science",
   "role": "La pluie qui brûle",
   "reference": "pluieacide"
  },
  "resanc": {
   "nom": "Le Sanctus",
   "type": "prière en latin",
   "groupe": "Croyance",
   "role": "Le chœur du début",
   "reference": "sanctus"
  },
  "remar": {
   "nom": "Le maracatu",
   "type": "musique et danse du Brésil",
   "groupe": "Musique",
   "role": "Le chant du début",
   "reference": "maracatu"
  },
  "retup": {
   "nom": "Tupã",
   "type": "croyance des peuples tupi et guarani",
   "groupe": "Croyance",
   "role": "Le nom répété dans l’intro",
   "reference": "tupa"
  },
  "repat": {
   "nom": "Le Notre Père",
   "type": "prière chrétienne",
   "groupe": "Croyance",
   "role": "La prière détournée",
   "reference": "notrepere"
  },
  "repar": {
   "nom": "« Pardonne-leur, car ils ne savent pas ce qu’ils font »",
   "type": "parole de Jésus dans la Bible",
   "groupe": "Croyance",
   "role": "L’excuse des guerriers",
   "reference": "pardonneleur"
  },
  "repdm": {
   "nom": "La peine de mort",
   "type": "condamnation",
   "groupe": "Événement",
   "role": "Un condamné attend son heure",
   "reference": "peinedemort"
  },
  "rejug": {
   "nom": "Le Jugement dernier",
   "type": "croyance religieuse",
   "groupe": "Croyance",
   "role": "Le jour du titre",
   "reference": "jugementdernier"
  },
  "remat": {
   "nom": "Le départ d’Andre Matos",
   "type": "événement",
   "groupe": "Événement",
   "role": "Un départ raconté en images",
   "reference": "departmatos"
  },
  "recho": {
   "nom": "Le Prélude nº 20 de Chopin",
   "type": "pièce pour piano",
   "groupe": "Musique",
   "role": "La mélodie de la chanson",
   "reference": "chopin20"
  },
  "hpbai": {
   "nom": "Le baião",
   "type": "musique du Brésil",
   "groupe": "Musique",
   "role": "Le rythme de la chanson",
   "reference": "baiao"
  },
  "hpcar": {
   "nom": "Le carcará",
   "type": "oiseau de proie du Brésil",
   "groupe": "Objet",
   "role": "L’oiseau qui chasse",
   "reference": "carcara"
  },
  "hppro": {
   "nom": "« Un jour pour la proie, un jour pour le chasseur »",
   "type": "proverbe en portugais",
   "groupe": "Croyance",
   "role": "L’idée derrière le titre",
   "reference": "provchasse"
  },
  "hpchr": {
   "nom": "Jésus-Christ",
   "type": "personnage de la Bible",
   "groupe": "Personnage",
   "role": "Le regard du titre",
   "reference": "christ"
  },
  "hpmam": {
   "nom": "« Mama » de Genesis",
   "type": "chanson",
   "groupe": "Musique",
   "role": "L’original",
   "reference": "mamagenesis"
  },
  "hpniv": {
   "nom": "The Moon’s a Balloon",
   "type": "livre de souvenirs",
   "groupe": "Livre",
   "role": "L’histoire derrière l’original",
   "reference": "niven"
  },
  "hpmsg": {
   "nom": "« The Message »",
   "type": "rap",
   "groupe": "Musique",
   "role": "D’où vient le rire",
   "reference": "themessage"
  },
  "aculiv": {
   "nom": "Aurora consurgens",
   "type": "livre d’alchimie",
   "groupe": "Livre",
   "role": "Le titre de l’album",
   "reference": "auroralivre"
  },
  "acujung": {
   "nom": "Carl Jung",
   "type": "psychiatre suisse",
   "groupe": "Personnage",
   "role": "Celui qui a fait connaître le livre",
   "reference": "jung"
  },
  "acupsy": {
   "nom": "Les troubles psychiques",
   "type": "maladies",
   "groupe": "Science",
   "role": "Le thème de l’album",
   "reference": "troublesmentaux"
  },
  "acuber": {
   "nom": "Le berimbau",
   "type": "instrument du Brésil",
   "groupe": "Musique",
   "role": "Le son du début",
   "reference": "berimbau"
  },
  "acusab": {
   "nom": "Le marchand de sable",
   "type": "personnage du folklore",
   "groupe": "Personnage",
   "role": "Le maître des rêves",
   "reference": "marchandsable"
  },
  "acupon": {
   "nom": "Marcos Pontes",
   "type": "astronaute",
   "groupe": "Personnage",
   "role": "L’homme qui regarde la Terre",
   "reference": "marcospontes"
  },
  "acubil": {
   "nom": "La Bille bleue",
   "type": "photo de la Terre",
   "groupe": "Science",
   "role": "La Terre vue de loin",
   "reference": "billebleue"
  },
  "sgpol": {
   "nom": "« Synchronicity II » de The Police",
   "type": "chanson",
   "groupe": "Musique",
   "role": "La chanson d’origine",
   "reference": "policesync"
  },
  "sgsyn": {
   "nom": "La synchronicité",
   "type": "idée de Carl Jung",
   "groupe": "Croyance",
   "role": "Le sens du titre",
   "reference": "synchronicite"
  },
  "sgnes": {
   "nom": "Le monstre du loch Ness",
   "type": "créature de légende",
   "groupe": "Croyance",
   "role": "Le monstre du lac",
   "reference": "lochness"
  },
  "sgagn": {
   "nom": "Agnus Dei",
   "type": "prière en latin",
   "groupe": "Croyance",
   "role": "Le chœur du début",
   "reference": "agnusdei"
  },
  "sghem": {
   "nom": "Les hémisphères du cerveau",
   "type": "science",
   "groupe": "Science",
   "role": "La bataille dans sa tête",
   "reference": "hemispheres"
  },
  "sgsol": {
   "nom": "Le soleil de minuit",
   "type": "phénomène naturel",
   "groupe": "Science",
   "role": "La nuit suédoise",
   "reference": "soleilminuit"
  },
  "sgata": {
   "nom": "L’atabaque",
   "type": "tambour du Brésil",
   "groupe": "Musique",
   "role": "Le son du début",
   "reference": "atabaque"
  },
  "omcav": {
   "nom": "La caverne de Platon",
   "type": "récit d’un philosophe",
   "groupe": "Texte",
   "role": "L’homme des cavernes qui s’éveille",
   "reference": "caverne"
  },
  "ombig": {
   "nom": "Le Big Bang",
   "type": "début de l’Univers",
   "groupe": "Science",
   "role": "Entre le tout et le rien",
   "reference": "bigbang"
  },
  "omveu": {
   "nom": "La veuve noire",
   "type": "araignée",
   "groupe": "Science",
   "role": "L’image des réseaux sociaux",
   "reference": "veuvenoire"
  },
  "omrus": {
   "nom": "Rush",
   "type": "groupe de rock",
   "groupe": "Musique",
   "role": "La basse et la batterie",
   "reference": "rush"
  },
  "ommat": {
   "nom": "La fin du monde selon Matthieu",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Les anges et la trompette",
   "reference": "matthieu24"
  },
  "omswa": {
   "nom": "Le sermon de Jimmy Swaggart",
   "type": "disque d’un pasteur",
   "groupe": "Croyance",
   "role": "La voix de la fin",
   "reference": "swaggart"
  },
  "ompie": {
   "nom": "La première pierre",
   "type": "histoire de la Bible",
   "groupe": "Texte",
   "role": "Le passage en portugais",
   "reference": "premierepierre"
  },
  "ompas": {
   "nom": "Le premier pas sur la Lune",
   "type": "événement",
   "groupe": "Événement",
   "role": "Le bond de géant",
   "reference": "pasdegeant"
  },
  "omneu": {
   "nom": "Les étoiles à neutrons",
   "type": "science",
   "groupe": "Science",
   "role": "L’explosion dans le ciel",
   "reference": "etoilesneutrons"
  },
  "omjer": {
   "nom": "Les murs de Jéricho",
   "type": "histoire de la Bible",
   "groupe": "Texte",
   "role": "Les trompettes et les murs",
   "reference": "jericho"
  },
  "cpvid": {
   "nom": "Vidas secas",
   "type": "roman brésilien",
   "groupe": "Livre",
   "role": "Presque le même titre",
   "reference": "vidassecas"
  },
  "cpmat": {
   "nom": "La mort d’Andre Matos",
   "type": "événement",
   "groupe": "Événement",
   "role": "Un des deuils derrière l’album",
   "reference": "mortmatos"
  },
  "cpcov": {
   "nom": "La pandémie de Covid-19 au Brésil",
   "type": "événement",
   "groupe": "Événement",
   "role": "Une douleur partagée",
   "reference": "covidbresil"
  },
  "cpgan": {
   "nom": "« Sois le changement que tu veux voir dans le monde »",
   "type": "phrase célèbre",
   "groupe": "Texte",
   "role": "L’idée du refrain",
   "reference": "soislechangement"
  },
  "richam": {
   "nom": "Le chamanisme",
   "type": "croyance",
   "groupe": "Croyance",
   "role": "L’idée de départ de l’album",
   "reference": "chamanisme"
  },
  "ripeup": {
   "nom": "Le premier peuplement de l’Amérique",
   "type": "préhistoire",
   "groupe": "Événement",
   "role": "Le voyage raconté",
   "reference": "peuplementamerique"
  },
  "riandi": {
   "nom": "La musique andine",
   "type": "style musical",
   "groupe": "Musique",
   "role": "L’introduction de la chanson",
   "reference": "musiqueandine"
  },
  "riwest": {
   "nom": "Le western spaghetti",
   "type": "genre de films",
   "groupe": "Film",
   "role": "L’inspiration de la musique",
   "reference": "westernspaghetti"
  },
  "ritcha": {
   "nom": "Tchaïkovski",
   "type": "compositeur",
   "groupe": "Musique",
   "role": "L’inspiration d’un passage",
   "reference": "tchaikovski"
  },
  "rifaus": {
   "nom": "Faust",
   "type": "pièce de théâtre",
   "groupe": "Livre",
   "role": "Une âme à prendre",
   "reference": "faust"
  },
  "riroue": {
   "nom": "La roue de la Fortune",
   "type": "symbole",
   "groupe": "Croyance",
   "role": "Nommée dans les paroles",
   "reference": "rouefortune"
  },
  "ridilr": {
   "nom": "Le dilruba",
   "type": "instrument",
   "groupe": "Musique",
   "role": "Joué sur le morceau",
   "reference": "dilruba"
  },
  "ricorn": {
   "nom": "La cornemuse écossaise",
   "type": "instrument",
   "groupe": "Musique",
   "role": "Jouée dans la chanson",
   "reference": "cornemuse"
  },
  "ridarb": {
   "nom": "La darbouka",
   "type": "instrument",
   "groupe": "Musique",
   "role": "Jouée dans la chanson",
   "reference": "darbouka"
  },
  "rnmore": {
   "nom": "« More » de The Sisters of Mercy",
   "type": "chanson",
   "groupe": "Musique",
   "role": "L’original",
   "reference": "moresisters"
  },
  "rnsita": {
   "nom": "Le sitar",
   "type": "instrument",
   "groupe": "Musique",
   "role": "Joué dans la chanson",
   "reference": "sitar"
  },
  "rnange": {
   "nom": "Les anges déchus",
   "type": "symbole",
   "groupe": "Croyance",
   "role": "Nommés dans les paroles",
   "reference": "angesdechus"
  },
  "rnpist": {
   "nom": "La Piste des larmes",
   "type": "événement",
   "groupe": "Histoire",
   "role": "Les mots du titre",
   "reference": "pistelarmes"
  },
  "rncour": {
   "nom": "La couronne d’épines",
   "type": "symbole",
   "groupe": "Croyance",
   "role": "Nommée dans les paroles",
   "reference": "couronneepines"
  },
  "imcham": {
   "nom": "Le chamanisme",
   "type": "croyance",
   "groupe": "Croyance",
   "role": "Le thème de plusieurs chansons",
   "reference": "chamanisme"
  },
  "imquic": {
   "nom": "Le quichua",
   "type": "langue",
   "groupe": "Culture",
   "role": "La langue du chaman",
   "reference": "quichua"
  },
  "imandi": {
   "nom": "La musique andine",
   "type": "style musical",
   "groupe": "Musique",
   "role": "Des instruments joués sur l’album",
   "reference": "musiqueandine"
  },
  "imcave": {
   "nom": "La caverne de Platon",
   "type": "récit d’un philosophe",
   "groupe": "Texte",
   "role": "Sortir de la grotte",
   "reference": "caverne"
  },
  "imozro": {
   "nom": "Le Magicien d’Oz",
   "type": "roman",
   "groupe": "Livre",
   "role": "La route de briques jaunes",
   "reference": "magicienoz"
  },
  "orcham": {
   "nom": "Le chamanisme",
   "type": "croyance",
   "groupe": "Croyance",
   "role": "Amagat devient chaman",
   "reference": "chamanisme"
  },
  "oramag": {
   "nom": "L’ämägyat",
   "type": "esprit protecteur",
   "groupe": "Croyance",
   "role": "Un mot très proche du nom d’Amagat",
   "reference": "amagyat"
  },
  "ornarc": {
   "nom": "Narcisse",
   "type": "personnage de la mythologie",
   "groupe": "Mythe",
   "role": "Amoureux de son propre reflet",
   "reference": "narcisse"
  },
  "ortwil": {
   "nom": "The Twilight Zone",
   "type": "série télé",
   "groupe": "Série",
   "role": "Un moment irréel",
   "reference": "twilightzone"
  },
  "orandi": {
   "nom": "La musique andine",
   "type": "style musical",
   "groupe": "Musique",
   "role": "Des instruments joués sur l’album",
   "reference": "musiqueandine"
  },
  "orcend": {
   "nom": "Le Livre de la prière commune",
   "type": "livre de prières",
   "groupe": "Texte",
   "role": "« Ashes to ashes »",
   "reference": "prierecommune"
  },
  "orchri": {
   "nom": "Jésus-Christ",
   "type": "personnage de la Bible",
   "groupe": "Croyance",
   "role": "Un messie",
   "reference": "christ"
  },
  "orsign": {
   "nom": "Signed, sealed and delivered",
   "type": "expression",
   "groupe": "Culture",
   "role": "Le titre de la chanson",
   "reference": "signedsealed"
  },
  "orkure": {
   "nom": "Kurenai",
   "type": "chanson",
   "groupe": "Musique",
   "role": "L’original de X Japan",
   "reference": "kurenai"
  },
  "samort": {
   "nom": "La mort d’Andre Matos",
   "type": "événement",
   "groupe": "Événement",
   "role": "Le deuil derrière l’album",
   "reference": "mortmatos"
  },
  "sadeui": {
   "nom": "Les étapes du deuil",
   "type": "théorie de psychologie",
   "groupe": "Idée",
   "role": "Le thème des paroles",
   "reference": "etapesdeuil"
  },
  "sacham": {
   "nom": "Le chamanisme",
   "type": "croyance",
   "groupe": "Croyance",
   "role": "Le chaman qui veille",
   "reference": "chamanisme"
  },
  "sacarr": {
   "nom": "« Carry On » d’Angra",
   "type": "chanson",
   "groupe": "Musique",
   "role": "Un titre glissé dans les paroles",
   "reference": "carryonangra"
  },
  "safair": {
   "nom": "« Fairy Tale » de Shaman",
   "type": "chanson",
   "groupe": "Musique",
   "role": "Un titre glissé dans les paroles",
   "reference": "fairytaleshaman"
  },
  "saboot": {
   "nom": "Die with your boots on",
   "type": "expression",
   "groupe": "Culture",
   "role": "Une expression dans les paroles",
   "reference": "bootson"
  },
  "saresc": {
   "nom": "« Rescue » d’Andre Matos",
   "type": "chanson",
   "groupe": "Musique",
   "role": "Le même mot dans le titre",
   "reference": "rescuematos"
  },
  "wfcham": {
   "nom": "Le chamanisme",
   "type": "croyance",
   "groupe": "Croyance",
   "role": "Le chaman qui vient sauver",
   "reference": "chamanisme"
  },
  "wfheur": {
   "nom": "« Ils vécurent heureux pour toujours »",
   "type": "formule de conte",
   "groupe": "Culture",
   "role": "L’idée derrière le titre",
   "reference": "heureuxtoujours"
  },
  "wfritu": {
   "nom": "« Ritual » de Shaman",
   "type": "album",
   "groupe": "Musique",
   "role": "L’album d’où vient le père du chaman",
   "reference": "ritualshaman"
  },
  "wfshaw": {
   "nom": "Les Shawãdawa",
   "type": "peuple autochtone",
   "groupe": "Culture",
   "role": "Le peuple du chaman invité",
   "reference": "shawadawa"
  },
  "avproc": {
   "nom": "Les procès de sorcières",
   "type": "événement",
   "groupe": "Événement",
   "role": "La vraie histoire derrière l’album",
   "reference": "processorcieres"
  },
  "avdomi": {
   "nom": "Les dominicains",
   "type": "ordre religieux",
   "groupe": "Croyance",
   "role": "L’ordre religieux de Gabriel",
   "reference": "dominicains"
  },
  "avdrui": {
   "nom": "Les druides",
   "type": "prêtres celtes",
   "groupe": "Croyance",
   "role": "Lugaid, le druide",
   "reference": "druides"
  },
  "avluci": {
   "nom": "Lucifer",
   "type": "figure religieuse",
   "groupe": "Croyance",
   "role": "La tentation de Gabriel",
   "reference": "lucifer"
  },
  "avmall": {
   "nom": "Malleus Maleficarum",
   "type": "livre",
   "groupe": "Texte",
   "role": "Le manuel des chasseurs de sorcières",
   "reference": "malleus"
  },
  "avking": {
   "nom": "« The Kingdom » d’Edguy",
   "type": "chanson",
   "groupe": "Musique",
   "role": "La scène vient de là",
   "reference": "kingdomedguy"
  },
  "avhade": {
   "nom": "Hadès",
   "type": "mythologie",
   "groupe": "Croyance",
   "role": "Aller jusqu’en enfer",
   "reference": "hades"
  },
  "avbick": {
   "nom": "Johann Adam von Bicken",
   "type": "personnage historique",
   "groupe": "Personne",
   "role": "L’évêque de l’histoire",
   "reference": "bicken"
  },
  "avclem": {
   "nom": "Le pape Clément VIII",
   "type": "personnage historique",
   "groupe": "Personne",
   "role": "Le pape de l’histoire",
   "reference": "clement8"
  },
  "avscea": {
   "nom": "Le livre aux sept sceaux",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Le modèle des sept parties du sceau",
   "reference": "apocalypse",
   "mini": "Dans l’Apocalypse, le dernier livre de la Bible, Dieu tient un livre fermé par sept sceaux. Seul l’Agneau, qui représente Jésus, peut les ouvrir. Leur ouverture déclenche une série de catastrophes."
  },
  "avsept": {
   "nom": "L’Agneau aux sept yeux",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Une image de la fin du monde",
   "reference": "apocalypse",
   "mini": "Dans l’Apocalypse, le dernier livre de la Bible, l’Agneau a sept yeux. Il représente Jésus, sacrifié pour sauver les humains."
  },
  "avcata": {
   "nom": "Les catacombes de Rome",
   "type": "cimetières souterrains",
   "groupe": "Lieu",
   "role": "Le passage secret du pape",
   "reference": "catacombes"
  },
  "avsigc": {
   "nom": "Le signe de croix",
   "type": "geste de prière",
   "groupe": "Croyance",
   "role": "Les mots du titre",
   "reference": "signedecroix"
  },
  "avaval": {
   "nom": "Avalon",
   "type": "île légendaire",
   "groupe": "Croyance",
   "role": "La première moitié du nom",
   "reference": "avalon"
  },
  "avgnos": {
   "nom": "La gnose",
   "type": "croyance",
   "groupe": "Croyance",
   "role": "Le savoir caché",
   "reference": "gnose"
  },
  "avcerc": {
   "nom": "Les cercles de pierres",
   "type": "monuments préhistoriques",
   "groupe": "Lieu",
   "role": "La porte vers l’autre monde",
   "reference": "cerclespierres"
  },
  "avelna": {
   "nom": "Les elfes et les nains",
   "type": "créatures légendaires",
   "groupe": "Croyance",
   "role": "Elderane et Regrin",
   "reference": "elfesnains"
  },
  "avmamm": {
   "nom": "Mammon",
   "type": "figure de la Bible",
   "groupe": "Texte",
   "role": "L’argent comme faux dieu",
   "reference": "mammon"
  },
  "avhore": {
   "nom": "Le mont Horeb",
   "type": "lieu de la Bible",
   "groupe": "Texte",
   "role": "La montagne des Dix Commandements",
   "reference": "horeb"
  },
  "avkoso": {
   "nom": "La guerre du Kosovo",
   "type": "guerre",
   "groupe": "Événement",
   "role": "Le monde d’aujourd’hui derrière l’histoire",
   "reference": "kosovo"
  },
  "awange": {
   "nom": "Les sept anges",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Les messagers de la fin du monde",
   "reference": "apocalypse",
   "mini": "Dans l’Apocalypse, le dernier livre de la Bible, sept anges soufflent chacun leur tour dans une trompette. À chaque fois, un malheur frappe la terre."
  },
  "awbaby": {
   "nom": "La prostituée de Babylone",
   "type": "figure de la Bible",
   "groupe": "Texte",
   "role": "Le mal déguisé en richesse",
   "reference": "apocalypse",
   "mini": "Dans l’Apocalypse, le dernier livre de la Bible, une femme couverte d’or et de rouge, qui représente une ville corrompue. Beaucoup y voient Rome. Des protestants y ont vu l’Église catholique."
  },
  "awcano": {
   "nom": "Le Canon de Pachelbel",
   "type": "pièce de musique classique",
   "groupe": "Musique",
   "role": "La musique classique glissée à la fin",
   "reference": "pachelbel"
  },
  "awarbr": {
   "nom": "L’arbre de la connaissance",
   "type": "symbole de la Bible",
   "groupe": "Texte",
   "role": "Celui qui répond à Gabriel",
   "reference": "arbreconnaissance"
  },
  "aweden": {
   "nom": "Le jardin d’Éden",
   "type": "lieu de la Bible",
   "groupe": "Texte",
   "role": "Le paradis que cherche l’évêque",
   "reference": "arbreconnaissance",
   "mini": "Dans la Bible, le jardin où vivent Adam et Ève, les premiers humains. Dieu les en chasse parce qu’ils ont mangé le fruit défendu."
  },
  "awalch": {
   "nom": "L’alchimie",
   "type": "ancêtre de la chimie",
   "groupe": "Culture",
   "role": "Une fausse piste",
   "reference": "alchimie"
  },
  "awlacf": {
   "nom": "Le lac de feu",
   "type": "image de la Bible",
   "groupe": "Texte",
   "role": "Les âmes qui brûlent",
   "reference": "apocalypse",
   "mini": "Dans l’Apocalypse, le dernier livre de la Bible, un lac de feu et de soufre attend le diable, et les humains condamnés au dernier jugement."
  },
  "awneve": {
   "nom": "Le Pays imaginaire de Peter Pan",
   "type": "lieu de théâtre",
   "groupe": "Texte",
   "role": "Le même mot, en version cauchemar",
   "reference": "paysimaginaire"
  },
  "awcata": {
   "nom": "Les catacombes de Rome",
   "type": "cimetières souterrains",
   "groupe": "Lieu",
   "role": "La cachette du calice",
   "reference": "catacombes"
  },
  "awbete": {
   "nom": "La marque de la Bête",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Le signe du diable",
   "reference": "apocalypse",
   "mini": "Dans l’Apocalypse, le dernier livre de la Bible, un monstre appelé la Bête fait marquer les gens sur la main ou sur le front. Son nombre est 666."
  },
  "awbala": {
   "nom": "Les procès de sorcières",
   "type": "événement",
   "groupe": "Événement",
   "role": "Ce que Falk a sur la conscience",
   "reference": "processorcieres"
  },
  "bsedwa": {
   "nom": "Edward aux mains d’argent",
   "type": "film",
   "groupe": "Film",
   "role": "Un garçon doué, mais différent",
   "reference": "edward"
  },
  "bsfaus": {
   "nom": "Faust et Méphistophélès",
   "type": "pièce de théâtre",
   "groupe": "Livre",
   "role": "Le démon qui tente le héros",
   "reference": "faust"
  },
  "bsicar": {
   "nom": "Icare",
   "type": "personnage de la mythologie grecque",
   "groupe": "Mythe",
   "role": "Monter trop haut",
   "reference": "icare"
  },
  "bsange": {
   "nom": "Les anges déchus",
   "type": "symbole",
   "groupe": "Croyance",
   "role": "La chute",
   "reference": "angesdechus"
  },
  "bsneff": {
   "nom": "La nef des fous",
   "type": "image ancienne",
   "groupe": "Livre",
   "role": "Le bateau où l’on embarque",
   "reference": "nefdesfous"
  },
  "bscori": {
   "nom": "La langue des anges",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Une voix à l’intérieur de nous",
   "reference": "corinthiens13"
  },
  "bsnuit": {
   "nom": "« Une nuit sombre et orageuse »",
   "type": "début de roman",
   "groupe": "Livre",
   "role": "Le décor",
   "reference": "nuitorage"
  },
  "bsrock": {
   "nom": "The Rocky Horror Picture Show",
   "type": "film musical",
   "groupe": "Film",
   "role": "Le chœur après le solo",
   "reference": "rockyhorror"
  },
  "bsalic": {
   "nom": "Le pays des merveilles",
   "type": "lieu de roman",
   "groupe": "Livre",
   "role": "Le monde du Maître des jouets",
   "reference": "alice"
  },
  "bsgraa": {
   "nom": "Le Graal",
   "type": "objet de légende",
   "groupe": "Objet",
   "role": "Ce que tout le monde cherche",
   "reference": "graal"
  },
  "bspoed": {
   "nom": "Le Diable dans le beffroi",
   "type": "nouvelle",
   "groupe": "Livre",
   "role": "Le titre de la chanson",
   "reference": "diablebeffroi"
  },
  "bsmess": {
   "nom": "Le messie",
   "type": "figure religieuse",
   "groupe": "Croyance",
   "role": "Une vedette accueillie comme un sauveur",
   "reference": "christ",
   "mini": "Dans la religion juive, l’envoyé de Dieu qui doit venir sauver son peuple. Pour les chrétiens, c’est Jésus. On le dit aussi d’une personne que tout le monde attend comme un sauveur."
  },
  "bsterr": {
   "nom": "La Terre promise",
   "type": "lieu de la Bible",
   "groupe": "Lieu",
   "role": "L’endroit où l’on ne souffre plus",
   "reference": "terrepromise"
  },
  "bsbaby": {
   "nom": "Babylone",
   "type": "ville de l’Antiquité",
   "groupe": "Lieu",
   "role": "La ville de tous les excès",
   "reference": "babylone"
  },
  "btsouf": {
   "nom": "Le souffle divin",
   "type": "idée de l’Antiquité",
   "groupe": "Idée",
   "role": "Ce que l’artiste réclame",
   "reference": "souffledivin"
  },
  "btfaus": {
   "nom": "Faust et Méphistophélès",
   "type": "pièce de théâtre",
   "groupe": "Livre",
   "role": "Une âme donnée au démon",
   "reference": "faust"
  },
  "btfran": {
   "nom": "Frankenstein",
   "type": "roman",
   "groupe": "Livre",
   "role": "Le mentor et sa créature",
   "reference": "frankenstein"
  },
  "btjust": {
   "nom": "La balance de la Justice",
   "type": "symbole",
   "groupe": "Culture",
   "role": "Le titre de la chanson",
   "reference": "damejustice"
  },
  "btaced": {
   "nom": "L’acédie",
   "type": "péché",
   "groupe": "Croyance",
   "role": "Fermer les yeux sur soi-même",
   "reference": "acedie"
  },
  "btauda": {
   "nom": "« La fortune sourit aux audacieux »",
   "type": "proverbe latin",
   "groupe": "Culture",
   "role": "Toujours trop tard",
   "reference": "audacieux"
  },
  "btpave": {
   "nom": "« L’enfer est pavé de bonnes intentions »",
   "type": "proverbe",
   "groupe": "Culture",
   "role": "La mauvaise route",
   "reference": "paveenfer"
  },
  "btquee": {
   "nom": "« Who Wants to Live Forever » de Queen",
   "type": "chanson",
   "groupe": "Musique",
   "role": "La même question",
   "reference": "queenforever"
  },
  "btpard": {
   "nom": "« Pardonne-leur, car ils ne savent pas ce qu’ils font »",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Une demande de pardon",
   "reference": "pardonneleur"
  },
  "btange": {
   "nom": "Les anges déchus",
   "type": "symbole",
   "groupe": "Croyance",
   "role": "La chute",
   "reference": "angesdechus"
  },
  "bttemp": {
   "nom": "La tempérance",
   "type": "vertu",
   "groupe": "Idée",
   "role": "Ce que la colère veut chasser",
   "reference": "temperance"
  },
  "btkyba": {
   "nom": "Le Kybalion",
   "type": "livre de philosophie",
   "groupe": "Livre",
   "role": "Tout vibre, les contraires se rejoignent",
   "reference": "kybalion"
  },
  "bugoet": {
   "nom": "La réplique de Méphistophélès",
   "type": "passage de théâtre",
   "groupe": "Livre",
   "role": "L’esprit qui dit toujours non",
   "reference": "faust",
   "mini": "Dans la pièce Faust, de Goethe, le savant demande à Méphistophélès qui il est. Le démon se présente comme l’esprit qui toujours nie."
  },
  "bubaby": {
   "nom": "Babylone",
   "type": "ville de l’Antiquité",
   "groupe": "Lieu",
   "role": "La ville qu’on veut quitter",
   "reference": "babylone"
  },
  "buvenu": {
   "nom": "Vénus",
   "type": "déesse romaine",
   "groupe": "Divinité",
   "role": "Le guide vers l’amour",
   "reference": "venus"
  },
  "buache": {
   "nom": "L’Achéron",
   "type": "fleuve de la mythologie",
   "groupe": "Lieu",
   "role": "La traversée vers les morts",
   "reference": "acheron"
  },
  "buserp": {
   "nom": "Le serpent du paradis",
   "type": "personnage de la Bible",
   "groupe": "Personnage",
   "role": "La tentation",
   "reference": "arbreconnaissance",
   "mini": "Dans la Bible, l’animal rusé du jardin d’Éden. Il convainc Ève de manger le fruit que Dieu avait interdit."
  },
  "butimb": {
   "nom": "Les films de Tim Burton",
   "type": "films",
   "groupe": "Film",
   "role": "L’image que Sammet avait en tête",
   "reference": "timburton"
  },
  "buvold": {
   "nom": "Voldemort",
   "type": "personnage de Harry Potter",
   "groupe": "Personnage",
   "role": "Celui qu’on n’ose pas nommer",
   "reference": "voldemort"
  },
  "bufaus": {
   "nom": "Faust et Méphistophélès",
   "type": "pièce de théâtre",
   "groupe": "Livre",
   "role": "Une âme donnée en échange",
   "reference": "faust"
  },
  "bukubl": {
   "nom": "« Kubla Khan »",
   "type": "poème",
   "groupe": "Livre",
   "role": "Le palais des plaisirs",
   "reference": "kublakhan"
  },
  "buterr": {
   "nom": "La Terre promise",
   "type": "lieu de la Bible",
   "groupe": "Lieu",
   "role": "La promesse non tenue",
   "reference": "terrepromise"
  },
  "bujeru": {
   "nom": "Jérusalem",
   "type": "ville sainte",
   "groupe": "Lieu",
   "role": "La ville où d’autres se pressent",
   "reference": "jerusalem"
  },
  "buarca": {
   "nom": "L’Arcadie",
   "type": "pays idéal",
   "groupe": "Lieu",
   "role": "L’endroit où être en paix",
   "reference": "arcadie"
  },
  "buecai": {
   "nom": "Les écailles tombées des yeux",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Voir enfin la vérité",
   "reference": "ecailles"
  },
  "bvvern": {
   "nom": "Les romans de Jules Verne",
   "type": "romans",
   "groupe": "Livre",
   "role": "Le modèle de l’histoire",
   "reference": "julesverne"
  },
  "bvfant": {
   "nom": "La fantasmagorie",
   "type": "spectacle",
   "groupe": "Culture",
   "role": "Des fantômes en spectacle",
   "reference": "fantasmagorie"
  },
  "bvwork": {
   "nom": "La maison de pauvres",
   "type": "institution",
   "groupe": "Lieu",
   "role": "Là où l’on raconte des histoires",
   "reference": "workhouse"
  },
  "bvtour": {
   "nom": "La tour de Babel",
   "type": "récit de la Bible",
   "groupe": "Texte",
   "role": "La tour qui monte vers le ciel",
   "reference": "tourbabel"
  },
  "bvemer": {
   "nom": "La Table d’émeraude",
   "type": "texte d’alchimie",
   "groupe": "Texte",
   "role": "Ce qui est en haut et ce qui est en bas",
   "reference": "tableemeraude"
  },
  "bvslee": {
   "nom": "Sleepy Hollow",
   "type": "nouvelle et film",
   "groupe": "Livre",
   "role": "L’ambiance du clip",
   "reference": "sleepyhollow"
  },
  "bvgrim": {
   "nom": "Les frères Grimm",
   "type": "auteurs de contes",
   "groupe": "Livre",
   "role": "La forêt des contes",
   "reference": "grimm"
  },
  "bvcouc": {
   "nom": "Coucouville-les-Nuées",
   "type": "ville imaginaire",
   "groupe": "Lieu",
   "role": "Le rêve dont Aaron doit sortir",
   "reference": "oiseaux"
  },
  "bvzeit": {
   "nom": "L’esprit du temps",
   "type": "idée philosophique",
   "groupe": "Idée",
   "role": "Ce que pense toute une époque",
   "reference": "zeitgeist"
  },
  "bvhawk": {
   "nom": "Une brève histoire du temps",
   "type": "livre de science",
   "groupe": "Livre",
   "role": "Le titre d’album auquel Sammet avait pensé",
   "reference": "hawking"
  },
  "bvboul": {
   "nom": "La boule de cristal",
   "type": "objet de voyance",
   "groupe": "Objet",
   "role": "Regarder l’avenir",
   "reference": "bouledecristal"
  },
  "ghpass": {
   "nom": "Le mystère de la Passion",
   "type": "théâtre religieux",
   "groupe": "Culture",
   "role": "Un rôle imposé depuis l’enfance",
   "reference": "passion"
  },
  "ghmeat": {
   "nom": "Meat Loaf",
   "type": "chanteur",
   "groupe": "Musique",
   "role": "La voix imaginée au départ",
   "reference": "meatloaf"
  },
  "gheuro": {
   "nom": "L’Eurovision",
   "type": "concours de chansons",
   "groupe": "Événement",
   "role": "Troisième en finale allemande",
   "reference": "eurovision"
  },
  "ghfeux": {
   "nom": "Les feux follets",
   "type": "légende",
   "groupe": "Croyance",
   "role": "Des lumières qui attirent Aaron",
   "reference": "feuxfollets"
  },
  "ghtwil": {
   "nom": "The Twilight Zone",
   "type": "série télé",
   "groupe": "Film",
   "role": "Le rendez-vous du Cauchemar",
   "reference": "twilightzone"
  },
  "ghatta": {
   "nom": "Le voleur d’enfants",
   "type": "personnage de film",
   "groupe": "Personnage",
   "role": "Le modèle du Cauchemar",
   "reference": "attrapeenfants"
  },
  "ghblac": {
   "nom": "« Black Dog » de Led Zeppelin",
   "type": "chanson",
   "groupe": "Musique",
   "role": "La première idée de la chanson",
   "reference": "blackdog"
  },
  "ghoppo": {
   "nom": "La coïncidence des opposés",
   "type": "idée philosophique",
   "groupe": "Idée",
   "role": "Les contraires réunis",
   "reference": "opposes"
  },
  "ghtill": {
   "nom": "Le fondement de l’être",
   "type": "idée philosophique",
   "groupe": "Idée",
   "role": "Ce que le Mystique veut montrer",
   "reference": "tillich"
  },
  "ghdrac": {
   "nom": "Dracon",
   "type": "auteur de lois",
   "groupe": "Personnage",
   "role": "L’homme derrière le mot du titre",
   "reference": "dracon"
  },
  "ghrock": {
   "nom": "« Rock of Ages »",
   "type": "chant religieux",
   "groupe": "Musique",
   "role": "Le rocher où s’abriter",
   "reference": "rockofages"
  },
  "ghanci": {
   "nom": "L’Ancien des jours",
   "type": "nom de Dieu dans la Bible",
   "groupe": "Divinité",
   "role": "L’Horloger se prend pour Dieu",
   "reference": "anciendesjours"
  },
  "ghbaby": {
   "nom": "Babylone",
   "type": "ville de l’Antiquité",
   "groupe": "Lieu",
   "role": "La ville qui brûle",
   "reference": "babylone"
  },
  "ghvamp": {
   "nom": "Les vampires",
   "type": "légende",
   "groupe": "Mythe",
   "role": "Les créatures du titre",
   "reference": "vampires"
  },
  "ghorar": {
   "nom": "L’or au pied de l’arc-en-ciel",
   "type": "légende",
   "groupe": "Mythe",
   "role": "Une richesse qu’on n’atteint pas",
   "reference": "orarcenciel"
  },
  "ghluci": {
   "nom": "Lucifer",
   "type": "ange déchu",
   "groupe": "Personnage",
   "role": "L’étoile tombée du ciel",
   "reference": "lucifer"
  },
  "ghsacr": {
   "nom": "Le Sacré-Cœur",
   "type": "symbole religieux",
   "groupe": "Croyance",
   "role": "La prière d’Aaron",
   "reference": "sacrecoeur"
  },
  "ghange": {
   "nom": "Les anges déchus",
   "type": "êtres célestes",
   "groupe": "Personnage",
   "role": "Des voix qui appellent dans la nuit",
   "reference": "angesdechus"
  },
  "mgrubi": {
   "nom": "Le Rubicon",
   "type": "rivière d’Italie",
   "groupe": "Lieu",
   "role": "La limite à repasser",
   "reference": "rubicon"
  },
  "mgtroi": {
   "nom": "Le cheval de Troie",
   "type": "ruse de la mythologie",
   "groupe": "Mythe",
   "role": "Un piège pour entrer dans les rêves",
   "reference": "chevaltroie"
  },
  "mgburt": {
   "nom": "Les films de Tim Burton",
   "type": "films",
   "groupe": "Film",
   "role": "L’ambiance de l’album",
   "reference": "timburton"
  },
  "mgmorp": {
   "nom": "Morphée",
   "type": "dieu des rêves",
   "groupe": "Divinité",
   "role": "Celui qui allume le rêve",
   "reference": "morphee"
  },
  "mggrim": {
   "nom": "John Atkinson Grimshaw",
   "type": "peintre",
   "groupe": "Personnage",
   "role": "Ses nuits au clair de lune",
   "reference": "grimshaw"
  },
  "mgoldf": {
   "nom": "Mike Oldfield",
   "type": "musicien",
   "groupe": "Musique",
   "role": "Une influence reconnue",
   "reference": "oldfield"
  },
  "mgmont": {
   "nom": "La chute de Montségur",
   "type": "siège du Moyen Âge",
   "groupe": "Événement",
   "role": "Le dernier refuge",
   "reference": "montsegur"
  },
  "mgalch": {
   "nom": "L’alchimie",
   "type": "science ancienne",
   "groupe": "Science",
   "role": "Changer les déchets en diamants",
   "reference": "alchimie"
  },
  "mgecri": {
   "nom": "L’écriture sur le mur",
   "type": "passage de la Bible",
   "groupe": "Texte",
   "role": "Un malheur annoncé",
   "reference": "ecrituremur"
  },
  "mgdieu": {
   "nom": "Le Grand Dieu Pan",
   "type": "roman court",
   "groupe": "Livre",
   "role": "L’histoire derrière le titre",
   "reference": "granddieupan"
  },
  "mgvent": {
   "nom": "Le Vent dans les saules",
   "type": "roman pour enfants",
   "groupe": "Livre",
   "role": "Le chapitre du même nom",
   "reference": "ventsaules"
  },
  "mgfoll": {
   "nom": "Les feux follets",
   "type": "légende",
   "groupe": "Croyance",
   "role": "Une lumière qui peut égarer",
   "reference": "feuxfollets"
  },
  "mgfran": {
   "nom": "Frankenstein",
   "type": "roman",
   "groupe": "Livre",
   "role": "Une créature rejetée",
   "reference": "frankenstein"
  },
  "mgrequ": {
   "nom": "Requiem for a Dream",
   "type": "roman et film",
   "groupe": "Film",
   "role": "Le même titre",
   "reference": "requiemfilm"
  },
  "mgflas": {
   "nom": "Flashdance",
   "type": "film",
   "groupe": "Film",
   "role": "D’où vient la chanson",
   "reference": "flashdance"
  },
  "bvneff": {
   "nom": "La nef des fous",
   "type": "image littéraire",
   "groupe": "Culture",
   "role": "Le bateau sans pilote",
   "reference": "nefdesfous"
  },
  "mfalic": {
   "nom": "Alice au pays des merveilles",
   "type": "roman",
   "groupe": "Livre",
   "role": "Tomber dans le terrier du lapin",
   "reference": "alice"
  },
  "mflune": {
   "nom": "La lune de sang",
   "type": "éclipse",
   "groupe": "Science",
   "role": "Elle éclaire la fête des ombres",
   "reference": "lunesang"
  },
  "mflang": {
   "nom": "Le parler en langues",
   "type": "pratique religieuse",
   "groupe": "Croyance",
   "role": "Des mots que personne ne comprend",
   "reference": "parlerlangues"
  },
  "mfinmo": {
   "nom": "The Inmost Light",
   "type": "nouvelle",
   "groupe": "Livre",
   "role": "Le même titre",
   "reference": "inmostlight"
  },
  "mfburt": {
   "nom": "Les films de Tim Burton",
   "type": "films",
   "groupe": "Film",
   "role": "L’expérience de la réalisatrice du clip",
   "reference": "timburton"
  },
  "mffleu": {
   "nom": "La fleur de lune",
   "type": "plante",
   "groupe": "Science",
   "role": "Le symbole de l’album",
   "reference": "fleurdelune"
  },
  "mfnoel": {
   "nom": "Un chant de Noël",
   "type": "roman court",
   "groupe": "Livre",
   "role": "Les fantômes des Noëls passés",
   "reference": "chantdenoel"
  },
  "mfcabi": {
   "nom": "Le cabinet de curiosités",
   "type": "collection d’objets",
   "groupe": "Lieu",
   "role": "Là où sont rangés les souvenirs",
   "reference": "cabinetcuriosites"
  },
  "mfalcy": {
   "nom": "Les jours d’Alcyone",
   "type": "mythe grec",
   "groupe": "Mythe",
   "role": "Le bon vieux temps",
   "reference": "alcyone"
  },
  "mfsnar": {
   "nom": "La Chasse au Snark",
   "type": "poème",
   "groupe": "Livre",
   "role": "L’animal à chasser",
   "reference": "snark"
  },
  "mfgout": {
   "nom": "La goutte d’eau creuse la pierre",
   "type": "proverbe",
   "groupe": "Culture",
   "role": "Ce qui use petit à petit",
   "reference": "goutteeau"
  },
  "mfarab": {
   "nom": "L’arabesque",
   "type": "décor",
   "groupe": "Culture",
   "role": "Des fils qui forment un motif",
   "reference": "arabesque"
  },
  "mfcarm": {
   "nom": "Carmina Burana",
   "type": "œuvre de Carl Orff",
   "groupe": "Musique",
   "role": "Le son des chœurs",
   "reference": "carminaburana"
  },
  "mfterr": {
   "nom": "La Terre promise",
   "type": "récit de la Bible",
   "groupe": "Lieu",
   "role": "Un paradis qui déçoit",
   "reference": "terrepromise"
  },
  "hdchar": {
   "nom": "Le char de feu",
   "type": "récit de la Bible",
   "groupe": "Texte",
   "role": "Foncer dans les rêves",
   "reference": "charfeu"
  },
  "hddrag": {
   "nom": "« Ici sont les dragons »",
   "type": "expression ancienne",
   "groupe": "Culture",
   "role": "La phrase du titre",
   "reference": "icidragons"
  },
  "hdalic": {
   "nom": "Alice au pays des merveilles",
   "type": "roman",
   "groupe": "Livre",
   "role": "Descendre dans le terrier du lapin",
   "reference": "alice"
  },
  "hdneff": {
   "nom": "La nef des fous",
   "type": "image littéraire",
   "groupe": "Culture",
   "role": "Un bateau de cet autre monde",
   "reference": "nefdesfous"
  },
  "hdbalv": {
   "nom": "Le Bal des vampires",
   "type": "comédie musicale",
   "groupe": "Musique",
   "role": "Une ambiance de théâtre",
   "reference": "balvampires"
  },
  "hdfant": {
   "nom": "La fantasmagorie",
   "type": "spectacle de fantômes",
   "groupe": "Culture",
   "role": "Le spectacle de la chanson",
   "reference": "fantasmagorie"
  },
  "hdabim": {
   "nom": "Regarder l’abîme",
   "type": "phrase de Nietzsche",
   "groupe": "Idée",
   "role": "L’abîme regarde aussi",
   "reference": "abime"
  },
  "hdclar": {
   "nom": "Tony Clarkin",
   "type": "guitariste",
   "groupe": "Personnage",
   "role": "L’ami à qui l’on rend hommage",
   "reference": "tonyclarkin"
  },
  "hdkrak": {
   "nom": "Le kraken",
   "type": "monstre marin",
   "groupe": "Mythe",
   "role": "La force que l’on libère",
   "reference": "kraken"
  },
  "hdaval": {
   "nom": "Avalon",
   "type": "île légendaire",
   "groupe": "Lieu",
   "role": "L’île au bout du voyage",
   "reference": "avalon"
  },
  "hdcorn": {
   "nom": "Les Cornouailles",
   "type": "région d’Angleterre",
   "groupe": "Lieu",
   "role": "La côte qui a inspiré la chanson",
   "reference": "cornouailles"
  },
  "hdgraa": {
   "nom": "Le Graal",
   "type": "objet légendaire",
   "groupe": "Objet",
   "role": "Le but d’une quête",
   "reference": "graal"
  },
  "hdelys": {
   "nom": "Les Champs Élysées",
   "type": "lieu de la mythologie grecque",
   "groupe": "Lieu",
   "role": "Le paradis qui apparaît",
   "reference": "champselysees"
  },
  "hdbett": {
   "nom": "Le centre Betty Ford",
   "type": "clinique",
   "groupe": "Lieu",
   "role": "Peut-être une blague sur l’alcool",
   "reference": "bettyford"
  },
  "laabba": {
   "nom": "« Lay All Your Love on Me » d’ABBA",
   "type": "chanson",
   "groupe": "Musique",
   "role": "La chanson d’origine",
   "reference": "abbalay"
  },
  "lalucr": {
   "nom": "« Ride the Sky » de Lucifer’s Friend",
   "type": "chanson",
   "groupe": "Musique",
   "role": "La chanson d’origine",
   "reference": "luciferride"
  },
  "lbultr": {
   "nom": "« Dancing with Tears in My Eyes » d’Ultravox",
   "type": "chanson",
   "groupe": "Musique",
   "role": "La chanson d’origine",
   "reference": "ultravoxdancing"
  },
  "lbriva": {
   "nom": "Le Dernier Rivage",
   "type": "roman",
   "groupe": "Livre",
   "role": "Le livre qui a inspiré les paroles",
   "reference": "dernierrivage"
  },
  "lbispy": {
   "nom": "Le jeu « I spy »",
   "type": "jeu d’enfants",
   "groupe": "Culture",
   "role": "La première phrase de la chanson",
   "reference": "ispy"
  },
  "lbtime": {
   "nom": "Time",
   "type": "comédie musicale",
   "groupe": "Musique",
   "role": "Le spectacle d’où vient la chanson",
   "reference": "timemusical"
  },
  "bamtve": {
   "nom": "MTV",
   "type": "chaîne de télévision",
   "groupe": "Culture",
   "role": "Ce que regarde le livreur",
   "reference": "mtv"
  },
  "badont": {
   "nom": "« Don’t Stand So Close to Me »",
   "type": "chanson de The Police",
   "groupe": "Musique",
   "role": "La mélodie chantée par Sting",
   "reference": "dontstand"
  },
  "babebo": {
   "nom": "« Be-Bop-a-Lula »",
   "type": "chanson de Gene Vincent",
   "groupe": "Musique",
   "role": "Une chanson que joue Johnny",
   "reference": "bebopalula"
  },
  "bawhat": {
   "nom": "« What’d I Say »",
   "type": "chanson de Ray Charles",
   "groupe": "Musique",
   "role": "Une chanson que joue Johnny",
   "reference": "whatdisay"
  },
  "bagotw": {
   "nom": "« I Got a Woman »",
   "type": "chanson de Ray Charles",
   "groupe": "Musique",
   "role": "Une chanson que joue Johnny",
   "reference": "igotawoman"
  },
  "bamack": {
   "nom": "« Mack the Knife »",
   "type": "chanson allemande",
   "groupe": "Musique",
   "role": "La chanson sur le couteau",
   "reference": "macktheknife"
  },
  "bamash": {
   "nom": "« Monster Mash »",
   "type": "chanson drôle",
   "groupe": "Musique",
   "role": "La danse des camions poubelles",
   "reference": "monstermash"
  },
  "babowe": {
   "nom": "Le Bowery",
   "type": "quartier de New York",
   "groupe": "Lieu",
   "role": "L’homme à la bouteille vide",
   "reference": "bowery"
  },
  "badogs": {
   "nom": "Jules César",
   "type": "pièce de Shakespeare",
   "groupe": "Livre",
   "role": "D’où viennent les « chiens de guerre »",
   "reference": "cesar"
  },
  "bajuda": {
   "nom": "Judas",
   "type": "celui qui trahit Jésus",
   "groupe": "Personnage",
   "role": "L’insulte faite au traître",
   "reference": "judas"
  },
  "bamalo": {
   "nom": "La guerre des Malouines",
   "type": "guerre de 1982",
   "groupe": "Événement",
   "role": "La guerre dont parlait son père",
   "reference": "malouines"
  },
  "bamist": {
   "nom": "« The Mist-Covered Mountains »",
   "type": "chanson écossaise",
   "groupe": "Musique",
   "role": "Les premiers mots",
   "reference": "mistmountains"
  },
  "bamoor": {
   "nom": "L’enterrement de sir John Moore",
   "type": "poème",
   "groupe": "Texte",
   "role": "Un soldat entouré de ses amis",
   "reference": "johnmoore"
  },
  "baever": {
   "nom": "The Everly Brothers",
   "type": "duo de chanteurs",
   "groupe": "Musique",
   "role": "Ils l’ont chantée à leur tour",
   "reference": "everly"
  },
  "lgrout": {
   "nom": "Telegraph Road",
   "type": "route américaine",
   "groupe": "Lieu",
   "role": "La route de la chanson",
   "reference": "telegraphroad"
  },
  "lghams": {
   "nom": "L’Éveil de la glèbe",
   "type": "roman",
   "groupe": "Livre",
   "role": "L’homme qui s’installe seul",
   "reference": "hamsun"
  },
  "lgchan": {
   "nom": "Raymond Chandler",
   "type": "auteur de romans policiers",
   "groupe": "Livre",
   "role": "Le détective fatigué",
   "reference": "chandler"
  },
  "lgspea": {
   "nom": "Speakers’ Corner",
   "type": "coin d’un parc de Londres",
   "groupe": "Lieu",
   "role": "Là où chacun crie ses idées",
   "reference": "speakerscorner"
  },
  "lgjesu": {
   "nom": "Jésus-Christ",
   "type": "fils de Dieu pour les chrétiens",
   "groupe": "Divinité",
   "role": "Deux hommes disent être lui",
   "reference": "christ"
  },
  "lgrule": {
   "nom": "« Rule, Britannia! »",
   "type": "chant patriotique",
   "groupe": "Musique",
   "role": "Un moyen de distraire les gens",
   "reference": "rulebritannia"
  },
  "lgbett": {
   "nom": "« Bette Davis Eyes »",
   "type": "chanson de Kim Carnes",
   "groupe": "Musique",
   "role": "Une maladie pour rire",
   "reference": "bettedaviseyes"
  },
  "lgbrew": {
   "nom": "Brewers Droop",
   "type": "ancien groupe de Mark Knopfler",
   "groupe": "Musique",
   "role": "L’autre diagnostic du docteur",
   "reference": "brewersdroop"
  },
  "lgpark": {
   "nom": "La loi de Parkinson",
   "type": "idée moqueuse sur le travail",
   "groupe": "Idée",
   "role": "Le nom du docteur",
   "reference": "loiparkinson"
  },
  "lgquai": {
   "nom": "Sur les quais",
   "type": "film",
   "groupe": "Film",
   "role": "Ils auraient pu réussir",
   "reference": "surlesquais"
  },
  "lgdept": {
   "nom": "Le graffiti de Deptford",
   "type": "mots sur un mur",
   "groupe": "Culture",
   "role": "D’où vient le titre",
   "reference": "deptford"
  },
  "lgbeef": {
   "nom": "Captain Beefheart",
   "type": "chanteur de rock",
   "groupe": "Musique",
   "role": "La phrase était sur sa pochette",
   "reference": "beefheart"
  },
  "lgprov": {
   "nom": "« It never rains but it pours »",
   "type": "proverbe anglais",
   "groupe": "Culture",
   "role": "Le titre et le refrain",
   "reference": "proverbepluie"
  },
  "lgpech": {
   "nom": "Les sept péchés capitaux",
   "type": "idée religieuse",
   "groupe": "Croyance",
   "role": "Ils viennent la voir",
   "reference": "septpeches"
  },
  "lgrome": {
   "nom": "Roméo et Juliette",
   "type": "pièce de Shakespeare",
   "groupe": "Livre",
   "role": "Le nouvel amoureux",
   "reference": "romeo"
  },
  "lgroue": {
   "nom": "La roue de la Fortune",
   "type": "image de la chance",
   "groupe": "Mythe",
   "role": "L’ombre où elle se débat",
   "reference": "rouefortune"
  },
  "lgtinp": {
   "nom": "Tin Pan Alley",
   "type": "rue des chansons à New York",
   "groupe": "Lieu",
   "role": "Là où on l’exploite",
   "reference": "tinpanalley"
  },
  "oeelvi": {
   "nom": "Elvis Presley",
   "type": "chanteur",
   "groupe": "Musique",
   "role": "Celui qu’on appelle",
   "reference": "elvis"
  },
  "oeleft": {
   "nom": "« Elvis has left the building »",
   "type": "expression américaine",
   "groupe": "Culture",
   "role": "La question du fan",
   "reference": "elvisleft"
  },
  "oethun": {
   "nom": "Les Sentinelles de l’air",
   "type": "série de marionnettes",
   "groupe": "Culture",
   "role": "Le clip",
   "reference": "thunderbirds"
  },
  "oecold": {
   "nom": "« Cold, Cold Heart »",
   "type": "chanson de Hank Williams",
   "groupe": "Musique",
   "role": "Le cœur froid",
   "reference": "coldheart"
  },
  "oeloui": {
   "nom": "Le Louisville Slugger",
   "type": "batte de baseball",
   "groupe": "Objet",
   "role": "Frapper ou être frappé",
   "reference": "louisville"
  },
  "oemone": {
   "nom": "Money, Money",
   "type": "roman de Martin Amis",
   "groupe": "Livre",
   "role": "Le personnage de la chanson",
   "reference": "moneyamis"
  },
  "oeorgr": {
   "nom": "La bataille d’Orgreave",
   "type": "affrontement de 1984",
   "groupe": "Événement",
   "role": "La charge à cheval",
   "reference": "orgreave"
  },
  "oeblak": {
   "nom": "« Jerusalem »",
   "type": "poème de William Blake",
   "groupe": "Texte",
   "role": "Le « pays vert et plaisant »",
   "reference": "blakejerusalem"
  },
  "oetele": {
   "nom": "Les télévangélistes",
   "type": "prêcheurs de la télévision",
   "groupe": "Croyance",
   "role": "L’homme à la bague en diamant",
   "reference": "televangelistes"
  },
  "oeyell": {
   "nom": "« Tie a Yellow Ribbon »",
   "type": "chanson américaine",
   "groupe": "Musique",
   "role": "L’air de la sonnette",
   "reference": "yellowribbon"
  },
  "oeamer": {
   "nom": "« America the Beautiful »",
   "type": "chant patriotique",
   "groupe": "Musique",
   "role": "L’autre air de la sonnette",
   "reference": "americabeautiful"
  },
  "oeorle": {
   "nom": "Le Vieux Carré",
   "type": "quartier de La Nouvelle-Orléans",
   "groupe": "Lieu",
   "role": "Le coin de rue du rendez-vous",
   "reference": "nouvelleorleans"
  },
  "oemojo": {
   "nom": "Le mojo",
   "type": "porte-bonheur",
   "groupe": "Croyance",
   "role": "Ce qu’il cache dans son costume",
   "reference": "mojo"
  },
  "dsdogl": {
   "nom": "Dog Leap Stairs",
   "type": "escalier de Newcastle",
   "groupe": "Lieu",
   "role": "Le chemin du rendez-vous",
   "reference": "dogleap"
  },
  "dstyne": {
   "nom": "La Tyne",
   "type": "fleuve de Newcastle",
   "groupe": "Lieu",
   "role": "Le fleuve de son enfance",
   "reference": "tyne"
  },
  "dsdixi": {
   "nom": "Le dixieland",
   "type": "style de jazz",
   "groupe": "Musique",
   "role": "La musique du groupe",
   "reference": "dixieland"
  },
  "dsharr": {
   "nom": "Harry Phillips",
   "type": "sculpteur",
   "groupe": "Personnage",
   "role": "Le Harry de la chanson",
   "reference": "harryphillips"
  },
  "dsange": {
   "nom": "Angelucci",
   "type": "marchand de café",
   "groupe": "Lieu",
   "role": "Là où il achète son café",
   "reference": "angelucci"
  },
  "dsshaf": {
   "nom": "Shaftesbury Avenue",
   "type": "rue de Londres",
   "groupe": "Lieu",
   "role": "La rue de la rencontre",
   "reference": "shaftesbury"
  },
  "dschin": {
   "nom": "Chinatown",
   "type": "quartier chinois de Londres",
   "groupe": "Lieu",
   "role": "Le passage plus louche",
   "reference": "chinatown"
  },
  "dsfarw": {
   "nom": "Le Far West",
   "type": "époque de l’histoire américaine",
   "groupe": "Événement",
   "role": "Le jeu de mots du titre",
   "reference": "farwest"
  },
  "dslion": {
   "nom": "Les lions de Trafalgar Square",
   "type": "statues de Londres",
   "groupe": "Objet",
   "role": "Les lions de pierre",
   "reference": "trafalgarlions"
  },
  "dscolo": {
   "nom": "« The Retired Colonel »",
   "type": "poème de Ted Hughes",
   "groupe": "Texte",
   "role": "Les lions disparus",
   "reference": "retiredcolonel"
  },
  "dseven": {
   "nom": "L’evensong",
   "type": "prière du soir",
   "groupe": "Croyance",
   "role": "La cloche que personne n’écoute",
   "reference": "evensong"
  },
  "cqoues": {
   "nom": "Il était une fois dans l’Ouest",
   "type": "film de Sergio Leone",
   "groupe": "Film",
   "role": "Le titre de la chanson",
   "reference": "ilouest"
  },
  "cqmari": {
   "nom": "La Vierge Marie",
   "type": "mère de Jésus",
   "groupe": "Croyance",
   "role": "Celle que l’on prie",
   "reference": "viergemarie"
  },
  "cqyork": {
   "nom": "Le Yorkshire Evening Post",
   "type": "journal de Leeds",
   "groupe": "Objet",
   "role": "L’ancien métier du parolier",
   "reference": "yorkshirepost"
  },
  "cqwarn": {
   "nom": "Marina Warner",
   "type": "écrivaine",
   "groupe": "Personnage",
   "role": "La femme à la télé",
   "reference": "marinawarner"
  },
  "cqpete": {
   "nom": "Peter Pan",
   "type": "personnage de théâtre",
   "groupe": "Personnage",
   "role": "La lune",
   "reference": "peterpan"
  },
  "cqgeor": {
   "nom": "Saint Georges et le dragon",
   "type": "légende",
   "groupe": "Mythe",
   "role": "Le chevalier vainqueur",
   "reference": "saintgeorges"
  },
  "cqciel": {
   "nom": "« Red sky at night, shepherd’s delight »",
   "type": "dicton",
   "groupe": "Culture",
   "role": "Le ciel du soir",
   "reference": "cielrouge"
  },
  "cqport": {
   "nom": "Portobello Road",
   "type": "rue et marché de Londres",
   "groupe": "Lieu",
   "role": "Le décor",
   "reference": "portobelloroad"
  },
  "cqbell": {
   "nom": "La belladone",
   "type": "plante toxique",
   "groupe": "Science",
   "role": "Le nom de l’héroïne",
   "reference": "belladone"
  },
  "cqrose": {
   "nom": "« English rose »",
   "type": "expression anglaise",
   "groupe": "Culture",
   "role": "Ce qu’elle n’est pas",
   "reference": "englishrose"
  },
  "cqgips": {
   "nom": "Le Gipsy Moth IV",
   "type": "voilier",
   "groupe": "Objet",
   "role": "Le petit bateau",
   "reference": "gipsymoth"
  },
  "cqcutt": {
   "nom": "Le Cutty Sark",
   "type": "grand voilier",
   "groupe": "Objet",
   "role": "Le décor de la nuit",
   "reference": "cuttysark"
  },
  "cqrule": {
   "nom": "« Rule, Britannia! »",
   "type": "chant patriotique",
   "groupe": "Musique",
   "role": "La phrase retournée",
   "reference": "rulebritannia"
  },
  "ckgene": {
   "nom": "Jean Genet",
   "type": "écrivain",
   "groupe": "Personnage",
   "role": "Le rêve des artistes",
   "reference": "genet"
  },
  "cksupe": {
   "nom": "Superman",
   "type": "film de Richard Donner",
   "groupe": "Film",
   "role": "Les bruits de la ville",
   "reference": "superman78"
  },
  "psbata": {
   "nom": "La bataille d’Angleterre",
   "type": "bataille aérienne de 1940",
   "groupe": "Événement",
   "role": "Le combat que vit le pilote",
   "reference": "batailleangleterre"
  },
  "psfilm": {
   "nom": "Aces High",
   "type": "film de 1976",
   "groupe": "Film",
   "role": "Le titre de la chanson",
   "reference": "aceshighfilm"
  },
  "pschur": {
   "nom": "Le discours de Churchill",
   "type": "discours de juin 1940",
   "groupe": "Événement",
   "role": "La voix au début du clip",
   "reference": "churchillplages"
  },
  "pshorl": {
   "nom": "L’horloge de la fin du monde",
   "type": "symbole du danger nucléaire",
   "groupe": "Science",
   "role": "L’origine du titre",
   "reference": "horlogefin"
  },
  "psdisp": {
   "nom": "Putain de mort",
   "type": "livre de Michael Herr",
   "groupe": "Livre",
   "role": "Une phrase de la chanson",
   "reference": "dispatches"
  },
  "psbels": {
   "nom": "Bergen-Belsen",
   "type": "camp de concentration nazi",
   "groupe": "Lieu",
   "role": "Un nom pour dire l’horreur",
   "reference": "bergenbelsen"
  },
  "psoie": {
   "nom": "La Poule aux œufs d’or",
   "type": "fable d’Ésope",
   "groupe": "Texte",
   "role": "Une image du profit",
   "reference": "pouleoeufsor"
  },
  "psgeor": {
   "nom": "Saint Georges",
   "type": "chevalier qui tue un dragon",
   "groupe": "Croyance",
   "role": "Un héros de l’enfant",
   "reference": "saintgeorges"
  },
  "psdavi": {
   "nom": "David",
   "type": "vainqueur du géant Goliath",
   "groupe": "Personnage",
   "role": "Un héros de l’enfant",
   "reference": "davidgoliath"
  },
  "psduel": {
   "nom": "Les Duellistes",
   "type": "film de Ridley Scott",
   "groupe": "Film",
   "role": "Le film du même titre",
   "reference": "duellistes"
  },
  "pspris": {
   "nom": "Le Prisonnier",
   "type": "série télé britannique",
   "groupe": "Série",
   "role": "Le village du titre",
   "reference": "leprisonnier"
  },
  "psphar": {
   "nom": "Le pharaon",
   "type": "roi de l’Égypte antique",
   "groupe": "Personnage",
   "role": "Celui qui parle",
   "reference": "pharaon"
  },
  "psosir": {
   "nom": "Osiris",
   "type": "dieu égyptien des morts",
   "groupe": "Divinité",
   "role": "Le dieu qui revient à la vie",
   "reference": "osiris"
  },
  "pshoru": {
   "nom": "L’œil d’Horus",
   "type": "symbole égyptien de protection",
   "groupe": "Croyance",
   "role": "L’œil cité au premier vers",
   "reference": "oeilhorus"
  },
  "psmari": {
   "nom": "La Complainte du vieux marin",
   "type": "poème de Coleridge",
   "groupe": "Livre",
   "role": "La source de la chanson",
   "reference": "vieuxmarin"
  },
  "pmaigl": {
   "nom": "Quand les aigles attaquent",
   "type": "film de guerre de 1968",
   "groupe": "Film",
   "role": "La source de la chanson",
   "reference": "aiglesattaquent"
  },
  "pmhymn": {
   "nom": "« O God of Earth and Altar »",
   "type": "hymne anglais",
   "groupe": "Musique",
   "role": "Le premier couplet",
   "reference": "chestertonhymne"
  },
  "pmpend": {
   "nom": "Le Pendu",
   "type": "carte du tarot",
   "groupe": "Croyance",
   "role": "Un homme qui sourit, la tête en bas",
   "reference": "pendutarot"
  },
  "pmkund": {
   "nom": "La kundalini",
   "type": "énergie du yoga",
   "groupe": "Croyance",
   "role": "Le venin dans la colonne",
   "reference": "kundalini"
  },
  "pmcrow": {
   "nom": "Aleister Crowley",
   "type": "écrivain passionné de magie",
   "groupe": "Personne",
   "role": "Une influence des paroles",
   "reference": "crowley"
  },
  "pmapoc": {
   "nom": "L’Apocalypse",
   "type": "dernier livre de la Bible",
   "groupe": "Texte",
   "role": "Le titre",
   "reference": "apocalypse"
  },
  "pmicar": {
   "nom": "Icare",
   "type": "héros grec",
   "groupe": "Personnage",
   "role": "Le garçon qui s’envole",
   "reference": "icare"
  },
  "pmnost": {
   "nom": "Nostradamus",
   "type": "auteur français de prédictions",
   "groupe": "Personne",
   "role": "Le Français des paroles",
   "reference": "nostradamus"
  },
  "pmbete": {
   "nom": "La Bête de l’Apocalypse",
   "type": "monstre de la Bible",
   "groupe": "Texte",
   "role": "La Bête et le nombre 13",
   "reference": "apocalypse"
  },
  "pmboot": {
   "nom": "Die with your boots on",
   "type": "expression anglaise",
   "groupe": "Culture",
   "role": "Le titre et le refrain",
   "reference": "bootson"
  },
  "pmchar": {
   "nom": "La charge de la brigade légère",
   "type": "bataille de 1854",
   "groupe": "Événement",
   "role": "Le combat raconté",
   "reference": "brigadelegere"
  },
  "pmtenn": {
   "nom": "« The Charge of the Light Brigade »",
   "type": "poème de Tennyson",
   "groupe": "Texte",
   "role": "Le même combat en poème",
   "reference": "tennysoncharge"
  },
  "pmflyn": {
   "nom": "La Charge de la brigade légère",
   "type": "film de 1936",
   "groupe": "Film",
   "role": "Les images du clip",
   "reference": "brigadefilm"
  },
  "pmlac": {
   "nom": "« The Inhabitant of the Lake »",
   "type": "nouvelle de Ramsey Campbell",
   "groupe": "Livre",
   "role": "Une source possible",
   "reference": "habitantlac"
  },
  "pmback": {
   "nom": "Le message à l’envers",
   "type": "technique d’enregistrement",
   "groupe": "Musique",
   "role": "La voix bizarre du début",
   "reference": "backmasking"
  },
  "pmfeu": {
   "nom": "La Guerre du feu",
   "type": "film de Jean-Jacques Annaud",
   "groupe": "Film",
   "role": "Le film du même titre",
   "reference": "guerredufeu"
  },
  "pmmusa": {
   "nom": "Miyamoto Musashi",
   "type": "samouraï japonais",
   "groupe": "Personne",
   "role": "Le guerrier de la chanson",
   "reference": "musashi"
  },
  "pmcinq": {
   "nom": "Le Livre des cinq anneaux",
   "type": "traité de Musashi",
   "groupe": "Livre",
   "role": "La terre, l’eau, le feu et le vent",
   "reference": "cinqanneaux"
  },
  "pmmish": {
   "nom": "Le Soleil et l’Acier",
   "type": "essai de Yukio Mishima",
   "groupe": "Livre",
   "role": "Le titre",
   "reference": "mishimaacier"
  },
  "pmdune": {
   "nom": "Dune",
   "type": "roman de Frank Herbert",
   "groupe": "Livre",
   "role": "La source de la chanson",
   "reference": "dune"
  },
  "pmastu": {
   "nom": "« Asturias »",
   "type": "morceau d’Isaac Albéniz",
   "groupe": "Musique",
   "role": "Un air de guitare",
   "reference": "asturias"
  },
  "nbviki": {
   "nom": "Les Vikings",
   "type": "guerriers et marins scandinaves",
   "groupe": "Personne",
   "role": "Les envahisseurs",
   "reference": "vikings"
  },
  "nbsaxo": {
   "nom": "Les Anglo-Saxons",
   "type": "habitants de l’Angleterre",
   "groupe": "Personne",
   "role": "Le camp du narrateur",
   "reference": "anglosaxons"
  },
  "nbenfa": {
   "nom": "Les Enfants des damnés",
   "type": "film d’horreur de 1964",
   "groupe": "Film",
   "role": "La source de la chanson",
   "reference": "enfantsdamnes"
  },
  "nbvill": {
   "nom": "Le Village des damnés",
   "type": "film d’horreur de 1960",
   "groupe": "Film",
   "role": "Le film d’avant",
   "reference": "villagedamnes"
  },
  "nbsea": {
   "nom": "« Children of the Sea »",
   "type": "chanson de Black Sabbath",
   "groupe": "Musique",
   "role": "Le modèle pour la musique",
   "reference": "childrensea"
  },
  "nbpris": {
   "nom": "Le Prisonnier",
   "type": "série télé britannique",
   "groupe": "Série",
   "role": "La source de la chanson",
   "reference": "leprisonnier"
  },
  "nbacac": {
   "nom": "Acacia Avenue",
   "type": "rue banale par excellence",
   "groupe": "Culture",
   "role": "L’adresse",
   "reference": "acaciaavenue"
  },
  "nbchar": {
   "nom": "« Charlotte the Harlot »",
   "type": "chanson d’Iron Maiden",
   "groupe": "Musique",
   "role": "Le début de l’histoire de Charlotte",
   "reference": "charlotteharlot"
  },
  "nbdami": {
   "nom": "Damien : La Malédiction 2",
   "type": "film d’horreur de 1978",
   "groupe": "Film",
   "role": "Le film avant le cauchemar",
   "reference": "damien2"
  },
  "nbtam": {
   "nom": "« Tam o’ Shanter »",
   "type": "poème de Robert Burns",
   "groupe": "Texte",
   "role": "Une autre inspiration",
   "reference": "tamoshanter"
  },
  "nbapoc": {
   "nom": "L’Apocalypse",
   "type": "dernier livre de la Bible",
   "groupe": "Texte",
   "role": "La voix du début et le nombre 666",
   "reference": "apocalypse"
  },
  "nbnosf": {
   "nom": "Nosferatu le vampire",
   "type": "film muet de 1922",
   "groupe": "Film",
   "role": "Des images du clip",
   "reference": "nosferatufilm"
  },
  "nbguer": {
   "nom": "Les guerres indiennes",
   "type": "conflits en Amérique du Nord",
   "groupe": "Événement",
   "role": "Le combat raconté",
   "reference": "guerresindiennes"
  },
  "nblamo": {
   "nom": "Louis L’Amour",
   "type": "auteur de romans western",
   "groupe": "Personne",
   "role": "Les livres qui ont inspiré le début",
   "reference": "louislamour"
  },
  "nbcris": {
   "nom": "Les Cris",
   "type": "peuple autochtone",
   "groupe": "Personne",
   "role": "Le peuple qui parle au début",
   "reference": "cris"
  },
  "nbpere": {
   "nom": "Le Notre Père",
   "type": "prière chrétienne",
   "groupe": "Texte",
   "role": "Le titre",
   "reference": "notrepere"
  },
  "nbpein": {
   "nom": "La peine de mort",
   "type": "punition",
   "groupe": "Événement",
   "role": "Le sort du prisonnier",
   "reference": "peinedemort"
  },
  "nblife": {
   "nom": "« Life’s Shadow »",
   "type": "chanson du groupe Beckett",
   "groupe": "Musique",
   "role": "Des mots empruntés",
   "reference": "lifesshadow"
  },
  "klides": {
   "nom": "Les ides de mars",
   "type": "jour de la mort de Jules César",
   "groupe": "Événement",
   "role": "Le titre",
   "reference": "idesdemars"
  },
  "klcesa": {
   "nom": "Jules César",
   "type": "pièce de Shakespeare",
   "groupe": "Texte",
   "role": "La phrase célèbre",
   "reference": "cesar"
  },
  "klthun": {
   "nom": "« Thunderburst »",
   "type": "instrumental de Samson",
   "groupe": "Musique",
   "role": "Presque le même morceau, chez un autre groupe",
   "reference": "thunderburst"
  },
  "klmorg": {
   "nom": "Double assassinat dans la rue Morgue",
   "type": "nouvelle d’Edgar Allan Poe",
   "groupe": "Livre",
   "role": "Le titre et les deux victimes",
   "reference": "ruemorgue"
  },
  "klgeng": {
   "nom": "Gengis Khan",
   "type": "chef mongol",
   "groupe": "Personne",
   "role": "Son armée part au combat",
   "reference": "gengiskhan"
  },
  "klfils": {
   "nom": "Le Fils prodigue",
   "type": "histoire de la Bible",
   "groupe": "Texte",
   "role": "Le titre",
   "reference": "filsprodigue"
  },
  "kllami": {
   "nom": "Lamia",
   "type": "monstre de la mythologie grecque",
   "groupe": "Mythe",
   "role": "Celle à qui il demande de l’aide",
   "reference": "lamia"
  },
  "klpurg": {
   "nom": "Le purgatoire",
   "type": "croyance catholique",
   "groupe": "Croyance",
   "role": "Le titre",
   "reference": "purgatoire"
  },
  "iafant": {
   "nom": "Le Fantôme de l’Opéra",
   "type": "roman de Gaston Leroux",
   "groupe": "Livre",
   "role": "Celui à qui la chanson parle",
   "reference": "fantomeopera"
  },
  "iatran": {
   "nom": "La Transylvanie",
   "type": "région de Roumanie",
   "groupe": "Lieu",
   "role": "Le titre",
   "reference": "transylvanie"
  },
  "iadrac": {
   "nom": "Dracula",
   "type": "roman de Bram Stoker",
   "groupe": "Livre",
   "role": "Le vampire de Transylvanie",
   "reference": "draculalivre"
  },
  "iavier": {
   "nom": "La vierge de fer",
   "type": "instrument de torture",
   "groupe": "Objet",
   "role": "Le titre et le nom du groupe",
   "reference": "viergedefer"
  },
  "iamasq": {
   "nom": "L’Homme au masque de fer",
   "type": "film de 1939",
   "groupe": "Film",
   "role": "Là où Steve Harris a trouvé le nom",
   "reference": "masquedeferfilm"
  },
  "siceta": {
   "nom": "C’était demain",
   "type": "film de Nicholas Meyer",
   "groupe": "Film",
   "role": "Le point de départ de la chanson",
   "reference": "cetaitdemain"
  },
  "simort": {
   "nom": "L’expérience de mort imminente",
   "type": "récits de patients",
   "groupe": "Science",
   "role": "Ce que vit l’homme de la chanson",
   "reference": "mortimminente"
  },
  "siange": {
   "nom": "L’Ange de la mort",
   "type": "ange qui vient chercher les mourants",
   "groupe": "Croyance",
   "role": "Celui que l’homme craint de voir venir",
   "reference": "angedelamort"
  },
  "siterr": {
   "nom": "La Terre promise",
   "type": "pays promis dans la Bible",
   "groupe": "Texte",
   "role": "Là où le guide veut l’emmener",
   "reference": "terrepromise"
  },
  "sicour": {
   "nom": "La Solitude du coureur de fond",
   "type": "film de Tony Richardson",
   "groupe": "Film",
   "role": "Le titre et l’histoire",
   "reference": "coureurdefond"
  },
  "sitoug": {
   "nom": "The Tough of the Track",
   "type": "bande dessinée britannique",
   "groupe": "Livre",
   "role": "Les premiers mots de la chanson",
   "reference": "toughtrack"
  },
  "siloup": {
   "nom": "Le loup déguisé en brebis",
   "type": "image de la Bible",
   "groupe": "Texte",
   "role": "Celui qui cache ses péchés",
   "reference": "loupbrebis"
  },
  "sifran": {
   "nom": "L’expédition Franklin",
   "type": "expédition perdue dans l’Arctique",
   "groupe": "Événement",
   "role": "L’histoire vraie, probablement",
   "reference": "franklin"
  },
  "sihein": {
   "nom": "En terre étrangère",
   "type": "roman de Robert A. Heinlein",
   "groupe": "Livre",
   "role": "Le titre",
   "reference": "terreetrangere"
  },
  "sitemp": {
   "nom": "La Tempête",
   "type": "pièce de Shakespeare",
   "groupe": "Livre",
   "role": "L’expression « brave new world »",
   "reference": "tempete"
  },
  "sideja": {
   "nom": "Le déjà-vu",
   "type": "phénomène de la mémoire",
   "groupe": "Science",
   "role": "Le titre et le sujet",
   "reference": "dejavu"
  },
  "sialex": {
   "nom": "Alexandre le Grand",
   "type": "roi de Macédoine",
   "groupe": "Personne",
   "role": "Le héros de la chanson",
   "reference": "alexandre"
  },
  "siphil": {
   "nom": "Philippe II de Macédoine",
   "type": "père d’Alexandre",
   "groupe": "Personne",
   "role": "La voix de l’introduction",
   "reference": "philippe2"
  },
  "sidari": {
   "nom": "Darius III",
   "type": "roi de Perse",
   "groupe": "Personne",
   "role": "L’ennemi d’Alexandre",
   "reference": "darius3"
  },
  "sigaug": {
   "nom": "La bataille de Gaugamèles",
   "type": "victoire d’Alexandre",
   "groupe": "Événement",
   "role": "La bataille d’Arbèles",
   "reference": "gaugameles"
  },
  "sialxi": {
   "nom": "Alexandrie",
   "type": "ville d’Égypte",
   "groupe": "Lieu",
   "role": "La ville qu’il fonde",
   "reference": "alexandrie"
  },
  "sipers": {
   "nom": "Persépolis",
   "type": "cité royale de Perse",
   "groupe": "Lieu",
   "role": "Une de ses conquêtes",
   "reference": "persepolis"
  },
  "sinoeu": {
   "nom": "Le nœud gordien",
   "type": "légende antique",
   "groupe": "Mythe",
   "role": "Le nœud qu’il tranche",
   "reference": "noeudgordien"
  },
  "sibaby": {
   "nom": "Babylone",
   "type": "ville de l’Antiquité",
   "groupe": "Lieu",
   "role": "La ville où il meurt",
   "reference": "babylone"
  }
 },
 "chansons": [
  {
   "id": "caught-somewhere-in-time",
   "no": 1,
   "titre": "Caught Somewhere in Time",
   "duree": "7:27",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un voyage dans le temps, au prix de son âme",
   "texte": "Une voix tente quelqu’un : qu’il se laisse aller et qu’il la suive, même si son âme est en jeu. L’autre semble hésiter, et on ne sait pas ce qu’il choisit. Steve Harris, le bassiste et fondateur du groupe, parle d’un voyage dans le temps qui tourne au cauchemar, à cause d’une machine mal utilisée ou déréglée.",
   "video": "sRqGfIbdJyI",
   "video_type": "piste",
   "sources": [
    "sily",
    "siit"
   ],
   "liens": [
    {
     "element": "siceta",
     "statut": "g",
     "note": "Steve Harris a confirmé s’être inspiré de ce film, dans une interview sur disque vendue avec l’édition japonaise de l’album. Les paroles, elles, ne nomment ni Wells ni Jack l’Éventreur.",
     "sources": [
      "siya"
     ]
    },
    {
     "element": "siloup",
     "statut": "t",
     "ok": "Expression née dans la Bible",
     "note": "La voix compare celui qu’elle tente à un loup déguisé en brebis, qui cache ses péchés. L’expression est devenue courante : rien ne dit que Steve Harris pensait à la Bible.",
     "sources": [
      "sily",
      "silo"
     ]
    }
   ],
   "album": "somewhereintime"
  },
  {
   "id": "wasted-years",
   "no": 2,
   "titre": "Wasted Years",
   "duree": "5:09",
   "paroles": "Paroles : Adrian Smith",
   "bref": "Loin de chez soi",
   "texte": "Un voyageur a vu beaucoup de pays. Il pense à sa maison et ne se reconnaît plus lui-même. Le refrain change de ton : le passé ne reviendra pas, et la meilleure époque est peut-être celle d’aujourd’hui. Le guitariste Adrian Smith l’a écrite après une tournée de près d’un an qui avait épuisé le groupe.",
   "video": "Ij99dud8-0A",
   "video_type": "clip",
   "sources": [
    "sily",
    "siwy",
    "sias",
    "siit"
   ],
   "liens": [],
   "album": "somewhereintime"
  },
  {
   "id": "sea-of-madness",
   "no": 3,
   "titre": "Sea of Madness",
   "duree": "5:44",
   "paroles": "Paroles : Adrian Smith",
   "bref": "Un monde devenu fou",
   "texte": "Dans une rue où brûlent des feux, quelqu’un pleure, à bout. Le narrateur n’arrive pas à accepter ce qu’il voit et s’en va. Le refrain parle d’une mer de folie et de tristesse. Un passage dit pourtant de garder espoir, même quand on tombe. Steve Harris la range d’ailleurs parmi les chansons optimistes de l’album.",
   "video": "4AI7YTHuNr0",
   "video_type": "piste",
   "sources": [
    "sily",
    "siit"
   ],
   "liens": [],
   "album": "somewhereintime"
  },
  {
   "id": "heaven-can-wait",
   "no": 4,
   "titre": "Heaven Can Wait",
   "duree": "7:23",
   "paroles": "Paroles : Steve Harris",
   "bref": "Pas encore prêt à mourir",
   "texte": "Un homme voit d’en haut son propre corps endormi. Il aperçoit un tunnel, une lumière et des gens, et une voix lui propose l’immortalité. Mais il ne se sent pas prêt : le ciel peut attendre. À la fin, il redescend vers la Terre sans savoir s’il est mort, s’il renaît ou s’il rêve.",
   "video": "WKiwU6l6cUY",
   "video_type": "piste",
   "sources": [
    "sily",
    "simr",
    "siit"
   ],
   "liens": [
    {
     "element": "simort",
     "statut": "g",
     "note": "Steve Harris dit s’être inspiré de récits de gens qui, pendant une opération, ont cru quitter leur corps et se voir sur le lit.",
     "sources": [
      "simr",
      "sily"
     ]
    },
    {
     "element": "siange",
     "statut": "n",
     "note": "L’homme se demande si l’Ange de la mort est venu le chercher.",
     "sources": [
      "sily"
     ]
    },
    {
     "element": "siterr",
     "statut": "n",
     "note": "Une voix propose de le mener à la Terre promise. Dans la chanson, c’est une image du paradis.",
     "sources": [
      "sily"
     ]
    }
   ],
   "album": "somewhereintime"
  },
  {
   "id": "the-loneliness-of-the-long-distance-runner",
   "no": 5,
   "titre": "The Loneliness of the Long Distance Runner",
   "duree": "6:33",
   "paroles": "Paroles : Steve Harris",
   "bref": "Courir, mais pour qui ?",
   "texte": "Un coureur avance, épuisé, seul avec ses pensées. Il se force à continuer et ne pense qu’à la victoire. Puis, près de l’arrivée, il se demande si la gloire en vaut la peine et il a envie de perdre exprès. La chanson ne dit pas ce qu’il décide : elle se termine pendant qu’il court encore.",
   "video": "57XXUlUmNkg",
   "video_type": "piste",
   "sources": [
    "sily",
    "siit"
   ],
   "liens": [
    {
     "element": "sicour",
     "statut": "g",
     "note": "Steve Harris dit s’être inspiré d’un vieux film britannique du même titre. Il en retient une idée : il faut continuer d’avancer, même seul, sans se soucier de ce que disent les autres.",
     "sources": [
      "siit",
      "siya"
     ]
    },
    {
     "element": "sitoug",
     "statut": "t",
     "ok": "Même expression, lien non confirmé",
     "note": "La chanson s’ouvre sur ces mots, qui sont aussi le titre d’une bande dessinée anglaise sur un coureur. Le groupe n’en a pas parlé dans les sources consultées.",
     "sources": [
      "sily",
      "siat"
     ]
    }
   ],
   "album": "somewhereintime"
  },
  {
   "id": "stranger-in-a-strange-land",
   "no": 6,
   "titre": "Stranger in a Strange Land",
   "duree": "5:46",
   "paroles": "Paroles : Adrian Smith",
   "bref": "Cent ans sous la glace",
   "texte": "Un homme est parti de chez lui il y a longtemps et s’est perdu dans un pays de glace et de neige. Ses compagnons sont morts, il n’a plus d’espoir, et il parle de son esprit qui erre. Puis le récit change de voix : plus de cent ans après, d’autres hommes trouvent un corps conservé par le froid.",
   "video": "UJsl-bB7lmk",
   "video_type": "clip",
   "sources": [
    "sily",
    "sisl",
    "siit"
   ],
   "liens": [
    {
     "element": "sifran",
     "statut": "m",
     "ok": "Histoire vraie, expédition probable",
     "note": "Steve Harris parle d’un marin retrouvé intact dans la glace de l’Arctique, une histoire lue dans la presse. Il ne nomme pas l’expédition, et certains de ses détails ne collent pas. Wikipédia pense à John Torrington, de l’expédition Franklin : Adrian Smith aurait parlé avec un explorateur lié à la découverte de son corps.",
     "sources": [
      "sisl",
      "siit"
     ]
    },
    {
     "element": "sihein",
     "statut": "s",
     "ok": "Seulement le titre",
     "note": "D’après Steve Harris, le titre vient de ce roman de science-fiction. L’histoire racontée, elle, n’a rien à voir avec le livre.",
     "sources": [
      "siit",
      "sisl"
     ]
    },
    {
     "element": "sitemp",
     "statut": "t",
     "ok": "Expression née chez Shakespeare",
     "note": "L’homme dit qu’il n’y a pas de « brave new world » pour lui, pas de monde merveilleux. L’expression vient de La Tempête. Rien ne dit qu’Adrian Smith pensait à la pièce : elle est devenue courante en anglais.",
     "sources": [
      "sily",
      "sibn"
     ]
    }
   ],
   "album": "somewhereintime"
  },
  {
   "id": "deja-vu",
   "no": 7,
   "titre": "Deja-Vu",
   "duree": "4:53",
   "paroles": "Paroles : Dave Murray et Steve Harris",
   "bref": "J’ai déjà vécu ça",
   "texte": "Quelqu’un demande à l’autre s’il connaît cette sensation : des visages familiers, une conversation qu’on croit avoir déjà eue, l’impression d’avoir déjà été là. Dans le refrain, il dit qu’il la ressent lui-même.",
   "video": "pAheho6pu08",
   "video_type": "piste",
   "sources": [
    "sily",
    "siit",
    "sisg"
   ],
   "liens": [
    {
     "element": "sideja",
     "statut": "n",
     "note": "C’est le titre, et toute la chanson décrit cette sensation. L’anglais utilise l’expression française telle quelle.",
     "sources": [
      "sily",
      "sisg"
     ]
    }
   ],
   "album": "somewhereintime"
  },
  {
   "id": "alexander-the-great",
   "no": 8,
   "titre": "Alexander the Great (356-323 B.C.)",
   "duree": "8:37",
   "paroles": "Paroles : Steve Harris",
   "bref": "Toute une vie de conquêtes",
   "texte": "Un narrateur raconte la vie d’Alexandre : sa naissance en Macédoine, ses victoires sur les Perses, la ville qu’il fonde en Égypte. Puis son armée, épuisée, refuse de le suivre en Inde, et il meurt de fièvre à Babylone. En réalité, ses soldats sont entrés en Inde avec lui, avant de refuser d’aller plus loin.",
   "video": "TvWE30PJ1oE",
   "video_type": "piste",
   "sources": [
    "sily",
    "siit",
    "simr",
    "sial"
   ],
   "liens": [
    {
     "element": "sialex",
     "statut": "g",
     "note": "Steve Harris s’est passionné pour sa vie et a écrit la chanson en deux semaines. Il dit qu’elle repose sur des faits réels et que c’est sa composition la plus ambitieuse. Elle le dit roi à 19 ans ; c’était plutôt 20.",
     "sources": [
      "siit",
      "sily",
      "sial"
     ]
    },
    {
     "element": "siphil",
     "statut": "n",
     "note": "La chanson s’ouvre sur une phrase de Philippe : son fils doit se chercher un autre royaume, le sien est trop petit pour lui. L’écrivain antique Plutarque raconte qu’il l’a dite en voyant Alexandre, tout jeune, dompter le cheval Bucéphale.",
     "sources": [
      "sily",
      "sibu"
     ]
    },
    {
     "element": "sidari",
     "statut": "n",
     "note": "La chanson le montre battu une première fois, en fuite, puis écrasé par Alexandre.",
     "sources": [
      "sily"
     ]
    },
    {
     "element": "sigaug",
     "statut": "n",
     "note": "La chanson l’appelle Arbela, le nom anglais d’Arbèles. C’est là qu’Alexandre bat Darius pour de bon.",
     "sources": [
      "sily",
      "siga"
     ]
    },
    {
     "element": "sialxi",
     "statut": "n",
     "note": "Alexandre prend l’Égypte et y fonde cette ville.",
     "sources": [
      "sily"
     ]
    },
    {
     "element": "sipers",
     "statut": "n",
     "note": "Après Babylone et Suse, Alexandre prend Persépolis, la cité royale.",
     "sources": [
      "sily"
     ]
    },
    {
     "element": "sinoeu",
     "statut": "n",
     "note": "La chanson raconte qu’il tranche ce nœud, attaché au char d’un roi de Phrygie, une région de la Turquie actuelle. Elle place la scène après Persépolis, mais c’était environ trois ans plus tôt.",
     "sources": [
      "sily",
      "sial"
     ]
    },
    {
     "element": "sibaby",
     "statut": "n",
     "note": "Il y entre en vainqueur, et c’est aussi là qu’il meurt de fièvre, dans le dernier vers.",
     "sources": [
      "sily",
      "sial"
     ]
    }
   ],
   "album": "somewhereintime"
  },
  {
   "id": "prowler",
   "no": 1,
   "titre": "Prowler",
   "duree": "3:55",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un rôdeur malsain",
   "texte": "Un homme se promène en ville en regardant les femmes. Puis il se cache dans les buissons, le pantalon ouvert, pour se montrer à une fille. Il répète qu’il a la tête qui tourne. C’est la chanson qui a lancé le groupe : une première version, sortie en 1979, plaisait beaucoup dans un club de Londres.",
   "video": "gJ1jeBNUR4c",
   "video_type": "piste",
   "sources": [
    "ialy",
    "iait",
    "iawp"
   ],
   "liens": [],
   "album": "ironmaiden1980"
  },
  {
   "id": "remember-tomorrow",
   "no": 2,
   "titre": "Remember Tomorrow",
   "duree": "5:28",
   "paroles": "Paroles : Paul Di’Anno",
   "bref": "Une phrase de son grand-père",
   "texte": "Entre des passages très doux et des explosions, quelqu’un repense à ses peines et jure de se relever. Le chanteur, Paul Di’Anno, dit que le titre est une phrase de son grand-père : demain sera peut-être meilleur. Le reste des paroles, lui, ne parle pas de son grand-père.",
   "video": "SMkQYt3u2ac",
   "video_type": "piste",
   "sources": [
    "ialy",
    "iasi",
    "iait"
   ],
   "liens": [],
   "album": "ironmaiden1980"
  },
  {
   "id": "running-free",
   "no": 3,
   "titre": "Running Free",
   "duree": "3:17",
   "paroles": "Paroles : Paul Di’Anno",
   "bref": "Seize ans et sans maison",
   "texte": "Un garçon de seize ans part au volant d’un pick-up, sans argent et sans endroit où aller. Il passe une nuit en prison à Los Angeles. Plus tard, il boit et danse dans un bar, et d’autres garçons lui en veulent. Le chanteur Paul Di’Anno y a mis ses souvenirs d’adolescent rebelle, mais il n’a jamais fait de prison là-bas.",
   "video": "VUHU6CpT2uc",
   "video_type": "piste",
   "sources": [
    "ialy",
    "iarw",
    "iasi"
   ],
   "liens": [],
   "album": "ironmaiden1980"
  },
  {
   "id": "phantom-of-the-opera",
   "no": 4,
   "titre": "Phantom of the Opera",
   "duree": "7:21",
   "paroles": "Paroles : Steve Harris",
   "bref": "Hanté par le Fantôme",
   "texte": "Quelqu’un parle au Fantôme : il le cherche depuis longtemps et sait qu’il se cache derrière un masque. Mais il a aussi très peur de lui et n’arrive pas à résister à son appel. Le Fantôme le suit jusque dans ses rêves et lui abîme l’esprit.",
   "video": "0CHW09rHyiI",
   "video_type": "piste",
   "sources": [
    "ialy",
    "iait",
    "iawp"
   ],
   "liens": [
    {
     "element": "iafant",
     "statut": "n",
     "note": "Le Fantôme est nommé dans les paroles, avec son masque et le rideau de la scène. Le bassiste Steve Harris dit l’avoir écrite par amour des films d’horreur. Le magazine Kerrang! pense donc au film de 1962, d’autres au roman.",
     "sources": [
      "ialy",
      "iagm",
      "ialo",
      "iake"
     ]
    }
   ],
   "album": "ironmaiden1980"
  },
  {
   "id": "transylvania",
   "no": 5,
   "titre": "Transylvania",
   "duree": "4:04",
   "paroles": "Musique : Steve Harris",
   "bref": "En route pour le pays des vampires",
   "texte": "Un instrumental rapide, avec plusieurs changements de rythme et des guitares qui se répondent. Steve Harris, le bassiste et fondateur du groupe, avait prévu du chant, mais le groupe aimait tellement le morceau comme ça qu’il n’a jamais écrit de paroles.",
   "video": "eBjpR6EczeU",
   "video_type": "piste",
   "sources": [
    "iait",
    "ialo",
    "iawp"
   ],
   "liens": [
    {
     "element": "iatran",
     "statut": "n",
     "ok": "C’est le titre",
     "note": "Transylvania est le nom anglais de cette région. Le groupe n’a pas expliqué ce choix dans les sources consultées.",
     "sources": [
      "iasg"
     ]
    },
    {
     "element": "iadrac",
     "statut": "m",
     "ok": "Allusion possible, non confirmée",
     "note": "Le nom de la région fait tout de suite penser à ce vampire, et Steve Harris adore les films d’horreur. C’est l’idée d’un site de fans, pas du groupe.",
     "sources": [
      "iasg",
      "iagm"
     ]
    }
   ],
   "album": "ironmaiden1980",
   "no_paroles": 1
  },
  {
   "id": "strange-world",
   "no": 6,
   "titre": "Strange World",
   "duree": "5:47",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un monde où personne ne vieillit",
   "texte": "Quelqu’un s’évade dans un monde de rêve. Il y voit des choses impossibles dans le ciel, et personne n’y vieillit. Il s’y dit heureux, mais il pleure en silence et demande si on l’entend appeler.",
   "video": "_fkD-jzgMXE",
   "video_type": "piste",
   "sources": [
    "ialy",
    "iait",
    "iawp"
   ],
   "liens": [],
   "album": "ironmaiden1980"
  },
  {
   "id": "charlotte-the-harlot",
   "no": 7,
   "titre": "Charlotte the Harlot",
   "duree": "4:13",
   "paroles": "Paroles : Dave Murray",
   "bref": "Charlotte l’a laissé seul",
   "texte": "Un homme parle à Charlotte, une prostituée. Il la désire et il lui en veut : elle lui avait dit qu’elle l’aimait, puis elle l’a laissé. Le guitariste Dave Murray dit être parti d’une histoire vraie. Charlotte revient dans trois autres chansons du groupe, dont « 22 Acacia Avenue ».",
   "video": "cAi-pUeZBrE",
   "video_type": "piste",
   "sources": [
    "ialy",
    "iawp",
    "iait"
   ],
   "liens": [],
   "album": "ironmaiden1980"
  },
  {
   "id": "iron-maiden",
   "no": 8,
   "titre": "Iron Maiden",
   "duree": "3:34",
   "paroles": "Paroles : Steve Harris",
   "bref": "Personne ne lui échappe",
   "texte": "Un inconnu attire quelqu’un chez lui, avec des envies de meurtre. Le refrain prévient que personne n’échappera à la vierge de fer. La chanson porte le nom du groupe, qui la joue à tous ses concerts, souvent pour finir.",
   "video": "MXuD3cZUpm8",
   "video_type": "piste",
   "sources": [
    "ialy",
    "iait",
    "iawp"
   ],
   "liens": [
    {
     "element": "iavier",
     "statut": "n",
     "note": "Iron Maiden est le nom anglais de cet instrument. En 1981, Steve Harris racontait l’avoir vu dans un film et avoir trouvé que le nom allait bien avec sa musique.",
     "sources": [
      "ialy",
      "iagm"
     ]
    },
    {
     "element": "iamasq",
     "statut": "g",
     "ok": "Origine du nom du groupe",
     "note": "Steve Harris a raconté que le nom lui est venu après avoir vu L’Homme au masque de fer à la télévision. Le titre lui a fait penser à la vierge de fer. Il en existe plusieurs versions. D’après Wikipédia, c’était celle de 1939.",
     "sources": [
      "iagr",
      "iamw"
     ]
    }
   ],
   "album": "ironmaiden1980"
  },
  {
   "id": "the-ides-of-march",
   "no": 1,
   "titre": "The Ides of March",
   "duree": "1:45",
   "paroles": "Musique : Steve Harris",
   "bref": "Le morceau d’avant-concert",
   "texte": "Un instrumental très court, avec des guitares et une batterie bien en avant. Le groupe le passait dans les haut-parleurs juste avant de monter sur scène, puis enchaînait avec « Wrathchild ».",
   "video": "LM6hRQO3vpI",
   "video_type": "piste",
   "sources": [
    "klit",
    "klwp"
   ],
   "liens": [
    {
     "element": "klides",
     "statut": "n",
     "ok": "C’est le titre",
     "note": "Le titre est le nom anglais de ce jour. Le groupe n’a pas expliqué ce choix dans les sources consultées.",
     "sources": [
      "klie",
      "klan"
     ]
    },
    {
     "element": "klcesa",
     "statut": "t",
     "ok": "Mêmes mots, allusion possible",
     "note": "Dans la pièce, un devin prévient César de se méfier des ides de mars. C’est une scène très célèbre.",
     "sources": [
      "klan",
      "klie"
     ]
    },
    {
     "element": "klthun",
     "statut": "m",
     "ok": "Presque le même morceau",
     "note": "Le morceau date de 1977, quand le batteur Thunderstick jouait dans Iron Maiden. Passé chez Samson, il l’a sorti en 1980 sous un autre nom, avec Steve Harris parmi les auteurs. Sur la version d’Iron Maiden, Steve Harris signe seul.",
     "sources": [
      "klwp",
      "klho"
     ]
    }
   ],
   "album": "killers",
   "no_paroles": 1
  },
  {
   "id": "wrathchild",
   "no": 2,
   "titre": "Wrathchild",
   "duree": "2:55",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un fils cherche son père",
   "texte": "Un jeune homme a grandi dans la colère et la violence, sans jamais connaître son père. Il le cherche partout et rien ne l’arrêtera : s’il ne trouve pas la paix, il deviendra fou. C’est une des toutes premières chansons écrites par Steve Harris, le bassiste et chef du groupe.",
   "video": "Cgcm7OWQvg8",
   "video_type": "piste",
   "sources": [
    "klly",
    "klwp"
   ],
   "liens": [],
   "album": "killers"
  },
  {
   "id": "murders-in-the-rue-morgue",
   "no": 3,
   "titre": "Murders in the Rue Morgue",
   "duree": "4:18",
   "paroles": "Paroles : Steve Harris",
   "bref": "Accusé d’un double meurtre",
   "texte": "À Paris, la nuit, un homme entend un cri et trouve deux filles assassinées. Il a peut-être du sang sur les mains, les passants le croient coupable, et il ne sait pas s’expliquer en français. Il fuit vers l’Italie, la police derrière lui. À la fin, un doute : son médecin lui a dit qu’il avait déjà fait ça.",
   "video": "sedQNTpZ7A0",
   "video_type": "piste",
   "sources": [
    "klly",
    "klwp"
   ],
   "liens": [
    {
     "element": "klmorg",
     "statut": "s",
     "note": "Le chanteur Paul Di’Anno dit que Steve Harris s’est inspiré de cette nouvelle. La chanson garde le titre et les deux mortes, mais invente la suite : chez Poe, le héros est le détective, pas un fuyard.",
     "sources": [
      "klsi",
      "klrm",
      "klrw"
     ]
    }
   ],
   "album": "killers"
  },
  {
   "id": "another-life",
   "no": 4,
   "titre": "Another Life",
   "duree": "3:23",
   "paroles": "Paroles : Steve Harris",
   "bref": "Des voix dans la nuit",
   "texte": "Couché dans son lit, un homme entend des voix et leur demande ce qu’elles attendent de lui. Il voudrait partir loin. Il est si épuisé qu’il n’a plus envie de vivre. Le même couplet revient plusieurs fois, comme une idée qui tourne en rond.",
   "video": "qvPSf2_equ4",
   "video_type": "piste",
   "sources": [
    "klly",
    "klwp"
   ],
   "liens": [],
   "album": "killers"
  },
  {
   "id": "genghis-khan",
   "no": 5,
   "titre": "Genghis Khan",
   "duree": "3:07",
   "paroles": "Musique : Steve Harris",
   "bref": "Une armée part au combat",
   "texte": "Un instrumental rapide, avec une cassure brutale au milieu. Steve Harris aurait pu y mettre du chant, mais il trouvait que ça l’aurait encombré. Il n’y a pas de solo de guitare non plus.",
   "video": "tPUypo-aKDc",
   "video_type": "piste",
   "sources": [
    "klit",
    "klwp"
   ],
   "liens": [
    {
     "element": "klgeng",
     "statut": "c",
     "note": "Steve Harris dit que la musique devait faire sentir l’armée de Gengis Khan qui part à la bataille.",
     "sources": [
      "klit"
     ]
    }
   ],
   "album": "killers",
   "no_paroles": 1
  },
  {
   "id": "innocent-exile",
   "no": 6,
   "titre": "Innocent Exile",
   "duree": "3:53",
   "paroles": "Paroles : Steve Harris",
   "bref": "En fuite, mais innocent",
   "texte": "Un homme est en fuite, perdu et fatigué. Il a enfreint la loi, mais on l’accuse d’avoir tué une femme, et il jure que c’est faux. Il s’adresse à quelqu’un qui l’a laissé tomber au pire moment, et à cause de qui on l’accuse. C’est une des premières chansons du groupe.",
   "video": "tqx6qA8SgdM",
   "video_type": "piste",
   "sources": [
    "klly",
    "klit",
    "klwp"
   ],
   "liens": [],
   "album": "killers"
  },
  {
   "id": "killers",
   "no": 7,
   "titre": "Killers",
   "duree": "5:01",
   "paroles": "Paroles : Paul Di’Anno",
   "bref": "Dans la tête d’un tueur",
   "texte": "Une personne marche dans le métro, suivie par un tueur. Puis c’est le tueur qui parle : une voix en lui le pousse à tuer, et il y prend plaisir. Il se demande un instant ce qu’il a fait. À la fin, la scène du métro revient, racontée par lui, et il rit. Les paroles sont du chanteur, Paul Di’Anno.",
   "video": "00paLybdCak",
   "video_type": "piste",
   "sources": [
    "klly",
    "klit",
    "klwp"
   ],
   "liens": [],
   "album": "killers"
  },
  {
   "id": "prodigal-son",
   "no": 8,
   "titre": "Prodigal Son",
   "duree": "6:13",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un homme maudit demande de l’aide",
   "texte": "Un homme supplie Lamia de l’aider. Il s’est mêlé de magie, il le regrette et il croit que le diable tient son âme. Il sent qu’il devient mauvais et il a très peur. Une chanson calme, surtout acoustique.",
   "video": "iiLM3Ni5v-g",
   "video_type": "piste",
   "sources": [
    "klly",
    "klwp"
   ],
   "liens": [
    {
     "element": "kllami",
     "statut": "n",
     "note": "C’est le nom que l’homme appelle au secours. Les paroles ne disent pas qui elle est, mais c’est aussi celui d’un monstre grec, ce qui va bien avec le diable et la magie.",
     "sources": [
      "klly",
      "klpr"
     ]
    },
    {
     "element": "klfils",
     "statut": "t",
     "ok": "Même titre, même regret",
     "note": "Le titre est le nom anglais de cette histoire. Dans les deux cas, un homme regrette ses fautes et demande de l’aide, mais la chanson ne raconte pas celle de la Bible.",
     "sources": [
      "klpr",
      "klly"
     ]
    }
   ],
   "album": "killers"
  },
  {
   "id": "purgatory",
   "no": 9,
   "titre": "Purgatory",
   "duree": "3:20",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un rêve au-dessus des nuages",
   "texte": "Quelqu’un rêve de lieux et de vies qu’il n’a jamais connus. Il a l’impression de flotter au-dessus des nuages et que son corps se détache de son âme. Il demande qu’on l’emmène très loin. C’est une vieille chanson du groupe, « Floating », avec des paroles changées.",
   "video": "Fp9RsgJ_AP0",
   "video_type": "piste",
   "sources": [
    "klly",
    "klit",
    "klpw"
   ],
   "liens": [
    {
     "element": "klpurg",
     "statut": "t",
     "ok": "Dans le titre seulement",
     "note": "Le mot n’est jamais dans les paroles. Elles décrivent quand même un corps et une âme qui se séparent.",
     "sources": [
      "klly"
     ]
    }
   ],
   "album": "killers"
  },
  {
   "id": "drifter",
   "no": 10,
   "titre": "Drifter",
   "duree": "4:48",
   "paroles": "Paroles : Steve Harris",
   "bref": "Toujours ailleurs",
   "texte": "Un homme qui ne tient pas en place demande à la personne qu’il aime de l’emmener ailleurs. Il promet de la rassurer, mais il veut garder sa vie errante et chanter. À la fin, il invite à chanter avec lui. Le titre veut dire « vagabond ». En concert, le groupe l’étirait pour faire chanter le public.",
   "video": "_Kcih7nesqI",
   "video_type": "piste",
   "sources": [
    "klly",
    "klit",
    "klwp"
   ],
   "liens": [],
   "album": "killers"
  },
  {
   "id": "invaders",
   "no": 1,
   "titre": "Invaders",
   "duree": "3:23",
   "paroles": "Paroles : Steve Harris",
   "bref": "Les Vikings débarquent",
   "texte": "Des bateaux vikings approchent de la côte. Un Saxon appelle les siens à se battre et on envoie chercher des renforts, mais la bataille est perdue. Les survivants doivent fuir pour pouvoir se battre un autre jour. Elle développe une vieille chanson du groupe, « Invasion ».",
   "video": "ttYYODfH-QY",
   "video_type": "piste",
   "sources": [
    "nbly",
    "nblw",
    "nbwp"
   ],
   "liens": [
    {
     "element": "nbviki",
     "statut": "g",
     "note": "Le bassiste Steve Harris, qui l’a écrite, dit que la chanson raconte l’invasion de l’Angleterre. Les envahisseurs sont les Vikings, nommés dans les paroles.",
     "sources": [
      "nbit",
      "nbly"
     ]
    },
    {
     "element": "nbsaxo",
     "statut": "g",
     "note": "L’histoire est vue par un Saxon, selon Steve Harris. On est donc du côté de ceux qui perdent.",
     "sources": [
      "nbit",
      "nbly"
     ]
    }
   ],
   "album": "numberofthebeast"
  },
  {
   "id": "children-of-the-damned",
   "no": 2,
   "titre": "Children of the Damned",
   "duree": "4:35",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un être au regard dangereux",
   "texte": "Un être au regard menaçant finit brûlé vif, et il rit dans les flammes. La chanson s’adresse ensuite aux autres enfants maudits : ils brûleront comme lui, sans pouvoir y échapper.",
   "video": "7SWSaJzk58U",
   "video_type": "piste",
   "sources": [
    "nbly",
    "nblw",
    "nbwp"
   ],
   "liens": [
    {
     "element": "nbenfa",
     "statut": "g",
     "note": "La chanson a le titre anglais du film. Steve Harris dit qu’elle s’en inspire, mais assez librement.",
     "sources": [
      "nblw",
      "nbit",
      "nbedw"
     ]
    },
    {
     "element": "nbvill",
     "statut": "m",
     "ok": "Premier film, cité par la presse",
     "note": "Les Enfants des damnés est la suite de ce film. Plusieurs articles citent les deux comme source de la chanson.",
     "sources": [
      "nblw",
      "nbwp"
     ]
    },
    {
     "element": "nbsea",
     "statut": "s",
     "note": "Le chanteur Bruce Dickinson dit que la musique a été très influencée par cette chanson, surtout sa construction.",
     "sources": [
      "nbih",
      "nblw"
     ]
    }
   ],
   "album": "numberofthebeast"
  },
  {
   "id": "the-prisoner",
   "no": 3,
   "titre": "The Prisoner",
   "duree": "6:02",
   "paroles": "Paroles : Smith et Harris",
   "bref": "Un homme refuse d’être un numéro",
   "texte": "Un prisonnier s’est échappé et on le poursuit. Il court sans s’arrêter et se dit prêt à tuer pour se venger. Il est libre, ne veut plus être un numéro et refuse qu’on l’enferme de nouveau.",
   "video": "F-uQmvoIzW4",
   "video_type": "piste",
   "sources": [
    "nbprl",
    "nbly",
    "nbwp"
   ],
   "liens": [
    {
     "element": "nbpris",
     "statut": "s",
     "ok": "On l’entend au début",
     "note": "La chanson s’ouvre sur le générique de la série, où le héros crie qu’il n’est pas un numéro. Il a fallu téléphoner à l’acteur Patrick McGoohan pour avoir son accord. Il a demandé le nom du groupe, a dit oui et a raccroché.",
     "sources": [
      "nbih",
      "nblw"
     ]
    }
   ],
   "album": "numberofthebeast"
  },
  {
   "id": "22-acacia-avenue",
   "no": 4,
   "titre": "22 Acacia Avenue",
   "duree": "6:36",
   "paroles": "Paroles : Harris et Smith",
   "bref": "L’adresse de Charlotte",
   "texte": "Le narrateur donne l’adresse de Charlotte, une prostituée de Londres, aux hommes qui se sentent seuls. Puis il s’adresse à elle : en vieillissant elle le regrettera, elle se met en danger et on la maltraite. À la fin, il l’emmène avec lui. Le guitariste Adrian Smith avait écrit une première version à 18 ans, pour son ancien groupe, Urchin.",
   "video": "t7LKvIZHkQw",
   "video_type": "piste",
   "sources": [
    "nbacl",
    "nblw",
    "nbwp"
   ],
   "liens": [
    {
     "element": "nbchar",
     "statut": "g",
     "note": "Steve Harris dit que c’est un prolongement de cette chanson. Il précise que les deux sont ironiques : elles se moquent des groupes qui jouent les machos avec les femmes.",
     "sources": [
      "nblw",
      "nbit",
      "nbimw"
     ]
    },
    {
     "element": "nbacac",
     "statut": "n",
     "note": "Pour un Anglais, cette adresse évoque une rue sans histoire. C’est justement là que travaille Charlotte.",
     "sources": [
      "nbacw",
      "nbacl"
     ]
    }
   ],
   "album": "numberofthebeast"
  },
  {
   "id": "the-number-of-the-beast",
   "no": 5,
   "titre": "The Number of the Beast",
   "duree": "4:50",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un cauchemar avec le Diable",
   "texte": "Un homme ne sait plus s’il a rêvé. La nuit, il a vu des torches, des chants et un rituel pour le Diable. Il veut prévenir la police, mais il se sent attiré. À la fin, c’est sans doute la Bête qui parle : elle reviendra et prendra possession de ton corps.",
   "video": "WxnN05vOuSM",
   "video_type": "clip",
   "sources": [
    "nbly",
    "nbnsw",
    "nbwp"
   ],
   "liens": [
    {
     "element": "nbdami",
     "statut": "g",
     "note": "Steve Harris a fait un cauchemar après avoir regardé ce film tard le soir. Il en a tiré la chanson.",
     "sources": [
      "nbnsw",
      "nblw"
     ]
    },
    {
     "element": "nbtam",
     "statut": "g",
     "note": "L’autre inspiration citée par Steve Harris. Dans les deux histoires, un homme tombe la nuit sur une fête du Diable.",
     "sources": [
      "nbrs",
      "nbtaw",
      "nbnsw"
     ]
    },
    {
     "element": "nbapoc",
     "statut": "n",
     "ok": "On l’entend au début",
     "note": "La voix du début lit deux passages de ce livre, dont celui sur le 666, le nombre de la Bête. Le groupe voulait l’acteur Vincent Price, mais il était trop cher. C’est Barry Clayton qu’on entend.",
     "sources": [
      "nbnsw"
     ]
    },
    {
     "element": "nbnosf",
     "statut": "n",
     "ok": "On le voit dans le clip",
     "note": "Le clip montre des extraits de vieux films de monstres, dont celui-ci.",
     "sources": [
      "nbnsw"
     ]
    }
   ],
   "album": "numberofthebeast"
  },
  {
   "id": "run-to-the-hills",
   "no": 6,
   "titre": "Run to the Hills",
   "duree": "3:53",
   "paroles": "Paroles : Steve Harris",
   "bref": "Les colons contre les autochtones",
   "texte": "Au début, un autochtone raconte l’arrivée des Blancs, qui tuent les siens et prennent de quoi vivre. Puis ce sont les soldats qui parlent, fiers de leur chasse. À la fin, un témoin décrit les massacres et l’alcool vendu aux vaincus. Le refrain leur crie de fuir.",
   "video": "86URGgqONvA",
   "video_type": "clip",
   "sources": [
    "nbly",
    "nbrhs",
    "nbrhw"
   ],
   "liens": [
    {
     "element": "nbguer",
     "statut": "n",
     "note": "C’est le sujet de la chanson. Steve Harris voulait aussi que la musique donne l’impression de chevaux au galop.",
     "sources": [
      "nbly",
      "nbrhs",
      "nbrhw"
     ]
    },
    {
     "element": "nblamo",
     "statut": "g",
     "note": "Steve Harris lisait beaucoup ses romans. Il dit que les premières lignes de la chanson viennent de là. Il n’avait encore jamais mis les pieds en Amérique.",
     "sources": [
      "nbrs"
     ]
    },
    {
     "element": "nbcris",
     "statut": "n",
     "note": "C’est le seul peuple nommé dans les paroles. Ils se sont battus, mais ont été submergés.",
     "sources": [
      "nbly",
      "nbrhs"
     ]
    }
   ],
   "album": "numberofthebeast"
  },
  {
   "id": "gangland",
   "no": 7,
   "titre": "Gangland",
   "duree": "3:49",
   "paroles": "Paroles : Smith et Burr",
   "bref": "Traqué par les gangs",
   "texte": "La chanson parle à un homme traqué par des tueurs. Il se cache et tremble devant son propre reflet. Elle lui rappelle le temps où il était libre et heureux. Le bassiste Steve Harris a regretté de l’avoir mise sur l’album : il aurait préféré « Total Eclipse », une autre chanson du groupe.",
   "video": "viKML-1iIXQ",
   "video_type": "piste",
   "sources": [
    "nbly",
    "nbrhw",
    "nbwp"
   ],
   "liens": [],
   "album": "numberofthebeast"
  },
  {
   "id": "hallowed-be-thy-name",
   "no": 8,
   "titre": "Hallowed Be Thy Name",
   "duree": "7:11",
   "paroles": "Paroles : Steve Harris",
   "bref": "Les dernières heures d’un condamné",
   "texte": "Un prisonnier attend d’être pendu. Il a toujours cru en Dieu, mais à deux heures de la mort, il n’est plus sûr de rien. Il a peur et pleure, puis se calme peu à peu. À la fin, il semble parler après sa mort : il dit que son âme vit toujours et que la vie sur terre n’était qu’une étrange illusion.",
   "video": "55ISbbSopXA",
   "video_type": "piste",
   "sources": [
    "nbhal",
    "nbit",
    "nbwp"
   ],
   "liens": [
    {
     "element": "nbpein",
     "statut": "g",
     "note": "Steve Harris dit que la chanson parle d’un prisonnier dans le couloir de la mort, qui se met à douter deux heures avant la fin.",
     "sources": [
      "nbit",
      "nbhal"
     ]
    },
    {
     "element": "nbpere",
     "statut": "n",
     "note": "Le titre est une phrase de cette prière : « que ton nom soit sanctifié ».",
     "sources": [
      "nbhaw",
      "nbhal"
     ]
    },
    {
     "element": "nblife",
     "statut": "m",
     "ok": "Emprunt établi, réglé à l’amiable",
     "note": "Quelques vers viennent de cette chanson, que Steve Harris avait vue en concert adolescent. Un de ses auteurs a poursuivi le groupe, et l’affaire s’est réglée hors du tribunal en 2018.",
     "sources": [
      "nbhaw"
     ]
    }
   ],
   "album": "numberofthebeast"
  },
  {
   "id": "where-eagles-dare",
   "no": 1,
   "titre": "Where Eagles Dare",
   "duree": "6:12",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un commando dans les Alpes",
   "texte": "Une nuit de tempête, des soldats sautent en parachute au-dessus des Alpes. Ils doivent prendre une forteresse perchée, où seul un téléphérique peut monter. Des cris et des coups de feu éclatent dans la vallée, puis ils s’échappent, mission accomplie.",
   "video": "DOGM6FfHYyM",
   "video_type": "piste",
   "sources": [
    "pmwel",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmaigl",
     "statut": "s",
     "note": "La chanson a le titre anglais du film et raconte la même mission. En 1993, le chanteur Bruce Dickinson l’a résumée en disant que Clint Eastwood, un des acteurs, réparerait tout ce qui va mal dans le monde.",
     "sources": [
      "pmfq",
      "pmwew"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "revelations",
   "no": 2,
   "titre": "Revelations",
   "duree": "6:49",
   "paroles": "Paroles : Bruce Dickinson",
   "bref": "Prière, tarot et magie",
   "texte": "La chanson commence comme une prière pour un pays mal dirigé. Elle mélange ensuite des images de plusieurs religions : un pendu qui sourit, un serpent, le Nil, le soleil et la lune. Bruce Dickinson parle d’une chanson sur la religion, mais vue du côté de la magie et de l’alchimie.",
   "video": "jRqPFEb3CLs",
   "video_type": "piste",
   "sources": [
    "pmrel",
    "pmrsf",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmhymn",
     "statut": "g",
     "note": "Le premier couplet est celui de l’hymne. Bruce Dickinson l’avait appris à l’école et trouvait que ses mots restaient actuels.",
     "sources": [
      "pmrsf",
      "pmvt",
      "pmbg"
     ]
    },
    {
     "element": "pmpend",
     "statut": "g",
     "note": "Bruce Dickinson dit que le pendu des paroles est la carte du tarot, et que son sourire vient de la tradition hindoue, où il porterait chance.",
     "sources": [
      "pmvt"
     ]
    },
    {
     "element": "pmkund",
     "statut": "g",
     "note": "Le venin qui remonte dans la colonne vertébrale, c’est elle. Bruce Dickinson l’a confirmé.",
     "sources": [
      "pmvt"
     ]
    },
    {
     "element": "pmcrow",
     "statut": "m",
     "ok": "Influence citée par la presse",
     "note": "Plusieurs livres et sites voient ses idées dans les paroles. Bruce Dickinson s’est beaucoup intéressé à Crowley : il a même écrit le scénario d’un film sur lui, sorti en 2008.",
     "sources": [
      "pmrsf",
      "pmvt"
     ]
    },
    {
     "element": "pmapoc",
     "statut": "t",
     "ok": "Même titre, clin d’œil probable",
     "note": "En anglais, ce livre de la Bible s’appelle « Revelation ». Un de ses passages est imprimé dans la pochette de l’album, avec un mot changé : « pain » (douleur) y devient « brain » (cerveau).",
     "sources": [
      "pmapw",
      "pmwp"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "flight-of-icarus",
   "no": 3,
   "titre": "Flight of Icarus",
   "duree": "3:50",
   "paroles": "Paroles : Smith et Dickinson",
   "bref": "Un garçon vole vers le soleil",
   "texte": "À l’aube, un vieil homme au regard étrange appelle à voler jusqu’au soleil. Un garçon sort de la foule et s’élance, au nom de son père. En plein vol, il se sent trahi par lui. Ses ailes tombent en cendres, et on comprend qu’il va mourir.",
   "video": "p4w2BZXL6Ss",
   "video_type": "clip",
   "sources": [
    "pmicl",
    "pmvt",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmicar",
     "statut": "g",
     "note": "Dans le mythe, Icare désobéit à son père. Ici, c’est un vieil homme, sans doute son père, qui le pousse à voler. Bruce Dickinson dit avoir changé l’histoire pour parler de la révolte des adolescents.",
     "sources": [
      "pmvt",
      "pmicl"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "die-with-your-boots-on",
   "no": 4,
   "titre": "Die with Your Boots On",
   "duree": "5:27",
   "paroles": "Paroles : Bruce Dickinson",
   "bref": "Ne pas écouter les prophètes",
   "texte": "Des prophètes de malheur annoncent la guerre et la fin du monde pour faire peur aux gens. La chanson répond de ne pas trembler : l’avenir dépend de ce qu’on fait, pas des prédictions. Et s’il faut mourir, autant que ce soit debout.",
   "video": "eeJu_eQPKKI",
   "video_type": "piste",
   "sources": [
    "pmdil",
    "pmbg",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmboot",
     "statut": "n",
     "note": "C’est le titre et le refrain : affronter la mort debout, au lieu de vivre dans la peur.",
     "sources": [
      "pmdil",
      "pmdis"
     ]
    },
    {
     "element": "pmnost",
     "statut": "m",
     "ok": "Un prophète français, sans son nom",
     "note": "Les paroles parlent d’un Français qui annonce des tremblements de terre, la famine et un chef de guerre. Il n’est pas nommé, mais c’est tout le portrait de Nostradamus.",
     "sources": [
      "pmdil",
      "pmbg"
     ]
    },
    {
     "element": "pmbete",
     "statut": "t",
     "ok": "Mêmes mots, allusion probable",
     "note": "Les paroles associent le nombre 13 à une Bête qui se lève. Dans la Bible, la Bête sort de la mer au chapitre 13 de l’Apocalypse.",
     "sources": [
      "pmdil",
      "pmbew"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "the-trooper",
   "no": 5,
   "titre": "The Trooper",
   "duree": "4:12",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un cavalier fonce vers les canons",
   "texte": "Un cavalier raconte sa dernière charge. Le clairon sonne et il fonce sur les canons russes pendant que ses camarades tombent. Un soldat ennemi le vise et tire, et son cheval s’écroule sous lui. Il reste seul par terre, oublié de tous, et meurt en regardant le ciel.",
   "video": "X4bgXH3sJ2Q",
   "video_type": "clip",
   "sources": [
    "pmtrl",
    "pmtrh",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmchar",
     "statut": "g",
     "note": "Steve Harris dit que la chanson parle de la guerre de Crimée, et que le début imite les chevaux au galop pendant cette charge.",
     "sources": [
      "pmtrh",
      "pmtrw"
     ]
    },
    {
     "element": "pmtenn",
     "statut": "m",
     "ok": "Source citée par la presse",
     "note": "Le poème raconte la même charge. Il salue toute la troupe, alors que la chanson se met à la place d’un seul cavalier.",
     "sources": [
      "pmtrw",
      "pmtro"
     ]
    },
    {
     "element": "pmflyn",
     "statut": "m",
     "ok": "On le voit dans le clip",
     "note": "Le clip reprend des scènes de bataille du film. La BBC les trouvait trop violentes et a refusé de le passer sans coupures.",
     "sources": [
      "pmtrw",
      "pmtro"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "still-life",
   "no": 6,
   "titre": "Still Life",
   "duree": "4:57",
   "paroles": "Paroles : Murray et Harris",
   "bref": "Des visages au fond de l’eau",
   "texte": "Un homme passe des heures devant une mare, où il voit des visages qui l’appellent. On le croit fou, et il fait des cauchemars. À la fin, il veut entraîner quelqu’un avec lui au fond de l’eau. Steve Harris, le bassiste, dit que l’idée vient de la peur de se noyer.",
   "video": "q3FykOVl9lg",
   "video_type": "piste",
   "sources": [
    "pmsll",
    "pmbg",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmback",
     "statut": "s",
     "ok": "On l’entend au début",
     "note": "On accusait le groupe d’être sataniste. Pour se moquer, il a mis une voix à l’envers avant la chanson : le batteur Nicko McBrain, ivre, refait une imitation comique du dictateur ougandais Idi Amin Dada.",
     "sources": [
      "pmwp",
      "pmvt"
     ]
    },
    {
     "element": "pmlac",
     "statut": "m",
     "ok": "Ressemblance signalée par la presse",
     "note": "On dit souvent que la chanson vient de cette nouvelle. Steve Harris ne l’a jamais confirmé ni démenti.",
     "sources": [
      "pmvt",
      "pmwp"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "quest-for-fire",
   "no": 7,
   "titre": "Quest for Fire",
   "duree": "3:42",
   "paroles": "Paroles : Steve Harris",
   "bref": "La préhistoire et le feu",
   "texte": "À la préhistoire, le feu est le bien le plus précieux. Des tribus se battent pour le voler. Quand le leur s’éteint, des hommes traversent forêts et marais pour en trouver un autre, sans savoir qu’on peut en allumer un soi-même. Les dinosaures des paroles, eux, avaient disparu depuis longtemps.",
   "video": "qFD0eo-hErU",
   "video_type": "piste",
   "sources": [
    "pmqfl",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmfeu",
     "statut": "t",
     "ok": "Même titre et même histoire",
     "note": "La chanson porte le titre anglais du film, sorti deux ans plus tôt, et suit la même quête.",
     "sources": [
      "pmqfw",
      "pmwp"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "sun-and-steel",
   "no": 8,
   "titre": "Sun and Steel",
   "duree": "3:27",
   "paroles": "Paroles : Bruce Dickinson",
   "bref": "La vie d’un samouraï",
   "texte": "Le portrait d’un guerrier qui a tué dès l’adolescence et qui consacre sa vie au sabre. Il n’a pas peur de mourir : pour lui, la vie est un cycle qui ne s’arrête jamais vraiment.",
   "video": "wc23MVePGhg",
   "video_type": "piste",
   "sources": [
    "pmsul",
    "pmbg",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmmusa",
     "statut": "m",
     "ok": "Même vie, sans son nom",
     "note": "Il n’est pas nommé, mais tout correspond : le premier duel à 13 ans, le sabre et les éléments de son livre.",
     "sources": [
      "pmsul",
      "pmmuw",
      "pmbg"
     ]
    },
    {
     "element": "pmcinq",
     "statut": "t",
     "ok": "Mêmes mots, allusion très probable",
     "note": "Les paroles citent la terre, l’eau, le feu et le vent, dans le même ordre que les quatre premières parties du livre.",
     "sources": [
      "pmsul",
      "pmvt"
     ]
    },
    {
     "element": "pmmish",
     "statut": "t",
     "ok": "Même titre, emprunt probable",
     "note": "La chanson a le titre anglais de cet essai. Contrairement à ce qu’on lit souvent, l’essai ne raconte pas la vie de Musashi.",
     "sources": [
      "pmmiw",
      "pmwp"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "to-tame-a-land",
   "no": 9,
   "titre": "To Tame a Land",
   "duree": "7:28",
   "paroles": "Paroles : Steve Harris",
   "bref": "Le roi d’une planète de sable",
   "texte": "Sur une planète de sable, l’eau vaut plus que tout et des vers géants vivent sous les dunes. Un jeune homme venu d’ailleurs voit l’avenir et est promis au trône. Il finira par régner et par tenir tête au mal qui s’étend.",
   "video": "F3MCzpXTELc",
   "video_type": "piste",
   "sources": [
    "pmtal",
    "pmtan",
    "pmwp"
   ],
   "liens": [
    {
     "element": "pmdune",
     "statut": "g",
     "note": "Les paroles sont pleines de mots du roman : Arrakis, Caladan, Muad’Dib. La chanson devait s’appeler « Dune » et commencer par un extrait lu du roman. Les agents de Frank Herbert ont refusé : il n’aimait pas le rock, et surtout pas les groupes comme Iron Maiden.",
     "sources": [
      "pmtan",
      "pmtal"
     ]
    },
    {
     "element": "pmastu",
     "statut": "m",
     "ok": "Air ressemblant, signalé par la presse",
     "note": "Des spécialistes du groupe entendent cet air espagnol dans la partie de guitare.",
     "sources": [
      "pmvt",
      "pmbg"
     ]
    }
   ],
   "album": "pieceofmind"
  },
  {
   "id": "aces-high",
   "no": 1,
   "titre": "Aces High",
   "duree": "4:31",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un pilote au combat",
   "texte": "L’alerte sonne et des pilotes courent vers leurs avions avant l’attaque. En l’air, ils tirent sur des bombardiers. Puis des chasseurs ennemis leur tombent dessus par derrière, et ils font demi-tour pour les affronter.",
   "video": "Xg9aQvjMS60",
   "video_type": "clip",
   "sources": [
    "psacp",
    "psacw",
    "pswp"
   ],
   "liens": [
    {
     "element": "psbata",
     "statut": "m",
     "ok": "Avions de cette bataille nommés",
     "note": "Les paroles ne nomment pas la bataille, mais elles opposent des Spitfire britanniques à des Messerschmitt 109 allemands. Le batteur Nicko McBrain, qui apprenait alors à piloter, pense avoir un peu donné à Steve Harris l’idée d’écrire sur les pilotes de Spitfire.",
     "sources": [
      "psacp",
      "psacw",
      "psacu"
     ]
    },
    {
     "element": "pschur",
     "statut": "s",
     "ok": "On l’entend dans le clip",
     "note": "Un extrait du discours ouvre le clip et, d’habitude, la chanson en concert. Il n’est pas sur l’album : le bassiste Steve Harris trouve même que la chanson sonne bizarrement sans lui.",
     "sources": [
      "psacw",
      "pshf"
     ]
    },
    {
     "element": "psfilm",
     "statut": "t",
     "ok": "Même titre, inspiration possible",
     "note": "Le titre est le même et les deux parlent de pilotes de chasse britanniques, mais pas pendant la même guerre. Le magazine Kerrang! y voit la source de la chanson, sans citer Steve Harris.",
     "sources": [
      "psacf",
      "pswp"
     ]
    }
   ],
   "album": "powerslave"
  },
  {
   "id": "2-minutes-to-midnight",
   "no": 2,
   "titre": "2 Minutes to Midnight",
   "duree": "6:03",
   "paroles": "Paroles : Smith et Dickinson",
   "bref": "La guerre fascine et tue",
   "texte": "La guerre rapporte de l’argent et de la fierté à certains. Ensuite viennent les enfants morts et les survivants brisés. Pendant que des gens ont faim, les dirigeants paient des armes, et le monde s’approche de la catastrophe nucléaire. Pour le chanteur Bruce Dickinson, elle parle à la fois de la gloire et de l’inutilité de la guerre.",
   "video": "9qbRHY1l0vc",
   "video_type": "clip",
   "sources": [
    "ps2mp",
    "pshf",
    "pswp"
   ],
   "liens": [
    {
     "element": "pshorl",
     "statut": "g",
     "note": "Bruce Dickinson raconte que l’horloge, réglée à deux minutes de minuit, lui a donné le titre. En 1984, elle marquait plutôt minuit moins trois : minuit moins deux, c’était en 1953.",
     "sources": [
      "ps2mu",
      "ps2mw"
     ]
    },
    {
     "element": "psdisp",
     "statut": "g",
     "note": "Bruce Dickinson lisait ce livre et y a pris une phrase de la chanson, qui dit que le sang est la tache de la liberté. Selon lui, elle vient d’un général américain.",
     "sources": [
      "pshf"
     ]
    },
    {
     "element": "psoie",
     "statut": "n",
     "note": "En anglais, la poule aux œufs d’or est une oie, et les paroles la nomment. Comme la chanson parle de tuer pour s’enrichir, l’image fait penser à l’argent de la guerre.",
     "sources": [
      "ps2mp",
      "psgow"
     ]
    },
    {
     "element": "psbels",
     "statut": "n",
     "note": "Les paroles citent le nom du camp, à côté du napalm, pour dénoncer l’horreur montrée en spectacle à la télévision.",
     "sources": [
      "ps2mp"
     ]
    }
   ],
   "album": "powerslave"
  },
  {
   "id": "losfer-words",
   "no": 3,
   "titre": "Losfer Words (Big ’Orra)",
   "duree": "4:15",
   "paroles": "Musique : Steve Harris",
   "bref": "À court de mots",
   "texte": "Un instrumental. Le titre est une blague : prononcé vite, il ressemble à l’anglais « lost for words », « à court de mots ». Steve Harris raconte que le groupe n’arrivait pas à trouver de paroles.",
   "video": "4DrjwpI7PPc",
   "video_type": "piste",
   "sources": [
    "pshf",
    "pswp"
   ],
   "liens": [],
   "album": "powerslave",
   "no_paroles": 1
  },
  {
   "id": "flash-of-the-blade",
   "no": 4,
   "titre": "Flash of the Blade",
   "duree": "4:05",
   "paroles": "Paroles : Bruce Dickinson",
   "bref": "Un enfant devient escrimeur",
   "texte": "Un petit garçon joue à tuer des dragons avec une épée de bois. Il doit grandir d’un coup : sa maison est en ruine et des morts sont à ses pieds. Un maître d’armes lui apprend à se battre sans craindre personne, et il veut se venger. Le refrain lui prédit une mort au combat. Bruce Dickinson, qui l’a écrite, fait lui-même de l’escrime.",
   "video": "iSqtYXRc9CA",
   "video_type": "piste",
   "sources": [
    "psflp",
    "pslo",
    "pswp"
   ],
   "liens": [
    {
     "element": "psgeor",
     "statut": "n",
     "note": "L’enfant se prend pour saint Georges quand il joue à tuer des dragons.",
     "sources": [
      "psflp"
     ]
    },
    {
     "element": "psdavi",
     "statut": "n",
     "note": "Dans la Bible, David bat le géant Goliath. L’enfant s’imagine aussi fort que lui.",
     "sources": [
      "psflp",
      "psgol"
     ]
    }
   ],
   "album": "powerslave"
  },
  {
   "id": "the-duellists",
   "no": 5,
   "titre": "The Duellists",
   "duree": "6:08",
   "paroles": "Paroles : Steve Harris",
   "bref": "Un duel jusqu’à la mort",
   "texte": "Un homme jette son gant pour provoquer un duel, et un autre fait l’erreur de le ramasser. Celui qui l’a ramassé n’a aucune chance. Blessé une première fois, il reprend le combat, puis reçoit un coup d’épée en plein cœur. On se battait pour l’honneur, mais aussi pour le plaisir.",
   "video": "58y4Iww0USk",
   "video_type": "piste",
   "sources": [
    "psdup",
    "pshf",
    "pswp"
   ],
   "liens": [
    {
     "element": "psduel",
     "statut": "t",
     "ok": "Même titre, source citée par la presse",
     "note": "La chanson porte le titre anglais du film et raconte aussi un duel d’honneur. Bruce Dickinson ajoute qu’il s’entraînait dans le club d’escrime de Bill Hobbs, qui a réglé les combats du film.",
     "sources": [
      "pslo",
      "pshf",
      "psduw"
     ]
    }
   ],
   "album": "powerslave"
  },
  {
   "id": "back-in-the-village",
   "no": 6,
   "titre": "Back in the Village",
   "duree": "5:02",
   "paroles": "Paroles : Smith et Dickinson",
   "bref": "Retour dans la prison",
   "texte": "Un homme se retrouve de nouveau dans le village, au milieu d’images de guerre. Un ennemi se cache parmi les siens. On cherche à le briser, mais il tient bon et refuse d’être réduit à un numéro. C’est une sorte de suite à « The Prisoner », une chanson du groupe de 1982, déjà tirée de la même série télé.",
   "video": "tsHGhluN1wU",
   "video_type": "piste",
   "sources": [
    "psvip",
    "pshf",
    "pslo"
   ],
   "liens": [
    {
     "element": "pspris",
     "statut": "g",
     "note": "Bruce Dickinson imagine quelqu’un qui est renvoyé dans le passé et redevient le Prisonnier. Les paroles reprennent une devise affichée dans le village de la série : les questions sont un fardeau, les réponses une prison.",
     "sources": [
      "pshf",
      "psvip",
      "psdev"
     ]
    }
   ],
   "album": "powerslave"
  },
  {
   "id": "powerslave",
   "no": 7,
   "titre": "Powerslave",
   "duree": "7:11",
   "paroles": "Paroles : Bruce Dickinson",
   "bref": "Un roi-dieu qui va mourir",
   "texte": "Un pharaon est en train de mourir et ne comprend pas : tout le monde l’adorait comme un dieu. Enfermé dans la pierre, il menace encore de sortir de sa tombe. Le chanteur, Bruce Dickinson, parle aussi du groupe, devenu esclave des tournées et du succès. Le titre joue sur les « amplis esclaves », qui servent seulement à donner plus de puissance.",
   "video": "4IgoitlgZOI",
   "video_type": "piste",
   "sources": [
    "pspop",
    "pshf",
    "pslo"
   ],
   "liens": [
    {
     "element": "psphar",
     "statut": "g",
     "note": "C’est lui qui parle. Bruce Dickinson l’a choisi parce que même un homme aussi puissant finit par mourir.",
     "sources": [
      "pshf",
      "pslo"
     ]
    },
    {
     "element": "psosir",
     "statut": "n",
     "note": "Le pharaon voit entrer dans le temple Osiris revenu à la vie. Lui aussi voudrait échapper à la mort.",
     "sources": [
      "pspop",
      "psosi"
     ]
    },
    {
     "element": "pshoru",
     "statut": "n",
     "note": "L’œil est cité dès le premier vers, au moment où le pharaon tombe dans le vide.",
     "sources": [
      "pspop",
      "psoud"
     ]
    }
   ],
   "album": "powerslave"
  },
  {
   "id": "rime-of-the-ancient-mariner",
   "no": 8,
   "titre": "Rime of the Ancient Mariner",
   "duree": "13:38",
   "paroles": "Paroles : Steve Harris",
   "bref": "Le marin et l’albatros",
   "texte": "Un vieux marin raconte son malheur à un invité d’un mariage. Il a tué un albatros, et son navire est resté bloqué sans vent ni eau à boire. La Mort est venue jouer l’équipage aux dés : tous sont morts en le maudissant du regard, sauf lui. La malédiction se lève quand il bénit les créatures de la mer. Depuis, il doit raconter son histoire partout.",
   "video": "T1P3HDSVogg",
   "video_type": "piste",
   "sources": [
    "psrip",
    "pshf",
    "pslo"
   ],
   "liens": [
    {
     "element": "psmari",
     "statut": "g",
     "note": "Steve Harris avait étudié ce poème à l’école. Il en a fait un résumé chanté, avec quelques vers d’origine. Il est ravi que la chanson ait aidé des élèves à le réviser.",
     "sources": [
      "pshf",
      "pswp"
     ]
    }
   ],
   "album": "powerslave"
  },
  {
   "id": "once-upon-a-time-in-the-west",
   "titre": "Once Upon a Time in the West",
   "album": "communique",
   "no": 1,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:24",
   "bref": "La ville, c’est le Far West",
   "texte": "Des gens conduisent n’importe comment et font peur aux piétons. Les innocents sont en danger, et même le héros peut prendre une balle. Le monde d’aujourd’hui ressemble à un western, et rester sans rien faire ne protège personne.",
   "video": "oBP1tSgyluI",
   "video_type": "piste",
   "liens": [
    {
     "element": "cqoues",
     "statut": "t",
     "ok": "Même titre, clin d’œil probable",
     "note": "C’est exactement le titre anglais du film. L’histoire de la chanson est différente.",
     "sources": [
      "cqpar",
      "cqoue"
     ]
    },
    {
     "element": "cqmari",
     "statut": "n",
     "note": "Le chanteur lui crie que ses enfants se font massacrer.",
     "sources": [
      "cqpar",
      "cqmar"
     ]
    }
   ],
   "sources": [
    "cqpar",
    "cqwp"
   ]
  },
  {
   "id": "news",
   "titre": "News",
   "album": "communique",
   "no": 2,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:11",
   "bref": "Une ligne dans le journal",
   "texte": "Un homme têtu vit trop vite et prend tous les risques. Sa femme le supplie d’arrêter, mais il ne l’écoute pas. À la fin, il ne reste de lui qu’une ligne dans le journal. Selon Songfacts, c’est l’histoire d’un motard qui meurt dans un accident.",
   "video": "_KWwvI83-fI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "cqpar",
    "cqnew",
    "cqwp"
   ]
  },
  {
   "id": "where-do-you-think-youre-going",
   "titre": "Where Do You Think You’re Going?",
   "album": "communique",
   "no": 3,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:50",
   "bref": "Ne pars pas",
   "texte": "Une femme est sur le point de partir. L’homme lui demande où elle pense aller comme ça, et il insiste pour qu’elle reste avec lui. Il dit pourtant qu’il aime la savoir libre. Il répète qu’il ne plaisante plus.",
   "video": "LROnjfhnZMo",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "cqpar",
    "cqwp"
   ]
  },
  {
   "id": "communique",
   "titre": "Communiqué",
   "album": "communique",
   "no": 4,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:49",
   "bref": "La chasse aux rumeurs",
   "texte": "Un homme connu refuse de parler aux journalistes. On raconte qu’il fréquente la femme d’un autre. On le signale à l’aéroport, puis à la gare. Il finira bien par publier un communiqué, c’est-à-dire une annonce officielle pour la presse.",
   "video": "Pwsw1Jim-zk",
   "video_type": "piste",
   "liens": [
    {
     "element": "cqyork",
     "statut": "s",
     "ok": "Lien fait par Songfacts",
     "note": "Mark Knopfler connaît bien ce métier : il a été reporter dans ce journal. Selon Michael Oldfield, auteur d’un livre sur le groupe, la chanson est pleine d’expressions de journalistes.",
     "sources": [
      "cqcom",
      "cqyor"
     ]
    }
   ],
   "sources": [
    "cqpar",
    "cqcom",
    "cqwp"
   ]
  },
  {
   "id": "lady-writer",
   "titre": "Lady Writer",
   "album": "communique",
   "no": 5,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:43",
   "bref": "L’écrivaine à la télé",
   "texte": "Un homme voit une écrivaine à la télévision. Elle ressemble beaucoup à une femme qu’il a aimée, et tous ses souvenirs reviennent, même les mauvais. Mais la ressemblance est seulement physique : l’autre ne lisait jamais de livres.",
   "video": "BlD6jCGVU4A",
   "video_type": "clip",
   "liens": [
    {
     "element": "cqwarn",
     "statut": "s",
     "ok": "Selon une biographie du groupe",
     "note": "La chanson ne la nomme pas. Selon une biographie du groupe, Mark Knopfler l’a vue dans une émission. Interrogée par le magazine Time, elle a répondu en riant qu’elle supposait que c’était elle.",
     "sources": [
      "cqlad",
      "cqtim"
     ]
    },
    {
     "element": "cqmari",
     "statut": "n",
     "note": "C’est le sujet dont l’écrivaine parle à la télé. C’est aussi le sujet du livre de Marina Warner.",
     "sources": [
      "cqpar",
      "cqlad"
     ]
    }
   ],
   "sources": [
    "cqpar",
    "cqlad",
    "cqwp"
   ]
  },
  {
   "id": "angel-of-mercy",
   "titre": "Angel of Mercy",
   "album": "communique",
   "no": 6,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:32",
   "bref": "La récompense du chevalier",
   "texte": "Un homme se prend pour un chevalier. Il a gagné son combat, il est prêt à abandonner son épée et il demande sa récompense à la femme qu’il aime. Il l’appelle son ange et veut passer la nuit avec elle.",
   "video": "qXsDfUEsYVA",
   "video_type": "piste",
   "liens": [
    {
     "element": "cqgeor",
     "statut": "m",
     "ok": "Même idée, allusion probable",
     "note": "Il se vante d’avoir battu le dragon à midi. C’est le combat de cette légende, mais le nom de Georges n’est pas dans la chanson.",
     "sources": [
      "cqpar",
      "cqgeo"
     ]
    },
    {
     "element": "cqpete",
     "statut": "n",
     "note": "Il voit dans le ciel une lune à la Peter Pan.",
     "sources": [
      "cqpar",
      "cqpet"
     ]
    },
    {
     "element": "cqciel",
     "statut": "t",
     "ok": "Mêmes mots que le dicton",
     "note": "Il reprend les derniers mots du dicton pour décrire le ciel du soir.",
     "sources": [
      "cqpar",
      "cqsky"
     ]
    }
   ],
   "sources": [
    "cqpar",
    "cqwp"
   ]
  },
  {
   "id": "portobello-belle",
   "titre": "Portobello Belle",
   "album": "communique",
   "no": 7,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:29",
   "bref": "La belle du marché",
   "texte": "Une femme se promène dans un marché de Londres, au milieu des vendeurs et des vieux vêtements. Une perruche crie, un aveugle chante une chanson irlandaise et on entend du reggae. Il y a même un rhinocéros sur un camion. Elle est libre et coriace, et elle n’a besoin de personne pour la sauver.",
   "video": "uzRdFVSBMP0",
   "video_type": "piste",
   "liens": [
    {
     "element": "cqport",
     "statut": "n",
     "note": "C’est la rue du titre. La chanson décrit son marché.",
     "sources": [
      "cqpar",
      "cqpor",
      "cqroa"
     ]
    },
    {
     "element": "cqbell",
     "statut": "n",
     "note": "L’héroïne est appelée « Bella Donna », comme la plante. C’est une « belle dame », et on précise qu’elle n’est pas une fleur de jardin.",
     "sources": [
      "cqpar",
      "cqbel"
     ]
    },
    {
     "element": "cqrose",
     "statut": "n",
     "note": "Elle se croit coriace, et la chanson dit qu’elle n’a rien d’une rose anglaise.",
     "sources": [
      "cqpar",
      "cqros"
     ]
    }
   ],
   "sources": [
    "cqpar",
    "cqpor",
    "cqwp"
   ]
  },
  {
   "id": "single-handed-sailor",
   "titre": "Single-Handed Sailor",
   "album": "communique",
   "no": 8,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:42",
   "bref": "Le marin solitaire",
   "texte": "Il est deux heures du matin au bord de la Tamise, à Londres. Un petit voilier célèbre est coincé au sec, à côté d’un grand. La nuit, en imagination, le marin solitaire repart en mer.",
   "video": "vPS_hYKSJGE",
   "video_type": "piste",
   "liens": [
    {
     "element": "cqgips",
     "statut": "n",
     "note": "La chanson ne nomme pas le marin, mais elle nomme son bateau. Selon Songfacts, c’est un hommage à Francis Chichester. Son voilier était exposé à côté du Cutty Sark.",
     "sources": [
      "cqsai",
      "cqgip",
      "cqpar"
     ]
    },
    {
     "element": "cqcutt",
     "statut": "n",
     "note": "Le vent souffle autour de lui pendant que le marin s’en va.",
     "sources": [
      "cqpar",
      "cqcut"
     ]
    },
    {
     "element": "cqrule",
     "statut": "m",
     "ok": "Phrase retournée, allusion probable",
     "note": "Ce vieux chant demande à la Grande-Bretagne de régner sur les vagues. Ici, au contraire, personne ne règne sur elles.",
     "sources": [
      "cqpar",
      "cqrul"
     ]
    }
   ],
   "sources": [
    "cqpar",
    "cqsai",
    "cqwp"
   ]
  },
  {
   "id": "follow-me-home",
   "titre": "Follow Me Home",
   "album": "communique",
   "no": 9,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:51",
   "bref": "Une fête, puis une invitation",
   "texte": "C’est la fête. On mange, on boit du vin, la cloche sonne et un prêtre crie. Un homme n’a pas besoin de prêtre : il invite une femme à le suivre chez lui. Selon Songfacts, la chanson vient d’un souvenir de Mark Knopfler, avec une fille, sur une île.",
   "video": "CvIfkGZfvog",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "cqpar",
    "cqfol",
    "cqwp"
   ]
  },
  {
   "id": "down-to-the-waterline",
   "titre": "Down to the Waterline",
   "album": "direstraits1978",
   "no": 1,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:55",
   "bref": "Un amour au bord du fleuve",
   "texte": "Un homme se souvient d’un amour de jeunesse. Les deux amoureux se retrouvaient en cachette la nuit, près des quais, entre les bateaux et les lumières. À la fin, c’est elle qui repense à lui. Selon son frère David, Mark Knopfler s’est inspiré de ses promenades au bord du fleuve, la nuit, avec une copine, quand il était adolescent.",
   "video": "Y2Duog7ZWcA",
   "video_type": "piste",
   "liens": [
    {
     "element": "dstyne",
     "statut": "s",
     "note": "Les paroles parlent des quais et du fleuve sans dire son nom. C’est David Knopfler, guitariste du groupe, qui explique que c’est la Tyne.",
     "sources": [
      "dswat",
      "dspar"
     ]
    },
    {
     "element": "dsdogl",
     "statut": "n",
     "note": "Les amoureux passent par cet escalier, qui existe vraiment tout près des quais.",
     "sources": [
      "dspar",
      "dsdog",
      "dsicy"
     ]
    }
   ],
   "sources": [
    "dspar",
    "dswat",
    "dswp"
   ]
  },
  {
   "id": "water-of-love",
   "titre": "Water of Love",
   "album": "direstraits1978",
   "no": 2,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:23",
   "bref": "Mourir de soif",
   "texte": "Un homme a chaud et soif, comme dans un désert, et un oiseau attend sa mort. En fait, c’est d’amour qu’il manque : la femme qu’il avait est partie. Mark Knopfler dit qu’il parlait de lui : à cette époque, il en avait assez et se sentait coincé.",
   "video": "rQF4kK63UKs",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "dspar",
    "dslov",
    "dswp"
   ]
  },
  {
   "id": "setting-me-up",
   "titre": "Setting Me Up",
   "album": "direstraits1978",
   "no": 3,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:18",
   "bref": "Flatté puis rejeté",
   "texte": "Un homme a compris le jeu de sa copine. Elle lui fait des compliments, puis elle le laisse tomber et parle d’un autre. Il en a assez de passer pour un clown.",
   "video": "YEBdP8JKdAE",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "dspar",
    "dswp"
   ]
  },
  {
   "id": "six-blade-knife",
   "titre": "Six Blade Knife",
   "album": "direstraits1978",
   "no": 4,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:10",
   "bref": "Un couteau à six lames",
   "texte": "Une personne a un grand pouvoir sur le chanteur, et il compare ce pouvoir à un couteau à six lames. Ce couteau peut tout faire, même lui briser le cœur et lui prendre un bout de son âme. Il voudrait s’en libérer.",
   "video": "yRN04uR9kcc",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "dspar",
    "dswp"
   ]
  },
  {
   "id": "southbound-again",
   "titre": "Southbound Again",
   "album": "direstraits1978",
   "no": 5,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "2:58",
   "bref": "Encore en route vers le sud",
   "texte": "Un homme sans argent quitte le nord de l’Angleterre et repart vers le sud. La femme qu’il aimait est avec un autre. Mark Knopfler parle de son propre trajet vers Londres, qu’il imaginait comme un grand voyage à travers un continent. L’histoire d’amour, elle, n’est pas forcément la sienne.",
   "video": "F7YgXdms6-0",
   "video_type": "piste",
   "liens": [
    {
     "element": "dstyne",
     "statut": "n",
     "note": "Chaque fois qu’il traverse ce fleuve, il ressent la même chose. Mark Knopfler dit que passer la Tyne sur le High Level Bridge est encore un moment fort pour lui.",
     "sources": [
      "dspar",
      "dslou",
      "dshig"
     ]
    }
   ],
   "sources": [
    "dspar",
    "dslou",
    "dssou",
    "dswp"
   ]
  },
  {
   "id": "sultans-of-swing",
   "titre": "Sultans of Swing",
   "album": "direstraits1978",
   "no": 6,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:47",
   "bref": "Les rois du swing dans un pub presque vide",
   "texte": "Un soir de pluie, un petit groupe de jazz joue dans un pub où il n’y a pas grand monde. Les jeunes s’en moquent, car ce n’est pas du rock. Les musiciens jouent quand même, pour le plaisir. L’histoire est vraie : Mark Knopfler a vu ce groupe à Deptford, à Londres. À la fin, le chanteur a annoncé leur nom, « les Sultans du swing », et ce nom de rois pour un groupe si modeste l’a amusé.",
   "video": "h0ffIJ7ZO4U",
   "video_type": "clip",
   "liens": [
    {
     "element": "dsdixi",
     "statut": "g",
     "note": "C’est le style du groupe que Mark Knopfler a vu ce soir-là. Les paroles parlent de « Dixie » et de cuivres.",
     "sources": [
      "dslif",
      "dssul",
      "dspar",
      "dsdix"
     ]
    }
   ],
   "sources": [
    "dspar",
    "dslif",
    "dssul",
    "dswp"
   ]
  },
  {
   "id": "in-the-gallery",
   "titre": "In the Gallery",
   "album": "direstraits1978",
   "no": 7,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:16",
   "bref": "Le sculpteur oublié",
   "texte": "Harry sculpte un mineur, un cavalier, une patineuse et même Jésus sur la croix. Les gens à la mode l’ignorent. Pendant ce temps, un autre accroche une toile vide, et les marchands décident qui aura du succès. Harry meurt inconnu, puis les vautours arrivent. Mark Knopfler a écrit les paroles d’un trait, après une visite décevante dans une galerie de Shaftesbury Avenue, à Londres.",
   "video": "0_6CaC_gNCk",
   "video_type": "piste",
   "liens": [
    {
     "element": "dsharr",
     "statut": "s",
     "note": "La chanson lui rend hommage. Il est mort deux ans avant la sortie de l’album.",
     "sources": [
      "dsgal",
      "dslou",
      "dsart"
     ]
    },
    {
     "element": "dsshaf",
     "statut": "s",
     "ok": "Lieu de l’inspiration, pas dans les paroles",
     "note": "La galerie qui l’a agacé se trouvait dans cette rue. Elle est aussi nommée dans « Wild West End ».",
     "sources": [
      "dsgal",
      "dssha"
     ]
    }
   ],
   "sources": [
    "dspar",
    "dsgal",
    "dswp"
   ]
  },
  {
   "id": "wild-west-end",
   "titre": "Wild West End",
   "album": "direstraits1978",
   "no": 8,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:42",
   "bref": "Balade dans Londres",
   "texte": "Un homme se promène dans le West End, à Londres. Il achète son café, passe devant le Barocco Bar et remarque plusieurs femmes, dont la receveuse du bus 19. Le quartier a aussi un côté plus louche, avec ses clubs et ses danseuses. John Illsley, le bassiste, raconte que Mark Knopfler et lui y allaient souvent en 1976.",
   "video": "T4Ad_J_2l0w",
   "video_type": "clip",
   "liens": [
    {
     "element": "dsange",
     "statut": "n",
     "note": "Il y va pour acheter son café en grains (la chanson écrit « Angellucci »). Mark Knopfler y allait vraiment, raconte John Illsley.",
     "sources": [
      "dspar",
      "dsill",
      "dscaf",
      "dscat"
     ]
    },
    {
     "element": "dsshaf",
     "statut": "n",
     "note": "C’est là qu’il voit passer une femme et qu’il veut tout de suite l’épouser.",
     "sources": [
      "dspar",
      "dssha"
     ]
    },
    {
     "element": "dschin",
     "statut": "n",
     "note": "C’est là qu’il parle d’une arrière-salle et d’une danseuse de club.",
     "sources": [
      "dspar",
      "dschi"
     ]
    },
    {
     "element": "dsfarw",
     "statut": "t",
     "ok": "Jeu de mots évident",
     "note": "Le titre mélange « Wild West », le Far West, et « West End », le quartier de Londres.",
     "sources": [
      "dspar"
     ]
    }
   ],
   "sources": [
    "dspar",
    "dsill",
    "dswp"
   ]
  },
  {
   "id": "lions",
   "titre": "Lions",
   "album": "direstraits1978",
   "no": 9,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:05",
   "bref": "Où sont passés les lions ?",
   "texte": "Le soir tombe sur une place de Londres. Une jeune femme rentre chez elle dans la foule. Un vieux soldat ivre, comparé à un lion fou, lui fait peur. Les étourneaux sont partout, mais les lions sont en pierre. Pour Mark Knopfler, ces lions sont des figures de force qui étaient là avant et qui n’y sont plus.",
   "video": "va7aQJt0Qh8",
   "video_type": "piste",
   "liens": [
    {
     "element": "dslion",
     "statut": "g",
     "note": "Les paroles ne nomment pas la place. Mark Knopfler dit qu’il a écrit la chanson juste à côté de Trafalgar Square. Les vrais lions sont en bronze, pas en pierre.",
     "sources": [
      "dslit",
      "dstra",
      "dspar"
     ]
    },
    {
     "element": "dscolo",
     "statut": "m",
     "ok": "Poète cité par le parolier, titre probable",
     "note": "Mark Knopfler dit qu’il pense aussi à un poème de Ted Hughes, sans donner le titre. Ce serait celui-ci, selon le site Transatlantic Times : on y trouve un vieux soldat et un lion disparu.",
     "sources": [
      "dslit",
      "dshug"
     ]
    },
    {
     "element": "dseven",
     "statut": "n",
     "note": "Une cloche appelle les gens à cette prière, mais ils sont à la gare, où ils prient pour avoir un train.",
     "sources": [
      "dspar",
      "dseve"
     ]
    }
   ],
   "sources": [
    "dspar",
    "dslit",
    "dswp"
   ]
  },
  {
   "id": "calling-elvis",
   "titre": "Calling Elvis",
   "album": "oneverystreet",
   "no": 1,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:26",
   "bref": "Allô, Elvis ?",
   "texte": "Un fan téléphone à Elvis et personne ne répond. Il laisse des messages et veut savoir s’il y a quelqu’un. Mark Knopfler a eu l’idée grâce à son beau-frère, qui lui a dit un jour : essayer d’appeler ta sœur, c’est comme essayer d’appeler Elvis.",
   "video": "BUavFsfbFv8",
   "video_type": "clip",
   "liens": [
    {
     "element": "oeelvi",
     "statut": "g",
     "note": "La chanson glisse plusieurs titres d’Elvis : « Heartbreak Hotel », « Love Me Tender », « Don’t Be Cruel » et « Return to Sender ».",
     "sources": [
      "oepar",
      "oebbc",
      "oecal"
     ]
    },
    {
     "element": "oeleft",
     "statut": "n",
     "note": "Le fan demande si Elvis est chez lui ou s’il a quitté le bâtiment.",
     "sources": [
      "oepar",
      "oecal",
      "oelef"
     ]
    },
    {
     "element": "oethun",
     "statut": "s",
     "ok": "Dans le clip, pas dans les paroles",
     "note": "Dans le clip, le groupe est joué par des marionnettes, avec des personnages de la série. Son créateur, Gerry Anderson, l’a réalisé avec Steve Barron.",
     "sources": [
      "oecal",
      "oethu"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oebbc",
    "oecal",
    "oewp"
   ]
  },
  {
   "id": "on-every-street",
   "titre": "On Every Street",
   "album": "oneverystreet",
   "no": 2,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:04",
   "bref": "Chercher un visage",
   "texte": "Quelqu’un cherche une personne disparue de sa vie. Il fouille comme un détective et guette son visage dans toutes les rues. Mark Knopfler dit que la chanson parle aussi de grandir sans devenir cynique, en gardant ses rêves.",
   "video": "P1FsnwYJ3p0",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "oepar",
    "oebbc",
    "oewp"
   ]
  },
  {
   "id": "when-it-comes-to-you",
   "titre": "When It Comes to You",
   "album": "oneverystreet",
   "no": 3,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:02",
   "bref": "Plus rien ne va",
   "texte": "Un homme se plaint : avec celle qu’il aime, tout est toujours compliqué. Il passe pour le méchant de l’histoire. S’ils ne s’entendent plus, dit-il, il vaut mieux se séparer.",
   "video": "WmmGXFRBu5Y",
   "video_type": "piste",
   "liens": [
    {
     "element": "oecold",
     "statut": "t",
     "ok": "Mêmes mots, allusion probable",
     "note": "Il se demande où elle a trouvé ce « cold, cold heart ». Ce sont les mots exacts du titre, mais Mark Knopfler n’a pas confirmé le clin d’œil.",
     "sources": [
      "oepar",
      "oecol"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oewp"
   ]
  },
  {
   "id": "fade-to-black",
   "titre": "Fade to Black",
   "album": "oneverystreet",
   "no": 4,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:49",
   "bref": "Fondu au noir",
   "texte": "Un homme se demande où est son ancienne amoureuse ce soir. Il l’imagine avec quelqu’un d’autre. Le titre est un mot de cinéma : le moment où l’image s’éteint doucement, à la fin d’une scène.",
   "video": "z_8ksxIc0sM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "oepar",
    "oewp"
   ]
  },
  {
   "id": "the-bug",
   "titre": "The Bug",
   "album": "oneverystreet",
   "no": 5,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:18",
   "bref": "Le pare-brise ou l’insecte",
   "texte": "La vie est un drôle de jeu. Un jour tu es le pare-brise, un autre jour tu es l’insecte qui s’écrase dessus. Autant s’amuser pendant que tout va bien. Mark Knopfler dit que la chanson ne cherche pas à être profonde.",
   "video": "GG5ghP8XLW8",
   "video_type": "clip",
   "liens": [
    {
     "element": "oeloui",
     "statut": "n",
     "note": "Même idée que le pare-brise : un jour tu es la batte, un autre jour tu es la balle.",
     "sources": [
      "oepar",
      "oelou"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oebbc",
    "oewp"
   ]
  },
  {
   "id": "you-and-your-friend",
   "titre": "You and Your Friend",
   "album": "oneverystreet",
   "no": 6,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:59",
   "bref": "Une question sans réponse",
   "texte": "Un homme demande à quelqu’un s’il viendra avec son ami, ou s’il va le laisser tomber. On n’en saura pas plus, et c’est voulu. Mark Knopfler pense que trop expliquer gâcherait la chanson : un appel à l’aide, une histoire d’amour, chacun choisit.",
   "video": "kox6DUtSdAM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "oepar",
    "oeyou",
    "oewp"
   ]
  },
  {
   "id": "heavy-fuel",
   "titre": "Heavy Fuel",
   "album": "oneverystreet",
   "no": 7,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:57",
   "bref": "Rouler au carburant lourd",
   "texte": "Un homme vit à fond et s’en vante : alcool, cigarettes, hamburgers, argent et bagarres. Pour lui, c’est le carburant qu’il lui faut. Mark Knopfler prévient que ce n’est pas lui qui parle, mais un personnage pas très sympathique.",
   "video": "EExahMsBoWM",
   "video_type": "clip",
   "liens": [
    {
     "element": "oemone",
     "statut": "g",
     "note": "Mark Knopfler dit que la chanson vient de ce roman. La phrase sur le « heavy fuel » y est déjà. À la fin, le personnage parle aussi d’une lettre d’adieu sur un billet de 100 dollars. C’est peut-être un autre clin d’œil : le sous-titre anglais du livre veut dire « une lettre d’adieu ».",
     "sources": [
      "oelit",
      "oehea",
      "oemon",
      "oepar"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oebbc",
    "oelit",
    "oewp"
   ]
  },
  {
   "id": "iron-hand",
   "titre": "Iron Hand",
   "album": "oneverystreet",
   "no": 8,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:09",
   "bref": "Des chevaux contre des mineurs",
   "texte": "Des cavaliers chargent une foule et le sang coule sur l’herbe verte. On croirait une bataille de chevaliers. En fait, la scène se passe en Angleterre, pendant la grève des mineurs de 1984. Mark Knopfler l’a vue à la télévision et il a été choqué. Ce soir-là, la BBC a dit que la reine l’était aussi, et la chanson en parle.",
   "video": "1oHfnggzIaA",
   "video_type": "piste",
   "liens": [
    {
     "element": "oeorgr",
     "statut": "g",
     "note": "Mark Knopfler parle d’une charge à cheval pendant cette grève, qu’il trouve « médiévale ». Il ne nomme pas le lieu. Selon Wikipédia, c’est Orgreave. Il précise qu’il n’accuse pas chaque policier.",
     "sources": [
      "oebbc",
      "oeiro",
      "oeorg"
     ]
    },
    {
     "element": "oeblak",
     "statut": "t",
     "note": "La chanson reprend ces mots célèbres pour parler de l’Angleterre, mais au milieu d’une charge violente.",
     "sources": [
      "oepar",
      "oebla"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oebbc",
    "oewp"
   ]
  },
  {
   "id": "ticket-to-heaven",
   "titre": "Ticket to Heaven",
   "album": "oneverystreet",
   "no": 9,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:26",
   "bref": "Acheter sa place au paradis",
   "texte": "Une personne pauvre envoie tout l’argent qui lui reste à un prêcheur, même celui du chauffage. Elle est sûre d’aider des enfants et de gagner sa place au paradis. Le prêcheur, lui, porte une bague en diamant. La musique est douce, mais on sent l’ironie.",
   "video": "TogC7bus8JM",
   "video_type": "piste",
   "liens": [
    {
     "element": "oetele",
     "statut": "m",
     "ok": "Thème évident, sans nom cité",
     "note": "La chanson ne nomme personne, mais elle sort quelques années après de gros scandales autour de ces prêcheurs.",
     "sources": [
      "oepar",
      "oetel"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oewp"
   ]
  },
  {
   "id": "my-parties",
   "titre": "My Parties",
   "album": "oneverystreet",
   "no": 10,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:32",
   "bref": "L’hôte insupportable",
   "texte": "Un homme très fier de sa maison la fait visiter pendant une fête. Il montre tous ses gadgets, même un porte-papier de toilette avec téléphone. La planète va mal ? Il s’en moque, son congélateur est plein.",
   "video": "-6CSa5DAsWM",
   "video_type": "piste",
   "liens": [
    {
     "element": "oeamer",
     "statut": "n",
     "note": "Sa sonnette de porte joue cet air.",
     "sources": [
      "oepar",
      "oeame"
     ]
    },
    {
     "element": "oeyell",
     "statut": "n",
     "note": "Elle joue aussi celui-là.",
     "sources": [
      "oepar",
      "oeyel"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oewp"
   ]
  },
  {
   "id": "planet-of-new-orleans",
   "titre": "Planet of New Orleans",
   "album": "oneverystreet",
   "no": 11,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "7:47",
   "bref": "Une ville comme une autre planète",
   "texte": "Un homme attend une femme, Marie-Ondine, au coin d’une rue de La Nouvelle-Orléans. La nuit, la ville ressemble à une autre planète, pleine de mystères. Ils se retrouvent, et elle l’emmène dans sa cour qui sent le magnolia.",
   "video": "EE4IIhheWkM",
   "video_type": "piste",
   "liens": [
    {
     "element": "oeorle",
     "statut": "n",
     "note": "Le rendez-vous est au coin des rues Toulouse et Dauphine. Ce coin existe vraiment, dans ce quartier.",
     "sources": [
      "oepar",
      "oevie"
     ]
    },
    {
     "element": "oemojo",
     "statut": "n",
     "note": "Il porte une « racine mojo » dans son costume, avec une figurine d’amour. C’est le genre de racine que l’on met dans ces petits sacs.",
     "sources": [
      "oepar",
      "oemoj"
     ]
    }
   ],
   "sources": [
    "oepar",
    "oewp"
   ]
  },
  {
   "id": "how-long",
   "titre": "How Long",
   "album": "oneverystreet",
   "no": 12,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:53",
   "bref": "Combien de temps encore ?",
   "texte": "Un homme est amoureux, et la femme qu’il aime le fait attendre. Elle l’aime bien, mais elle ne se décide pas. Il la prévient : un jour, elle se retournera et il sera parti.",
   "video": "CiBNi0oM-e8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "oepar",
    "oewp"
   ]
  },
  {
   "id": "telegraph-road",
   "titre": "Telegraph Road",
   "album": "loveovergold",
   "no": 1,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "14:18",
   "bref": "Une route, du premier homme au chômage",
   "texte": "Un homme arrive à pied dans la nature sauvage et construit sa cabane. D’autres le rejoignent. Viennent ensuite les églises, les écoles, les lois, les mines et les usines. Puis viennent les temps durs, la guerre et le chômage. Un homme d’aujourd’hui prend la parole : il a perdu son travail, et il veut partir loin de là avec celle qu’il aime.",
   "video": "1TTAXENxbM0",
   "video_type": "piste",
   "liens": [
    {
     "element": "lgrout",
     "statut": "g",
     "note": "Pendant une tournée, le bus du groupe roule longtemps sur cette route. Mark Knopfler se demande à quoi elle ressemblait au tout début.",
     "sources": [
      "lgrok",
      "lgtel"
     ]
    },
    {
     "element": "lghams",
     "statut": "g",
     "note": "Mark Knopfler lisait ce roman dans le bus. Il a mélangé l’histoire du livre et celle de la route.",
     "sources": [
      "lgrok",
      "lgham"
     ]
    }
   ],
   "sources": [
    "lg1",
    "lgrok",
    "lgwp"
   ]
  },
  {
   "id": "private-investigations",
   "titre": "Private Investigations",
   "album": "loveovergold",
   "no": 2,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:46",
   "bref": "Le détective qui n’y croit plus",
   "texte": "Un détective privé raconte son métier. Il fouille, il lit des rapports et il découvre des trahisons. Il ne s’y habitue jamais. À la fin, il lui reste un verre de whisky, des mensonges et des blessures. Mark Knopfler dit qu’il pensait aussi au monde de la musique, où la confiance est rare.",
   "video": "P9K27HvhDxA",
   "video_type": "clip",
   "liens": [
    {
     "element": "lgchan",
     "statut": "g",
     "note": "Mark Knopfler fait lui-même le rapprochement. Il parle d’épuisement, et d’une Californie sans morale où l’on ne fait confiance à personne.",
     "sources": [
      "lgsan",
      "lgcha"
     ]
    }
   ],
   "sources": [
    "lg2",
    "lgsan",
    "lgpri",
    "lgwp"
   ]
  },
  {
   "id": "industrial-disease",
   "titre": "Industrial Disease",
   "album": "loveovergold",
   "no": 3,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:50",
   "bref": "Le pays est malade",
   "texte": "Une usine se dérègle, les rumeurs courent et les ouvriers arrêtent le travail. Un homme va chez le docteur, qui lui trouve la « maladie industrielle ». La chanson se moque de tout le monde, au moment où les usines britanniques vont mal. Le titre a deux sens : une maladie attrapée au travail, et une industrie malade.",
   "video": "CiT0mUDCRMU",
   "video_type": "piste",
   "liens": [
    {
     "element": "lgspea",
     "statut": "n",
     "note": "L’homme va y écouter les gens. Il y croise des touristes, des policiers et un chanteur engagé. Selon lui, les puissants veulent une guerre pour faire tourner leurs usines.",
     "sources": [
      "lg3",
      "lgspe"
     ]
    },
    {
     "element": "lgjesu",
     "statut": "n",
     "note": "À Speakers’ Corner, deux hommes disent qu’ils sont Jésus. Il y en a forcément un qui se trompe.",
     "sources": [
      "lg3"
     ]
    },
    {
     "element": "lgrule",
     "statut": "n",
     "note": "Le chanteur engagé dit que ce chant sert à distraire les gens, comme la bière et les vacances en Espagne.",
     "sources": [
      "lg3",
      "lgrul"
     ]
    },
    {
     "element": "lgpark",
     "statut": "n",
     "ok": "Clin d’œil probable",
     "note": "Le docteur s’appelle Parkinson. Selon Wikipédia, c’est un clin d’œil à cet auteur qui se moquait du travail mal organisé.",
     "sources": [
      "lg3",
      "lgind",
      "lgpar"
     ]
    },
    {
     "element": "lgbett",
     "statut": "n",
     "ok": "Jeu de mots probable",
     "note": "Le docteur trouve au malade des « genoux de Bette Davis ». C’est sans doute une blague sur cette chanson, qui parle de ses yeux.",
     "sources": [
      "lg3",
      "lgbet"
     ]
    },
    {
     "element": "lgbrew",
     "statut": "n",
     "ok": "Clin d’œil probable",
     "note": "Le docteur nomme aussi ce problème, dû à la bière. Selon Wikipédia, c’est un clin d’œil à l’ancien groupe de Mark Knopfler.",
     "sources": [
      "lg3",
      "lgind",
      "lgbre"
     ]
    }
   ],
   "sources": [
    "lg3",
    "lgind",
    "lgwp"
   ]
  },
  {
   "id": "love-over-gold",
   "titre": "Love over Gold",
   "album": "loveovergold",
   "no": 4,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:17",
   "bref": "L’amour plutôt que l’or",
   "texte": "Une personne vit comme si elle marchait sur un fil. Elle n’écoute pas les conseils et donne son amour à des inconnus. Ce qu’on possède peut se casser ou filer entre les doigts. Mark Knopfler pensait à une femme qu’il connaissait et qui vivait toujours au bord du danger.",
   "video": "Ryv5vkPqHUk",
   "video_type": "piste",
   "liens": [
    {
     "element": "lgdept",
     "statut": "g",
     "note": "Mark Knopfler voyait ces mots sur un mur, quand il habitait là. Ils lui sont restés en tête.",
     "sources": [
      "lgsan",
      "lgcro"
     ]
    },
    {
     "element": "lgbeef",
     "statut": "s",
     "ok": "Origine possible de la phrase",
     "note": "La même phrase était déjà sur une de ses pochettes, en 1974. Le graffiti vient peut-être de là. Mark Knopfler, lui, ne parle que du mur.",
     "sources": [
      "lgbee"
     ]
    }
   ],
   "sources": [
    "lg4",
    "lgsan",
    "lgwp"
   ]
  },
  {
   "id": "it-never-rains",
   "titre": "It Never Rains",
   "album": "loveovergold",
   "no": 5,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "7:59",
   "bref": "Quand tout arrive en même temps",
   "texte": "Une femme a tout perdu. Ses vrais amis sont partis, des profiteurs les ont remplacés, et son nouvel amoureux l’a laissée tomber. Celui qui chante l’a croisée autrefois. Il l’accuse surtout : elle a écrasé les autres pour monter, et maintenant c’est son tour de tomber.",
   "video": "MyA_ib0sReY",
   "video_type": "piste",
   "liens": [
    {
     "element": "lgprov",
     "statut": "t",
     "note": "Le titre coupe le proverbe en deux. La suite arrive au refrain, avec d’autres mots.",
     "sources": [
      "lg5",
      "lgpro"
     ]
    },
    {
     "element": "lgpech",
     "statut": "n",
     "note": "Ils viennent lui rendre visite, comme des invités dont on se passerait bien.",
     "sources": [
      "lg5",
      "lgpec"
     ]
    },
    {
     "element": "lgrome",
     "statut": "n",
     "note": "Son nouvel amoureux est appelé Roméo, mais ce n’était qu’un gigolo, un homme qui se fait payer pour aimer.",
     "sources": [
      "lg5"
     ]
    },
    {
     "element": "lgroue",
     "statut": "n",
     "ok": "Double sens possible",
     "note": "Sa chance a tourné, et elle dit que tout n’est pas de sa faute. Comme la chanson parle aussi de manèges, la roue peut être celle d’une fête foraine.",
     "sources": [
      "lg5"
     ]
    },
    {
     "element": "lgquai",
     "statut": "m",
     "ok": "Allusion probable",
     "note": "La femme dit qu’ils auraient pu être de grands « contenders ». Cela fait penser à la phrase de Marlon Brando, mais Mark Knopfler ne l’a pas confirmé.",
     "sources": [
      "lg5",
      "lgqua"
     ]
    },
    {
     "element": "lgtinp",
     "statut": "n",
     "note": "C’est là que des gens profitent d’elle.",
     "sources": [
      "lg5",
      "lgtin"
     ]
    }
   ],
   "sources": [
    "lg5",
    "lgwp"
   ]
  },
  {
   "id": "so-far-away",
   "titre": "So Far Away",
   "album": "brothersinarms",
   "no": 1,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:12",
   "bref": "S’aimer de loin",
   "texte": "Un homme est seul dans une ville triste, et la personne qu’il aime est très loin. Il en a assez de vivre son amour au téléphone. Mark Knopfler dit que la chanson peut parler à tout le monde, car beaucoup de familles sont séparées par les voyages.",
   "video": "YIHMPc6ZCuI",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "bapar",
    "basfa",
    "bawp"
   ]
  },
  {
   "id": "money-for-nothing",
   "titre": "Money for Nothing",
   "album": "brothersinarms",
   "no": 2,
   "paroles": "Écrite par Mark Knopfler et Sting",
   "duree": "8:25",
   "bref": "De l’argent sans rien faire",
   "texte": "Un homme livre des fours à micro-ondes et des frigos. En regardant des clips à la télé, il râle : ces musiciens deviennent riches sans vraiment travailler. Mark Knopfler a entendu un vrai livreur parler comme ça dans un magasin de New York, et il a noté ses phrases. C’est ce personnage qui parle, pas lui. Il emploie même une insulte homophobe, et la chanson a été critiquée pour ça.",
   "video": "wTP2RUD_cL0",
   "video_type": "clip",
   "liens": [
    {
     "element": "bamtve",
     "statut": "n",
     "note": "Les télés du magasin étaient réglées sur cette chaîne. Sting chante aussi sa phrase de publicité au début.",
     "sources": [
      "bapar",
      "bamfn",
      "bamtv"
     ]
    },
    {
     "element": "badont",
     "statut": "k",
     "ok": "Mélodie reprise, Sting est crédité",
     "note": "Sting chante « I want my MTV » sur la mélodie de cette chanson, qu’il avait écrite pour The Police. Son éditeur a demandé une part, et il est donc crédité comme coauteur.",
     "sources": [
      "bamfn",
      "badss"
     ]
    }
   ],
   "sources": [
    "bapar",
    "bafilm",
    "bamfn",
    "baloud",
    "bawp"
   ]
  },
  {
   "id": "walk-of-life",
   "titre": "Walk of Life",
   "album": "brothersinarms",
   "no": 3,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:12",
   "bref": "Le musicien du métro",
   "texte": "Johnny joue de vieilles chansons dans les couloirs du métro pour gagner un peu d’argent. Mark Knopfler a eu l’idée en voyant la photo d’un jeune guitariste dans le métro, tourné vers le mur pour que le son résonne mieux.",
   "video": "kd9TlGDZGkI",
   "video_type": "clip",
   "liens": [
    {
     "element": "babebo",
     "statut": "n",
     "note": "Le titre est dans les paroles.",
     "sources": [
      "bapar",
      "bawol",
      "babeb"
     ]
    },
    {
     "element": "bagotw",
     "statut": "n",
     "note": "Le titre est dans les paroles, à peine changé.",
     "sources": [
      "bapar",
      "bawol",
      "baigw"
     ]
    },
    {
     "element": "bawhat",
     "statut": "n",
     "ok": "Allusion dans la chanson",
     "note": "La chanson en reprend les mots, à peine changés.",
     "sources": [
      "bapar",
      "bawol",
      "bawis"
     ]
    },
    {
     "element": "bamack",
     "statut": "n",
     "ok": "Allusion dans la chanson",
     "note": "Johnny chante une chanson sur un couteau. Le titre n’est pas donné, mais c’est sans doute celle-là.",
     "sources": [
      "bapar",
      "bawol",
      "bamac"
     ]
    }
   ],
   "sources": [
    "bapar",
    "bawol",
    "bawp"
   ]
  },
  {
   "id": "your-latest-trick",
   "titre": "Your Latest Trick",
   "album": "brothersinarms",
   "no": 4,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:33",
   "bref": "Trompé, au bout de la nuit",
   "texte": "C’est la fin de la nuit dans une grande ville. Les bars ferment, et les camions poubelles font un bruit de dinosaures. Un homme a le cœur brisé : la personne qu’il aimait l’a trompé. Le célèbre solo de saxophone est joué par Michael Brecker sur l’album.",
   "video": "AKiVttFnqkY",
   "video_type": "concert",
   "liens": [
    {
     "element": "bamash",
     "statut": "n",
     "note": "Les camions poubelles, comparés à des dinosaures, dansent le « monster mash ».",
     "sources": [
      "bapar",
      "bamon"
     ]
    },
    {
     "element": "babowe",
     "statut": "n",
     "note": "L’homme se compare à un clochard de ce quartier, qui comprend que sa bouteille est vide.",
     "sources": [
      "bapar",
      "babow"
     ]
    }
   ],
   "sources": [
    "bapar",
    "baylt",
    "bawp"
   ]
  },
  {
   "id": "why-worry",
   "titre": "Why Worry",
   "album": "brothersinarms",
   "no": 5,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "8:31",
   "bref": "Après la pluie",
   "texte": "Quelqu’un console la personne qu’il aime. Le monde peut être méchant, mais le rire revient après la peine, comme le soleil après la pluie. La moitié de la chanson est instrumentale.",
   "video": "YMh4jMVSO1Q",
   "video_type": "piste",
   "liens": [
    {
     "element": "baever",
     "statut": "s",
     "ok": "Chantée ensuite par eux",
     "note": "Les deux frères l’ont chantée à leur tour peu après. Mark Knopfler écoutait leurs disques quand il était adolescent. Il aurait écrit la chanson en pensant à eux, mais ce n’est pas confirmé.",
     "sources": [
      "basww",
      "bafilm",
      "baeve"
     ]
    }
   ],
   "sources": [
    "bapar",
    "basww",
    "bawp"
   ]
  },
  {
   "id": "ride-across-the-river",
   "titre": "Ride Across the River",
   "album": "brothersinarms",
   "no": 6,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:58",
   "bref": "Deux façons de faire la guerre",
   "texte": "Au début, un soldat dit se battre pour la liberté et croit sa cause juste. Ensuite, celui qui parle se bat pour l’argent et se moque de savoir pour qui il tue. Est-ce un autre homme, ou le même ? La chanson ne le dit pas. La trompette et la flûte rappellent l’Amérique latine, mais aucun pays n’est nommé.",
   "video": "VW5abTdVVu8",
   "video_type": "piste",
   "liens": [
    {
     "element": "badogs",
     "statut": "t",
     "note": "Le soldat payé se dit « chien de guerre ». L’expression vient de cette pièce. En 1974, Frederick Forsyth en a aussi fait le titre d’un roman sur des soldats payés.",
     "sources": [
      "bapar",
      "badog"
     ]
    }
   ],
   "sources": [
    "bapar",
    "bawp"
   ]
  },
  {
   "id": "the-mans-too-strong",
   "titre": "The Man’s Too Strong",
   "album": "brothersinarms",
   "no": 7,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:40",
   "bref": "La confession d’un criminel de guerre",
   "texte": "Un vieil homme, autrefois tambour à l’armée, se confesse, sans doute à un prêtre. On l’accuse de crimes de guerre. Il a participé à des tortures, volé, brûlé des livres et changé l’histoire à son avantage. Il entend encore le rire et le chant d’un homme plus fort que lui.",
   "video": "tmatuQxzF4w",
   "video_type": "piste",
   "liens": [
    {
     "element": "bajuda",
     "statut": "n",
     "note": "Dans une cour, au lever du soleil, quelqu’un est traité de Judas. La chanson ne dit pas clairement par qui. On parle aussi de l’argent qu’il a reçu, comme dans la Bible.",
     "sources": [
      "bapar",
      "bajud"
     ]
    }
   ],
   "sources": [
    "bapar",
    "bawp"
   ]
  },
  {
   "id": "one-world",
   "titre": "One World",
   "album": "brothersinarms",
   "no": 8,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:40",
   "bref": "Pas de remède",
   "texte": "Un homme a le cafard et ne trouve rien pour le guérir, ni dans sa musique ni à la télé. Il ne comprend pas ce qui pousse les autres à agir. Et il voit que les gens n’arrivent pas à former un seul monde, en paix.",
   "video": "QQmGbxgSNCM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bapar",
    "bawp"
   ]
  },
  {
   "id": "brothers-in-arms",
   "titre": "Brothers in Arms",
   "album": "brothersinarms",
   "no": 9,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "7:00",
   "bref": "Les adieux d’un soldat",
   "texte": "Un soldat va mourir sur le champ de bataille, loin de chez lui. Il dit adieu à ses compagnons, qui ne l’ont pas abandonné. Pour lui, il faut être fou pour faire la guerre à ses frères. En 2007, Mark Knopfler l’a réenregistrée pour aider d’anciens soldats britanniques.",
   "video": "jhdFe3evXpk",
   "video_type": "clip",
   "liens": [
    {
     "element": "bamalo",
     "statut": "g",
     "note": "Pendant cette guerre, le père de Mark Knopfler s’étonne que les Russes soient devenus les « frères d’armes » de l’Argentine. Son fils garde l’expression. La chanson, elle, ne nomme aucune guerre.",
     "sources": [
      "bafilm",
      "baloud",
      "babia",
      "bamal"
     ]
    },
    {
     "element": "bamoor",
     "statut": "g",
     "note": "Mark Knopfler a lu ce poème quand il était enfant. Il le cite quand il explique l’image du soldat blessé à mort, entouré de ses amis.",
     "sources": [
      "bafilm",
      "bajmo"
     ]
    },
    {
     "element": "bamist",
     "statut": "g",
     "note": "Mark Knopfler dit que le premier vers reprend le titre de ce vieil air écossais.",
     "sources": [
      "bafilm",
      "bamis"
     ]
    }
   ],
   "sources": [
    "bapar",
    "bafilm",
    "babia",
    "bawp"
   ]
  },
  {
   "id": "lay-all-your-love-on-me",
   "titre": "Lay All Your Love on Me",
   "album": "lostinspace1",
   "no": 2,
   "paroles": "Paroles et musique : Benny Andersson et Björn Ulvaeus",
   "duree": "4:23",
   "bref": "Jaloux malgré lui",
   "texte": "Une reprise d’ABBA. Quelqu’un est tombé amoureux si vite qu’il ne comprend pas ce qui lui arrive. Il ne se croyait pas jaloux, mais il voit maintenant des rivaux partout. Il supplie la personne qu’il aime de lui garder tout son amour. Tobias Sammet chante seul.",
   "video": "4sPPvtLG_Go",
   "video_type": "piste",
   "liens": [
    {
     "element": "laabba",
     "statut": "k",
     "ok": "Reprise",
     "note": "C’est une reprise : Avantasia joue ici la chanson d’ABBA.",
     "sources": [
      "lawp",
      "laabb"
     ]
    }
   ],
   "sources": [
    "la2",
    "lawp"
   ]
  },
  {
   "id": "the-story-aint-over",
   "titre": "The Story Ain’t Over",
   "album": "lostinspace1",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:59",
   "bref": "Ce n’est pas fini",
   "texte": "Un homme s’est endormi en pleurant. Il attend un signe du ciel, et il a l’impression de ne plus avoir d’avenir. La femme qu’il aime est partie avant lui, pour un moment. Mais le refrain invite à regarder les étoiles : l’histoire n’est pas finie. Bob Catley et Amanda Somerville chantent avec Tobias Sammet.",
   "video": "OOck2kHDii8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "la4",
    "lawp"
   ]
  },
  {
   "id": "return-to-avantasia",
   "titre": "Return to Avantasia",
   "album": "lostinspace1",
   "no": 5,
   "paroles": "Musique : Tobias Sammet",
   "duree": "0:47",
   "bref": "Retour au début",
   "texte": "Un très court instrumental. Le clavier y rejoue l’air de guitare de Reach Out for the Light, une chanson du premier album. Cinq ans après The Metal Opera Part II, Avantasia est de retour.",
   "video": "P-kV7i8WFqc",
   "video_type": "piste",
   "liens": [
    {
     "element": "avaval",
     "statut": "n",
     "ok": "Dans le titre",
     "note": "Le nom « Avantasia », dans le titre, mélange « Avalon » et « fantasia », l’imagination.",
     "sources": [
      "avnom",
      "laava"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "lamt",
    "lawp"
   ]
  },
  {
   "id": "ride-the-sky",
   "titre": "Ride the Sky",
   "album": "lostinspace1",
   "no": 6,
   "paroles": "Paroles et musique : John Lawton et Peter Hesslein",
   "duree": "2:55",
   "bref": "Partir dans le ciel",
   "texte": "Une reprise d’un vieux morceau de rock allemand. Quelqu’un quitte un monde trop sombre et décide de s’envoler la nuit même. Mars, Vénus et les étoiles n’ont pas l’air d’accord. Cette fois, c’est le batteur du disque qui chante : Eric Singer, connu comme batteur du groupe Kiss.",
   "video": "lak0rs0_FHs",
   "video_type": "piste",
   "liens": [
    {
     "element": "lalucr",
     "statut": "k",
     "ok": "Reprise",
     "note": "C’est une reprise : Avantasia joue ici la chanson de Lucifer’s Friend.",
     "sources": [
      "lawp",
      "laluc"
     ]
    }
   ],
   "sources": [
    "la6",
    "lamt",
    "lawp"
   ]
  },
  {
   "id": "dancing-with-tears-in-my-eyes",
   "titre": "Dancing with Tears in My Eyes",
   "album": "lostinspace2",
   "no": 3,
   "paroles": "Paroles et musique : Midge Ure, Chris Cross, Warren Cann et Billy Currie",
   "duree": "3:53",
   "bref": "Une dernière danse",
   "texte": "Une reprise d’Ultravox. Un homme rentre chez lui en voiture et sait que c’est la dernière fois. À la radio, l’animateur pleure. Alors il danse avec la femme qu’il aime, sur leur chanson préférée, en attendant la fin. Tobias Sammet chante seul.",
   "video": "qTZRhSvpGvA",
   "video_type": "piste",
   "liens": [
    {
     "element": "lbultr",
     "statut": "k",
     "ok": "Reprise",
     "note": "C’est une reprise : Avantasia joue ici la chanson d’Ultravox.",
     "sources": [
      "lbwp",
      "lbult"
     ]
    },
    {
     "element": "lbriva",
     "statut": "g",
     "note": "Midge Ure, le chanteur d’Ultravox, dit que ce livre a inspiré les paroles.",
     "sources": [
      "lbult",
      "lbriv"
     ]
    }
   ],
   "sources": [
    "lb3",
    "lbwp"
   ]
  },
  {
   "id": "scary-eyes",
   "titre": "Scary Eyes",
   "album": "lostinspace2",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:32",
   "bref": "On nous regarde",
   "texte": "Quelqu’un entend des murmures et voit des choses ramper sur les murs. Des yeux suivent tout ce que nous faisons. Un extraterrestre le suit partout, mais cela ne le dérange pas. Par contre, s’il en parle, on le prendra pour un fou. Tobias Sammet chante seul.",
   "video": "WYn7GIB-b1A",
   "video_type": "piste",
   "liens": [
    {
     "element": "lbispy",
     "statut": "n",
     "ok": "Mots repris dans la chanson",
     "note": "La chanson commence par les mots du jeu, « I spy », qui veulent dire « j’aperçois ».",
     "sources": [
      "lb4",
      "lbspy"
     ]
    }
   ],
   "sources": [
    "lb4",
    "lbwp"
   ]
  },
  {
   "id": "in-my-defence",
   "titre": "In My Defence",
   "album": "lostinspace2",
   "no": 5,
   "paroles": "Paroles et musique : Dave Clark, David Soames et Jeff Daniels",
   "duree": "3:58",
   "bref": "Je ne suis qu’un chanteur",
   "texte": "Une reprise d’une chanson de Freddie Mercury. Un homme doit se défendre, et il ne sait pas par où commencer. Le monde qu’il aime s’écroule, et il n’est qu’un chanteur : il ne peut pas réparer les erreurs des humains. Il finit par demander l’aide de Dieu. Tobias Sammet chante seul.",
   "video": "-upMGMIxHpw",
   "video_type": "piste",
   "liens": [
    {
     "element": "lbtime",
     "statut": "k",
     "ok": "Reprise d’une chanson du spectacle",
     "note": "La chanson a été écrite pour ce spectacle. Freddie Mercury, le chanteur de Queen, l’a chantée sur l’album tiré de Time, en 1986.",
     "sources": [
      "lbdef",
      "lbtim"
     ]
    }
   ],
   "sources": [
    "lb5",
    "lbwp"
   ]
  },
  {
   "id": "creepshow",
   "titre": "Creepshow",
   "album": "herebedragons",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:10",
   "bref": "Bienvenue au spectacle",
   "texte": "Des créatures de la nuit arrivent avec l’orage et nous invitent à leur spectacle d’horreur. Elles disent être les envies que l’on cache derrière les bonnes manières. Il ne faut pas trop réfléchir, juste sortir et faire la fête. Tobias Sammet la décrit comme courte et légère. Il chante seul.",
   "video": "SNEdqMFkXO4",
   "video_type": "clip",
   "liens": [
    {
     "element": "hdchar",
     "statut": "n",
     "note": "Les créatures le conduisent jusque dans nos rêves.",
     "sources": [
      "hd1",
      "hdeli"
     ]
    }
   ],
   "sources": [
    "hd1",
    "hdbw",
    "hdwp"
   ]
  },
  {
   "id": "here-be-dragons",
   "titre": "Here Be Dragons",
   "album": "herebedragons",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "8:54",
   "bref": "Un monde pour ceux qui dérangent",
   "texte": "Quelqu’un est rejeté par sa ville, et on se sert de lui comme d’un jouet. Une voix l’appelle vers un autre monde, étrange et magique, où il peut être lui-même. On y croise une personne que l’on appelle « elle » et qui se sent garçon, un homme dont personne ne voit la peine et une femme qui ne parle plus. On y trouve aussi un « Moonflower Garden », un jardin dont le nom fait penser à l’album précédent. Geoff Tate chante avec Tobias Sammet.",
   "video": "Ls46nq50VC0",
   "video_type": "piste",
   "liens": [
    {
     "element": "hddrag",
     "statut": "n",
     "note": "C’est le titre de l’album. Dans la chanson, la phrase annonce un monde inconnu, où l’on ne sera pas seul.",
     "sources": [
      "hd2",
      "hddra"
     ]
    },
    {
     "element": "hdalic",
     "statut": "n",
     "ok": "Allusion dans la chanson",
     "note": "On entre dans cet autre monde par un terrier de lapin.",
     "sources": [
      "hd2",
      "hdali"
     ]
    },
    {
     "element": "hdneff",
     "statut": "n",
     "note": "Ce bateau est cité parmi les choses étranges de ce monde.",
     "sources": [
      "hd2",
      "hdnef"
     ]
    }
   ],
   "sources": [
    "hd2",
    "hdwp"
   ]
  },
  {
   "id": "the-moorlands-at-twilight",
   "titre": "The Moorlands at Twilight",
   "album": "herebedragons",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:10",
   "bref": "Seul dans la lande",
   "texte": "Le soir tombe sur la lande, une plaine sauvage couverte de bruyère. Les arbres semblent vivants, et des ombres surveillent un passage. Le voyageur ne sait plus si ce qu’il voit est réel. C’est terrifiant et beau comme un conte de fées. Michael Kiske chante avec Tobias Sammet.",
   "video": "mAVVYmq2M5I",
   "video_type": "piste",
   "liens": [
    {
     "element": "hdbalv",
     "statut": "c",
     "ok": "Comparaison faite par le compositeur",
     "note": "Tobias Sammet compare la chanson au Bal des vampires, pour son côté opéra et dessin animé. Il pense sans doute à la comédie musicale, mais il ne le précise pas.",
     "sources": [
      "hdlm",
      "hdbal"
     ]
    }
   ],
   "sources": [
    "hd3",
    "hdbw",
    "hdwp"
   ]
  },
  {
   "id": "the-witch",
   "titre": "The Witch",
   "album": "herebedragons",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:15",
   "bref": "Des cris dans le vent",
   "texte": "Un matin gris de novembre, quelqu’un entend des pas sur les feuilles mortes, dans les champs. Il entend aussi des cris et des murmures, et il sent un fantôme le toucher. Il devient fou, mais il se répète que c’est une belle journée. Tommy Karevik, du groupe Kamelot, chante avec Tobias Sammet.",
   "video": "yg-32mWU8_E",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "hd4",
    "hdum",
    "hdwp"
   ]
  },
  {
   "id": "phantasmagoria",
   "titre": "Phantasmagoria",
   "album": "herebedragons",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:42",
   "bref": "Le maître des illusions",
   "texte": "Un maître mystérieux présente un spectacle effrayant. Des formes sortent du noir et s’emparent des spectateurs, qui n’arrivent plus à détourner les yeux. Tobias Sammet fait le lien avec les réseaux sociaux, qui récompensent ce qui est négatif. Ronnie Atkins chante avec lui.",
   "video": "tR43e-1Pujk",
   "video_type": "piste",
   "liens": [
    {
     "element": "hdfant",
     "statut": "g",
     "note": "Tobias Sammet s’est inspiré de ces spectacles du 18e siècle.",
     "sources": [
      "hdlm",
      "hdfan"
     ]
    },
    {
     "element": "hdabim",
     "statut": "t",
     "note": "La chanson reprend cette idée, et Tobias Sammet cite aussi la phrase en entretien, sans nommer Nietzsche.",
     "sources": [
      "hd5",
      "hdlm",
      "hdnie"
     ]
    }
   ],
   "sources": [
    "hd5",
    "hdlm",
    "hdwp"
   ]
  },
  {
   "id": "bring-on-the-night",
   "titre": "Bring on the Night",
   "album": "herebedragons",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:08",
   "bref": "Un hommage à un ami",
   "texte": "Des gens rejetés par le monde se rassemblent à la tombée du jour. Ils attendent la nuit, les étoiles et une musique venue du ciel. Tobias Sammet a écrit la chanson en une soirée, pour rendre hommage au groupe Magnum et à son guitariste, mort quelques mois plus tôt. Bob Catley, le chanteur de Magnum, chante avec lui.",
   "video": "rzJwIuOalic",
   "video_type": "piste",
   "liens": [
    {
     "element": "hdclar",
     "statut": "g",
     "note": "La chanson lui rend hommage. Les claviers imitent ceux de Magnum dans les années 1980.",
     "sources": [
      "hdbw",
      "hdlm",
      "hdcla"
     ]
    }
   ],
   "sources": [
    "hd6",
    "hdbw",
    "hdwp"
   ]
  },
  {
   "id": "unleash-the-kraken",
   "titre": "Unleash the Kraken",
   "album": "herebedragons",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:19",
   "bref": "Libérer le monstre",
   "texte": "Quelqu’un est seul et fait tout par habitude, comme un jouet mécanique. Une voix lui promet de le réparer et l’appelle à libérer le kraken, un monstre marin. Tobias Sammet dit que la chanson vient de la colère d’avoir été harcelé quand il était enfant. Il l’a changée en confiance en soi. Il chante seul.",
   "video": "Zglh4UbYfL8",
   "video_type": "piste",
   "liens": [
    {
     "element": "hdkrak",
     "statut": "g",
     "note": "Le kraken est la force que l’on a en soi. Tobias Sammet compare aussi son guitariste, Sascha Paeth, à une créature à huit bras.",
     "sources": [
      "hdbw",
      "hdlm",
      "hdkra"
     ]
    }
   ],
   "sources": [
    "hd7",
    "hdlm",
    "hdwp"
   ]
  },
  {
   "id": "avalon",
   "titre": "Avalon",
   "album": "herebedragons",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:36",
   "bref": "Une île dans la brume",
   "texte": "Un voyageur est debout sur une falaise, au-dessus de la mer. Une tour apparaît au loin dans la brume, portée par des fantômes, et l’appelle. On raconte que personne n’est jamais revenu de là-bas. Il peut choisir d’y aller quand même. Adrienne Cowan chante avec Tobias Sammet.",
   "video": "muyRd1KHH34",
   "video_type": "piste",
   "liens": [
    {
     "element": "hdaval",
     "statut": "n",
     "note": "C’est l’île mystérieuse où le voyageur peut aller.",
     "sources": [
      "hd8",
      "hdava"
     ]
    },
    {
     "element": "hdcorn",
     "statut": "g",
     "note": "Tobias Sammet y a vu le brouillard avancer sur la mer. Sa photo est dans le livret de l’album.",
     "sources": [
      "hdlm",
      "hdcor"
     ]
    }
   ],
   "sources": [
    "hd8",
    "hdlm",
    "hdwp"
   ]
  },
  {
   "id": "against-the-wind",
   "titre": "Against the Wind",
   "album": "herebedragons",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:42",
   "bref": "À ma façon",
   "texte": "Quelqu’un revient au bord de l’eau pour rallumer le feu qu’il avait en lui. Il refuse que les autres lui disent qui il doit être. Ceux qui n’aiment pas ce qu’il fait n’ont qu’à regarder ailleurs. Tobias Sammet y parle d’où il vient et de l’envie de rester soi-même. Kenny Leckremo, du groupe H.E.A.T., chante avec lui.",
   "video": "xN-AAIYw3Fs",
   "video_type": "video",
   "liens": [
    {
     "element": "hdgraa",
     "statut": "n",
     "note": "La chanson parle d’une quête du Graal, où se mêlent l’orgueil et la haine.",
     "sources": [
      "hd9",
      "hdgra"
     ]
    },
    {
     "element": "hdelys",
     "statut": "n",
     "note": "Ce paradis apparaît quand les étoiles se perdent dans la mer.",
     "sources": [
      "hd9",
      "hdely"
     ]
    }
   ],
   "sources": [
    "hd9",
    "hdbw",
    "hdlm",
    "hdwp"
   ]
  },
  {
   "id": "everybodys-here-until-the-end",
   "titre": "Everybody’s Here Until the End",
   "album": "herebedragons",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:22",
   "bref": "Pour son père",
   "texte": "Quelqu’un entre seul dans une pièce silencieuse et sent la présence d’une personne qu’il a perdue. Il allume une bougie et promet de prendre soin des autres, comme cette personne l’a fait pour lui. Tobias Sammet a dédié cette chanson à son père, mort douze ans plus tôt. Roy Khan, l’ancien chanteur de Kamelot, chante avec lui.",
   "video": "Iboi5ezuFMk",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "hd10",
    "hdlm",
    "hdbw",
    "hdwp"
   ]
  },
  {
   "id": "return-to-the-opera",
   "titre": "Return to the Opera",
   "album": "herebedragons",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:41",
   "bref": "Vous l’avez voulue, la voilà",
   "texte": "Une chanson en plus, sur l’édition limitée. Des fans réclament une chanson comme au début d’Avantasia, et Tobias Sammet leur en fait une, avec humour. Il est 9 heures du soir, il doit finir vite, et il écrit en buvant du vin. Il cite Gabriel et Anna, de The Metal Opera, et glisse deux titres de ses vieilles chansons. Il a vraiment écrit celle-ci en une nuit. Il chante sans invité.",
   "video": "dQr0YEDeTKk",
   "video_type": "piste",
   "liens": [
    {
     "element": "hdbett",
     "statut": "n",
     "ok": "Betty Ford est nommée dans la chanson",
     "note": "Il imagine un duo avec Betty Ford. Son nom est aussi celui de cette clinique : c’est peut-être une blague sur le vin qu’il boit.",
     "sources": [
      "hd11",
      "hdfor"
     ]
    }
   ],
   "sources": [
    "hd11",
    "hdum",
    "hdwp"
   ]
  },
  {
   "id": "welcome-to-the-shadows",
   "titre": "Welcome to the Shadows",
   "album": "moonflower",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:05",
   "bref": "Entre, si tu l’oses",
   "texte": "Tout commence dans une vieille pièce à la lumière bleue. Des voix venues de l’ombre invitent celui qui écoute à entrer dans la danse. Encore un pas, et il passe dans leur monde, où il n’a rien à craindre. Pour Tobias Sammet, c’est l’ouverture d’un théâtre tenu par la Moonflower Society. Il chante seul.",
   "video": "yxok6Ws6B80",
   "video_type": "piste",
   "liens": [
    {
     "element": "mfalic",
     "statut": "g",
     "ok": "Comparaison faite par le parolier",
     "note": "Pour décrire ce voyage, Tobias Sammet parle de descendre dans le terrier du lapin, et il cite Lewis Carroll, l’auteur d’Alice.",
     "sources": [
      "mflm",
      "mfali"
     ]
    },
    {
     "element": "mflune",
     "statut": "n",
     "note": "Elle sourit au-dessus de la danse.",
     "sources": [
      "mf1",
      "mflun"
     ]
    }
   ],
   "sources": [
    "mf1",
    "mflm",
    "mfwp"
   ]
  },
  {
   "id": "the-wicked-rule-the-night",
   "titre": "The Wicked Rule the Night",
   "album": "moonflower",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:25",
   "bref": "La nuit appartient aux méchants",
   "texte": "Des créatures mauvaises arrivent avec l’orage. Elles sèment la peur et le désordre, et elles promettent de revenir dans les rêves de celui qui écoute. Tourner la page ou la brûler n’y changera rien : l’image restera. Ralf Scheepers chante avec Tobias Sammet.",
   "video": "IfbIAJy9kF8",
   "video_type": "video",
   "liens": [
    {
     "element": "mflang",
     "statut": "n",
     "note": "C’est ainsi que parlent les créatures quand elles jettent leurs malédictions.",
     "sources": [
      "mf2",
      "mfglo"
     ]
    }
   ],
   "sources": [
    "mf2",
    "mfwp"
   ]
  },
  {
   "id": "kill-the-pain-away",
   "titre": "Kill the Pain Away",
   "album": "moonflower",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:44",
   "bref": "Continuer malgré tout",
   "texte": "Quelqu’un est à la dérive, loin de chez lui, et se sent seul. Il se demande qui il est devenu et si tous ses efforts servent à quelque chose. Il voudrait pourtant affronter avec courage le jour qui se lève. Tobias Sammet a écrit cette chanson pour la voix de Floor Jansen, du groupe Nightwish, qui chante avec lui.",
   "video": "dj50YIwoFLc",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "mf3",
    "mflg",
    "mfwp"
   ]
  },
  {
   "id": "the-inmost-light",
   "titre": "The Inmost Light",
   "album": "moonflower",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:27",
   "bref": "La lumière au fond de soi",
   "texte": "On pousse quelqu’un à monter sur scène et à jouer un rôle. Va-t-il dire adieu à celui qu’il est vraiment ? Au fond de lui, une lumière continue de briller. Tobias Sammet parle d’un monde qui veut nous transformer en autre chose. Michael Kiske chante avec lui.",
   "video": "xnID23e0TSY",
   "video_type": "video",
   "liens": [
    {
     "element": "mfinmo",
     "statut": "t",
     "ok": "Même titre",
     "note": "La chanson a le même titre que cette nouvelle d’Arthur Machen. Tobias Sammet avait cité cet écrivain parmi ses inspirations pour l’album précédent, Moonglow. Mais nous n’avons pas trouvé d’entretien où il relie cette histoire à la chanson.",
     "sources": [
      "mf4",
      "mftu",
      "mfmac"
     ]
    }
   ],
   "sources": [
    "mf4",
    "mflg",
    "mfm1",
    "mfwp"
   ]
  },
  {
   "id": "misplaced-among-the-angels",
   "titre": "Misplaced Among the Angels",
   "album": "moonflower",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:17",
   "bref": "Pas à sa place",
   "texte": "Deux voix racontent la solitude au milieu de la foule. Celle de Tobias Sammet repense à un amour perdu et a peur que la pluie efface un cœur dessiné à la craie. Celle de Floor Jansen parle de gens qui veulent crier sans qu’aucun son ne sorte, puis appelle la lune. Ensemble, elles demandent qu’on les emmène loin d’ici.",
   "video": "RRG0DO1YFic",
   "video_type": "video",
   "liens": [],
   "sources": [
    "mf5",
    "mfwp"
   ]
  },
  {
   "id": "i-tame-the-storm",
   "titre": "I Tame the Storm",
   "album": "moonflower",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:53",
   "bref": "Dompter la tempête",
   "texte": "Un marcheur avance pieds nus, sans s’occuper de ceux qui se moquent de lui. Dans la nuit, sous le vent et la pluie, il dompte la tempête. Pour Tobias Sammet, la chanson invite à se mettre à la place des autres avant de les juger. Jørn Lande chante avec lui.",
   "video": "WI0qJzPuoM8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "mf6",
    "mflg",
    "mftt",
    "mfwp"
   ]
  },
  {
   "id": "paper-plane",
   "titre": "Paper Plane",
   "album": "moonflower",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:54",
   "bref": "Léger comme du papier",
   "texte": "Quelqu’un se laisse porter par le vent comme un avion en papier. Une musique lui rappelle un bonheur qu’il ne retrouve plus. Il ne comprend plus le monde et s’éloigne, sans savoir où il va. Tobias Sammet l’avait d’abord appelée « Ronny’s Pop Song », un clin d’œil à une vieille émission de télé allemande. Ronnie Atkins chante avec lui.",
   "video": "wZgpyH_ceLI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "mf7",
    "mftt",
    "mfwp"
   ]
  },
  {
   "id": "the-moonflower-society",
   "titre": "The Moonflower Society",
   "album": "moonflower",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:14",
   "bref": "Les fleurs de la nuit",
   "texte": "La nuit tombe, et de vieux souvenirs reviennent d’un coup. Quelqu’un marche dans la brume parmi les restes de son passé : les traces d’une époque magique, d’anciens compagnons, l’insouciance de l’enfance. Il retrouve une société secrète que l’on avait chassée. Puis le passé se referme comme une porte. Bob Catley chante avec Tobias Sammet.",
   "video": "pLZ_za4a-88",
   "video_type": "clip",
   "liens": [
    {
     "element": "mffleu",
     "statut": "g",
     "note": "Tobias Sammet la voit comme un être de la nuit, qui fleurit quand le monde dort. Elle représente ses personnages bizarres et les chanteurs qui l’entourent.",
     "sources": [
      "mfbb",
      "mffle"
     ]
    },
    {
     "element": "mfnoel",
     "statut": "n",
     "ok": "Allusion probable",
     "note": "Des fantômes de Noëls passés traversent les souvenirs, comme dans ce livre.",
     "sources": [
      "mf8",
      "mfdic"
     ]
    },
    {
     "element": "mfcabi",
     "statut": "n",
     "note": "Les vieux souvenirs y sont rangés.",
     "sources": [
      "mf8",
      "mfcab"
     ]
    },
    {
     "element": "mfalcy",
     "statut": "n",
     "ok": "Mot tiré du mythe",
     "note": "Le mot anglais « halcyon », qui vient de ce mythe, décrit ce passé heureux.",
     "sources": [
      "mf8",
      "mfalc"
     ]
    },
    {
     "element": "mfburt",
     "statut": "s",
     "ok": "Lien avec le clip",
     "note": "Jess Cope a réalisé le clip. Elle avait été animatrice sur Frankenweenie, un film de Tim Burton.",
     "sources": [
      "mfsp",
      "mfjc",
      "mftt"
     ]
    }
   ],
   "sources": [
    "mf8",
    "mfbb",
    "mfwp"
   ]
  },
  {
   "id": "rhyme-and-reason",
   "titre": "Rhyme and Reason",
   "album": "moonflower",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:42",
   "bref": "Ni rime ni raison",
   "texte": "Une porte inconnue s’ouvre, et un bateau part vers la lune, avec le diable pour guide. Rien n’a de sens, et c’est très bien comme ça. Mais certains voudraient faire fondre les gens pour les verser dans un moule. Tobias Sammet dit que tout ne doit pas avoir un sens pour les adultes, et que cela peut quand même compter pour lui. Eric Martin chante avec lui.",
   "video": "9rNyQawwSQQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "mfsnar",
     "statut": "n",
     "note": "On encourage quelqu’un à partir le chasser.",
     "sources": [
      "mf9",
      "mfsna"
     ]
    }
   ],
   "sources": [
    "mf9",
    "mfm1",
    "mfwp"
   ]
  },
  {
   "id": "scars",
   "titre": "Scars",
   "album": "moonflower",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:13",
   "bref": "Ce qui pousse sur les cicatrices",
   "texte": "Une chose sans nom revient et met tout dans l’ombre. Impossible de bouger ou de fuir. La chanson demande pourtant de ne pas avoir peur et de laisser briller ses cicatrices. Tobias Sammet y parle de la pression dont il a souffert pendant des années. Pour lui, de belles choses peuvent pousser sur la douleur. Geoff Tate chante avec lui.",
   "video": "4pCLV8UQ4VQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "mfgout",
     "statut": "t",
     "note": "La chanson dit la même chose : à force de tomber, l’eau use la pierre.",
     "sources": [
      "mf10",
      "mfgut"
     ]
    }
   ],
   "sources": [
    "mf10",
    "mfm1",
    "mflg",
    "mfwp"
   ]
  },
  {
   "id": "arabesque",
   "titre": "Arabesque",
   "album": "moonflower",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "10:10",
   "bref": "Tous les fils d’une vie",
   "texte": "Un voyageur traverse des plaines, des montagnes, des mers et un désert. Il doute, et sa carte ne montre pas le vrai chemin, mais il continue. Tobias Sammet dit qu’elle est très personnelle. Elle parle de la pression et de ce que les autres attendent de lui. Jørn Lande et Michael Kiske chantent avec lui.",
   "video": "a8ct6d51dsY",
   "video_type": "piste",
   "liens": [
    {
     "element": "mfarab",
     "statut": "g",
     "note": "Les envies, les devoirs et les attentes sont comme des fils. Ensemble, ils forment un motif. La musique aussi mélange beaucoup de styles.",
     "sources": [
      "mflg",
      "mflm",
      "mfara"
     ]
    },
    {
     "element": "mfcarm",
     "statut": "c",
     "ok": "Comparaison faite par le compositeur",
     "note": "Tobias Sammet trouve que les chœurs y ressemblent par moments.",
     "sources": [
      "mflg",
      "mflm",
      "mforf"
     ]
    },
    {
     "element": "mfterr",
     "statut": "n",
     "note": "Ici, elle mène au désespoir.",
     "sources": [
      "mf11",
      "mfter"
     ]
    }
   ],
   "sources": [
    "mf11",
    "mflg",
    "mflm",
    "mfm1",
    "mfwp"
   ]
  },
  {
   "id": "ghost-in-the-moon",
   "titre": "Ghost in the Moon",
   "album": "moonglow",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "9:51",
   "bref": "Laisse-moi entrer dans la nuit",
   "texte": "Le jour, la créature se sent irréelle et se demande qui elle doit être. Elle se voit comme une rumeur, à moitié humaine, et l’autre moitié lui fait peur. Alors elle prie un fantôme dans la lune de la laisser entrer dans son monde. Des ennemis la poursuivent, et elle court se mettre à l’abri dans le noir. On y entend aussi le titre Mystery of a Blood Red Rose, de l’album précédent. Tobias Sammet chante seul.",
   "video": "tYvZOe6cmeM",
   "video_type": "piste",
   "liens": [
    {
     "element": "mgrubi",
     "statut": "n",
     "note": "On crie à la créature de le repasser dans l’autre sens, vers l’ombre.",
     "sources": [
      "mg1",
      "mgrub"
     ]
    },
    {
     "element": "mgtroi",
     "statut": "n",
     "note": "Ses ennemis se glissent dans ses rêves comme avec un cheval de Troie.",
     "sources": [
      "mg1",
      "mgtro"
     ]
    },
    {
     "element": "mgburt",
     "statut": "a",
     "note": "Tobias Sammet voulait un monde sombre et étrange, à la Tim Burton. L’image de la pochette vient des paroles de cette chanson.",
     "sources": [
      "mgtu",
      "mgmr",
      "mgbur"
     ]
    }
   ],
   "sources": [
    "mg1",
    "mgtu",
    "mgwp"
   ]
  },
  {
   "id": "book-of-shallows",
   "titre": "Book of Shallows",
   "album": "moonglow",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:00",
   "bref": "Des rêves tout faits",
   "texte": "La créature est perdue dans le noir, et on lui propose un rêve tout fait. C’est un piège : des gens fabriquent des rêves faciles, les mêmes pour tout le monde, et transforment la vie en cirque. Quand tout s’écroule, pour eux, tout se passe comme prévu. Hansi Kürsch, du groupe Blind Guardian, Mille Petrozza, du groupe Kreator, Ronnie Atkins et Jørn Lande chantent avec Tobias Sammet.",
   "video": "JUhnoSKrPLM",
   "video_type": "piste",
   "liens": [
    {
     "element": "mgmorp",
     "statut": "n",
     "note": "On lui demande de donner son étincelle à une âme perdue.",
     "sources": [
      "mg2",
      "mgmor"
     ]
    }
   ],
   "sources": [
    "mg2",
    "mgwp"
   ]
  },
  {
   "id": "moonglow",
   "titre": "Moonglow",
   "album": "moonglow",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:56",
   "bref": "Une déclaration d’amour à la lune",
   "texte": "La lumière de la lune attire la créature vers un autre monde. Là-bas, tout ce qu’elle croyait savoir disparaît, et ses rêves deviennent vrais. Pour Tobias Sammet, c’est une lettre d’amour à la lune et à la nuit. Candice Night, du groupe Blackmore’s Night, chante avec lui.",
   "video": "Mk0FTHqmO9o",
   "video_type": "clip",
   "liens": [
    {
     "element": "mggrim",
     "statut": "g",
     "note": "Ses tableaux ont inspiré l’album, surtout les paroles. Tobias Sammet en a des copies chez lui, et il les regardait en écrivant.",
     "sources": [
      "mghw",
      "mgtu",
      "mggri"
     ]
    },
    {
     "element": "mgoldf",
     "statut": "g",
     "note": "Tobias Sammet admire Mike Oldfield et trouve que cela s’entend ici, même si ce n’était pas voulu. Il cherchait une voix comme celle de Maggie Reilly, la chanteuse de « Moonlight Shadow ».",
     "sources": [
      "mgrm",
      "mgms",
      "mgold"
     ]
    }
   ],
   "sources": [
    "mg3",
    "mgms",
    "mgwp"
   ]
  },
  {
   "id": "the-raven-child",
   "titre": "The Raven Child",
   "album": "moonglow",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "11:16",
   "bref": "Le dernier refuge",
   "texte": "La créature est ici un enfant corbeau que personne n’accepte. Il est seul derrière les murs d’un château, et il demande au noir de l’accueillir et de le cacher. Un maître sévère lui refuse sa place dans le monde. À la fin, il ouvre ses ailes et s’envole vers la nuit. Hansi Kürsch et Jørn Lande chantent avec Tobias Sammet.",
   "video": "CTN2ZzpQRh4",
   "video_type": "video",
   "liens": [
    {
     "element": "mgmont",
     "statut": "g",
     "note": "Tobias Sammet a pensé à la dernière nuit des cathares dans ce château. Pour lui, c’est l’image de quelqu’un qui va jusqu’au bout de ses idées.",
     "sources": [
      "mgal",
      "mgmon"
     ]
    }
   ],
   "sources": [
    "mg4",
    "mgal",
    "mgwp"
   ]
  },
  {
   "id": "starlight",
   "titre": "Starlight",
   "album": "moonglow",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:38",
   "bref": "Un signe, s’il te plaît",
   "texte": "La créature marche seule dans une ville fantôme. Elle se demande s’il existe un endroit où l’on enterre les rêves qui ne sont jamais nés. Elle demande à une étoile de la guider, mais personne ne répond. Elle décide d’attendre quand même. Ronnie Atkins chante avec Tobias Sammet.",
   "video": "woEF06SOc_A",
   "video_type": "video",
   "liens": [],
   "sources": [
    "mg5",
    "mgwp"
   ]
  },
  {
   "id": "invincible",
   "titre": "Invincible",
   "album": "moonglow",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:07",
   "bref": "Ne plus rien sentir",
   "texte": "La créature est usée, et ses souvenirs s’effacent. Elle voudrait se jeter dans les vagues pour que la mer emporte sa fragilité. Elle serait alors invisible et invincible, mais elle ne sentirait plus rien. Geoff Tate chante avec Tobias Sammet.",
   "video": "mrWYzt-mTug",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "mg6",
    "mgwp"
   ]
  },
  {
   "id": "alchemy",
   "titre": "Alchemy",
   "album": "moonglow",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "7:28",
   "bref": "Changer les déchets en diamants",
   "texte": "Des voix s’adressent à quelqu’un qui refuse de suivre tout le monde, comme la créature. Elles promettent de changer les déchets en diamants et de réparer ceux qui ont perdu. Mais elles cachent une partie de la vérité, et elles font le spectacle pour que le public ne voie rien. Geoff Tate chante avec Tobias Sammet.",
   "video": "loKZyb0xOz0",
   "video_type": "video",
   "liens": [
    {
     "element": "mgalch",
     "statut": "n",
     "note": "Les voix disent qu’elles sont l’alchimie : elles changent les déchets en diamants.",
     "sources": [
      "mg7",
      "mgalc"
     ]
    },
    {
     "element": "mgecri",
     "statut": "t",
     "note": "La chanson commence avec cette expression.",
     "sources": [
      "mg7",
      "mgbel"
     ]
    }
   ],
   "sources": [
    "mg7",
    "mgwp"
   ]
  },
  {
   "id": "the-piper-at-the-gates-of-dawn",
   "titre": "The Piper at the Gates of Dawn",
   "album": "moonglow",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "7:20",
   "bref": "Le joueur de flûte",
   "texte": "La créature s’est habituée à vivre derrière un masque, et elle a peur de se réveiller. Elle avance comme sur un fil, au-dessus du vide. Des esprits l’appellent vers une porte. Le joueur de flûte est tout près, à l’aube. Ronnie Atkins, Jørn Lande, Eric Martin, Bob Catley et Geoff Tate chantent avec Tobias Sammet.",
   "video": "iCzd4uCrURo",
   "video_type": "piste",
   "liens": [
    {
     "element": "mgdieu",
     "statut": "g",
     "note": "Tobias Sammet le dit : le titre parle de ce livre, pas de l’album de Pink Floyd qui porte le même nom. Pan est aussi nommé dans la chanson.",
     "sources": [
      "mgmh",
      "mg8",
      "mgpan"
     ]
    },
    {
     "element": "mgvent",
     "statut": "g",
     "note": "La phrase du titre est celle d’un chapitre de ce roman. Tobias Sammet suppose que son auteur a été influencé par Le Grand Dieu Pan.",
     "sources": [
      "mgmh",
      "mgwin"
     ]
    },
    {
     "element": "mgfoll",
     "statut": "n",
     "note": "Les esprits qui appellent la créature se comparent à un feu follet.",
     "sources": [
      "mg8",
      "mgfeu"
     ]
    }
   ],
   "sources": [
    "mg8",
    "mgmh",
    "mgwp"
   ]
  },
  {
   "id": "lavender",
   "titre": "Lavender",
   "album": "moonglow",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:30",
   "bref": "L’odeur des souvenirs",
   "texte": "Une odeur de lavande réveille des souvenirs. La créature est ici un enfant à part. Les proches de cet enfant évitaient de lui dire qu’il était différent, puis il est parti dans le monde sans être prêt. À la fin, celui qui raconte regrette de ne pas avoir parlé avant que l’autre s’en aille. Bob Catley chante avec Tobias Sammet.",
   "video": "NY0iwcXhC8k",
   "video_type": "fan",
   "liens": [
    {
     "element": "mgfran",
     "statut": "a",
     "note": "Tobias Sammet cite Mary Shelley, l’autrice de Frankenstein, parmi les écrivains qui ont inspiré l’album. Il n’a pas relié ce roman à cette chanson précise, mais on y retrouve un être à part, comparé à un monstre.",
     "sources": [
      "mgmn",
      "mg9",
      "mgfra"
     ]
    }
   ],
   "sources": [
    "mg9",
    "mgwp"
   ]
  },
  {
   "id": "requiem-for-a-dream",
   "titre": "Requiem for a Dream",
   "album": "moonglow",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:08",
   "bref": "Dire adieu à un rêve",
   "texte": "La créature regarde un reflet et ne sait plus si c’est elle ou le monde qui a changé. Ses grands espoirs ont pâli, et l’avenir n’est plus ce qu’il était. Il lui reste à accepter d’être seule et à faire le deuil de son rêve. Michael Kiske chante avec Tobias Sammet.",
   "video": "2_pxW4kucBc",
   "video_type": "piste",
   "liens": [
    {
     "element": "mgrequ",
     "statut": "t",
     "ok": "Même titre",
     "note": "La chanson a le même titre et parle aussi d’un rêve perdu. Tobias Sammet n’a pas dit s’il pensait au roman ou au film.",
     "sources": [
      "mg10",
      "mgreq"
     ]
    }
   ],
   "sources": [
    "mg10",
    "mgwp"
   ]
  },
  {
   "id": "maniac",
   "titre": "Maniac",
   "album": "moonglow",
   "no": 11,
   "paroles": "Paroles : Dennis Matkosky et Michael Sembello",
   "duree": "4:31",
   "bref": "Danser pour être en paix",
   "texte": "Une reprise d’un tube de 1983. Une fille d’une ville d’usines danse jusqu’à l’épuisement, comme une folle. Tobias Sammet y a vu un lien avec son histoire : comme la créature, elle est à part, et elle n’est en paix que lorsqu’elle danse. Eric Martin chante avec lui.",
   "video": "rxCtD4Dc-yY",
   "video_type": "piste",
   "liens": [
    {
     "element": "mgflas",
     "statut": "n",
     "ok": "Reprise d’une chanson du film",
     "note": "La version d’origine, chantée par Michael Sembello, fait partie de la musique de ce film.",
     "sources": [
      "mgman",
      "mgfla"
     ]
    }
   ],
   "sources": [
    "mg11",
    "mgmr",
    "mgmh",
    "mgwp"
   ]
  },
  {
   "id": "heart",
   "titre": "Heart",
   "album": "moonglow",
   "no": 12,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:45",
   "bref": "Sous la pression",
   "texte": "Une chanson en plus, sur l’édition limitée. Comme la créature, quelqu’un vit dans un rôle choisi par les autres. Il court après la gloire et il a peur d’écouter son cœur. La mélodie est joyeuse, mais Tobias Sammet dit que les paroles parlent de la pression et de ce que les gens attendent de nous. Il chante seul.",
   "video": "4zV6mKEEj9U",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "mg12",
    "mgrm",
    "mgwp"
   ]
  },
  {
   "id": "mystery-of-a-blood-red-rose",
   "titre": "Mystery of a Blood Red Rose",
   "album": "ghostlights",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:51",
   "bref": "Saisir la nuit",
   "texte": "Depuis l’enfance, chacun joue un rôle que les autres ont choisi pour lui. Aaron ne veut plus perdre une minute. Il se laisse attirer par une rose rouge sang, belle et dangereuse, sans savoir où elle le mène. Tobias Sammet chante seul.",
   "video": "4w_58CQWHFQ",
   "video_type": "clip",
   "liens": [
    {
     "element": "ghpass",
     "statut": "n",
     "note": "Aaron compare la vie à ce théâtre : on y joue un rôle imposé.",
     "sources": [
      "gh1",
      "ghpas"
     ]
    },
    {
     "element": "ghmeat",
     "statut": "g",
     "note": "Tobias Sammet voulait que Meat Loaf la chante, mais cela n’a pas pu se faire.",
     "sources": [
      "ghmg",
      "ghro",
      "ghmea"
     ]
    },
    {
     "element": "gheuro",
     "statut": "s",
     "ok": "Fait établi",
     "note": "La chanson a participé à la finale allemande de 2016. Elle a fini troisième.",
     "sources": [
      "ghro",
      "ghmg",
      "gheur"
     ]
    }
   ],
   "sources": [
    "gh1",
    "ghro",
    "ghwp"
   ]
  },
  {
   "id": "let-the-storm-descend-upon-you",
   "titre": "Let the Storm Descend Upon You",
   "album": "ghostlights",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "12:09",
   "bref": "La Tentation entre en scène",
   "texte": "Aaron ressent des choses qu’il ne peut ni voir ni toucher. Il se demande s’il y a une vie après la mort. Le Magicien, lui, demande si Dieu n’est qu’une image dans notre tête. La Tentation lui promet des réponses s’il ose regarder le noir en face. Un savant s’en mêle aussi. Jørn Lande chante la Tentation, Ronnie Atkins le Magicien et Robert Mason le savant.",
   "video": "Y-1WfBflkB8",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghfeux",
     "statut": "n",
     "note": "La chanson parle de ces lumières fantômes, qui donnent aussi son titre à l’album. On ne sait pas si elles guident ou si elles trompent.",
     "sources": [
      "gh2",
      "ghagl",
      "ghfeu"
     ]
    }
   ],
   "sources": [
    "gh2",
    "ghwp"
   ]
  },
  {
   "id": "the-haunting",
   "titre": "The Haunting",
   "album": "ghostlights",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:42",
   "bref": "Quelqu’un près du lit",
   "texte": "Un esprit s’installe la nuit à côté d’Aaron. Il l’appelle par son nom et lui souhaite de beaux rêves, mais il ne partira pas. Aaron ne sait plus d’où viennent ces images. Il espère que c’est son imagination. Dee Snider, du groupe Twisted Sister, chante le Cauchemar.",
   "video": "ihnQx7QQOjU",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghtwil",
     "statut": "n",
     "note": "Le Cauchemar y donne rendez-vous à Aaron.",
     "sources": [
      "gh3",
      "ghtwi"
     ]
    },
    {
     "element": "ghatta",
     "statut": "g",
     "note": "Tobias Sammet cherchait une voix de théâtre qui fasse penser à ce personnage.",
     "sources": [
      "ghwp",
      "ghbw",
      "ghchi"
     ]
    }
   ],
   "sources": [
    "gh3",
    "ghbw",
    "ghwp"
   ]
  },
  {
   "id": "seduction-of-decay",
   "titre": "Seduction of Decay",
   "album": "ghostlights",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "7:18",
   "bref": "Au bord de la folie",
   "texte": "Un autre savant se présente comme l’ange du déclin. Il veut emporter Aaron avec lui et lui vider la tête. La chanson parle aussi d’un petit groupe d’élus promis au sacrifice. Aaron sent qu’il glisse vers la folie. Geoff Tate, l’ancien chanteur de Queensrÿche, joue ce savant.",
   "video": "YU4fH-zUNlY",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghblac",
     "statut": "g",
     "note": "Au départ, Tobias Sammet imaginait une version géante de cette chanson, avec la voix du jeune Robert Plant.",
     "sources": [
      "ghwp",
      "ghbla"
     ]
    },
    {
     "element": "ghoppo",
     "statut": "n",
     "note": "La chanson cite cette idée par son nom.",
     "sources": [
      "gh4",
      "ghcus"
     ]
    }
   ],
   "sources": [
    "gh4",
    "ghwp"
   ]
  },
  {
   "id": "ghostlights",
   "titre": "Ghostlights",
   "album": "ghostlights",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:43",
   "bref": "Suivre les lumières",
   "texte": "Aaron est ébloui par des lumières étranges, et il veut sortir de ce labyrinthe. Il n’a plus confiance en ses yeux. Pour lui, tout vient peut-être de sa tête, même si d’autres y verront Dieu. Le Mystique parle de quitter les rouages du temps et l’envoie chercher au fond des choses. La Tentation, elle, lui dit que la réalité n’est qu’un reflet. Michael Kiske chante le Mystique et Jørn Lande la Tentation.",
   "video": "GH3kyXAEJHo",
   "video_type": "video",
   "liens": [
    {
     "element": "ghfeux",
     "statut": "n",
     "note": "Le titre parle de ces lumières. Pour Tobias Sammet, l’album raconte tout ce qui nous détourne de ce que l’on cherche vraiment.",
     "sources": [
      "gh5",
      "ghmg",
      "ghagl",
      "ghfeu"
     ]
    },
    {
     "element": "ghtill",
     "statut": "t",
     "note": "Le Mystique envoie Aaron vers ce fondement, avec les mots de Paul Tillich.",
     "sources": [
      "gh5",
      "ghtil"
     ]
    }
   ],
   "sources": [
    "gh5",
    "ghmg",
    "ghwp"
   ]
  },
  {
   "id": "draconian-love",
   "titre": "Draconian Love",
   "album": "ghostlights",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:58",
   "bref": "Un amour trop dur",
   "texte": "Aaron aime quelqu’un qui ne lui rend pas son amour. Il se sent perdu et abandonné, et il se demande pourquoi il devrait attendre. Une voix très grave demande quand Dieu expliquera un amour aussi cruel. Herbie Langhans la chante, dans le rôle de l’Éclipse. Son ton grave donne à la chanson un côté gothique.",
   "video": "hGYfpDCBJ4A",
   "video_type": "clip",
   "liens": [
    {
     "element": "ghdrac",
     "statut": "n",
     "ok": "Le mot du titre vient de son nom",
     "note": "« Draconian » vient de son nom. Ici, le mot parle d’un amour sans pitié.",
     "sources": [
      "gh6",
      "ghdra"
     ]
    }
   ],
   "sources": [
    "gh6",
    "ghmg",
    "ghwp"
   ]
  },
  {
   "id": "master-of-the-pendulum",
   "titre": "Master of the Pendulum",
   "album": "ghostlights",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:01",
   "bref": "Le maître des horloges",
   "texte": "Aaron s’accroche à un pendule et sent que quelqu’un l’observe. C’est l’Horloger, celui qui découpe le temps et pousse tout le monde à courir. Il se présente comme un appui solide, mais il veut surtout posséder Aaron. Marko Hietala, qui jouait alors dans Nightwish, chante l’Horloger.",
   "video": "X8zHwhLEecw",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghrock",
     "statut": "t",
     "note": "L’Horloger se présente avec les mots de ce chant.",
     "sources": [
      "gh7",
      "ghroa"
     ]
    },
    {
     "element": "ghanci",
     "statut": "n",
     "note": "L’Horloger se donne ce nom de Dieu.",
     "sources": [
      "gh7",
      "ghanc"
     ]
    }
   ],
   "sources": [
    "gh7",
    "ghwp"
   ]
  },
  {
   "id": "isle-of-evermore",
   "titre": "Isle of Evermore",
   "album": "ghostlights",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:28",
   "bref": "Vers une île lointaine",
   "texte": "La Muse veut quitter un monde froid où elle est seule. Aaron la suit en bateau vers une île qui n’aurait pas de fin. La côte disparaît derrière eux. Ils se disent bien réveillés. Pourtant, la Muse se demande si ce qu’elle voit est vrai. Sharon den Adel, du groupe Within Temptation, chante la Muse.",
   "video": "ANDVRKRDNY8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "gh8",
    "ghwp"
   ]
  },
  {
   "id": "babylon-vampyres",
   "titre": "Babylon Vampyres",
   "album": "ghostlights",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "7:09",
   "bref": "La ville en feu",
   "texte": "Aaron refuse de suivre les règles, de peur de finir comme un trophée sur une étagère. Autour de lui, une foule sans tête en veut toujours plus. Un savant parle d’une chose sans nom qui s’installe dans le cerveau. Au loin, une ville brille dans la nuit : c’est Babylone qui brûle. Robert Mason chante le savant.",
   "video": "AH8Jn1P9zGQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghbaby",
     "statut": "n",
     "note": "Dans le refrain, elle brûle et on la voit briller de loin.",
     "sources": [
      "gh9",
      "ghbab"
     ]
    },
    {
     "element": "ghvamp",
     "statut": "n",
     "note": "Ils sont seulement dans le titre, écrit avec un y à l’ancienne.",
     "sources": [
      "gh9",
      "ghvam"
     ]
    },
    {
     "element": "ghorar",
     "statut": "n",
     "note": "Un rêveur croit l’avoir vu.",
     "sources": [
      "gh9",
      "ghlep"
     ]
    }
   ],
   "sources": [
    "gh9",
    "ghwp"
   ]
  },
  {
   "id": "lucifer",
   "titre": "Lucifer",
   "album": "ghostlights",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:48",
   "bref": "L’étoile tombée",
   "texte": "La Tentation parle comme l’ange chassé du ciel. Elle raconte sa chute, causée par l’orgueil, et elle parle aussi d’envie. Aaron entend des cris dans le noir. Pourtant, il appelle l’ange de lumière et se laisse tenter par les flammes. Jørn Lande chante la Tentation.",
   "video": "1WU70jQuZiE",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghluci",
     "statut": "n",
     "note": "C’est le titre. Aaron y appelle l’étoile du matin, et la Tentation raconte sa chute du ciel.",
     "sources": [
      "gh10",
      "ghluc"
     ]
    }
   ],
   "sources": [
    "gh10",
    "ghwp"
   ]
  },
  {
   "id": "unchain-the-light",
   "titre": "Unchain the Light",
   "album": "ghostlights",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:03",
   "bref": "Enchaîner la lumière",
   "texte": "Aaron cherche une réponse et ne sait plus à qui parler. Le Magicien pousse à prendre le ciel par la force. Le titre parle de libérer la lumière, mais dans le refrain, ils veulent l’enchaîner. Aaron rêve de s’en servir pour éclairer ce qui est mauvais, et de ne plus avoir peur du temps qui passe. Le Mystique conseille de regarder le monde autrement. Ronnie Atkins chante le Magicien et Michael Kiske le Mystique.",
   "video": "uPsZdOk9yGM",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghfeux",
     "statut": "n",
     "note": "Le Magicien parle de « spook lights », un autre nom des lumières fantômes.",
     "sources": [
      "gh11",
      "ghagl",
      "ghfeu"
     ]
    }
   ],
   "sources": [
    "gh11",
    "ghwp"
   ]
  },
  {
   "id": "a-restless-heart-and-obsidian-skies",
   "titre": "A Restless Heart and Obsidian Skies",
   "album": "ghostlights",
   "no": 12,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:53",
   "bref": "Continuer à marcher",
   "texte": "Aaron avance dans la nuit, sous un ciel noir et une lune rouge. Il prie pour être guidé. Il promet de marcher devant avec une lanterne et de ramener tout le monde à la maison. L’Esprit lui dit que la vérité, c’est ce que l’on ressent. Les lumières l’appellent encore, et il continue sa route. L’histoire s’arrête là, sans dire ce qu’il devient. Bob Catley, du groupe Magnum, chante l’Esprit, et on entend aussi Sharon den Adel.",
   "video": "gSTKRPfRqDI",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghsacr",
     "statut": "n",
     "note": "Aaron lui demande de le guider.",
     "sources": [
      "gh12",
      "ghsac"
     ]
    },
    {
     "element": "ghfeux",
     "statut": "n",
     "note": "Aaron les voit percer les nuages. Pour l’Esprit, est vrai ce que l’on ressent.",
     "sources": [
      "gh12",
      "ghagl",
      "ghfeu"
     ]
    }
   ],
   "sources": [
    "gh12",
    "ghmg",
    "ghwp"
   ]
  },
  {
   "id": "wake-up-to-the-moon",
   "titre": "Wake Up to the Moon",
   "album": "ghostlights",
   "no": 13,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:43",
   "bref": "L’appel de la nuit",
   "texte": "Une chanson en plus, sur l’édition spéciale. Le soleil se couche, et Aaron voit dans les étoiles ce que d’autres refusent de voir. Des voix disent de suivre son cœur, de s’abriter du jour et d’attendre la lune, loin de ceux qui veulent mettre tout le monde dans le même moule. Ronnie Atkins, Michael Kiske, Jørn Lande, Bob Catley et Robert Mason chantent avec Tobias Sammet.",
   "video": "Nsng08O7LzQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "ghange",
     "statut": "n",
     "note": "Dans le refrain, des anges qui tombent appellent celui qui écoute.",
     "sources": [
      "gh13",
      "ghang"
     ]
    }
   ],
   "sources": [
    "gh13",
    "gh13b",
    "ghwp"
   ]
  },
  {
   "id": "spectres",
   "titre": "Spectres",
   "album": "mysteryoftime",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:09",
   "bref": "Des ombres dans la ville",
   "texte": "Une nuit d’hiver, Aaron voit des ombres surgir dans sa ville. Un vieil homme s’en mêle, et les ombres perdent leur proie. Il disparaît à son tour, mais il laisse un papier avec un nom de rue. Les spectres, eux, se présentent comme une machine à faire rêver. Pour Tobias Sammet, cette machine fait peur : elle représente le temps qui s’accélère et les gens qui deviennent moins humains. Joe Lynn Turner, la voix de la Science, chante avec lui.",
   "video": "XkJkhOmtea0",
   "video_type": "piste",
   "liens": [
    {
     "element": "bvfant",
     "statut": "n",
     "note": "C’est le mot qui termine le refrain.",
     "sources": [
      "bv1",
      "bvfan"
     ]
    },
    {
     "element": "bvwork",
     "statut": "n",
     "note": "La chanson dit « poorhouse », un autre nom de ces maisons. On s’y raconte des histoires.",
     "sources": [
      "bv1",
      "bvwor"
     ]
    },
    {
     "element": "bvvern",
     "statut": "a",
     "note": "Tobias Sammet décrit toute l’histoire de l’album comme une aventure à la Jules Verne. Elle commence ici.",
     "sources": [
      "bvtm",
      "bvver"
     ]
    }
   ],
   "sources": [
    "bv1",
    "bvgr",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "the-watchmakers-dream",
   "titre": "The Watchmakers’ Dream",
   "album": "mysteryoftime",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:14",
   "bref": "Mettre tout le monde à l’heure",
   "texte": "Chaque personne vit à son propre rythme. Aaron imagine quelqu’un qui pourrait régler toutes les vies à la même heure, comme des horloges. Dans la chanson, des horlogers construisent une machine géante pour cela. Les gens n’auraient plus de volonté à eux. Les horlogers, eux, promettent de leur donner ce dont ils ont besoin. Joe Lynn Turner, la voix de la Science, chante avec Tobias Sammet. Arjen Lucassen joue le solo de guitare.",
   "video": "bVya7dLgG3I",
   "video_type": "piste",
   "liens": [
    {
     "element": "bvtour",
     "statut": "m",
     "note": "La chanson parle d’une tour tombée, d’une langue des nations et d’un rêve qui monte vers le ciel. Elle ne dit pas le nom de Babel.",
     "sources": [
      "bv2",
      "bvbab"
     ]
    }
   ],
   "sources": [
    "bv2",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "black-orchid",
   "titre": "Black Orchid",
   "album": "mysteryoftime",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:52",
   "bref": "Une nuit sans sommeil",
   "texte": "Aaron ne dort pas. Il se demande d’où vient le monde et ce qu’il y a après la mort. Il a toujours refusé les histoires de paradis, mais le doute s’installe. Il part chercher une orchidée noire, belle et étrange. Il parle à sa propre raison, chantée par Biff Byford, du groupe Saxon.",
   "video": "xEiQ5jBrSxY",
   "video_type": "piste",
   "liens": [
    {
     "element": "bvemer",
     "statut": "t",
     "note": "La chanson cite l’idée la plus connue de ce texte : ce qui est en haut est comme ce qui est en bas.",
     "sources": [
      "bv3",
      "bveme"
     ]
    }
   ],
   "sources": [
    "bv3",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "where-clock-hands-freeze",
   "titre": "Where Clock Hands Freeze",
   "album": "mysteryoftime",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:35",
   "bref": "La boutique aux horloges",
   "texte": "Aaron répond à une invitation discrète et arrive dans une boutique pleine de vieilles horloges. L’antiquaire lui confie une pendule cassée, dont les aiguilles ne bougent plus. Aaron se fie à la logique, mais il ne comprend pas ce qu’il voit. Michael Kiske, la voix de l’antiquaire, chante avec Tobias Sammet.",
   "video": "anY43bAyEM4",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bv4",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "sleepwalking",
   "titre": "Sleepwalking",
   "album": "mysteryoftime",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:52",
   "bref": "La femme du rêve",
   "texte": "Aaron fait un rêve qui le trouble. Une femme mystérieuse lui apparaît, peut-être un ange. Il a l’impression de marcher en dormant, sans rien peser, pendant qu’elle s’éloigne. Il espère qu’elle reviendra. Cloudy Yang chante l’apparition.",
   "video": "5oeuqm5j2aA",
   "video_type": "clip",
   "liens": [
    {
     "element": "bvslee",
     "statut": "g",
     "ok": "Comparaison faite par le parolier pour le clip",
     "note": "Le clip a été tourné dans une forêt enneigée. Tobias Sammet trouvait que cela ressemblait à un mélange de Sleepy Hollow et des frères Grimm.",
     "sources": [
      "bvnb",
      "bvsle"
     ]
    },
    {
     "element": "bvgrim",
     "statut": "g",
     "ok": "Comparaison faite par le parolier pour le clip",
     "note": "L’autre moitié de la comparaison de Tobias Sammet.",
     "sources": [
      "bvnb",
      "bvgri"
     ]
    }
   ],
   "sources": [
    "bv5",
    "bvnb",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "savior-in-the-clockwork",
   "titre": "Savior in the Clockwork",
   "album": "mysteryoftime",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "10:40",
   "bref": "Prisonnier de la pendule",
   "texte": "Jour et nuit, Aaron essaie de réparer la pendule. Il finit par s’évanouir et il rêve. Il voit une tour géante sous un ciel noir, puis il remonte jusqu’à la naissance du premier soleil. À son réveil, il trouve des notes écrites de sa main, et il ne les comprend pas. Dans la chanson, des voix promettent à tout le monde de penser pareil et de ne plus perdre une minute. Joe Lynn Turner chante la Science, Biff Byford la Raison et Michael Kiske l’antiquaire.",
   "video": "5ChS4XctfRk",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bv6",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "invoke-the-machine",
   "titre": "Invoke the Machine",
   "album": "mysteryoftime",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:30",
   "bref": "Le projet secret",
   "texte": "Un inconnu bien habillé vient chercher Aaron et l’emmène dans un manoir, loin de la ville. Derrière une lourde porte, des gens puissants ont un grand projet, et Aaron doit en devenir un rouage. On le presse : le temps n’attend pas ceux qui hésitent. Il est tenté, car il pourrait entrer dans l’histoire. Ronnie Atkins, du groupe Pretty Maids, chante le noble.",
   "video": "kMcNMhrk7pg",
   "video_type": "piste",
   "liens": [
    {
     "element": "bvcouc",
     "statut": "n",
     "note": "Une voix dit de quitter ce pays imaginaire et d’agir.",
     "sources": [
      "bv7",
      "bvcou",
      "bvois"
     ]
    }
   ],
   "sources": [
    "bv7",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "whats-left-of-me",
   "titre": "What’s Left of Me",
   "album": "mysteryoftime",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:07",
   "bref": "Le mendiant du pont",
   "texte": "Aaron rentre à pied, partagé entre la science et sa conscience. Près d’un pont, il croise un mendiant. Cette fois, il ne peut pas passer sans le regarder. Dans la chanson, un homme usé raconte sa longue route. Chaque fois qu’il arrivait quelque part, il n’y trouvait que du vide. Aaron se demande s’il finira comme lui. Eric Martin, du groupe Mr. Big, chante le mendiant.",
   "video": "nh1Oxy9uTuM",
   "video_type": "piste",
   "liens": [
    {
     "element": "bvzeit",
     "statut": "t",
     "note": "Dieu et la gloire sont brisés. Ce serait seulement l’esprit du temps, dit la chanson.",
     "sources": [
      "bv8",
      "bvzei"
     ]
    }
   ],
   "sources": [
    "bv8",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "dweller-in-a-dream",
   "titre": "Dweller in a Dream",
   "album": "mysteryoftime",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:45",
   "bref": "Écouter le silence",
   "texte": "Aaron doute du progrès. À l’usine, certains deviennent fous pendant que d’autres s’habituent. Il demande à Dieu pourquoi il doit toujours faire tourner la même roue. Il repense à l’antiquaire, qui lui conseillait d’écouter le silence. Mais la boutique du vieil homme a brûlé, et ses réponses avec elle. Michael Kiske, la voix de l’antiquaire, chante avec Tobias Sammet.",
   "video": "fyUmDgFWuLg",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bv9",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "the-great-mystery",
   "titre": "The Great Mystery",
   "album": "mysteryoftime",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "10:03",
   "bref": "Un signe, enfin",
   "texte": "Le cœur d’Aaron ne suit plus ses idées de scientifique. Il se sent coupé en deux, et il demande un signe. Il ne sait plus si ce qu’il vit est réel ou si c’est un rêve. Le premier chapitre se termine là, sans réponse. Bob Catley chante Epiphany, la révélation soudaine. Joe Lynn Turner, la voix de la Science, et Biff Byford, celle de la Raison, chantent aussi.",
   "video": "Ow8vN-wQNpk",
   "video_type": "piste",
   "liens": [
    {
     "element": "bvhawk",
     "statut": "g",
     "ok": "Clin d’œil confirmé par le parolier, pour le titre de l’album",
     "note": "Au départ, Tobias Sammet voulait appeler l’album A Brief Mystery of Time, un clin d’œil au titre anglais de ce livre.",
     "sources": [
      "bvgr",
      "bvhaw"
     ]
    },
    {
     "element": "bvboul",
     "statut": "n",
     "note": "Une voix conseille de regarder dedans.",
     "sources": [
      "bv10",
      "bvbou"
     ]
    }
   ],
   "sources": [
    "bv10",
    "bvgr",
    "bvhi",
    "bvwp"
   ]
  },
  {
   "id": "the-cross-and-you",
   "titre": "The Cross and You",
   "album": "mysteryoftime",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:14",
   "bref": "Seul avec sa croix",
   "texte": "Une chanson en plus, écrite exprès pour l’édition limitée. Quelqu’un avance trop vite sur une route sombre, et il fait taire la voix qui le prévient. Il doit traverser l’enfer, jusqu’à se retrouver seul avec sa croix. Tobias Sammet chante seul.",
   "video": "wYnhkPIGBGM",
   "video_type": "fan",
   "liens": [
    {
     "element": "bvneff",
     "statut": "n",
     "note": "Il dit qu’il paie ses dettes à bord de ce bateau.",
     "sources": [
      "bvcro",
      "bvnef"
     ]
    }
   ],
   "sources": [
    "bvcro",
    "bvrm",
    "bvwp"
   ]
  },
  {
   "id": "stargazers",
   "titre": "Stargazers",
   "album": "angelofbabylon",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "9:31",
   "bref": "La tête dans les étoiles",
   "texte": "Une foule venue de partout lit le ciel et rêve de partir vers l’infini. L’Épouvantail se laisse emporter avec elle, et sa raison s’en va. Une voix craintive lui dit de ne pas regarder le ciel. Au lever du soleil, tout le monde a disparu et Babylone brûle. Jørn Lande, Russell Allen, Michael Kiske et Oliver Hartmann chantent avec Tobias Sammet.",
   "video": "r82Hlu4PbSY",
   "video_type": "piste",
   "liens": [
    {
     "element": "bugoet",
     "statut": "t",
     "note": "La chanson parle d’un esprit qui nie toujours, presque avec les mots de Goethe. Méphistophélès est aussi un personnage de l’album.",
     "sources": [
      "bu1",
      "bugoe",
      "bupe",
      "bufau"
     ]
    },
    {
     "element": "bubaby",
     "statut": "n",
     "note": "À la fin de la chanson, elle est en flammes.",
     "sources": [
      "bu1",
      "bubab"
     ]
    }
   ],
   "sources": [
    "bu1",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "angel-of-babylon",
   "titre": "Angel of Babylon",
   "album": "angelofbabylon",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:28",
   "bref": "Fuir vers le paradis",
   "texte": "L’Épouvantail veut quitter Babylone, la ville du vice, pour le paradis. Il a vu beaucoup de mal en chemin. Un ange emporte ce qui reste de lui, mais vers le côté sombre du paradis. Il sent qu’il perd son innocence, puis la raison. Jørn Lande, la voix de Méphistophélès, chante avec lui.",
   "video": "VjWBBvzfSVs",
   "video_type": "piste",
   "liens": [
    {
     "element": "bubaby",
     "statut": "n",
     "note": "L’Épouvantail en part en rampant pour atteindre le paradis.",
     "sources": [
      "bu2",
      "bubab"
     ]
    },
    {
     "element": "buvenu",
     "statut": "n",
     "note": "Elle guide l’Épouvantail vers l’amour, mais par la porte de derrière.",
     "sources": [
      "bu2",
      "buven"
     ]
    },
    {
     "element": "buache",
     "statut": "n",
     "note": "L’Épouvantail se sent mal pendant qu’il le traverse.",
     "sources": [
      "bu2",
      "buach"
     ]
    },
    {
     "element": "buserp",
     "statut": "m",
     "note": "Un serpent se cache derrière le ciel.",
     "sources": [
      "bu2",
      "buser"
     ]
    }
   ],
   "sources": [
    "bu2",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "your-love-is-evil",
   "titre": "Your Love Is Evil",
   "album": "angelofbabylon",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:55",
   "bref": "Ensorcelé",
   "texte": "L’Épouvantail regarde chaque jour la femme qu’il aime, et elle fait semblant de ne pas l’entendre. Il est sûr que personne ne serait aussi proche d’elle que lui. Il sait que cet amour lui fait du mal, mais il reste sous son charme. Tobias Sammet chante seul.",
   "video": "CARFLlkJFLs",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bu3",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "death-is-just-a-feeling",
   "titre": "Death Is Just a Feeling",
   "album": "angelofbabylon",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:24",
   "bref": "Le fantôme du grenier",
   "texte": "Un fantôme habite seul un grenier, et il est ravi d’avoir de la visite. Il a vendu son âme pour être riche pour toujours. Il invite son visiteur à le rejoindre : pour lui, la mort n’est qu’une impression. Jon Oliva, du groupe Savatage, le chante. C’est le Maître des jouets, l’homme d’affaires chanté par Alice Cooper sur The Scarecrow, revenu sous une autre forme. L’Épouvantail semble suivre le même chemin.",
   "video": "EZCrr51EmOY",
   "video_type": "piste",
   "liens": [
    {
     "element": "butimb",
     "statut": "g",
     "ok": "Comparaison faite par le parolier",
     "note": "En écrivant la chanson, Tobias Sammet avait en tête une image à la Tim Burton.",
     "sources": [
      "bumi",
      "bugr",
      "butim"
     ]
    }
   ],
   "sources": [
    "bu4",
    "bumi",
    "bucr",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "rat-race",
   "titre": "Rat Race",
   "album": "angelofbabylon",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:07",
   "bref": "La foule à genoux",
   "texte": "La foule est à genoux devant un meneur, et elle croit tous ses mensonges. Les gens avancent comme des jouets mécaniques, dans une course sans issue. Le meneur se vante d’avoir le diable dans les yeux, et son miroir lui sourit. L’Épouvantail et Jørn Lande, la voix de Méphistophélès, chantent ensemble.",
   "video": "vUqca9SNAMk",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bu5",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "down-in-the-dark",
   "titre": "Down in the Dark",
   "album": "angelofbabylon",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:25",
   "bref": "Sans retour",
   "texte": "L’Épouvantail a été blessé par les attaques et les moqueries. Il s’enfonce dans le noir, là où personne n’est jamais allé, pour résoudre une énigme. Cette fois, il ne reviendra pas. Jørn Lande, la voix de Méphistophélès, chante avec lui.",
   "video": "nbVdFV9Yk5I",
   "video_type": "piste",
   "liens": [
    {
     "element": "buvold",
     "statut": "t",
     "note": "L’Épouvantail a peur, lui aussi, de quelqu’un dont il ne faut pas dire le nom. Ce surnom est célèbre grâce à Harry Potter, mais la chanson ne dit pas de qui il s’agit.",
     "sources": [
      "bu6",
      "buvol"
     ]
    }
   ],
   "sources": [
    "bu6",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "blowing-out-the-flame",
   "titre": "Blowing Out the Flame",
   "album": "angelofbabylon",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:50",
   "bref": "Cela en valait-il la peine ?",
   "texte": "L’Épouvantail a donné son âme contre des diamants et la gloire. Maintenant, il passe la nuit éveillé et il demande à Dieu de l’aider à oublier la femme qu’il aime. Ses ambitions lui ont fait perdre ce qui était vrai. Il souffle lui-même la flamme qu’il avait en lui. Tobias Sammet chante cette ballade, accompagné d’un piano.",
   "video": "knTEhWjZ7Vc",
   "video_type": "piste",
   "liens": [
    {
     "element": "bufaus",
     "statut": "a",
     "note": "Comme Faust, il a donné son âme. Tobias Sammet compare lui-même l’histoire à Faust.",
     "sources": [
      "bu7",
      "bugr",
      "bufau"
     ]
    }
   ],
   "sources": [
    "bu7",
    "bumi",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "symphony-of-life",
   "titre": "Symphony of Life",
   "album": "angelofbabylon",
   "no": 8,
   "paroles": "Paroles : Sascha Paeth",
   "duree": "4:31",
   "bref": "Son point de vue à elle",
   "texte": "Pour une fois, ce n’est pas l’Épouvantail qui parle, mais la femme qu’il aime. Elle est chantée par Cloudy Yang. Elle aussi attend quelqu’un depuis trop longtemps, et cela la rend presque folle. Elle est prête à tout donner pour qu’il s’approche. Au départ, la chanson n’avait pas été écrite pour Avantasia.",
   "video": "cYOyZfAXO_4",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bu8",
    "bucr",
    "bumi",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "alone-i-remember",
   "titre": "Alone I Remember",
   "album": "angelofbabylon",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:46",
   "bref": "Ne pas se retourner",
   "texte": "L’Épouvantail a parcouru une longue route, la tête pleine de rêves. Il se souvient d’un moment de triomphe, mais regarder en arrière fait trop mal. Alors il avance, même au bord du gouffre. Jørn Lande, la voix de Méphistophélès, chante avec lui.",
   "video": "R1E1q3FY9KI",
   "video_type": "piste",
   "liens": [
    {
     "element": "bukubl",
     "statut": "t",
     "note": "La chanson parle d’un palais des plaisirs avec les mots du poème.",
     "sources": [
      "bu9",
      "bukue",
      "bukub"
     ]
    }
   ],
   "sources": [
    "bu9",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "promised-land",
   "titre": "Promised Land",
   "album": "angelofbabylon",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:50",
   "bref": "Le faux paradis",
   "texte": "L’Épouvantail a cru à une promesse, et il se sent trahi. Celui qui devait le sauver l’a pris par la main pour l’emmener vers un paradis qui n’en était pas un. Autour de lui, une armée d’épouvantails vides baisse la tête. Jørn Lande, la voix de Méphistophélès, chante avec lui.",
   "video": "Qt3Xir_cLu8",
   "video_type": "piste",
   "liens": [
    {
     "element": "buterr",
     "statut": "n",
     "note": "Ici, c’est un piège : on y est accueilli, puis manipulé.",
     "sources": [
      "bu10",
      "buter"
     ]
    },
    {
     "element": "bujeru",
     "statut": "n",
     "note": "Des gens se mettent en route vers elle pour suivre un rêve, poussés par la vanité.",
     "sources": [
      "bu10",
      "bujer"
     ]
    }
   ],
   "sources": [
    "bu10",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "journey-to-arcadia",
   "titre": "Journey to Arcadia",
   "album": "angelofbabylon",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "7:12",
   "bref": "Le dernier voyage",
   "texte": "L’Épouvantail redevient le garçon solitaire du début, avec une poignée de rêves. Plus il en voit, plus il comprend qu’il ne sait rien. Il repart vers un pays idéal, et il accepte de tomber en chemin. Russell Allen et Bob Catley chantent avec lui. À la fin, le rideau tombe et l’on se réveille sur un sol rembourré. Était-ce un rêve, un spectacle, un hôpital psychiatrique comme dans Twisted Mind ? La chanson ne le dit pas.",
   "video": "-3eqKVUrh88",
   "video_type": "piste",
   "liens": [
    {
     "element": "buarca",
     "statut": "n",
     "note": "C’est le but du voyage de l’Épouvantail.",
     "sources": [
      "bu11",
      "buarc"
     ]
    },
    {
     "element": "buecai",
     "statut": "t",
     "note": "Chaque soir, il prie pour qu’elles tombent des yeux de la femme qu’il aime, pour qu’elle voie enfin la vérité.",
     "sources": [
      "bu11",
      "bupau"
     ]
    }
   ],
   "sources": [
    "bu11",
    "bs1",
    "bupe",
    "buwp"
   ]
  },
  {
   "id": "the-wicked-symphony",
   "titre": "The Wicked Symphony",
   "album": "wickedsymphony",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "9:29",
   "bref": "Le succès à tout prix",
   "texte": "L’Épouvantail sent que le temps lui manque et que la folie approche. Il veut créer de la beauté et une musique qui dure. Deux voix se disputent son attention. Jørn Lande, la voix de Méphistophélès, est la tentation. Russell Allen, la voix de l’inspiration, lui rappelle ses buts de départ et l’avertit : ses vœux pourraient se réaliser.",
   "video": "vOyVAkMQ5oQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "btsouf",
     "statut": "n",
     "note": "Le refrain lui demande de venir. Le mot latin « afflatus » est dans les paroles.",
     "sources": [
      "bt1",
      "btafl"
     ]
    },
    {
     "element": "btfaus",
     "statut": "a",
     "note": "Tobias Sammet compare l’histoire de ces deux albums à Faust : le héros va et vient entre la tentation et les regrets.",
     "sources": [
      "btgr",
      "btfau"
     ]
    }
   ],
   "sources": [
    "bt1",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "wastelands",
   "titre": "Wastelands",
   "album": "wickedsymphony",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:44",
   "bref": "La rupture avec le maître",
   "texte": "La gloire passe vite, et l’Épouvantail se sent enfermé. Il ne supporte plus qu’on lui fasse la morale. Il annonce qu’il change de camp et fait ses adieux. Michael Kiske, la voix de son mentor, chante avec lui. Ceux qui vivent dans ces terres désolées ferment les yeux pour ne rien voir.",
   "video": "GDfUfdSfOvM",
   "video_type": "piste",
   "liens": [
    {
     "element": "btfran",
     "statut": "k",
     "ok": "D’après la description des personnages",
     "note": "L’Épouvantail s’éloigne du mentor qui l’a formé. Il est décrit comme sa créature de Frankenstein.",
     "sources": [
      "btpe",
      "btfra"
     ]
    }
   ],
   "sources": [
    "bt2",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "scales-of-justice",
   "titre": "Scales of Justice",
   "album": "wickedsymphony",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:03",
   "bref": "La rage",
   "texte": "Tim « Ripper » Owens chante la rage de l’Épouvantail, furieux que son mentor le désapprouve. Aveuglé par la colère, il se croit presque au paradis et se donne raison. On mène quelqu’un à l’échafaud, et la chanson dit de détourner les yeux.",
   "video": "EFkqqOpgw0g",
   "video_type": "piste",
   "liens": [
    {
     "element": "btjust",
     "statut": "n",
     "note": "Dans la chanson, elle reste en équilibre à côté de l’échafaud.",
     "sources": [
      "bt3",
      "btjus"
     ]
    }
   ],
   "sources": [
    "bt3",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "dying-for-an-angel",
   "titre": "Dying for an Angel",
   "album": "wickedsymphony",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:32",
   "bref": "Un rêve dangereux",
   "texte": "L’Épouvantail attend un miracle, mais l’ange dont il rêve lui tourne le dos. Klaus Meine, du groupe Scorpions, est la voix d’un avenir glorieux qu’il s’imagine. La chanson a l’air joyeuse, mais ce rêve le pousse à prendre des risques.",
   "video": "quH_vUCdy2o",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "bt4",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "blizzard-on-a-broken-mirror",
   "titre": "Blizzard on a Broken Mirror",
   "album": "wickedsymphony",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:08",
   "bref": "Fermer les yeux",
   "texte": "Seul dans une pièce vide, l’Épouvantail a l’impression que les murs le regardent. Il a froid et il a perdu ses rêves. Il compte sur le vin pour ne plus penser. Andre Matos est la voix qui lui dit de fermer les yeux, pour ne pas avoir à se regarder en face.",
   "video": "zoaz3_uYYKk",
   "video_type": "piste",
   "liens": [
    {
     "element": "btaced",
     "statut": "k",
     "ok": "D’après la description des personnages",
     "note": "C’est le rôle d’Andre Matos dans l’histoire : la voix qui pousse l’Épouvantail à ne plus prendre soin de lui.",
     "sources": [
      "btpe",
      "btace"
     ]
    },
    {
     "element": "btauda",
     "statut": "t",
     "note": "Il reprend ce proverbe avec amertume : en amour, lui, il arrive toujours trop tard.",
     "sources": [
      "bt5",
      "btfor"
     ]
    }
   ],
   "sources": [
    "bt5",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "runaway-train",
   "titre": "Runaway Train",
   "album": "wickedsymphony",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "8:43",
   "bref": "Impossible de s’arrêter",
   "texte": "L’Épouvantail a donné son âme pour la gloire, et il n’est même pas sûr de le regretter. Il s’accroche à un train fou qui ne fera pas demi-tour. Trois voix l’entourent : Jørn Lande, la tentation, Michael Kiske, le mentor, et Bob Catley, la voix de sa conscience. On le prévient : il danse sur la glace, et elle va casser.",
   "video": "-cssN0hBxh4",
   "video_type": "piste",
   "liens": [
    {
     "element": "btfaus",
     "statut": "a",
     "note": "Comme Faust, il a donné son âme. Tobias Sammet fait lui-même la comparaison avec Faust pour cette histoire.",
     "sources": [
      "bt6",
      "btgr",
      "btfau"
     ]
    },
    {
     "element": "btpard",
     "statut": "m",
     "note": "Il parle à un père et avoue qu’il ne sait pas ce qu’il fait.",
     "sources": [
      "bt6",
      "btluc"
     ]
    },
    {
     "element": "btquee",
     "statut": "t",
     "note": "La chanson pose la même question, presque avec les mêmes mots.",
     "sources": [
      "bt6",
      "btque"
     ]
    },
    {
     "element": "btpave",
     "statut": "t",
     "note": "On s’y agenouille sur une route pavée de bonnes intentions.",
     "sources": [
      "bt6",
      "bthel"
     ]
    }
   ],
   "sources": [
    "bt6",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "crestfallen",
   "titre": "Crestfallen",
   "album": "wickedsymphony",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:03",
   "bref": "On m’observe",
   "texte": "L’Épouvantail se regarde dans le miroir et se sent perdu. Il a l’impression que des yeux l’observent partout. Une voix se présente comme la réponse à sa douleur, et à la fois comme la raison et le vice. Jørn Lande, la voix de Méphistophélès, chante avec lui. Celui qui n’en peut plus finit par tomber de haut.",
   "video": "zsqK9ATDCj0",
   "video_type": "piste",
   "liens": [
    {
     "element": "btange",
     "statut": "n",
     "note": "Dans la chanson, des anges s’écrasent en tombant du ciel.",
     "sources": [
      "bt7",
      "btang"
     ]
    }
   ],
   "sources": [
    "bt7",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "forever-is-a-long-time",
   "titre": "Forever Is a Long Time",
   "album": "wickedsymphony",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:05",
   "bref": "L’attente",
   "texte": "Les jours de l’Épouvantail se ressemblent tous. Il ne choisit ni le diable ni le salut, et il attend que quelqu’un décide à sa place. Une voix le pousse à sortir de cette vie vide. Jørn Lande, la voix de Méphistophélès, chante avec lui. À force d’attendre, « pour toujours » paraît bien long.",
   "video": "TkDyIfNjS0k",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bt8",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "black-wings",
   "titre": "Black Wings",
   "album": "wickedsymphony",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:39",
   "bref": "La colère qui protège",
   "texte": "Ici, c’est la colère qui parle à l’Épouvantail, avec la voix de Ralf Zdiarstek. Elle dit qu’elle vit en lui depuis toujours et qu’elle va le libérer. Elle l’abrite sous ses ailes, mais elle avoue qu’elle est aussi un poison dans ses veines.",
   "video": "7A1wii1_qDE",
   "video_type": "piste",
   "liens": [
    {
     "element": "bttemp",
     "statut": "n",
     "note": "La colère s’en prend à elle dans la chanson.",
     "sources": [
      "bt9",
      "btver"
     ]
    }
   ],
   "sources": [
    "bt9",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "states-of-matter",
   "titre": "States of Matter",
   "album": "wickedsymphony",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:58",
   "bref": "Tout ne fait qu’un",
   "texte": "L’Épouvantail pense à l’infini, mais il doit encore remonter sur scène, soir après soir. Russell Allen, la voix de l’inspiration, chante avec lui. Il se dit que l’amour et la haine, le plaisir et la douleur sont une seule et même chose. Mourir serait juste passer d’un état de la matière à un autre.",
   "video": "pMp42xmaBSU",
   "video_type": "piste",
   "liens": [
    {
     "element": "btkyba",
     "statut": "m",
     "note": "On retrouve dans la chanson trois idées de ce livre : « le Tout », les vibrations et les contraires qui n’en sont pas. Tobias Sammet n’en parle pas dans les entretiens consultés.",
     "sources": [
      "bt10",
      "btkyb",
      "btkye"
     ]
    }
   ],
   "sources": [
    "bt10",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "the-edge",
   "titre": "The Edge",
   "album": "wickedsymphony",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:12",
   "bref": "Au bord du vide",
   "texte": "Seul au bout de la route, l’Épouvantail n’avait pas prévu d’aller si loin. Il ne veut ni gloire ni pitié. Il se tient au bord du vide, avec l’alcool pour seule compagnie. Il regrette des mots qui n’ont jamais été dits. L’album s’arrête là, et la suite est sur Angel of Babylon.",
   "video": "SmxVdmlasI8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bt11",
    "btpe",
    "btwp"
   ]
  },
  {
   "id": "twisted-mind",
   "titre": "Twisted Mind",
   "album": "scarecrow",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:14",
   "bref": "Chez le psychiatre",
   "texte": "L’Épouvantail est examiné par un psychiatre, chanté par Roy Khan. On lui répète qu’il n’est comme personne et qu’il finira enfermé. Mais la chanson pose aussi une question : qui a le droit de décider qu’un autre est fou ?",
   "video": "djL9Bf2cd1Y",
   "video_type": "piste",
   "liens": [
    {
     "element": "bsedwa",
     "statut": "a",
     "note": "Tobias Sammet dit qu’il y a un peu de ce film dans son histoire. Les deux héros ont un don, mais les gens les trouvent bizarres.",
     "sources": [
      "bsbb",
      "bsmr",
      "bsedw"
     ]
    }
   ],
   "sources": [
    "bs1",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "the-scarecrow",
   "titre": "The Scarecrow",
   "album": "scarecrow",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "11:12",
   "bref": "La tentation",
   "texte": "L’Épouvantail se voit comme un perdant en amour et rêve de trouver quelqu’un. Des voix lui parlent, et il essaie de retenir le démon qu’il a en lui. Méphistophélès, chanté par Jørn Lande, lui répond et l’invite à jouer avec lui. Le refrain promet la gloire : l’heure est venue de s’envoler. On entend aussi Michael Kiske.",
   "video": "Dp78bQ3NAn8",
   "video_type": "piste",
   "liens": [
    {
     "element": "bsfaus",
     "statut": "a",
     "ok": "Comparaison faite par le parolier",
     "note": "Méphistophélès est le démon de Faust. C’est aussi le nom du personnage chanté par Jørn Lande, d’après la description des personnages publiée pour la suite de l’histoire. Tobias Sammet dit qu’il y a un peu de Faust dans son récit.",
     "sources": [
      "bsbb",
      "bsgr",
      "bsrl",
      "bspe",
      "bsfau"
     ]
    },
    {
     "element": "bsicar",
     "statut": "a",
     "note": "Tobias Sammet parle d’une histoire à la Icare : plus le héros monte, plus il s’approche de la tentation.",
     "sources": [
      "bsbb",
      "bswp",
      "bsica"
     ]
    },
    {
     "element": "bsange",
     "statut": "n",
     "note": "Un ange déchu attend sa proie, et le diable vient chercher les plus faibles.",
     "sources": [
      "bsrl",
      "bs2",
      "bsang"
     ]
    }
   ],
   "sources": [
    "bs2",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "shelter-from-the-rain",
   "titre": "Shelter from the Rain",
   "album": "scarecrow",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:08",
   "bref": "La musique comme abri",
   "texte": "L’Épouvantail découvre ce qui le rend heureux : les sons. Même par une nuit froide, il n’a plus peur et il suit une musique qui le protège, comme un abri contre la pluie. Deux voix l’encouragent : son mentor, chanté par Michael Kiske, et sa bonne conscience, chantée par Bob Catley.",
   "video": "8BLR2onLBko",
   "video_type": "piste",
   "liens": [
    {
     "element": "bsneff",
     "statut": "t",
     "note": "Un soleil l’appelle vers ce bateau.",
     "sources": [
      "bs3",
      "bsnef"
     ]
    },
    {
     "element": "bscori",
     "statut": "t",
     "note": "C’est le nom donné ici à une force que l’on sent en soi quand on crée. Elle aide à surmonter les moments durs.",
     "sources": [
      "bs3",
      "bscor"
     ]
    },
    {
     "element": "bsnuit",
     "statut": "t",
     "note": "Une voix dit qu’elle est toujours là pour guider. La nuit est décrite avec les mêmes mots que dans le roman.",
     "sources": [
      "bs3",
      "bsnui"
     ]
    }
   ],
   "sources": [
    "bs3",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "carry-me-over",
   "titre": "Carry Me Over",
   "album": "scarecrow",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:52",
   "bref": "Un amour à sens unique",
   "texte": "L’Épouvantail aime une femme qui ne le remarque pas. Il pense à elle partout et attend sous la pluie, sur un toit, juste pour apercevoir son visage. Même quand elle est tout près, il se sent invisible.",
   "video": "aC-FqllS6Ls",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "bs4",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "what-kind-of-love",
   "titre": "What Kind of Love",
   "album": "scarecrow",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:55",
   "bref": "Un amour qui fait mal",
   "texte": "Une ballade avec Amanda Somerville, la voix de la femme que l’Épouvantail aime, et Michael Kiske, son mentor. Un amour qui fait aussi mal, est-ce vraiment de l’amour ? La fin donne un conseil : accepter la douleur pour guérir, et en faire une chanson.",
   "video": "2Dsw2mOq-aM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "bs5",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "another-angel-down",
   "titre": "Another Angel Down",
   "album": "scarecrow",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:41",
   "bref": "Jouer pour gagner",
   "texte": "L’Épouvantail se sent abandonné, même par Dieu. Il ne veut plus gaspiller son amour. La fortune et la gloire sont à portée de main, et il est temps de tout risquer. Jørn Lande, la voix de Méphistophélès, chante avec lui. Le refrain annonce qu’un ange de plus vient de tomber.",
   "video": "7hlaONJgFjE",
   "video_type": "piste",
   "liens": [
    {
     "element": "bsange",
     "statut": "m",
     "note": "Le refrain annonce la chute d’un ange, sans dire qui il est. On peut y voir l’Épouvantail, qui choisit la gloire.",
     "sources": [
      "bs6",
      "bsang"
     ]
    }
   ],
   "sources": [
    "bs6",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "the-toy-master",
   "titre": "The Toy Master",
   "album": "scarecrow",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:20",
   "bref": "Le marchand de rêves",
   "texte": "Ici, c’est le Maître des jouets qui parle. Il est chanté par Alice Cooper. Dans l’histoire de l’Épouvantail, c’est un homme d’affaires qui vend du rêve aux malheureux. Il promet la joie et de quoi ne plus sentir la douleur. En réalité, il se moque des foules, qui attendent un héros et qui suivent sans réfléchir.",
   "video": "drOpkpqQqQI",
   "video_type": "piste",
   "liens": [
    {
     "element": "bsrock",
     "statut": "g",
     "ok": "Comparaison faite par le parolier",
     "note": "Après le solo de guitare, un chœur chante un peu comme dans ce film. Tobias Sammet y voit de l’humour noir.",
     "sources": [
      "bsbb",
      "bsroc"
     ]
    },
    {
     "element": "bsalic",
     "statut": "t",
     "ok": "Même mot",
     "note": "Le Maître des jouets invite les gens dans son monde avec le même mot : « Wonderland ».",
     "sources": [
      "bs7",
      "bsali"
     ]
    },
    {
     "element": "bsgraa",
     "statut": "n",
     "note": "Il se présente lui-même comme le Graal.",
     "sources": [
      "bs7",
      "bsgra"
     ]
    }
   ],
   "sources": [
    "bs7",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "devil-in-the-belfry",
   "titre": "Devil in the Belfry",
   "album": "scarecrow",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:41",
   "bref": "La gloire et la vengeance",
   "texte": "L’Épouvantail est devenu une vedette. Le monde entier crie son nom, sauf la femme qui ne l’a pas aimé. Il ne lui pardonne pas : il veut hanter ses nuits et assombrir sa vie. Il se présente comme le diable dans le clocher, que tout le monde doit admirer. Jørn Lande, la voix de Méphistophélès, chante avec lui.",
   "video": "muW3LMS0vkQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "bspoed",
     "statut": "t",
     "ok": "Même titre",
     "note": "Le titre de la nouvelle en anglais est exactement celui de la chanson. Dans les entretiens consultés, Tobias Sammet ne parle pas de Poe.",
     "sources": [
      "bs8",
      "bspoe"
     ]
    },
    {
     "element": "bsmess",
     "statut": "n",
     "note": "On demande au public de l’admirer comme un messie. Tobias Sammet décrit son héros comme un messie des temps modernes.",
     "sources": [
      "bs8",
      "bsbb",
      "bsgr",
      "bsmes"
     ]
    }
   ],
   "sources": [
    "bs8",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "cry-just-a-little",
   "titre": "Cry Just a Little",
   "album": "scarecrow",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:15",
   "bref": "Quand les projecteurs s’éteignent",
   "texte": "Après le spectacle, l’Épouvantail se retrouve seul. Il a eu du succès, mais pas l’amour. Il voudrait que la femme qu’il aime pleure un peu pour lui. Bob Catley, la voix de sa conscience, chante avec lui.",
   "video": "Fimac-FW0n4",
   "video_type": "piste",
   "liens": [
    {
     "element": "bsterr",
     "statut": "n",
     "note": "Il a vu d’autres gens partir vers elle pour ne plus souffrir.",
     "sources": [
      "bs9",
      "bster"
     ]
    }
   ],
   "sources": [
    "bs9",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "i-dont-believe-in-your-love",
   "titre": "I Don’t Believe in Your Love",
   "album": "scarecrow",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:33",
   "bref": "Le choix de l’ombre",
   "texte": "L’Épouvantail en a assez d’attendre une femme qui lui a fait tant de mal. Il ne croit plus à son amour et veut l’oublier. Il demande à l’ange de la tentation de lui ouvrir la porte. Oliver Hartmann est la voix qui l’attire vers le côté sombre de la vie.",
   "video": "k4wvLG3MwdE",
   "video_type": "piste",
   "liens": [
    {
     "element": "bsbaby",
     "statut": "n",
     "note": "C’est là que l’Épouvantail dit qu’il s’en va, prêt à se battre.",
     "sources": [
      "bs10",
      "bsbab"
     ]
    }
   ],
   "sources": [
    "bs10",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "lost-in-space",
   "titre": "Lost in Space",
   "album": "scarecrow",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:52",
   "bref": "Perdu pour toujours",
   "texte": "L’Épouvantail a passé la porte, et personne n’était là pour le retenir. Il dérive comme dans l’espace, sans fin. Amanda Somerville chante avec lui. Comment aurait-il pu savoir que ce serait pour toujours ? L’album s’arrête là, mais l’histoire continue sur le suivant.",
   "video": "o26SlmROH5Q",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "bs11",
    "bspe",
    "bswp"
   ]
  },
  {
   "id": "the-seven-angels",
   "titre": "The Seven Angels",
   "album": "metalopera2",
   "no": 1,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "14:17",
   "bref": "Le jugement",
   "texte": "Presque tous les personnages chantent dans ce morceau de 14 minutes. Gabriel a volé le sceau, et chacun réagit. Une foule de croyants annonce la fin du monde. Le pape et l’évêque ont échoué et craignent la colère de Dieu. Dans la tour, la voix réclame son bien et menace de brûler ceux qui ne lui obéissent pas. À la fin, le ton devient doux : Regrin le nain et Elderane l’elfe réconfortent Gabriel, seul et loin d’Anna.",
   "video": "kuQCeNyFr5c",
   "video_type": "piste",
   "liens": [
    {
     "element": "awange",
     "statut": "t",
     "note": "Dans le refrain, ils se présentent eux-mêmes : ils apportent le jugement du ciel.",
     "sources": [
      "aw1",
      "awde",
      "avapo"
     ]
    },
    {
     "element": "awbaby",
     "statut": "n",
     "note": "Gabriel voit en elle une prophétie qui se réalise.",
     "sources": [
      "aw1",
      "awde",
      "awbab"
     ]
    },
    {
     "element": "fcarma",
     "statut": "n",
     "note": "C’est là que doit avoir lieu la dernière grande bataille entre le bien et le mal. La foule des croyants dit qu’elle approche.",
     "sources": [
      "aw1",
      "avapo"
     ]
    },
    {
     "element": "awcano",
     "statut": "m",
     "ok": "Musique reconnue dans la chanson",
     "note": "On l’entend dans la dernière partie du morceau.",
     "sources": [
      "awde",
      "awcan"
     ]
    }
   ],
   "sources": [
    "aw1",
    "awde",
    "awa2",
    "awwp"
   ]
  },
  {
   "id": "no-return",
   "titre": "No Return",
   "album": "metalopera2",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:29",
   "bref": "Vouloir en savoir plus",
   "texte": "Avantasia est sauvée pour l’instant, et Gabriel pourrait rentrer. Mais Lugaid, le druide, lui dit qu’il reste beaucoup à apprendre. Gabriel veut poser les questions qu’il n’a jamais osé poser, même s’il ne peut plus revenir en arrière. Elderane l’avertit que la vérité peut coûter cher, puis l’envoie voir un arbre très particulier.",
   "video": "rqebhllNMqM",
   "video_type": "piste",
   "liens": [
    {
     "element": "awarbr",
     "statut": "n",
     "note": "Elderane conseille à Gabriel d’aller le voir pour se libérer.",
     "sources": [
      "aw2",
      "awarb"
     ]
    },
    {
     "element": "avgnos",
     "statut": "n",
     "note": "Gabriel lui demande de le guider.",
     "sources": [
      "aw2",
      "avgno"
     ]
    }
   ],
   "sources": [
    "aw2",
    "awde",
    "awa2",
    "awwp"
   ]
  },
  {
   "id": "the-looking-glass",
   "titre": "The Looking Glass",
   "album": "metalopera2",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:53",
   "bref": "Face au miroir",
   "texte": "Gabriel a trouvé l’Arbre de la connaissance. Il espère des réponses. Dans un miroir, quelqu’un le regarde, et il se demande ce que cet autre voit. L’arbre parle, et il se moque un peu de lui. Il le prévient : chercher à tout savoir a rendu fous bien des génies, et personne ne saura jamais tout.",
   "video": "hRYVfVn0Yzs",
   "video_type": "piste",
   "liens": [
    {
     "element": "awarbr",
     "statut": "k",
     "ok": "Personnage de l’album",
     "note": "Ici, l’arbre est un personnage. Bob Catley lui prête sa voix. Dans la Bible, goûter à son fruit donne le savoir, mais fait perdre le paradis.",
     "sources": [
      "aw3",
      "awwp",
      "awarb"
     ]
    }
   ],
   "sources": [
    "aw3",
    "awde",
    "awa2",
    "awwp"
   ]
  },
  {
   "id": "in-quest-for",
   "titre": "In Quest For",
   "album": "metalopera2",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "3:54",
   "bref": "Le secret, c’est de chercher",
   "texte": "La conversation continue. L’arbre dit à Gabriel qu’il vient d’un monde où l’on enferme les esprits : on lui demande de croire sans voir, et celui qui veut vérifier est traité d’hérétique. Gabriel est perdu, car plus il essaie de comprendre, moins il y arrive. L’arbre lui répond que le secret, c’est de chercher. Cette quête n’a pas de fin.",
   "video": "pOomQtWgOWI",
   "video_type": "piste",
   "liens": [
    {
     "element": "awarbr",
     "statut": "k",
     "ok": "Personnage de l’album",
     "note": "C’est toujours lui qui répond à Gabriel.",
     "sources": [
      "aw4",
      "awwp",
      "awarb"
     ]
    },
    {
     "element": "awalch",
     "statut": "n",
     "note": "L’arbre conseille à Gabriel de l’oublier et d’arrêter de tout analyser.",
     "sources": [
      "aw4",
      "awalc"
     ]
    }
   ],
   "sources": [
    "aw4",
    "awde",
    "awa2",
    "awwp"
   ]
  },
  {
   "id": "the-final-sacrifice",
   "titre": "The Final Sacrifice",
   "album": "metalopera2",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:02",
   "bref": "Les âmes du lac",
   "texte": "Près de l’arbre, un lac se met à bouillir. Gabriel y voit des âmes qui hurlent dans les flammes. Il reconnaît l’une d’elles : c’est Jakob, son ancien maître, mais beaucoup plus jeune. Jakob le supplie de le sortir de là. Une partie de son âme lui aurait été volée peu à peu, il y a des années. Elle est retenue sous Rome.",
   "video": "6MOQ3mNxPiw",
   "video_type": "piste",
   "liens": [
    {
     "element": "awlacf",
     "statut": "m",
     "note": "Gabriel voit des âmes souffrir dans des vagues de feu. Le refrain parle aussi de soufre.",
     "sources": [
      "aw5",
      "awde",
      "awlac"
     ]
    },
    {
     "element": "avhade",
     "statut": "n",
     "note": "Gabriel et Jakob appellent ainsi l’endroit où brûlent les âmes.",
     "sources": [
      "aw5",
      "avhad"
     ]
    }
   ],
   "sources": [
    "aw5",
    "awde",
    "awa2",
    "awpa",
    "awwp"
   ]
  },
  {
   "id": "neverland",
   "titre": "Neverland",
   "album": "metalopera2",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:00",
   "bref": "Perdus nulle part",
   "texte": "Le pape, l’évêque et Jakob sont coincés à Avantasia. Ils errent sans but dans des terres désolées, à la recherche du voleur. L’évêque ne comprend pas quelle faute ils ont commise et supplie qu’on les ramène à Rome. Pour eux, c’est une sorte d’enfer. Gabriel remarque que d’autres appellent cet endroit un paradis.",
   "video": "Q13pXa4SB2I",
   "video_type": "piste",
   "liens": [
    {
     "element": "awneve",
     "statut": "t",
     "ok": "Même mot",
     "note": "Dans Peter Pan, c’est une île magique, pleine d’aventures. Ici, c’est un endroit où l’on tourne en rond, et d’où l’on voudrait sortir.",
     "sources": [
      "aw6",
      "awnev",
      "awpet"
     ]
    },
    {
     "element": "aweden",
     "statut": "n",
     "note": "L’évêque demande qu’on les y conduise.",
     "sources": [
      "aw6",
      "awarb"
     ]
    },
    {
     "element": "awbaby",
     "statut": "m",
     "note": "Babylone n’est pas nommée, mais Gabriel lance une insulte proche à Rome, la ville du pape.",
     "sources": [
      "aw6",
      "awbab"
     ]
    }
   ],
   "sources": [
    "aw6",
    "awde",
    "awa2",
    "awwp"
   ]
  },
  {
   "id": "anywhere",
   "titre": "Anywhere",
   "album": "metalopera2",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:29",
   "bref": "Loin d’Anna",
   "texte": "Une ballade chantée par Gabriel seul. Anna lui manque et il voudrait rentrer la retrouver. Mais il a décidé d’aider d’abord Jakob, dont l’âme est prisonnière. Il attend un jour meilleur et se demande si Anna est encore là, quelque part.",
   "video": "b7QBNkiyL7g",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "aw7",
    "awde",
    "awa2",
    "awwp"
   ]
  },
  {
   "id": "chalice-of-agony",
   "titre": "Chalice of Agony",
   "album": "metalopera2",
   "no": 8,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:00",
   "bref": "Le calice d’or",
   "texte": "Sous Rome, un grand calice d’or retient des âmes volées, et une bête de pierre le garde. Elderane trouve l’idée trop dangereuse, mais Gabriel part quand même avec Regrin, qui a peur. D’après le récit de l’album, ils renversent le calice et les âmes s’échappent. La bête se réveille alors et tue Regrin. Gabriel réussit à s’enfuir.",
   "video": "TJ7uOY8yTSQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "awcata",
     "statut": "k",
     "ok": "Dans l’histoire de l’album",
     "note": "Les paroles parlent de couloirs sous Rome. Selon le résumé de Wikipédia, ce sont les catacombes, et le calice s’y trouve.",
     "sources": [
      "awde",
      "avcat"
     ]
    }
   ],
   "sources": [
    "aw8",
    "awde",
    "awa2",
    "awwp"
   ]
  },
  {
   "id": "memory",
   "titre": "Memory",
   "album": "metalopera2",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:44",
   "bref": "Les cauchemars de Falk",
   "texte": "Falk von Kronberg, l’officier de justice qui faisait torturer les accusées, n’ose plus dormir. Dans ses cauchemars, une femme vient se venger avec un poignard. Il se réveille en criant, et elle est là, avec le visage de Jakob. De son côté, Gabriel se demande combien d’âmes il a libérées. Il espère que Jakob parlera à Falk en faveur d’Anna.",
   "video": "ofBUsqpz3cQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "awbala",
     "statut": "m",
     "note": "La femme du cauchemar vole sur un balai, comme les sorcières des légendes. Dans le premier album, Falk interroge une femme accusée de sorcellerie et la fait torturer.",
     "sources": [
      "aw9",
      "av4",
      "avful"
     ]
    },
    {
     "element": "awbete",
     "statut": "n",
     "note": "Dans le cauchemar de Falk, la femme arrive avec cette marque et une odeur de soufre.",
     "sources": [
      "aw9",
      "avapo"
     ]
    }
   ],
   "sources": [
    "aw9",
    "awde",
    "awwp"
   ]
  },
  {
   "id": "into-the-unknown",
   "titre": "Into the Unknown",
   "album": "metalopera2",
   "no": 10,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:29",
   "bref": "La fin de l’histoire",
   "texte": "Pour faire évader Anna, Lugaid s’introduit la nuit dans la prison. Jakob est déjà là pour la même raison, car il a changé. Falk les surprend, et Lugaid est tué. La suite change selon les résumés : pour Wikipédia, Jakob tue Falk ; pour un autre, c’est Falk qui tue Jakob. Anna, elle, s’échappe. Elle retrouve Gabriel, pleure la mort du druide, et ils partent ensemble sans savoir où. Gabriel se dit qu’un rêve survit toujours à celui qui l’a rêvé.",
   "video": "OhUh99cuzLk",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "aw10",
    "awde",
    "awpa",
    "awwp"
   ]
  },
  {
   "id": "prelude",
   "titre": "Prelude",
   "album": "metalopera",
   "no": 1,
   "paroles": "Musique : Tobias Sammet",
   "duree": "1:12",
   "bref": "Mayence, 1602",
   "texte": "Une courte ouverture instrumentale. L’histoire commence : Gabriel, un jeune religieux, aide à juger des femmes accusées de sorcellerie. Dans la tour où on les enferme, il reconnaît Anna.",
   "video": "sXcdhxApbTQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "avproc",
     "statut": "a",
     "note": "Tobias Sammet vient de Fulda. Il dit s’être inspiré en partie des vrais procès de sa ville et de ceux de Mayence.",
     "sources": [
      "avwp",
      "avful",
      "avbic"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "reach-out-for-the-light",
   "titre": "Reach Out for the Light",
   "album": "metalopera",
   "no": 2,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:33",
   "bref": "Le livre interdit",
   "texte": "Gabriel a lu un livre interdit et se retrouve en prison. Son maître, frère Jakob, lui faisait confiance. Gabriel ne sait plus qui croire : Anna est-elle coupable ? Le diable l’a-t-il trompé ? Lugaid, le vieux druide enfermé avec lui, lui répond de chercher la lumière au-delà des limites qu’on lui a fixées.",
   "video": "JumE_BqD_7o",
   "video_type": "piste",
   "liens": [
    {
     "element": "avdomi",
     "statut": "k",
     "ok": "Dans l’histoire de l’album",
     "note": "Gabriel est novice, c’est-à-dire religieux débutant, chez les dominicains de Mayence.",
     "sources": [
      "avde",
      "avdom"
     ]
    },
    {
     "element": "avdrui",
     "statut": "k",
     "ok": "Dans l’histoire de l’album",
     "note": "Lugaid Vandroiy se présente comme un druide. En vrai, il n’y avait plus de druides depuis longtemps en 1602.",
     "sources": [
      "avde",
      "avdru"
     ]
    },
    {
     "element": "avluci",
     "statut": "n",
     "note": "Gabriel l’appelle la lumière déchue. Il se demande si c’est le diable qui l’a égaré.",
     "sources": [
      "av2",
      "avluc"
     ]
    }
   ],
   "sources": [
    "av2",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "serpents-in-paradise",
   "titre": "Serpents in Paradise",
   "album": "metalopera",
   "no": 3,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:16",
   "bref": "Les remords",
   "texte": "Gabriel repense à une femme morte sur le bûcher et demande pardon de ne pas avoir vu l’être humain en elle. Frère Jakob a des remords lui aussi : il a dénoncé Gabriel, qu’il aimait comme un fils. Mais il reste persuadé qu’il faut garder les gens dans la peur. Gabriel demande à Lugaid de l’aider à sortir et à libérer Anna.",
   "video": "7MlFdr7NnxQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "avmall",
     "statut": "n",
     "note": "Gabriel le cite comme la loi que suivent les juges.",
     "sources": [
      "av3",
      "avmal"
     ]
    }
   ],
   "sources": [
    "av3",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "malleus-maleficarum",
   "titre": "Malleus Maleficarum",
   "album": "metalopera",
   "no": 4,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "1:43",
   "bref": "L’interrogatoire",
   "texte": "Une scène parlée, pas une chanson. Falk von Kronberg, un officier de justice, interroge Else Vogler. Elle jure qu’elle n’a rien fait. Il ordonne au bourreau de continuer. Selon un résumé de l’histoire, Gabriel repense à ce procès pendant la nuit.",
   "video": "3IVgaHIHk-U",
   "video_type": "piste",
   "liens": [
    {
     "element": "avmall",
     "statut": "t",
     "ok": "Même titre",
     "note": "Le titre est celui de ce livre, qui explique comment interroger et torturer les accusées.",
     "sources": [
      "av4",
      "avmal"
     ]
    },
    {
     "element": "avking",
     "statut": "c",
     "ok": "Extrait repris",
     "note": "Le passage est repris de cette chanson, que Tobias Sammet avait écrite quatre ans plus tôt avec son autre groupe.",
     "sources": [
      "avwp",
      "avkin"
     ]
    }
   ],
   "sources": [
    "av4",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "breaking-away",
   "titre": "Breaking Away",
   "album": "metalopera",
   "no": 5,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "4:35",
   "bref": "L’évasion",
   "texte": "Lugaid a un plan : s’occuper du gardien et s’enfuir, sans retour possible. Gabriel accepte, sinon Anna va mourir pendant qu’ils sont enchaînés. C’est dur pour lui. Il doit laisser sa vie de religieux derrière lui, et il espère qu’on lui pardonnera d’abandonner sa foi.",
   "video": "7KFLZfNtbE8",
   "video_type": "piste",
   "liens": [
    {
     "element": "avhade",
     "statut": "n",
     "note": "Gabriel partira même si le chemin le mène chez Hadès.",
     "sources": [
      "av5",
      "avhad"
     ]
    }
   ],
   "sources": [
    "av5",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "farewell",
   "titre": "Farewell",
   "album": "metalopera",
   "no": 6,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:33",
   "bref": "L’adieu à Anna",
   "texte": "Gabriel se souvient de son enfance avec Anna. Il la protégeait comme un grand frère. Anna lui demande où il était quand on l’a emmenée. Elle soignait les gens avec des plantes, et elle attend maintenant le bûcher. Gabriel refuse que ce soit un adieu : il reviendra. Sharon den Adel, du groupe Within Temptation, chante le rôle d’Anna.",
   "video": "3z4z5QLCvH8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "av6",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "the-glory-of-rome",
   "titre": "The Glory of Rome",
   "album": "metalopera",
   "no": 7,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:29",
   "bref": "Le voyage à Rome",
   "texte": "Falk von Kronberg, l’évêque de Mayence et frère Jakob apportent à Rome le livre que Gabriel a lu. L’évêque parle de gloire et de salut, et veut combattre par le feu ceux que l’Église rejette. Le pape tient dans sa main les sept parties d’un sceau. D’après une prophétie, elles ouvrent un pays de lumière.",
   "video": "0AR_0SwMWXk",
   "video_type": "piste",
   "liens": [
    {
     "element": "avbick",
     "statut": "k",
     "ok": "Personnage de l’album",
     "note": "Il chante dans cette chanson. C’est l’évêque de l’histoire. Le vrai était archevêque, et il dirigeait bien Mayence en 1602.",
     "sources": [
      "av7",
      "avbic"
     ]
    },
    {
     "element": "avclem",
     "statut": "k",
     "ok": "Personnage de l’album",
     "note": "Il chante dans cette chanson. C’était bien lui le pape en 1602.",
     "sources": [
      "av7",
      "avcle"
     ]
    },
    {
     "element": "avscea",
     "statut": "m",
     "note": "Dans l’album, sept parties d’un sceau donnent accès à un savoir caché. La Bible a son livre fermé par sept sceaux.",
     "sources": [
      "av7",
      "avde",
      "avapo"
     ]
    }
   ],
   "sources": [
    "av7",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "in-nomine-patris",
   "titre": "In Nomine Patris",
   "album": "metalopera",
   "no": 8,
   "paroles": "Musique : Tobias Sammet",
   "duree": "1:04",
   "bref": "Sous la ville",
   "texte": "Un instrumental. Dans l’histoire, le pape emmène ses visiteurs sous la ville de Rome. Ils trouvent une porte qui porte le même sceau que le livre lu par Gabriel. Elle s’ouvre sur un autre monde.",
   "video": "yxTTcCCYHsA",
   "video_type": "piste",
   "liens": [
    {
     "element": "avsigc",
     "statut": "t",
     "note": "Le titre veut dire « au nom du Père ». Ce sont les premiers mots de la prière, en latin.",
     "sources": [
      "avsig"
     ]
    },
    {
     "element": "avcata",
     "statut": "k",
     "ok": "Dans l’histoire de l’album",
     "note": "Le pape et ses visiteurs les traversent pour arriver à la porte.",
     "sources": [
      "avwd",
      "avcat"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "avantasia",
   "titre": "Avantasia",
   "album": "metalopera",
   "no": 9,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "5:32",
   "bref": "Quitter son corps",
   "texte": "Gabriel est blessé. Lugaid l’invite à se servir de son esprit pour quitter le monde de la chair. Des voix, dans la tête de Gabriel, décrivent un royaume de lumière, de rêves et de vie. Mais quand les gens manquent d’imagination, une tour s’élève et garde les âmes prisonnières. Il faut la faire tomber.",
   "video": "I_uXsVgS0hQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "avaval",
     "statut": "g",
     "note": "Le nom « Avantasia » mélange « Avalon » et « fantasia », l’imagination. Le livret parle d’un monde au-delà de l’imagination humaine.",
     "sources": [
      "avnom",
      "avava"
     ]
    },
    {
     "element": "avgnos",
     "statut": "n",
     "note": "Le mot est dans le refrain, pour décrire Avantasia.",
     "sources": [
      "av9",
      "avgno"
     ]
    },
    {
     "element": "avcerc",
     "statut": "k",
     "ok": "Dans l’histoire de l’album",
     "note": "Selon un résumé de l’histoire, c’est dans un cercle de pierres que Lugaid envoie Gabriel dans l’autre monde.",
     "sources": [
      "avde",
      "avcer"
     ]
    }
   ],
   "sources": [
    "av9",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "a-new-dimension",
   "titre": "A New Dimension",
   "album": "metalopera",
   "no": 10,
   "paroles": "Musique : Tobias Sammet",
   "duree": "1:39",
   "bref": "De l’autre côté",
   "texte": "Un instrumental. Gabriel ouvre les yeux à Avantasia, dans une nature éclatante. Son vrai corps est resté dans notre monde, et il en a un nouveau ici.",
   "video": "rHtgZTOfM6c",
   "video_type": "piste",
   "liens": [],
   "no_paroles": 1,
   "sources": [
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "inside",
   "titre": "Inside",
   "album": "metalopera",
   "no": 11,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "2:24",
   "bref": "Au fond de toi",
   "texte": "Elderane l’elfe et Regrin le nain expliquent à Gabriel qu’ils vivent tout au fond de l’esprit des humains. Certains les appellent l’imagination, beaucoup ne les trouvent jamais. Gabriel voudrait être ailleurs, car il rêve d’Anna en larmes. Il se demande si ses deux hôtes mourront le jour où il arrêtera de rêver.",
   "video": "4ZmdjZP9ueI",
   "video_type": "piste",
   "liens": [
    {
     "element": "avelna",
     "statut": "k",
     "ok": "Personnages de l’album",
     "note": "Andre Matos, le premier chanteur d’Angra et de Shaman, joue l’elfe Elderane. Kai Hansen, du groupe Gamma Ray, joue le nain Regrin.",
     "sources": [
      "avwp",
      "av11",
      "avelf",
      "avnai"
     ]
    }
   ],
   "sources": [
    "av11",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "sign-of-the-cross",
   "titre": "Sign of the Cross",
   "album": "metalopera",
   "no": 12,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "6:26",
   "bref": "La mission",
   "texte": "Le pape veut le pouvoir et dit que le monde obéit à l’argent. L’évêque menace au nom d’un Dieu sévère. Gabriel, lui, voit surtout du sang et de la colère sous le signe de la croix. Elderane prévient : si Avantasia disparaît, les humains perdront leur liberté. Regrin donne alors sa mission à Gabriel : reprendre le sceau au pape.",
   "video": "Yc0reRCUWCM",
   "video_type": "piste",
   "liens": [
    {
     "element": "avsigc",
     "statut": "t",
     "note": "Le titre veut dire « le signe de la croix ». Ici, c’est surtout au nom de la croix que l’on punit.",
     "sources": [
      "av12",
      "avsig"
     ]
    },
    {
     "element": "avmamm",
     "statut": "n",
     "note": "Le pape dit que Mammon, l’argent, mène le monde.",
     "sources": [
      "av12",
      "avmam"
     ]
    },
    {
     "element": "avhore",
     "statut": "n",
     "note": "L’évêque rappelle que Moïse y a reçu la loi, gravée dans la pierre.",
     "sources": [
      "av12",
      "avhor"
     ]
    },
    {
     "element": "avsept",
     "statut": "m",
     "note": "Gabriel parle de sept yeux aveuglés et du sang de l’agneau.",
     "sources": [
      "av12",
      "avde",
      "avapo"
     ]
    },
    {
     "element": "avgnos",
     "statut": "n",
     "note": "Le pape dit que les siens ont été choisis pour cacher ce savoir.",
     "sources": [
      "av12",
      "avgno"
     ]
    },
    {
     "element": "avkoso",
     "statut": "a",
     "ok": "Confirmé par le parolier, pour l’album",
     "note": "Tobias Sammet était troublé par cette guerre et par le goût de l’argent à son époque. Il a transposé tout cela au temps des sorcières. Il ne dit pas quelle chanson en parle.",
     "sources": [
      "avbw",
      "avkos"
     ]
    }
   ],
   "sources": [
    "av12",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "the-tower",
   "titre": "The Tower",
   "album": "metalopera",
   "no": 13,
   "paroles": "Paroles : Tobias Sammet",
   "duree": "9:43",
   "bref": "Le vol du sceau",
   "texte": "Gabriel rejoint la tour, au centre d’Avantasia. À l’intérieur, une voix réclame le sceau et ordonne de le jeter par-dessus les murs. Le pape pense à la récompense promise par la prophétie. Gabriel en profite pour voler le sceau. Lugaid le sent de loin : rien n’est gagné, tout commence. Jakob, lui, se demande si c’est sa faute. L’histoire s’arrête là, jusqu’au deuxième album.",
   "video": "WCtk3fUoLF4",
   "video_type": "piste",
   "liens": [
    {
     "element": "avgnos",
     "statut": "n",
     "note": "C’est la récompense dont rêve le pape : tout savoir.",
     "sources": [
      "av13",
      "avgno"
     ]
    },
    {
     "element": "avscea",
     "statut": "m",
     "note": "La voix réclame les sept parties du sceau.",
     "sources": [
      "av13",
      "avde",
      "avapo"
     ]
    }
   ],
   "sources": [
    "av13",
    "avwd",
    "avwp"
   ]
  },
  {
   "id": "when-forever-comes",
   "titre": "When Forever Comes",
   "album": "whenforever",
   "no": 1,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "6:11",
   "bref": "Le jour du « pour toujours »",
   "texte": "Quelqu’un est perdu dans les bois, la nuit. Il demande un signe aux étoiles, ou une personne qui viendrait le sauver. Une silhouette apparaît alors à l’aube et lui tend les mains : c’est un chaman. Ses cicatrices commencent à guérir et il se sent renaître. Le refrain imagine le jour où le « pour toujours » arrivera enfin. Thiago Bianchi, qui chantait déjà sur Immortal et Origins, est de retour au micro. Selon lui, ce jour est déjà là. C’est la première chanson inédite du groupe depuis son arrêt, en janvier 2023.",
   "video": "0xddGIPHENI",
   "video_type": "clip",
   "liens": [
    {
     "element": "wfheur",
     "statut": "g",
     "note": "Thiago Bianchi pense à cette formule des contes et demande à quel moment de la vie ce bonheur arrive vraiment. Pour lui, ce « pour toujours » qu’on attend est déjà arrivé.",
     "sources": [
      "wfmt",
      "wfrr",
      "wfhap"
     ]
    },
    {
     "element": "wfcham",
     "statut": "n",
     "note": "Le mot « chaman » est dans les paroles. Celui qui parle l’appelle aussi son prêtre. C’est aussi le nom du groupe.",
     "sources": [
      "wfpar",
      "wfchm"
     ]
    },
    {
     "element": "wfritu",
     "statut": "g",
     "ok": "Confirmé par le parolier, pour le clip",
     "note": "Dans le clip, un chaman fait un rituel pour réunir les musiciens. Selon Thiago Bianchi, c’est le fils du chaman de Ritual, et il rend hommage à son père.",
     "sources": [
      "wfmt",
      "wfrr",
      "wfrit"
     ]
    },
    {
     "element": "wfshaw",
     "statut": "k",
     "ok": "Crédité par le groupe",
     "note": "Txãda Shawã, un chaman de ce peuple, participe au clip. Le groupe dit vouloir montrer son respect pour les premiers peuples du Brésil.",
     "sources": [
      "wfyt",
      "wfcpi",
      "wfpib"
     ]
    }
   ],
   "sources": [
    "wfmt",
    "wfrr",
    "wfpar",
    "wfyt"
   ]
  },
  {
   "id": "tribute",
   "titre": "Tribute",
   "album": "rescue",
   "no": 1,
   "paroles": "Musique : Shaman",
   "duree": "3:17",
   "bref": "L’hommage",
   "texte": "Un instrumental qui ouvre l’album. « Tribute » veut dire « hommage » en anglais.",
   "video": "5xCSWwKlR_c",
   "video_type": "piste",
   "liens": [
    {
     "element": "samort",
     "statut": "s",
     "ok": "Selon un critique",
     "note": "Pour un critique brésilien, il ne fait aucun doute que cet hommage s’adresse à Andre Matos.",
     "sources": [
      "sabr",
      "samat"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "sabr",
    "sadc"
   ]
  },
  {
   "id": "time-is-running-out",
   "titre": "Time Is Running Out",
   "album": "rescue",
   "no": 2,
   "paroles": "Paroles et musique : Shaman",
   "duree": "5:27",
   "bref": "Réveille-toi",
   "texte": "La guerre, la misère, et un nouveau messie que les gens suivent les yeux fermés. Ils répètent ses mensonges comme s’ils y croyaient. Une voix propose même du poison en promettant mieux que la vie. Le refrain avertit : la mort est partout, le temps presse, tu pourrais être le prochain. Réveille-toi. Selon un critique, le premier solo est joué au violon, par Marcus Viana.",
   "video": "aID2TDso_e0",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sabr",
    "sa2",
    "sadc"
   ]
  },
  {
   "id": "the-i-inside",
   "titre": "The “I” Inside",
   "album": "rescue",
   "no": 3,
   "paroles": "Paroles et musique : Shaman",
   "duree": "6:11",
   "bref": "Le moi à l’intérieur",
   "texte": "Nous sommes des bombes prêtes à exploser, et nous sommes tombés amoureux de l’image que nous montrons aux autres. Nous préférons les mensonges confortables et nous restons cachés. Le refrain invite à fermer les yeux, à affronter ses démons et à retrouver son vrai « je », celui qui est à l’intérieur.",
   "video": "Syd4BjKu6i8",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "sacl",
    "sa3",
    "sadc"
   ]
  },
  {
   "id": "dont-let-it-rain",
   "titre": "Don’t Let It Rain",
   "album": "rescue",
   "no": 4,
   "paroles": "Paroles et musique : Shaman",
   "duree": "3:44",
   "bref": "Après la pluie",
   "texte": "Le ciel est gris et on attend la chaleur. Quelqu’un parle à un proche qui souffre : ne cache pas tes cicatrices, elles montrent que tu vivras encore. Avec le temps, la douleur s’apaise. Lui aussi a perdu ceux qu’il aimait, mais il continue. Selon un critique, la musique était prévue pour un album solo d’Andre Matos.",
   "video": "icx6X7k0F24",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sabr",
    "sa4",
    "sadc"
   ]
  },
  {
   "id": "where-are-you-now",
   "titre": "Where Are You Now?",
   "album": "rescue",
   "no": 5,
   "paroles": "Paroles et musique : Shaman",
   "duree": "5:32",
   "bref": "Aucune réponse",
   "texte": "Quelqu’un parle à une personne qui n’est plus là. Serais-tu fier de moi ? Me pardonnerais-tu ? Il n’y a eu ni derniers mots, ni réponse. Ceux qui restent se sentent à peine vivants, et la question revient sans cesse : où es-tu maintenant ?",
   "video": "n__grqFRkPk",
   "video_type": "piste",
   "liens": [
    {
     "element": "samort",
     "statut": "s",
     "ok": "Selon un critique",
     "note": "Un critique brésilien pense que c’est la première de quatre chansons d’affilée en hommage à Andre Matos. Les paroles ne donnent pas de nom.",
     "sources": [
      "sabr",
      "sa5",
      "samat"
     ]
    }
   ],
   "sources": [
    "sabr",
    "sa5",
    "sadc"
   ]
  },
  {
   "id": "the-spirit",
   "titre": "The Spirit",
   "album": "rescue",
   "no": 6,
   "paroles": "Paroles et musique : Shaman",
   "duree": "5:09",
   "bref": "Le chaman veille",
   "texte": "Quelqu’un prend le train vers un nouveau départ, avec la peur de se tromper. Par la fenêtre, il voit une personne qui le regarde. Mérite-t-il de garder le feu allumé ? Il voudrait qu’elle lui tienne la main et le guide jusqu’au bout. À la fin, l’esprit a la réponse, et le chaman veille sans abandonner.",
   "video": "KMYXAVHwMKw",
   "video_type": "piste",
   "liens": [
    {
     "element": "sacham",
     "statut": "n",
     "note": "Le mot « chaman » est dans les paroles. C’est aussi le nom du groupe.",
     "sources": [
      "sa6",
      "sachm"
     ]
    }
   ],
   "sources": [
    "sa6",
    "sadc"
   ]
  },
  {
   "id": "gone-too-soon",
   "titre": "Gone Too Soon",
   "album": "rescue",
   "no": 7,
   "paroles": "Paroles : Alírio Netto",
   "duree": "4:23",
   "bref": "Parti trop tôt",
   "texte": "Alírio Netto s’adresse à un chanteur disparu, qu’il appelle son frère. Plus personne ne chante comme lui. Il promet de continuer pour lui et lui demande de l’aider à le laisser partir. Selon un critique, Alírio avait commencé cette chanson pour son premier album solo, sorti en 2016, sans la terminer.",
   "video": "xCQmJL01Voc",
   "video_type": "clip",
   "liens": [
    {
     "element": "samort",
     "statut": "g",
     "ok": "Confirmé par le groupe",
     "note": "Alírio Netto a écrit cette chanson en hommage à Andre Matos. Le guitariste Hugo Mariutti raconte qu’elle a ému tout le groupe pendant l’enregistrement.",
     "sources": [
      "sawm",
      "samat"
     ]
    },
    {
     "element": "sacarr",
     "statut": "t",
     "ok": "Mêmes mots, relevés par un critique",
     "note": "Les mots « carry on », c’est-à-dire « continuer », sont dans la promesse faite à Andre.",
     "sources": [
      "sa7",
      "sabr",
      "saacr"
     ]
    },
    {
     "element": "safair",
     "statut": "t",
     "ok": "Mêmes mots, relevés par un critique",
     "note": "Alírio se dit prêt à vivre le « fairy tale » d’Andre, son conte de fées.",
     "sources": [
      "sa7",
      "sabr",
      "sarit"
     ]
    }
   ],
   "sources": [
    "sabr",
    "sa7",
    "sadc"
   ]
  },
  {
   "id": "the-boundaries-of-heaven",
   "titre": "The Boundaries of Heaven",
   "album": "rescue",
   "no": 8,
   "paroles": "Paroles et musique : Shaman",
   "duree": "5:19",
   "bref": "Les limites du ciel",
   "texte": "Quelqu’un regarde une autre personne quitter la Terre dans un vaisseau spatial. Entend-elle encore ? Peut-elle toucher les étoiles ? Redeviendront-ils un jour comme avant ? Les saisons changent et rien ne reste pareil. Celui qui parle ne croit pas aux anges, car c’est nous qui défions les limites du ciel.",
   "video": "GejkMXMxxB0",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sa8",
    "sadc"
   ]
  },
  {
   "id": "brand-new-me",
   "titre": "Brand New Me",
   "album": "rescue",
   "no": 9,
   "paroles": "Paroles : Alírio Netto",
   "duree": "5:16",
   "bref": "Renaître",
   "texte": "Quelqu’un sort du noir et montre une nouvelle version de lui-même. La douleur aide parfois à devenir entier, et le temps guérit. Rien ne dure, ni les larmes ni les sourires, alors il faut vraiment vivre. C’est la première chanson du groupe avec Alírio Netto, sortie dès 2020. Selon lui, elle parle de renaissance, comme celle du groupe.",
   "video": "AbYNgyj1UXM",
   "video_type": "clip",
   "liens": [
    {
     "element": "saboot",
     "statut": "t",
     "ok": "Mêmes mots",
     "note": "Les paroles conseillent de mourir « avec ses bottes aux pieds » plutôt que de vivre dans le mensonge.",
     "sources": [
      "sa9",
      "sabot"
     ]
    }
   ],
   "sources": [
    "sacb",
    "sabr",
    "sa9",
    "sadc"
   ]
  },
  {
   "id": "what-if",
   "titre": "What If?",
   "album": "rescue",
   "no": 10,
   "paroles": "Paroles et musique : Shaman",
   "duree": "5:06",
   "bref": "Et si ?",
   "texte": "Quelqu’un semble avoir perdu un proche et refuse d’y croire : ce serait une mauvaise blague. Il ne veut pas d’explication. L’autre est-il mieux là-bas, enfin libre ? Il imagine leurs retrouvailles, avec les mêmes rires et les mêmes larmes. Il a l’impression que l’autre est encore là, mais la douleur reste.",
   "video": "pQpkfVzPb9U",
   "video_type": "piste",
   "liens": [
    {
     "element": "sadeui",
     "statut": "a",
     "ok": "Thème de l’album",
     "note": "Alírio Netto dit que les paroles de l’album parlent des étapes du deuil. Il ne précise pas quelle chanson va avec quelle étape. Ici, le début ressemble à la première : refuser d’y croire.",
     "sources": [
      "saan",
      "sa10",
      "sadeu"
     ]
    }
   ],
   "sources": [
    "sa10",
    "sadc"
   ]
  },
  {
   "id": "the-final-rescue",
   "titre": "The Final Rescue",
   "album": "rescue",
   "no": 11,
   "paroles": "Musique : Shaman",
   "duree": "1:03",
   "bref": "L’adieu au violon",
   "texte": "Un instrumental d’une minute, porté par le violon. Il ferme l’album, juste avant la chanson bonus.",
   "video": "2FAwyGyiFEQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "saresc",
     "statut": "t",
     "ok": "Un mot en commun",
     "note": "Selon un critique, des gens ont cru à une nouvelle version de la chanson d’Andre Matos. Il ajoute que « Rescue » devait déjà être le titre d’un disque court de Shaman, vers 2005 ou 2006.",
     "sources": [
      "sabr",
      "satbf"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "sabr",
    "sadc"
   ]
  },
  {
   "id": "resilience",
   "titre": "Resilience",
   "album": "rescue",
   "no": 12,
   "paroles": "Paroles et musique : Shaman",
   "duree": "3:41",
   "bref": "Plus que mes cicatrices",
   "texte": "Les souvenirs durent plus longtemps que les larmes et les rires. Celui qui a survécu se sent à peine vivant et respire mal dans sa nouvelle réalité. Mais il est plus que ses cicatrices, et il est plus fort maintenant. Il se compare à la lune face à la nuit. C’est une chanson bonus, acoustique.",
   "video": "oOyM3EdaegQ",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sabr",
    "sa12",
    "sadc"
   ]
  },
  {
   "id": "origins-the-day-i-died",
   "titre": "Origins (The Day I Died)",
   "album": "origins",
   "no": 1,
   "paroles": "Musique : Fernando Quesada et Thiago Bianchi",
   "duree": "0:59",
   "bref": "La fuite",
   "texte": "Un instrumental qui ouvre l’histoire. Amagat, jeune garçon d’une tribu de Sibérie, atteint l’âge où l’on devient guerrier. Il croit ne pas avoir sa place et s’enfuit. Un critique y entend quelqu’un qui fuit, un cheval et des cris d’animaux.",
   "video": "eHVFjxr_leQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "orcham",
     "statut": "a",
     "ok": "Confirmé par le groupe",
     "note": "Le groupe situe l’histoire en Sibérie, qu’il présente comme la terre des premiers chamans. C’est aussi de Sibérie que vient le mot « chaman ».",
     "sources": [
      "orbl",
      "orchm",
      "orsib"
     ]
    },
    {
     "element": "oramag",
     "statut": "m",
     "ok": "Nom presque identique, non confirmé par le groupe",
     "note": "Le nom d’Amagat ressemble beaucoup à « ämägyat », un mot des chamans de Sibérie. Le groupe n’a pas expliqué ce choix, à notre connaissance.",
     "sources": [
      "orbl",
      "orcz"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "orbl",
    "orri",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "lethal-awakening",
   "titre": "Lethal Awakening",
   "album": "origins",
   "no": 2,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "3:38",
   "bref": "Le réveil",
   "texte": "Le texte qui accompagne la chanson raconte qu’Amagat ouvre les yeux comme jamais auparavant. Le brouillard autour de lui est si épais que tout semble irréel. Dans les paroles, le tonnerre gronde et la peur rugit, mais elle ne le guidera pas. Le monstre est en lui. Mortel ou non, ce réveil a eu lieu.",
   "video": "fcpqhXgbrBg",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "orl2",
    "or2",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "inferno-veil",
   "titre": "Inferno Veil",
   "album": "origins",
   "no": 3,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "5:20",
   "bref": "Le voile",
   "texte": "Amagat est coincé dans un cauchemar : il ne sent plus ses bras et n’arrive pas à se réveiller. Un voile l’empêche de voir. Son propre esprit est devenu un enfer. Selon le texte qui accompagne la chanson, il doit d’abord se libérer de la peur, d’où vient toute haine.",
   "video": "n5TV5XKCuA0",
   "video_type": "piste",
   "liens": [
    {
     "element": "ortwil",
     "statut": "t",
     "ok": "Mêmes mots",
     "note": "Au début, les paroles disent « twilight zone » pour décrire ce cauchemar. C’est le titre de la série, et une expression courante en anglais.",
     "sources": [
      "or3",
      "ortwi"
     ]
    }
   ],
   "sources": [
    "orl3",
    "or3",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "ego-pt-1",
   "titre": "Ego Pt. 1",
   "album": "origins",
   "no": 4,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "2:19",
   "bref": "Pris par son image",
   "texte": "Amagat a froid, il saigne du nez, mais il est vivant. Une image flotte devant lui et il n’arrive plus à la quitter des yeux. Il se sent comme un dieu et plonge dans le noir. Puis il comprend : c’est sa propre image qui est en train de le noyer. Ricardo Confessori l’explique : Amagat s’est perdu dans son ego, puis il décide de le combattre.",
   "video": "DzuBg6FJH34",
   "video_type": "clip",
   "liens": [
    {
     "element": "ornarc",
     "statut": "m",
     "ok": "Même idée, non confirmée par le groupe",
     "note": "Être fasciné par sa propre image au point de s’y perdre : c’est aussi ce qui arrive à Narcisse devant son reflet.",
     "sources": [
      "or4",
      "ornar"
     ]
    },
    {
     "element": "orandi",
     "statut": "k",
     "ok": "Crédité sur Metal Archives",
     "note": "Ademar Farinha joue des flûtes de Pan andines et du charango sur l’album. On ne sait pas sur quelles chansons, mais un critique remarque une flûte dans celle-ci et dans Blind Messiah.",
     "sources": [
      "orma",
      "orri",
      "orand"
     ]
    }
   ],
   "sources": [
    "or4",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "ego-pt-2",
   "titre": "Ego Pt. 2",
   "album": "origins",
   "no": 5,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "4:59",
   "bref": "Le combat",
   "texte": "Amagat se révolte contre quelqu’un en qui il avait confiance et qui le manipule. Cet ennemi, c’est son ego. Il se sent vidé, comme en transe, mais il refuse de nourrir la haine plus longtemps. Il chasse cet ennemi, ne se reconnaît plus dans le miroir et se sent enfin libre. Ricardo Confessori y voit un combat contre ses peurs et son propre esprit.",
   "video": "DzuBg6FJH34",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "or5",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "finally-home",
   "titre": "Finally Home",
   "album": "origins",
   "no": 6,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "5:50",
   "bref": "Chez soi",
   "texte": "Amagat se demande d’où il vient et où il va. La vie lui apparaît comme une danse sans fin. Il arrive là où la lumière et l’obscurité ne font qu’un : il est enfin chez lui. Thiago Bianchi explique qu’Amagat comprend alors que le plus important est d’aimer la vie. À propos du clip, il ajoute que notre maison est en nous.",
   "video": "Go6u9AAg6UY",
   "video_type": "clip",
   "liens": [
    {
     "element": "orcend",
     "statut": "t",
     "ok": "Mêmes mots",
     "note": "Les paroles disent « ashes to ashes », soit « cendres aux cendres », comme dans la prière des enterrements. Ici, c’est l’image d’une vie qui recommence sans cesse.",
     "sources": [
      "or6",
      "orash",
      "orcom"
     ]
    }
   ],
   "sources": [
    "orrb",
    "or6",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "rising-up-to-life",
   "titre": "Rising Up to Life",
   "album": "origins",
   "no": 7,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "3:36",
   "bref": "Sortir du cocon",
   "texte": "Encore une impasse. Amagat est fatigué, seul et perdu. Puis tout tremble et une brèche s’ouvre. La lumière touche son visage : le cocon est brisé. Il y était bien, mais c’est fini. Devant lui, tout est nouveau et toutes les portes sont ouvertes.",
   "video": "RxaNClzN6Qw",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "or7",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "no-mind",
   "titre": "No Mind",
   "album": "origins",
   "no": 8,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "4:10",
   "bref": "Vider son esprit",
   "texte": "Une nouvelle étape du voyage d’Amagat. La chanson s’adresse à quelqu’un qui fixe son miroir, le regard vide, prisonnier d’une image que d’autres ont choisie pour lui. Son ego le met à genoux et ne laisse pas de place à son âme. Son esprit est un poids : il doit le vider pour avancer librement. Au départ, la chanson devait être un bonus d’une réédition d’Immortal.",
   "video": "QlGQLPMIPT0",
   "video_type": "fan",
   "liens": [],
   "sources": [
    "or8",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "blind-messiah",
   "titre": "Blind Messiah",
   "album": "origins",
   "no": 9,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "5:40",
   "bref": "Le messie aveugle",
   "texte": "Amagat ne peut plus fuir son chemin. Dans le miroir, il n’y a rien à voir tant qu’il ne lâche pas prise. Il dépose alors ce qui lui pèse et se sent relié à quelque chose de plus grand. Il avance comme un messie aveugle. À la fin, il sait pourquoi il est là : il voit enfin le sens de sa vie, et son aveuglement est guéri.",
   "video": "CNN4UIvr4VM",
   "video_type": "piste",
   "liens": [
    {
     "element": "orchri",
     "statut": "g",
     "ok": "Comparaison faite par Thiago Bianchi",
     "note": "Un messie est un sauveur envoyé par Dieu. Pour les chrétiens, c’est Jésus. Thiago Bianchi compare le chaman à Jésus, à Krishna et à Bouddha, mais il ne parlait pas de cette chanson en particulier.",
     "sources": [
      "orrb",
      "orjes"
     ]
    }
   ],
   "sources": [
    "orrb",
    "or9",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "ssd-signed-sealed-and-delivered",
   "titre": "S.S.D. (Signed, Sealed and Delivered)",
   "album": "origins",
   "no": 10,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "5:50",
   "bref": "Le retour",
   "texte": "Amagat est arrivé au bout. Ce voyage lui a tout pris, et il se sent comme un nouveau-né. Le lac et le vent sont anciens, mais le sol est nouveau et le vent souffle autrement. Son destin est accompli. Dans l’histoire, il retrouve sa tribu, qui le reçoit comme guide spirituel.",
   "video": "MWERyhKgWn8",
   "video_type": "piste",
   "liens": [
    {
     "element": "orsign",
     "statut": "t",
     "ok": "Mêmes mots",
     "note": "Le titre et le refrain reprennent cette vieille formule. Pour Amagat, tout est accompli.",
     "sources": [
      "or10",
      "orssd"
     ]
    },
    {
     "element": "orcham",
     "statut": "a",
     "ok": "Confirmé par le groupe",
     "note": "À la fin de l’histoire, Amagat devient le chaman de sa tribu.",
     "sources": [
      "orbl",
      "orrb",
      "orchm"
     ]
    }
   ],
   "sources": [
    "orbl",
    "or10",
    "orit",
    "ordc"
   ]
  },
  {
   "id": "kurenai",
   "titre": "Kurenai",
   "album": "origins",
   "no": 11,
   "paroles": "Paroles : Yoshiki",
   "duree": "4:18",
   "bref": "Reprise de X Japan",
   "texte": "Un bonus de l’édition japonaise, sans lien avec l’histoire d’Amagat. Shaman reprend une chanson de X Japan et la chante en japonais. On dirait une chanson d’amour, mais Yoshiki, son auteur, dit qu’elle parle aussi du combat qu’on mène dans son cœur.",
   "video": "5A6UZgJCytg",
   "video_type": "fan",
   "liens": [
    {
     "element": "orkure",
     "statut": "k",
     "ok": "C’est une reprise",
     "note": "X Japan a sorti cette chanson en single en 1989. Shaman la joue 21 ans plus tard.",
     "sources": [
      "orkur"
     ]
    }
   ],
   "sources": [
    "orkur",
    "orri"
   ]
  },
  {
   "id": "renovatti",
   "titre": "Renovatti",
   "album": "immortal",
   "no": 1,
   "paroles": "Musique : Fabrizio Di Sarno",
   "duree": "2:59",
   "bref": "L’ouverture",
   "texte": "Un instrumental qui ouvre l’album. Il est composé par Fabrizio Di Sarno, qui joue tous les claviers du disque et dirige l’orchestre. Un critique espagnol y entend des airs arabes.",
   "video": "dVRZl4RCONA",
   "video_type": "fan",
   "liens": [],
   "no_paroles": 1,
   "sources": [
    "imra",
    "imdc"
   ]
  },
  {
   "id": "inside-chains",
   "titre": "Inside Chains",
   "album": "immortal",
   "no": 2,
   "paroles": "Paroles : Léo Mancini, Ricardo Confessori et Thiago Bianchi",
   "duree": "4:23",
   "bref": "Briser ses chaînes",
   "texte": "Quelqu’un tombe dans un puits de ténèbres. Des voix hurlent dans sa tête, et la haine lui empoisonne le cœur. On lui dit de chercher la lumière et de recommencer. Ses chaînes sont en lui : c’est à lui de les briser.",
   "video": "2LmYhRlySdk",
   "video_type": "piste",
   "liens": [
    {
     "element": "imcave",
     "statut": "m",
     "ok": "Même idée, non confirmée par le groupe",
     "note": "Des chaînes, l’obscurité, puis l’appel à sortir de la grotte et à chercher la lumière : cela rappelle l’histoire de Platon. Mais ici, les chaînes sont à l’intérieur de soi.",
     "sources": [
      "im2",
      "imcav"
     ]
    }
   ],
   "sources": [
    "im2",
    "imdc"
   ]
  },
  {
   "id": "tribal-by-blood",
   "titre": "Tribal by Blood",
   "album": "immortal",
   "no": 3,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "4:17",
   "bref": "À l’affût",
   "texte": "Un chasseur rampe et attend en silence. Il se sent lié à la terre, se fond dans la brume et devient autre chose. Il vise, prêt à attaquer. Ricardo Confessori raconte que la chanson parle de cet instant où tous les sens se concentrent pour abattre une proie.",
   "video": "KDdB2zksaFI",
   "video_type": "piste",
   "liens": [
    {
     "element": "imcham",
     "statut": "s",
     "ok": "Confirmé par Ricardo Confessori",
     "note": "Ricardo Confessori la cite parmi les chansons liées au chamanisme, auxquelles il tient.",
     "sources": [
      "imit",
      "imchm"
     ]
    }
   ],
   "sources": [
    "im3",
    "imdc"
   ]
  },
  {
   "id": "immortal",
   "titre": "Immortal",
   "album": "immortal",
   "no": 4,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "5:53",
   "bref": "Ma volonté est immortelle",
   "texte": "Quelqu’un répond à une personne qui le déteste et l’a souvent blessé. Cette haine le rend plus fort. Il ne se cachera plus. Il prie pour que l’autre change, et dit que rien n’arrêtera sa volonté. Avant la dernière prière, un chaman prend la parole.",
   "video": "ezzPTur6Y5M",
   "video_type": "piste",
   "liens": [
    {
     "element": "imquic",
     "statut": "k",
     "note": "Le chaman qu’on entend est un vrai chaman. Selon les crédits du disque, il vient de Quito, en Équateur, et parle en quichua.",
     "sources": [
      "imdc",
      "imwh",
      "imkic"
     ]
    },
    {
     "element": "imcham",
     "statut": "s",
     "ok": "Confirmé par Ricardo Confessori",
     "note": "Ricardo Confessori la cite parmi les chansons liées au chamanisme. Dans son discours, le chaman prie pour l’âme de l’autre. Il parle d’une force toujours présente et d’une volonté immortelle.",
     "sources": [
      "imit",
      "im4",
      "imchm"
     ]
    }
   ],
   "sources": [
    "im4",
    "imdc"
   ]
  },
  {
   "id": "one-life",
   "titre": "One Life",
   "album": "immortal",
   "no": 5,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "5:03",
   "bref": "Une seule vie",
   "texte": "Le soleil se lève, et quelque chose appelle et guérit celui qui parle. Pourquoi certains entendent-ils cette petite voix, même très faible ? Toutes les formes de vie sont les mêmes et n’en forment qu’une. Ricardo Confessori le résume ainsi : dans la vie, tout est lié.",
   "video": "7foNHAaQT7g",
   "video_type": "piste",
   "liens": [
    {
     "element": "imandi",
     "statut": "k",
     "ok": "Crédité sur le disque",
     "note": "Ademar Farinha joue des flûtes de Pan andines et du charango sur l’album. Un critique brésilien remarque la flûte au début de cette chanson.",
     "sources": [
      "imdc",
      "imwh",
      "imand"
     ]
    },
    {
     "element": "imcham",
     "statut": "s",
     "ok": "Confirmé par Ricardo Confessori",
     "note": "Ricardo Confessori la cite parmi les chansons liées au chamanisme, auxquelles il tient.",
     "sources": [
      "imit",
      "imchm"
     ]
    }
   ],
   "sources": [
    "imit",
    "im5",
    "imdc"
   ]
  },
  {
   "id": "in-the-dark",
   "titre": "In the Dark",
   "album": "immortal",
   "no": 6,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "4:18",
   "bref": "Sans toi",
   "texte": "La personne qu’il aime n’est plus là. Il vit dans le noir, repasse ses souvenirs et souffre de son absence. Il refuse que leur histoire s’arrête et promet d’être là. C’est le premier single de l’album.",
   "video": "L9frs5Jco9c",
   "video_type": "clip",
   "liens": [
    {
     "element": "imcham",
     "statut": "s",
     "ok": "Confirmé par Ricardo Confessori",
     "note": "Ricardo Confessori explique que la chanson parle du lien entre la vie et la mort, et de ce que fait un chaman pendant ses rituels. Les paroles, elles, ne parlent pas clairement de mort.",
     "sources": [
      "imit",
      "imchm"
     ]
    }
   ],
   "sources": [
    "imhb",
    "im6",
    "imdc"
   ]
  },
  {
   "id": "strength",
   "titre": "Strength",
   "album": "immortal",
   "no": 7,
   "paroles": "Paroles : Ricardo Confessori et Thiago Bianchi",
   "duree": "4:17",
   "bref": "Tenir bon",
   "texte": "Quelqu’un n’arrive ni à dormir ni à penser clairement. Il prie Dieu de l’aider à faire tout le chemin. Chaque matin, il est sûr que ce jour va décider de sa vie. Un rêve lui a montré sa route, et aucune perte ne l’arrêtera.",
   "video": "Wbhrg7kdTf8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "im7",
    "imdc"
   ]
  },
  {
   "id": "freedom",
   "titre": "Freedom",
   "album": "immortal",
   "no": 8,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "4:43",
   "bref": "Vivre en cage",
   "texte": "Quelqu’un étouffe dans une relation, sans doute un couple. L’autre n’a jamais cru en lui. Il sent une chaîne autour de son cou et rêve d’ouvrir ses ailes. On ne peut pas revenir en arrière, dit-il. Il se demande ce qu’est vraiment la liberté.",
   "video": "bJnYOWs55LI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "im8",
    "imdc"
   ]
  },
  {
   "id": "never-yield",
   "titre": "Never Yield!",
   "album": "immortal",
   "no": 9,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "4:47",
   "bref": "Ne jamais céder",
   "texte": "Personne ne peut vivre notre vie à notre place. Ce qu’on fait dit qui on est, et la peur ne doit pas décider pour nous. Il faut se battre pour ses droits et ne jamais céder. Mais on reste tout petit dans l’univers, et l’orgueil ne sert à rien.",
   "video": "1_5t79XbRqI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "im9",
    "imdc"
   ]
  },
  {
   "id": "the-yellow-brick-road",
   "titre": "The Yellow Brick Road",
   "album": "immortal",
   "no": 10,
   "paroles": "Paroles : Thiago Bianchi",
   "duree": "8:18",
   "bref": "Suis la route",
   "texte": "Seul sous les étoiles, quelqu’un repense à sa vie. Il se sent de plus en plus fier, laisse aller ce qu’il a perdu et se sent en paix. Il conseille de suivre la route de briques jaunes : au bout, il y a tout ce qu’on a toujours voulu.",
   "video": "BxDN_2kGFLw",
   "video_type": "piste",
   "liens": [
    {
     "element": "imozro",
     "statut": "t",
     "ok": "Mêmes mots",
     "note": "Le refrain reprend le titre d’une chanson du film de 1939, qui dit à Dorothy de suivre la route de briques jaunes. Ici, la route semble être celle de la vie et de l’amour.",
     "sources": [
      "im10",
      "imoz",
      "imybr",
      "imflm"
     ]
    }
   ],
   "sources": [
    "im10",
    "imdc"
   ]
  },
  {
   "id": "turn-away",
   "titre": "Turn Away",
   "album": "reason",
   "no": 1,
   "paroles": "Paroles : Andre Matos",
   "duree": "4:21",
   "bref": "Ne te détourne pas",
   "texte": "Quelqu’un s’est brûlé, puis a touché quelqu’un d’autre. Il court après le succès et reste coincé dans le mensonge. Celui qui lui parle lui demande de ne pas s’en prendre à lui et de ne pas se détourner. Mais il se sent utilisé, et finit par demander qu’on le laisse tranquille.",
   "video": "Ahp2IDC-g1g",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rn1",
    "rndc"
   ]
  },
  {
   "id": "reason",
   "titre": "Reason",
   "album": "reason",
   "no": 2,
   "paroles": "Paroles : Andre Matos",
   "duree": "4:40",
   "bref": "La chance d’être en vie",
   "texte": "Les fleurs de l’été sont tombées tard, comme de la neige. Quelqu’un repense au passé et supplie la seule personne qui compte pour lui de rester et de le sauver. Au milieu de la chanson, on entend une femme parler. À la fin, il se dit qu’un jour tout le monde partira, et qu’être en vie est déjà une chance.",
   "video": "LwaWb6f_bgI",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "rn2",
    "rndc"
   ]
  },
  {
   "id": "more-shaman",
   "titre": "More",
   "album": "reason",
   "no": 3,
   "paroles": "Paroles : Andrew Eldritch",
   "duree": "4:02",
   "bref": "Toujours plus",
   "texte": "Certains se contentent d’un peu de compréhension. Lui veut de l’amour, toujours plus, et il prendra tout ce qu’il peut. C’est une reprise de The Sisters of Mercy.",
   "video": "xTDBW2MwyY0",
   "video_type": "piste",
   "liens": [
    {
     "element": "rnmore",
     "statut": "k",
     "ok": "Crédité sur le disque",
     "note": "C’est une reprise. Andre Matos raconte que le producteur, Sascha Paeth, lui en a parlé un matin. Le même jour, le batteur est arrivé avec cette chanson et a proposé de la reprendre, sans rien savoir.",
     "sources": [
      "rndc",
      "rnit",
      "rnmor",
      "rnsom",
      "rntot"
     ]
    }
   ],
   "sources": [
    "rn3",
    "rndc"
   ]
  },
  {
   "id": "innocence",
   "titre": "Innocence",
   "album": "reason",
   "no": 4,
   "paroles": "Paroles : Andre Matos",
   "duree": "4:37",
   "bref": "Après la pluie",
   "texte": "Quelqu’un se réveille au milieu de ses rêves, sous une pluie sans couleurs, et voit son monde s’écrouler. Peu à peu, la pluie lave son passé et il sèche ses larmes. Il a perdu son innocence. Il part à travers un désert pour retrouver ce qu’il avait chassé de son cœur.",
   "video": "ujLVDPSyl_Q",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rnig",
    "rn4",
    "rndc"
   ]
  },
  {
   "id": "scarred-forever",
   "titre": "Scarred Forever",
   "album": "reason",
   "no": 5,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:20",
   "bref": "Un adieu",
   "texte": "Deux personnes se séparent et tout s’effondre. L’une promet à l’autre qu’un jour elle ne pleurera plus. Le moment de se dire adieu est venu, et elle lui souhaite du bien. Mais la beauté, elle, restera marquée pour toujours.",
   "video": "nj2e23bE54E",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rn5",
    "rndc"
   ]
  },
  {
   "id": "in-the-night",
   "titre": "In the Night",
   "album": "reason",
   "no": 6,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:54",
   "bref": "Là où les rêves sont vrais",
   "texte": "La nuit, au pays des rêves, des villes de lumière brillent là-haut, près des sommets. Une voix promet que les rêves vont devenir réels. Elle invite à quitter un monde bâti sur le chagrin, sans retour possible, et à suivre un long tunnel jusqu’à la lumière.",
   "video": "U-9ahYNxaQI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rn6",
    "rndc"
   ]
  },
  {
   "id": "rough-stone",
   "titre": "Rough Stone",
   "album": "reason",
   "no": 7,
   "paroles": "Paroles : Andre Matos",
   "duree": "4:56",
   "bref": "La vie est une pierre brute",
   "texte": "L’eau coule, le printemps revient, le soleil se couche. La vie, elle, est une pierre brute, dure et pas encore taillée. Sommes-nous seulement faits pour disparaître ? La chanson invite à affronter l’inconnu : un jour, la vérité viendra nous trouver. La mort reste un mystère, peut-être le début d’une autre vie.",
   "video": "PngyyKYxxIw",
   "video_type": "piste",
   "liens": [
    {
     "element": "rnsita",
     "statut": "k",
     "note": "Helder Araujo est crédité au sitar sur l’album. Un critique français l’entend dans cette chanson, mélangé aux guitares lourdes de Hugo Mariutti.",
     "sources": [
      "rndc",
      "rnch",
      "rnsit"
     ]
    }
   ],
   "sources": [
    "rn7",
    "rndc"
   ]
  },
  {
   "id": "iron-soul",
   "titre": "Iron Soul",
   "album": "reason",
   "no": 8,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:24",
   "bref": "Retrouver l’espoir",
   "texte": "Une voix demande à quelqu’un de regarder autour de lui, d’arrêter de se mentir et de choisir vite. Elle lui promet qu’on viendra le relever. Elle se souvient d’un monde uni et de champs verts, puis demande s’il existe une cause pour laquelle mourir. La foi perdue, il devra la retrouver seul.",
   "video": "GbQDPINzR94",
   "video_type": "piste",
   "liens": [
    {
     "element": "rnange",
     "statut": "n",
     "note": "Au début, la chanson parle de toutes les âmes restées seules, puis d’anges déchus. L’image semble les désigner.",
     "sources": [
      "rn8",
      "rnang"
     ]
    }
   ],
   "sources": [
    "rn8",
    "rndc"
   ]
  },
  {
   "id": "trail-of-tears",
   "titre": "Trail of Tears",
   "album": "reason",
   "no": 9,
   "paroles": "Paroles : Andre Matos",
   "duree": "3:47",
   "bref": "Qui te pardonnera ?",
   "texte": "Quelqu’un est seul et insatisfait depuis longtemps, et sa vie lui échappe. Il est attiré par l’amour, et entend des voix qui le ramènent toujours au point de départ. La chanson lui demande qui va lui pardonner cette piste de larmes.",
   "video": "3mKjhJlOO8A",
   "video_type": "piste",
   "liens": [
    {
     "element": "rnpist",
     "statut": "t",
     "ok": "Mêmes mots que le titre",
     "note": "Le titre et les paroles reprennent le nom anglais de cet événement. Les paroles, elles, n’en parlent pas : elles parlent d’une seule personne.",
     "sources": [
      "rn9",
      "rnpis"
     ]
    }
   ],
   "sources": [
    "rnig",
    "rn9",
    "rndc"
   ]
  },
  {
   "id": "born-to-be",
   "titre": "Born to Be",
   "album": "reason",
   "no": 10,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:00",
   "bref": "Naître une deuxième fois",
   "texte": "Quelqu’un regarde en lui-même pour faire cesser la douleur. Il est né dans la solitude. Il a marché dans l’ombre, sous la pluie et dans un désert, et il en ressort comme neuf. Il se sent enfin libre, et comprend ce qui était caché au fond de lui.",
   "video": "UdqXAAx7qfU",
   "video_type": "piste",
   "liens": [
    {
     "element": "rncour",
     "statut": "n",
     "note": "La solitude l’a crucifié, et il porte une couronne d’épines. Ce sont les souffrances de Jésus, utilisées ici pour parler des siennes.",
     "sources": [
      "rn10",
      "rncou"
     ]
    }
   ],
   "sources": [
    "rnig",
    "rn10",
    "rndc"
   ]
  },
  {
   "id": "ancient-winds",
   "titre": "Ancient Winds",
   "album": "ritual",
   "no": 1,
   "paroles": "Musique : Andre Matos",
   "duree": "3:17",
   "bref": "Une ouverture de théâtre",
   "texte": "Un instrumental. Andre Matos l’avait écrit des années plus tôt, comme ouverture d’une pièce de théâtre. Pour l’album, le producteur Miro l’a aidé à le réorchestrer et a eu l’idée du rythme tribal.",
   "video": "KbXuNXcyJ3M",
   "video_type": "piste",
   "liens": [
    {
     "element": "ridilr",
     "statut": "k",
     "note": "Le violoniste brésilien Marcus Viana en joue ici, en plus de son violon électrique.",
     "sources": [
      "ridc",
      "ridil"
     ]
    }
   ],
   "sources": [
    "rimt",
    "riwh",
    "ridc"
   ]
  },
  {
   "id": "here-i-am",
   "titre": "Here I Am",
   "album": "ritual",
   "no": 2,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:59",
   "bref": "Une présence dans la nuit",
   "texte": "Quelqu’un souffre en silence et croit que sa vie est finie. La nuit tombe, les esprits se lèvent et la pluie le bénit. Il voit alors un rayon de lumière dans le ciel : une présence est là, les bras ouverts, pour apaiser sa solitude.",
   "video": "6Ge21BOyips",
   "video_type": "piste",
   "liens": [
    {
     "element": "richam",
     "statut": "a",
     "note": "Un vent ancien rappelle le passé, et la nuit est pleine d’esprits. Pour un critique brésilien, la chanson montre la naissance du chamanisme.",
     "sources": [
      "rimt",
      "riga"
     ]
    },
    {
     "element": "ritcha",
     "statut": "s",
     "ok": "Selon deux critiques",
     "note": "Deux critiques reconnaissent Tchaïkovski dans cette chanson. Le Français parle de la partie de piano, le Brésilien d’un passage pour orchestre. Ils ne précisent pas de quelle œuvre.",
     "sources": [
      "rimc",
      "riga",
      "ritch"
     ]
    }
   ],
   "sources": [
    "ri2",
    "ridc"
   ]
  },
  {
   "id": "distant-thunder",
   "titre": "Distant Thunder",
   "album": "ritual",
   "no": 3,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:22",
   "bref": "L’orage qui approche",
   "texte": "Un orage menace à l’horizon, et quelqu’un cherche comment garder espoir. Un maître des ténèbres prépare une potion au-dessus d’un feu. Quelqu’un y goûte et danse toute la nuit, puis le jour revient. Au loin, le tonnerre ressemble à une voix dans le ciel.",
   "video": "KDBZitGrhII",
   "video_type": "piste",
   "liens": [
    {
     "element": "riwest",
     "statut": "c",
     "ok": "Rapporté par une critique de 2002",
     "note": "Une critique de 2002 rapporte que Matos parlait des westerns spaghettis comme inspiration. La même année, il cite Ennio Morricone parmi les compositeurs qu’il admire.",
     "sources": [
      "rimc",
      "rimt",
      "riwes"
     ]
    }
   ],
   "sources": [
    "ritr",
    "ri3",
    "ridc"
   ]
  },
  {
   "id": "for-tomorrow",
   "titre": "For Tomorrow",
   "album": "ritual",
   "no": 4,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:46",
   "bref": "La longue marche",
   "texte": "Un peuple traverse la glace vers une terre inconnue. Au-delà d’une mer d’arbres, il bâtit un royaume et honore ses dieux dans le sang. Un jour, trois étoiles s’alignent. Un grand prêtre vêtu de noir attend un sacrifice en haut des marches, et il faut repartir.",
   "video": "kGDOqBohozA",
   "video_type": "clip",
   "liens": [
    {
     "element": "ripeup",
     "statut": "m",
     "ok": "Selon un critique",
     "note": "La chanson commence quand le monde ne faisait qu’un, par une marche sur la glace. Un critique brésilien y lit l’arrivée des premiers humains en Amérique, par le détroit de Béring.",
     "sources": [
      "ri4",
      "riga",
      "ripeu"
     ]
    },
    {
     "element": "riandi",
     "statut": "s",
     "ok": "Confirmé par Ricardo Confessori",
     "note": "Le batteur raconte qu’ils ont invité un groupe de São Paulo qui joue de la musique des Andes. Les crédits du disque citent la quena, la flûte de Pan et le charango.",
     "sources": [
      "riit",
      "ridc",
      "riand"
     ]
    }
   ],
   "sources": [
    "ri4",
    "ridc"
   ]
  },
  {
   "id": "time-will-come",
   "titre": "Time Will Come",
   "album": "ritual",
   "no": 5,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:33",
   "bref": "Celui qui prend les âmes",
   "texte": "Une voix sombre parle à quelqu’un qui fait semblant d’être fort. Elle voit tout ce qu’il cache. Elle lui promet qu’un jour elle viendra prendre son âme, et que plus rien ne sera comme avant.",
   "video": "tK4AT5uI_gg",
   "video_type": "piste",
   "liens": [
    {
     "element": "rifaus",
     "statut": "m",
     "ok": "Selon un critique",
     "note": "Comme Méphistophélès, la voix attend l’heure de prendre une âme. Le critique brésilien Gleiner Ambrosio écrit que la chanson s’inspire du Faust de Goethe.",
     "sources": [
      "ri5",
      "riga",
      "rifau"
     ]
    },
    {
     "element": "ricorn",
     "statut": "k",
     "note": "Deux sonneurs, Cristiano Bicudo et Vanessa Desiderio, en jouent sur ce morceau.",
     "sources": [
      "ridc",
      "ricor",
      "ricog"
     ]
    }
   ],
   "sources": [
    "ri5",
    "ridc"
   ]
  },
  {
   "id": "over-your-head",
   "titre": "Over Your Head",
   "album": "ritual",
   "no": 6,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:35",
   "bref": "L’élu du désert",
   "texte": "Dans le désert, un homme a des visions. Il se dit qu’il est peut-être l’élu d’une prophétie, et rêve d’un homme qui l’appelle vers sa tente. Un matin comme les autres, il se lave le visage, met des chaussures neuves et veut être le premier à mourir. Un critique brésilien y voit le thème du jihad, pris ici au sens de guerre sainte.",
   "video": "KXtmmPF3t6k",
   "video_type": "piste",
   "liens": [
    {
     "element": "ridarb",
     "statut": "k",
     "note": "George Mouzayek joue de plusieurs percussions du Moyen-Orient sur ce morceau, dont la darbouka. Andre Matos dit que, sur l’album, la musique suit les thèmes des textes.",
     "sources": [
      "ridc",
      "rimt",
      "ridar"
     ]
    }
   ],
   "sources": [
    "riga",
    "ri6",
    "ridc"
   ]
  },
  {
   "id": "fairy-tale",
   "titre": "Fairy Tale",
   "album": "ritual",
   "no": 7,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:58",
   "bref": "La dame sur les remparts",
   "texte": "Une dame attend son amour sur les remparts. Elle croit entendre revenir les chevaux, mais c’était son propre cœur. Il est mort et brille maintenant parmi les étoiles. Matos avait écrit la chanson pour Fireworks, d’Angra. Selon le bassiste Luis Mariutti, le producteur a ri en l’entendant, et elle n’a pas été gardée. Devenue un succès de Shaman, elle passe en 2002 dans O Beijo do Vampiro, un feuilleton brésilien avec des vampires.",
   "video": "JA3vMBxLeMY",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "rift",
    "riga",
    "ri7",
    "ridc"
   ]
  },
  {
   "id": "blind-spell",
   "titre": "Blind Spell",
   "album": "ritual",
   "no": 8,
   "paroles": "Paroles : Andre Matos",
   "duree": "4:34",
   "bref": "Ensorcelé",
   "texte": "Quelqu’un est sous l’emprise d’une personne qui l’a recueilli et qui a enfermé ses secrets dans un sort. Parfois, dit-il, on fuit, on se cache et on devient pierre, usé par le temps. Il supplie qu’on brise le sort et qu’on l’aide à ouvrir les yeux.",
   "video": "1Hrh7ok684E",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "ri8",
    "ridc"
   ]
  },
  {
   "id": "ritual",
   "titre": "Ritual",
   "album": "ritual",
   "no": 9,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:36",
   "bref": "Autour du feu sacré",
   "texte": "Un feu sacré brûle au milieu d’un cercle magique. Des gens prient main dans la main et voient le futur. Un visage très ancien sort de la fumée, et une voix invite à s’abandonner au rituel. À la fin, le feu brûle encore et tout recommence.",
   "video": "L1EznLy-5ak",
   "video_type": "piste",
   "liens": [
    {
     "element": "richam",
     "statut": "a",
     "note": "Andre Matos dit que l’idée de départ de l’album est le chamanisme, depuis ses débuts en Sibérie. Feu, cercle, visions : cette chanson raconte une cérémonie.",
     "sources": [
      "rimt",
      "ri9",
      "richa"
     ]
    },
    {
     "element": "riroue",
     "statut": "n",
     "note": "Autour du feu, tout tourne comme la roue de la Fortune. Plus loin, c’est le destin qui fait se croiser les chemins.",
     "sources": [
      "ri9",
      "rirou"
     ]
    }
   ],
   "sources": [
    "ri9",
    "ridc"
   ]
  },
  {
   "id": "pride",
   "titre": "Pride",
   "album": "ritual",
   "no": 10,
   "paroles": "Paroles : Andre Matos",
   "duree": "4:09",
   "bref": "Ne pas se trahir",
   "texte": "Certains jours, on voudrait tout quitter. Faire semblant d’être un autre, c’est se trahir soi-même. Un jour, on comprendra ses rêves et on partira libre, avec sa seule fierté. Matos chante avec l’Allemand Tobias Sammet, du projet Avantasia. Matos voulait finir l’album sur une note plus légère.",
   "video": "DaGWCkNq2dM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rimt",
    "ri10",
    "ridc"
   ]
  },
  {
   "id": "cyclus-doloris",
   "titre": "Cyclus Doloris",
   "album": "cyclesofpain",
   "no": 1,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "0:47",
   "bref": "L’ouverture en latin",
   "texte": "Une courte ouverture chantée en latin. La douleur arrive et finit par passer, mais elle ne quitte jamais tout à fait le cœur. Des anges appellent vers la vie éternelle.",
   "video": "41Saj7eXJ5g",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsange",
     "statut": "a",
     "ok": "Sur la pochette",
     "note": "Le bassiste Felipe Andreoli explique que la pochette de l’album montre un ange de la mort, dans une forêt sombre, sous le feu et la pluie.",
     "sources": [
      "cprm"
     ]
    }
   ],
   "sources": [
    "cp1",
    "cpdc"
   ]
  },
  {
   "id": "ride-into-the-storm",
   "titre": "Ride into the Storm",
   "album": "cyclesofpain",
   "no": 2,
   "paroles": "Paroles : Dennis Ward",
   "duree": "6:12",
   "bref": "Foncer dans la tempête",
   "texte": "Une tempête arrive et il faut s’y préparer. On fonce dedans, tous ensemble, pour se transformer et retrouver la lumière. Quelques mots en latin annoncent le jugement de Dieu.",
   "video": "64YSuGo_QKQ",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "cp2",
    "cpdc"
   ]
  },
  {
   "id": "dead-man-on-display",
   "titre": "Dead Man on Display",
   "album": "cyclesofpain",
   "no": 3,
   "paroles": "Paroles : Dennis Ward, Fabio Lione et Rafael Bittencourt",
   "duree": "6:06",
   "bref": "Un mort exposé",
   "texte": "Un homme vivait sans limites, comme s’il était immortel. Maintenant, il regarde sa vie comme des tableaux dans une galerie. Il ne reste de lui qu’un portrait accroché au mur.",
   "video": "wtkTM9vjbHM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "cp3",
    "cpdc"
   ]
  },
  {
   "id": "tide-of-changes-part-i",
   "titre": "Tide of Changes – Part I",
   "album": "cyclesofpain",
   "no": 4,
   "paroles": "Paroles : Fabio Lione et Rafael Bittencourt",
   "duree": "1:15",
   "bref": "Et si on changeait un détail ?",
   "texte": "Si on revenait un seul jour en arrière pour changer un détail, on ne serait plus la même personne. La vie est une marée de changements.",
   "video": "EfrDjwSqWOk",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "cp4",
    "cpdc"
   ]
  },
  {
   "id": "tide-of-changes-part-ii",
   "titre": "Tide of Changes – Part II",
   "album": "cyclesofpain",
   "no": 5,
   "paroles": "Paroles : Fabio Lione et Rafael Bittencourt",
   "duree": "5:37",
   "bref": "Apprendre à surfer",
   "texte": "Quelqu’un a touché le fond, et c’est ce qui l’a rendu plus fort. Pour le guitariste Rafael Bittencourt, rien ne dure, alors il vaut mieux surfer sur les vagues que vouloir tout contrôler. La Brésilienne Vanessa Moreno est invitée au chant.",
   "video": "x_kH0Php1sA",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "cptc",
    "cp5",
    "cpdc"
   ]
  },
  {
   "id": "vida-seca",
   "titre": "Vida Seca",
   "album": "cyclesofpain",
   "no": 6,
   "paroles": "Paroles : Felipe Andreoli et Rafael Bittencourt",
   "duree": "5:11",
   "bref": "Naître pauvre",
   "texte": "« Vie sèche » en portugais. Quelqu’un se sent perdu et n’a jamais trouvé sa place. Le bassiste Felipe Andreoli raconte que c’est un enfant né pauvre, à qui la vie offre ensuite de meilleures chances. Pour lui, il est injuste d’attendre la même réussite de gens qui ne partent pas du même endroit. Lenine, un grand chanteur brésilien, chante le début en portugais.",
   "video": "sqDmeRZpjAI",
   "video_type": "clip",
   "liens": [
    {
     "element": "cpvid",
     "statut": "m",
     "ok": "Confirmé par le réalisateur du clip",
     "note": "Leo Liberti, qui a tourné le clip, rapproche le roman de l’album : les personnages sont pris dans un cycle, et il faut le briser.",
     "sources": [
      "cpll",
      "cpvs",
      "vid1"
     ]
    }
   ],
   "sources": [
    "cpvs",
    "cp6",
    "cpdc"
   ]
  },
  {
   "id": "gods-of-the-world",
   "titre": "Gods of the World",
   "album": "cyclesofpain",
   "no": 7,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:43",
   "bref": "Les nouveaux dieux",
   "texte": "Des puissants mentent, divisent les gens et les font bouger comme des marionnettes. Bittencourt demande aussi ce qu’on vénère sans le savoir : le travail, le statut, les réseaux sociaux, le plaisir.",
   "video": "H-aXHlhi6Tc",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "cpgo",
    "cp7",
    "cpdc"
   ]
  },
  {
   "id": "cycles-of-pain",
   "titre": "Cycles of Pain",
   "album": "cyclesofpain",
   "no": 8,
   "paroles": "Paroles : Fabio Lione et Rafael Bittencourt",
   "duree": "5:13",
   "bref": "La douleur qui revient",
   "texte": "Quelqu’un se réveille seul et n’arrive plus à sortir du lit. La douleur revient sans cesse et il se sent perdu. Une voix lui dit de se relever et d’être fort.",
   "video": "r40WbjOQUes",
   "video_type": "piste",
   "liens": [
    {
     "element": "cpmat",
     "statut": "a",
     "note": "En 2019, Bittencourt perd son père, puis Andre Matos quelques mois plus tard, ce qui l’a beaucoup marqué. L’album s’inspire de ces douleurs.",
     "sources": [
      "cphf",
      "cprm",
      "mto1"
     ]
    },
    {
     "element": "cpcov",
     "statut": "a",
     "note": "Bittencourt raconte aussi que la pandémie a laissé des marques en chacun de nous, avec la maladie et la mort présentes chaque jour.",
     "sources": [
      "cprm",
      "cov1",
      "cov2"
     ]
    }
   ],
   "sources": [
    "cp8",
    "cpdc"
   ]
  },
  {
   "id": "faithless-sanctuary",
   "titre": "Faithless Sanctuary",
   "album": "cyclesofpain",
   "no": 9,
   "paroles": "Paroles : Dennis Ward et Rafael Bittencourt",
   "duree": "6:39",
   "bref": "Écouter sa propre voix",
   "texte": "Quelqu’un regrette une époque plus simple. Des fantômes du passé le suivent encore. Il brise ses chaînes, cesse de regarder en arrière et invite à écouter sa propre voix.",
   "video": "gJZeWEJXuS0",
   "video_type": "piste",
   "liens": [
    {
     "element": "hpbai",
     "statut": "m",
     "ok": "Relevé par un critique",
     "note": "Un critique de Gibizilla y entend un rythme de baião, cette musique populaire du Nordeste, mené par la basse et la batterie. Bittencourt parle d’un mélange de musique brésilienne et de thrash metal, un metal rapide et agressif.",
     "sources": [
      "cpgi",
      "cpgw"
     ]
    }
   ],
   "sources": [
    "cp9",
    "cpdc"
   ]
  },
  {
   "id": "here-in-the-now",
   "titre": "Here in the Now",
   "album": "cyclesofpain",
   "no": 10,
   "paroles": "Paroles : Dennis Ward, Fabio Lione et Rafael Bittencourt",
   "duree": "5:54",
   "bref": "Ici et maintenant",
   "texte": "La chanson parle à quelqu’un de jeune et d’inquiet : ce qu’on fait dit qui on est. Il faut enlever son masque et semer aujourd’hui ce qu’on veut voir pousser demain. Vanessa Moreno y est invitée, et elle en est la voix principale dans une version bonus.",
   "video": "D4ZIjQsOUZ8",
   "video_type": "clip",
   "liens": [
    {
     "element": "cpgan",
     "statut": "t",
     "note": "Le refrain reprend cette phrase presque mot pour mot.",
     "sources": [
      "cp10",
      "gan1"
     ]
    }
   ],
   "sources": [
    "cpgi",
    "cp10",
    "cpdc"
   ]
  },
  {
   "id": "generation-warriors",
   "titre": "Generation Warriors",
   "album": "cyclesofpain",
   "no": 11,
   "paroles": "Paroles : Dennis Ward et Rafael Bittencourt",
   "duree": "5:08",
   "bref": "Esclaves des machines",
   "texte": "Dans un monde en ruine, des guerriers se soulèvent contre ceux qui les écrasent. Les humains étaient devenus esclaves de leur propre technologie, et l’humanité recule au lieu d’avancer.",
   "video": "V-v1ffchHrI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "cp11",
    "cpdc"
   ]
  },
  {
   "id": "tears-of-blood",
   "titre": "Tears of Blood",
   "album": "cyclesofpain",
   "no": 12,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:35",
   "bref": "Le meurtrier et le fantôme",
   "texte": "Un duo très théâtral. Bittencourt explique l’histoire : un homme a tué celle qu’il aimait, et son fantôme revient le hanter. Ce fantôme représente sa culpabilité. Fabio Lione, le chanteur d’Angra, joue le meurtrier, et l’Américaine Amanda Somerville joue le fantôme.",
   "video": "eaJ68a_Bdd4",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "cpgw",
    "cp12",
    "cpdc"
   ]
  },
  {
   "id": "light-of-transcendence",
   "titre": "Light of Transcendence",
   "album": "omni2018",
   "no": 1,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:36",
   "bref": "Faire confiance à l’univers",
   "texte": "Le monde que l’on voit serait fabriqué par notre esprit. Nos soucis sont des illusions qui nous empêchent de renaître. Il faut se détendre et faire confiance à l’univers.",
   "video": "B-FfcCUBdTc",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "omwh",
    "omlc",
    "om1"
   ]
  },
  {
   "id": "travelers-of-time",
   "titre": "Travelers of Time",
   "album": "omni2018",
   "no": 2,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:27",
   "bref": "Un guide venu du futur",
   "texte": "Un guide venu du futur emmène quelqu’un à travers les époques. Les voyageurs du temps portent un message qui peut sauver l’humanité. Le début rappelle la musique du Nordeste, une région du Brésil.",
   "video": "TBV56Ky_LKo",
   "video_type": "video",
   "liens": [
    {
     "element": "fwlum",
     "statut": "n",
     "note": "Les voyageurs disent qu’ils vont plus vite que la lumière. C’est ainsi qu’ils passent d’une époque à l’autre.",
     "sources": [
      "om2",
      "lum1"
     ]
    }
   ],
   "sources": [
    "oman",
    "omla",
    "om2"
   ]
  },
  {
   "id": "black-widows-web",
   "titre": "Black Widow’s Web",
   "album": "omni2018",
   "no": 3,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:49",
   "bref": "Le piège des réseaux sociaux",
   "texte": "Une araignée tisse sa toile et attend. Pour Bittencourt, c’est une image des réseaux sociaux. La Brésilienne Sandy est au chant clair, la Canadienne Alissa White-Gluz au chant guttural (le growl).",
   "video": "4AFW_hcveQ4",
   "video_type": "clip",
   "liens": [
    {
     "element": "omveu",
     "statut": "g",
     "note": "Bittencourt explique que l’araignée représente les réseaux sociaux : on y livre sa vie et on publie sans arrêt en attendant des « j’aime ».",
     "sources": [
      "omot",
      "veu1"
     ]
    }
   ],
   "sources": [
    "omot",
    "omsa"
   ]
  },
  {
   "id": "insania",
   "titre": "Insania",
   "album": "omni2018",
   "no": 4,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:31",
   "bref": "La porte sans retour",
   "texte": "Un homme ordinaire passe une porte étrange. La réalité se déchire autour de lui et il ne peut plus revenir. La chanson parle de la limite entre la raison et la folie.",
   "video": "z9AhILzH0oY",
   "video_type": "clip",
   "liens": [
    {
     "element": "omrus",
     "statut": "s",
     "ok": "Confirmé par le groupe",
     "note": "Le batteur Bruno Valverde explique que la basse et la batterie rendent hommage à Rush.",
     "sources": [
      "omon",
      "omla",
      "rus1"
     ]
    }
   ],
   "sources": [
    "om4"
   ]
  },
  {
   "id": "the-bottom-of-my-soul",
   "titre": "The Bottom of My Soul",
   "album": "omni2018",
   "no": 5,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:19",
   "bref": "Toucher le fond, puis se relever",
   "texte": "C’est Rafael Bittencourt qui chante cette chanson très personnelle. Il y raconte un moment où il allait très mal. Il explique que c’est de là qu’il s’est reconstruit.",
   "video": "xj8pQDo9Wg0",
   "video_type": "concert",
   "liens": [],
   "sources": [
    "omla",
    "omon",
    "om5"
   ]
  },
  {
   "id": "war-horns",
   "titre": "War Horns",
   "album": "omni2018",
   "no": 6,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:43",
   "bref": "La fin du monde approche",
   "texte": "Les cors de guerre sonnent et la fin du monde arrive. La chanson cite deux passages de la Bible, un au début et un à la fin. L’ancien guitariste d’Angra, Kiko Loureiro, revient jouer le solo.",
   "video": "Dgor7ZuG9nU",
   "video_type": "clip",
   "liens": [
    {
     "element": "tsapo",
     "statut": "n",
     "ok": "Cité dans la chanson",
     "note": "Le début cite un verset de ce livre, où une femme apparaît dans le ciel, habillée de soleil, avec la lune sous ses pieds.",
     "sources": [
      "omon",
      "om6"
     ]
    },
    {
     "element": "ommat",
     "statut": "n",
     "ok": "Cité dans la chanson",
     "note": "La fin cite ce passage : le soleil et la lune s’éteignent, les étoiles tombent et Jésus apparaît dans les nuages.",
     "sources": [
      "omon",
      "om6",
      "mat24"
     ]
    },
    {
     "element": "omswa",
     "statut": "n",
     "ok": "On l’entend dans la chanson",
     "note": "À la toute fin, une phrase parle de missiles, de bombes atomiques et du retour de Jésus. Elle vient de ce sermon.",
     "sources": [
      "omrc",
      "swd1",
      "swd2"
     ]
    }
   ],
   "sources": [
    "om6"
   ]
  },
  {
   "id": "caveman",
   "titre": "Caveman",
   "album": "omni2018",
   "no": 7,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:53",
   "bref": "Le réveil de la pensée",
   "texte": "Bittencourt y raconte le moment où les humains se sont mis à penser. Un homme des cavernes brise ses chaînes et marche vers la lumière. Un passage est chanté en portugais, sur des percussions du Nordeste, au Brésil.",
   "video": "LH7HjokrHOo",
   "video_type": "concert",
   "liens": [
    {
     "element": "omcav",
     "statut": "m",
     "ok": "Relevé par un critique",
     "note": "Comme chez Platon, il y a une grotte, des prisonniers, des chaînes et des ombres qu’on prend pour de vraies choses.",
     "sources": [
      "omwh",
      "om7",
      "cav1"
     ]
    },
    {
     "element": "ompas",
     "statut": "t",
     "note": "La chanson reprend les mots d’Armstrong sur le bond de géant de l’humanité. Ici, on peut y voir la sortie de la grotte.",
     "sources": [
      "om7",
      "arm69"
     ]
    },
    {
     "element": "ompie",
     "statut": "t",
     "note": "Le passage en portugais invite à lancer la première pierre. L’expression vient de cette histoire de la Bible.",
     "sources": [
      "om7",
      "pie1"
     ]
    }
   ],
   "sources": [
    "omcv",
    "omla",
    "om7"
   ]
  },
  {
   "id": "magic-mirror",
   "titre": "Magic Mirror",
   "album": "omni2018",
   "no": 8,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:58",
   "bref": "Ce que l’autre montre de nous",
   "texte": "Ce qui nous énerve chez les autres se trouve souvent en nous. La chanson propose de regarder par les yeux de son adversaire pour se comprendre. Dans le clip, deux vraies combattantes s’affrontent.",
   "video": "0RvRRZeMNWc",
   "video_type": "clip",
   "liens": [
    {
     "element": "hppro",
     "statut": "m",
     "ok": "Relevé par un critique",
     "note": "Il faut être à la fois le chasseur et la proie, dit la chanson. C’est proche de ce proverbe. Un critique y voit un clin d’œil à Hunters and Prey, un disque d’Angra de 2002. Un autre hésite.",
     "sources": [
      "omwh",
      "omsp",
      "om8"
     ]
    }
   ],
   "sources": [
    "ommc",
    "omon",
    "om8"
   ]
  },
  {
   "id": "always-more",
   "titre": "Always More",
   "album": "omni2018",
   "no": 9,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:43",
   "bref": "Toujours plus à apprendre",
   "texte": "Il reste toujours plus à apprendre, à ressentir et à aimer. Pour Bittencourt, la chanson rappelle qu’on contrôle peu de choses dans la vie. Il l’avait écrite à l’époque de l’album Secret Garden.",
   "video": "W_L0mLGEhpM",
   "video_type": "concert",
   "liens": [],
   "sources": [
    "omla",
    "omon",
    "om9"
   ],
   "recherche": "Angra Always More"
  },
  {
   "id": "omni-silence-inside",
   "titre": "ØMNI – Silence Inside",
   "album": "omni2018",
   "no": 10,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "8:31",
   "bref": "Le silence au fond de soi",
   "texte": "Au fond de nous, il y a un silence qui échappe au temps. La vie est fragile, mais elle continue, portée par l’amour. À la fin, les trompettes sonnent, les murs tombent et tout recommence.",
   "video": "FsBm2Yv5JM8",
   "video_type": "concert",
   "liens": [
    {
     "element": "omneu",
     "statut": "n",
     "note": "Dans la chanson, des étoiles à neutrons se percutent et explosent dans le ciel. L’album est sorti six mois après la première collision captée par les scientifiques, mais le groupe ne dit pas si c’est lié.",
     "sources": [
      "om10",
      "neu1",
      "neu2"
     ]
    },
    {
     "element": "omjer",
     "statut": "m",
     "note": "Des trompettes qui sonnent et des murs qui tombent : cela fait penser à Jéricho, même si la chanson ne dit pas ce nom.",
     "sources": [
      "om10",
      "jeri1"
     ]
    },
    {
     "element": "hpbai",
     "statut": "s",
     "ok": "Confirmé par le groupe",
     "note": "Le batteur Bruno Valverde dit que le début mélange une musique espagnole, du baião et des rythmes latins.",
     "sources": [
      "omon"
     ]
    }
   ],
   "sources": [
    "om10"
   ]
  },
  {
   "id": "omni-infinite-nothing",
   "titre": "ØMNI – Infinite Nothing",
   "album": "omni2018",
   "no": 11,
   "paroles": "Instrumental",
   "duree": "5:14",
   "bref": "L’adieu",
   "texte": "Un instrumental aux airs de musique de film. Il reprend des mélodies de l’album, dont celle de Black Widow’s Web, et ferme l’album comme un au revoir.",
   "video": "ypQm_i3jEeI",
   "video_type": "piste",
   "liens": [
    {
     "element": "ombig",
     "statut": "a",
     "note": "Bittencourt explique que le passage entre le tout et le rien crée le mouvement, l’Univers et le Big Bang. C’est l’idée de tout l’album. Ce titre, « le rien infini », y fait penser.",
     "sources": [
      "omot",
      "big1"
     ]
    }
   ],
   "sources": [
    "omwh",
    "omla"
   ],
   "no_paroles": 1,
   "recherche": "Angra Omni Infinite Nothing"
  },
  {
   "id": "newborn-me",
   "titre": "Newborn Me",
   "album": "secretgarden",
   "no": 1,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:13",
   "bref": "Renaître",
   "texte": "Après la mort de sa femme, Morten s’enfonce dans la nuit, mais l’espoir le tire du désespoir. Il voit naître un nouveau lui-même. Des anges l’appellent par son nom, et il se demande s’il devient fou.",
   "video": "0wIqIRK5ynM",
   "video_type": "video",
   "liens": [
    {
     "element": "sghem",
     "statut": "n",
     "note": "Dans la chanson, ses deux hémisphères se font la guerre : ce qui est vrai pour l’un est faux pour l’autre. C’est l’image de son doute.",
     "sources": [
      "sg1",
      "hem1"
     ]
    }
   ],
   "sources": [
    "sgan",
    "sg1"
   ]
  },
  {
   "id": "black-hearted-soul",
   "titre": "Black Hearted Soul",
   "album": "secretgarden",
   "no": 2,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:48",
   "bref": "Sortir du noir",
   "texte": "Morten affronte son côté sombre et refuse de tomber dans le piège d’un autre. Chacun doit dompter son propre démon et chercher la lumière.",
   "video": "4VIteJzGCr8",
   "video_type": "clip",
   "liens": [
    {
     "element": "sgagn",
     "statut": "n",
     "note": "Le chœur du début chante en latin. On y entend « Agnus Dei » et « dona nobis pacem », « donne-nous la paix », des mots de cette prière.",
     "sources": [
      "sg2",
      "agn1"
     ]
    },
    {
     "element": "reex",
     "statut": "n",
     "note": "Le chœur du début reprend aussi les premiers mots de cette prière.",
     "sources": [
      "sg2"
     ]
    }
   ],
   "sources": [
    "sg2"
   ]
  },
  {
   "id": "final-light",
   "titre": "Final Light",
   "album": "secretgarden",
   "no": 3,
   "paroles": "Paroles : Felipe Andreoli",
   "duree": "4:24",
   "bref": "Le chemin compte plus que la fin",
   "texte": "Morten cherche un sens à ce qui lui arrive, mais aucune réponse ne suffit. On tombe, on se relève et on repart : ce qui compte, c’est le chemin. Le clip montre tout autre chose : des combats d’avions de la Seconde Guerre mondiale.",
   "video": "yp1vXOiKVgk",
   "video_type": "clip",
   "liens": [
    {
     "element": "sgata",
     "statut": "m",
     "ok": "Relevé par un critique",
     "note": "Un critique de Whiplash l’entend, très discret, derrière les couplets.",
     "sources": [
      "sgat",
      "ata1"
     ]
    }
   ],
   "sources": [
    "sgfl",
    "sg3"
   ]
  },
  {
   "id": "storm-of-emotions",
   "titre": "Storm of Emotions",
   "album": "secretgarden",
   "no": 4,
   "paroles": "Paroles : Fabio Lione, Rafael Bittencourt et Felipe Andreoli",
   "duree": "4:56",
   "bref": "La tempête va passer",
   "texte": "Une voix réveille Morten et l’encourage à affronter ses peurs. Il attend que la tempête dans son cœur se calme. Il doit laisser sortir ce qu’il ressent et reprendre sa vie en main.",
   "video": "s99o09I7jNs",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "sg4"
   ]
  },
  {
   "id": "synchronicity-ii-angra",
   "titre": "Synchronicity II",
   "album": "secretgarden",
   "no": 5,
   "paroles": "Paroles : Sting",
   "duree": "5:03",
   "bref": "Un père à bout, un monstre qui se réveille",
   "texte": "Une famille qui ne s’entend plus, un travail qui écrase, un père à bout de nerfs. Pendant ce temps, loin de là, quelque chose sort d’un lac sombre. Angra reprend ici une chanson de The Police. Elle n’est pas sur toutes les éditions de l’album.",
   "video": "-SHcPw4Rfjo",
   "video_type": "piste",
   "liens": [
    {
     "element": "sgpol",
     "statut": "s",
     "ok": "Confirmé par le groupe",
     "note": "Bittencourt voulait en faire le fil de l’histoire : Morten et sa femme l’écoutent à la radio, juste avant l’accident.",
     "sources": [
      "sgmm",
      "sgdc"
     ]
    },
    {
     "element": "sgsyn",
     "statut": "g",
     "ok": "Confirmé par Sting",
     "note": "Le titre vient de cette idée. Sting explique que l’histoire du père et celle du monstre ne se touchent pas, mais se répondent. Angra cite aussi la synchronicité parmi les thèmes de son album.",
     "sources": [
      "sg5",
      "sgan"
     ]
    },
    {
     "element": "acujung",
     "statut": "g",
     "ok": "Confirmé par Sting",
     "note": "C’est lui qui a inventé la synchronicité. Angra l’avait déjà croisé huit ans plus tôt, avec l’album Aurora Consurgens.",
     "sources": [
      "sg5",
      "syn1"
     ]
    },
    {
     "element": "sgnes",
     "statut": "m",
     "note": "La chanson parle d’un lac d’Écosse sans dire son nom, mais on pense tout de suite au loch Ness. Le monstre est l’image de l’angoisse du père.",
     "sources": [
      "sg5"
     ]
    }
   ],
   "recherche": "Angra Synchronicity II",
   "sources": [
    "sg5"
   ]
  },
  {
   "id": "violet-sky",
   "titre": "Violet Sky",
   "album": "secretgarden",
   "no": 6,
   "paroles": "Paroles : Kiko Loureiro et Rafael Bittencourt",
   "duree": "4:48",
   "bref": "Laisser partir le passé",
   "texte": "Sous un ciel violet, Morten revient sans cesse sur son passé. Il ne peut pas le changer, alors il doit le laisser partir. Un passage en italien l’invite à briller dans le noir comme une étoile.",
   "video": "X3SHwWc4_0Q",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sg6"
   ]
  },
  {
   "id": "secret-garden",
   "titre": "Secret Garden",
   "album": "secretgarden",
   "no": 7,
   "paroles": "Paroles : Maria Ilmoniemi",
   "duree": "4:03",
   "bref": "Le jardin des rêves",
   "texte": "La nuit, des anges mènent Morten et sa femme dans un jardin caché, où la lumière de leurs regards ne s’éteint jamais. C’est Simone Simons, du groupe Epica, qui chante. Pour Bittencourt, elle joue l’ange ; pour Fabio Lione, le chanteur d’Angra, la femme disparue. Bittencourt dit que ce jardin est le fond de notre esprit, là où naissent les idées.",
   "video": "OAcojr7WZ0o",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sgmm",
    "sglm",
    "sgtm",
    "sg7"
   ]
  },
  {
   "id": "upper-levels",
   "titre": "Upper Levels",
   "album": "secretgarden",
   "no": 8,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:28",
   "bref": "Tout est lié",
   "texte": "Une voix demande à Morten d’ouvrir les yeux : nos vies sont liées les unes aux autres. L’étoile et le grain de sable ont la même origine. La vie serait bien plus grande que notre corps.",
   "video": "362XpqvJiUQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "sgata",
     "statut": "m",
     "ok": "Relevé par un critique",
     "note": "Un critique de Whiplash l’entend dans la petite introduction de la chanson.",
     "sources": [
      "sgat",
      "ata1"
     ]
    }
   ],
   "sources": [
    "sg8"
   ]
  },
  {
   "id": "crushing-room",
   "titre": "Crushing Room",
   "album": "secretgarden",
   "no": 9,
   "paroles": "Paroles : Maria Ilmoniemi et Rafael Bittencourt",
   "duree": "5:07",
   "bref": "La pièce qui se referme",
   "texte": "Morten ne se reconnaît plus dans le miroir. Sans sa femme, la pièce devient trop petite et l’écrase. Il demande pardon et veut revenir vers elle. Bittencourt chante avec l’Allemande Doro Pesch, qui joue la femme de Morten.",
   "video": "SOK5jxj0MT8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sglm",
    "sg9"
   ]
  },
  {
   "id": "perfect-symmetry",
   "titre": "Perfect Symmetry",
   "album": "secretgarden",
   "no": 10,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:22",
   "bref": "Partager ce qu’on a compris",
   "texte": "Morten, qui ne croyait à rien, veut maintenant partager ce qu’il a compris et le transformer en actes d’amour. Les étoiles annoncent que l’âme survit. Certains se moquent et refusent d’y croire, mais leur esprit est tout petit face à l’univers.",
   "video": "W6mOek--L68",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sg10"
   ]
  },
  {
   "id": "silent-call",
   "titre": "Silent Call",
   "album": "secretgarden",
   "no": 11,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "3:48",
   "bref": "L’appel des anges",
   "texte": "Morten est perdu dans la nuit suédoise, avec un sac plein de souvenirs. Au loin, il entend l’appel des anges. Il déploie ses ailes et s’envole, guidé seulement par sa foi. Le clip a été tourné au Japon.",
   "video": "bpvkkQXyt-c",
   "video_type": "clip",
   "liens": [
    {
     "element": "sgsol",
     "statut": "n",
     "note": "Dans la chanson, il cherche des réponses sous ce soleil. L’album a été enregistré en partie en Suède, mais trop au sud pour qu’on y voie ce soleil.",
     "sources": [
      "sg11",
      "sgen",
      "smi1"
     ]
    }
   ],
   "sources": [
    "sgsc",
    "sg11"
   ]
  },
  {
   "id": "the-course-of-nature",
   "titre": "The Course of Nature",
   "album": "auroraconsurgens",
   "no": 1,
   "paroles": "Paroles : Edu Falaschi",
   "duree": "4:30",
   "bref": "Un éclair",
   "texte": "Le monde change depuis toujours et dérive dans l’espace. Une vie humaine y passe aussi vite qu’un éclair. Le temps file, et la nature suit son cours sans nous attendre.",
   "video": "0sSH_eP9zwk",
   "video_type": "piste",
   "liens": [
    {
     "element": "acuber",
     "statut": "m",
     "ok": "On l’entend dans la chanson",
     "note": "Sur l’album, la chanson s’ouvre sur un solo de berimbau. Le clip commence juste après.",
     "sources": [
      "accn"
     ]
    },
    {
     "element": "aculiv",
     "statut": "s",
     "ok": "Titre de l’album",
     "note": "Ce livre donne son nom à tout l’album, et la pochette reprend une de ses peintures.",
     "sources": [
      "acwh",
      "acuwe"
     ]
    },
    {
     "element": "acujung",
     "statut": "s",
     "ok": "Cité à la sortie de l’album",
     "note": "À la sortie, la presse expliquait que Jung s’était servi du livre pour relier les rêves aux états de l’esprit.",
     "sources": [
      "acwh",
      "aur1"
     ]
    }
   ],
   "sources": [
    "accn",
    "ac1"
   ]
  },
  {
   "id": "the-voice-commanding-you",
   "titre": "The Voice Commanding You",
   "album": "auroraconsurgens",
   "no": 2,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:27",
   "bref": "La voix dans la tête",
   "texte": "Quelqu’un se bat seul dans son esprit et attend le matin. Une voix intérieure lui donne des ordres et dit qu’elle fait la loi. Mais elle lui dit aussi de ne pas laisser la folie gagner.",
   "video": "7sxPCgPwOmc",
   "video_type": "piste",
   "liens": [
    {
     "element": "acupsy",
     "statut": "a",
     "ok": "Thème de l’album",
     "note": "La chanson se passe dans la tête de quelqu’un qui entend une voix et lutte contre la folie.",
     "sources": [
      "acurb",
      "ac2"
     ]
    }
   ],
   "sources": [
    "ac2"
   ]
  },
  {
   "id": "ego-painted-grey",
   "titre": "Ego Painted Grey",
   "album": "auroraconsurgens",
   "no": 3,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:38",
   "bref": "Tout devient gris",
   "texte": "Quelqu’un souffre mais cache ses larmes. Il compte les jours, ne dort plus et attend un signe de Dieu. Sa colère monte et il appelle à l’aide.",
   "video": "b1ZEkVIbeS0",
   "video_type": "piste",
   "liens": [
    {
     "element": "acupsy",
     "statut": "a",
     "ok": "Thème de l’album",
     "note": "La chanson décrit une tristesse qui ne s’arrête pas et un appel à l’aide.",
     "sources": [
      "acurb",
      "ac3"
     ]
    }
   ],
   "sources": [
    "ac3"
   ]
  },
  {
   "id": "breaking-ties",
   "titre": "Breaking Ties",
   "album": "auroraconsurgens",
   "no": 4,
   "paroles": "Paroles : Felipe Andreoli",
   "duree": "3:29",
   "bref": "Couper les liens",
   "texte": "Quelqu’un repense à une histoire d’amour où il a menti, et se sent coupable. Maintenant que c’est fini, il revoit le soleil et décide de tourner la page.",
   "video": "O1Ca0BK8fZM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "ac4"
   ]
  },
  {
   "id": "salvation-suicide",
   "titre": "Salvation: Suicide",
   "album": "auroraconsurgens",
   "no": 5,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:21",
   "bref": "Contre la dépression",
   "texte": "Quelqu’un a perdu espoir et lutte contre la dépression. L’idée du suicide le hante. Une partie de la chanson lui demande pourquoi se détruire et lui dit de tenir bon, mais la fin reste sombre. Le suicide n’est pas une solution, et la dépression se soigne. Si tu as des idées noires, parles-en à quelqu’un de confiance, ou appelle le 3114 en France ou le 9-8-8 au Canada.",
   "video": "j-bv5DApu_g",
   "video_type": "piste",
   "liens": [
    {
     "element": "acupsy",
     "statut": "a",
     "ok": "Thème de l’album",
     "note": "Le mot « dépression » est dans la chanson. C’est une maladie, et elle se soigne.",
     "sources": [
      "acurb",
      "ac5",
      "oms1"
     ]
    }
   ],
   "sources": [
    "ac5"
   ]
  },
  {
   "id": "window-to-nowhere",
   "titre": "Window to Nowhere",
   "album": "auroraconsurgens",
   "no": 6,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:02",
   "bref": "Quelle porte ouvrir ?",
   "texte": "Chaque porte franchie oblige à faire un nouveau choix. Quelqu’un a fait un long chemin et se retrouve devant le vide, sans savoir où aller. Il demande qu’on lui tienne la main.",
   "video": "aca47S_j-1k",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "ac6"
   ]
  },
  {
   "id": "so-near-so-far",
   "titre": "So Near So Far",
   "album": "auroraconsurgens",
   "no": 7,
   "paroles": "Paroles : Kiko Loureiro",
   "duree": "7:09",
   "bref": "Si près, si loin",
   "texte": "Un garçon devenu homme prie un père et lui demande de la bonté et de la sagesse. La vie est courte, dit-il, alors il faut guérir les blessures. Il l’aime chaque jour un peu plus. On ne sait pas si ce père est le sien ou Dieu.",
   "video": "qgKxLOnwiXY",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "ac7"
   ]
  },
  {
   "id": "passing-by",
   "titre": "Passing By",
   "album": "auroraconsurgens",
   "no": 8,
   "paroles": "Paroles : Felipe Andreoli",
   "duree": "6:32",
   "bref": "Le temps passe",
   "texte": "Quelqu’un rentre le soir et cache ses larmes. Mais ses yeux le trahissent : on voit qu’il ment. Il faut laisser les souvenirs au vent et revivre.",
   "video": "WNGdpPYa-5U",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "ac8"
   ]
  },
  {
   "id": "scream-your-heart-out",
   "titre": "Scream Your Heart Out",
   "album": "auroraconsurgens",
   "no": 9,
   "paroles": "Paroles : Kiko Loureiro",
   "duree": "4:25",
   "bref": "Crier pour se libérer",
   "texte": "Quelqu’un sort d’un long cauchemar en tremblant. Il doit crier, chasser sa peur et trouver sa propre vérité. Les rêves peuvent apprendre à vivre.",
   "video": "ztEKvbVe970",
   "video_type": "piste",
   "liens": [
    {
     "element": "acusab",
     "statut": "n",
     "note": "Au milieu des cauchemars, la chanson parle de la douleur du « sandman », le marchand de sable en anglais.",
     "sources": [
      "ac9",
      "mds1"
     ]
    }
   ],
   "sources": [
    "ac9"
   ]
  },
  {
   "id": "abandoned-fate",
   "titre": "Abandoned Fate",
   "album": "auroraconsurgens",
   "no": 10,
   "paroles": "Paroles : Kiko Loureiro",
   "duree": "3:09",
   "bref": "Seul dans le noir",
   "texte": "Quelqu’un est seul dans une pièce froide, après une histoire d’amour qui va mal. Il ne veut pas perdre sa liberté. Il essaie de continuer à rêver et se demande qui peut l’aider.",
   "video": "Vb_LeHfMNnc",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "ac10"
   ]
  },
  {
   "id": "out-of-this-world",
   "titre": "Out of This World",
   "album": "auroraconsurgens",
   "no": 11,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:36",
   "bref": "La Terre vue d’en haut",
   "texte": "Un homme file dans l’espace et regarde la Terre, minuscule. En bas, les gens sont perdus et abîment leur monde, alors qu’il n’y en a pas de meilleur. C’est un bonus de l’édition japonaise, chanté par Rafael Bittencourt lui-même.",
   "video": "UOVNOBsbiBc",
   "video_type": "fan",
   "liens": [
    {
     "element": "acupon",
     "statut": "g",
     "note": "Bittencourt dit avoir écrit la chanson pour lui. L’astronaute venait de faire son voyage.",
     "sources": [
      "acmp",
      "pon1"
     ]
    },
    {
     "element": "acubil",
     "statut": "m",
     "note": "La chanson compare la Terre à une bille bleue. C’est le surnom rendu célèbre par cette photo.",
     "sources": [
      "ac11",
      "bil1"
     ]
    }
   ],
   "sources": [
    "acmp",
    "acudc",
    "acuwe",
    "ac11"
   ]
  },
  {
   "id": "live-and-learn",
   "titre": "Live and Learn",
   "album": "huntersandprey",
   "no": 1,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:12",
   "bref": "Ne pas rester seul",
   "texte": "Quelqu’un promet de rester là, la nuit comme le jour, même si l’autre ferme sa porte. Ils avancent ensemble, comme deux frères, et apprennent en vivant. Une première version date de 1995, à l’époque de Holy Land, d’après des critiques de 2002.",
   "video": "-peXQou3joQ",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "hp1",
    "hpmr"
   ]
  },
  {
   "id": "bleeding-heart-ep",
   "titre": "Bleeding Heart",
   "album": "huntersandprey",
   "no": 2,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:04",
   "bref": "Une rupture",
   "texte": "Une histoire d’amour se termine, et celui qui reste finit par l’accepter. La chanson était d’abord un bonus japonais de Rebirth. En 2003, le groupe Calcinha Preta en a fait une version en portugais, « Agora Estou Sofrendo », devenue un succès du forró, une musique à danser du Nordeste du Brésil.",
   "video": "D5egqmK7EsM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "hp2",
    "hpbh"
   ]
  },
  {
   "id": "hunters-and-prey",
   "titre": "Hunters and Prey",
   "album": "huntersandprey",
   "no": 3,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:29",
   "bref": "Chasseurs et proies",
   "texte": "Un chasseur solitaire survole les collines, guette et attaque. C’est tuer ou mourir. Puis quelqu’un dit que personne ne connaît les secrets d’une âme. Il attend des réponses, mais le temps ne revient pas en arrière.",
   "video": "rEEF791APf8",
   "video_type": "piste",
   "liens": [
    {
     "element": "hpbai",
     "statut": "m",
     "ok": "Relevé par un critique",
     "note": "Le critique Daniel Dutra y entend des musiques du Nordeste du Brésil, comme le baião.",
     "sources": [
      "hpdd"
     ]
    }
   ],
   "sources": [
    "hp3",
    "hpdd"
   ]
  },
  {
   "id": "eyes-of-christ",
   "titre": "Eyes of Christ",
   "album": "huntersandprey",
   "no": 4,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:15",
   "bref": "Fermer les yeux",
   "texte": "Un enfant des rues fouille les poubelles, pendant qu’une fille riche porte des diamants. Le monde tourne et rien ne change. Pour la chanson, prendre soin des autres compte plus que les beaux mots de la Bible.",
   "video": "4gkx7P5MRfE",
   "video_type": "piste",
   "liens": [
    {
     "element": "hpchr",
     "statut": "n",
     "note": "Dans le refrain, on voit les yeux du Christ sur le visage du diable.",
     "sources": [
      "hp4"
     ]
    }
   ],
   "sources": [
    "hp4"
   ]
  },
  {
   "id": "rebirth-acoustic",
   "titre": "Rebirth (acoustique)",
   "album": "huntersandprey",
   "no": 5,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "3:35",
   "bref": "Renaître, en douceur",
   "texte": "La chanson de Rebirth, raccourcie et rejouée en acoustique. Un survivant repense à son passé, regrette, puis retrouve l’espoir.",
   "video": "6rZxUhDqw5M",
   "video_type": "piste",
   "liens": [],
   "recherche": "Angra Rebirth",
   "sources": [
    "hpdc",
    "re7"
   ]
  },
  {
   "id": "heroes-of-sand-acoustic",
   "titre": "Heroes of Sand (acoustique)",
   "album": "huntersandprey",
   "no": 6,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "3:50",
   "bref": "Des châteaux sur le sable",
   "texte": "La chanson de Rebirth, rejouée en acoustique. Des héros tombent, et leurs rêves sont fragiles comme des châteaux de sable.",
   "video": "5tvrS3zK1Sg",
   "video_type": "piste",
   "liens": [],
   "recherche": "Angra Heroes of Sand",
   "sources": [
    "hpdc",
    "re5"
   ]
  },
  {
   "id": "mama-angra",
   "titre": "Mama",
   "album": "huntersandprey",
   "no": 7,
   "paroles": "Paroles et musique : Tony Banks, Phil Collins et Mike Rutherford",
   "duree": "5:19",
   "bref": "Une obsession",
   "texte": "Un jeune homme est obsédé par une prostituée plus âgée, qu’il appelle « Mama ». C’est une reprise de Genesis.",
   "video": "-6NxFjkw274",
   "video_type": "piste",
   "liens": [
    {
     "element": "hpmam",
     "statut": "k",
     "ok": "Crédité sur le disque",
     "note": "C’est une reprise : Angra joue ici la chanson de Genesis.",
     "sources": [
      "hpdc",
      "mam1"
     ]
    },
    {
     "element": "hpniv",
     "statut": "s",
     "ok": "Raconté par Phil Collins",
     "note": "Phil Collins, le chanteur de Genesis, a rapproché l’histoire de la chanson d’un passage de ce livre, où un très jeune homme s’attache à une prostituée plus âgée.",
     "sources": [
      "mam2",
      "mam1"
     ]
    },
    {
     "element": "hpmsg",
     "statut": "s",
     "ok": "Raconté par Genesis",
     "note": "Dans la version de Genesis, le chanteur Phil Collins lâche un rire inquiétant. L’idée lui vient de ce rap.",
     "sources": [
      "mam1",
      "msg1"
     ]
    }
   ],
   "recherche": "Angra Mama",
   "sources": [
    "hpdc",
    "mam1"
   ]
  },
  {
   "id": "caca-e-cacador",
   "titre": "Caça e Caçador",
   "album": "huntersandprey",
   "no": 8,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:30",
   "bref": "Proie ou chasseur ?",
   "texte": "« Hunters and Prey » en portugais. Ce n’est pas une simple traduction : cette version nomme le carcará, un oiseau de proie du Brésil. Quelqu’un suit le fleuve sans savoir s’il est la proie ou le chasseur.",
   "video": "Y4tCQBKe8aA",
   "video_type": "piste",
   "liens": [
    {
     "element": "hpcar",
     "statut": "n",
     "note": "Son nom revient plusieurs fois entre les vers. On ne sait pas si Angra pensait aussi à la chanson célèbre sur cet oiseau.",
     "sources": [
      "hp8",
      "car1"
     ]
    },
    {
     "element": "hpbai",
     "statut": "m",
     "ok": "Relevé par un chercheur",
     "note": "D’après le chercheur Nilton Silva Jardim Junior, le tambourin lance un rythme de baião, puis tout le groupe le suit.",
     "sources": [
      "hpjj"
     ]
    },
    {
     "element": "hppro",
     "statut": "m",
     "note": "La chanson demande si le jour a été celui de la proie ou celui du chasseur, comme dans le proverbe.",
     "sources": [
      "hp8",
      "pro1"
     ]
    }
   ],
   "sources": [
    "hp8",
    "hpdc"
   ]
  },
  {
   "id": "in-excelsis",
   "titre": "In Excelsis",
   "album": "rebirth",
   "no": 1,
   "paroles": "Musique : Kiko Loureiro",
   "duree": "1:03",
   "bref": "L’ouverture",
   "texte": "Une courte introduction instrumentale, qui s’enchaîne avec « Nova Era ». Dans l’histoire de l’album, une force venue du ciel aide les survivants à reconstruire le monde.",
   "video": "RLPNmD88f3E",
   "video_type": "piste",
   "liens": [
    {
     "element": "reex",
     "statut": "t",
     "vers": "in excelsis",
     "ref": "Gloria in excelsis Deo, prière de la messe en latin",
     "trad": "au plus haut des cieux",
     "exact": 1,
     "note": "Le titre reprend deux mots de cette prière. Ils veulent dire « au plus haut des cieux ».",
     "sources": [
      "rewh",
      "glo1"
     ]
    }
   ],
   "sources": [
    "rewh"
   ],
   "no_paroles": 1
  },
  {
   "id": "nova-era",
   "titre": "Nova Era",
   "album": "rebirth",
   "no": 2,
   "paroles": "Paroles : Felipe Andreoli et Rafael Bittencourt",
   "duree": "4:52",
   "bref": "La fin de l’histoire",
   "texte": "Le titre veut dire « nouvelle ère » en portugais. Les gens retrouvent l’espoir, et les anges tombés se relèvent. Ces anges qui reviennent à la vie, c’est aussi l’esprit des débuts d’Angra qui revient, selon le site Whiplash.",
   "video": "tDU-G4o0XV8",
   "video_type": "piste",
   "liens": [
    {
     "element": "rephe",
     "statut": "m",
     "note": "Dans la chanson, la nouvelle ère ramène les cendres à la vie. C’est l’image du phénix, mais l’oiseau n’est pas nommé.",
     "sources": [
      "re2",
      "phe1"
     ]
    }
   ],
   "sources": [
    "rewh",
    "re2"
   ]
  },
  {
   "id": "millennium-sun",
   "titre": "Millennium Sun",
   "album": "rebirth",
   "no": 3,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:11",
   "bref": "Un siècle se termine",
   "texte": "Un siècle s’achève, avec ses tensions et ses foules endormies par la télévision. Les survivants demandent au soleil du nouveau millénaire de revenir et de montrer le chemin. Ce soleil représente l’espoir dans l’avenir.",
   "video": "w7x73ZN2IWw",
   "video_type": "piste",
   "liens": [
    {
     "element": "rean",
     "statut": "n",
     "note": "La chanson parle de la fin du siècle et du nouveau millénaire. L’album est sorti en 2001.",
     "sources": [
      "re3",
      "rewh"
     ]
    }
   ],
   "sources": [
    "rewh",
    "re3"
   ]
  },
  {
   "id": "acid-rain",
   "titre": "Acid Rain",
   "album": "rebirth",
   "no": 4,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:07",
   "bref": "Les survivants",
   "texte": "Le monde a été détruit par des catastrophes, et il ne reste que quelques personnes. Une pluie acide leur brûle les yeux. L’une d’elles appelle dans le vide pour savoir si elle est seule.",
   "video": "QKolvVB9lGE",
   "video_type": "piste",
   "liens": [
    {
     "element": "replu",
     "statut": "n",
     "note": "Le titre veut dire « pluie acide » en anglais. Dans l’histoire de l’album, ces pluies font partie des catastrophes qui ont détruit le monde.",
     "sources": [
      "re4",
      "rewh"
     ]
    },
    {
     "element": "resanc",
     "statut": "t",
     "vers": "Sabaoth",
     "ref": "Sanctus, prière de la messe en latin",
     "trad": "(Dieu) des armées",
     "exact": 1,
     "note": "Le chœur du début chante dans un latin déformé. On y entend « sanctus » (saint) et « Deo Sabaoth », proche du « Deus Sabaoth » de la prière : « Dieu de l’univers ».",
     "sources": [
      "re4",
      "san1"
     ]
    }
   ],
   "sources": [
    "rewh",
    "re4"
   ]
  },
  {
   "id": "heroes-of-sand",
   "titre": "Heroes of Sand",
   "album": "rebirth",
   "no": 5,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:39",
   "bref": "Des châteaux sur le sable",
   "texte": "Des héros tombent et versent leur sang. Leurs rêves sont fragiles, comme des châteaux de sable. Ces héros peuvent être n’importe qui, selon le site Whiplash.",
   "video": "kMxThvH-6Tw",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rewh",
    "re5"
   ]
  },
  {
   "id": "unholy-wars",
   "titre": "Unholy Wars",
   "album": "rebirth",
   "no": 6,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "8:13",
   "bref": "Des guerres pas si saintes",
   "texte": "La nuit, quelqu’un a peur et lutte pour rentrer chez lui pendant que la guerre divise les terres. Le titre veut dire « guerres profanes », le contraire de « guerres saintes ». La chanson critique les guerres qu’on dit saintes. L’album était prêt avant les attentats du 11 septembre 2001. Bittencourt raconte pourtant qu’il avait rêvé d’une scène qui leur ressemblait.",
   "video": "NBJPtRlgHYI",
   "video_type": "piste",
   "liens": [
    {
     "element": "remar",
     "statut": "n",
     "note": "Mestre Dinho et le groupe Woyekê chantent le début en portugais. Ils parlent d’un maracatu de la couronne impériale, lié au Pernambouc et au Portugal.",
     "sources": [
      "re6",
      "redc",
      "rewh"
     ]
    },
    {
     "element": "retup",
     "statut": "n",
     "note": "Le chœur répète « Tupana », une autre forme de ce nom.",
     "sources": [
      "re6",
      "tup2"
     ]
    },
    {
     "element": "repat",
     "statut": "t",
     "vers": "Thy kingdom",
     "ref": "Notre Père, Matthieu, chapitre 6, verset 10, dans la Bible en anglais",
     "trad": "Ton règne",
     "exact": 1,
     "note": "La prière demande que le règne de Dieu vienne. Dans la chanson, il doit venir par les guerres saintes.",
     "sources": [
      "re6",
      "pat1"
     ]
    },
    {
     "element": "repar",
     "statut": "t",
     "vers": "know not what",
     "ref": "Luc, chapitre 23, verset 34, dans la Bible en anglais",
     "trad": "ne savent pas ce que",
     "exact": 1,
     "note": "Jésus le dit de ses bourreaux. Ici, les pécheurs le disent d’eux-mêmes : « nous ».",
     "sources": [
      "re6",
      "luc3"
     ]
    }
   ],
   "sources": [
    "rewh",
    "rera",
    "re6"
   ]
  },
  {
   "id": "rebirth-angra",
   "titre": "Rebirth",
   "album": "rebirth",
   "no": 7,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:17",
   "bref": "Renaître",
   "texte": "Un survivant repense à son passé. Il se sent exploser, regrette, puis sa misère prend fin. Il retrouve l’espoir et s’envole. La chanson parle de la confiance en soi qui revient après une mauvaise période.",
   "video": "UEI32VzuzBI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rewh",
    "re7"
   ]
  },
  {
   "id": "judgement-day",
   "titre": "Judgement Day",
   "album": "rebirth",
   "no": 8,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:40",
   "bref": "Les dernières minutes",
   "texte": "Quelqu’un est enfermé avec sa culpabilité. Les minutes passent, il a peur, et il n’a plus le temps de prier. Selon le site Whiplash, c’est un condamné à mort qui attend son heure. La chanson ne dit pas si la peine de mort est juste ou non.",
   "video": "oH8iUGQZAKM",
   "video_type": "piste",
   "liens": [
    {
     "element": "repdm",
     "statut": "m",
     "ok": "Selon le site Whiplash",
     "note": "Le personnage serait un condamné à mort. Les paroles ne le disent pas clairement.",
     "sources": [
      "rewh"
     ]
    },
    {
     "element": "rejug",
     "statut": "n",
     "note": "Le titre est son nom en anglais. La chanson parle aussi de pécheurs et de saints.",
     "sources": [
      "re8",
      "jug1"
     ]
    }
   ],
   "sources": [
    "rewh",
    "re8"
   ]
  },
  {
   "id": "running-alone",
   "titre": "Running Alone",
   "album": "rebirth",
   "no": 9,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "7:14",
   "bref": "Seul après la bataille",
   "texte": "Un soldat, seul survivant, fuit la guerre. Ses amis sont devenus des ennemis et le capitaine est parti avant l’aube. Il court seul, couvert de cicatrices. C’est un des premiers textes écrits pour l’album. Bittencourt y parle, avec une histoire inventée, de la renaissance d’Angra.",
   "video": "UNOkg6Ffzb0",
   "video_type": "piste",
   "liens": [
    {
     "element": "remat",
     "statut": "g",
     "note": "Bittencourt relie un passage de la chanson au départ du chanteur. Andre Matos est mort en 2019, et Bittencourt se dit ému en pensant que les choses ne se sont pas arrangées entre eux avant.",
     "sources": [
      "rera"
     ]
    }
   ],
   "sources": [
    "rera",
    "rewh",
    "re9"
   ]
  },
  {
   "id": "visions-prelude",
   "titre": "Visions Prelude",
   "album": "rebirth",
   "no": 10,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:31",
   "bref": "Le début de l’histoire",
   "texte": "C’est la dernière chanson de l’édition normale, mais le début de l’histoire. Après la tempête, un survivant découvre un pays dévasté. Une vision venue de la mer lui donne l’envie de tout reconstruire.",
   "video": "ITsBxM3hvDY",
   "video_type": "piste",
   "liens": [
    {
     "element": "recho",
     "statut": "k",
     "ok": "Crédité sur le disque",
     "note": "Kiko Loureiro en a adapté la musique, et Bittencourt y a mis des paroles. Le disque indique « Opus 24 », mais c’est une erreur : ce prélude porte le numéro d’œuvre (opus) 28.",
     "sources": [
      "redc",
      "cho1"
     ]
    }
   ],
   "sources": [
    "rewh",
    "rers",
    "re10"
   ]
  },
  {
   "id": "bleeding-heart",
   "titre": "Bleeding Heart",
   "album": "rebirth",
   "no": 11,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:04",
   "bref": "Une rupture",
   "texte": "Une histoire d’amour se termine. Celui qui reste a le cœur en morceaux, puis il accepte la fin et laisse tout derrière lui. C’est un bonus de l’édition japonaise, paru en 2002 sur le disque « Hunters and Prey ».",
   "video": "D5egqmK7EsM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "rejp",
    "rers",
    "rehp",
    "re11"
   ]
  },
  {
   "id": "wings-of-reality",
   "titre": "Wings of Reality",
   "album": "fireworks",
   "no": 1,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:54",
   "bref": "Trouver sa route",
   "texte": "Les jours passent, et beaucoup attendent l’aube pour guérir une vieille douleur. Quelqu’un demande à être porté plus haut : il a trouvé son chemin et se sent plus fort chaque jour.",
   "video": "txMKLjEVS3c",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "fw1"
   ]
  },
  {
   "id": "petrified-eyes",
   "titre": "Petrified Eyes",
   "album": "fireworks",
   "no": 2,
   "paroles": "Paroles : Chris Tsangarides et Rafael Bittencourt",
   "duree": "6:05",
   "bref": "Le prix d’un guerrier",
   "texte": "Une armée va attaquer une cité. Les compagnons tombent, et celui qui raconte a les yeux pétrifiés devant la bataille perdue. Il se demande ce que coûte la vie d’un guerrier. Le combat semble aussi se passer dans sa tête.",
   "video": "RJqJxcxRMuk",
   "video_type": "piste",
   "liens": [
    {
     "element": "fwbon",
     "statut": "t",
     "vers": "fight the good fight",
     "ref": "Première lettre à Timothée, chapitre 6, verset 12, dans la Bible en anglais",
     "trad": "combattre le bon combat",
     "exact": 1,
     "note": "Dans la chanson, des peuples entiers attendent de mener ce combat.",
     "sources": [
      "fw2",
      "bon1"
     ]
    }
   ],
   "sources": [
    "fw2"
   ]
  },
  {
   "id": "lisbon",
   "titre": "Lisbon",
   "album": "fireworks",
   "no": 3,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:13",
   "bref": "La mendiante de Lisbonne",
   "texte": "Une personne que tout le monde ignore prie chaque soir et demande à Dieu de lui montrer le chemin. Après un concert à Lisbonne, Matos avait rencontré une mendiante devant la cathédrale. Il a raconté que les paroles viennent d’elle : de ce qu’elle lui a dit, selon une entrevue, ou de ce qu’elle chantait, selon une autre.",
   "video": "oJn3sfAD3JA",
   "video_type": "piste",
   "liens": [
    {
     "element": "fwse",
     "statut": "g",
     "note": "C’est là que la mendiante demandait la charité.",
     "sources": [
      "fwma",
      "fwim"
     ]
    },
    {
     "element": "fwfado",
     "statut": "g",
     "note": "Matos disait que la chanson commence par un petit air de fado. Plus tard, il a raconté que la mélodie de clavier du début lui venait aussi de la sonnerie agaçante d’un réveil.",
     "sources": [
      "fwma",
      "fwim"
     ]
    }
   ],
   "sources": [
    "fwma",
    "fwim",
    "fw3"
   ]
  },
  {
   "id": "metal-icarus",
   "titre": "Metal Icarus",
   "album": "fireworks",
   "no": 4,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:23",
   "bref": "Trop près du soleil",
   "texte": "Quelqu’un se souvient d’une personne qu’il admirait et qui s’est brûlé les ailes au soleil. Il n’a rien pu faire, sinon la regarder mourir. Ce temps est fini, mais lui vole encore la nuit.",
   "video": "t7W6IbyrLfw",
   "video_type": "piste",
   "liens": [
    {
     "element": "fwica",
     "statut": "n",
     "note": "La personne admirée, qui s’est brûlé les ailes, est appelée « Icare de métal ».",
     "sources": [
      "fw4"
     ]
    },
    {
     "element": "fwfoi",
     "statut": "m",
     "ok": "Même mythe, et hommage au groupe raconté par le parolier",
     "note": "Bittencourt explique que l’album salue les groupes qui ont marqué Angra. Pour Iron Maiden, il cite « Metal Icarus ». Il ne nomme pas de chanson précise, mais Iron Maiden en a une sur le même mythe.",
     "sources": [
      "fwrf"
     ]
    }
   ],
   "sources": [
    "fw4"
   ]
  },
  {
   "id": "paradise",
   "titre": "Paradise",
   "album": "fireworks",
   "no": 5,
   "paroles": "Paroles : Andre Matos",
   "duree": "7:37",
   "bref": "Le public applaudit",
   "texte": "Autrefois, la foule applaudissait le sang des gladiateurs. Aujourd’hui, l’arène est toujours pleine, mais certains y courent après un ballon, d’autres montent sur scène. On rêve du paradis en restant en enfer.",
   "video": "5HhuS-PmRNs",
   "video_type": "piste",
   "liens": [
    {
     "element": "fwgla",
     "statut": "n",
     "note": "La chanson compare leurs combats aux spectacles d’aujourd’hui.",
     "sources": [
      "fw5"
     ]
    }
   ],
   "sources": [
    "fw5"
   ]
  },
  {
   "id": "mystery-machine",
   "titre": "Mystery Machine",
   "album": "fireworks",
   "no": 6,
   "paroles": "Paroles : Chris Tsangarides et Ricardo Confessori",
   "duree": "4:11",
   "bref": "L’orage arrive",
   "texte": "Le soleil se lève sur la mer, puis l’orage approche, et on ne peut pas le fuir. Des millions de voix chantent. Les mystères de la vie se dévoilent, et la machine mystérieuse continue d’avancer.",
   "video": "1EabS717e-M",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "fw6"
   ]
  },
  {
   "id": "fireworks-angra",
   "titre": "Fireworks",
   "album": "fireworks",
   "no": 7,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:20",
   "bref": "Bonne année",
   "texte": "C’est le jour de l’An. Au-dessus d’une baie, on attend le feu d’artifice main dans la main. Quelqu’un manque au chanteur, mais l’espoir revient avec les lumières.",
   "video": "Hiw89fMHGHw",
   "video_type": "piste",
   "liens": [
    {
     "element": "fwfeu",
     "statut": "n",
     "note": "Ils éclairent la nuit du Nouvel An, et les rêves montent avec eux.",
     "sources": [
      "fw7"
     ]
    }
   ],
   "sources": [
    "fw7"
   ]
  },
  {
   "id": "extreme-dream",
   "titre": "Extreme Dream",
   "album": "fireworks",
   "no": 8,
   "paroles": "Paroles : Andre Matos",
   "duree": "4:15",
   "bref": "Un rêve sans fin",
   "texte": "Quelqu’un marche dans un rêve. Il reconnaît un lieu et des visages, alors qu’il n’y est jamais allé. Tout est très intense, et le rêve semble sans fin.",
   "video": "VUYDCrJ56XU",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "fw8"
   ]
  },
  {
   "id": "gentle-change",
   "titre": "Gentle Change",
   "album": "fireworks",
   "no": 9,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:35",
   "bref": "Grandir",
   "texte": "Quelqu’un se souvient du temps où il était pressé de vieillir. Il fait semblant d’aller bien alors qu’il craque. Pour que tout recommence, il faut d’abord que les murs tombent.",
   "video": "Qfa1oiTEjBM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "fw9"
   ]
  },
  {
   "id": "speed",
   "titre": "Speed",
   "album": "fireworks",
   "no": 10,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:55",
   "bref": "Dans la tête",
   "texte": "Les pensées vont si vite qu’on ne peut plus les attraper. On se perd entre le présent et le passé, et tout devient une question de patience.",
   "video": "ImBlEZw8vFM",
   "video_type": "piste",
   "liens": [
    {
     "element": "fwlum",
     "statut": "n",
     "note": "La chanson imagine d’aller plus vite que la lumière pour échapper à sa conscience.",
     "sources": [
      "fw10"
     ]
    }
   ],
   "sources": [
    "fw10"
   ]
  },
  {
   "id": "rainy-nights",
   "titre": "Rainy Nights",
   "album": "fireworks",
   "no": 11,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:02",
   "bref": "Prise par les promesses",
   "texte": "Les jours d’une femme se ressemblent, puis des promesses l’attirent et un feu la brûle peu à peu. Elle s’y consume, mais elle apporte l’espoir et l’amour. Sur l’album, la chanson n’apparaît qu’en bonus de l’édition japonaise.",
   "video": "rfl8NM2CNvA",
   "video_type": "fan",
   "liens": [
    {
     "element": "fwphi",
     "statut": "m",
     "note": "Dans la chanson, des pensées changent des pierres en or. Cela rappelle le grand rêve des alchimistes : fabriquer de l’or.",
     "sources": [
      "fw11"
     ]
    }
   ],
   "sources": [
    "fwdc",
    "fw11"
   ]
  },
  {
   "id": "freedom-call",
   "titre": "Freedom Call",
   "album": "freedomcall",
   "no": 1,
   "paroles": "Écrite par Andre Matos et Kiko Loureiro",
   "duree": "5:04",
   "bref": "L’appel de la liberté",
   "texte": "La chanson commence avec les maîtres de l’esclavage, et des êtres humains traités comme des animaux. Puis des millions de voix se lèvent pour réclamer la liberté, et un monde où la couleur de peau ne sépare plus personne.",
   "video": "dy31tcSGNXQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "fcescl",
     "statut": "n",
     "ok": "L’esclavage est nommé dans la chanson",
     "note": "La chanson parle de l’esclavage, de quatre cents ans d’histoire et de la domination des Blancs. Le Brésil n’est pas nommé, mais c’est le pays du groupe, et il a connu plus de trois siècles d’esclavage.",
     "sources": [
      "fcfc",
      "fcub"
     ]
    }
   ],
   "sources": [
    "fcfc"
   ]
  },
  {
   "id": "queen-of-the-night",
   "titre": "Queen of the Night",
   "album": "freedomcall",
   "no": 2,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:42",
   "bref": "Une femme rêvée",
   "texte": "Quelqu’un fuit le jour et retrouve en rêve une reine mystérieuse, pleine de secrets et d’illusions. Bien plus tard, Bittencourt a raconté que c’était une femme qu’il cherchait sans la connaître encore. La chanson existait déjà sur la première démo du groupe, enregistrée en 1992.",
   "video": "l6iXPOhF4WY",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "fcqn",
    "fcrb",
    "fcrh"
   ]
  },
  {
   "id": "reaching-horizons",
   "titre": "Reaching Horizons",
   "album": "freedomcall",
   "no": 3,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:08",
   "bref": "Deux aigles",
   "texte": "Deux personnes se séparent. Sous la pluie, quelqu’un repense à un bonheur qui semblait parfait. À la fin, elles s’envolent comme deux aigles, sous le même horizon mais sur des terres différentes. C’était la chanson-titre de la première démo du groupe, enregistrée en 1992.",
   "video": "eyXXjLNB0mE",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "fcho",
    "fcrh"
   ]
  },
  {
   "id": "stand-away-orchestral",
   "titre": "Stand Away (version orchestrale)",
   "album": "freedomcall",
   "no": 4,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:37",
   "bref": "Avec un orchestre",
   "texte": "La chanson d’Angels Cry, rejouée avec un son d’orchestre. Devant un peuple qui a faim, une voix supplie ceux qui gouvernent de comprendre.",
   "video": "zdP-3pODpL8",
   "video_type": "piste",
   "liens": [
    {
     "element": "acjug",
     "statut": "n",
     "note": "La chanson demande que les pécheurs paient pour leurs actes au jour du Jugement.",
     "sources": [
      "acsa"
     ]
    }
   ],
   "recherche": "Angra Stand Away",
   "sources": [
    "fcdc",
    "acsa"
   ]
  },
  {
   "id": "painkiller",
   "titre": "Painkiller",
   "album": "freedomcall",
   "no": 5,
   "paroles": "Paroles : Rob Halford, Glenn Tipton et K. K. Downing",
   "duree": "6:03",
   "bref": "Le sauveur de métal",
   "texte": "Un héros mi-homme, mi-machine descend du ciel pour sauver l’humanité. Angra a enregistré cette reprise pour un disque en hommage à Judas Priest.",
   "video": "HFlOR6lIB0s",
   "video_type": "piste",
   "liens": [
    {
     "element": "fcpain",
     "statut": "k",
     "note": "C’est une reprise : Angra joue ici la chanson de Judas Priest.",
     "sources": [
      "fcdf",
      "pkl1"
     ]
    },
    {
     "element": "fcarma",
     "statut": "n",
     "note": "Vers la fin de la chanson, le héros revient d’Armageddon. Dans la Bible, c’est le lieu de la dernière grande bataille entre le bien et le mal.",
     "sources": [
      "fcpk",
      "arm1"
     ]
    }
   ],
   "sources": [
    "fcpk",
    "fcwh",
    "fcwc"
   ]
  },
  {
   "id": "deep-blue-edit",
   "titre": "Deep Blue (version courte)",
   "album": "freedomcall",
   "no": 6,
   "paroles": "Paroles : Andre Matos",
   "duree": "3:55",
   "bref": "L’océan, en plus court",
   "texte": "Une version raccourcie de la chanson de Holy Land. Dans un paysage de falaises, quelqu’un attend le jour où la mer et le ciel recouvriront la terre de bleu.",
   "video": "eVDxq0L2W4I",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlrenais",
     "statut": "n",
     "note": "Le refrain dit que la Renaissance est finie. C’était l’époque des grands voyages sur l’océan, que raconte justement l’album Holy Land.",
     "sources": [
      "hldb"
     ]
    }
   ],
   "recherche": "Angra Deep Blue",
   "sources": [
    "fcdb",
    "fcdf"
   ]
  },
  {
   "id": "angels-cry-acoustic",
   "titre": "Angels Cry (acoustique)",
   "album": "freedomcall",
   "no": 7,
   "paroles": "Paroles : Andre Matos",
   "duree": "9:51",
   "bref": "En concert à Paris",
   "texte": "La chanson d’Angels Cry, jouée en acoustique à la Fnac du Forum des Halles, à Paris, en mai 1995. Le groupe y glisse plusieurs clins d’œil musicaux. Ce titre bonus n’est pas sur toutes les éditions du disque.",
   "video": "V6AH6gFZXvU",
   "video_type": "piste",
   "liens": [
    {
     "element": "acfaim",
     "statut": "g",
     "note": "Matos disait que les pleurs des anges peuvent être ceux d’un enfant brésilien qui a faim.",
     "sources": [
      "acim"
     ]
    },
    {
     "element": "accap",
     "statut": "m",
     "ok": "Relevé par un chercheur",
     "note": "Les guitares citent le Caprice nº 24 de Paganini pendant les solos.",
     "sources": [
      "fcub"
     ]
    },
    {
     "element": "fcchain",
     "statut": "m",
     "ok": "Relevé par un chercheur",
     "note": "Quand arrive le mot « chain » (chaîne), Matos le répète trois fois. Sa façon de chanter rappelle la chanson d’Aretha Franklin.",
     "sources": [
      "fcub"
     ]
    },
    {
     "element": "fchymne",
     "statut": "m",
     "ok": "Relevé par un chercheur",
     "note": "Le chercheur Jorge Anselmo Sobrinho y reconnaît les accords qui terminent l’hymne national du Brésil.",
     "sources": [
      "fcub"
     ]
    }
   ],
   "recherche": "Angra Angels Cry",
   "sources": [
    "fcdc"
   ]
  },
  {
   "id": "never-understand-acoustic",
   "titre": "Never Understand (acoustique)",
   "album": "freedomcall",
   "no": 8,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:22",
   "bref": "En concert à Paris",
   "texte": "La chanson d’Angels Cry, jouée au même concert. Quelqu’un se sent en colère et incompris, et ne sait plus où aller. Ce titre bonus n’est pas sur toutes les éditions du disque.",
   "video": "uGzUwzXmRqA",
   "video_type": "piste",
   "liens": [
    {
     "element": "acasa",
     "statut": "m",
     "ok": "Mélodie reprise, selon la critique",
     "note": "Avant la chanson, le groupe joue des extraits d’« Asa Branca », un classique du Nordeste du Brésil.",
     "sources": [
      "fcwc"
     ]
    }
   ],
   "recherche": "Angra Never Understand",
   "sources": [
    "fcdc",
    "acnu"
   ]
  },
  {
   "id": "unfinished-allegro",
   "titre": "Unfinished Allegro",
   "album": "angelscry",
   "no": 1,
   "paroles": "Musique : Franz Schubert et Andre Matos",
   "duree": "1:14",
   "bref": "L’ouverture",
   "texte": "Une courte ouverture instrumentale pour orchestre, qui mène tout droit à « Carry On ».",
   "video": "TBegfRKsgtA",
   "video_type": "piste",
   "liens": [
    {
     "element": "acinach",
     "statut": "m",
     "ok": "Mélodie reprise, selon la critique",
     "note": "Le morceau adapte un passage de la première partie de la Symphonie inachevée de Schubert. Le titre y fait écho : « unfinished » veut dire « inachevé ».",
     "sources": [
      "acwp",
      "accr",
      "acde"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "acde",
    "acwp"
   ]
  },
  {
   "id": "carry-on",
   "titre": "Carry On",
   "album": "angelscry",
   "no": 2,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:03",
   "bref": "Avancer quand même",
   "texte": "Un encouragement à continuer malgré la solitude et les épreuves. André Bastos, guitariste du groupe à ses débuts, raconte que Matos inventait des paroles sur-le-champ pendant que le groupe composait la chanson. Selon lui, le refrain doit beaucoup à « Guardians », du groupe allemand Helloween.",
   "video": "LqaDmOLRhME",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "acco",
    "acba"
   ]
  },
  {
   "id": "time",
   "titre": "Time",
   "album": "angelscry",
   "no": 3,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:55",
   "bref": "Le temps qui apaise",
   "texte": "Quelqu’un cherche un sens à sa vie et invite l’autre à laisser ses peurs. Le temps peut aider à apaiser le cœur.",
   "video": "r8-mF4l-07o",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "acti"
   ]
  },
  {
   "id": "angels-cry",
   "titre": "Angels Cry",
   "album": "angelscry",
   "no": 4,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:48",
   "bref": "Les anges ont faim",
   "texte": "Des anges pleurent devant la misère. Des gens travaillent la terre et attendent une récolte qui ne vient pas. Leur peine ne nourrit que quelques-uns.",
   "video": "YrNoS0RPeeg",
   "video_type": "piste",
   "liens": [
    {
     "element": "acfaim",
     "statut": "g",
     "note": "Matos disait que la chanson parle de la réalité de son pays, et que les pleurs des anges peuvent être ceux d’un enfant brésilien qui a faim.",
     "sources": [
      "acim"
     ]
    },
    {
     "element": "accap",
     "statut": "m",
     "ok": "Mélodie reprise, selon la critique",
     "note": "Pendant le solo, les guitares reprennent l’air du Caprice nº 24 de Paganini.",
     "sources": [
      "acro",
      "accr",
      "acde"
     ]
    }
   ],
   "sources": [
    "acac"
   ]
  },
  {
   "id": "stand-away",
   "titre": "Stand Away",
   "album": "angelscry",
   "no": 5,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:55",
   "bref": "Au nom des affamés",
   "texte": "Devant un peuple qui a faim, une voix supplie ceux qui gouvernent de comprendre. Elle reproche aussi à l’Église de vendre du réconfort.",
   "video": "KYwTvl7xhFk",
   "video_type": "piste",
   "liens": [
    {
     "element": "acjug",
     "statut": "n",
     "note": "La chanson demande que les pécheurs paient pour leurs actes au jour du Jugement.",
     "sources": [
      "acsa"
     ]
    }
   ],
   "sources": [
    "acsa"
   ]
  },
  {
   "id": "never-understand",
   "titre": "Never Understand",
   "album": "angelscry",
   "no": 6,
   "paroles": "Paroles : Andre Matos",
   "duree": "7:48",
   "bref": "Perdu à l’aube",
   "texte": "Quelqu’un se sent en colère et incompris, et ne sait plus où aller. Trois invités jouent des solos de guitare : Kai Hansen et Dirk Schlächter, du groupe allemand Gamma Ray, et Sascha Paeth, un des producteurs de l’album.",
   "video": "Lnu2Ko22UtA",
   "video_type": "piste",
   "liens": [
    {
     "element": "acasa",
     "statut": "m",
     "ok": "Mélodie reprise, selon la critique",
     "note": "L’introduction reprend l’air d’« Asa Branca », une chanson célèbre du Nordeste du Brésil. Angra y mêle la musique brésilienne et le metal.",
     "sources": [
      "acwp",
      "accr",
      "acde"
     ]
    }
   ],
   "sources": [
    "acnu",
    "acdc"
   ]
  },
  {
   "id": "wuthering-heights",
   "titre": "Wuthering Heights",
   "album": "angelscry",
   "no": 7,
   "paroles": "Paroles : Kate Bush",
   "duree": "4:38",
   "bref": "Le fantôme à la fenêtre",
   "texte": "Le fantôme de Cathy revient dans la nuit. Elle a froid et supplie Heathcliff de lui ouvrir la fenêtre. Kiko Loureiro raconte que le groupe voulait en faire une version metal. Le producteur a proposé d’essayer aussi une version proche de l’originale, et c’est elle qui a été gardée.",
   "video": "pN-pE31-7xk",
   "video_type": "piste",
   "liens": [
    {
     "element": "ackate",
     "statut": "k",
     "note": "C’est une reprise. Matos admirait Kate Bush pour son mélange de classique et de rock.",
     "sources": [
      "acdc",
      "acim",
      "ackl"
     ]
    },
    {
     "element": "achur",
     "statut": "n",
     "note": "Le titre est celui du roman en anglais. Dans la chanson, Catherine, dite Cathy, demande à Heathcliff de lui ouvrir la fenêtre.",
     "sources": [
      "ackb",
      "hur1"
     ]
    }
   ],
   "sources": [
    "ackl",
    "ackb"
   ]
  },
  {
   "id": "streets-of-tomorrow",
   "titre": "Streets of Tomorrow",
   "album": "angelscry",
   "no": 8,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:02",
   "bref": "Vers demain",
   "texte": "Quelqu’un se sent bloqué et veut s’enfuir pour retrouver la personne qu’il aime. Il se demande comment marcher vers un avenir meilleur.",
   "video": "wyI-3fMQq6Q",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "acst"
   ]
  },
  {
   "id": "evil-warning",
   "titre": "Evil Warning",
   "album": "angelscry",
   "no": 9,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:41",
   "bref": "Le temps est compté",
   "texte": "Un avertissement à quelqu’un qui vit trop vite et se laisse guider par l’orgueil : le temps lui est compté.",
   "video": "rbsG6q2dEVU",
   "video_type": "piste",
   "liens": [
    {
     "element": "achiv",
     "statut": "m",
     "ok": "Mélodie reprise, selon la critique",
     "note": "On entend dans la chanson un court passage de ce concerto de Vivaldi.",
     "sources": [
      "acro",
      "acwp",
      "accr",
      "acde"
     ]
    }
   ],
   "sources": [
    "acew"
   ]
  },
  {
   "id": "lasting-child",
   "titre": "Lasting Child",
   "album": "angelscry",
   "no": 10,
   "paroles": "Paroles : Andre Matos",
   "duree": "7:37",
   "bref": "L’enfant qu’on reste",
   "texte": "Quelqu’un regarde les années passées et sent que l’enfant qu’il était vit encore en lui. La chanson a deux parties : « The Parting Words », chantée, puis « Renaissance », instrumentale.",
   "video": "px8Ca6bYKh4",
   "video_type": "piste",
   "liens": [
    {
     "element": "acvar",
     "statut": "m",
     "ok": "Mélodie reprise, selon la critique",
     "note": "Au début, Matos joue seul au piano une adaptation de l’air des Variations sérieuses de Mendelssohn.",
     "sources": [
      "acwp",
      "accr",
      "acde"
     ]
    }
   ],
   "sources": [
    "aclc"
   ]
  },
  {
   "id": "deus-le-volt",
   "titre": "Deus le Volt!",
   "album": "templeofshadows",
   "no": 1,
   "paroles": "Musique : Kiko Loureiro",
   "duree": "0:52",
   "bref": "Le cri des croisés",
   "texte": "Une courte ouverture instrumentale. Dans le livret, le pape lève une armée pour prendre Jérusalem et la foule pousse un cri.",
   "video": "eQJv9xW9Bf8",
   "video_type": "piste",
   "liens": [
    {
     "element": "tscri",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Le titre est une des formes de ce cri. On trouve aussi « Deus vult » et « Deus lo volt ».",
     "sources": [
      "tsli",
      "dlv1"
     ]
    }
   ],
   "no_paroles": 1
  },
  {
   "id": "spread-your-fire",
   "titre": "Spread Your Fire",
   "album": "templeofshadows",
   "no": 2,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:25",
   "bref": "L’élu",
   "texte": "Un vieux rabbin aveugle annonce au croisé qu’il a été choisi. Il lui donne un livre aux pages blanches et lui demande de répandre son feu. On entend aussi Sabine Edelsbacher, du groupe Edenbridge.",
   "video": "1kcvj1BW9p8",
   "video_type": "piste",
   "liens": [
    {
     "element": "tssalve",
     "statut": "t",
     "vers": "Salve ara, salve victima",
     "ref": "Vexilla Regis, dernier couplet du texte d’origine",
     "trad": "Salut, autel ! Salut, victime !",
     "note": "Les phrases en latin du refrain sont ce couplet, tiré du Vexilla Regis. L’autel, c’est la croix ; la « victime », c’est Jésus. Un autre couplet du même chant ouvre l’album Holy Land.",
     "sources": [
      "tssf",
      "vex1"
     ],
     "exact": 1
    },
    {
     "element": "hllucifer",
     "statut": "n",
     "note": "Dans la chanson, Lucifer n’est qu’un nom et Satan aussi est un enfant de Dieu. Ce sont les humains qui sont responsables du mal qu’ils font.",
     "sources": [
      "tsli",
      "tssf"
     ]
    }
   ]
  },
  {
   "id": "angels-and-demons",
   "titre": "Angels and Demons",
   "album": "templeofshadows",
   "no": 3,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:11",
   "bref": "Le procès",
   "texte": "Le croisé dérange l’Église. On l’accuse de se prendre pour un nouveau Jésus. Il est arrêté, torturé et condamné à mort, mais il défend ses idées devant les cardinaux.",
   "video": "tk0kFrVaSSM",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsordre",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Une rumeur parle d’un chevalier de l’ordre du Temple devenu fou. C’est du héros qu’il s’agit.",
     "sources": [
      "tsli"
     ]
    }
   ]
  },
  {
   "id": "waiting-silence",
   "titre": "Waiting Silence",
   "album": "templeofshadows",
   "no": 4,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:55",
   "bref": "Entre l’amour et la quête",
   "texte": "Le croisé aime une jeune musulmane, avec qui il a deux fils. Il hésite entre cette vie simple et sa soif de comprendre. Dans le livret, ce silence rappelle celui qui précède une attaque.",
   "video": "9eNwZlvY04Y",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "tsli"
   ]
  },
  {
   "id": "wishing-well",
   "titre": "Wishing Well",
   "album": "templeofshadows",
   "no": 5,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:00",
   "bref": "La foi sans les pièces d’or",
   "texte": "Le rabbin revient en rêve. Jeter une pièce dans un puits à souhaits ou prier dans une église dorée, c’est pareil, dit-il : ce qui compte, c’est la foi qu’on a en soi.",
   "video": "6b0Dn2mBaTs",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "tsli"
   ]
  },
  {
   "id": "the-temple-of-hate",
   "titre": "The Temple of Hate",
   "album": "templeofshadows",
   "no": 6,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:13",
   "bref": "Jérusalem tombe",
   "texte": "Les croisés prennent Jérusalem et massacrent la population. La femme et les deux enfants du héros sont tués par des soldats chrétiens, donc par son propre camp. Kai Hansen, de Gamma Ray, chante avec Edu Falaschi.",
   "video": "7SM-p6hlPK4",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsjer",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Le livret raconte le massacre de juillet 1099 et cite un livre d’histoire, The Monks of War, de Desmond Seward.",
     "sources": [
      "tsli"
     ]
    },
    {
     "element": "tsapo",
     "statut": "n",
     "note": "Les paroles citent ce livre de la Bible avec le chiffre XI, sans l’expliquer. C’est peut-être le chapitre 11, où il est question du Temple et de Jérusalem envahie.",
     "sources": [
      "tsli",
      "apo1"
     ]
    }
   ]
  },
  {
   "id": "the-shadow-hunter",
   "titre": "The Shadow Hunter",
   "album": "templeofshadows",
   "no": 7,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "8:04",
   "bref": "La vision du blessé",
   "texte": "L’histoire revient trois ans avant la prise de Jérusalem. Une voyante tire les cartes au croisé. Blessé au combat, il s’enfuit et fait un rêve qui va changer sa vie. Kiko Loureiro dit avoir mélangé le flamenco et le baião, un rythme du Brésil.",
   "video": "o1Dzqn7Nl80",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsxer",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Le croisé est blessé à la forteresse de Xérigordon et fuit les troupes du sultan Kilij Arslan.",
     "sources": [
      "tsli"
     ]
    },
    {
     "element": "tssalomon",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "En rêve, il voit des rouleaux cachés dans les ruines du Temple.",
     "sources": [
      "tsli"
     ]
    },
    {
     "element": "tsmer",
     "statut": "m",
     "ok": "Même idée que dans le livret",
     "note": "Dans le même rêve, d’autres rouleaux sont cachés dans des grottes, au bord de la mer Morte. C’est là qu’on en a vraiment trouvé, au 20e siècle.",
     "sources": [
      "tsli",
      "mer1"
     ]
    },
    {
     "element": "tsecc",
     "statut": "t",
     "vers": "Vanitas vanitatum, et omnia vanitas",
     "ref": "L’Ecclésiaste, chapitre 1, en latin",
     "trad": "Vanité des vanités, tout est vanité",
     "note": "La chanson reprend le mot latin « vanitas » et une autre image du même livre : courir après le vent.",
     "sources": [
      "tssh",
      "ecc1"
     ],
     "exact": 1
    },
    {
     "element": "tsgraal",
     "statut": "n",
     "note": "Le croisé se dit prêt à se battre jusqu’au bout pour trouver son Graal.",
     "sources": [
      "tssh"
     ]
    }
   ],
   "sources": [
    "tsim"
   ]
  },
  {
   "id": "no-pain-for-the-dead",
   "titre": "No Pain for the Dead",
   "album": "templeofshadows",
   "no": 8,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:05",
   "bref": "L’enterrement",
   "texte": "Le croisé enterre sa femme et ses enfants. Il se dit qu’au moins, les morts ne souffrent plus. Sabine Edelsbacher chante avec Edu Falaschi.",
   "video": "BRqtTPHMtXI",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsange",
     "statut": "n",
     "note": "Les paroles nomment l’Ange de la mort.",
     "sources": [
      "tsli"
     ]
    }
   ]
  },
  {
   "id": "winds-of-destination",
   "titre": "Winds of Destination",
   "album": "templeofshadows",
   "no": 9,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:56",
   "bref": "Le secret du Temple",
   "texte": "En 1123, des chevaliers trouvent d’anciens manuscrits à Jérusalem. Leur but secret : la liberté de penser, et le retour à une seule religion pour tous. Hansi Kürsch, de Blind Guardian, chante avec Edu Falaschi.",
   "video": "EEamaweDPJQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "tstempliers",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Le livret parle de deux nobles et de sept chevaliers, soit neuf hommes, et les appelle les Templiers. Ils y trouvent des manuscrits secrets, mais rien ne prouve que de tels manuscrits aient existé.",
     "sources": [
      "tsli"
     ]
    },
    {
     "element": "tssalomon",
     "statut": "n",
     "note": "Les chevaliers doivent garder les ruines du Temple. C’est là qu’ils trouvent les manuscrits, liés au judaïsme et à l’Égypte ancienne.",
     "sources": [
      "tsli"
     ]
    }
   ]
  },
  {
   "id": "sprouts-of-time",
   "titre": "Sprouts of Time",
   "album": "templeofshadows",
   "no": 10,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:09",
   "bref": "Semer pour plus tard",
   "texte": "Le croisé fonde sa propre religion, faite de paix et d’amour. Peu de gens l’écoutent, mais ce qu’on sème aujourd’hui poussera demain.",
   "video": "AXEn5SFkhJs",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "tsli"
   ]
  },
  {
   "id": "morning-star",
   "titre": "Morning Star",
   "album": "templeofshadows",
   "no": 11,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "7:39",
   "bref": "La prophétie",
   "texte": "Deux frères musulmans recueillent le croisé blessé, et leur sœur Laura le soigne. L’étoile du matin brille et des loups hurlent : pour lui, la première prophétie se réalise.",
   "video": "llnLfGhcuOE",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsetoile",
     "statut": "n",
     "ok": "Nommée dans la chanson",
     "note": "La voyante lui avait dit qu’il ne comprendrait les mots du vieux rabbin qu’après avoir trouvé cette étoile.",
     "sources": [
      "tsli",
      "luc1"
     ]
    }
   ]
  },
  {
   "id": "late-redemption",
   "titre": "Late Redemption",
   "album": "templeofshadows",
   "no": 12,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "4:55",
   "bref": "Le pardon, à la fin",
   "texte": "Le croisé va mourir et se demande s’il a eu raison. Il finit par accepter la mort, sûr d’être sauvé. Milton Nascimento, un géant de la musique brésilienne, chante avec Edu Falaschi, en anglais et en portugais.",
   "video": "nsWmD66bUpg",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsange",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Dans le livret, l’Ange de la mort lui offre un silence éternel.",
     "sources": [
      "tsli"
     ]
    }
   ],
   "sources": [
    "tsdc",
    "tsms",
    "tsim"
   ]
  },
  {
   "id": "gate-xiii",
   "titre": "Gate XIII",
   "album": "templeofshadows",
   "no": 13,
   "paroles": "Musique : Edu Falaschi, Kiko Loureiro et Rafael Bittencourt",
   "duree": "5:04",
   "bref": "Tout recommence",
   "texte": "Une pièce instrumentale pour orchestre, qui reprend des mélodies des autres chansons.",
   "video": "o_XVycODotg",
   "video_type": "piste",
   "liens": [
    {
     "element": "tsserpent",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Le livret dit que la vie se nourrit d’autres vies, et que le serpent qui se mord la queue fait repartir le cycle.",
     "sources": [
      "tsli"
     ]
    }
   ],
   "no_paroles": 1,
   "sources": [
    "tswp"
   ]
  },
  {
   "id": "crossing",
   "titre": "Crossing",
   "album": "holyland",
   "no": 1,
   "paroles": "Musique : Palestrina",
   "duree": "1:57",
   "bref": "Ouverture chorale",
   "texte": "L’ouverture. Un chœur chante une prière latine au milieu des bruits de la nature : oiseaux, vagues, tonnerre.",
   "video": "GW-F6Ri3feg",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlcrux",
     "statut": "k",
     "vers": "O crux ave, spes unica",
     "ref": "Le début de la prière, en latin",
     "trad": "Salut, ô Croix, unique espérance",
     "note": "C’est cette musique de Palestrina qu’on entend ici, chantée par un vrai chœur que dirige Naomi Munakata.",
     "sources": [
      "hldc",
      "hlwp",
      "hlrh"
     ],
     "exact": 1
    }
   ],
   "no_paroles": 1
  },
  {
   "id": "nothing-to-say",
   "titre": "Nothing to Say",
   "album": "holyland",
   "no": 2,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:24",
   "bref": "La conquête et la mauvaise conscience",
   "texte": "La conquête, l’or et le sang, vus par quelqu’un que sa conscience rattrape. Selon Bittencourt, le riff suit un rythme de samba trouvé par le batteur, Ricardo Confessori.",
   "video": "GcdFH6pAUPs",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlbresil",
     "statut": "a",
     "note": "Matos explique que l’album imagine l’arrivée des Européens et leur rencontre avec les peuples autochtones. Cette chanson en montre la violence, sans nommer de lieu ni de date.",
     "sources": [
      "hlrc",
      "hlmk",
      "hlrh"
     ]
    }
   ]
  },
  {
   "id": "silence-and-distance",
   "titre": "Silence and Distance",
   "album": "holyland",
   "no": 3,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:35",
   "bref": "Un départ en mer",
   "texte": "Quelqu’un veut reprendre la mer et doit quitter la personne qu’il aime. Il hésite entre la solitude à terre et la peur des vagues.",
   "video": "q6xMHroLqi4",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlnavig",
     "statut": "a",
     "note": "Matos a construit l’album autour des grands voyages en mer. Ici, il ne nomme ni lieu ni date : il montre ce que ressent celui qui part.",
     "sources": [
      "hlrc",
      "hlsd",
      "hluf"
     ]
    }
   ]
  },
  {
   "id": "carolina-iv",
   "titre": "Carolina IV",
   "album": "holyland",
   "no": 4,
   "paroles": "Paroles : Andre Matos et Rafael Bittencourt",
   "duree": "10:37",
   "bref": "Un bateau qui était un autobus",
   "texte": "L’histoire inventée d’un bateau qui disparaît en mer. Bittencourt explique que ses marins ne savent pas qu’ils sont morts et suivent une rivière jusqu’au ciel. « Carolina IV », raconte-t-il aussi, était en fait le nom d’un autobus : loué pour aller faire une photo en montagne, il est resté coincé au bord du vide.",
   "video": "eVHNVyVyPKU",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlmarins",
     "statut": "g",
     "note": "Bittencourt a voulu parler de ceux qui ont pris la mer avant Colomb sans rien trouver, et dont certains ont disparu. Le bateau de la chanson est imaginaire.",
     "sources": [
      "hlrh",
      "hlab"
     ]
    },
    {
     "element": "hliemanja",
     "statut": "n",
     "note": "L’introduction, en portugais, salue cette divinité, à qui on lance des fleurs. Le bassiste Luis Mariutti raconte que l’idée vient de Bittencourt, et que lui a composé la mélodie.",
     "sources": [
      "hlvg",
      "hlmi"
     ]
    },
    {
     "element": "hlbebe",
     "statut": "k",
     "note": "Dans la partie instrumentale, la flûte reprend et transforme ce thème, avec l’autorisation de l’éditeur.",
     "sources": [
      "hldc"
     ]
    }
   ]
  },
  {
   "id": "holy-land",
   "titre": "Holy Land",
   "album": "holyland",
   "no": 5,
   "paroles": "Paroles : Andre Matos",
   "duree": "6:28",
   "bref": "La terre qu’on croyait sacrée",
   "texte": "Une carte, des vents, une terre sacrée, mais aussi du sang versé. On y entend un berimbau, l’instrument de la capoeira, et des extraits de tambours japonais.",
   "video": "-bVZQwIm7Kk",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlbresil",
     "statut": "a",
     "note": "Matos raconte que Colomb et les Espagnols croyaient avoir trouvé le paradis, une « terre sacrée », et que la même chose est arrivée plus tard au Brésil.",
     "sources": [
      "hlrc",
      "hlhl"
     ]
    },
    {
     "element": "hlonde",
     "statut": "k",
     "note": "On entend des extraits de leur disque Ondekoza New, utilisés avec l’accord de leur label japonais.",
     "sources": [
      "hldc"
     ]
    }
   ]
  },
  {
   "id": "the-shaman",
   "titre": "The Shaman",
   "album": "holyland",
   "no": 6,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:25",
   "bref": "Un rite et ses esprits",
   "texte": "Un vieil homme mène un rite, entre herbes, serpents et esprits, et réveille les morts. Shaman, le groupe que Matos, Mariutti et Confessori ont formé après Angra, porte le nom de cette chanson.",
   "video": "iaehX9nWJ0Q",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlpaje",
     "statut": "n",
     "note": "« Shaman », dans le titre, veut dire « chaman » en anglais. Les paroles ne disent pas de quel peuple il s’agit.",
     "ok": "Nommé dans le titre",
     "sources": [
      "hlsh",
      "hlsn",
      "hluf"
     ]
    },
    {
     "element": "hlnorte",
     "statut": "k",
     "note": "Au milieu du morceau, on entend des voix et des sons tirés de ce disque. Le livret crédite Bittencourt pour cette recherche.",
     "sources": [
      "hldc",
      "hlwd"
     ]
    }
   ]
  },
  {
   "id": "make-believe",
   "titre": "Make Believe",
   "album": "holyland",
   "no": 7,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:55",
   "bref": "Faire semblant",
   "texte": "Un homme seul repense à un amour perdu et n’arrive plus à faire comme si tout allait bien. Le clip a été nommé aux MTV Video Music Awards de 1997, dans la catégorie du public brésilien.",
   "video": "j1kNmgaIY7M",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "hlmb",
    "hlmtv"
   ]
  },
  {
   "id": "zito",
   "titre": "Z.I.T.O.",
   "album": "holyland",
   "no": 8,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "6:06",
   "bref": "Un titre mystère",
   "texte": "Que veut dire ce titre ? Bittencourt entretient le mystère. En 2018, il parle d’un rêve étrange. En 2023, il raconte plutôt une blague interne du groupe autour d’un certain Zito, et relie les paroles à l’envie de découvrir le monde.",
   "video": "0zmgElzt_kw",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlreve",
     "statut": "g",
     "note": "Bittencourt a fait ce rêve dans la ferme où le groupe préparait l’album. Il dit qu’il l’a inspiré, et que « Z.I.T.O. » lui revenait sans cesse en tête.",
     "ok": "Raconté par le parolier",
     "sources": [
      "hlrv"
     ]
    },
    {
     "element": "hlzito18",
     "statut": "k",
     "note": "C’est la même chanson, rejouée plus de vingt ans après. Fabio Lione était alors le chanteur d’Angra.",
     "ok": "Crédité sur l’album ØMNI",
     "sources": [
      "hlom"
     ]
    }
   ],
   "sources": [
    "hlrh",
    "hlmz"
   ]
  },
  {
   "id": "deep-blue",
   "titre": "Deep Blue",
   "album": "holyland",
   "no": 9,
   "paroles": "Paroles : Andre Matos",
   "duree": "5:50",
   "bref": "L’océan et le doute",
   "texte": "Dans un paysage de falaises, quelqu’un attend le jour où la mer et le ciel recouvriront la terre de bleu. Il se demande s’il restera toujours le même. L’orgue et le chœur donnent à la chanson un air d’église.",
   "video": "oGRfqF0Ck_8",
   "video_type": "piste",
   "liens": [
    {
     "element": "hlrenais",
     "statut": "n",
     "note": "Le refrain dit que la Renaissance est finie. C’est l’époque des grands voyages en mer que raconte l’album.",
     "sources": [
      "hldb"
     ]
    }
   ]
  },
  {
   "id": "lullaby-for-lucifer",
   "titre": "Lullaby for Lucifer",
   "album": "holyland",
   "no": 10,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "2:42",
   "bref": "Une berceuse pour finir",
   "texte": "Une courte ballade à la guitare, écrite à la ferme où le groupe préparait l’album. On y retrouve les vagues et les oiseaux du début de l’album.",
   "video": "BU3_LUb2LbE",
   "video_type": "piste",
   "liens": [
    {
     "element": "hllucifer",
     "statut": "n",
     "note": "Le nom n’est que dans le titre, pas dans les paroles. Bittencourt raconte un rêve où un extraterrestre lui parlait de mots religieux qui font peur, comme « Lucifer ». Ce rêve l’a aidé à écrire certaines paroles de l’album, mais il ne dit pas si cette chanson en fait partie.",
     "ok": "Nommé dans le titre",
     "sources": [
      "hllu",
      "hlrv"
     ]
    }
   ]
  },
  {
   "id": "viderunt-te-aquae",
   "titre": "Viderunt Te Aquæ",
   "album": "aqua",
   "no": 1,
   "paroles": "Paroles : psaume 77, en latin",
   "duree": "1:00",
   "bref": "Ouverture chorale",
   "texte": "L’ouverture chorale. Le chœur chante un psaume en latin, et non du Shakespeare. Selon une étude brésilienne sur l’album, on entend juste avant les cris des marins, tirés des premières répliques de la pièce.",
   "video": "QRTkTKgeKgE",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/rafael-bittencourt-tells-about-viderunt.html",
   "liens": [
    {
     "element": "psa",
     "statut": "c",
     "vers": "Viderunt te aquæ, Deus",
     "ref": "Psaume 77, verset 17 (76 dans la Vulgate)",
     "trad": "Les eaux t’ont vu, ô Dieu",
     "note": "Bittencourt dit que les paroles viennent de ce psaume, où un homme perd la foi puis la retrouve. Le titre en latin aussi : « Les eaux t’ont vu ». Pour Bittencourt, l’eau représente les changements de cet homme, comme ceux de Prospero, le magicien de La Tempête.",
     "sources": [
      "bl"
     ],
     "exact": 1
    }
   ]
  },
  {
   "id": "arising-thunder",
   "titre": "Arising Thunder",
   "album": "aqua",
   "no": 2,
   "paroles": "Paroles : Edu Falaschi",
   "duree": "4:52",
   "bref": "Prospero déchaîne l’orage",
   "texte": "Le magicien Prospero vit depuis des années sur une île perdue, à cause de la trahison de son frère. Un jour, le bateau de ce frère passe tout près. Prospero tient enfin sa vengeance : il déchaîne une terrible tempête.",
   "video": "vNLTNISe62Q",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/edu-falaschi-tells-about-arising.html",
   "liens": [
    {
     "element": "tem",
     "statut": "g",
     "vers": "If by your art, my dearest father, you have\nPut the wild waters in this roar, allay them.",
     "ref": "Miranda, acte 1, scène 2, v. 1-2",
     "trad": "Si c’est par votre art, père bien-aimé, que vous avez fait rugir ces eaux sauvages, apaisez-les.",
     "note": "Falaschi dit que les paroles correspondent à la tempête d’ouverture, née de la colère et du désir de vengeance.",
     "sources": [
      "bl",
      "fa",
      "gm"
     ]
    },
    {
     "element": "ant",
     "statut": "g",
     "vers": "i' the dead of darkness,\nThe ministers for the purpose hurried thence\nMe and thy crying self.",
     "ref": "Prospero, acte 1, scène 2, v. 150-152",
     "trad": "Au plus noir de la nuit, les hommes chargés de l’affaire nous emmenèrent en hâte, moi et toi qui pleurais.",
     "note": "La trahison que la chanson veut faire payer. Falaschi nomme Antonio et Alonso, le roi de Naples, parmi les naufragés.",
     "sources": [
      "bl",
      "fa"
     ]
    },
    {
     "element": "pro",
     "statut": "g",
     "vers": "I did say so,\nWhen first I raised the tempest.",
     "ref": "Prospero, acte 5, scène 1, v. 6-7",
     "trad": "Je l’ai dit, en effet, quand j’ai soulevé la tempête.",
     "note": "Falaschi confirme que l’orage est l’œuvre de Prospero.",
     "sources": [
      "bl",
      "tx"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-arising-thunder-3783"
  },
  {
   "id": "awake-from-darkness",
   "titre": "Awake from Darkness",
   "album": "aqua",
   "no": 3,
   "paroles": "Paroles : Felipe Andreoli",
   "duree": "5:54",
   "bref": "Prospero et sa fille à la dérive",
   "texte": "Un retour en arrière. Prospero vient d’être chassé de son duché, et il dérive en mer, la nuit, avec sa petite fille, Miranda. Dans la barque, il trouve des vivres et ses livres de magie. Il reprend espoir, et ils arrivent sur l’île.",
   "video": "Ood7fU0quzs",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/felipe-andreoli-tells-about-awake-from.html",
   "liens": [
    {
     "element": "pro",
     "statut": "g",
     "vers": "there they hoist us,\nTo cry to the sea that roar'd to us",
     "ref": "Prospero, acte 1, scène 2, v. 172-173",
     "trad": "Ils nous y hissèrent, à crier vers la mer qui nous rugissait en réponse.",
     "note": "Andreoli décrit le père et la fille à la dérive dans le noir, puis l’espoir qui renaît grâce aux provisions et aux livres, et l’arrivée sur l’île.",
     "sources": [
      "bl",
      "fa",
      "gm"
     ]
    },
    {
     "element": "mir",
     "statut": "g",
     "vers": "O, a cherubim\nThou wast that did preserve me.",
     "ref": "Prospero, acte 1, scène 2, v. 178-179",
     "trad": "Oh, tu fus le chérubin qui m’a sauvé.",
     "note": "Miranda est dans la barque selon Andreoli, mais elle n’apparaît pas dans les paroles. Dans la pièce, c’est elle qui donne à son père la force de tenir.",
     "sources": [
      "bl",
      "fa"
     ]
    },
    {
     "element": "gon",
     "statut": "g",
     "vers": "Some food we had and some fresh water that\nA noble Neapolitan, Gonzalo,",
     "ref": "Prospero, acte 1, scène 2, v. 187-188",
     "trad": "Nous avions quelques vivres et un peu d’eau douce, qu’un noble Napolitain, Gonzalo…",
     "note": "Andreoli nomme Gonzalo, l’ami fidèle qui a laissé la nourriture, les vêtements et les livres de magie.",
     "sources": [
      "bl"
     ]
    },
    {
     "element": "liv",
     "statut": "g",
     "vers": "Knowing I loved my books, he furnish'd me\nFrom mine own library with volumes that\nI prize above my dukedom.",
     "ref": "Prospero, acte 1, scène 2, v. 193-195",
     "trad": "Sachant que j’aimais mes livres, il me fournit, de ma propre bibliothèque, des volumes que je prise plus que mon duché.",
     "note": "Dans la chanson aussi, c’est dans les livres que le narrateur trouve l’espoir et la liberté.",
     "sources": [
      "bl",
      "fa",
      "mk"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-awake-from-darkness-3784"
  },
  {
   "id": "lease-of-life",
   "titre": "Lease of Life",
   "album": "aqua",
   "no": 4,
   "paroles": "Paroles : Edu Falaschi",
   "duree": "4:34",
   "bref": "Ferdinand tombe amoureux",
   "texte": "La ballade amoureuse. Ferdinand, un jeune prince naufragé, suit un chant mystérieux et tombe amoureux de Miranda, la fille de Prospero.",
   "video": "K3D_ENwGXrI",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/edu-falaschi-tells-about-lease-of-life.html",
   "liens": [
    {
     "element": "fer",
     "statut": "g",
     "vers": "This music crept by me upon the waters,\nAllaying both their fury and my passion",
     "ref": "Ferdinand, acte 1, scène 2, v. 456-457",
     "trad": "Cette musique s’est glissée vers moi sur les eaux, apaisant leur fureur et ma peine.",
     "note": "Falaschi confirme l’histoire d’amour. Comme dans la chanson, le naufragé entend un chant mystérieux après l’orage. Dans la pièce, c’est l’esprit Ariel, invisible, qui chante.",
     "sources": [
      "bl",
      "fa",
      "me",
      "gm"
     ]
    },
    {
     "element": "mir",
     "statut": "g",
     "vers": "At the first sight\nThey have changed eyes.",
     "ref": "Prospero, acte 1, scène 2, v. 513-514",
     "trad": "Au premier regard, ils ont échangé leurs yeux.",
     "note": "Le coup de foudre, commun à la scène et à la chanson.",
     "sources": [
      "bl",
      "fa",
      "me",
      "gm"
     ]
    }
   ],
   "video_type": "clip",
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-lease-of-life-3785"
  },
  {
   "id": "the-rage-of-the-waters",
   "titre": "The Rage of the Waters",
   "album": "aqua",
   "no": 5,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:34",
   "bref": "La mer, entre colère et calme",
   "texte": "La chanson qui suit le moins l’histoire de la pièce. L’eau y devient presque un personnage, tantôt furieuse, tantôt calme. Pour le parolier, l’eau déchaînée porte la colère, et l’eau calme porte le pardon.",
   "video": "p0d358ConWA",
   "liens": [
    {
     "element": "mer",
     "statut": "a",
     "note": "Bittencourt, qui signe ces paroles, dit que l’eau déchaînée porte la colère, et l’eau calme, le pardon. La chanson oppose elle aussi la tourmente et le calme.",
     "sources": [
      "bm",
      "mk"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-the-rage-of-the-waters-3786"
  },
  {
   "id": "spirit-of-the-air",
   "titre": "Spirit of the Air",
   "album": "aqua",
   "no": 6,
   "paroles": "Paroles : Edu Falaschi",
   "duree": "5:23",
   "bref": "Ariel réclame sa liberté",
   "texte": "L’esprit Ariel s’adresse à son maître, Prospero : obéissant, mais impatient d’être libre. C’est ici que les emprunts à la pièce sont les plus nets.",
   "video": "OSPYh5bibys",
   "liens": [
    {
     "element": "ari",
     "statut": "t",
     "vers": "Into a cloven pine; within which rift\nImprison'd thou didst painfully remain\nA dozen years;",
     "ref": "Prospero, acte 1, scène 2, v. 325-327",
     "trad": "Dans un pin fendu ; et dans cette fente, emprisonné, tu souffris une douzaine d’années.",
     "note": "Ariel est nommé dans la chanson, et l’expression « cloven pine » y est reprise telle quelle.",
     "sources": [
      "mk",
      "fa",
      "me"
     ]
    },
    {
     "element": "liv",
     "statut": "t",
     "vers": "Ye elves of hills, brooks, standing lakes and groves,",
     "ref": "Prospero, acte 5, scène 1, v. 38",
     "trad": "Vous, elfes des collines, des ruisseaux, des lacs dormants et des bosquets,",
     "note": "Les elfes des collines, les lacs dormants et les bosquets reviennent tous dans la chanson. C’est le discours où Prospero renonce à sa magie.",
     "sources": [
      "mk",
      "fa"
     ]
    },
    {
     "element": "pro",
     "statut": "t",
     "vers": "Before you can say 'come' and 'go,'\nAnd breathe twice and cry 'so, so,'\nEach one, tripping on his toe,",
     "ref": "Ariel, acte 4, scène 1, v. 48-50",
     "trad": "Avant que vous disiez « viens » et « va », que vous respiriez deux fois et criiez « bien, bien », chacun, sur la pointe du pied…",
     "note": "La chanson fait écho à la promesse de vitesse d’Ariel : on y retrouve le va-et-vient et même l’orteil.",
     "sources": [
      "mk",
      "fa",
      "me"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-spirit-of-the-air-3787"
  },
  {
   "id": "hollow",
   "titre": "Hollow",
   "album": "aqua",
   "no": 7,
   "paroles": "Paroles : Felipe Andreoli",
   "duree": "5:30",
   "bref": "Caliban veut se venger",
   "texte": "Caliban était chez lui sur l’île avant que Prospero en fasse son esclave. Il se sent vide et veut se venger. Avec deux ivrognes rescapés du naufrage, il prépare un complot contre son maître, mais le plan échoue.",
   "video": "2RO7meqGbe4",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/felipe-andreoli-tells-about-hollow.html",
   "liens": [
    {
     "element": "cal",
     "statut": "g",
     "vers": "For I am all the subjects that you have,\nWhich first was mine own king:",
     "ref": "Caliban, acte 1, scène 2, v. 400-401",
     "trad": "Car je suis tout ce que vous avez de sujets, moi qui étais d’abord mon propre roi.",
     "note": "Andreoli parle d’un Caliban vidé par la perte de son île et avide de vengeance.",
     "sources": [
      "bl",
      "fa"
     ]
    },
    {
     "element": "tri",
     "statut": "g",
     "vers": "When Prospero is destroyed.",
     "ref": "Caliban, acte 3, scène 2, v. 145",
     "trad": "Quand Prospero sera anéanti.",
     "note": "Le complot avec Trinculo et Stephano, qu’Andreoli raconte en détail.",
     "sources": [
      "bl",
      "fa"
     ]
    },
    {
     "element": "ari",
     "statut": "g",
     "vers": "The sound is going away; let's follow it,",
     "ref": "Trinculo, acte 3, scène 2, v. 147",
     "trad": "Le son s’éloigne ; suivons-le.",
     "note": "Ariel avertit Prospero, puis des sons et des illusions déjouent le plan.",
     "sources": [
      "bl",
      "fa"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-hollow-3788"
  },
  {
   "id": "a-monster-in-her-eyes",
   "titre": "A Monster in Her Eyes",
   "album": "aqua",
   "no": 8,
   "paroles": "Paroles : Rafael Bittencourt",
   "duree": "5:15",
   "bref": "Caliban refuse d’être un monstre",
   "texte": "Cette fois, c’est Caliban qui parle. Tout le monde le traite de monstre, et il voudrait que Miranda le voie autrement. Rafael Bittencourt a voulu le rendre plus humain que dans la pièce.",
   "video": "Jp6PymwZwWc",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/rafael-bittencourt-tells-about-monster.html",
   "liens": [
    {
     "element": "cal",
     "statut": "g",
     "vers": "This island's mine, by Sycorax my mother,\nWhich thou takest from me.",
     "ref": "Caliban, acte 1, scène 2, v. 390-391",
     "trad": "Cette île est à moi, par Sycorax ma mère, et tu me la prends.",
     "note": "Bittencourt veut l’humaniser : pour lui, Caliban pense pouvoir être le roi de l’île.",
     "sources": [
      "bl",
      "fa",
      "me"
     ]
    },
    {
     "element": "mir",
     "statut": "g",
     "vers": "till thou didst seek to violate\nThe honour of my child.",
     "ref": "Prospero, acte 1, scène 2, v. 407-408",
     "trad": "Jusqu’à ce que tu cherches à violer l’honneur de mon enfant.",
     "note": "Le grand écart avec la pièce. Chez Bittencourt, l’attention de Miranda, nommée dans la chanson, libère Caliban. Chez Shakespeare, il a tenté de la violer, et il ne le nie pas.",
     "sources": [
      "bl",
      "mk"
     ]
    },
    {
     "element": "pro",
     "statut": "m",
     "vers": "You taught me language; and my profit on't\nIs, I know how to curse.",
     "ref": "Caliban, acte 1, scène 2, v. 425-426",
     "trad": "Vous m’avez appris à parler ; et ce que j’y gagne, c’est de savoir maudire.",
     "note": "Dans la chanson aussi, le serviteur a dû apprendre la langue de son maître.",
     "sources": [
      "fa",
      "me",
      "mk"
     ]
    },
    {
     "element": "ile",
     "statut": "t",
     "vers": "Be not afeard; the isle is full of noises,\nSounds and sweet airs, that give delight and hurt not.",
     "ref": "Caliban, acte 3, scène 2, v. 134-135",
     "trad": "N’aie pas peur ; l’île est pleine de bruits, de sons et d’airs doux qui charment sans blesser.",
     "note": "« Afeard », les bruits de l’île, le réveil après un long sommeil et les nuages rêvés : toute la tirade affleure.",
     "sources": [
      "mk",
      "fa"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-a-monster-in-her-eyes-3789"
  },
  {
   "id": "weakness-of-a-man",
   "titre": "Weakness of a Man",
   "album": "aqua",
   "no": 9,
   "paroles": "Paroles : Bittencourt et Loureiro",
   "duree": "6:12",
   "bref": "Prospero face à lui-même",
   "texte": "Prospero tient ses ennemis à sa merci, mais il hésite. Une partie de lui veut punir son frère, qui l’a trahi. L’autre a pitié. Il doit choisir entre la vengeance et le pardon.",
   "video": "T7RdoW0xgl0",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/kiko-loureiro-tells-about-weakness-of.html",
   "liens": [
    {
     "element": "par",
     "statut": "g",
     "vers": "the rarer action is\nIn virtue than in vengeance:",
     "ref": "Prospero, acte 5, scène 1, v. 31-32",
     "trad": "L’acte le plus rare est dans la vertu plutôt que dans la vengeance.",
     "note": "Loureiro décrit ce conflit entre colère et compassion. C’est ici que Prospero tranche.",
     "sources": [
      "bl",
      "fa"
     ]
    },
    {
     "element": "ant",
     "statut": "g",
     "vers": "I pray thee, mark me--that a brother should\nBe so perfidious!",
     "ref": "Prospero, acte 1, scène 2, v. 81-82",
     "trad": "Écoute-moi bien, je te prie : qu’un frère puisse être aussi perfide !",
     "note": "Selon Loureiro, la trahison du frère est le point de départ des paroles.",
     "sources": [
      "bl"
     ]
    },
    {
     "element": "pro",
     "statut": "g",
     "vers": "In the dark backward and abysm of time?",
     "ref": "Prospero, acte 1, scène 2, v. 59",
     "trad": "Dans le sombre arrière-fond, dans l’abîme du temps ?",
     "note": "Loureiro confirme que la chanson parle de Prospero. L’image très particulière d’un passé sombre et abyssal s’y retrouve aussi.",
     "sources": [
      "bl",
      "mk",
      "fa",
      "tx"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-weakness-of-a-man-3790"
  },
  {
   "id": "ashes",
   "titre": "Ashes",
   "album": "aqua",
   "no": 10,
   "paroles": "Paroles : Kiko Loureiro",
   "duree": "5:11",
   "bref": "Prospero pardonne et s’en va",
   "texte": "La fin de l’histoire. Prospero a pardonné. Il renonce à sa magie et se prépare à quitter l’île pour commencer une nouvelle vie.",
   "video": "_EyijOv2bdE",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/kiko-loureiro-tells-about-ashes.html",
   "liens": [
    {
     "element": "pro",
     "statut": "g",
     "vers": "We are such stuff\nAs dreams are made on, and our little life\nIs rounded with a sleep.",
     "ref": "Prospero, acte 4, scène 1, v. 171-173",
     "trad": "Nous sommes de l’étoffe dont les rêves sont faits, et notre petite vie est entourée d’un sommeil.",
     "note": "Loureiro dit que les paroles s’achèvent sur cette phrase célèbre de la pièce. La chanson n’en reprend que le début.",
     "sources": [
      "bl",
      "fa",
      "mk"
     ],
     "exact": 1
    },
    {
     "element": "liv",
     "statut": "g",
     "vers": "But this rough magic\nI here abjure,",
     "ref": "Prospero, acte 5, scène 1, v. 55-56",
     "trad": "Mais cette rude magie, ici je l’abjure.",
     "note": "Loureiro évoque un Prospero qui renonce à ses pouvoirs pour commencer une nouvelle vie.",
     "sources": [
      "bl"
     ]
    },
    {
     "element": "par",
     "statut": "g",
     "vers": "As you from crimes would pardon'd be,\nLet your indulgence set me free.",
     "ref": "Prospero, épilogue",
     "trad": "Comme vous voudriez être pardonnés de vos fautes, que votre indulgence me libère.",
     "note": "Loureiro confirme le pardon. Deux études sur l’album relient aussi la chanson à l’épilogue, où Prospero demande à son tour l’indulgence du public.",
     "sources": [
      "bl",
      "me",
      "fa"
     ]
    },
    {
     "element": "ari",
     "statut": "t",
     "vers": "These our actors,\nAs I foretold you, were all spirits and\nAre melted into air, into thin air:",
     "ref": "Prospero, acte 4, scène 1, v. 163-165",
     "trad": "Nos acteurs, je vous l’avais dit, étaient tous des esprits, et se sont dissous dans l’air, dans l’air léger.",
     "note": "Les acteurs, les esprits et l’air ouvrent la chanson. Dans la pièce, ce sont Ariel et les siens qui jouaient ce spectacle.",
     "sources": [
      "mk",
      "fa"
     ]
    }
   ],
   "transcription": "https://www.metalkingdom.net/lyrics-song/angra-ashes-3791"
  },
  {
   "id": "sunday-bloody-sunday-u2",
   "titre": "Sunday Bloody Sunday",
   "album": "war",
   "no": 1,
   "paroles": "Paroles : The Edge, puis Bono",
   "duree": "4:39",
   "bref": "Combien de temps encore ?",
   "texte": "The Edge commence les paroles pendant le voyage de noces de Bono ; sa version est très politique. Bono la reprend pour dénoncer la violence sans choisir de camp. Sur scène, il précise que ce n’est pas une « rebel song », une chanson à la gloire des rebelles irlandais.",
   "video": "zhMD7nt1LIg",
   "video_type": "video",
   "liens": [
    {
     "element": "fusillade",
     "statut": "g",
     "note": "Bono relie lui-même le titre au jour où treize personnes ont été abattues à Derry. Il précise ailleurs que la chanson n’est pas le récit de cette journée : il en a surtout emprunté le nom et la force.",
     "sources": [
      "u2i"
     ]
    },
    {
     "element": "paques",
     "statut": "g",
     "note": "En Irlande du Nord, un camp était surtout catholique et l’autre surtout protestant, mais tous fêtent Pâques. Bono voulait donc opposer ce dimanche sanglant à un dimanche de vie. Il doutait d’y être arrivé avec les paroles, mais pensait que la musique, elle, y parvenait.",
     "sources": [
      "u2i"
     ]
    }
   ]
  },
  {
   "id": "seconds",
   "titre": "Seconds",
   "album": "war",
   "no": 2,
   "paroles": "Paroles : U2",
   "duree": "3:12",
   "bref": "Une seconde suffit",
   "texte": "Une chanson sur la bombe atomique, et sur le peu de temps qu’il faudrait pour que tout disparaisse. C’est la première chanson de U2 que Bono ne chante pas seul : The Edge en chante le début.",
   "video": "nGWZYA4gwFc",
   "video_type": "piste",
   "liens": [
    {
     "element": "soldiergirls",
     "statut": "s",
     "note": "Au milieu du morceau, on entend un extrait du film. Bono regardait ce documentaire au studio, en attendant son tour, et l’a enregistré.",
     "sources": [
      "wsec",
      "sfsec"
     ]
    }
   ]
  },
  {
   "id": "new-years-day",
   "titre": "New Year’s Day",
   "album": "war",
   "no": 3,
   "paroles": "Paroles : U2",
   "duree": "5:37",
   "bref": "De l’amour à la Pologne",
   "texte": "Au départ, Bono écrit une chanson d’amour pour sa femme, Ali. Le texte change ensuite de sens et rejoint l’actualité polonaise.",
   "video": "jeYCyCaK_5k",
   "video_type": "clip",
   "liens": [
    {
     "element": "solidarnosc",
     "statut": "s",
     "note": "La chanson s’inspire du mouvement Solidarność. Son chef, Lech Wałęsa, a été détenu onze mois, jusqu’en novembre 1982, pendant que U2 enregistrait l’album.",
     "sources": [
      "wnyd",
      "sfnyd",
      "wwal"
     ]
    }
   ]
  },
  {
   "id": "like-a-song",
   "titre": "Like a Song…",
   "album": "war",
   "no": 4,
   "paroles": "Paroles : U2",
   "duree": "4:48",
   "bref": "La révolte n’est pas un costume",
   "texte": "Une réponse à ceux qui trouvaient U2 trop sincère et pas assez punk. Pour Bono, le punk de l’époque était devenu une affaire de vêtements.",
   "video": "32R-9oCXWRU",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wwar"
   ]
  },
  {
   "id": "drowning-man",
   "titre": "Drowning Man",
   "album": "war",
   "no": 5,
   "paroles": "Paroles : U2",
   "duree": "4:15",
   "bref": "Une main tendue",
   "texte": "Une chanson très douce au milieu d’un album de combat. Une voix rassurante tend la main à quelqu’un qui va mal et lui promet d’être toujours là. Le titre veut dire « l’homme qui se noie » et vient d’une pièce que Bono avait commencé à écrire. Steve Wickham y joue du violon.",
   "video": "NV1dLOiyvvk",
   "video_type": "piste",
   "liens": [
    {
     "element": "isaie40",
     "statut": "t",
     "vers": "they shall mount up with wings as eagles; they shall run, and not be weary;",
     "ref": "Isaïe 40, verset 31 (King James, 1611)",
     "trad": "Ils s’envoleront avec des ailes comme les aigles ; ils courront et ne se lasseront pas.",
     "note": "Vers la fin, Bono reprend l’image de ce verset, avec les aigles et la course sans fatigue.",
     "sources": [
      "sfdro",
      "kjv40"
     ]
    }
   ]
  },
  {
   "id": "the-refugee",
   "titre": "The Refugee",
   "album": "war",
   "no": 6,
   "paroles": "Paroles : U2",
   "duree": "3:41",
   "bref": "Rêver de l’Amérique",
   "texte": "Une réfugiée attend un bateau. Son père est parti à la guerre, et sa mère lui a dit qu’un jour, elle vivrait en Amérique.",
   "video": "Bpr_wd0Yw38",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "sfref"
   ]
  },
  {
   "id": "two-hearts-beat-as-one",
   "titre": "Two Hearts Beat as One",
   "album": "war",
   "no": 7,
   "paroles": "Paroles : U2",
   "duree": "4:01",
   "bref": "Une chanson d’amour",
   "texte": "L’une des rares chansons d’amour de l’album. Le clip a été tourné à Paris, devant la basilique du Sacré-Cœur.",
   "video": "8Iaz-wtKYpo",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "w2h",
    "wwar"
   ]
  },
  {
   "id": "red-light",
   "titre": "Red Light",
   "album": "war",
   "no": 8,
   "paroles": "Paroles : U2",
   "duree": "3:47",
   "bref": "Des invitées de passage",
   "texte": "Selon Songfacts, la chanson vient des quartiers de prostitution que le groupe a découverts en tournée, dans des villes comme Amsterdam. On y entend les Coconuts, les choristes de Kid Creole. Elles étaient de passage à Dublin, et U2 les a invitées en studio, avec le trompettiste du groupe.",
   "video": "k3s7HqsM0Zw",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wred"
   ]
  },
  {
   "id": "surrender",
   "titre": "Surrender",
   "album": "war",
   "no": 9,
   "paroles": "Paroles : U2",
   "duree": "5:34",
   "bref": "Lâcher prise",
   "texte": "Dans une grande ville pleine de lumières, une femme, Sadie, essaie d’être une bonne épouse et une bonne mère. Elle ne trouve plus de sens à cette vie, alors elle lâche tout et se retrouve à la rue. Le titre veut dire « se rendre ». On y entend encore les Coconuts dans les chœurs.",
   "video": "UyugbMf_Qls",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wwar"
   ]
  },
  {
   "id": "40",
   "titre": "40",
   "album": "war",
   "no": 10,
   "paroles": "Paroles : Bono, d’après le psaume 40",
   "duree": "2:38",
   "bref": "Un psaume pour finir",
   "texte": "Il restait une quarantaine de minutes de studio et il manquait une chanson. Le groupe voulait quelque chose de spirituel, pour équilibrer un album très politique.",
   "video": "rt0TTa9R09k",
   "video_type": "video",
   "liens": [
    {
     "element": "psaume40",
     "statut": "g",
     "vers": "He brought me up also out of an horrible pit, out of the miry clay,\nand set my feet upon a rock,",
     "ref": "Psaume 40, verset 2 (King James, 1611)",
     "trad": "Il m’a tiré d’une fosse horrible, de l’argile boueuse, et a posé mes pieds sur un rocher.",
     "note": "Bono raconte que le groupe s’est tourné vers les psaumes et a choisi le 40, d’où le titre. Le refrain, lui, vient du psaume 6.",
     "sources": [
      "pbs",
      "u2i",
      "w40"
     ],
     "exact": 1
    }
   ]
  },
  {
   "id": "woman-is",
   "titre": "Woman Is the N****r of the World",
   "album": "nyc",
   "no": 1,
   "paroles": "Paroles : John Lennon et Yoko Ono",
   "duree": "5:19",
   "bref": "Les femmes, opprimées partout",
   "texte": "La phrase est de Yoko Ono, en 1968. Elle veut dire que les femmes sont opprimées partout, même chez les opprimés. Le titre contient une insulte raciste très violente, masquée ici comme sur YouTube. Lennon et Ono disaient l’employer pour dénoncer, mais elle a choqué et beaucoup de radios ont refusé de passer la chanson.",
   "video": "j5RuCEhHcG4",
   "video_type": "piste",
   "liens": [
    {
     "element": "connolly",
     "statut": "s",
     "note": "À la télévision, en 1972, Lennon a cité Connolly pour expliquer la chanson : la femme est « l’esclave des esclaves ».",
     "sources": [
      "wwom"
     ]
    }
   ],
   "recherche": "John Lennon Woman Is the World 1972"
  },
  {
   "id": "sisters-o-sisters",
   "titre": "Sisters, O Sisters",
   "album": "nyc",
   "no": 2,
   "paroles": "Paroles : Yoko Ono",
   "duree": "3:50",
   "bref": "Un appel aux femmes",
   "texte": "Yoko Ono invite les femmes à se servir de leur force pour bâtir un monde meilleur. Lennon voulait en faire un reggae, mais raconte que les musiciens new-yorkais ne connaissaient pas ce style.",
   "video": "lAOWhoNwAHU",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wsis"
   ]
  },
  {
   "id": "attica-state",
   "titre": "Attica State",
   "album": "nyc",
   "no": 3,
   "paroles": "Paroles : John Lennon et Yoko Ono",
   "duree": "2:57",
   "bref": "Une prison en colère",
   "texte": "Née le jour des 31 ans de Lennon, quelques semaines après les faits, pendant une fête où tout le monde chantait. Le texte prend le parti des prisonniers tout en pleurant tous les morts.",
   "video": "h_vFMU8HiZc",
   "video_type": "piste",
   "liens": [
    {
     "element": "attica",
     "statut": "n",
     "note": "Le titre et les paroles nomment la prison. Lennon l’a chantée à un concert pour les familles des victimes, en décembre 1971.",
     "sources": [
      "watt"
     ]
    }
   ]
  },
  {
   "id": "born-in-a-prison",
   "titre": "Born in a Prison",
   "album": "nyc",
   "no": 4,
   "paroles": "Paroles : Yoko Ono",
   "duree": "4:08",
   "bref": "La société comme prison",
   "texte": "Ici, la prison est une image. Yoko Ono s’en prend à l’école et à une société dont les règles nous enferment dès la naissance.",
   "video": "ABpkoWzwXSA",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wbor"
   ]
  },
  {
   "id": "new-york-city",
   "titre": "New York City",
   "album": "nyc",
   "no": 5,
   "paroles": "Paroles : John Lennon",
   "duree": "4:35",
   "bref": "Le journal d’un nouveau New-Yorkais",
   "texte": "Lennon raconte son arrivée à New York : ses rencontres, ses concerts et les efforts du gouvernement américain pour l’expulser.",
   "video": "GlwuwEx2zLA",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wnyq"
   ]
  },
  {
   "id": "sunday-bloody-sunday-lennon",
   "titre": "Sunday Bloody Sunday",
   "album": "nyc",
   "no": 6,
   "paroles": "Paroles : John Lennon et Yoko Ono",
   "duree": "5:04",
   "bref": "La colère, tout de suite",
   "texte": "Onze ans avant U2, le même titre et un tout autre ton. Lennon prend parti pour les républicains irlandais, le courant le plus radical des partisans d’une Irlande réunie, dans des mots très durs qui lui ont valu de vives critiques. Le couple a cédé ses redevances sur la chanson au mouvement pour les droits civiques.",
   "video": "uftIGkxe4Ys",
   "video_type": "piste",
   "liens": [
    {
     "element": "fusillade",
     "statut": "g",
     "note": "Lennon a expliqué qu’il avait appris à New York la mort de treize personnes en Irlande et qu’il avait réagi aussitôt, en chanson.",
     "sources": [
      "jl",
      "wjl"
     ]
    }
   ]
  },
  {
   "id": "the-luck-of-the-irish",
   "titre": "The Luck of the Irish",
   "album": "nyc",
   "no": 7,
   "paroles": "Paroles : John Lennon et Yoko Ono",
   "duree": "3:00",
   "bref": "Une chance bien ironique",
   "texte": "« La chance des Irlandais » est une expression courante en anglais. Lennon la retourne : sur un air doux, il décrit des siècles de souffrance sous la domination britannique. La chanson a été écrite fin 1971, avant le Bloody Sunday de Derry.",
   "video": "p4cPoaXRRrg",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wluc"
   ]
  },
  {
   "id": "john-sinclair",
   "titre": "John Sinclair",
   "album": "nyc",
   "no": 8,
   "paroles": "Paroles : John Lennon",
   "duree": "3:32",
   "bref": "Dix ans pour deux joints",
   "texte": "John Sinclair est condamné à dix ans de prison pour deux joints de cannabis. Lennon trouve cela injuste et écrit cette chanson pour le faire libérer. Il la chante dans un grand concert de soutien, en décembre 1971. Trois jours plus tard, Sinclair sort de prison.",
   "video": "Qx1og_HqyBk",
   "video_type": "piste",
   "liens": [
    {
     "element": "sinclair",
     "statut": "n",
     "note": "Lennon raconte l’affaire et réclame sa libération. Il l’a chantée à un grand concert de soutien, le 10 décembre 1971, à Ann Arbor, dans le Michigan.",
     "sources": [
      "wsin",
      "jl"
     ]
    }
   ]
  },
  {
   "id": "angela",
   "titre": "Angela",
   "album": "nyc",
   "no": 9,
   "paroles": "Paroles : John Lennon et Yoko Ono",
   "duree": "4:10",
   "bref": "Une lettre à une prisonnière",
   "texte": "Lennon et Ono s’adressent à une militante emprisonnée pour lui dire qu’elle n’est pas seule.",
   "video": "MBpcm-DtN0Q",
   "video_type": "piste",
   "liens": [
    {
     "element": "davis",
     "statut": "n",
     "note": "La chanson porte son prénom et a été écrite pour la soutenir. Quand l’album sort, en juin 1972, elle vient d’être acquittée. Sa photo apparaît aussi sur la pochette.",
     "sources": [
      "wdav",
      "jl"
     ]
    }
   ]
  },
  {
   "id": "were-all-water",
   "titre": "We’re All Water",
   "album": "nyc",
   "no": 10,
   "paroles": "Paroles : Yoko Ono",
   "duree": "7:15",
   "bref": "Tous pareils, au fond",
   "texte": "Yoko Ono s’amuse à rapprocher des gens que tout oppose, comme le président américain Nixon et le dirigeant chinois Mao. Déshabillés, dit-elle, ils ne seraient pas si différents.",
   "video": "ckCVBPf3-DQ",
   "video_type": "piste",
   "liens": [
    {
     "element": "watertalk",
     "statut": "t",
     "note": "La chanson reprend une partie de ce poème et son idée centrale.",
     "sources": [
      "wwat"
     ]
    }
   ]
  },
  {
   "id": "give-ireland-back",
   "titre": "Give Ireland Back to the Irish",
   "album": "ireland",
   "no": 1,
   "paroles": "Paroles : Paul et Linda McCartney",
   "duree": "3:42",
   "bref": "Interdite d’antenne",
   "texte": "Le tout premier single de Wings, sorti le 25 février 1972, moins d’un mois après le Bloody Sunday de Derry. McCartney, qui a des racines irlandaises par sa mère, demande au Royaume-Uni de quitter l’Irlande du Nord. Il raconte que le patron d’EMI, sa maison de disques, a d’abord refusé de la sortir et qu’il a insisté. La BBC l’a ensuite interdite d’antenne.",
   "video": "f8Ev442p04Q",
   "video_type": "piste",
   "liens": [
    {
     "element": "fusillade",
     "statut": "g",
     "note": "McCartney dit l’avoir écrite sous le choc, à un moment où, pour la première fois, les gens remettaient en question ce que les Britanniques faisaient en Irlande.",
     "sources": [
      "fo",
      "pmp"
     ]
    }
   ]
  },
  {
   "id": "moonchild",
   "titre": "Moonchild",
   "album": "seventhson",
   "no": 1,
   "paroles": "Paroles : Smith et Dickinson",
   "duree": "5:41",
   "bref": "Une voix venue de l’enfer",
   "texte": "L’album s’ouvre sur une menace : une voix diabolique s’adresse à une mère et veut s’emparer de son fils.",
   "video": "kvh-aU7KCFY",
   "video_type": "piste",
   "liens": [
    {
     "element": "moonchild",
     "statut": "t",
     "note": "La chanson porte le même titre que le roman. Selon le magazine Metal Hammer, elle s’en inspire librement.",
     "sources": [
      "wss7",
      "wmoo"
     ]
    }
   ]
  },
  {
   "id": "infinite-dreams",
   "titre": "Infinite Dreams",
   "album": "seventhson",
   "no": 2,
   "paroles": "Paroles : Steve Harris",
   "duree": "6:10",
   "bref": "La peur de s’endormir",
   "texte": "Un homme fait des rêves si troublants qu’il craint de ne plus se réveiller. Il supplie une personne qui parle aux esprits de lui en donner le sens. Steve Harris dit que lui-même fait des cauchemars quand il écrit un album.",
   "video": "HAGdPQPD7p8",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "winf"
   ]
  },
  {
   "id": "can-i-play-with-madness",
   "titre": "Can I Play with Madness",
   "album": "seventhson",
   "no": 3,
   "paroles": "Paroles : Smith, Dickinson et Harris",
   "duree": "3:38",
   "bref": "Un prophète peu commode",
   "texte": "Un jeune homme hanté par des visions consulte un vieux prophète et sa boule de cristal, mais refuse d’écouter sa réponse. Dans le clip, le professeur est joué par Graham Chapman, des Monty Python.",
   "video": "Kvqr366Op3k",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "wcip"
   ]
  },
  {
   "id": "the-evil-that-men-do",
   "titre": "The Evil That Men Do",
   "album": "seventhson",
   "no": 4,
   "paroles": "Paroles : Smith, Dickinson et Harris",
   "duree": "4:34",
   "bref": "Un titre signé Shakespeare",
   "texte": "Un homme aime une jeune femme, d’un amour dangereux qu’il compare à une lame de rasoir. Il est prêt à donner sa vie pour elle. Il semble ensuite parler depuis la mort : il lui demande de ne pas le pleurer. Seul le titre vient de Shakespeare.",
   "video": "M6JpxDebokM",
   "video_type": "clip",
   "liens": [
    {
     "element": "marcantoine",
     "statut": "t",
     "vers": "The evil that men do lives after them;\nThe good is oft interred with their bones;",
     "ref": "Marc Antoine, acte 3, scène 2, v. 84-85",
     "trad": "Le mal que font les hommes leur survit ; le bien est souvent enterré avec leurs os.",
     "note": "Le titre reprend mot pour mot le début du vers. Bruce Dickinson, coauteur des paroles, cite parfois ce passage sur scène avant de la chanter, en inversant les deux parties.",
     "sources": [
      "wev",
      "txc"
     ]
    }
   ]
  },
  {
   "id": "seventh-son",
   "titre": "Seventh Son of a Seventh Son",
   "album": "seventhson",
   "no": 5,
   "paroles": "Paroles : Steve Harris",
   "duree": "9:55",
   "bref": "La naissance de l’élu",
   "texte": "Le cœur de l’album : l’enfant annoncé naît enfin, et le bien et le mal veulent chacun l’avoir de leur côté.",
   "video": "ZjphaXXEU9o",
   "video_type": "piste",
   "liens": [
    {
     "element": "septiemefils",
     "statut": "s",
     "note": "Steve Harris raconte qu’il cherchait un titre pour le septième album du groupe quand il a lu cette histoire. L’idée a ensuite gagné tout le disque.",
     "sources": [
      "wss7"
     ]
    }
   ]
  },
  {
   "id": "the-prophecy",
   "titre": "The Prophecy",
   "album": "seventhson",
   "no": 6,
   "paroles": "Paroles : Murray et Harris",
   "duree": "5:06",
   "bref": "Personne ne le croit",
   "texte": "Le septième fils prévoit un malheur et prévient les gens. Personne ne l’écoute, puis on l’accuse.",
   "video": "xwmB_bIJUHw",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "mkpro"
   ]
  },
  {
   "id": "the-clairvoyant",
   "titre": "The Clairvoyant",
   "album": "seventhson",
   "no": 7,
   "paroles": "Paroles : Steve Harris",
   "duree": "4:27",
   "bref": "Voir l’avenir, sauf sa mort",
   "texte": "La première chanson écrite pour l’album. Steve Harris imagine que le septième fils a aussi le don de voir l’avenir. Il sent ses pouvoirs grandir et craint de ne plus les maîtriser. Il voit l’avenir, mais pas sa propre fin.",
   "video": "s5Q_rbs9ul8",
   "video_type": "video",
   "liens": [
    {
     "element": "stokes",
     "statut": "s",
     "note": "Steve Harris l’a écrite après la mort de Doris Stokes. Il s’est demandé si une vraie voyante aurait pu prévoir sa propre fin.",
     "sources": [
      "sfcl",
      "wss7"
     ]
    }
   ]
  },
  {
   "id": "only-the-good-die-young",
   "titre": "Only the Good Die Young",
   "album": "seventhson",
   "no": 8,
   "paroles": "Paroles : Harris et Dickinson",
   "duree": "4:43",
   "bref": "La boucle est bouclée",
   "texte": "La fin de l’histoire. Une voix se moque des prophètes, des évêques et des miracles, et se demande ce qu’est vraiment la mort. Le titre est un proverbe anglais : « Seuls les bons meurent jeunes. » Les méchants, eux, semblent vivre toujours. L’album se referme sur le court passage à la guitare acoustique qui l’avait ouvert.",
   "video": "9oGV86YXTfU",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wss7"
   ]
  },
  {
   "id": "tom-sawyer",
   "titre": "Tom Sawyer",
   "album": "moving",
   "no": 1,
   "paroles": "Paroles : Neil Peart et Pye Dubois",
   "duree": "4:34",
   "bref": "Un rebelle d’aujourd’hui",
   "texte": "Pye Dubois, parolier du groupe Max Webster, apporte le portrait d’un rebelle moderne. Neil Peart y ajoute ses propres thèmes : l’enfant et l’homme en lui, et l’écart entre ce qu’on est et ce que les autres voient.",
   "video": "auLBLk4ibAk",
   "video_type": "video",
   "liens": [
    {
     "element": "tomsawyer",
     "statut": "n",
     "note": "Le titre est le nom du héros de Mark Twain. La chanson ne raconte pas le roman : elle imagine un esprit libre du même genre, à notre époque.",
     "sources": [
      "sfts"
     ]
    }
   ]
  },
  {
   "id": "red-barchetta",
   "titre": "Red Barchetta",
   "album": "moving",
   "no": 2,
   "paroles": "Paroles : Neil Peart",
   "duree": "6:11",
   "bref": "Un crime chaque dimanche",
   "texte": "Dans un futur où les voitures d’autrefois sont interdites, un jeune homme conduit en cachette celle que son oncle a gardée. Deux véhicules le prennent en chasse.",
   "video": "_LXKZq0fYDw",
   "video_type": "video",
   "liens": [
    {
     "element": "nicemorning",
     "statut": "s",
     "note": "Le livret de l’album dit que la chanson s’inspire de cette nouvelle. Neil Peart, qui signe les paroles, a remplacé la petite MG par une Ferrari. Il a cherché l’auteur en vain ; les deux hommes ne se sont rencontrés qu’en 2007.",
     "sources": [
      "wrb",
      "nmd",
      "wmp"
     ]
    }
   ]
  },
  {
   "id": "yyz",
   "titre": "YYZ",
   "album": "moving",
   "no": 3,
   "paroles": "Instrumental",
   "duree": "4:26",
   "bref": "Trois lettres en morse",
   "texte": "Un instrumental composé par Geddy Lee et Neil Peart. Le groupe l’a pensé autour de l’aéroport, un lieu de départs, de retours et de retrouvailles.",
   "video": "ftVTWDrtrlc",
   "video_type": "video",
   "liens": [
    {
     "element": "yyz",
     "statut": "s",
     "note": "Peart l’explique lui-même : le titre est le code de l’aéroport de Toronto, et l’introduction joue ces trois lettres en morse.",
     "sources": [
      "pmd",
      "wyyz"
     ]
    }
   ],
   "no_paroles": 1
  },
  {
   "id": "limelight",
   "titre": "Limelight",
   "album": "moving",
   "no": 4,
   "paroles": "Paroles : Neil Peart",
   "duree": "4:20",
   "bref": "Le malaise d’être célèbre",
   "texte": "Neil Peart, qui se décrit comme introverti, y explique sa gêne face à la célébrité et aux inconnus qui croient le connaître.",
   "video": "ZiRuj2_czzw",
   "video_type": "clip",
   "liens": [
    {
     "element": "jaques",
     "statut": "t",
     "vers": "All the world's a stage,\nAnd all the men and women merely players:",
     "ref": "Jaques, acte 2, scène 7, v. 142-143",
     "trad": "Le monde entier est une scène, et tous, hommes et femmes, n’y sont que des acteurs.",
     "note": "La chanson paraphrase ces deux vers. Rush avait déjà intitulé un album en concert « All the World’s a Stage », en 1976.",
     "sources": [
      "pea",
      "sfl",
      "txa"
     ]
    }
   ]
  },
  {
   "id": "the-camera-eye",
   "titre": "The Camera Eye",
   "album": "moving",
   "no": 5,
   "paroles": "Paroles : Neil Peart",
   "duree": "11:00",
   "bref": "New York, puis Londres",
   "texte": "Une longue chanson en deux parties, une pour New York et une pour Londres. Peart l’a écrite après s’être promené dans les deux villes.",
   "video": "9o4AQe4BJr0",
   "video_type": "video",
   "liens": [
    {
     "element": "usa",
     "statut": "t",
     "note": "Le titre est celui des passages « The Camera Eye » de la trilogie de Dos Passos, un écrivain que Peart admirait.",
     "sources": [
      "wmp",
      "wusa"
     ]
    },
    {
     "element": "cksupe",
     "statut": "k",
     "ok": "On l’entend dans la chanson",
     "note": "Les bruits de ville du début viennent de ce film. C’est l’agitation de Metropolis, la ville de Superman.",
     "sources": [
      "ckmov"
     ]
    }
   ]
  },
  {
   "id": "witch-hunt",
   "titre": "Witch Hunt",
   "album": "moving",
   "no": 6,
   "paroles": "Paroles : Neil Peart",
   "duree": "4:45",
   "bref": "La peur de l’autre",
   "texte": "Une foule en colère s’en prend aux étrangers, aux livres et aux idées. La « chasse aux sorcières » est ici une image de l’intolérance. Les cris du début sont ceux du groupe, enregistrés dehors en plein hiver. Le morceau appartient à une série de chansons sur la peur.",
   "video": "wavKzXX-Vek",
   "video_type": "video",
   "liens": [],
   "sources": [
    "wwh",
    "sfwh"
   ]
  },
  {
   "id": "vital-signs",
   "titre": "Vital Signs",
   "album": "moving",
   "no": 7,
   "paroles": "Paroles : Neil Peart",
   "duree": "4:38",
   "bref": "L’humain et la machine",
   "texte": "Peart s’amuse avec le vocabulaire de l’électronique et des ordinateurs, qui lui semble souvent décrire aussi les humains.",
   "video": "Yh5RSv52g6U",
   "video_type": "video",
   "liens": [],
   "sources": [
    "sfvs"
   ]
  },
  {
   "id": "tunnel-of-love",
   "titre": "Tunnel of Love",
   "album": "movies",
   "no": 1,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "8:12",
   "bref": "Un amour de fête foraine",
   "texte": "Un homme rencontre une femme à la fête foraine. Elle s’en va, il la laisse partir, puis il la cherche partout. Knopfler y glisse ses souvenirs d’enfance.",
   "video": "gAirINwjaxE",
   "video_type": "clip",
   "liens": [
    {
     "element": "carousel",
     "statut": "s",
     "note": "Le morceau s’ouvre sur un extrait de cette valse, « The Carousel Waltz ». Les auteurs du spectacle, Rodgers et Hammerstein, sont crédités.",
     "sources": [
      "wtol",
      "sftol"
     ]
    },
    {
     "element": "spanishcity",
     "statut": "n",
     "note": "Knopfler nomme le lieu dans les paroles.",
     "sources": [
      "wtol",
      "sftol"
     ]
    }
   ]
  },
  {
   "id": "romeo-and-juliet",
   "titre": "Romeo and Juliet",
   "album": "movies",
   "no": 2,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:01",
   "bref": "Juliette est partie",
   "texte": "Ici, personne ne meurt : Juliette semble avoir connu le succès et a quitté Roméo, qui ne s’en remet pas. Selon plusieurs sources, Knopfler l’a écrite après sa rupture avec la chanteuse Holly Vincent.",
   "video": "rC95MEenIxA",
   "video_type": "clip",
   "liens": [
    {
     "element": "amants",
     "statut": "t",
     "note": "Le titre et les deux personnages viennent de la pièce, mais transportés dans un quartier d’aujourd’hui, avec une rupture à la place de la tragédie.",
     "sources": [
      "wrj",
      "sfr",
      "txr"
     ]
    },
    {
     "element": "wss",
     "statut": "t",
     "note": "La chanson reprend aussi des mots de « Somewhere », une chanson du spectacle qui rêve d’un endroit où s’aimer en paix.",
     "sources": [
      "wrj"
     ]
    }
   ]
  },
  {
   "id": "skateaway",
   "titre": "Skateaway",
   "album": "movies",
   "no": 3,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "6:37",
   "bref": "La fille aux patins",
   "texte": "Une jeune femme file en patins à roulettes au milieu des voitures, une station de rock dans les oreilles. Elle agace les taxis, mais beaucoup de gens l’admirent. On y entend les mots du titre de l’album, « making movies », qui veut dire « faire des films ». Ils viennent d’une chanson jamais sortie, qui portait ce nom.",
   "video": "vcwl-Q7pAtY",
   "video_type": "clip",
   "liens": [],
   "sources": [
    "sfsk"
   ]
  },
  {
   "id": "expresso-love",
   "titre": "Expresso Love",
   "album": "movies",
   "no": 4,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "5:12",
   "bref": "Un amour bien serré",
   "texte": "Une chanson d’amour nerveuse. Au passage, Knopfler y cite « Wild West End », une chanson du premier album du groupe.",
   "video": "0_RLLNRWur4",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "wexp"
   ]
  },
  {
   "id": "hand-in-hand",
   "titre": "Hand in Hand",
   "album": "movies",
   "no": 5,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:48",
   "bref": "Une ballade au piano",
   "texte": "Une chanson lente, portée par le piano. Un homme repense à une histoire d’amour qui s’est terminée. Il regrette d’avoir été dur, et il se demande pourquoi ils ne marchent plus main dans la main. Mark Knopfler dit que c’est une des rares chansons où il parle vraiment de lui.",
   "video": "7N1a9W5D_EI",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "hcr"
   ]
  },
  {
   "id": "solid-rock",
   "titre": "Solid Rock",
   "album": "movies",
   "no": 6,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "3:26",
   "bref": "Du solide",
   "texte": "Un rock rapide. Un homme reconnaît qu’il a bâti un château de sable et qu’il ne pouvait pas durer. Il en a assez des illusions et veut vivre sur du solide. Le groupe l’a souvent joué en concert.",
   "video": "67bIRyqCcrM",
   "video_type": "piste",
   "liens": [],
   "sources": [
    "hcr"
   ]
  },
  {
   "id": "les-boys",
   "titre": "Les Boys",
   "album": "movies",
   "no": 7,
   "paroles": "Paroles : Mark Knopfler",
   "duree": "4:09",
   "bref": "Un soir au cabaret",
   "texte": "Le portrait ironique d’une troupe de cabaret gay, dans une boîte de nuit de Munich, en Allemagne. Selon un spectateur, Mark Knopfler racontait en concert que c’était une histoire vraie : après un spectacle, le groupe cherchait à manger et est tombé sur leur numéro, dans la discothèque de l’hôtel.",
   "video": "eJqAwJCsKA0",
   "video_type": "piste",
   "liens": [
    {
     "element": "ckgene",
     "statut": "n",
     "note": "La chanson dit que les artistes rêvent de lui.",
     "sources": [
      "ckboy",
      "ckgen"
     ]
    }
   ],
   "sources": [
    "hcr",
    "gay"
   ]
  }
 ],
 "sources": {
  "bl": {
   "court": "le parolier",
   "titre": "Commentaires du groupe, morceau par morceau (Angra France French Blog, août 2010)",
   "url": "https://angrafrancefrenchblog.blogspot.com/2010/08/",
   "album": "aqua"
  },
  "bm": {
   "court": "Blabbermouth",
   "titre": "Rafael Bittencourt sur le concept (Blabbermouth, 2010)",
   "url": "https://blabbermouth.net/news/angra-more-aqua-details-revealed",
   "album": "aqua"
  },
  "sot": {
   "court": "Sea of Tranquility",
   "titre": "Entrevue de Felipe Andreoli (Sea of Tranquility, 2010)",
   "url": "https://www.seaoftranquility.org/article.php?sid=1683",
   "album": "aqua"
  },
  "fa": {
   "court": "Faria (2016)",
   "titre": "Fabio Coura de Faria, Shakespeare Meets Rock, mémoire de maîtrise, UFSC, 2016",
   "url": "https://repositorio.ufsc.br/handle/123456789/174689?show=full",
   "album": "aqua"
  },
  "me": {
   "court": "de Melo (2025)",
   "titre": "Tiago de Melo, article sur Ariel et Caliban dans Aqua, Em Tese, vol. 31, no 1, 2025, p. 83-100",
   "url": "https://periodicos.ufmg.br/index.php/emt/article/view/61780/52097",
   "album": "aqua"
  },
  "gm": {
   "court": "Galeria Musical",
   "titre": "Critique de Galeria Musical (Brésil)",
   "url": "http://www.galeriamusical.com.br/resenhas.php?url=225-angra-aqua",
   "album": "aqua"
  },
  "mk": {
   "court": "paroles",
   "titre": "Transcription des paroles (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-album/Angra-Aqua-28323",
   "album": "aqua"
  },
  "tx": {
   "court": "la pièce",
   "titre": "The Tempest, texte intégral (édition en ligne du MIT, dont la numérotation des vers est suivie ici)",
   "url": "http://shakespeare.mit.edu/tempest/full.html",
   "album": "aqua"
  },
  "wbs": {
   "court": "Wikipédia",
   "titre": "Bloody Sunday (1972), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Bloody_Sunday_(Northern_Ireland_1972)",
   "album": ""
  },
  "u2i": {
   "court": "entrevues de Bono (1983-1999)",
   "titre": "Entrevues de Bono et de The Edge, réunies par U2 Interference (site de fans)",
   "url": "https://www.u2interference.com/threads/i-heart-the-album-war.196681/",
   "album": "war"
  },
  "pbs": {
   "court": "Bono (1999)",
   "titre": "Bono, introduction aux Psaumes, 1999 (extrait, PBS)",
   "url": "https://www.pbs.org/wnet/religionandethics/2002/03/01/web-exclusive-bono/18979",
   "album": "war"
  },
  "w40": {
   "court": "Wikipédia",
   "titre": "40, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/40_(U2_song)",
   "album": "war"
  },
  "jl": {
   "court": "site officiel de John Lennon",
   "titre": "Some Time in New York City, site officiel de John Lennon",
   "url": "https://www.johnlennon.com/music/albums/sometime-in-new-york-city-2/",
   "album": "nyc"
  },
  "wjl": {
   "court": "Wikipédia",
   "titre": "Sunday Bloody Sunday (Lennon et Ono), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Sunday_Bloody_Sunday_(John_Lennon_and_Yoko_Ono_song)",
   "album": "nyc"
  },
  "fo": {
   "court": "Paul McCartney, cité par Far Out",
   "titre": "Paul McCartney, cité par Far Out Magazine",
   "url": "https://faroutmagazine.co.uk/paul-mccartney-song-support-for-northern-ireland/",
   "album": "ireland"
  },
  "pmp": {
   "court": "The Paul McCartney Project",
   "titre": "The Paul McCartney Project",
   "url": "https://www.the-paulmccartney-project.com/song/give-ireland-back-to-the-irish/",
   "album": "ireland"
  },
  "wev": {
   "court": "Wikipédia",
   "titre": "The Evil That Men Do, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Evil_That_Men_Do_(song)",
   "album": "seventhson"
  },
  "txc": {
   "court": "la pièce",
   "titre": "Julius Caesar, texte intégral (MIT)",
   "url": "http://shakespeare.mit.edu/julius_caesar/full.html",
   "album": "seventhson"
  },
  "sfl": {
   "court": "Songfacts",
   "titre": "Limelight, Songfacts",
   "url": "https://www.songfacts.com/facts/rush/limelight",
   "album": "moving"
  },
  "txa": {
   "court": "la pièce",
   "titre": "As You Like It, texte intégral (MIT)",
   "url": "http://shakespeare.mit.edu/asyoulikeit/full.html",
   "album": "moving"
  },
  "wrj": {
   "court": "Wikipédia",
   "titre": "Romeo and Juliet (Dire Straits), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Romeo_and_Juliet_(Dire_Straits_song)",
   "album": "movies"
  },
  "sfr": {
   "court": "Songfacts",
   "titre": "Romeo and Juliet, Songfacts",
   "url": "https://www.songfacts.com/facts/dire-straits/romeo-and-juliet",
   "album": "movies"
  },
  "txr": {
   "court": "la pièce",
   "titre": "Romeo and Juliet, texte intégral (MIT)",
   "url": "http://shakespeare.mit.edu/romeo_juliet/full.html",
   "album": "movies"
  },
  "sav": {
   "court": "Enquête Saville (2010)",
   "titre": "Principal Conclusions and Overall Assessment of the Bloody Sunday Inquiry, 2010",
   "url": "https://www.gov.uk/government/news/pm-statement-on-saville-inquiry",
   "album": ""
  },
  "jud": {
   "court": "Tribunal de Belfast (2025)",
   "titre": "Résumé du jugement R v Soldier F, 23 octobre 2025",
   "url": "https://www.judiciaryni.uk/files/judiciaryni/2025-10/Summary%20of%20judgment%20-%20R%20v%20Soldier%20F%20%28Crown%20Court%29%20-%20231025_0.pdf",
   "album": ""
  },
  "sv2": {
   "court": "Enquête Saville, vol. II",
   "titre": "Report of the Bloody Sunday Inquiry, volume II, paragraphe 18.7",
   "url": "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/279136/0029_ii.pdf",
   "album": ""
  },
  "cain": {
   "court": "CAIN, Université d’Ulster",
   "titre": "CAIN : liste des morts et des blessés",
   "url": "https://cain.ulster.ac.uk/events/bsunday/deadinj.htm",
   "album": ""
  },
  "pea": {
   "court": "Neil Peart, cité par Far Out",
   "titre": "Neil Peart, cité par Far Out Magazine",
   "url": "https://faroutmagazine.co.uk/neil-peart-explains-his-introverted-nature-through-rush-song-limelight/",
   "album": "moving"
  },
  "cr": {
   "court": "crédits",
   "titre": "Crédits des paroles : Aqua, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Aqua_(Angra_album)",
   "album": "aqua"
  },
  "wwar": {
   "court": "Wikipédia (War)",
   "titre": "War, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/War_(U2_album)",
   "album": "war"
  },
  "wsec": {
   "court": "Wikipédia (Seconds)",
   "titre": "Seconds, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Seconds_(song)",
   "album": "war"
  },
  "sfsec": {
   "court": "Songfacts (Seconds)",
   "titre": "Seconds, Songfacts",
   "url": "https://www.songfacts.com/facts/u2/seconds",
   "album": "war"
  },
  "wnyd": {
   "court": "Wikipédia (New Year’s Day)",
   "titre": "New Year’s Day, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/New_Year%27s_Day_(U2_song)",
   "album": "war"
  },
  "sfnyd": {
   "court": "Songfacts (New Year’s Day)",
   "titre": "New Year’s Day, Songfacts",
   "url": "https://www.songfacts.com/facts/u2/new-years-day",
   "album": "war"
  },
  "sfdro": {
   "court": "Songfacts (Drowning Man)",
   "titre": "Drowning Man, Songfacts",
   "url": "https://www.songfacts.com/facts/u2/drowning-man",
   "album": "war"
  },
  "kjv40": {
   "court": "Isaïe 40, 31",
   "titre": "Isaïe 40, 31, traduction King James (Bible Gateway)",
   "url": "https://www.biblegateway.com/passage/?search=Isaiah%2040%3A31&version=KJV",
   "album": "war"
  },
  "wred": {
   "court": "Wikipédia (Red Light)",
   "titre": "Red Light, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Red_Light_(U2_song)",
   "album": "war"
  },
  "w2h": {
   "court": "Wikipédia (Two Hearts Beat as One)",
   "titre": "Two Hearts Beat as One, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Two_Hearts_Beat_as_One",
   "album": "war"
  },
  "wmp": {
   "court": "Wikipédia (Moving Pictures)",
   "titre": "Moving Pictures, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Moving_Pictures_(Rush_album)",
   "album": "moving"
  },
  "sfts": {
   "court": "Songfacts (Tom Sawyer)",
   "titre": "Tom Sawyer, Songfacts, avec les mots de Neil Peart",
   "url": "https://www.songfacts.com/facts/rush/tom-sawyer",
   "album": "moving"
  },
  "wrb": {
   "court": "Wikipédia (Red Barchetta)",
   "titre": "Red Barchetta, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Red_Barchetta",
   "album": "moving"
  },
  "wyyz": {
   "court": "Wikipédia (YYZ)",
   "titre": "YYZ, Wikipédia, avec les mots de Neil Peart (en anglais)",
   "url": "https://en.wikipedia.org/wiki/YYZ_(song)",
   "album": "moving"
  },
  "wwal": {
   "court": "Wikipédia (Lech Wałęsa)",
   "titre": "Lech Wałęsa, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lech_Wałęsa",
   "album": "war"
  },
  "sfref": {
   "court": "les paroles, sur Songfacts",
   "titre": "The Refugee, paroles sur Songfacts",
   "url": "https://www.songfacts.com/lyrics/u2/the-refugee",
   "album": "war"
  },
  "mkpro": {
   "court": "les paroles, sur Metal Kingdom",
   "titre": "The Prophecy, paroles sur Metal Kingdom",
   "url": "https://www.metalkingdom.net/lyrics-song/iron-maiden-the-prophecy-9183",
   "album": "seventhson"
  },
  "lou": {
   "court": "Louder",
   "titre": "L’histoire de l’album, Louder (en anglais)",
   "url": "https://www.loudersound.com/bands-artists/iron-maiden-seventh-son-of-a-seventh-son-story-behind-album",
   "album": "seventhson"
  },
  "gay": {
   "court": "Gay in the 80s",
   "titre": "Les Boys, Gay in the 80s (en anglais)",
   "url": "https://www.gayinthe80s.com/2014/02/1980-music-dire-straits-les-boys/",
   "album": "movies"
  },
  "sfrb": {
   "court": "Songfacts (Red Barchetta)",
   "titre": "Red Barchetta, Songfacts",
   "url": "https://www.songfacts.com/facts/rush/red-barchetta",
   "album": "moving"
  },
  "nmd": {
   "court": "la nouvelle de Foster",
   "titre": "A Nice Morning Drive, Richard Foster, Road & Track, 1973",
   "url": "https://pwrwindows.2112.net/transcripts/19731100roadandtrack.htm",
   "album": "moving"
  },
  "pmd": {
   "court": "Neil Peart, Modern Drummer",
   "titre": "Neil Peart sur l’enregistrement de Moving Pictures, Modern Drummer, 1982-1983",
   "url": "https://www.2112.net/powerwindows/transcripts/19821200moderndrummer.htm",
   "album": "moving"
  },
  "wwh": {
   "court": "Wikipédia (Witch Hunt)",
   "titre": "Witch Hunt, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Witch_Hunt_(song)",
   "album": "moving"
  },
  "sfwh": {
   "court": "Songfacts (Witch Hunt)",
   "titre": "Witch Hunt, Songfacts",
   "url": "https://www.songfacts.com/facts/rush/witch-hunt",
   "album": "moving"
  },
  "sfvs": {
   "court": "Songfacts (Vital Signs)",
   "titre": "Vital Signs, Songfacts, avec les mots de Neil Peart",
   "url": "https://www.songfacts.com/facts/rush/vital-signs",
   "album": "moving"
  },
  "wusa": {
   "court": "Wikipédia (trilogie U.S.A.)",
   "titre": "U.S.A. (trilogie), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/U.S.A._(trilogie)",
   "album": "moving"
  },
  "wss7": {
   "court": "Wikipédia (l’album)",
   "titre": "Seventh Son of a Seventh Son, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Seventh_Son_of_a_Seventh_Son",
   "album": "seventhson"
  },
  "winf": {
   "court": "Wikipédia (Infinite Dreams)",
   "titre": "Infinite Dreams, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Infinite_Dreams",
   "album": "seventhson"
  },
  "wcip": {
   "court": "Wikipédia (Can I Play with Madness)",
   "titre": "Can I Play with Madness, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Can_I_Play_with_Madness",
   "album": "seventhson"
  },
  "sfcl": {
   "court": "Songfacts (The Clairvoyant)",
   "titre": "The Clairvoyant, Songfacts, avec les mots de Steve Harris",
   "url": "https://www.songfacts.com/facts/iron-maiden/the-clairvoyant",
   "album": "seventhson"
  },
  "wmoo": {
   "court": "Wikipédia (Moonchild)",
   "titre": "Moonchild, le roman, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Moonchild_(novel)",
   "album": "seventhson"
  },
  "wtol": {
   "court": "Wikipédia (Tunnel of Love)",
   "titre": "Tunnel of Love, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Tunnel_of_Love_(Dire_Straits_song)",
   "album": "movies"
  },
  "sftol": {
   "court": "Songfacts (Tunnel of Love)",
   "titre": "Tunnel of Love, Songfacts",
   "url": "https://www.songfacts.com/facts/dire-straits/tunnel-of-love",
   "album": "movies"
  },
  "sfsk": {
   "court": "Songfacts (Skateaway)",
   "titre": "Skateaway, Songfacts",
   "url": "https://www.songfacts.com/facts/dire-straits/skateaway",
   "album": "movies"
  },
  "wexp": {
   "court": "Wikipédia (Expresso Love)",
   "titre": "Expresso Love, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Expresso_Love",
   "album": "movies"
  },
  "hcr": {
   "court": "Holy Church of Rock",
   "titre": "Making Movies, titre par titre, Holy Church of Rock",
   "url": "https://holychurchofrock.org/bands/dire-straits/making-movies/",
   "album": "movies"
  },
  "wspc": {
   "court": "Wikipédia (Spanish City)",
   "titre": "Spanish City, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Spanish_City",
   "album": "movies"
  },
  "wnyc": {
   "court": "Wikipédia (l’album)",
   "titre": "Some Time in New York City, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Some_Time_in_New_York_City",
   "album": "nyc"
  },
  "wwom": {
   "court": "Wikipédia (la chanson)",
   "titre": "Woman Is the N****r of the World, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Woman_Is_the_Nigger_of_the_World",
   "album": "nyc"
  },
  "wsis": {
   "court": "Wikipédia (Sisters, O Sisters)",
   "titre": "Sisters, O Sisters, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Sisters,_O_Sisters",
   "album": "nyc"
  },
  "watt": {
   "court": "Wikipédia (Attica State)",
   "titre": "Attica State, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Attica_State_(song)",
   "album": "nyc"
  },
  "wbor": {
   "court": "Wikipédia (Born in a Prison)",
   "titre": "Born in a Prison, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Born_in_a_Prison",
   "album": "nyc"
  },
  "wnyq": {
   "court": "Wikipédia (New York City)",
   "titre": "New York City, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/New_York_City_(John_Lennon_and_Yoko_Ono_song)",
   "album": "nyc"
  },
  "wluc": {
   "court": "Wikipédia (The Luck of the Irish)",
   "titre": "The Luck of the Irish, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Luck_of_the_Irish_(song)",
   "album": "nyc"
  },
  "wsin": {
   "court": "Wikipédia (John Sinclair)",
   "titre": "John Sinclair, la chanson, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/John_Sinclair_(song)",
   "album": "nyc"
  },
  "wdav": {
   "court": "Wikipédia (Angela Davis)",
   "titre": "Angela Davis, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Angela_Davis",
   "album": "nyc"
  },
  "wwat": {
   "court": "Wikipédia (We’re All Water)",
   "titre": "We’re All Water, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/We%27re_All_Water",
   "album": "nyc"
  },
  "wari": {
   "court": "Wikipédia (en anglais)",
   "titre": "Attica Prison riot, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Attica_Prison_riot",
   "album": ""
  },
  "wjsp": {
   "court": "Wikipédia (en anglais)",
   "titre": "John Sinclair, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/John_Sinclair_(poet)",
   "album": ""
  },
  "wsto": {
   "court": "Wikipédia (en anglais)",
   "titre": "Doris Stokes, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Doris_Stokes",
   "album": ""
  },
  "wsg": {
   "court": "Wikipédia (en anglais)",
   "titre": "Soldier Girls, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Soldier_Girls",
   "album": ""
  },
  "wmlp": {
   "court": "Wikipédia (en anglais)",
   "titre": "Martial law in Poland, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Martial_law_in_Poland",
   "album": ""
  },
  "hlrh": {
   "court": "Bittencourt (2023)",
   "titre": "Rafael Bittencourt raconte Holy Land (Rock Hard Grèce, entrevue de 2023, en grec)",
   "url": "https://rockhard.gr/angra-the-story-behind-holy-land-rafael-bittencourt/",
   "album": "holyland"
  },
  "hlrc": {
   "court": "Matos (2016)",
   "titre": "Andre Matos et Luis Mariutti sur Holy Land (Roadie Crew, 2016, en portugais)",
   "url": "https://roadiecrew.com/angra-especial-holy-land/",
   "album": "holyland"
  },
  "hldc": {
   "court": "crédits du disque",
   "titre": "Crédits du livret, relevés par Discogs",
   "url": "https://www.discogs.com/release/595403-Angra-Holy-Land",
   "album": "holyland"
  },
  "hlwp": {
   "court": "Wikipédia",
   "titre": "Holy Land, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Holy_Land_(album)",
   "album": "holyland"
  },
  "hlmi": {
   "court": "Mariutti",
   "titre": "Luis Mariutti sur Iemanjá dans Carolina IV (Whiplash, 2026, en portugais)",
   "url": "https://whiplash.net/materias/news_664/386074-angra.html",
   "album": "holyland"
  },
  "hlmz": {
   "court": "Mariutti (2016)",
   "titre": "Luis Mariutti sur le titre Z.I.T.O. (Whiplash, 2016, en portugais)",
   "url": "https://whiplash.net/materias/news_788/248038-angra.html",
   "album": "holyland"
  },
  "hlab": {
   "court": "Bittencourt (2022)",
   "titre": "Rafael Bittencourt sur l’autobus Carolina IV (Whiplash, 2022, en portugais)",
   "url": "https://whiplash.net/materias/news_712/347554-angra.html",
   "album": "holyland"
  },
  "hluf": {
   "court": "Bento (2020)",
   "titre": "Suellen Bento, Música, memória e identidade nacional, mémoire de fin d’études, UFSC, 2020",
   "url": "https://repositorio.ufsc.br/handle/123456789/212535",
   "album": "holyland"
  },
  "hlmk": {
   "court": "paroles",
   "titre": "Transcription des paroles (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-nothing-to-say-3594",
   "album": "holyland"
  },
  "hlvg": {
   "court": "paroles",
   "titre": "Transcription des paroles de Carolina IV (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/carolina-iv.html",
   "album": "holyland"
  },
  "hlwd": {
   "court": "Whiplash",
   "titre": "Critique de Holy Land (Whiplash, en portugais)",
   "url": "https://whiplash.net/materias/cds/003328-angra.html",
   "album": "holyland"
  },
  "hlsn": {
   "court": "Whiplash",
   "titre": "L’origine du nom Shaman (Whiplash, en portugais)",
   "url": "https://whiplash.net/materias/curiosidades/250456-shaman.html",
   "album": "holyland"
  },
  "hlrv": {
   "court": "Bittencourt (2018)",
   "titre": "Rafael Bittencourt sur le rêve lié à Z.I.T.O. et à ØMNI (Whiplash, 2018, en portugais)",
   "url": "https://whiplash.net/materias/news_768/280992-angra.html",
   "album": "holyland"
  },
  "hlom": {
   "court": "crédits d’ØMNI",
   "titre": "Crédits d’ØMNI, avec Z.I.T.O. (2018 Version) (Discogs)",
   "url": "https://www.discogs.com/release/11585876-Angra-%C3%98MNI",
   "album": "holyland"
  },
  "hlow": {
   "court": "Wikipédia",
   "titre": "ØMNI, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Omni_(Angra_album)",
   "album": ""
  },
  "hlmtv": {
   "court": "MTV",
   "titre": "MTV Video Music Awards, prix du public international, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/MTV_Video_Music_Award_for_International_Viewer%27s_Choice",
   "album": "holyland"
  },
  "ren1": {
   "court": "Wikipédia",
   "titre": "Renaissance, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Renaissance",
   "album": ""
  },
  "hlsd": {
   "court": "paroles",
   "titre": "Transcription des paroles de Silence and Distance (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-silence-and-distance-3595",
   "album": "holyland"
  },
  "hlsh": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Shaman (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-the-shaman-3598",
   "album": "holyland"
  },
  "hlmb": {
   "court": "paroles",
   "titre": "Transcription des paroles de Make Believe (Letras)",
   "url": "https://www.letras.mus.br/angra/98449/",
   "album": "holyland"
  },
  "hldb": {
   "court": "paroles",
   "titre": "Transcription des paroles de Deep Blue (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-deep-blue-3601",
   "album": "holyland"
  },
  "hlhl": {
   "court": "paroles",
   "titre": "Transcription des paroles de Holy Land (Cifras)",
   "url": "https://www.cifras.com.br/cifra/angra/holy-land",
   "album": "holyland"
  },
  "hllu": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lullaby for Lucifer (eLyrics)",
   "url": "https://www.elyrics.net/read/a/angra-lyrics/lullaby-for-lucifer-lyrics.html",
   "album": "holyland"
  },
  "hlno": {
   "court": "liste des morceaux",
   "titre": "Música Popular do Norte 4, liste des morceaux (Discogs)",
   "url": "https://www.discogs.com/release/3297181-Various-M%C3%BAsica-Popular-Do-Norte-4",
   "album": "holyland"
  },
  "hlhm": {
   "court": "Correio (2025)",
   "titre": "Hermeto Pascoal, le « sorcier » de la musique (Correio, 2025, en portugais)",
   "url": "https://www.correio24horas.com.br/asteriscao/bruxo-genial-hermeto-pascoal-deixa-musica-experimental-orfa-0925",
   "album": "holyland"
  },
  "hlhp": {
   "court": "Jazz Music Archives",
   "titre": "A Música Livre de Hermeto Pascoal (Jazz Music Archives)",
   "url": "https://jazzmusicarchives.com/album/hermeto-pascoal/a-musica-livre-de-hermeto-pascoal",
   "album": "holyland"
  },
  "cab1": {
   "court": "Wikipédia",
   "titre": "Pedro Álvares Cabral, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Pedro_Álvares_Cabral",
   "album": ""
  },
  "cab2": {
   "court": "USP",
   "titre": "Population autochtone du Brésil (Jornal da USP)",
   "url": "https://jornal.usp.br/?p=477394",
   "album": ""
  },
  "cab3": {
   "court": "Klein et Luna",
   "titre": "Slavery in Brazil (Cambridge University Press)",
   "url": "https://www.cambridge.org/core/books/slavery-in-brazil/life-death-and-migration-in-afrobrazilian-slave-society/7BFE3E993E6A878E980D22B1CC6C7865",
   "album": ""
  },
  "cab4": {
   "court": "lettre de Caminha",
   "titre": "Lettre de Pero Vaz de Caminha au roi, 1500, extraits (Université du Maryland, en anglais)",
   "url": "https://eada.lib.umd.edu/text-entries/pero-vaz-de-caminhas-letter-to-king-dom-manuel",
   "album": ""
  },
  "cab6": {
   "court": "texte de la lettre",
   "titre": "Lettre de Pero Vaz de Caminha, texte complet (Migalhas, en portugais)",
   "url": "https://www.migalhas.com.br/quentes/25678/a-zona-cinzenta-entre-o-publico-e-privado-nasce-com-a-chegada-de-cabral",
   "album": ""
  },
  "cab7": {
   "court": "abolition",
   "titre": "Slavery in Brazil, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Slavery_in_Brazil",
   "album": ""
  },
  "cab5": {
   "court": "nom du Brésil",
   "titre": "Name of Brazil, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Name_of_Brazil",
   "album": ""
  },
  "nav1": {
   "court": "World History Encyclopedia",
   "titre": "La caravelle (World History Encyclopedia, en anglais)",
   "url": "https://worldhistory.org/Caravel",
   "album": ""
  },
  "nav2": {
   "court": "Science History Institute",
   "titre": "The Age of Scurvy (Science History Institute, en anglais)",
   "url": "https://sciencehistory.org/stories/magazine/the-age-of-scurvy",
   "album": ""
  },
  "nav3": {
   "court": "flotte de Cabral",
   "titre": "2nd Portuguese India Armada, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/2nd_Portuguese_India_Armada",
   "album": ""
  },
  "iem4": {
   "court": "Congresso em Foco",
   "titre": "Les descentes de police dans les terreiros de Bahia (Congresso em Foco, en portugais)",
   "url": "https://congressoemfoco.com.br/coluna/21083/o-racismo-religioso-e-o-estado-brasileiro-as-operacoes-policiais-nos-terreiros-de-candomble-da-bahia-e-as-reacoes-do-povo-de-terreiro",
   "album": ""
  },
  "iem1": {
   "court": "Correio",
   "titre": "Les visages de Iemanjá (Correio, Salvador, en portugais)",
   "url": "https://www.correio24horas.com.br/noticia/nid/as-mil-faces-de-iemanja-conheca-origem-e-formas-da-orixa-celebrada-domingo",
   "album": ""
  },
  "iem2": {
   "court": "Université Duke",
   "titre": "Candomblé et umbanda (Université Duke, en anglais)",
   "url": "https://sacredart.caaar.duke.edu/religions/brazilian-candomble-and-umbanda/",
   "album": ""
  },
  "iem3": {
   "court": "histoire de la fête",
   "titre": "Chronologie de la fête de Iemanjá (Correio, en portugais)",
   "url": "https://www.correio24horas.com.br/asteriscao/como-comecou-entenda-a-cronologia-da-festa-de-iemanja-no-rio-vermelho-0225",
   "album": ""
  },
  "cru1": {
   "court": "CPDL",
   "titre": "Vexilla Regis de Palestrina (Choral Public Domain Library, en anglais)",
   "url": "https://cpdl.org/wiki/index.php/Vexilla_Regis_I_(Giovanni_Pierluigi_da_Palestrina)",
   "album": ""
  },
  "cru2": {
   "court": "Catholic Encyclopedia",
   "titre": "Vexilla Regis Prodeunt (Catholic Encyclopedia, en anglais)",
   "url": "https://www.newadvent.org/cathen/15396a.htm",
   "album": ""
  },
  "paj1": {
   "court": "Instituto Socioambiental",
   "titre": "Shamanism (Instituto Socioambiental, en anglais)",
   "url": "https://pib.socioambiental.org/en/Shamanism",
   "album": ""
  },
  "paj2": {
   "court": "recensement de 2022",
   "titre": "Recensement brésilien de 2022 : 391 peuples, 295 langues (Agência Gov, en portugais)",
   "url": "https://agenciagov.ebc.com.br/noticias/202510/censo-2022-brasil-tem-391-etnias-e-295-linguas-indigenas",
   "album": ""
  },
  "ond1": {
   "court": "Japan Times",
   "titre": "Ondekoza et Kodō (Japan Times, 2006, en anglais)",
   "url": "https://japantimes.co.jp/culture/2006/12/15/concert-previews/kodo-2",
   "album": ""
  },
  "mpn1": {
   "court": "Picolotto (2016)",
   "titre": "André Picolotto, mémoire sur les Discos Marcus Pereira, UFSC, 2016 (en portugais)",
   "url": "https://core.ac.uk/download/78552834.pdf",
   "album": ""
  },
  "luc1": {
   "court": "Wikipédia",
   "titre": "Lucifer, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lucifer",
   "album": ""
  },
  "luc2": {
   "court": "Catholic Encyclopedia",
   "titre": "Lucifer (Catholic Encyclopedia, en anglais)",
   "url": "https://www.newadvent.org/cathen/09410a.htm",
   "album": ""
  },
  "tsli": {
   "court": "livret",
   "titre": "Texte du livret et paroles, transcrits par Whiplash (2005, en portugais)",
   "url": "https://whiplash.net/materias/traducoes/026164-angra.html",
   "album": "templeofshadows"
  },
  "tsdc": {
   "court": "crédits du disque",
   "titre": "Crédits de l’album, relevés par Discogs",
   "url": "https://www.discogs.com/release/423980-Angra-Temple-Of-Shadows",
   "album": "templeofshadows"
  },
  "tsim": {
   "court": "Vieira (2024)",
   "titre": "Marcelo Vieira, l’histoire de Temple of Shadows, avec des propos du groupe (igormiranda.com.br, 2024, en portugais)",
   "url": "https://igormiranda.com.br/2024/09/angra-temple-of-shadows-album-historia/",
   "album": "templeofshadows"
  },
  "tscr": {
   "court": "Bittencourt (2004)",
   "titre": "Rafael Bittencourt sur le concept de l’album (entrevue de 2004 reprise par Comissão do Rock, en portugais)",
   "url": "https://comissaodorock.blogspot.com/2013/01/temple-of-shadows-angra.html",
   "album": "templeofshadows"
  },
  "tstr": {
   "court": "Bittencourt (2025)",
   "titre": "Rafael Bittencourt et Felipe Andreoli sur Temple of Shadows (Rolling Stone Brasil / Terra, 2025, en portugais)",
   "url": "https://www.terra.com.br/diversao/angra-conta-a-rs-tudo-o-que-voce-precisa-saber-sobre-hiato-shows-finais-e-temple-of-shadows,4c8ad891dd90674880177f25638ed2d7u4xlvxqm.html",
   "album": "templeofshadows"
  },
  "tsms": {
   "court": "Loureiro (2004)",
   "titre": "Kiko Loureiro sur l’album (Metal Storm, 2004, en anglais)",
   "url": "https://metalstorm.net/pub/interview.php?interview_id=96",
   "album": "templeofshadows"
  },
  "tswp": {
   "court": "Wikipédia",
   "titre": "Temple of Shadows, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Temple_of_Shadows",
   "album": "templeofshadows"
  },
  "tssf": {
   "court": "paroles",
   "titre": "Transcription des paroles de Spread Your Fire (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-spread-your-fire-3740",
   "album": "templeofshadows"
  },
  "tssh": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Shadow Hunter (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-the-shadow-hunter-3745",
   "album": "templeofshadows"
  },
  "dlv1": {
   "court": "Wikipédia",
   "titre": "Dieu le veut, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Dieu_le_veut",
   "album": ""
  },
  "dlv2": {
   "court": "Wikipédia",
   "titre": "Concile de Clermont (1095), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Concile_de_Clermont_(1095)",
   "album": ""
  },
  "jer1": {
   "court": "World History",
   "titre": "La prise de Jérusalem en 1099 (World History Encyclopedia, en anglais)",
   "url": "https://www.worldhistory.org/article/1254/the-capture-of-jerusalem-1099-ce",
   "album": ""
  },
  "jer2": {
   "court": "Wikipédia",
   "titre": "Siège de Jérusalem (1099), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Siège_de_Jérusalem_(1099)",
   "album": ""
  },
  "tem1": {
   "court": "Encyclopedia.com",
   "titre": "Templars (Encyclopedia.com, en anglais)",
   "url": "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/templars",
   "album": ""
  },
  "tem2": {
   "court": "Wikipédia",
   "titre": "Ordre du Temple, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ordre_du_Temple",
   "album": ""
  },
  "sal1": {
   "court": "Wikipédia",
   "titre": "Temple de Salomon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Temple_de_Salomon",
   "album": ""
  },
  "xer1": {
   "court": "Wikipédia",
   "titre": "Croisade populaire, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Croisade_populaire",
   "album": ""
  },
  "xer2": {
   "court": "Wikipédia",
   "titre": "Kılıç Arslan Ier, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/K%C4%B1l%C4%B1%C3%A7_Arslan_Ier",
   "album": ""
  },
  "mer1": {
   "court": "Wikipédia",
   "titre": "Manuscrits de la mer Morte, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Manuscrits_de_la_mer_Morte",
   "album": ""
  },
  "ecc1": {
   "court": "le texte",
   "titre": "L’Ecclésiaste, traduction Louis Segond, 1910 (Wikisource)",
   "url": "https://fr.wikisource.org/wiki/Bible_Segond_1910/Eccl%C3%A9siaste",
   "album": ""
  },
  "ecc2": {
   "court": "Universalis",
   "titre": "Livre de l’Ecclésiaste (Encyclopædia Universalis)",
   "url": "https://www.universalis.fr/encyclopedie/livre-de-l-ecclesiaste/",
   "album": ""
  },
  "gra1": {
   "court": "Wikipédia",
   "titre": "Graal, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Graal",
   "album": ""
  },
  "azr1": {
   "court": "Wikipédia",
   "titre": "Azraël, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Azra%C3%ABl",
   "album": ""
  },
  "our1": {
   "court": "Wikipédia",
   "titre": "Ouroboros, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ouroboros",
   "album": ""
  },
  "dlv3": {
   "court": "Fordham",
   "titre": "Les cinq versions du discours d’Urbain II (Université Fordham, en anglais)",
   "url": "https://sourcebooks.web.fordham.edu/source/urban2-5vers.asp",
   "album": ""
  },
  "jer3": {
   "court": "Wikipédia (en)",
   "titre": "Siege of Jerusalem (1099), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(1099)",
   "album": ""
  },
  "xer3": {
   "court": "Wikipédia (en)",
   "titre": "Siege of Xerigordos, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Siege_of_Xerigordos",
   "album": ""
  },
  "gra2": {
   "court": "Universalis",
   "titre": "Perceval ou le Conte du Graal (Encyclopædia Universalis)",
   "url": "https://www.universalis.fr/encyclopedie/perceval-ou-le-conte-du-graal/1-la-terre-gaste/",
   "album": ""
  },
  "azr2": {
   "court": "Encyclopedia.com",
   "titre": "Angel of Death (Encyclopedia.com, en anglais)",
   "url": "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/angel-death",
   "album": ""
  },
  "apo1": {
   "court": "le texte",
   "titre": "L’Apocalypse, chapitre 11, traduction Louis Segond",
   "url": "https://fr.wikisource.org/wiki/Bible_Segond_1910/Apocalypse#Bible_Segond_1910/ApocalypseCH11",
   "album": ""
  },
  "apo2": {
   "court": "Wikipédia",
   "titre": "Apocalypse, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Apocalypse",
   "album": ""
  },
  "vex1": {
   "court": "Catholic Encyclopedia",
   "titre": "Vexilla Regis Prodeunt (Catholic Encyclopedia, en anglais)",
   "url": "https://www.newadvent.org/cathen/15396a.htm",
   "album": ""
  },
  "acdc": {
   "court": "crédits du disque",
   "titre": "Crédits du pressage japonais de 1993 (Discogs)",
   "url": "https://www.discogs.com/release/2183145-Angra-Angels-Cry",
   "album": "angelscry"
  },
  "acwp": {
   "court": "Wikipédia (en)",
   "titre": "Angels Cry, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Angels_Cry_(album)",
   "album": "angelscry"
  },
  "acim": {
   "court": "Miranda (2023)",
   "titre": "Igor Miranda, l’histoire d’Angels Cry, avec des propos d’Andre Matos (2023, en portugais)",
   "url": "https://igormiranda.com.br/2023/11/angra-angels-cry-1993-album-historia/",
   "album": "angelscry"
  },
  "ackl": {
   "court": "Loureiro (2025)",
   "titre": "Kiko Loureiro sur la reprise de Wuthering Heights (Whiplash, 2025, en portugais)",
   "url": "https://whiplash.net/materias/news_683/369968-kikoloureiro.html",
   "album": "angelscry"
  },
  "acba": {
   "court": "Bastos (2022)",
   "titre": "André Bastos sur la naissance de Carry On (Whiplash, 2022, en portugais)",
   "url": "https://whiplash.net/materias/news_719/342023-angra.html",
   "album": "angelscry"
  },
  "acmm": {
   "court": "Matos",
   "titre": "Andre Matos sur l’enregistrement d’Angels Cry (Metal Meltdown, en anglais)",
   "url": "http://www.metalmeltdown.com/dr-metals-blog/interviews-andrematos2",
   "album": "angelscry"
  },
  "acrb": {
   "court": "RockBizz (2024)",
   "titre": "La pochette d’Angels Cry (RockBizz, 2024, en portugais)",
   "url": "https://www.rockbizz.com.br/angra-capa-de-angels-cry-foi-motivo-de-briga-entre-rafael-bittencourt-e-andre-matos/",
   "album": "angelscry"
  },
  "accr": {
   "court": "Collector’s Room (2021)",
   "titre": "Critique d’Angels Cry (Collector’s Room, 2021, en portugais)",
   "url": "https://www.collectorsroom.com.br/2021/06/review-angra-angels-cry-30-years.html",
   "album": "angelscry"
  },
  "acde": {
   "court": "Depart (2026)",
   "titre": "Critique d’Angels Cry (Depart, 2026, en grec)",
   "url": "https://depart.gr/angra-angels-cry/",
   "album": "angelscry"
  },
  "acro": {
   "court": "Rockontro (2020)",
   "titre": "La musique classique chez Angra (Rockontro, 2020, en portugais)",
   "url": "https://rockontro.org/2020/06/05/musica-classica-no-rock-angra/",
   "album": "angelscry"
  },
  "acco": {
   "court": "paroles",
   "titre": "Transcription des paroles de Carry On (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/carry-on.html",
   "album": "angelscry"
  },
  "acti": {
   "court": "paroles",
   "titre": "Transcription des paroles de Time (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/time.html",
   "album": "angelscry"
  },
  "acac": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Angels Cry (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/angels-cry.html",
   "album": "angelscry"
  },
  "acsa": {
   "court": "paroles",
   "titre": "Transcription des paroles de Stand Away (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/stand-away.html",
   "album": "angelscry"
  },
  "acnu": {
   "court": "paroles",
   "titre": "Transcription des paroles de Never Understand (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/never-understand.html",
   "album": "angelscry"
  },
  "acst": {
   "court": "paroles",
   "titre": "Transcription des paroles de Streets of Tomorrow (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-streets-of-tomorrow-3562",
   "album": "angelscry"
  },
  "acew": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Evil Warning (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/evil-warning.html",
   "album": "angelscry"
  },
  "aclc": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lasting Child (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-lasting-child-%28part-i-the-parting-words-part-ii-renaissance%29-3564",
   "album": "angelscry"
  },
  "ackb": {
   "court": "Kate Bush Encyclopedia",
   "titre": "Wuthering Heights (Kate Bush Encyclopedia, en anglais)",
   "url": "https://www.katebushencyclopedia.com/wuthering-heights/",
   "album": ""
  },
  "wut1": {
   "court": "Wikipédia",
   "titre": "Wuthering Heights (chanson), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Wuthering_Heights_(chanson)",
   "album": ""
  },
  "hur1": {
   "court": "Wikipédia",
   "titre": "Les Hauts de Hurlevent, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Hauts_de_Hurlevent",
   "album": ""
  },
  "hur2": {
   "court": "Wikipédia",
   "titre": "Emily Brontë, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Emily_Bront%C3%AB",
   "album": ""
  },
  "sch1": {
   "court": "Wikipédia",
   "titre": "Symphonie nº 8 de Schubert, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Symphonie_n%C2%BA_8_de_Schubert",
   "album": ""
  },
  "pag1": {
   "court": "Wikipédia (en)",
   "titre": "Caprice No. 24, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Caprice_No._24_(Paganini)",
   "album": ""
  },
  "viv1": {
   "court": "Wikipédia",
   "titre": "Les Quatre Saisons, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Quatre_Saisons",
   "album": ""
  },
  "asa1": {
   "court": "Wikipédia",
   "titre": "Asa Branca, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Asa_Branca",
   "album": ""
  },
  "men1": {
   "court": "Wikipédia",
   "titre": "Variations sérieuses, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Variations_s%C3%A9rieuses",
   "album": ""
  },
  "jug1": {
   "court": "Wikipédia",
   "titre": "Jugement dernier, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Jugement_dernier",
   "album": ""
  },
  "hur3": {
   "court": "Charlotte Brontë",
   "titre": "Charlotte Brontë explique les faux noms des trois sœurs (Projet Gutenberg, en anglais)",
   "url": "https://gutenberg.org/cache/epub/771/pg771-images.html",
   "album": ""
  },
  "sch2": {
   "court": "Philharmonie de Berlin",
   "titre": "La Symphonie inachevée (Philharmonie de Berlin, en anglais)",
   "url": "https://www.berliner-philharmoniker.de/en/programme-notes/franz-schubert-symphony-no-7-in-b-minor-d-759-unfinished/",
   "album": ""
  },
  "viv2": {
   "court": "Teoria",
   "titre": "L’Hiver expliqué, avec ses poèmes (Teoria, en anglais)",
   "url": "https://teoria.com/en/articles/2022/vivaldi-seasons/inverno/index.php",
   "album": ""
  },
  "asa2": {
   "court": "UCSB",
   "titre": "Le disque Asa Branca de 1947 (Université de Californie, en anglais)",
   "url": "https://adp.library.ucsb.edu/index.php/matrix/refer/200056135",
   "album": ""
  },
  "fai2": {
   "court": "Ipea (1993)",
   "titre": "La carte de la faim (Ipea, 1993, en portugais)",
   "url": "https://repositorio.ipea.gov.br/bitstream/11058/11220/1/O_mapa_da_fome_I.pdf",
   "album": ""
  },
  "fai3": {
   "court": "Sesc",
   "titre": "La lutte contre la faim (Sesc São Paulo, en portugais)",
   "url": "https://portal.sescsp.org.br/online/artigo/compartilhar/1796_A+LUTA+CONTRA+A+FOME",
   "album": ""
  },
  "fai1": {
   "court": "Ação da Cidadania",
   "titre": "Histoire de l’Ação da Cidadania (en portugais)",
   "url": "https://www.acaodacidadania.org.br/nossa-historia",
   "album": ""
  },
  "fcdc": {
   "court": "crédits du disque",
   "titre": "Crédits de l’édition brésilienne de 1996 (Discogs)",
   "url": "https://www.discogs.com/release/7110239-Angra-Freedom-Call",
   "album": "freedomcall"
  },
  "fcdf": {
   "court": "crédits du disque",
   "titre": "Crédits de l’édition française de 1996 (Discogs)",
   "url": "https://www.discogs.com/release/2717748-Angra-Freedom-Call",
   "album": "freedomcall"
  },
  "fcub": {
   "court": "Anselmo Sobrinho (2013)",
   "titre": "Jorge Anselmo Sobrinho, mémoire sur le métal brésilien (Université de Brasília, 2013, en portugais)",
   "url": "https://repositorio.unb.br/jspui/bitstream/10482/13459/1/2013_JorgeAlexandreFernandesAnselmoSobrinho.pdf",
   "album": "freedomcall"
  },
  "fcrb": {
   "court": "Bittencourt (2026)",
   "titre": "Rafael Bittencourt sur Queen of the Night (Whiplash, 2026, en portugais)",
   "url": "https://whiplash.net/materias/news_671/379026-angra.html",
   "album": "freedomcall"
  },
  "fcrh": {
   "court": "Wikipédia (en)",
   "titre": "Reaching Horizons, la démo de 1992, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Reaching_Horizons",
   "album": "freedomcall"
  },
  "fcwh": {
   "court": "Whiplash",
   "titre": "Biographie d’Angra (Whiplash, en portugais)",
   "url": "https://whiplash.net/materias/biografias/038602-angra.html",
   "album": "freedomcall"
  },
  "fcwc": {
   "court": "Whiplash",
   "titre": "Critique de Freedom Call (Whiplash, en portugais)",
   "url": "https://whiplash.net/materias/cds/003331-angra.html",
   "album": "freedomcall"
  },
  "fcdb": {
   "court": "paroles",
   "titre": "Transcription des paroles de Deep Blue (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/deep-blue.html",
   "album": "freedomcall"
  },
  "fcfc": {
   "court": "paroles",
   "titre": "Transcription des paroles de Freedom Call (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/freedom-call.html",
   "album": "freedomcall"
  },
  "fcqn": {
   "court": "paroles",
   "titre": "Transcription des paroles de Queen of the Night (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/queen-of-the-night.html",
   "album": "freedomcall"
  },
  "fcho": {
   "court": "paroles",
   "titre": "Transcription des paroles de Reaching Horizons (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/reaching-horizons.html",
   "album": "freedomcall"
  },
  "fcpk": {
   "court": "paroles",
   "titre": "Transcription des paroles de Painkiller (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/judas-priest-painkiller-10",
   "album": "freedomcall"
  },
  "esc1": {
   "court": "Wikipédia",
   "titre": "Esclavage au Brésil, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Esclavage_au_Br%C3%A9sil",
   "album": ""
  },
  "esc2": {
   "court": "Wikipédia (en)",
   "titre": "Slavery in Brazil, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Slavery_in_Brazil",
   "album": ""
  },
  "esc3": {
   "court": "Wikipédia (en)",
   "titre": "Palmares, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Palmares_(quilombo)",
   "album": ""
  },
  "pkl1": {
   "court": "Wikipédia (en)",
   "titre": "Painkiller, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Painkiller_(Judas_Priest_song)",
   "album": ""
  },
  "pkl2": {
   "court": "Wikipédia (en)",
   "titre": "Judas Priest, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Judas_Priest",
   "album": ""
  },
  "arm1": {
   "court": "Wikipédia",
   "titre": "Armageddon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Armageddon",
   "album": ""
  },
  "cof1": {
   "court": "Wikipédia",
   "titre": "Chain of Fools, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Chain_of_Fools",
   "album": ""
  },
  "cof2": {
   "court": "Wikipédia (en)",
   "titre": "Chain of Fools, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Chain_of_Fools",
   "album": ""
  },
  "hym1": {
   "court": "Wikipédia (en)",
   "titre": "Hymne national du Brésil, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Brazilian_National_Anthem",
   "album": ""
  },
  "fwdc": {
   "court": "crédits du disque",
   "titre": "Crédits de l’édition japonaise de 1998 (Discogs)",
   "url": "https://www.discogs.com/release/2183298-Angra-Fireworks",
   "album": "fireworks"
  },
  "fwim": {
   "court": "Miranda (2023)",
   "titre": "Igor Miranda, l’histoire de Fireworks, avec des propos du groupe (2023, en portugais)",
   "url": "https://igormiranda.com.br/2023/07/angra-fireworks-album-historia/",
   "album": "fireworks"
  },
  "fwma": {
   "court": "Matos (1998)",
   "titre": "Andre Matos sur Lisbon, entrevue de 1998 (Whiplash, en portugais)",
   "url": "https://whiplash.net/materias/news_682/370708-angra.html",
   "album": "fireworks"
  },
  "fwrf": {
   "court": "Bittencourt (2024)",
   "titre": "Rafael Bittencourt sur les groupes salués dans Fireworks (Whiplash, 2024, en portugais)",
   "url": "https://whiplash.net/materias/news_697/359169-angra.html",
   "album": "fireworks"
  },
  "fw1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Wings of Reality (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/wings-of-reality.html",
   "album": "fireworks"
  },
  "fw2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Petrified Eyes (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/petrified-eyes.html",
   "album": "fireworks"
  },
  "fw3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lisbon (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/lisbon.html",
   "album": "fireworks"
  },
  "fw4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Metal Icarus (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/metal-icarus.html",
   "album": "fireworks"
  },
  "fw5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Paradise (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/paradise.html",
   "album": "fireworks"
  },
  "fw6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Mystery Machine (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/mystery-machine.html",
   "album": "fireworks"
  },
  "fw7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Fireworks (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/fireworks.html",
   "album": "fireworks"
  },
  "fw8": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Extreme Dream (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/extreme-dream.html",
   "album": "fireworks"
  },
  "fw9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Gentle Change (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/gentle-change.html",
   "album": "fireworks"
  },
  "fw10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Speed (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/speed.html",
   "album": "fireworks"
  },
  "fw11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Rainy Nights (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/rainy-nights.html",
   "album": "fireworks"
  },
  "bon1": {
   "court": "Phrase Finder",
   "titre": "L’origine de l’expression « Fight the good fight » (Phrase Finder, en anglais)",
   "url": "https://phrases.org.uk/meanings/136600.html",
   "album": ""
  },
  "bon2": {
   "court": "Wikipédia",
   "titre": "Première épître à Timothée, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Premi%C3%A8re_%C3%A9p%C3%AEtre_%C3%A0_Timoth%C3%A9e",
   "album": ""
  },
  "lis1": {
   "court": "Visit Portugal",
   "titre": "La cathédrale de Lisbonne (Visit Portugal)",
   "url": "https://www.visitportugal.com/fr/node/137259",
   "album": ""
  },
  "fad1": {
   "court": "Wikipédia",
   "titre": "Fado, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Fado",
   "album": ""
  },
  "ica1": {
   "court": "Wikipédia",
   "titre": "Icare, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Icare",
   "album": ""
  },
  "foi1": {
   "court": "Wikipédia (en)",
   "titre": "Flight of Icarus, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Flight_of_Icarus",
   "album": ""
  },
  "gla1": {
   "court": "Wikipédia",
   "titre": "Gladiateur, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Gladiateur",
   "album": ""
  },
  "feu1": {
   "court": "Wikipédia",
   "titre": "Feu d’artifice, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Feu_d%27artifice",
   "album": ""
  },
  "lum1": {
   "court": "Wikipédia",
   "titre": "Vitesse de la lumière, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Vitesse_de_la_lumi%C3%A8re",
   "album": ""
  },
  "alc1": {
   "court": "Wikipédia",
   "titre": "Alchimie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Alchimie",
   "album": ""
  },
  "feu2": {
   "court": "Wikipédia (en)",
   "titre": "Fireworks, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Fireworks",
   "album": ""
  },
  "lis2": {
   "court": "Wikipédia (en)",
   "titre": "Lisbon Cathedral, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lisbon_Cathedral",
   "album": ""
  },
  "fad2": {
   "court": "Wikipédia",
   "titre": "Guitare portugaise, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Guitare_portugaise",
   "album": ""
  },
  "bon3": {
   "court": "la Bible",
   "titre": "Première lettre à Timothée, chapitre 6, verset 12 (TopBible)",
   "url": "https://topbible.topchretien.com/1-timothee.6.12/S21/",
   "album": ""
  },
  "phi1": {
   "court": "Wikipédia",
   "titre": "Pierre philosophale, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Pierre_philosophale",
   "album": ""
  },
  "redc": {
   "court": "crédits du disque",
   "titre": "Crédits de l’édition allemande de 2001 (Discogs)",
   "url": "https://www.discogs.com/release/423974-Angra-Rebirth",
   "album": "rebirth"
  },
  "rewh": {
   "court": "Whiplash",
   "titre": "Rebirth chanson par chanson, sur le site brésilien Whiplash (en portugais)",
   "url": "https://whiplash.net/materias/traducoes/004713-angra.html",
   "album": "rebirth"
  },
  "rehp": {
   "court": "Discogs",
   "titre": "Crédits de Hunters and Prey, avec Bleeding Heart (Discogs)",
   "url": "https://www.discogs.com/release/14666566-Angra-Hunters-And-Prey",
   "album": "rebirth"
  },
  "rers": {
   "court": "Rolling Stone Brasil (2026)",
   "titre": "L’histoire de Rebirth, avec des propos du groupe (Rolling Stone Brasil, 2026, en portugais)",
   "url": "https://rollingstone.com.br/musica/angra-rebirth-historia-entrevista/",
   "album": "rebirth"
  },
  "rera": {
   "court": "Bittencourt (2020)",
   "titre": "Rafael Bittencourt sur Running Alone (Whiplash, 2020, en portugais)",
   "url": "https://whiplash.net/materias/news_736/327466-angra.html",
   "album": "rebirth"
  },
  "rejp": {
   "court": "édition japonaise",
   "titre": "L’édition japonaise de Rebirth (Victor, en japonais)",
   "url": "https://www.jvcmusic.co.jp/-/Discography/-/VICP-61568.html",
   "album": "rebirth"
  },
  "re2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Nova Era (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/nova-era.html",
   "album": "rebirth"
  },
  "re3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Millennium Sun (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/millennium-sun.html",
   "album": "rebirth"
  },
  "re4": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Acid Rain (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/acid-rain.html",
   "album": "rebirth"
  },
  "re5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Heroes of Sand (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/heroes-of-sand.html",
   "album": "rebirth"
  },
  "re6": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Unholy Wars (Letras)",
   "url": "https://www.letras.mus.br/angra/1798/",
   "album": "rebirth"
  },
  "re7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Rebirth (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/rebirth.html",
   "album": "rebirth"
  },
  "re8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Judgement Day (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/judgement-day.html",
   "album": "rebirth"
  },
  "re9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Running Alone (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/running-alone.html",
   "album": "rebirth"
  },
  "re10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Visions Prelude (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/visions-prelude.html",
   "album": "rebirth"
  },
  "re11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Bleeding Heart (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/bleeding-heart.html",
   "album": "rebirth"
  },
  "glo1": {
   "court": "Wikipédia",
   "titre": "Gloria in excelsis Deo, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Gloria_in_excelsis_Deo",
   "album": ""
  },
  "phe1": {
   "court": "Wikipédia",
   "titre": "Phénix, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ph%C3%A9nix",
   "album": ""
  },
  "bug1": {
   "court": "Wikipédia",
   "titre": "Passage informatique à l’an 2000, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Passage_informatique_%C3%A0_l%27an_2000",
   "album": ""
  },
  "plu1": {
   "court": "Wikipédia",
   "titre": "Pluie acide, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Pluie_acide",
   "album": ""
  },
  "san1": {
   "court": "Wikipédia",
   "titre": "Sanctus, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Sanctus",
   "album": ""
  },
  "mar1": {
   "court": "Wikipédia",
   "titre": "Maracatu, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Maracatu",
   "album": ""
  },
  "pat1": {
   "court": "Wikipédia",
   "titre": "Notre Père, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Notre_P%C3%A8re",
   "album": ""
  },
  "tup2": {
   "court": "Wiktionnaire (en)",
   "titre": "Tupã et sa variante tupana (d’après le Wiktionnaire, en anglais)",
   "url": "https://kaikki.org/dictionary/All%20languages%20combined/meaning/t/tu/tup%C3%A3.html",
   "album": ""
  },
  "cho2": {
   "court": "Classical Connect",
   "titre": "Le Prélude op. 28 nº 20 (Classical Connect, en anglais)",
   "url": "https://www.classicalconnect.com/Piano_Music/Chopin/Prelude/3072",
   "album": ""
  },
  "cho3": {
   "court": "Wikipédia (en)",
   "titre": "Les préludes de Chopin, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Preludes_(Chopin)",
   "album": ""
  },
  "pdm3": {
   "court": "Wikipédia",
   "titre": "Peine de mort, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Peine_de_mort",
   "album": ""
  },
  "sha1": {
   "court": "Wikipédia (en)",
   "titre": "Shaman, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Shaman_(band)",
   "album": ""
  },
  "tup1": {
   "court": "Wikipédia (en)",
   "titre": "Tupã, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Tup%C3%A3_(mythology)",
   "album": ""
  },
  "luc3": {
   "court": "la Bible",
   "titre": "Évangile de Luc, chapitre 23 (TopBible)",
   "url": "https://topbible.topchretien.com/luc.23.34/S21/",
   "album": ""
  },
  "pdm1": {
   "court": "Vie publique",
   "titre": "La peine de mort dans le monde (Vie publique)",
   "url": "https://www.vie-publique.fr/eclairage/19492-la-peine-de-mort-dans-le-monde",
   "album": ""
  },
  "pdm2": {
   "court": "Amnesty (2026)",
   "titre": "La peine de mort en 2025, faits et chiffres (Amnesty International)",
   "url": "https://www.amnesty.org/fr/latest/news/2026/05/death-penalty-in-2025-facts-and-figures/",
   "album": ""
  },
  "mat1": {
   "court": "Wikipédia (en)",
   "titre": "Andre Matos, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Andre_Matos",
   "album": ""
  },
  "cho1": {
   "court": "Wikipédia (en)",
   "titre": "Prélude op. 28 nº 20 de Chopin, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Prelude,_Op._28,_No._20_(Chopin)",
   "album": ""
  },
  "hpdc": {
   "court": "crédits du disque",
   "titre": "Crédits de Hunters and Prey, édition de 2003 (Discogs)",
   "url": "https://www.discogs.com/release/14666566-Angra-Hunters-And-Prey",
   "album": "huntersandprey"
  },
  "hpdd": {
   "court": "Dutra (2002)",
   "titre": "Critique de Daniel Dutra (Resenhando, 2002, en portugais)",
   "url": "http://resenhando.com.br/angra-hunters-and-prey/",
   "album": "huntersandprey"
  },
  "hpmr": {
   "court": "Johnsrud (2002)",
   "titre": "Critique de Frode Johnsrud (Metal Express Radio, 2002, en anglais)",
   "url": "https://www.metalexpressradio.com/2002/04/24/angra-hunters-and-prey/",
   "album": "huntersandprey"
  },
  "hpjj": {
   "court": "Jardim Junior",
   "titre": "Maracatu Metálico, article de Nilton Silva Jardim Junior (2005, en portugais)",
   "url": "https://periodicos.ufes.br/snpgcs/article/download/1478/1074",
   "album": "huntersandprey"
  },
  "hpbh": {
   "court": "Rolling Stone Brasil",
   "titre": "L’histoire de Bleeding Heart et de sa version forró (Rolling Stone Brasil, en portugais)",
   "url": "https://rollingstone.com.br/musica/angra-canta-versao-do-calcinha-preta-para-bleeding-heart-em-sp-veja-video/",
   "album": "huntersandprey"
  },
  "hp1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Live and Learn (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/live-and-learn.html",
   "album": "huntersandprey"
  },
  "hp2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Bleeding Heart (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/bleeding-heart.html",
   "album": "huntersandprey"
  },
  "hp3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Hunters and Prey (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/hunters-and-prey.html",
   "album": "huntersandprey"
  },
  "hp4": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Eyes of Christ (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/eyes-of-christ.html",
   "album": "huntersandprey"
  },
  "hp8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Caça e Caçador (Letras)",
   "url": "https://www.letras.mus.br/angra/69402/",
   "album": "huntersandprey"
  },
  "bai1": {
   "court": "Wikipédia (en)",
   "titre": "Baião, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Bai%C3%A3o_(music)",
   "album": ""
  },
  "car1": {
   "court": "Wikipédia (pt)",
   "titre": "Carcará, Wikipédia (en portugais)",
   "url": "https://pt.wikipedia.org/wiki/Carcar%C3%A1",
   "album": ""
  },
  "car2": {
   "court": "Rolling Stone Brasil",
   "titre": "La chanson Carcará (Rolling Stone Brasil, en portugais)",
   "url": "https://rollingstone.com.br/artigo/noticia-4015/",
   "album": ""
  },
  "car3": {
   "court": "Fondation Perseu Abramo",
   "titre": "Maria Bethânia et le spectacle Opinião (en portugais)",
   "url": "https://fpabramo.org.br/?p=70604",
   "album": ""
  },
  "pro1": {
   "court": "Maiores e Melhores",
   "titre": "Les dictons brésiliens les plus utilisés (en portugais)",
   "url": "https://www.maioresemelhores.com/ditados-populares-mais-utilizados-no-brasil/",
   "album": ""
  },
  "pro2": {
   "court": "NCultura",
   "titre": "30 proverbes portugais expliqués (en portugais)",
   "url": "https://ncultura.pt/30-dos-melhores-proverbios-portugueses",
   "album": ""
  },
  "chr1": {
   "court": "Wikipédia",
   "titre": "Jésus-Christ, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/J%C3%A9sus-Christ",
   "album": ""
  },
  "mam1": {
   "court": "Wikipédia (en)",
   "titre": "Mama, de Genesis, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Mama_(Genesis_song)",
   "album": ""
  },
  "mam2": {
   "court": "Far Out",
   "titre": "Le livre derrière Mama (Far Out, en anglais)",
   "url": "https://faroutmagazine.co.uk/book-inspired-genesis-mama/",
   "album": ""
  },
  "mam3": {
   "court": "Songfacts",
   "titre": "Mama, de Genesis (Songfacts, en anglais)",
   "url": "https://www.songfacts.com/facts/genesis/mama",
   "album": ""
  },
  "niv2": {
   "court": "Budapest Times",
   "titre": "David Niven derrière ses anecdotes (The Budapest Times, en anglais)",
   "url": "https://www.budapesttimes.hu/books/darker-reality-behind-the-bonhomie/",
   "album": ""
  },
  "niv1": {
   "court": "Wikipédia (en)",
   "titre": "The Moon’s a Balloon, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Moon%27s_a_Balloon",
   "album": ""
  },
  "msg1": {
   "court": "Wikipédia (en)",
   "titre": "The Message, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Message_(Grandmaster_Flash_and_the_Furious_Five_song)",
   "album": ""
  },
  "acubl": {
   "court": "Blabbermouth (2006)",
   "titre": "Annonce de l’album (Blabbermouth, 2006, en anglais)",
   "url": "https://blabbermouth.net/news/angra-new-album-will-be-much-heavier-than-previous-efforts",
   "album": "auroraconsurgens"
  },
  "acuwe": {
   "court": "Wikipédia (en)",
   "titre": "L’album Aurora Consurgens, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Aurora_Consurgens_(album)",
   "album": "auroraconsurgens"
  },
  "mds2": {
   "court": "Wikipédia (en)",
   "titre": "Sandman, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Sandman",
   "album": ""
  },
  "acudc": {
   "court": "crédits du disque",
   "titre": "Crédits de l’édition japonaise de 2006 (Discogs)",
   "url": "https://www.discogs.com/release/2183407-Angra-Aurora-Consurgens",
   "album": "auroraconsurgens"
  },
  "acurb": {
   "court": "Bittencourt (2006)",
   "titre": "Rafael Bittencourt à la présentation de l’album (Metal Revolution, 2006, en portugais)",
   "url": "http://metalrevolution.net/entrevistas/Angra.htm",
   "album": "auroraconsurgens"
  },
  "acwh": {
   "court": "Whiplash (2006)",
   "titre": "L’album et le livre mystérieux (Whiplash, 2006, en portugais)",
   "url": "https://whiplash.net/materias/news_907/044505-angra.html",
   "album": "auroraconsurgens"
  },
  "accn": {
   "court": "Wikipédia (pt)",
   "titre": "The Course of Nature, Wikipédia (en portugais)",
   "url": "https://pt.wikipedia.org/wiki/The_Course_of_Nature",
   "album": "auroraconsurgens"
  },
  "acmp": {
   "court": "Bittencourt (2024)",
   "titre": "Rafael Bittencourt sur Out of This World (Whiplash, 2024, en portugais)",
   "url": "https://whiplash.net/materias/news_693/362626-angra.html",
   "album": "auroraconsurgens"
  },
  "ac1": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Course of Nature (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/the-course-of-nature.html",
   "album": "auroraconsurgens"
  },
  "ac2": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Voice Commanding You (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/the-voice-commanding-you.html",
   "album": "auroraconsurgens"
  },
  "ac3": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Ego Painted Grey (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/ego-painted-grey.html",
   "album": "auroraconsurgens"
  },
  "ac4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Breaking Ties (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/breaking-ties.html",
   "album": "auroraconsurgens"
  },
  "ac5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Salvation: Suicide (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/salvation-suicide.html",
   "album": "auroraconsurgens"
  },
  "ac6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Window to Nowhere (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/window-to-nowhere.html",
   "album": "auroraconsurgens"
  },
  "ac7": {
   "court": "paroles",
   "titre": "Transcription des paroles de So Near So Far (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/so-near-so-far.html",
   "album": "auroraconsurgens"
  },
  "ac8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Passing By (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-passing-by-3771",
   "album": "auroraconsurgens"
  },
  "ac9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Scream Your Heart Out (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-scream-your-heart-out-3772",
   "album": "auroraconsurgens"
  },
  "ac10": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Abandoned Fate (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/abandoned-fate.html",
   "album": "auroraconsurgens"
  },
  "ac11": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Out of This World (Vagalume)",
   "url": "https://www.vagalume.com.br/angra/out-of-this-world.html",
   "album": "auroraconsurgens"
  },
  "aur1": {
   "court": "Wikipédia",
   "titre": "Aurora consurgens, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Aurora_consurgens",
   "album": ""
  },
  "aur2": {
   "court": "Wikipédia (en)",
   "titre": "Aurora consurgens, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Aurora_consurgens",
   "album": ""
  },
  "jun1": {
   "court": "Wikipédia",
   "titre": "Carl Gustav Jung, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Carl_Gustav_Jung",
   "album": ""
  },
  "oms1": {
   "court": "OMS",
   "titre": "Les troubles mentaux (Organisation mondiale de la Santé)",
   "url": "https://www.who.int/fr/news-room/fact-sheets/detail/mental-disorders",
   "album": ""
  },
  "ber1": {
   "court": "Wikipédia",
   "titre": "Berimbau, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Berimbau",
   "album": ""
  },
  "mds1": {
   "court": "Wikipédia",
   "titre": "Marchand de sable, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Marchand_de_sable_(folklore)",
   "album": ""
  },
  "pon1": {
   "court": "Wikipédia (en)",
   "titre": "Marcos Pontes, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Marcos_Pontes",
   "album": ""
  },
  "bil1": {
   "court": "Wikipédia",
   "titre": "La Bille bleue, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/La_Bille_bleue",
   "album": ""
  },
  "sgmm": {
   "court": "Bittencourt (2015)",
   "titre": "Rafael Bittencourt raconte toute l’histoire (Metalmessage, 2015, en anglais)",
   "url": "https://metalmessage.de/interview_angra_2015_en.php",
   "album": "secretgarden"
  },
  "sgtm": {
   "court": "Lione (2015)",
   "titre": "Fabio Lione sur l’histoire de l’album (Time for Metal, 2015)",
   "url": "https://time-for-metal.eu/?p=39663",
   "album": "secretgarden"
  },
  "sgsc": {
   "court": "Blabbermouth (2016)",
   "titre": "Le clip de Silent Call (Blabbermouth, 2016, en anglais)",
   "url": "https://blabbermouth.net/news/angra-feat-megadeth-guitarist-kiko-loureiro-silent-call-video-released",
   "album": "secretgarden"
  },
  "sgen": {
   "court": "Wikipédia (en)",
   "titre": "L’album Secret Garden, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Secret_Garden_(album)",
   "album": "secretgarden"
  },
  "sgdc": {
   "court": "crédits du disque",
   "titre": "Crédits de l’édition européenne (Discogs)",
   "url": "https://www.discogs.com/release/9116424-Angra-Secret-Garden",
   "album": "secretgarden"
  },
  "sgan": {
   "court": "annonce (2014)",
   "titre": "L’histoire de l’album racontée à sa sortie (Dead Rhetoric, 2014, en anglais)",
   "url": "https://deadrhetoric.com/news/angra-reveals-details-for-new-secret-garden-album/",
   "album": "secretgarden"
  },
  "sgwh": {
   "court": "Bittencourt",
   "titre": "Rafael Bittencourt sur l’histoire de l’album (Whiplash, en portugais)",
   "url": "https://whiplash.net/materias/news_676/375193-angra.html",
   "album": "secretgarden"
  },
  "sglm": {
   "court": "Bittencourt (2015)",
   "titre": "Rafael Bittencourt sur les personnages (Ligado à Música, 2015, en portugais)",
   "url": "https://ligadoamusica.com.br/rafael-bittencourt-nao-tenho-planos-de-seguir-com-o-angra-em-grandes-projetos-sem-o-kiko/",
   "album": "secretgarden"
  },
  "sgfl": {
   "court": "Blabbermouth (2015)",
   "titre": "Le clip de Final Light (Blabbermouth, 2015, en anglais)",
   "url": "https://blabbermouth.net/news/angra-final-light-video-released",
   "album": "secretgarden"
  },
  "sgat": {
   "court": "Whiplash (2015)",
   "titre": "Critique de l’album (Whiplash, 2015, en portugais)",
   "url": "https://whiplash.net/materias/cds/231319-angra.html",
   "album": "secretgarden"
  },
  "sg1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Newborn Me (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-newborn-me-131536",
   "album": "secretgarden"
  },
  "sg2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Black Hearted Soul (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-black-hearted-soul-131537",
   "album": "secretgarden"
  },
  "sg3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Final Light (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-final-light-131538",
   "album": "secretgarden"
  },
  "sg4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Storm of Emotions (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-storm-of-emotions-131539",
   "album": "secretgarden"
  },
  "sg6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Violet Sky (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-violet-sky-131540",
   "album": "secretgarden"
  },
  "sg7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Secret Garden (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-secret-garden-131541",
   "album": "secretgarden"
  },
  "sg8": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Upper Levels (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-upper-levels-131542",
   "album": "secretgarden"
  },
  "sg9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Crushing Room (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-crushing-room-131543",
   "album": "secretgarden"
  },
  "sg10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Perfect Symmetry (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-perfect-symmetry-131544",
   "album": "secretgarden"
  },
  "sg11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Silent Call (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-silent-call-131545",
   "album": "secretgarden"
  },
  "sg5": {
   "court": "Wikipédia (en)",
   "titre": "Synchronicity II, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Synchronicity_II",
   "album": "secretgarden"
  },
  "syn1": {
   "court": "Wikipédia",
   "titre": "Synchronicité, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Synchronicit%C3%A9",
   "album": ""
  },
  "agn1": {
   "court": "Wikipédia",
   "titre": "Agnus Dei, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Agnus_Dei",
   "album": ""
  },
  "hem1": {
   "court": "Wikipédia",
   "titre": "Hémisphère cérébral, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/H%C3%A9misph%C3%A8re_c%C3%A9r%C3%A9bral",
   "album": ""
  },
  "smi1": {
   "court": "Wikipédia",
   "titre": "Soleil de minuit, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Soleil_de_minuit",
   "album": ""
  },
  "ata1": {
   "court": "Wikipédia",
   "titre": "Atabaque, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Atabaque",
   "album": ""
  },
  "oman": {
   "court": "annonce (2017)",
   "titre": "L’histoire de l’album racontée à son annonce (Blabbermouth, 2017, en anglais)",
   "url": "https://blabbermouth.net/news/angra-to-release-omni-album-in-february-listen-to-travelers-of-time-song",
   "album": "omni2018"
  },
  "omen": {
   "court": "Wikipédia (en)",
   "titre": "L’album ØMNI, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/%C3%98MNI",
   "album": "omni2018"
  },
  "omot": {
   "court": "Bittencourt (2018)",
   "titre": "Rafael Bittencourt sur l’album (O Tempo, 2018, en portugais)",
   "url": "https://www.otempo.com.br/entretenimento/magazine/as-brasilidades-do-angra-1.1577053",
   "album": "omni2018"
  },
  "omla": {
   "court": "présentation (2018)",
   "titre": "Le groupe présente chaque chanson (Ligado à Música, 2018, en portugais)",
   "url": "https://ligadoamusica.com.br/angra-revela-curiosidades-sobre-o-novo-album-omni/",
   "album": "omni2018"
  },
  "omon": {
   "court": "soirée d’écoute (2018)",
   "titre": "Le groupe commente l’album devant ses fans (Onstage, 2018, en portugais)",
   "url": "https://onstage.mus.br/website/angra-listening-session-omni-cafe-piu-piu-100218/",
   "album": "omni2018"
  },
  "omwh": {
   "court": "Whiplash (2018)",
   "titre": "Critique de l’album, chanson par chanson (Whiplash, 2018, en portugais)",
   "url": "https://whiplash.net/materias/cds/278233-angra.html",
   "album": "omni2018"
  },
  "omrc": {
   "court": "Roadie Crew (2018)",
   "titre": "Rafael Bittencourt et Felipe Andreoli sur l’album (Roadie Crew, 2018, en portugais)",
   "url": "https://roadiecrew.com/angra-multiverso-de-criatividade/",
   "album": "omni2018"
  },
  "omcv": {
   "court": "Bittencourt (2021)",
   "titre": "Rafael Bittencourt sur Caveman (Whiplash, 2021, en portugais)",
   "url": "https://whiplash.net/materias/news_734/328525-angra.html",
   "album": "omni2018"
  },
  "omsa": {
   "court": "Sandy (2018)",
   "titre": "Sandy sur la chanson et sur les réseaux sociaux (Whiplash, 2018, en portugais)",
   "url": "https://whiplash.net/materias/news_770/278423-angra.html",
   "album": "omni2018"
  },
  "omlc": {
   "court": "Blabbermouth (2018)",
   "titre": "Le clip de Light of Transcendence (Blabbermouth, 2018, en anglais)",
   "url": "https://blabbermouth.net/news/angra-light-of-transcendence-video-released",
   "album": "omni2018"
  },
  "ommc": {
   "court": "Blabbermouth (2019)",
   "titre": "Le clip de Magic Mirror (Blabbermouth, 2019, en anglais)",
   "url": "https://blabbermouth.net/news/video-premiere-angras-magic-mirror",
   "album": "omni2018"
  },
  "omsp": {
   "court": "Sonic Perspectives (2018)",
   "titre": "Critique de l’album (Sonic Perspectives, 2018, en anglais)",
   "url": "https://www.sonicperspectives.com/album-reviews/angra-omni/",
   "album": "omni2018"
  },
  "om1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Light of Transcendence (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-light-of-transcendence-180934",
   "album": "omni2018"
  },
  "om2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Travelers of Time (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-travelers-of-time-178686",
   "album": "omni2018"
  },
  "om4": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Insania (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-insania-180936",
   "album": "omni2018"
  },
  "om5": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Bottom of My Soul (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-the-bottom-of-my-soul-180937",
   "album": "omni2018"
  },
  "om6": {
   "court": "paroles",
   "titre": "Transcription des paroles de War Horns (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-war-horns-180938",
   "album": "omni2018"
  },
  "om7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Caveman (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-caveman-180939",
   "album": "omni2018"
  },
  "om8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Magic Mirror (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-magic-mirror-180940",
   "album": "omni2018"
  },
  "om9": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Always More (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-always-more-180941",
   "album": "omni2018"
  },
  "om10": {
   "court": "paroles",
   "titre": "Transcription des paroles d’ØMNI – Silence Inside (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-%C3%98mni-silence-inside-180942",
   "album": "omni2018"
  },
  "swd1": {
   "court": "Discogs",
   "titre": "Le disque du sermon de 1972 (Discogs, en anglais)",
   "url": "https://www.discogs.com/release/2795514-Evangelist-Jimmy-Swaggart-Flying-Missiles-Atomic-Bombs-And-The-Second-Coming-Of-Jesus-Christ",
   "album": "omni2018"
  },
  "swd2": {
   "court": "Wikipédia (en)",
   "titre": "Jimmy Swaggart, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Jimmy_Swaggart",
   "album": ""
  },
  "cav1": {
   "court": "Wikipédia",
   "titre": "Allégorie de la caverne, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/All%C3%A9gorie_de_la_caverne",
   "album": ""
  },
  "big1": {
   "court": "Wikipédia",
   "titre": "Big Bang, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Big_Bang",
   "album": ""
  },
  "veu1": {
   "court": "Wikipédia",
   "titre": "Veuve noire, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Veuve_noire",
   "album": ""
  },
  "rus1": {
   "court": "Wikipédia",
   "titre": "Rush, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Rush_(groupe)",
   "album": ""
  },
  "mat24": {
   "court": "le texte",
   "titre": "Évangile selon Matthieu, chapitre 24, traductions françaises",
   "url": "https://www.bibleserver.com/LSG.BDS/Matthieu24",
   "album": ""
  },
  "pie1": {
   "court": "Wikipédia",
   "titre": "Jésus et la femme adultère, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/J%C3%A9sus_et_la_femme_adult%C3%A8re",
   "album": ""
  },
  "arm69": {
   "court": "Wikipédia",
   "titre": "Neil Armstrong, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Neil_Armstrong",
   "album": ""
  },
  "neu1": {
   "court": "Wikipédia",
   "titre": "Étoile à neutrons, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/%C3%89toile_%C3%A0_neutrons",
   "album": ""
  },
  "neu2": {
   "court": "Wikipédia",
   "titre": "GW170817, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/GW170817",
   "album": ""
  },
  "jeri1": {
   "court": "Wikipédia",
   "titre": "Bataille de Jéricho, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Bataille_de_J%C3%A9richo",
   "album": ""
  },
  "cpdc": {
   "court": "crédits du disque",
   "titre": "Crédits du disque (Discogs, en anglais)",
   "url": "https://www.discogs.com/release/30265055-Angra-Cycles-Of-Pain",
   "album": "cyclesofpain"
  },
  "cprm": {
   "court": "annonce (2023)",
   "titre": "Le groupe présente l’album et sa pochette (Roadie Metal, 2023, en portugais)",
   "url": "https://roadie-metal.com/angra-revela-tracklist-do-album-cycles-of-pain-e-confirma-lancamento-do-single-ride-into-the-storm/",
   "album": "cyclesofpain"
  },
  "cphf": {
   "court": "Bittencourt (2023)",
   "titre": "Rafael Bittencourt sur l’album (Hard Force, 2023)",
   "url": "https://hardforce.com/actu/42116/angra-nouvel-album-cycles-of-pain-novembre",
   "album": "cyclesofpain"
  },
  "cpgw": {
   "court": "Guitar World (2023)",
   "titre": "Rafael Bittencourt sur les chansons (Guitar World, 2023, en anglais)",
   "url": "https://www.guitarworld.com/features/rafael-bittencourt-angra-cycles-of-pain",
   "album": "cyclesofpain"
  },
  "cptc": {
   "court": "Bittencourt (2023)",
   "titre": "Rafael Bittencourt sur Tide of Changes (Rock Metal Mag, 2023)",
   "url": "https://rockmetalmag.fr/angra-tide-of-changes-part-ii/",
   "album": "cyclesofpain"
  },
  "cpvs": {
   "court": "Andreoli (2023)",
   "titre": "Felipe Andreoli et Rafael Bittencourt sur Vida Seca (Confere Rock, 2023, en portugais)",
   "url": "https://confererock.com.br/angra-bota-o-dedo-na-ferida-com-videoclipe-de-vida-seca-gravada-em-parceria-com-a-lenda-da-mpb-lenine/",
   "album": "cyclesofpain"
  },
  "cpll": {
   "court": "Liberti (2023)",
   "titre": "Leo Liberti sur Vida Seca et le roman (Whiplash, 2023, en portugais)",
   "url": "https://whiplash.net/materias/news_701/356505-angra.html",
   "album": "cyclesofpain"
  },
  "cpgo": {
   "court": "Bittencourt (2023)",
   "titre": "Rafael Bittencourt sur Gods of the World (Prog Rock Journal, 2023, en anglais)",
   "url": "https://progrockjournal.com/news-brazilian-progressive-power-metal-act-angra-unveils-video-for-gods-of-the-world-from-new-album/",
   "album": "cyclesofpain"
  },
  "cpgi": {
   "court": "Gibizilla (2023)",
   "titre": "Critique de l’album (Gibizilla, 2023, en portugais)",
   "url": "https://www.gibizilla.com.br/2023/11/angra-cycles-of-pain-resenha/",
   "album": "cyclesofpain"
  },
  "cp1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Cyclus Doloris (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-cyclus-doloris-277143",
   "album": "cyclesofpain"
  },
  "cp2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Ride into the Storm (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-ride-into-the-storm-274561",
   "album": "cyclesofpain"
  },
  "cp3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Dead Man on Display (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-dead-man-on-display-277144",
   "album": "cyclesofpain"
  },
  "cp4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Tide of Changes – Part I (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-tide-of-changes-part-i-276209",
   "album": "cyclesofpain"
  },
  "cp5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Tide of Changes – Part II (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-tide-of-changes-part-ii-276210",
   "album": "cyclesofpain"
  },
  "cp6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Vida Seca (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-vida-seca-277145",
   "album": "cyclesofpain"
  },
  "cp7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Gods of the World (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-gods-of-the-world-277146",
   "album": "cyclesofpain"
  },
  "cp8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Cycles of Pain (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-cycles-of-pain-277147",
   "album": "cyclesofpain"
  },
  "cp9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Faithless Sanctuary (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-faithless-sanctuary-277148",
   "album": "cyclesofpain"
  },
  "cp10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Here in the Now (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-here-in-the-now-277149",
   "album": "cyclesofpain"
  },
  "cp11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Generation Warriors (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-generation-warriors-277150",
   "album": "cyclesofpain"
  },
  "cp12": {
   "court": "paroles",
   "titre": "Transcription des paroles de Tears of Blood (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/angra-tears-of-blood-277151",
   "album": "cyclesofpain"
  },
  "vid1": {
   "court": "Wikipédia",
   "titre": "Vies arides, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Vies_arides",
   "album": ""
  },
  "mto1": {
   "court": "Wikipédia (en)",
   "titre": "Andre Matos, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Andre_Matos",
   "album": ""
  },
  "cov1": {
   "court": "Wikipédia",
   "titre": "Pandémie de Covid-19 au Brésil, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Pand%C3%A9mie_de_Covid-19_au_Br%C3%A9sil",
   "album": ""
  },
  "cov2": {
   "court": "Correio Braziliense (2023)",
   "titre": "Le Brésil atteint 700 000 morts du Covid (Correio Braziliense, 2023, en portugais)",
   "url": "https://www.correiobraziliense.com.br/brasil/2023/03/5083558-brasil-chega-a-700-mil-mortes-por-covid-e-ministerio-reforca-vacinacao.html",
   "album": ""
  },
  "gan1": {
   "court": "Quote Investigator",
   "titre": "D’où vient la phrase « Sois le changement » (Quote Investigator, en anglais)",
   "url": "https://quoteinvestigator.com/2017/10/23/be-change/",
   "album": ""
  },
  "ridc": {
   "court": "crédits du disque",
   "titre": "Crédits du disque (Discogs, en anglais)",
   "url": "https://www.discogs.com/release/12903798-Shaman-Ritual",
   "album": "ritual"
  },
  "rimt": {
   "court": "Matos (2002)",
   "titre": "Andre Matos sur l’album (Metallus, 2002, en italien)",
   "url": "https://www.metallus.it/andre-matos/",
   "album": "ritual"
  },
  "riwh": {
   "court": "Matos (2002)",
   "titre": "Andre Matos sur l’album (Whiplash, 2002, en portugais)",
   "url": "https://whiplash.net/materias/entrevistas/001425-shaman.html",
   "album": "ritual"
  },
  "riit": {
   "court": "Confessori (2002)",
   "titre": "Ricardo Confessori sur l’album (Metalitalia, 2002, en italien)",
   "url": "https://metalitalia.com/intervista/shaman-il-rituale-di-andre-matos-e-ricardo-confessori/",
   "album": "ritual"
  },
  "rimc": {
   "court": "Metal Chroniques (2002)",
   "titre": "Critique de l’album (Metal Chroniques, 2002)",
   "url": "https://metalchroniques.fr/wp3/2002/05/shaman-ritual/",
   "album": "ritual"
  },
  "riga": {
   "court": "Whiplash (2026)",
   "titre": "Critique de l’album, chanson par chanson (Whiplash, 2026, en portugais)",
   "url": "https://whiplash.net/materias/cds/376492-shaman.html",
   "album": "ritual"
  },
  "rift": {
   "court": "Mariutti (2022)",
   "titre": "Luis Mariutti sur Fairy Tale (Whiplash, 2022, en portugais)",
   "url": "https://whiplash.net/materias/news_723/337963-andrematos.html",
   "album": "ritual"
  },
  "ritr": {
   "court": "paroles traduites",
   "titre": "Paroles de l’album traduites (Whiplash, en portugais)",
   "url": "https://whiplash.net/materias/traducoes/004714-shaman.html",
   "album": "ritual"
  },
  "ri2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Here I Am (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-here-i-am-96391",
   "album": "ritual"
  },
  "ri3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Distant Thunder (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-distant-thunder-96392",
   "album": "ritual"
  },
  "ri4": {
   "court": "paroles",
   "titre": "Transcription des paroles de For Tomorrow (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-for-tomorrow-96393",
   "album": "ritual"
  },
  "ri5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Time Will Come (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-time-will-come-96394",
   "album": "ritual"
  },
  "ri6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Over Your Head (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-over-your-head-96395",
   "album": "ritual"
  },
  "ri7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Fairy Tale (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-fairy-tale-96396",
   "album": "ritual"
  },
  "ri8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Blind Spell (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-blind-spell-96397",
   "album": "ritual"
  },
  "ri9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Ritual (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-ritual-96398",
   "album": "ritual"
  },
  "ri10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Pride (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-pride-96399",
   "album": "ritual"
  },
  "richa": {
   "court": "Wikipédia",
   "titre": "Chamanisme, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Chamanisme",
   "album": ""
  },
  "ripeu": {
   "court": "Wikipédia",
   "titre": "Premier peuplement de l’Amérique, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Premier_peuplement_de_l%27Am%C3%A9rique",
   "album": ""
  },
  "riand": {
   "court": "Wikipédia",
   "titre": "Musique andine, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Musique_andine",
   "album": ""
  },
  "riwes": {
   "court": "Wikipédia",
   "titre": "Western spaghetti, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Western_spaghetti",
   "album": ""
  },
  "ritch": {
   "court": "Wikipédia",
   "titre": "Piotr Ilitch Tchaïkovski, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Piotr_Ilitch_Tcha%C3%AFkovski",
   "album": ""
  },
  "rifau": {
   "court": "Wikipédia",
   "titre": "Faust (Goethe), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Faust_(Goethe)",
   "album": ""
  },
  "ridil": {
   "court": "Wikipédia",
   "titre": "Dilruba, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Dilruba",
   "album": ""
  },
  "ricor": {
   "court": "Wikipédia",
   "titre": "Great Highland bagpipe, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Great_Highland_bagpipe",
   "album": ""
  },
  "ricog": {
   "court": "Wikipédia",
   "titre": "Cornemuse, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Cornemuse",
   "album": ""
  },
  "ridar": {
   "court": "Wikipédia",
   "titre": "Darbouka, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Darbouka",
   "album": ""
  },
  "rirou": {
   "court": "Wikipédia (en)",
   "titre": "Wheel of Fortune (medieval), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Wheel_of_Fortune_(medieval)",
   "album": ""
  },
  "rndc": {
   "court": "crédits du disque",
   "titre": "Crédits du disque (Discogs, en anglais)",
   "url": "https://www.discogs.com/release/595024-Shaman-Reason",
   "album": "reason"
  },
  "rnig": {
   "court": "Igor Miranda (2025)",
   "titre": "L’histoire de l’album (Igor Miranda, 2025, en portugais)",
   "url": "https://igormiranda.com.br/2025/05/shaman-reason-album-historia/",
   "album": "reason"
  },
  "rnit": {
   "court": "Matos (2005)",
   "titre": "Andre Matos sur l’album (Metal.it, 2005, en italien)",
   "url": "https://www.metal.it/interview.aspx/17/shaaman-andre-matos-vocals/",
   "album": "reason"
  },
  "rnch": {
   "court": "Chromatique (2005)",
   "titre": "Critique de l’album (Chromatique, 2005)",
   "url": "http://chromatique.net/chroniques/item/661-Reason",
   "album": "reason"
  },
  "rn1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Turn Away (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-turn-away-96400",
   "album": "reason"
  },
  "rn2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Reason (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-reason-96401",
   "album": "reason"
  },
  "rn3": {
   "court": "paroles",
   "titre": "Paroles de More (Letras)",
   "url": "https://www.letras.mus.br/shaman/more/",
   "album": "reason"
  },
  "rn4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Innocence (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-innocence-96403",
   "album": "reason"
  },
  "rn5": {
   "court": "paroles",
   "titre": "Paroles de Scarred Forever (Letras)",
   "url": "https://www.letras.mus.br/shaman/143676/",
   "album": "reason"
  },
  "rn6": {
   "court": "paroles",
   "titre": "Transcription des paroles de In the Night (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-in-the-night-96405",
   "album": "reason"
  },
  "rn7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Rough Stone (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-rough-stone-96406",
   "album": "reason"
  },
  "rn8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Iron Soul (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-iron-soul-96407",
   "album": "reason"
  },
  "rn9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Trail of Tears (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-trail-of-tears-96408",
   "album": "reason"
  },
  "rn10": {
   "court": "paroles",
   "titre": "Paroles de Born to Be (Letras)",
   "url": "https://www.letras.mus.br/shaman/143670/",
   "album": "reason"
  },
  "rnmor": {
   "court": "Wikipédia (en)",
   "titre": "More (The Sisters of Mercy), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/More_(The_Sisters_of_Mercy_song)",
   "album": ""
  },
  "rnsom": {
   "court": "Wikipédia",
   "titre": "The Sisters of Mercy, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/The_Sisters_of_Mercy",
   "album": ""
  },
  "rntot": {
   "court": "Wikipédia (en)",
   "titre": "Total Eclipse of the Heart, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Total_Eclipse_of_the_Heart",
   "album": ""
  },
  "rnsit": {
   "court": "Wikipédia",
   "titre": "Sitar, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Sitar",
   "album": ""
  },
  "rnang": {
   "court": "Wikipédia",
   "titre": "Ange déchu, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ange_d%C3%A9chu",
   "album": ""
  },
  "rnpis": {
   "court": "Wikipédia",
   "titre": "Piste des larmes, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Piste_des_larmes",
   "album": ""
  },
  "rncou": {
   "court": "Wikipédia",
   "titre": "Sainte Couronne, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Sainte_Couronne",
   "album": ""
  },
  "imdc": {
   "court": "crédits du disque",
   "titre": "Crédits du disque (Discogs, en anglais)",
   "url": "https://www.discogs.com/release/13409967-Shaman-Immortal",
   "album": "immortal"
  },
  "imit": {
   "court": "Confessori (2007)",
   "titre": "Ricardo Confessori sur l’album (Metalitalia, 2007, en italien)",
   "url": "https://metalitalia.com/intervista/shaman-la-rinascita-degli-sciamani/",
   "album": "immortal"
  },
  "imwh": {
   "court": "Whiplash (2008)",
   "titre": "Critique de l’album (Whiplash, 2008, en portugais)",
   "url": "https://whiplash.net/materias/cds/077124-shaman.html",
   "album": "immortal"
  },
  "imra": {
   "court": "Rafabasa (2007)",
   "titre": "Critique de l’album (Rafabasa, 2007, en espagnol)",
   "url": "https://www.rafabasa.com/2007/12/18/shaman-immortal/",
   "album": "immortal"
  },
  "im2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Inside Chains (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-inside-chains-168488",
   "album": "immortal"
  },
  "im3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Tribal by Blood (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-tribal-by-blood-168489",
   "album": "immortal"
  },
  "im4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Immortal (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-immortal-168490",
   "album": "immortal"
  },
  "im5": {
   "court": "paroles",
   "titre": "Transcription des paroles de One Life (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-one-life-168491",
   "album": "immortal"
  },
  "im6": {
   "court": "paroles",
   "titre": "Transcription des paroles de In the Dark (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-in-the-dark-168492",
   "album": "immortal"
  },
  "im7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Strength (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-strenght-168493",
   "album": "immortal"
  },
  "im8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Freedom (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-freedom-168494",
   "album": "immortal"
  },
  "im9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Never Yield! (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-never-yield-168495",
   "album": "immortal"
  },
  "im10": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Yellow Brick Road (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaman-the-yellow-brick-road-168496",
   "album": "immortal"
  },
  "imhb": {
   "court": "Headbangers News (2023)",
   "titre": "Le premier single de l’album (Headbangers News, 2023, en portugais)",
   "url": "https://www.headbangersnews.com.br/noticias/finally-home-apos-15-anos-bianchi-quesada-mancini-e-di-sarno-se-reunem-para-relembrar-musicas-de-immortal-e-origins-do-shaman-em-lancamento-acustico/",
   "album": "immortal"
  },
  "imflm": {
   "court": "Wikipédia (en)",
   "titre": "The Wizard of Oz, le film de 1939, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Wizard_of_Oz_(1939_film)",
   "album": ""
  },
  "imkic": {
   "court": "Wikipédia",
   "titre": "Kichwa, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Kichwa",
   "album": ""
  },
  "imchm": {
   "court": "Wikipédia",
   "titre": "Chamanisme, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Chamanisme",
   "album": ""
  },
  "imand": {
   "court": "Wikipédia",
   "titre": "Musique andine, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Musique_andine",
   "album": ""
  },
  "imcav": {
   "court": "Wikipédia",
   "titre": "Allégorie de la caverne, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/All%C3%A9gorie_de_la_caverne",
   "album": ""
  },
  "imoz": {
   "court": "Wikipédia",
   "titre": "Le Magicien d’Oz, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Le_Magicien_d%27Oz",
   "album": ""
  },
  "imybr": {
   "court": "Wikipédia (en)",
   "titre": "Yellow brick road, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Yellow_brick_road",
   "album": ""
  },
  "ordc": {
   "court": "crédits du disque",
   "titre": "Crédits du disque (Discogs, en anglais)",
   "url": "https://www.discogs.com/release/4451096-Shaman-Origins",
   "album": "origins"
  },
  "orma": {
   "court": "Metal Archives",
   "titre": "Fiche de l’album et musiciens invités (Metal Archives, en anglais)",
   "url": "https://www.metal-archives.com/albums/Shaman/Origins/271934",
   "album": "origins"
  },
  "orit": {
   "court": "Confessori (TrueMetal)",
   "titre": "Ricardo Confessori sur l’album (TrueMetal, en italien)",
   "url": "https://www.truemetal.it/heavy-metal-news/shaman-ricardo-confessori-10519",
   "album": "origins"
  },
  "orbl": {
   "court": "Blabbermouth (2010)",
   "titre": "L’histoire de l’album racontée par le groupe (Blabbermouth, 2010, en anglais)",
   "url": "https://blabbermouth.net/news/shaman-new-song-available-for-streaming",
   "album": "origins"
  },
  "orrb": {
   "court": "Bianchi (RockBizz)",
   "titre": "Thiago Bianchi sur l’histoire d’Amagat (RockBizz, en portugais)",
   "url": "https://www.rockbizz.com.br/shaman-angra-entrevista/",
   "album": "origins"
  },
  "orri": {
   "court": "Rise! (2011)",
   "titre": "Critique de l’album, chanson par chanson (Rise!, 2011, en espagnol)",
   "url": "https://risemetal.com/2011/08/02/reviews-de-cds-shaman-origins/",
   "album": "origins"
  },
  "orl2": {
   "court": "Last.fm",
   "titre": "Le passage de l’histoire lié à Lethal Awakening (Last.fm, en anglais)",
   "url": "https://www.last.fm/music/Shaman/_/Lethal+Awakening",
   "album": "origins"
  },
  "orl3": {
   "court": "Last.fm",
   "titre": "Le passage de l’histoire lié à Inferno Veil (Last.fm, en anglais)",
   "url": "https://www.last.fm/music/Shaman/_/Inferno+Veil/+wiki",
   "album": "origins"
  },
  "or2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lethal Awakening (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-lethal-awakening-168479",
   "album": "origins"
  },
  "or3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Inferno Veil (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-inferno-veil-168480",
   "album": "origins"
  },
  "or4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Ego Pt. 1 (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-ego-%28part-i%29-168481",
   "album": "origins"
  },
  "or5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Ego Pt. 2 (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-ego-%28part-ii%29-168482",
   "album": "origins"
  },
  "or6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Finally Home (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-finnaly-home-168483",
   "album": "origins"
  },
  "or7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Rising Up to Life (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-rising-up-your-life-168484",
   "album": "origins"
  },
  "or8": {
   "court": "paroles",
   "titre": "Transcription des paroles de No Mind (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-no-mind-168485",
   "album": "origins"
  },
  "or9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Blind Messiah (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-blind-messiah-168486",
   "album": "origins"
  },
  "or10": {
   "court": "paroles",
   "titre": "Transcription des paroles de S.S.D. (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/shaaman-signed%2c-sealed-delivered-168487",
   "album": "origins"
  },
  "orcz": {
   "court": "Czaplicka (1914)",
   "titre": "Le chamanisme en Sibérie, par l’anthropologue Maria Czaplicka (1914, en anglais)",
   "url": "https://sacred-texts.com/sha/sis/sis04.htm",
   "album": ""
  },
  "orchm": {
   "court": "Wikipédia",
   "titre": "Chamanisme, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Chamanisme",
   "album": ""
  },
  "orsib": {
   "court": "Wikipédia",
   "titre": "Chamanisme en Sibérie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Chamanisme_en_Sib%C3%A9rie",
   "album": ""
  },
  "ornar": {
   "court": "Wikipédia",
   "titre": "Narcisse, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Narcisse_(mythologie)",
   "album": ""
  },
  "orand": {
   "court": "Wikipédia",
   "titre": "Musique andine, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Musique_andine",
   "album": ""
  },
  "orjes": {
   "court": "Wikipédia",
   "titre": "Jésus de Nazareth, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/J%C3%A9sus_de_Nazareth",
   "album": ""
  },
  "ortwi": {
   "court": "Wikipédia",
   "titre": "La Quatrième Dimension, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/La_Quatri%C3%A8me_Dimension_(s%C3%A9rie_t%C3%A9l%C3%A9vis%C3%A9e)",
   "album": ""
  },
  "orcom": {
   "court": "Wikipédia",
   "titre": "Livre de la prière commune, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Livre_de_la_pri%C3%A8re_commune",
   "album": ""
  },
  "orash": {
   "court": "GotQuestions",
   "titre": "D’où vient « ashes to ashes, dust to dust » (GotQuestions, en anglais)",
   "url": "https://www.gotquestions.org/ashes-to-ashes-dust-to-dust.html",
   "album": ""
  },
  "orssd": {
   "court": "Phrase Finder",
   "titre": "Origine de l’expression « signed, sealed, and delivered » (The Phrase Finder, en anglais)",
   "url": "https://www.phrases.org.uk/bulletin_board/47/messages/154.html",
   "album": ""
  },
  "orkur": {
   "court": "Wikipédia (en)",
   "titre": "Kurenai, la chanson de X Japan, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Kurenai_(song)",
   "album": ""
  },
  "reci": {
   "court": "Cifra Club (2005)",
   "titre": "Shaman change de nom (Cifra Club, 2005, en portugais)",
   "url": "https://www.cifraclub.com.br/blog/shaman-muda-de-nome-para-evitar-problemas-de-patente/",
   "album": "reason"
  },
  "sadc": {
   "court": "crédits du disque",
   "titre": "Crédits du disque (Discogs, en anglais)",
   "url": "https://www.discogs.com/release/22880378-Shaman-Rescue",
   "album": "rescue"
  },
  "saan": {
   "court": "site d’Alírio Netto",
   "titre": "Présentation de l’album (site d’Alírio Netto, 2022, en portugais)",
   "url": "https://alirionetto.com/website/shaman-lanca-novo-album-rescue-ouca-agora/",
   "album": "rescue"
  },
  "sabr": {
   "court": "Big Rock N’ Roll (2022)",
   "titre": "Critique de l’album, chanson par chanson (Big Rock N’ Roll, 2022, en portugais)",
   "url": "https://www.bigrockandroll.com/2022/04/album-reviews-shaman-rescue-2022.html",
   "album": "rescue"
  },
  "sacb": {
   "court": "Correio Braziliense (2020)",
   "titre": "Alírio Netto sur Brand New Me (Correio Braziliense, 2020, en portugais)",
   "url": "https://www.correiobraziliense.com.br/app/noticia/diversao-e-arte/2020/03/13/interna_diversao_arte,834113/alirio-netto-shaman-brand-new-me.shtml",
   "album": "rescue"
  },
  "sawm": {
   "court": "Wikimetal (2022)",
   "titre": "L’hommage à Andre Matos dans Gone Too Soon (Wikimetal, 2022, en anglais)",
   "url": "https://www.wikimetal.com.br/en/shaman-video-clip-gone-to-soon/",
   "album": "rescue"
  },
  "sacl": {
   "court": "site de R. Confessori",
   "titre": "Le clip de The “I” Inside (site de Ricardo Confessori, 2022, en portugais)",
   "url": "https://www.ricardoconfessori.com/site/shaman-lanca-musica-e-videoclipe-de-the-i-inside/",
   "album": "rescue"
  },
  "sa2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Time Is Running Out (Letras)",
   "url": "https://www.letras.com.br/shaman/time-is-running-out",
   "album": "rescue"
  },
  "sa3": {
   "court": "paroles",
   "titre": "Transcription des paroles de The “I” Inside (Letras)",
   "url": "https://www.letras.com.br/shaman/the-i-inside",
   "album": "rescue"
  },
  "sa4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Don’t Let It Rain (Letras)",
   "url": "https://www.letras.com.br/shaman/dont-let-it-rain",
   "album": "rescue"
  },
  "sa5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Where Are You Now? (Letras)",
   "url": "https://www.letras.com.br/shaman/where-are-you-now",
   "album": "rescue"
  },
  "sa6": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Spirit (Letras)",
   "url": "https://www.letras.com.br/shaman/the-spirit",
   "album": "rescue"
  },
  "sa7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Gone Too Soon (Letras)",
   "url": "https://www.letras.com.br/shaman/gone-too-soon",
   "album": "rescue"
  },
  "sa8": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Boundaries of Heaven (Letras)",
   "url": "https://www.letras.com.br/shaman/the-boundaries-of-heaven",
   "album": "rescue"
  },
  "sa9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Brand New Me (Letras)",
   "url": "https://www.letras.com.br/shaman/brand-new-me",
   "album": "rescue"
  },
  "sa10": {
   "court": "paroles",
   "titre": "Transcription des paroles de What If? (Letras)",
   "url": "https://www.letras.com.br/shaman/what-if",
   "album": "rescue"
  },
  "sa12": {
   "court": "paroles",
   "titre": "Transcription des paroles de Resilience (Letras)",
   "url": "https://www.letras.com.br/shaman/resilience",
   "album": "rescue"
  },
  "samat": {
   "court": "Wikipédia (en)",
   "titre": "Andre Matos, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Andre_Matos",
   "album": ""
  },
  "sachm": {
   "court": "Wikipédia",
   "titre": "Chamanisme, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Chamanisme",
   "album": ""
  },
  "sadeu": {
   "court": "Wikipédia",
   "titre": "Modèle de Kübler-Ross, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Mod%C3%A8le_de_K%C3%BCbler-Ross",
   "album": ""
  },
  "sabot": {
   "court": "Songfacts",
   "titre": "L’expression « die with your boots on » et la chanson d’Iron Maiden (Songfacts, en anglais)",
   "url": "https://www.songfacts.com/facts/iron-maiden/die-with-your-boots-on",
   "album": ""
  },
  "saacr": {
   "court": "Wikipédia (en)",
   "titre": "Angels Cry, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Angels_Cry_(album)",
   "album": ""
  },
  "sarit": {
   "court": "Wikipédia (en)",
   "titre": "Ritual, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ritual_(Shaman_album)",
   "album": ""
  },
  "satbf": {
   "court": "Wikipédia (en)",
   "titre": "Time to Be Free, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Time_to_Be_Free",
   "album": ""
  },
  "wfpar": {
   "court": "paroles",
   "titre": "Transcription des paroles de When Forever Comes (Letras)",
   "url": "https://www.letras.mus.br/shaman/when-forever-comes/",
   "album": "whenforever"
  },
  "wfyt": {
   "court": "chaîne officielle de Shaman",
   "titre": "Le clip, ses crédits et sa présentation (chaîne officielle de Shaman, 2026, en portugais et en anglais)",
   "url": "https://www.youtube.com/watch?v=0xddGIPHENI",
   "album": "whenforever"
  },
  "wfmt": {
   "court": "Mariutti Team Zine (2026)",
   "titre": "Entretien avec le groupe sur son retour (Mariutti Team Zine, 2026, en portugais)",
   "url": "https://www.mariuttiteam.com/entrevistashaman9",
   "album": "whenforever"
  },
  "wfrr": {
   "court": "89 Rádio Rock (2026)",
   "titre": "Le retour de Shaman et le sens de la chanson (89 Rádio Rock, 2026, en portugais)",
   "url": "https://www.radiorock.com.br/noticias/shaman-volta-nova-formacao-hugo-mariutti-ricardo-confessori",
   "album": "whenforever"
  },
  "wfcpi": {
   "court": "CPI-Acre",
   "titre": "Le peuple shawãdawa (Comissão Pró-Indígenas do Acre, en portugais)",
   "url": "https://cpiacre.org.br/shawadawa/",
   "album": ""
  },
  "wfpib": {
   "court": "Povos Indígenas no Brasil",
   "titre": "Le peuple Arara Shawãdawa (Povos Indígenas no Brasil, en portugais)",
   "url": "https://pib.socioambiental.org/pt/Povo:Arara_Shaw%C3%A3dawa",
   "album": ""
  },
  "wfhap": {
   "court": "Wikipédia (en)",
   "titre": "Happy ending, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Happy_ending",
   "album": ""
  },
  "wfchm": {
   "court": "Wikipédia",
   "titre": "Chamanisme, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Chamanisme",
   "album": ""
  },
  "wfrit": {
   "court": "Wikipédia (en)",
   "titre": "Ritual, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ritual_(Shaman_album)",
   "album": ""
  },
  "avwp": {
   "court": "Wikipédia (en)",
   "titre": "The Metal Opera : chanteurs, personnages et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Metal_Opera",
   "album": "metalopera"
  },
  "avde": {
   "court": "Wikipédia (de)",
   "titre": "The Metal Opera : l’histoire et ses sources, Wikipédia (en allemand)",
   "url": "https://de.wikipedia.org/wiki/The_Metal_Opera",
   "album": "metalopera"
  },
  "avwd": {
   "court": "W Defender (2020)",
   "titre": "L’histoire racontée chanson par chanson (The W Defender, 2020, en anglais)",
   "url": "https://www.wdefender.com/2020/04/concept-corner-avantasia-metal-opera.html",
   "album": "metalopera"
  },
  "avbw": {
   "court": "BraveWords",
   "titre": "Entretien avec Tobias Sammet (BraveWords, en anglais)",
   "url": "https://bravewords.com/news/avantasia-the-metal-opera-part-ii-tobias-sammet-delivers-the-goods/",
   "album": "metalopera"
  },
  "avnom": {
   "court": "Wikipédia (en)",
   "titre": "Avantasia, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Avantasia",
   "album": ""
  },
  "av2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Reach Out for the Light (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-reach-out-for-the-light-2330",
   "album": "metalopera"
  },
  "av3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Serpents in Paradise (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-serpents-in-paradise-2331",
   "album": "metalopera"
  },
  "av4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Malleus Maleficarum (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-malleus-maleficarum-2332",
   "album": "metalopera"
  },
  "av5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Breaking Away (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-breaking-away-2333",
   "album": "metalopera"
  },
  "av6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Farewell (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-farewell-2334",
   "album": "metalopera"
  },
  "av7": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Glory of Rome (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-glory-of-rome-2335",
   "album": "metalopera"
  },
  "av9": {
   "court": "paroles",
   "titre": "Transcription des paroles d’Avantasia (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-avantasia-2336",
   "album": "metalopera"
  },
  "av11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Inside (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-inside-2337",
   "album": "metalopera"
  },
  "av12": {
   "court": "paroles",
   "titre": "Transcription des paroles de Sign of the Cross (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-sign-of-the-cross-2338",
   "album": "metalopera"
  },
  "av13": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Tower (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-tower-2339",
   "album": "metalopera"
  },
  "avmal": {
   "court": "Wikipédia",
   "titre": "Malleus Maleficarum, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Malleus_Maleficarum",
   "album": ""
  },
  "avful": {
   "court": "Wikipédia (en)",
   "titre": "Fulda witch trials, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Fulda_witch_trials",
   "album": ""
  },
  "avbic": {
   "court": "Wikipédia (de)",
   "titre": "Johann Adam von Bicken, Wikipédia (en allemand)",
   "url": "https://de.wikipedia.org/wiki/Johann_Adam_von_Bicken",
   "album": ""
  },
  "avcle": {
   "court": "Wikipédia",
   "titre": "Clément VIII, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Cl%C3%A9ment_VIII",
   "album": ""
  },
  "avdom": {
   "court": "Wikipédia",
   "titre": "Ordre des Prêcheurs, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ordre_des_Pr%C3%AAcheurs",
   "album": ""
  },
  "avdru": {
   "court": "Wikipédia",
   "titre": "Druide, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Druide",
   "album": ""
  },
  "avcer": {
   "court": "Wikipédia",
   "titre": "Cromlech, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Cromlech",
   "album": ""
  },
  "avava": {
   "court": "Wikipédia",
   "titre": "Avalon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Avalon",
   "album": ""
  },
  "avgno": {
   "court": "Wikipédia",
   "titre": "Gnosticisme, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Gnosticisme",
   "album": ""
  },
  "avhad": {
   "court": "Wikipédia",
   "titre": "Hadès, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Had%C3%A8s",
   "album": ""
  },
  "avmam": {
   "court": "Wikipédia",
   "titre": "Mammon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Mammon",
   "album": ""
  },
  "avhor": {
   "court": "Wikipédia",
   "titre": "Mont Horeb, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Mont_Horeb",
   "album": ""
  },
  "avsig": {
   "court": "Wikipédia",
   "titre": "Signe de croix, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Signe_de_croix",
   "album": ""
  },
  "avcat": {
   "court": "Wikipédia",
   "titre": "Catacombes de Rome, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Catacombes_de_Rome",
   "album": ""
  },
  "avkos": {
   "court": "Wikipédia",
   "titre": "Guerre du Kosovo, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Guerre_du_Kosovo",
   "album": ""
  },
  "avelf": {
   "court": "Wikipédia",
   "titre": "Elfe, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Elfe",
   "album": ""
  },
  "avnai": {
   "court": "Wikipédia",
   "titre": "Nain (mythologie), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Nain_(mythologie)",
   "album": ""
  },
  "avapo": {
   "court": "Wikipédia",
   "titre": "Apocalypse, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Apocalypse",
   "album": ""
  },
  "avluc": {
   "court": "Wikipédia",
   "titre": "Lucifer, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Lucifer",
   "album": ""
  },
  "avkin": {
   "court": "Wikipédia (en)",
   "titre": "Kingdom of Madness, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Kingdom_of_Madness_(Edguy_album)",
   "album": ""
  },
  "awwp": {
   "court": "Wikipédia (en)",
   "titre": "The Metal Opera Part II : chanteurs et personnages, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Metal_Opera_Part_II",
   "album": "metalopera2"
  },
  "awde": {
   "court": "Wikipédia (de)",
   "titre": "The Metal Opera Part II : l’histoire et ses sources, Wikipédia (en allemand)",
   "url": "https://de.wikipedia.org/wiki/The_Metal_Opera_Part_II",
   "album": "metalopera2"
  },
  "awa2": {
   "court": "récit de l’album",
   "titre": "Le récit de l’acte 2, scène par scène (Angelfire, en anglais)",
   "url": "https://www.angelfire.com/trek/hmlyrics/avantasia/act2two.htm",
   "album": "metalopera2"
  },
  "awpa": {
   "court": "Pub Azzurro",
   "titre": "L’histoire complète des deux albums (Pub Azzurro, en espagnol)",
   "url": "http://www.pubazzurro.com/avantasia-la-opera-del-metal/",
   "album": "metalopera2"
  },
  "aw1": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Seven Angels (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-seven-angels-2340",
   "album": "metalopera2"
  },
  "aw2": {
   "court": "paroles",
   "titre": "Transcription des paroles de No Return (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-no-return-2341",
   "album": "metalopera2"
  },
  "aw3": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Looking Glass (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-looking-glass-2342",
   "album": "metalopera2"
  },
  "aw4": {
   "court": "paroles",
   "titre": "Transcription des paroles de In Quest For (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-in-quest-for-2343",
   "album": "metalopera2"
  },
  "aw5": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Final Sacrifice (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-final-sacrifice-2344",
   "album": "metalopera2"
  },
  "aw6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Neverland (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-neverland-2345",
   "album": "metalopera2"
  },
  "aw7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Anywhere (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-anywhere-2346",
   "album": "metalopera2"
  },
  "aw8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Chalice of Agony (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-chalice-of-agony-2347",
   "album": "metalopera2"
  },
  "aw9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Memory (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-memory-2348",
   "album": "metalopera2"
  },
  "aw10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Into the Unknown (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-into-the-unknown-2349",
   "album": "metalopera2"
  },
  "awbab": {
   "court": "Wikipédia (en)",
   "titre": "Whore of Babylon, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Whore_of_Babylon",
   "album": ""
  },
  "awlac": {
   "court": "Wikipédia (en)",
   "titre": "Lake of fire, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lake_of_fire",
   "album": ""
  },
  "awcan": {
   "court": "Wikipédia",
   "titre": "Canon de Pachelbel, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Canon_de_Pachelbel",
   "album": ""
  },
  "awarb": {
   "court": "Wikipédia",
   "titre": "Arbre de la connaissance du bien et du mal, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Arbre_de_la_connaissance_du_bien_et_du_mal",
   "album": ""
  },
  "awnev": {
   "court": "Wikipédia",
   "titre": "Pays imaginaire (Peter Pan), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Pays_imaginaire_(Peter_Pan)",
   "album": ""
  },
  "awpet": {
   "court": "Wikipédia",
   "titre": "Peter Pan, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Peter_Pan",
   "album": ""
  },
  "awalc": {
   "court": "Wikipédia",
   "titre": "Alchimie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Alchimie",
   "album": ""
  },
  "bswp": {
   "court": "Wikipédia (en)",
   "titre": "The Scarecrow : chanteurs, durées et idée de départ, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Scarecrow_(album)",
   "album": "scarecrow"
  },
  "bsbb": {
   "court": "BallBuster (2008)",
   "titre": "Entretien avec Tobias Sammet (BallBuster Music, 2008, en anglais)",
   "url": "https://ballbustermusic.com/2008/02/08/interview-avantasias-tobias-sammet/",
   "album": "scarecrow"
  },
  "bsmr": {
   "court": "Metal-Rules (2008)",
   "titre": "Entretien avec Tobias Sammet (Metal-Rules, 2008, en anglais)",
   "url": "https://www.metal-rules.com/2008/03/27/avantasia-tobias-sammet/",
   "album": "scarecrow"
  },
  "bsgr": {
   "court": "La Grosse Radio",
   "titre": "Entretien avec Tobias Sammet sur la suite de l’histoire (La Grosse Radio)",
   "url": "https://www.lagrosseradio.com/webzine-metal/p2668-tobias-sammet-leader-du-projet-avantasia/",
   "album": "scarecrow"
  },
  "bspe": {
   "court": "site de fans",
   "titre": "Les personnages et leurs chanteurs (site de fans, en anglais)",
   "url": "https://tobiassammet-edguyavantasia.tumblr.com/TheScarecrow",
   "album": "scarecrow"
  },
  "bsrl": {
   "court": "rôles",
   "titre": "Les paroles de The Scarecrow avec les rôles (Lyrics Translate, en anglais)",
   "url": "https://lyricstranslate.com/en/avantasia-scarecrow-lyrics.html",
   "album": "scarecrow"
  },
  "bs1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Twisted Mind (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-twisted-mind-2319",
   "album": "scarecrow"
  },
  "bs2": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Scarecrow (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-scarecrow-2320",
   "album": "scarecrow"
  },
  "bs3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Shelter from the Rain (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-shelter-from-the-rain-2321",
   "album": "scarecrow"
  },
  "bs4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Carry Me Over (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-carry-me-over-2322",
   "album": "scarecrow"
  },
  "bs5": {
   "court": "paroles",
   "titre": "Transcription des paroles de What Kind of Love (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-what-kind-of-love-2323",
   "album": "scarecrow"
  },
  "bs6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Another Angel Down (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-another-angel-down-2324",
   "album": "scarecrow"
  },
  "bs7": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Toy Master (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-toy-master-2325",
   "album": "scarecrow"
  },
  "bs8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Devil in the Belfry (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-devil-in-the-belfry-2326",
   "album": "scarecrow"
  },
  "bs9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Cry Just a Little (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-cry-just-a-little-2327",
   "album": "scarecrow"
  },
  "bs10": {
   "court": "paroles",
   "titre": "Transcription des paroles de I Don’t Believe in Your Love (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-i-dont-believe-in-your-love-2328",
   "album": "scarecrow"
  },
  "bs11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lost in Space (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-lost-in-space-2329",
   "album": "scarecrow"
  },
  "bsfau": {
   "court": "Wikipédia",
   "titre": "Faust (Goethe), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Faust_(Goethe)",
   "album": ""
  },
  "bsica": {
   "court": "Wikipédia",
   "titre": "Icare, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Icare",
   "album": ""
  },
  "bsang": {
   "court": "Wikipédia",
   "titre": "Ange déchu, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ange_d%C3%A9chu",
   "album": ""
  },
  "bsedw": {
   "court": "Wikipédia",
   "titre": "Edward aux mains d’argent, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Edward_aux_mains_d%27argent",
   "album": ""
  },
  "bsnef": {
   "court": "Wikipédia (en)",
   "titre": "Ship of fools, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ship_of_fools",
   "album": ""
  },
  "bscor": {
   "court": "Wikipédia (en)",
   "titre": "1 Corinthians 13, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/1_Corinthians_13",
   "album": ""
  },
  "bsnui": {
   "court": "Wikipédia (en)",
   "titre": "It was a dark and stormy night, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/It_was_a_dark_and_stormy_night",
   "album": ""
  },
  "bsroc": {
   "court": "Wikipédia",
   "titre": "The Rocky Horror Picture Show, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/The_Rocky_Horror_Picture_Show",
   "album": ""
  },
  "bsali": {
   "court": "Wikipédia",
   "titre": "Les Aventures d’Alice au pays des merveilles, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Aventures_d%27Alice_au_pays_des_merveilles",
   "album": ""
  },
  "bsgra": {
   "court": "Wikipédia",
   "titre": "Graal, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Graal",
   "album": ""
  },
  "bspoe": {
   "court": "Wikipédia (en)",
   "titre": "The Devil in the Belfry, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Devil_in_the_Belfry",
   "album": ""
  },
  "bsmes": {
   "court": "Wikipédia",
   "titre": "Messie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Messie",
   "album": ""
  },
  "bster": {
   "court": "Wikipédia",
   "titre": "Terre promise, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Terre_promise_(religion)",
   "album": ""
  },
  "bsbab": {
   "court": "Wikipédia",
   "titre": "Babylone, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Babylone",
   "album": ""
  },
  "btwp": {
   "court": "Wikipédia (en)",
   "titre": "The Wicked Symphony : chanteurs et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Wicked_Symphony",
   "album": "wickedsymphony"
  },
  "btmi": {
   "court": "Metalitalia (2010)",
   "titre": "Les deux albums titre par titre et entretien avec Tobias Sammet (Metalitalia, 2010, en italien)",
   "url": "https://metalitalia.com/articolo/avantasia-the-wicked-symphony-e-angel-of-babylon-traccia-per-traccia-e-intervista-con-tobias-sammet/",
   "album": "wickedsymphony"
  },
  "btgr": {
   "court": "La Grosse Radio",
   "titre": "Entretien avec Tobias Sammet (La Grosse Radio)",
   "url": "https://www.lagrosseradio.com/webzine-metal/p2668-tobias-sammet-leader-du-projet-avantasia/",
   "album": "wickedsymphony"
  },
  "btpe": {
   "court": "site de fans",
   "titre": "Les personnages et leurs chanteurs (site de fans, en anglais)",
   "url": "https://tobiassammet-edguyavantasia.tumblr.com/TheWickedSymphony&AngelOfBabylon-DeluxeEdition",
   "album": "wickedsymphony"
  },
  "bt1": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Wicked Symphony (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-wicked-symphony-2308",
   "album": "wickedsymphony"
  },
  "bt2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Wastelands (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-wastelands-2309",
   "album": "wickedsymphony"
  },
  "bt3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Scales of Justice (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-scales-of-justice-2310",
   "album": "wickedsymphony"
  },
  "bt4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Dying for an Angel (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-dying-for-an-angel-2311",
   "album": "wickedsymphony"
  },
  "bt5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Blizzard on a Broken Mirror (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-blizzard-on-a-broken-mirror-2312",
   "album": "wickedsymphony"
  },
  "bt6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Runaway Train (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-runaway-train-2313",
   "album": "wickedsymphony"
  },
  "bt7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Crestfallen (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-crestfallen-2314",
   "album": "wickedsymphony"
  },
  "bt8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Forever Is a Long Time (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-forever-is-a-long-time-2315",
   "album": "wickedsymphony"
  },
  "bt9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Black Wings (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-black-wings-2316",
   "album": "wickedsymphony"
  },
  "bt10": {
   "court": "paroles",
   "titre": "Transcription des paroles de States of Matter (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-states-of-matter-2317",
   "album": "wickedsymphony"
  },
  "bt11": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Edge (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-edge-2318",
   "album": "wickedsymphony"
  },
  "btafl": {
   "court": "Wikipédia (en)",
   "titre": "Afflatus, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Afflatus",
   "album": ""
  },
  "btfra": {
   "court": "Wikipédia",
   "titre": "Frankenstein ou le Prométhée moderne, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Frankenstein_ou_le_Prom%C3%A9th%C3%A9e_moderne",
   "album": ""
  },
  "btjus": {
   "court": "Wikipédia (en)",
   "titre": "Lady Justice, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lady_Justice",
   "album": ""
  },
  "btace": {
   "court": "Wikipédia",
   "titre": "Acédie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ac%C3%A9die",
   "album": ""
  },
  "btfor": {
   "court": "Wikipédia (en)",
   "titre": "Fortune favours the bold, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Fortune_favours_the_bold",
   "album": ""
  },
  "bthel": {
   "court": "Wikipédia (en)",
   "titre": "The road to hell is paved with good intentions, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_road_to_hell_is_paved_with_good_intentions",
   "album": ""
  },
  "btque": {
   "court": "Wikipédia",
   "titre": "Who Wants to Live Forever, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Who_Wants_to_Live_Forever",
   "album": ""
  },
  "btver": {
   "court": "Wikipédia",
   "titre": "Vertus cardinales, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Vertus_cardinales",
   "album": ""
  },
  "btkyb": {
   "court": "Wikipédia",
   "titre": "Kybalion, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Kybalion",
   "album": ""
  },
  "btkye": {
   "court": "Wikipédia (en)",
   "titre": "The Kybalion, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Kybalion",
   "album": ""
  },
  "btfau": {
   "court": "Wikipédia",
   "titre": "Faust (Goethe), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Faust_(Goethe)",
   "album": ""
  },
  "btang": {
   "court": "Wikipédia",
   "titre": "Ange déchu, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ange_d%C3%A9chu",
   "album": ""
  },
  "btluc": {
   "court": "TopBible",
   "titre": "Évangile de Luc, chapitre 23, verset 34 (TopBible)",
   "url": "https://topbible.topchretien.com/luc.23.34/S21/",
   "album": ""
  },
  "buwp": {
   "court": "Wikipédia (en)",
   "titre": "Angel of Babylon : chanteurs et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Angel_of_Babylon",
   "album": "angelofbabylon"
  },
  "bumi": {
   "court": "Metalitalia (2010)",
   "titre": "Les deux albums titre par titre et entretien avec Tobias Sammet (Metalitalia, 2010, en italien)",
   "url": "https://metalitalia.com/articolo/avantasia-the-wicked-symphony-e-angel-of-babylon-traccia-per-traccia-e-intervista-con-tobias-sammet/",
   "album": "angelofbabylon"
  },
  "bugr": {
   "court": "La Grosse Radio",
   "titre": "Entretien avec Tobias Sammet (La Grosse Radio)",
   "url": "https://www.lagrosseradio.com/webzine-metal/p2668-tobias-sammet-leader-du-projet-avantasia/",
   "album": "angelofbabylon"
  },
  "bucr": {
   "court": "La Grosse Radio (critique)",
   "titre": "Critique de l’album (La Grosse Radio)",
   "url": "https://www.lagrosseradio.com/webzine-metal/p2772-avantasia-angel-of-babylon/",
   "album": "angelofbabylon"
  },
  "bupe": {
   "court": "site de fans",
   "titre": "Les personnages et leurs chanteurs (site de fans, en anglais)",
   "url": "https://tobiassammet-edguyavantasia.tumblr.com/TheWickedSymphony&AngelOfBabylon-DeluxeEdition",
   "album": "angelofbabylon"
  },
  "bu1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Stargazers (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-stargazers-2297",
   "album": "angelofbabylon"
  },
  "bu2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Angel of Babylon (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-angel-of-babylon-2298",
   "album": "angelofbabylon"
  },
  "bu3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Your Love Is Evil (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-your-love-is-evil-2299",
   "album": "angelofbabylon"
  },
  "bu4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Death Is Just a Feeling (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-death-is-just-a-feeling-2300",
   "album": "angelofbabylon"
  },
  "bu5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Rat Race (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-rat-race-2301",
   "album": "angelofbabylon"
  },
  "bu6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Down in the Dark (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-down-in-the-dark-2302",
   "album": "angelofbabylon"
  },
  "bu7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Blowing Out the Flame (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-blowing-out-the-flame-2303",
   "album": "angelofbabylon"
  },
  "bu8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Symphony of Life (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-symphony-of-life-2304",
   "album": "angelofbabylon"
  },
  "bu9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Alone I Remember (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-alone-i-remember-2305",
   "album": "angelofbabylon"
  },
  "bu10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Promised Land (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-promised-land-ii-2306",
   "album": "angelofbabylon"
  },
  "bu11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Journey to Arcadia (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-journey-to-arcadia-2307",
   "album": "angelofbabylon"
  },
  "bugoe": {
   "court": "WIST",
   "titre": "La réplique de Méphistophélès dans Faust, en allemand et en anglais (WIST)",
   "url": "https://wist.info/goethe-johann/56040/",
   "album": ""
  },
  "bufau": {
   "court": "Wikipédia",
   "titre": "Faust (Goethe), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Faust_(Goethe)",
   "album": ""
  },
  "bubab": {
   "court": "Wikipédia",
   "titre": "Babylone, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Babylone",
   "album": ""
  },
  "buven": {
   "court": "Wikipédia",
   "titre": "Vénus (mythologie), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/V%C3%A9nus_(mythologie)",
   "album": ""
  },
  "buach": {
   "court": "Wikipédia",
   "titre": "Achéron, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ach%C3%A9ron",
   "album": ""
  },
  "buser": {
   "court": "Wikipédia",
   "titre": "Arbre de la connaissance du bien et du mal, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Arbre_de_la_connaissance_du_bien_et_du_mal",
   "album": ""
  },
  "buvol": {
   "court": "Wikipédia",
   "titre": "Voldemort, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Voldemort",
   "album": ""
  },
  "bukub": {
   "court": "Wikipédia",
   "titre": "Kubla Khan, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Kubla_Khan",
   "album": ""
  },
  "bukue": {
   "court": "Wikipédia (en)",
   "titre": "Kubla Khan, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Kubla_Khan",
   "album": ""
  },
  "buter": {
   "court": "Wikipédia",
   "titre": "Terre promise, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Terre_promise_(religion)",
   "album": ""
  },
  "bujer": {
   "court": "Wikipédia",
   "titre": "Jérusalem, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/J%C3%A9rusalem",
   "album": ""
  },
  "buarc": {
   "court": "Wikipédia",
   "titre": "Arcadie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Arcadie",
   "album": ""
  },
  "bupau": {
   "court": "Wikipédia (en)",
   "titre": "Conversion of Paul the Apostle, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Conversion_of_Paul_the_Apostle",
   "album": ""
  },
  "butim": {
   "court": "Wikipédia",
   "titre": "Tim Burton, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Tim_Burton",
   "album": ""
  },
  "bvwp": {
   "court": "Wikipédia (en)",
   "titre": "The Mystery of Time : chanteurs, personnages et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Mystery_of_Time",
   "album": "mysteryoftime"
  },
  "bvhi": {
   "court": "site de fans",
   "titre": "L’histoire de l’album, chanson par chanson (site de fans, en anglais)",
   "url": "https://tobiassammet-edguyavantasia.tumblr.com/TheMysteryOfTime",
   "album": "mysteryoftime"
  },
  "bvgr": {
   "court": "La Grosse Radio (2013)",
   "titre": "Entretien avec Tobias Sammet (La Grosse Radio, 2013)",
   "url": "https://lagrosseradio.com/metal/webzine-metal/interview-metal/p6233-tobias-sammet-leader-d-avantasia.html",
   "album": "mysteryoftime"
  },
  "bvtm": {
   "court": "TrueMetal (2013)",
   "titre": "Entretien avec Tobias Sammet (TrueMetal, 2013, en italien)",
   "url": "https://www.truemetal.it/heavy-metal-news/avantasia-tobias-sammet-2-366508",
   "album": "mysteryoftime"
  },
  "bvmg": {
   "court": "Myglobalmind (2013)",
   "titre": "Entretien avec Tobias Sammet (Myglobalmind, 2013, en anglais)",
   "url": "https://myglobalmind.com/2013/03/23/exclusive-interview-with-tobias-sammet-vocals-avantasia-edguy/",
   "album": "mysteryoftime"
  },
  "bvgh": {
   "court": "Wikipédia (en)",
   "titre": "Ghostlights, la suite de l’histoire, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ghostlights",
   "album": "mysteryoftime"
  },
  "bvnb": {
   "court": "Nuclear Blast (2013)",
   "titre": "Tobias Sammet raconte le tournage du clip (Nuclear Blast, 2013, en anglais)",
   "url": "https://www.nuclearblast.com/blogs/news/avantasia-sleepwalking-video-now-available-2955019",
   "album": "mysteryoftime"
  },
  "bv1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Spectres (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-spectres-84944",
   "album": "mysteryoftime"
  },
  "bv2": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Watchmakers’ Dream (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/Avantasia-The-Watchmaker's-Dream-84945",
   "album": "mysteryoftime"
  },
  "bv3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Black Orchid (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-black-orchid-84946",
   "album": "mysteryoftime"
  },
  "bv4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Where Clock Hands Freeze (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-where-clock-hands-freeze-84947",
   "album": "mysteryoftime"
  },
  "bv5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Sleepwalking (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-sleepwalking-84948",
   "album": "mysteryoftime"
  },
  "bv6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Savior in the Clockwork (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-savior-in-the-clockwork-84949",
   "album": "mysteryoftime"
  },
  "bv7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Invoke the Machine (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-invoke-the-machine-84950",
   "album": "mysteryoftime"
  },
  "bv8": {
   "court": "paroles",
   "titre": "Transcription des paroles de What’s Left of Me (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/Avantasia-What's-Left-of-Me-84951",
   "album": "mysteryoftime"
  },
  "bv9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Dweller in a Dream (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-dweller-in-a-dream-84952",
   "album": "mysteryoftime"
  },
  "bv10": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Great Mystery (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-great-mystery-84953",
   "album": "mysteryoftime"
  },
  "bvver": {
   "court": "Wikipédia",
   "titre": "Jules Verne, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Jules_Verne",
   "album": ""
  },
  "bvfan": {
   "court": "Wikipédia (en)",
   "titre": "Phantasmagoria, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Phantasmagoria",
   "album": ""
  },
  "bvwor": {
   "court": "Wikipédia",
   "titre": "Workhouse, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Workhouse",
   "album": ""
  },
  "bvbab": {
   "court": "Wikipédia",
   "titre": "Tour de Babel, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Tour_de_Babel",
   "album": ""
  },
  "bveme": {
   "court": "Wikipédia",
   "titre": "Table d’émeraude, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Table_d%27%C3%A9meraude",
   "album": ""
  },
  "bvsle": {
   "court": "Wikipédia",
   "titre": "La Légende de Sleepy Hollow, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/La_L%C3%A9gende_de_Sleepy_Hollow",
   "album": ""
  },
  "bvgri": {
   "court": "Wikipédia",
   "titre": "Frères Grimm, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Fr%C3%A8res_Grimm",
   "album": ""
  },
  "bvcou": {
   "court": "Wikipédia (en)",
   "titre": "Cloud cuckoo land, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Cloud_cuckoo_land",
   "album": ""
  },
  "bvois": {
   "court": "Wikipédia",
   "titre": "Les Oiseaux (Aristophane), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Oiseaux_(Aristophane)",
   "album": ""
  },
  "bvzei": {
   "court": "Wikipédia",
   "titre": "Zeitgeist, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Zeitgeist",
   "album": ""
  },
  "bvhaw": {
   "court": "Wikipédia",
   "titre": "Une brève histoire du temps, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Une_br%C3%A8ve_histoire_du_temps",
   "album": ""
  },
  "bvbou": {
   "court": "Wikipédia",
   "titre": "Boule de cristal, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Boule_de_cristal",
   "album": ""
  },
  "ghwp": {
   "court": "Wikipédia (en)",
   "titre": "Ghostlights : chanteurs, personnages, histoire et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ghostlights",
   "album": "ghostlights"
  },
  "ghnb": {
   "court": "Nuclear Blast (2016)",
   "titre": "Tobias Sammet résume l’histoire (Nuclear Blast, 2016, en anglais)",
   "url": "https://www.nuclearblast.com/fr/album/ghostlights",
   "album": "ghostlights"
  },
  "ghmg": {
   "court": "Myglobalmind (2016)",
   "titre": "Entretien avec Tobias Sammet (Myglobalmind, 2016, en anglais)",
   "url": "https://myglobalmind.com/2016/01/27/exclusive-interview-with-tobias-sammet-avantasia-edguy/",
   "album": "ghostlights"
  },
  "ghbw": {
   "court": "BraveWords (2016)",
   "titre": "Tobias Sammet parle de The Haunting (BraveWords, 2016, en anglais)",
   "url": "https://bravewords.com/news/avantasia-frontman-tobias-sammet-on-upcoming-ghostlights-world-tour-its-gonna-be-the-last-time-in-a-very-long-time/",
   "album": "ghostlights"
  },
  "ghro": {
   "court": "Wikipédia (en)",
   "titre": "Mystery of a Blood Red Rose : Meat Loaf et l’Eurovision, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Mystery_of_a_Blood_Red_Rose",
   "album": "ghostlights"
  },
  "gh1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Mystery of a Blood Red Rose (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-mystery-of-a-blood-red-rose-131232",
   "album": "ghostlights"
  },
  "gh2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Let the Storm Descend Upon You (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-let-the-storm-descend-upon-you-131233",
   "album": "ghostlights"
  },
  "gh3": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Haunting (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-haunting-131234",
   "album": "ghostlights"
  },
  "gh4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Seduction of Decay (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-seduction-of-decay-131235",
   "album": "ghostlights"
  },
  "gh5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Ghostlights (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-ghostlights-131236",
   "album": "ghostlights"
  },
  "gh6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Draconian Love (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-draconian-love-131237",
   "album": "ghostlights"
  },
  "gh7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Master of the Pendulum (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-master-of-the-pendulum-131238",
   "album": "ghostlights"
  },
  "gh8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Isle of Evermore (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-isle-of-evermore-131239",
   "album": "ghostlights"
  },
  "gh9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Babylon Vampyres (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-babylon-vampyres-131240",
   "album": "ghostlights"
  },
  "gh10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lucifer (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-lucifer-131241",
   "album": "ghostlights"
  },
  "gh11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Unchain the Light (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-unchain-the-light-131242",
   "album": "ghostlights"
  },
  "gh12": {
   "court": "paroles",
   "titre": "Transcription des paroles de A Restless Heart and Obsidian Skies (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-a-restless-heart-and-obsidian-skies-131243",
   "album": "ghostlights"
  },
  "gh13": {
   "court": "paroles",
   "titre": "Transcription des paroles de Wake Up to the Moon (LyricsTranslate)",
   "url": "https://lyricstranslate.com/en/avantasia-wake-moon-lyrics.html",
   "album": "ghostlights"
  },
  "gh13b": {
   "court": "paroles avec les rôles",
   "titre": "Paroles de Wake Up to the Moon avec le nom des personnages (site de traduction, en russe)",
   "url": "https://translatedlyrics.ru/avantasia/wake_up_to_the_moon.html",
   "album": "ghostlights"
  },
  "ghpas": {
   "court": "Wikipédia (en)",
   "titre": "Passion Play, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Passion_Play",
   "album": ""
  },
  "ghmea": {
   "court": "Wikipédia",
   "titre": "Meat Loaf, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Meat_Loaf",
   "album": ""
  },
  "gheur": {
   "court": "Wikipédia (en)",
   "titre": "Eurovision Song Contest 2016, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Eurovision_Song_Contest_2016",
   "album": ""
  },
  "ghfeu": {
   "court": "Wikipédia",
   "titre": "Feu follet, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Feu_follet",
   "album": ""
  },
  "ghagl": {
   "court": "Wikipédia (en)",
   "titre": "Atmospheric ghost lights, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Atmospheric_ghost_lights",
   "album": ""
  },
  "ghtwi": {
   "court": "Wikipédia",
   "titre": "La Quatrième Dimension (série télévisée), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/La_Quatri%C3%A8me_Dimension_(s%C3%A9rie_t%C3%A9l%C3%A9vis%C3%A9e)",
   "album": ""
  },
  "ghchi": {
   "court": "Wikipédia (en)",
   "titre": "Child Catcher, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Child_Catcher",
   "album": ""
  },
  "ghbla": {
   "court": "Wikipédia (en)",
   "titre": "Black Dog (Led Zeppelin song), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Black_Dog_(Led_Zeppelin_song)",
   "album": ""
  },
  "ghcus": {
   "court": "Wikipédia (en)",
   "titre": "Coincidentia oppositorum, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Coincidentia_oppositorum",
   "album": ""
  },
  "ghtil": {
   "court": "Wikipédia (en)",
   "titre": "Paul Tillich, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Paul_Tillich",
   "album": ""
  },
  "ghdra": {
   "court": "Wikipédia",
   "titre": "Dracon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Dracon",
   "album": ""
  },
  "ghroa": {
   "court": "Wikipédia (en)",
   "titre": "Rock of Ages (Christian hymn), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Rock_of_Ages_(Christian_hymn)",
   "album": ""
  },
  "ghanc": {
   "court": "Wikipédia (en)",
   "titre": "Ancient of Days, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ancient_of_Days",
   "album": ""
  },
  "ghbab": {
   "court": "Wikipédia",
   "titre": "Babylone, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Babylone",
   "album": ""
  },
  "ghvam": {
   "court": "Wikipédia",
   "titre": "Vampire, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Vampire",
   "album": ""
  },
  "ghlep": {
   "court": "Wikipédia",
   "titre": "Leprechaun, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Leprechaun",
   "album": ""
  },
  "ghluc": {
   "court": "Wikipédia",
   "titre": "Lucifer, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Lucifer",
   "album": ""
  },
  "ghsac": {
   "court": "Wikipédia",
   "titre": "Sacré-Cœur, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Sacr%C3%A9-C%C5%93ur",
   "album": ""
  },
  "ghang": {
   "court": "Wikipédia",
   "titre": "Ange déchu, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ange_d%C3%A9chu",
   "album": ""
  },
  "mgwp": {
   "court": "Wikipédia (en)",
   "titre": "Moonglow : chanteurs, histoire et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Moonglow_(Avantasia_album)",
   "album": "moonglow"
  },
  "mgtu": {
   "court": "Tuonela Magazine (2019)",
   "titre": "Entretien avec Tobias Sammet (Tuonela Magazine, 2019, en anglais)",
   "url": "https://tuonelamagazine.com/interview-with-avantasia-im-blessed-to-work-with-the-best/",
   "album": "moonglow"
  },
  "mgmh": {
   "court": "Metal Hammer (2019)",
   "titre": "Entretien avec Tobias Sammet (Metal Hammer, 2019, en allemand)",
   "url": "https://www.metal-hammer.de/avantasia-kuenstler-zeigt-seele-1158381/",
   "album": "moonglow"
  },
  "mgmr": {
   "court": "Metal-Rules (2018)",
   "titre": "Entretien avec Tobias Sammet (Metal-Rules, 2018, en anglais)",
   "url": "https://www.metal-rules.com/2018/12/11/avantasia-tobias-sammet-discusses-new-album-moonglow/",
   "album": "moonglow"
  },
  "mgmn": {
   "court": "Metal Nation (2019)",
   "titre": "Entretien avec Tobias Sammet (Metal Nation, 2019, en anglais)",
   "url": "https://metalnation.com/amp/avantasia-interview-celebrating-the-abnormal-with-tobias-sammet/",
   "album": "moonglow"
  },
  "mgal": {
   "court": "Lords of Metal (2019)",
   "titre": "Entretien avec Tobias Sammet (Lords of Metal, 2019, en anglais)",
   "url": "https://arrowlordsofmetal.nl/interview-avantasia/",
   "album": "moonglow"
  },
  "mghw": {
   "court": "Hardwired (2019)",
   "titre": "Entretien avec Tobias Sammet (Hardwired Magazine, 2019, en anglais)",
   "url": "https://www.hardwiredmagazine.com/tobias-sammet-avantasia-interview-2019/?lang=en",
   "album": "moonglow"
  },
  "mgrm": {
   "court": "Radio Metal (2019)",
   "titre": "Entretien avec Tobias Sammet (Radio Metal, 2019)",
   "url": "https://www.radiometal.com/article/avantasia-tobias-sammet-reprend-controle,322165",
   "album": "moonglow"
  },
  "mgms": {
   "court": "Metal Shock Finland (2019)",
   "titre": "Tobias Sammet parle de la chanson Moonglow (Metal Shock Finland, 2019, en anglais)",
   "url": "https://metalshockfinland.com/2019/02/12/avantasia-reveal-third-interview-trailer-about-moonglow/",
   "album": "moonglow"
  },
  "mg1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Ghost in the Moon (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-ghost-in-the-moon-196358",
   "album": "moonglow"
  },
  "mg2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Book of Shallows (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-book-of-shallows-196359",
   "album": "moonglow"
  },
  "mg3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Moonglow (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-moonglow-192711",
   "album": "moonglow"
  },
  "mg4": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Raven Child (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-raven-child-194590",
   "album": "moonglow"
  },
  "mg5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Starlight (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-starlight-196360",
   "album": "moonglow"
  },
  "mg6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Invincible (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-invincible-196361",
   "album": "moonglow"
  },
  "mg7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Alchemy (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-alchemy-196362",
   "album": "moonglow"
  },
  "mg8": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Piper at the Gates of Dawn (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-piper-at-the-gates-of-dawn-196363",
   "album": "moonglow"
  },
  "mg9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lavender (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-lavender-196364",
   "album": "moonglow"
  },
  "mg10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Requiem for a Dream (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-requiem-for-a-dream-196365",
   "album": "moonglow"
  },
  "mg11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Maniac (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-maniac-%28michael-sembello-cover%29-194755",
   "album": "moonglow"
  },
  "mg12": {
   "court": "paroles",
   "titre": "Transcription des paroles de Heart (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-heart-%28bonus-track%29-192712",
   "album": "moonglow"
  },
  "bvcro": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Cross and You (Paroles.cc)",
   "url": "https://www.paroles.cc/chanson,the-cross-and-you,253359",
   "album": "mysteryoftime"
  },
  "bvrm": {
   "court": "Radio Metal (2013)",
   "titre": "Entretien avec Tobias Sammet (Radio Metal, 2013, en anglais)",
   "url": "https://www.radiometal.com/article/tobias-sammet-explains-the-avantasia-mystery,98549",
   "album": "mysteryoftime"
  },
  "bvnef": {
   "court": "Wikipédia (en)",
   "titre": "Ship of fools, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ship_of_fools",
   "album": ""
  },
  "mgrub": {
   "court": "Wikipédia",
   "titre": "Rubicon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Rubicon",
   "album": ""
  },
  "mgtro": {
   "court": "Wikipédia",
   "titre": "Cheval de Troie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Cheval_de_Troie",
   "album": ""
  },
  "mgbur": {
   "court": "Wikipédia",
   "titre": "Tim Burton, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Tim_Burton",
   "album": ""
  },
  "mgmor": {
   "court": "Wikipédia",
   "titre": "Morphée, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Morph%C3%A9e",
   "album": ""
  },
  "mggri": {
   "court": "Wikipédia",
   "titre": "John Atkinson Grimshaw, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/John_Atkinson_Grimshaw",
   "album": ""
  },
  "mgold": {
   "court": "Wikipédia",
   "titre": "Mike Oldfield, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Mike_Oldfield",
   "album": ""
  },
  "mgmon": {
   "court": "Wikipédia",
   "titre": "Château de Montségur, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Monts%C3%A9gur",
   "album": ""
  },
  "mgalc": {
   "court": "Wikipédia",
   "titre": "Alchimie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Alchimie",
   "album": ""
  },
  "mgbel": {
   "court": "Wikipédia (en)",
   "titre": "Belshazzar’s feast, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Belshazzar%27s_feast",
   "album": ""
  },
  "mgpan": {
   "court": "Wikipédia (en)",
   "titre": "The Great God Pan, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Great_God_Pan",
   "album": ""
  },
  "mgwin": {
   "court": "Wikipédia (en)",
   "titre": "The Wind in the Willows, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Wind_in_the_Willows",
   "album": ""
  },
  "mgfeu": {
   "court": "Wikipédia",
   "titre": "Feu follet, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Feu_follet",
   "album": ""
  },
  "mgfra": {
   "court": "Wikipédia",
   "titre": "Frankenstein, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Frankenstein_ou_le_Prom%C3%A9th%C3%A9e_moderne",
   "album": ""
  },
  "mgreq": {
   "court": "Wikipédia",
   "titre": "Requiem for a Dream, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Requiem_for_a_Dream",
   "album": ""
  },
  "mgfla": {
   "court": "Wikipédia",
   "titre": "Flashdance, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Flashdance",
   "album": ""
  },
  "mgman": {
   "court": "Wikipédia (en)",
   "titre": "Maniac (Michael Sembello song), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Maniac_(Michael_Sembello_song)",
   "album": ""
  },
  "mfwp": {
   "court": "Wikipédia (en)",
   "titre": "A Paranormal Evening with the Moonflower Society : chanteurs et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/A_Paranormal_Evening_with_the_Moonflower_Society",
   "album": "moonflower"
  },
  "mflg": {
   "court": "La Grosse Radio (2022)",
   "titre": "Entretien avec Tobias Sammet (La Grosse Radio, 2022)",
   "url": "https://www.lagrosseradio.com/webzine-metal/interview-metal/p140693-entretien-avec-tobias-sammet-leader-davantasia/",
   "album": "moonflower"
  },
  "mflm": {
   "court": "Lords of Metal (2022)",
   "titre": "Entretien avec Tobias Sammet (Lords of Metal, 2022, en anglais)",
   "url": "https://arrowlordsofmetal.nl/avantasia-interview-met-tobias-sammet-vocals-guitars/",
   "album": "moonflower"
  },
  "mfm1": {
   "court": "Metal1 (2022)",
   "titre": "Entretien avec Tobias Sammet (Metal1.info, 2022, en allemand)",
   "url": "https://www.metal1.info/interviews/avantasia-moonflower-society/",
   "album": "moonflower"
  },
  "mftt": {
   "court": "TuttoRock (2022)",
   "titre": "Entretien avec Tobias Sammet (TuttoRock, 2022, en italien et en anglais)",
   "url": "https://www.tuttorock.com/avantasia-intervista-a-tobias-sammet/",
   "album": "moonflower"
  },
  "mfbb": {
   "court": "Blabbermouth (2022)",
   "titre": "Tobias Sammet parle de la chanson The Moonflower Society (Blabbermouth, 2022, en anglais)",
   "url": "https://blabbermouth.net/news/avantasia-releases-new-single-the-moonflower-society",
   "album": "moonflower"
  },
  "mfjc": {
   "court": "Partizan",
   "titre": "Jess Cope, réalisatrice du clip, et son travail sur Frankenweenie (Partizan, en anglais)",
   "url": "https://www.partizan.com/director/jess-cope",
   "album": "moonflower"
  },
  "mfsp": {
   "court": "Sputnikmusic (2022)",
   "titre": "Jess Cope, réalisatrice du clip de The Moonflower Society (Sputnikmusic, 2022, en anglais)",
   "url": "https://www.sputnikmusic.com/news/44190/Avantasias-The-Moonflower-Society/",
   "album": "moonflower"
  },
  "mftu": {
   "court": "Tuonela Magazine (2019)",
   "titre": "Entretien avec Tobias Sammet sur les écrivains qui ont inspiré Moonglow (Tuonela Magazine, 2019, en anglais)",
   "url": "https://tuonelamagazine.com/interview-with-avantasia-im-blessed-to-work-with-the-best/",
   "album": "moonflower"
  },
  "mf1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Welcome to the Shadows (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-welcome-to-the-shadows-257047",
   "album": "moonflower"
  },
  "mf2": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Wicked Rule the Night (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-wicked-rule-the-night-257048",
   "album": "moonflower"
  },
  "mf3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Kill the Pain Away (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-kill-the-pain-away-257049",
   "album": "moonflower"
  },
  "mf4": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Inmost Light (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-inmost-light-257050",
   "album": "moonflower"
  },
  "mf5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Misplaced Among the Angels (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-misplaced-among-the-angels-257051",
   "album": "moonflower"
  },
  "mf6": {
   "court": "paroles",
   "titre": "Transcription des paroles de I Tame the Storm (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-i-tame-the-storm-257052",
   "album": "moonflower"
  },
  "mf7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Paper Plane (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-paper-plane-257053",
   "album": "moonflower"
  },
  "mf8": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Moonflower Society (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-moonflower-society-257054",
   "album": "moonflower"
  },
  "mf9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Rhyme and Reason (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-rhyme-and-reason-257055",
   "album": "moonflower"
  },
  "mf10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Scars (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-scars-257056",
   "album": "moonflower"
  },
  "mf11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Arabesque (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-arabesque-257057",
   "album": "moonflower"
  },
  "mfali": {
   "court": "Wikipédia",
   "titre": "Les Aventures d’Alice au pays des merveilles, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Aventures_d%27Alice_au_pays_des_merveilles",
   "album": ""
  },
  "mflun": {
   "court": "Wikipédia",
   "titre": "Lune de sang, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Lune_cuivr%C3%A9e",
   "album": ""
  },
  "mfglo": {
   "court": "Wikipédia",
   "titre": "Glossolalie, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Glossolalie",
   "album": ""
  },
  "mfmac": {
   "court": "The Inmost Light",
   "titre": "The Inmost Light, texte complet de la nouvelle (Standard Ebooks, en anglais)",
   "url": "https://standardebooks.org/ebooks/arthur-machen/short-fiction/text/the-inmost-light",
   "album": "moonflower"
  },
  "mffle": {
   "court": "Wikipédia",
   "titre": "Ipomoea alba, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ipomoea_alba",
   "album": ""
  },
  "mfdic": {
   "court": "Wikipédia",
   "titre": "Un chant de Noël, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Un_chant_de_No%C3%ABl",
   "album": ""
  },
  "mfcab": {
   "court": "Wikipédia",
   "titre": "Cabinet de curiosités, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Cabinet_de_curiosit%C3%A9s",
   "album": ""
  },
  "mfalc": {
   "court": "Wikipédia (en)",
   "titre": "Alcyone and Ceyx, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Alcyone_and_Ceyx",
   "album": ""
  },
  "mfsna": {
   "court": "Wikipédia",
   "titre": "La Chasse au Snark, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/La_Chasse_au_Snark",
   "album": ""
  },
  "mfgut": {
   "court": "Wikipédia (en)",
   "titre": "Gutta cavat lapidem, liste de phrases latines, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/List_of_Latin_phrases_(G)",
   "album": "moonflower"
  },
  "mfara": {
   "court": "Wikipédia (en)",
   "titre": "Arabesque, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Arabesque",
   "album": ""
  },
  "mforf": {
   "court": "Wikipédia",
   "titre": "Carmina Burana (Orff), Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Carmina_Burana_(Orff)",
   "album": ""
  },
  "mfter": {
   "court": "Wikipédia",
   "titre": "Terre promise, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Terre_promise_(religion)",
   "album": ""
  },
  "hdwp": {
   "court": "Wikipédia (en)",
   "titre": "Here Be Dragons : présentation de l’album, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Here_Be_Dragons_(Avantasia_album)",
   "album": "herebedragons"
  },
  "hdlm": {
   "court": "Lords of Metal (2025)",
   "titre": "Entretien avec Tobias Sammet (Lords of Metal, 2025, en anglais)",
   "url": "https://arrowlordsofmetal.nl/avantasia-interview-met-tobias-sammet-vocals-bass-keys/",
   "album": "herebedragons"
  },
  "hdbw": {
   "court": "BraveWords (2025)",
   "titre": "Tobias Sammet présente ses chansons une par une (BraveWords, 2025, en anglais)",
   "url": "https://bravewords.com/news/avantasias-tobias-sammet-on-new-track-unleash-the-kraken-old-school-not-modern/",
   "album": "herebedragons"
  },
  "hdum": {
   "court": "Ultimate Metal (2025)",
   "titre": "Les commentaires de Tobias Sammet sur chaque chanson (Ultimate Metal, 2025, en anglais)",
   "url": "https://ultimatemetal.com/threads/avantasia-here-be-dragons.1787607/",
   "album": "herebedragons"
  },
  "hdbc": {
   "court": "Bandcamp",
   "titre": "Here Be Dragons : invités et durées (Bandcamp officiel, en anglais)",
   "url": "https://avantasia.bandcamp.com/album/here-be-dragons",
   "album": "herebedragons"
  },
  "hd1": {
   "court": "paroles",
   "titre": "Transcription des paroles de Creepshow (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-creepshow-283804",
   "album": "herebedragons"
  },
  "hd2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Here Be Dragons (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-here-be-dragons-283805",
   "album": "herebedragons"
  },
  "hd3": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Moorlands at Twilight (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-moorlands-at-twilight-283806",
   "album": "herebedragons"
  },
  "hd4": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Witch (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-witch-283807",
   "album": "herebedragons"
  },
  "hd5": {
   "court": "paroles",
   "titre": "Transcription des paroles de Phantasmagoria (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-phantasmagoria-283808",
   "album": "herebedragons"
  },
  "hd6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Bring on the Night (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-bring-on-the-night-283809",
   "album": "herebedragons"
  },
  "hd7": {
   "court": "paroles",
   "titre": "Transcription des paroles de Unleash the Kraken (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-unleash-the-kraken-283810",
   "album": "herebedragons"
  },
  "hd8": {
   "court": "paroles",
   "titre": "Transcription des paroles de Avalon (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-avalon-283811",
   "album": "herebedragons"
  },
  "hd9": {
   "court": "paroles",
   "titre": "Transcription des paroles de Against the Wind (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-against-the-wind-283812",
   "album": "herebedragons"
  },
  "hd10": {
   "court": "paroles",
   "titre": "Transcription des paroles de Everybody’s Here Until the End (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-everybodys-here-until-the-end-283813",
   "album": "herebedragons"
  },
  "hd11": {
   "court": "paroles",
   "titre": "Transcription des paroles de Return to the Opera (LyricsTranslate)",
   "url": "https://lyricstranslate.com/en/avantasia-return-opera-lyrics",
   "album": "herebedragons"
  },
  "hdeli": {
   "court": "Bible",
   "titre": "L’enlèvement d’Élie, deuxième livre des Rois, chapitre 2 (Bible Gateway, en anglais)",
   "url": "https://www.biblegateway.com/verse/en/2%20Kings%202:11",
   "album": "herebedragons"
  },
  "hddra": {
   "court": "Wikipédia (en)",
   "titre": "Here be dragons, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Here_be_dragons",
   "album": ""
  },
  "hdali": {
   "court": "Wikipédia",
   "titre": "Les Aventures d’Alice au pays des merveilles, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Aventures_d%27Alice_au_pays_des_merveilles",
   "album": ""
  },
  "hdnef": {
   "court": "Wikipédia (en)",
   "titre": "Ship of fools, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ship_of_fools",
   "album": ""
  },
  "hdbal": {
   "court": "Wikipédia",
   "titre": "Le Bal des vampires, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Le_Bal_des_vampires_(com%C3%A9die_musicale)",
   "album": ""
  },
  "hdfan": {
   "court": "Wikipédia (en)",
   "titre": "Phantasmagoria, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Phantasmagoria",
   "album": ""
  },
  "hdnie": {
   "court": "Wikipédia (en)",
   "titre": "Beyond Good and Evil, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Beyond_Good_and_Evil",
   "album": ""
  },
  "hdcla": {
   "court": "Wikipédia (en)",
   "titre": "Tony Clarkin, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Tony_Clarkin",
   "album": ""
  },
  "hdkra": {
   "court": "Wikipédia",
   "titre": "Kraken, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Kraken",
   "album": ""
  },
  "hdava": {
   "court": "Wikipédia",
   "titre": "Avalon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Avalon",
   "album": ""
  },
  "hdcor": {
   "court": "Wikipédia",
   "titre": "Cornouailles, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Cornouailles",
   "album": ""
  },
  "hdgra": {
   "court": "Wikipédia",
   "titre": "Graal, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Graal",
   "album": ""
  },
  "hdely": {
   "court": "Wikipédia",
   "titre": "Champs Élysées, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Champs_%C3%89lys%C3%A9es_(mythologie)",
   "album": ""
  },
  "hdfor": {
   "court": "Wikipédia (en)",
   "titre": "Betty Ford Center, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Betty_Ford_Center",
   "album": ""
  },
  "lawp": {
   "court": "Wikipédia (en)",
   "titre": "Lost in Space Part I : chanteurs et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lost_in_Space_Part_I",
   "album": "lostinspace1"
  },
  "lbwp": {
   "court": "Wikipédia (en)",
   "titre": "Lost in Space Part II : chanteurs et durées, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lost_in_Space_Part_II",
   "album": "lostinspace2"
  },
  "lamt": {
   "court": "Metal Temple (2007)",
   "titre": "Critique des deux mini-albums (Metal Temple, 2007, en anglais)",
   "url": "http://www.metal-temple.com/site/catalogues/entry/reviews/cd_3/a_2/avantasia_-_lost_in.htm",
   "album": "lostinspace1"
  },
  "la4": {
   "court": "paroles",
   "titre": "Transcription des paroles de The Story Ain’t Over (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-the-story-ain't-over-132342",
   "album": "lostinspace1"
  },
  "la2": {
   "court": "paroles",
   "titre": "Transcription des paroles de Lay All Your Love on Me (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-lay-all-your-love-on-me-(abba-cover)-132340",
   "album": "lostinspace1"
  },
  "la6": {
   "court": "paroles",
   "titre": "Transcription des paroles de Ride the Sky (Letras)",
   "url": "https://www.letras.com/lucifers-friend/1332533/",
   "album": "lostinspace1"
  },
  "lb3": {
   "court": "paroles",
   "titre": "Transcription des paroles de Dancing with Tears in My Eyes (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-dancing-with-tears-in-my-eyes-%28ultravox-cover%29-132335",
   "album": "lostinspace2"
  },
  "lb4": {
   "court": "paroles",
   "titre": "Transcription des paroles de Scary Eyes (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-scary-eyes-132336",
   "album": "lostinspace2"
  },
  "lb5": {
   "court": "paroles",
   "titre": "Transcription des paroles de In My Defence (Metal Kingdom)",
   "url": "https://www.metalkingdom.net/lyrics-song/avantasia-in-my-defence-%28freddie-mercury-cover%29-132337",
   "album": "lostinspace2"
  },
  "laabb": {
   "court": "Wikipédia (en)",
   "titre": "Lay All Your Love on Me, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lay_All_Your_Love_on_Me",
   "album": ""
  },
  "laava": {
   "court": "Wikipédia",
   "titre": "Avalon, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Avalon",
   "album": ""
  },
  "laluc": {
   "court": "Wikipédia (en)",
   "titre": "Lucifer’s Friend (album), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Lucifer%27s_Friend_(album)",
   "album": ""
  },
  "lbult": {
   "court": "Wikipédia (en)",
   "titre": "Dancing with Tears in My Eyes, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Dancing_with_Tears_in_My_Eyes",
   "album": ""
  },
  "lbriv": {
   "court": "Wikipédia (en)",
   "titre": "On the Beach, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/On_the_Beach_(novel)",
   "album": ""
  },
  "lbspy": {
   "court": "Wikipédia (en)",
   "titre": "I spy, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/I_spy",
   "album": ""
  },
  "lbdef": {
   "court": "Wikipédia (en)",
   "titre": "In My Defence, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/In_My_Defence",
   "album": ""
  },
  "lbtim": {
   "court": "Wikipédia (en)",
   "titre": "Time (musical), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Time_(musical)",
   "album": ""
  },
  "bawp": {
   "court": "Wikipédia (en)",
   "titre": "Brothers in Arms : présentation de l’album, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Brothers_in_Arms_(Dire_Straits_album)",
   "album": "brothersinarms"
  },
  "bapar": {
   "court": "paroles",
   "titre": "Transcription des paroles de l’album (dire-straits.org)",
   "url": "https://dire-straits.org/Lyrics_Brothers_%20In_%20Arms.html",
   "album": "brothersinarms"
  },
  "baloud": {
   "court": "Louder",
   "titre": "L’aventure de Brothers in Arms, avec Mark Knopfler (Louder, en anglais)",
   "url": "https://www.loudersound.com/bands-artists/dire-straits-brothers-in-arms",
   "album": "brothersinarms"
  },
  "bafilm": {
   "court": "A Life in Songs (2011)",
   "titre": "Mark Knopfler raconte ses chansons, documentaire de 2011 (transcription, en anglais)",
   "url": "https://www.springfieldspringfield.co.uk/movie_script.php?movie=mark-knopfler-a-life-in-songs",
   "album": "brothersinarms"
  },
  "basfa": {
   "court": "Songfacts",
   "titre": "So Far Away, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/so-far-away",
   "album": "brothersinarms"
  },
  "basww": {
   "court": "Songfacts",
   "titre": "Why Worry, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/why-worry",
   "album": "brothersinarms"
  },
  "baeve": {
   "court": "The Cinch Review",
   "titre": "Why Worry et les Everly Brothers (The Cinch Review, en anglais)",
   "url": "https://cinchreview.com/why-worry/9730/",
   "album": "brothersinarms"
  },
  "bamfn": {
   "court": "Wikipédia (en)",
   "titre": "Money for Nothing, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Money_for_Nothing_(song)",
   "album": ""
  },
  "bawol": {
   "court": "Wikipédia (en)",
   "titre": "Walk of Life, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Walk_of_Life",
   "album": ""
  },
  "baylt": {
   "court": "Wikipédia (en)",
   "titre": "Your Latest Trick, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Your_Latest_Trick",
   "album": ""
  },
  "babia": {
   "court": "Wikipédia (en)",
   "titre": "Brothers in Arms (chanson), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Brothers_in_Arms_(song)",
   "album": ""
  },
  "bamtv": {
   "court": "Wikipédia (en)",
   "titre": "MTV, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/MTV",
   "album": ""
  },
  "badss": {
   "court": "Wikipédia (en)",
   "titre": "Don’t Stand So Close to Me, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Don%27t_Stand_So_Close_to_Me",
   "album": ""
  },
  "babeb": {
   "court": "Wikipédia (en)",
   "titre": "Be-Bop-a-Lula, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Be-Bop-a-Lula",
   "album": ""
  },
  "bawis": {
   "court": "Wikipédia (en)",
   "titre": "What’d I Say, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/What%27d_I_Say",
   "album": ""
  },
  "baigw": {
   "court": "Wikipédia (en)",
   "titre": "I Got a Woman, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/I_Got_a_Woman",
   "album": ""
  },
  "bamac": {
   "court": "Wikipédia (en)",
   "titre": "Mack the Knife, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Mack_the_Knife",
   "album": ""
  },
  "bamon": {
   "court": "Wikipédia (en)",
   "titre": "Monster Mash, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Monster_Mash",
   "album": ""
  },
  "babow": {
   "court": "Wikipédia (en)",
   "titre": "Bowery, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Bowery",
   "album": ""
  },
  "badog": {
   "court": "Wikipédia (en)",
   "titre": "The Dogs of War, le roman de Frederick Forsyth, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Dogs_of_War_(novel)",
   "album": ""
  },
  "bajud": {
   "court": "Wikipédia",
   "titre": "Judas Iscariote, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Judas_Iscariote",
   "album": ""
  },
  "bamal": {
   "court": "Wikipédia",
   "titre": "Guerre des Malouines, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Guerre_des_Malouines",
   "album": ""
  },
  "bamis": {
   "court": "Wikipédia (en)",
   "titre": "Chì mi na mòrbheanna, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ch%C3%AC_mi_na_m%C3%B2rbheanna",
   "album": ""
  },
  "bajmo": {
   "court": "Université de Toronto",
   "titre": "The Burial of Sir John Moore at Corunna, texte et notes (en anglais)",
   "url": "https://rpo.library.utoronto.ca/content/burial-sir-john-moore-corunna",
   "album": ""
  },
  "lgwp": {
   "court": "Wikipédia (en)",
   "titre": "Love over Gold : présentation de l’album, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Love_over_Gold",
   "album": "loveovergold"
  },
  "lgsan": {
   "court": "Robert Sandall",
   "titre": "Mark Knopfler répond à Robert Sandall (transcription, en anglais)",
   "url": "https://www.oocities.org/shoaib_knopfler/interview/sultan.html",
   "album": "loveovergold"
  },
  "lgrok": {
   "court": "Forgotten Lands",
   "titre": "Mark Knopfler raconte Telegraph Road, avec l’histoire de la route (Forgotten Lands, en anglais)",
   "url": "https://www.frrandp.com/2021/09/telegraph-road.html",
   "album": "loveovergold"
  },
  "lg1": {
   "court": "paroles",
   "titre": "Paroles de Telegraph Road (Songfacts)",
   "url": "https://www.songfacts.com/lyrics/dire-straits/telegraph-road",
   "album": "loveovergold"
  },
  "lg2": {
   "court": "paroles",
   "titre": "Paroles de Private Investigations (Songfacts)",
   "url": "https://www.songfacts.com/lyrics/dire-straits/private-investigations",
   "album": "loveovergold"
  },
  "lg3": {
   "court": "paroles",
   "titre": "Paroles de Industrial Disease (Songfacts)",
   "url": "https://www.songfacts.com/lyrics/dire-straits/industrial-disease",
   "album": "loveovergold"
  },
  "lg4": {
   "court": "paroles",
   "titre": "Paroles de Love over Gold (paroles.cc)",
   "url": "https://www.paroles.cc/chanson,love-over-gold,49034",
   "album": "loveovergold"
  },
  "lg5": {
   "court": "paroles",
   "titre": "Paroles de It Never Rains (Vagalume)",
   "url": "https://www.vagalume.com.br/dire-straits/it-never-rains.html",
   "album": "loveovergold"
  },
  "lgtel": {
   "court": "Wikipédia (en)",
   "titre": "Telegraph Road (chanson), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Telegraph_Road_(song)",
   "album": ""
  },
  "lgpri": {
   "court": "Wikipédia (en)",
   "titre": "Private Investigations, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Private_Investigations_(song)",
   "album": ""
  },
  "lgind": {
   "court": "Wikipédia (en)",
   "titre": "Industrial Disease, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Industrial_Disease_(song)",
   "album": ""
  },
  "lgham": {
   "court": "Wikipédia (en)",
   "titre": "Growth of the Soil, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Growth_of_the_Soil",
   "album": ""
  },
  "lgcha": {
   "court": "Wikipédia",
   "titre": "Raymond Chandler, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Raymond_Chandler",
   "album": ""
  },
  "lgspe": {
   "court": "Wikipédia (en)",
   "titre": "Speakers’ Corner, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Speakers%27_Corner",
   "album": ""
  },
  "lgrul": {
   "court": "Wikipédia",
   "titre": "Rule, Britannia!, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Rule,_Britannia!",
   "album": ""
  },
  "lgbet": {
   "court": "Wikipédia (en)",
   "titre": "Bette Davis Eyes, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Bette_Davis_Eyes",
   "album": ""
  },
  "lgbre": {
   "court": "Wikipédia (en)",
   "titre": "Brewers Droop, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Brewers_Droop",
   "album": ""
  },
  "lgbee": {
   "court": "Sounds (1975)",
   "titre": "Article sur Captain Beefheart (Sounds, 1975, en anglais)",
   "url": "https://www.beefheart.xyz/argue/mother.html",
   "album": ""
  },
  "lgcro": {
   "court": "Creekside Centre",
   "titre": "Love Over Gold : du graffiti à la fresque (Creekside Centre, en anglais)",
   "url": "https://www.creeksidecentre.org.uk/love-over-gold/",
   "album": ""
  },
  "lgqua": {
   "court": "Wikipédia",
   "titre": "Sur les quais, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Sur_les_quais",
   "album": ""
  },
  "lgpar": {
   "court": "Wikipédia",
   "titre": "Loi de Parkinson, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Loi_de_Parkinson",
   "album": ""
  },
  "lgpro": {
   "court": "The Phrase Finder",
   "titre": "« It never rains but it pours » : sens et origine (en anglais)",
   "url": "https://phrases.org.uk/meanings/205100.html",
   "album": ""
  },
  "lgpec": {
   "court": "Wikipédia",
   "titre": "Péché capital, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/P%C3%A9ch%C3%A9_capital",
   "album": ""
  },
  "lgtin": {
   "court": "Wikipédia",
   "titre": "Tin Pan Alley, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Tin_Pan_Alley",
   "album": ""
  },
  "oewp": {
   "court": "Wikipédia (en)",
   "titre": "On Every Street : présentation de l’album, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/On_Every_Street",
   "album": "oneverystreet"
  },
  "oepar": {
   "court": "paroles",
   "titre": "Transcription des paroles de l’album (dire-straits.org)",
   "url": "https://dire-straits.org/Lyrics_On_%20Every_%20Street.html",
   "album": "oneverystreet"
  },
  "oebbc": {
   "court": "BBC Radio 1 (1991)",
   "titre": "Mark Knopfler présente l’album à Richard Skinner (transcription, en anglais)",
   "url": "https://www.odabasi.net/dsint3.htm",
   "album": "oneverystreet"
  },
  "oelit": {
   "court": "Transatlantic Times",
   "titre": "Les livres qui ont inspiré Mark Knopfler (Transatlantic Times, en anglais)",
   "url": "https://transatlantictimes.substack.com/p/mark-knopflers-literary-inspirations",
   "album": "oneverystreet"
  },
  "oecal": {
   "court": "Wikipédia (en)",
   "titre": "Calling Elvis, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Calling_Elvis",
   "album": ""
  },
  "oehea": {
   "court": "Wikipédia (en)",
   "titre": "Heavy Fuel, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Heavy_Fuel",
   "album": ""
  },
  "oeiro": {
   "court": "Wikipédia (en)",
   "titre": "Iron Hand, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Iron_Hand_(song)",
   "album": ""
  },
  "oeyou": {
   "court": "Wikipédia (en)",
   "titre": "You and Your Friend, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/You_and_Your_Friend",
   "album": ""
  },
  "oelef": {
   "court": "Wikipédia (en)",
   "titre": "Elvis has left the building, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Elvis_has_left_the_building",
   "album": ""
  },
  "oethu": {
   "court": "Wikipédia",
   "titre": "Les Sentinelles de l’air, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Sentinelles_de_l%27air",
   "album": ""
  },
  "oecol": {
   "court": "Wikipédia (en)",
   "titre": "Cold, Cold Heart, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Cold,_Cold_Heart",
   "album": ""
  },
  "oelou": {
   "court": "Wikipédia (en)",
   "titre": "Louisville Slugger, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Louisville_Slugger",
   "album": ""
  },
  "oemon": {
   "court": "Wikipédia (en)",
   "titre": "Money, le roman de Martin Amis, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Money_(novel)",
   "album": ""
  },
  "oeorg": {
   "court": "Wikipédia (en)",
   "titre": "La bataille d’Orgreave, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Battle_of_Orgreave",
   "album": ""
  },
  "oebla": {
   "court": "Wikipédia (en)",
   "titre": "And did those feet in ancient time, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/And_did_those_feet_in_ancient_time",
   "album": ""
  },
  "oetel": {
   "court": "Wikipédia",
   "titre": "Télévangélisme, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/T%C3%A9l%C3%A9vang%C3%A9lisme",
   "album": ""
  },
  "oeyel": {
   "court": "Wikipédia (en)",
   "titre": "Tie a Yellow Ribbon Round the Ole Oak Tree, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Tie_a_Yellow_Ribbon_Round_the_Ole_Oak_Tree",
   "album": ""
  },
  "oeame": {
   "court": "Wikipédia (en)",
   "titre": "America the Beautiful, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/America_the_Beautiful",
   "album": ""
  },
  "oemoj": {
   "court": "Wikipédia (en)",
   "titre": "Mojo, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Mojo_(African-American_culture)",
   "album": ""
  },
  "oevie": {
   "court": "Wikipédia",
   "titre": "Vieux Carré de La Nouvelle-Orléans, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Vieux_Carr%C3%A9_fran%C3%A7ais",
   "album": ""
  },
  "dswp": {
   "court": "Wikipédia (en)",
   "titre": "Dire Straits : présentation de l’album, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Dire_Straits_(album)",
   "album": "direstraits1978"
  },
  "dspar": {
   "court": "paroles",
   "titre": "Transcription des paroles de l’album (dire-straits.org)",
   "url": "https://dire-straits.org/Lyrics_Dire_Straits.html",
   "album": "direstraits1978"
  },
  "dslou": {
   "court": "Louder",
   "titre": "Mark Knopfler raconte les débuts du groupe (Louder, en anglais)",
   "url": "https://www.loudersound.com/bands-artists/interviews/mark-knopfler-dire-straits-humble-origins-classic-debut",
   "album": "direstraits1978"
  },
  "dslif": {
   "court": "A Life in Songs",
   "titre": "Mark Knopfler: A Life in Songs, documentaire de la BBC (transcription, en anglais)",
   "url": "https://www.springfieldspringfield.co.uk/movie_script.php?movie=mark-knopfler-a-life-in-songs",
   "album": "direstraits1978"
  },
  "dslit": {
   "court": "Transatlantic Times",
   "titre": "Les livres qui ont inspiré Mark Knopfler (Transatlantic Times, en anglais)",
   "url": "https://transatlantictimes.substack.com/p/mark-knopflers-literary-inspirations",
   "album": "direstraits1978"
  },
  "dsill": {
   "court": "Killer Guitar Rigs",
   "titre": "John Illsley raconte « Wild West End » (en anglais)",
   "url": "https://killerguitarrigs.com/dire-straits-john-illsley-good-songwriting-example/",
   "album": "direstraits1978"
  },
  "dsgal": {
   "court": "Songfacts",
   "titre": "In the Gallery, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/in-the-gallery",
   "album": "direstraits1978"
  },
  "dssou": {
   "court": "Songfacts",
   "titre": "Southbound Again, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/southbound-again",
   "album": "direstraits1978"
  },
  "dsart": {
   "court": "Art UK",
   "titre": "Harry Phillips, sculpteur (Art UK, en anglais)",
   "url": "https://artuk.org/discover/artists/phillips-harry-19111976",
   "album": "direstraits1978"
  },
  "dsdog": {
   "court": "Ville de Newcastle",
   "titre": "Dog Leap Stairs, inventaire du patrimoine de Newcastle (en anglais)",
   "url": "https://sitelines.newcastle.gov.uk/SMR/9916",
   "album": "direstraits1978"
  },
  "dsicy": {
   "court": "Icy Sedgwick",
   "titre": "Les noms de rues de Newcastle (Icy Sedgwick, en anglais)",
   "url": "https://www.icysedgwick.com/street-names-2/",
   "album": "direstraits1978"
  },
  "dscat": {
   "court": "The Caterer",
   "titre": "Le Bar Italia et la boutique Angelucci (The Caterer, en anglais)",
   "url": "https://thecaterer.com/news/restaurant/sohos-bar-italia-celebrates-60-years",
   "album": "direstraits1978"
  },
  "dschi": {
   "court": "Wikipédia (en)",
   "titre": "Chinatown, à Londres, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Chinatown,_London",
   "album": ""
  },
  "dscaf": {
   "court": "No Crowds",
   "titre": "Angelucci, marchand de café à Soho (blogue No Crowds, en anglais)",
   "url": "https://nocrowds.blogspot.com/2008/02/soho-rediscovered.html",
   "album": "direstraits1978"
  },
  "dswat": {
   "court": "Wikipédia (en)",
   "titre": "Down to the Waterline, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Down_to_the_Waterline",
   "album": ""
  },
  "dslov": {
   "court": "Wikipédia (en)",
   "titre": "Water of Love, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Water_of_Love",
   "album": ""
  },
  "dssul": {
   "court": "Wikipédia (en)",
   "titre": "Sultans of Swing, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Sultans_of_Swing",
   "album": ""
  },
  "dshig": {
   "court": "Wikipédia (en)",
   "titre": "High Level Bridge, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/High_Level_Bridge,_River_Tyne",
   "album": ""
  },
  "dsdix": {
   "court": "Wikipédia",
   "titre": "Dixieland, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Dixieland",
   "album": ""
  },
  "dssha": {
   "court": "Wikipédia",
   "titre": "Shaftesbury Avenue, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Shaftesbury_Avenue",
   "album": ""
  },
  "dstra": {
   "court": "Wikipédia",
   "titre": "Trafalgar Square, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Trafalgar_Square",
   "album": ""
  },
  "dseve": {
   "court": "Wikipédia (en)",
   "titre": "Evensong, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Evensong",
   "album": ""
  },
  "dshug": {
   "court": "Wikipédia",
   "titre": "Ted Hughes, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Ted_Hughes_(po%C3%A8te)",
   "album": ""
  },
  "cqwp": {
   "court": "Wikipédia (en)",
   "titre": "Communiqué : présentation de l’album, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Communiqu%C3%A9_(Dire_Straits_album)",
   "album": "communique"
  },
  "cqpar": {
   "court": "paroles",
   "titre": "Transcription des paroles de l’album (dire-straits.org)",
   "url": "https://dire-straits.org/Lyrics_Communique.html",
   "album": "communique"
  },
  "cqnew": {
   "court": "Songfacts",
   "titre": "News, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/news",
   "album": "communique"
  },
  "cqcom": {
   "court": "Songfacts",
   "titre": "Communiqué, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/communique",
   "album": "communique"
  },
  "cqlad": {
   "court": "Songfacts",
   "titre": "Lady Writer, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/lady-writer",
   "album": "communique"
  },
  "cqpor": {
   "court": "Songfacts",
   "titre": "Portobello Belle, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/portobello-belle",
   "album": "communique"
  },
  "cqsai": {
   "court": "Songfacts",
   "titre": "Single-Handed Sailor, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/single-handed-sailor",
   "album": "communique"
  },
  "cqfol": {
   "court": "Songfacts",
   "titre": "Follow Me Home, Songfacts (en anglais)",
   "url": "https://www.songfacts.com/facts/dire-straits/follow-me-home",
   "album": "communique"
  },
  "cqtim": {
   "court": "Time",
   "titre": "Marina Warner parle de « Lady Writer » (Time, en anglais)",
   "url": "https://time.com/archive/6735444/books-boo-scared-yet",
   "album": "communique"
  },
  "cqoue": {
   "court": "Wikipédia",
   "titre": "Il était une fois dans l’Ouest, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Il_%C3%A9tait_une_fois_dans_l%27Ouest",
   "album": ""
  },
  "cqmar": {
   "court": "Wikipédia",
   "titre": "Marie, mère de Jésus, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Marie_(m%C3%A8re_de_J%C3%A9sus)",
   "album": ""
  },
  "cqyor": {
   "court": "Wikipédia (en)",
   "titre": "Yorkshire Evening Post, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Yorkshire_Evening_Post",
   "album": ""
  },
  "cqpet": {
   "court": "Wikipédia",
   "titre": "Peter Pan, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Peter_Pan",
   "album": ""
  },
  "cqgeo": {
   "court": "Wikipédia",
   "titre": "Georges de Lydda, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Georges_de_Lydda",
   "album": ""
  },
  "cqsky": {
   "court": "Wikipédia (en)",
   "titre": "Red sky at morning, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Red_sky_at_morning",
   "album": ""
  },
  "cqroa": {
   "court": "Wikipédia",
   "titre": "Portobello Road, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Portobello_Road",
   "album": ""
  },
  "cqbel": {
   "court": "Wikipédia",
   "titre": "Belladone, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Atropa_belladonna",
   "album": ""
  },
  "cqros": {
   "court": "Wikipédia (en)",
   "titre": "English rose, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/English_rose_(epithet)",
   "album": ""
  },
  "cqgip": {
   "court": "Wikipédia (en)",
   "titre": "Gipsy Moth IV, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Gipsy_Moth_IV",
   "album": ""
  },
  "cqcut": {
   "court": "Wikipédia",
   "titre": "Cutty Sark, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Cutty_Sark",
   "album": ""
  },
  "cqrul": {
   "court": "Wikipédia (en)",
   "titre": "Rule, Britannia!, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Rule,_Britannia!",
   "album": ""
  },
  "ckgen": {
   "court": "Wikipédia",
   "titre": "Jean Genet, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Jean_Genet",
   "album": ""
  },
  "ckboy": {
   "court": "paroles",
   "titre": "Les Boys : paroles (eLyrics)",
   "url": "https://www.elyrics.net/read/d/dire-straits-lyrics/les-boys-lyrics.html",
   "album": ""
  },
  "ckmov": {
   "court": "Wikipédia (en)",
   "titre": "Moving Pictures, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Moving_Pictures_(Rush_album)",
   "album": ""
  },
  "pswp": {
   "court": "Wikipédia (en)",
   "titre": "Powerslave, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Powerslave",
   "album": ""
  },
  "pshf": {
   "court": "Hard Force",
   "titre": "Le groupe commente Powerslave chanson par chanson (Hard Force, 2021)",
   "url": "https://hardforce.com/actu/35742/iron-maiden-powerslave-track-by-track",
   "album": ""
  },
  "pslo": {
   "court": "Louder",
   "titre": "L’histoire de Powerslave (Louder, en anglais)",
   "url": "https://www.loudersound.com/bands-artists/the-tours-were-getting-longer-and-crazier-and-the-expectations-around-us-were-astronomical-how-powerslave-cemented-iron-maiden-as-the-biggest-metal-band-on-the-planet-in-1984",
   "album": ""
  },
  "psacw": {
   "court": "Wikipédia (en)",
   "titre": "Aces High, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Aces_High_(song)",
   "album": ""
  },
  "psacf": {
   "court": "Wikipédia (en)",
   "titre": "Aces High, le film, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Aces_High_(film)",
   "album": ""
  },
  "psacu": {
   "court": "Ultimate Classic Rock",
   "titre": "L’histoire d’« Aces High » (Ultimate Classic Rock, en anglais)",
   "url": "https://ultimateclassicrock.com/iron-maiden-aces-high/",
   "album": ""
  },
  "psacp": {
   "court": "paroles",
   "titre": "Paroles de « Aces High » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/aces-high",
   "album": ""
  },
  "ps2mp": {
   "court": "paroles",
   "titre": "Paroles de « 2 Minutes to Midnight » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/two-minutes-to-midnight",
   "album": ""
  },
  "ps2mu": {
   "court": "Ultimate Classic Rock",
   "titre": "L’histoire de « 2 Minutes to Midnight » (Ultimate Classic Rock, en anglais)",
   "url": "https://ultimateclassicrock.com/iron-maiden-2-minutes-to-midnight/",
   "album": ""
  },
  "ps2mw": {
   "court": "Wikipédia (en)",
   "titre": "2 Minutes to Midnight, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/2_Minutes_to_Midnight",
   "album": ""
  },
  "psgow": {
   "court": "Wikipédia (en)",
   "titre": "La fable de l’oie aux œufs d’or, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Goose_that_Laid_the_Golden_Eggs",
   "album": ""
  },
  "psflp": {
   "court": "paroles",
   "titre": "Paroles de « Flash of the Blade » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/flash-of-the-blade",
   "album": ""
  },
  "psgol": {
   "court": "Wikipédia",
   "titre": "Goliath, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Goliath_(Bible)",
   "album": ""
  },
  "psdup": {
   "court": "paroles",
   "titre": "Paroles de « The Duellists » (en anglais)",
   "url": "https://www.metalkingdom.net/lyrics-song/iron-maiden-the-duellists-9166",
   "album": ""
  },
  "psduw": {
   "court": "Wikipédia",
   "titre": "Les Duellistes, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Duellistes",
   "album": ""
  },
  "psdev": {
   "court": "la devise",
   "titre": "La devise du village dans Le Prisonnier (WIST, en anglais)",
   "url": "https://wist.info/markstein-george/74475/",
   "album": ""
  },
  "psvip": {
   "court": "paroles",
   "titre": "Paroles de « Back in the Village » (en anglais)",
   "url": "https://www.metalkingdom.net/lyrics-song/iron-maiden-back-in-the-village-9167",
   "album": ""
  },
  "pspop": {
   "court": "paroles",
   "titre": "Paroles de « Powerslave » (en anglais)",
   "url": "https://www.metalkingdom.net/lyrics-song/iron-maiden-powerslave-9168",
   "album": ""
  },
  "psosi": {
   "court": "Wikipédia",
   "titre": "Osiris, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Osiris",
   "album": ""
  },
  "psoud": {
   "court": "Wikipédia",
   "titre": "Œil oudjat, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/%C5%92il_oudjat",
   "album": ""
  },
  "psrip": {
   "court": "paroles",
   "titre": "Paroles de « Rime of the Ancient Mariner » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/rime-of-the-ancient-mariner",
   "album": ""
  },
  "pmwp": {
   "court": "Wikipédia (en)",
   "titre": "Piece of Mind, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Piece_of_Mind",
   "album": ""
  },
  "pmbg": {
   "court": "Iron Maiden Bulgaria",
   "titre": "Piece of Mind chanson par chanson, avec les propos du groupe (Iron Maiden Bulgaria, en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/piece-of-mind-songs-en",
   "album": ""
  },
  "pmvt": {
   "court": "Velvet Thunder",
   "titre": "Extrait du livre Iron Maiden: On Track, de Steve Pilkington (en anglais)",
   "url": "https://www.velvetthunder.co.uk/iron-maiden-on-track-exclusive-sample-chapter/",
   "album": ""
  },
  "pmfq": {
   "court": "FAQ des fans",
   "titre": "L’origine des chansons d’Iron Maiden (FAQ des fans, en anglais)",
   "url": "https://stason.org/TULARC/music-bands/iron-maiden/19-Song-And-Name-Origins-Iron-Maiden.html",
   "album": ""
  },
  "pmwel": {
   "court": "paroles",
   "titre": "Paroles de « Where Eagles Dare » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/where-eagles-dare",
   "album": ""
  },
  "pmwew": {
   "court": "Wikipédia",
   "titre": "Quand les aigles attaquent, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Quand_les_aigles_attaquent",
   "album": ""
  },
  "pmrel": {
   "court": "paroles",
   "titre": "Paroles de « Revelations » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/revelations",
   "album": ""
  },
  "pmrsf": {
   "court": "Songfacts",
   "titre": "Revelations (Songfacts, en anglais)",
   "url": "https://www.songfacts.com/facts/iron-maiden/revelations",
   "album": ""
  },
  "pmapw": {
   "court": "Wikipédia",
   "titre": "Apocalypse, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Apocalypse",
   "album": ""
  },
  "pmicl": {
   "court": "paroles",
   "titre": "Paroles de « Flight of Icarus » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/flight-of-icarus",
   "album": ""
  },
  "pmdil": {
   "court": "paroles",
   "titre": "Paroles de « Die with Your Boots On » (en anglais)",
   "url": "https://www.metalkingdom.net/lyrics-song/iron-maiden-die-with-your-boots-on-9157",
   "album": ""
  },
  "pmdis": {
   "court": "Songfacts",
   "titre": "Die with Your Boots On (Songfacts, en anglais)",
   "url": "https://www.songfacts.com/facts/iron-maiden/die-with-your-boots-on",
   "album": ""
  },
  "pmbew": {
   "court": "Wikipédia",
   "titre": "Bête de l’Apocalypse, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/B%C3%AAte_de_l%27Apocalypse",
   "album": ""
  },
  "pmtrl": {
   "court": "paroles",
   "titre": "Paroles de « The Trooper » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/the-trooper",
   "album": ""
  },
  "pmtrh": {
   "court": "Steve Harris",
   "titre": "The Trooper, avec les propos de Steve Harris (Iron Maiden Bulgaria, en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/piece-of-mind-songs-en/1089-the-trooper-song-info",
   "album": ""
  },
  "pmtrw": {
   "court": "Wikipédia (en)",
   "titre": "The Trooper, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Trooper",
   "album": ""
  },
  "pmtro": {
   "court": "Louder",
   "titre": "L’histoire de « The Trooper » (Louder, en anglais)",
   "url": "https://www.loudersound.com/features/iron-maiden-the-story-of-the-trooper",
   "album": ""
  },
  "pmsll": {
   "court": "paroles",
   "titre": "Paroles de « Still Life » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/still-life",
   "album": ""
  },
  "pmqfl": {
   "court": "paroles",
   "titre": "Paroles de « Quest for Fire » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/quest-for-fire",
   "album": ""
  },
  "pmqfw": {
   "court": "Wikipédia",
   "titre": "La Guerre du feu, le film, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/La_Guerre_du_feu_(film,_1981)",
   "album": ""
  },
  "pmsul": {
   "court": "paroles",
   "titre": "Paroles de « Sun and Steel » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/sun-and-steel",
   "album": ""
  },
  "pmmuw": {
   "court": "Wikipédia",
   "titre": "Miyamoto Musashi, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Miyamoto_Musashi",
   "album": ""
  },
  "pmmiw": {
   "court": "Wikipédia",
   "titre": "Le Soleil et l’Acier, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Le_Soleil_et_l%27Acier",
   "album": ""
  },
  "pmtal": {
   "court": "paroles",
   "titre": "Paroles de « To Tame a Land » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/to-tame-a-land",
   "album": ""
  },
  "pmtan": {
   "court": "Norselands Rock",
   "titre": "L’histoire de « To Tame a Land » (Norselands Rock, en anglais)",
   "url": "https://norselandsrock.com/to-tame-a-land-iron-maiden/",
   "album": ""
  },
  "nbwp": {
   "court": "Wikipédia (en)",
   "titre": "The Number of the Beast, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Number_of_the_Beast_(album)",
   "album": ""
  },
  "nbly": {
   "court": "paroles",
   "titre": "Paroles de l’album (Iron Maiden Bulgaria, en anglais)",
   "url": "https://ironmaiden-bg.com/web/index.php/en/tnotb-lyrycs-en",
   "album": ""
  },
  "nbit": {
   "court": "Steve Harris",
   "titre": "Interview de Steve Harris, 1982 (Iron Maiden Bulgaria, en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/tnotb-interviews-and-articles-en/1073-steve-harris-05051982-en",
   "album": ""
  },
  "nblw": {
   "court": "Loudwire",
   "titre": "Dix faits sur l’album, avec les propos du groupe (Loudwire, en anglais)",
   "url": "https://loudwire.com/iron-maiden-number-of-the-beast-superfan-facts/",
   "album": ""
  },
  "nbih": {
   "court": "iHeart",
   "titre": "Les chansons d’Iron Maiden inspirées de films et de séries (iHeart, en anglais)",
   "url": "https://www.iheart.com/content/2017-05-16-12-iron-maiden-songs-inspired-by-tv-and-movies/",
   "album": ""
  },
  "nbprl": {
   "court": "paroles",
   "titre": "Paroles de « The Prisoner » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/the-prisoner",
   "album": ""
  },
  "nbacl": {
   "court": "paroles",
   "titre": "Paroles de « 22 Acacia Avenue » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/22-acacia-avenue",
   "album": ""
  },
  "nbhal": {
   "court": "paroles",
   "titre": "Paroles de « Hallowed Be Thy Name » (en anglais)",
   "url": "https://www.songfacts.com/lyrics/iron-maiden/hallowed-be-thy-name",
   "album": ""
  },
  "nbacw": {
   "court": "Wikipédia (en)",
   "titre": "Acacia Avenue, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Acacia_Avenue",
   "album": ""
  },
  "nbimw": {
   "court": "Wikipédia (en)",
   "titre": "Iron Maiden (l’album), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Iron_Maiden_(album)",
   "album": ""
  },
  "nbedw": {
   "court": "Wikipédia",
   "titre": "Les Enfants des damnés, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Les_Enfants_des_damn%C3%A9s",
   "album": ""
  },
  "nbnsw": {
   "court": "Wikipédia (en)",
   "titre": "The Number of the Beast (la chanson), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Number_of_the_Beast_(song)",
   "album": ""
  },
  "nbtaw": {
   "court": "Wikipédia (en)",
   "titre": "Tam o’ Shanter, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Tam_o%27_Shanter_(poem)",
   "album": ""
  },
  "nbrhw": {
   "court": "Wikipédia (en)",
   "titre": "Run to the Hills, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Run_to_the_Hills",
   "album": ""
  },
  "nbrhs": {
   "court": "Songfacts",
   "titre": "Run to the Hills (Songfacts, en anglais)",
   "url": "https://www.songfacts.com/facts/iron-maiden/run-to-the-hills",
   "album": ""
  },
  "nbrs": {
   "court": "Rolling Stone",
   "titre": "Interview de Steve Harris (Rolling Stone, en anglais)",
   "url": "https://www.rollingstone.com/music/music-features/iron-maiden-interview-steve-harris-legacy-beast-tour-858230/",
   "album": ""
  },
  "nbhaw": {
   "court": "Wikipédia (en)",
   "titre": "Hallowed Be Thy Name, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Hallowed_Be_Thy_Name_(song)",
   "album": ""
  },
  "klwp": {
   "court": "Wikipédia (en)",
   "titre": "Killers, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Killers_(Iron_Maiden_album)",
   "album": ""
  },
  "klly": {
   "court": "paroles",
   "titre": "Paroles de l’album (Iron Maiden Bulgaria, en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/the-killers-album-lyrics-en",
   "album": ""
  },
  "klit": {
   "court": "Steve Harris",
   "titre": "Interview de Steve Harris, juillet 1983 (Iron Maiden Bulgaria, en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/piece-of-mind-interviews-and-articles/1227-steve-harris-1983-interview-en-july",
   "album": ""
  },
  "klan": {
   "court": "Iron Maiden Bulgaria",
   "titre": "« The Ides of March », analyse d’un site de fans (en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/the-songs-in-the-killers-album-en/894-the-ides-of-march-song-info-en",
   "album": ""
  },
  "klpr": {
   "court": "Iron Maiden Bulgaria",
   "titre": "« Prodigal Son », analyse d’un site de fans (en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/the-songs-in-the-killers-album-en/886-prodigial-son-song-info-en",
   "album": ""
  },
  "klsi": {
   "court": "Paul Di’Anno",
   "titre": "Interview de Paul Di’Anno (Songfacts, en anglais)",
   "url": "https://www.songfacts.com/blog/interviews/paul-dianno-ex-iron-maiden",
   "album": ""
  },
  "klie": {
   "court": "Wikipédia (en)",
   "titre": "Ides of March, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Ides_of_March",
   "album": ""
  },
  "klrw": {
   "court": "Wikipédia (en)",
   "titre": "The Murders in the Rue Morgue, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Murders_in_the_Rue_Morgue",
   "album": ""
  },
  "klho": {
   "court": "Wikipédia (en)",
   "titre": "Head On, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Head_On_(Samson_album)",
   "album": ""
  },
  "klpw": {
   "court": "Wikipédia (en)",
   "titre": "Purgatory, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Purgatory_(song)",
   "album": ""
  },
  "klrm": {
   "court": "Wikipédia",
   "titre": "Double Assassinat dans la rue Morgue, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Double_Assassinat_dans_la_rue_Morgue",
   "album": ""
  },
  "iawp": {
   "court": "Wikipédia (en)",
   "titre": "Iron Maiden (l’album), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Iron_Maiden_(album)",
   "album": ""
  },
  "ialy": {
   "court": "paroles",
   "titre": "Paroles de l’album (Iron Maiden Bulgaria, en anglais)",
   "url": "https://ironmaiden-bg.com/web/index.php/en/the-iron-maiden-lyrics",
   "album": ""
  },
  "iait": {
   "court": "Steve Harris, 1983",
   "titre": "Interview de Steve Harris, juillet 1983 (Iron Maiden Bulgaria, en anglais)",
   "url": "https://www.ironmaiden-bg.com/web/index.php/en/piece-of-mind-interviews-and-articles/1227-steve-harris-1983-interview-en-july",
   "album": ""
  },
  "iagm": {
   "court": "Steve Harris, 1981",
   "titre": "Interview de Steve Harris, mai 1981 (Guitare Magazine, reprise en anglais)",
   "url": "https://ironmaiden-bg.com/web/index.php/en/the-killers-interviews-and-articles/720-steve-harris-1981",
   "album": ""
  },
  "iasg": {
   "court": "Iron Maiden Bulgaria",
   "titre": "Les chansons de l’album, analyse d’un site de fans (en anglais)",
   "url": "https://ironmaiden-bg.com/web/index.php/en/the-songs-in-iron-maiden-album",
   "album": ""
  },
  "iasi": {
   "court": "Paul Di’Anno",
   "titre": "Interview de Paul Di’Anno (Songfacts, en anglais)",
   "url": "https://www.songfacts.com/blog/interviews/paul-dianno-ex-iron-maiden",
   "album": ""
  },
  "iake": {
   "court": "Kerrang!",
   "titre": "Dix chansons de Steve Harris inspirées de films (Kerrang!, en anglais)",
   "url": "https://www.kerrang.com/10-iron-maiden-songs-by-steve-harris-inspired-by-inspired-by-movies",
   "album": ""
  },
  "ialo": {
   "court": "Louder",
   "titre": "L’album chanson par chanson (Louder, en anglais)",
   "url": "https://www.loudersound.com/features/iron-maiden-a-track-by-track-guide-to-the-debut-album-that-reinvented-heavy-metal",
   "album": ""
  },
  "iarw": {
   "court": "Wikipédia (en)",
   "titre": "Running Free, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Running_Free",
   "album": ""
  },
  "iagr": {
   "court": "Grunge",
   "titre": "D’où vient le nom d’Iron Maiden (Grunge, en anglais)",
   "url": "https://www.grunge.com/914306/how-did-iron-maiden-get-their-name",
   "album": ""
  },
  "iamw": {
   "court": "Wikipédia (en)",
   "titre": "The Man in the Iron Mask, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/The_Man_in_the_Iron_Mask_(1939_film)",
   "album": ""
  },
  "siwp": {
   "court": "Wikipédia (en)",
   "titre": "Somewhere in Time (l’album), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Somewhere_in_Time_(Iron_Maiden_album)",
   "album": ""
  },
  "sily": {
   "court": "paroles",
   "titre": "Paroles de l’album (Iron Maiden Bulgaria, en anglais)",
   "url": "https://ironmaiden-bg.com/web/index.php/en/somewhere-in-time-lyrics",
   "album": ""
  },
  "siit": {
   "court": "Steve Harris, 1986",
   "titre": "Interview de Steve Harris, novembre 1986 (Iron Maiden Bulgaria, en anglais)",
   "url": "https://ironmaiden-bg.com/web/index.php/en/somewhere-in-time-others/735-interview-with-steve-harris-november-1986-en",
   "album": ""
  },
  "simr": {
   "court": "MusicRadar",
   "titre": "Steve Harris et Bruce Dickinson parlent de l’album (MusicRadar, en anglais)",
   "url": "https://www.musicradar.com/artists/its-a-story-about-a-bloke-whos-not-sure-whether-hes-died-and-been-reborn-or-whether-hes-just-been-dreaming-kind-of-like-a-bad-hangover-the-iron-maiden-anthem-inspired-by-near-death-experiences",
   "album": ""
  },
  "siya": {
   "court": "Louder",
   "titre": "Les films qui ont inspiré Iron Maiden (Louder, repris par Yahoo, en anglais)",
   "url": "https://www.yahoo.com/entertainment/reviewed-every-film-iron-maiden-160456508.html",
   "album": ""
  },
  "sias": {
   "court": "American Songwriter",
   "titre": "L’histoire de « Wasted Years » (American Songwriter, en anglais)",
   "url": "https://americansongwriter.com/the-personal-inspiration-behind-iron-maidens-wasted-years/",
   "album": ""
  },
  "sisg": {
   "court": "Iron Maiden Bulgaria",
   "titre": "Les chansons de l’album, analyse d’un site de fans (en anglais)",
   "url": "https://ironmaiden-bg.com/web/index.php/en/the-somewhere-in-time-songs",
   "album": ""
  },
  "siwy": {
   "court": "Wikipédia (en)",
   "titre": "Wasted Years, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Wasted_Years",
   "album": ""
  },
  "sisl": {
   "court": "Wikipédia (en)",
   "titre": "Stranger in a Strange Land (la chanson), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Stranger_in_a_Strange_Land_(Iron_Maiden_song)",
   "album": ""
  },
  "sibn": {
   "court": "Wikipédia (en)",
   "titre": "Brave New World (le roman), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Brave_New_World",
   "album": ""
  },
  "sibu": {
   "court": "Wikipédia",
   "titre": "Bucéphale, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Buc%C3%A9phale",
   "album": ""
  },
  "sial": {
   "court": "Wikipédia",
   "titre": "Alexandre le Grand, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Alexandre_le_Grand",
   "album": ""
  },
  "siat": {
   "court": "Wikipédia (en)",
   "titre": "Alf Tupper, Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Alf_Tupper",
   "album": ""
  },
  "silo": {
   "court": "Wikipédia (en)",
   "titre": "Wolf in sheep’s clothing (l’expression), Wikipédia (en anglais)",
   "url": "https://en.wikipedia.org/wiki/Wolf_in_sheep%27s_clothing",
   "album": ""
  },
  "siga": {
   "court": "Wikipédia",
   "titre": "Bataille de Gaugamèles, Wikipédia",
   "url": "https://fr.wikipedia.org/wiki/Bataille_de_Gaugam%C3%A8les",
   "album": ""
  }
 },
 "auteurs": {
  "shakespeare": {
   "nom": "William Shakespeare",
   "info": "Dramaturge anglais · 1564-1616",
   "texte": "Ses pièces reviennent sans cesse dans la musique, parfois pour un album entier, parfois pour une seule phrase.",
   "lire": [
    "sur Wikipédia",
    "https://fr.wikipedia.org/wiki/William_Shakespeare"
   ]
  },
  "bible": {
   "nom": "La Bible",
   "info": "Recueil de textes sacrés",
   "texte": "Les psaumes, en particulier, sont eux-mêmes des poèmes faits pour être chantés."
  }
 },
 "vedettes": [
  {
   "lien": "reference-bloodysunday",
   "titre": "Un dimanche, trois chansons",
   "sous": "U2, Lennon, McCartney",
   "texte": "Le Bloody Sunday de Derry, vu par trois artistes",
   "art": "evenement"
  },
  {
   "lien": "auteur-shakespeare",
   "titre": "Shakespeare en musique",
   "sous": "Quatre pièces, quatre groupes",
   "texte": "D’Iron Maiden à Dire Straits",
   "art": "livre"
  },
  {
   "lien": "reference-tempete",
   "titre": "La Tempête",
   "sous": "Shakespeare, vers 1611",
   "texte": "La pièce derrière l’album Aqua d’Angra",
   "art": "tempete"
  }
 ]
};
