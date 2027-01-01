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
  }
 },
 "albums": {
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
   "texte": "Une histoire racontée à l’envers. Le monde a été détruit, et les survivants le reconstruisent. Elle commence avec la dernière chanson, « Visions Prelude », et se termine avec « Nova Era ». C’est aussi l’histoire du groupe, qui venait de perdre trois musiciens sur cinq.",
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
   "texte": "Un album sur l’arrivée des Européens au Brésil. Pour l’écrire, Andre Matos s’est plongé dans de vieilles encyclopédies et des livres, puis le groupe a imaginé la rencontre avec les peuples autochtones et la nature sauvage. Le livret cite deux vers de « <a href=\"https://en.wikipedia.org/wiki/Mar_Português\">Mar Português</a> », de Fernando Pessoa : la mer porte le danger, mais le ciel s’y reflète.",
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
   "texte": "Un ami du groupe voulait tirer une bande dessinée de La Tempête et leur a raconté la pièce. Fascinés, les musiciens l’ont lue, en ont discuté, puis ont écrit les paroles à plusieurs.",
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
   "texte": "Un album-concept, au fil assez libre. Steve Harris lit un roman sur le septième fils d’un septième fils, à qui le folklore prête des pouvoirs. Il en parle à Bruce Dickinson, qui propose d’en tirer tout un disque.",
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
   "texte": "Des soldats britanniques tirent sur des civils pendant une marche pour les droits civiques en Irlande du Nord. Treize personnes meurent.",
   "sources": [
    "sav",
    "sv2",
    "jud",
    "cain",
    "wbs"
   ],
   "sections": [
    {
     "t": "Avant",
     "x": "L’Irlande du Nord fait partie du Royaume-Uni. Une partie de la population veut y rester, l’autre veut rejoindre la République d’Irlande. À la fin des années 1960, la minorité catholique proteste contre des discriminations, par exemple dans le découpage électoral et l’attribution des logements publics. La violence monte et l’armée britannique est déployée en 1969. L’Irlande du Nord a alors son propre gouvernement, dominé par les unionistes. En août 1971, il commence à faire emprisonner des gens sans procès."
    },
    {
     "t": "Ce jour-là",
     "x": "Le dimanche 30 janvier 1972, des milliers de personnes marchent à Derry contre ces emprisonnements, malgré l’interdiction de manifester. Des parachutistes entrent dans le Bogside, un quartier catholique, et ouvrent le feu. Treize personnes sont tuées et au moins quinze autres sont blessées."
    },
    {
     "t": "Après",
     "x": "La colère est immense et l’IRA gagne des appuis. En mars, Londres suspend le gouvernement nord-irlandais et dirige directement la région. Une première enquête donne surtout raison aux soldats. La seconde, publiée en 2010 après douze ans de travail, conclut l’inverse : aucune des personnes touchées ne menaçait la vie des soldats. Elle relève quelques tirs de républicains, mais juge qu’ils ne justifiaient pas ceux de l’armée. Le premier ministre britannique, David Cameron, s’excuse au nom du gouvernement et du pays."
    },
    {
     "t": "Le procès de 2025",
     "x": "Un ancien parachutiste, appelé « Soldat F », est jugé à Belfast pour deux meurtres et cinq tentatives de meurtre. Il est acquitté le 23 octobre 2025. Le juge estime que les preuves contre lui ne sont pas assez fiables, tout en constatant que des soldats ont tiré sans justification sur des civils non armés."
    }
   ],
   "mots": [
    [
     "Unionistes",
     "Ceux qui veulent que l’Irlande du Nord reste dans le Royaume-Uni. Ce sont surtout des protestants.",
     "https://fr.wikipedia.org/wiki/Unionisme_en_Irlande"
    ],
    [
     "Nationalistes",
     "Ceux qui veulent que toute l’île d’Irlande forme un seul pays. Ce sont surtout des catholiques.",
     "https://fr.wikipedia.org/wiki/Nationalisme_irlandais"
    ],
    [
     "Républicains",
     "Les nationalistes les plus radicaux. Ils veulent le départ des Britanniques et une république sur toute l’île. Une partie d’entre eux a pris les armes.",
     "https://fr.wikipedia.org/wiki/Républicanisme_irlandais"
    ],
    [
     "Loyalistes",
     "Les unionistes les plus radicaux. Une partie d’entre eux a aussi pris les armes.",
     "https://fr.wikipedia.org/wiki/Loyalisme_d%27Ulster"
    ],
    [
     "L’IRA",
     "Groupe armé républicain et clandestin. Il a posé des bombes et tué des soldats, des policiers et aussi des civils. En face, des groupes armés loyalistes ont également tué des civils.",
     "https://fr.wikipedia.org/wiki/Armée_républicaine_irlandaise_provisoire"
    ],
    [
     "Les Troubles",
     "Le nom donné à ce conflit, qui va de la fin des années 1960 jusqu’à l’accord de paix de 1998.",
     "https://fr.wikipedia.org/wiki/Conflit_nord-irlandais"
    ],
    [
     "Prison sans procès",
     "À partir d’août 1971, des suspects sont enfermés sans passer devant un juge. On appelle cela l’internement. C’est contre cela que les gens marchaient.",
     "https://fr.wikipedia.org/wiki/Opération_Demetrius"
    ],
    [
     "Derry ou Londonderry",
     "Deux noms pour la même ville. Les nationalistes disent plutôt Derry, les unionistes plutôt Londonderry.",
     "https://fr.wikipedia.org/wiki/Londonderry"
    ],
    [
     "Treize ou quatorze morts ?",
     "Un blessé, John Johnston, meurt en juin 1972. Sa famille y voit une conséquence de cette journée, et beaucoup le comptent comme la quatorzième victime. L’enquête de 2010 conclut plutôt qu’il est mort d’une tumeur au cerveau, sans lien avec ses blessures.",
     "https://fr.wikipedia.org/wiki/Bloody_Sunday_(1972)"
    ]
   ],
   "liens": [
    {
     "titre": "Bloody Sunday (1972), Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Bloody_Sunday_(1972)",
     "note": "Le plus complet, en français"
    },
    {
     "titre": "Museum of Free Derry",
     "url": "https://museumoffreederry.org/learn?slide=4",
     "note": "Le musée local, géré par une association dont font partie des proches des victimes ; en anglais"
    },
    {
     "titre": "Conclusions de l’enquête de 2010",
     "url": "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/279167/0030.pdf",
     "note": "Document officiel britannique, en anglais"
    },
    {
     "titre": "Discours de David Cameron, 2010",
     "url": "https://www.gov.uk/government/news/pm-statement-on-saville-inquiry",
     "note": "Les excuses officielles, en anglais"
    },
    {
     "titre": "Bloody Sunday, film de Paul Greengrass, 2002",
     "url": "https://www.imdb.com/title/tt0280491/",
     "note": "Reconstitution de la journée"
    }
   ]
  },
  "tempete": {
   "titre": "La Tempête",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1611",
   "texte": "Un magicien exilé sur une île tient enfin ses ennemis à sa merci. Va-t-il se venger ou pardonner ?",
   "sections": [
    {
     "t": "Avant la pièce",
     "x": "Prospero était duc de Milan. Plongé dans ses livres, il laisse son frère Antonio gouverner, et celui-ci lui vole sa place avec l’aide du roi de Naples. Prospero et sa fille Miranda, encore toute petite, sont abandonnés en mer. Ils arrivent sur une île où vivent l’esprit Ariel et Caliban."
    },
    {
     "t": "L’histoire",
     "x": "Douze ans plus tard, le navire de ses ennemis passe au large. Prospero demande à Ariel de déclencher une tempête. Les naufragés se croient seuls survivants et errent sur l’île. Ferdinand, le fils du roi, tombe amoureux de Miranda. Pendant ce temps, Caliban prépare un complot contre son maître avec deux ivrognes."
    },
    {
     "t": "La fin",
     "x": "Prospero a tous ses ennemis entre les mains et choisit de pardonner. Il approuve les fiançailles de Miranda et de Ferdinand, libère Ariel, renonce à la magie et se prépare à rentrer à Milan. Dans les derniers vers, il demande au public de le libérer à son tour par ses applaudissements.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "Un duc",
     "Un noble de très haut rang. Dans la pièce, il dirige Milan, qui est alors un petit État à part entière.",
     "https://fr.wikipedia.org/wiki/Duché_de_Milan"
    ],
    [
     "L’épilogue",
     "Un petit discours au public, une fois l’histoire finie.",
     "https://fr.wikipedia.org/wiki/Épilogue"
    ]
   ],
   "liens": [
    {
     "titre": "La Tempête, Wikisource",
     "url": "https://fr.wikisource.org/wiki/La_Temp%C3%AAte_(Shakespeare,_trad._Hugo)",
     "note": "Texte complet en français, gratuit (traduction du 19e siècle)"
    },
    {
     "titre": "La Tempête, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/La_Tempête_(Shakespeare)",
     "note": "Résumé détaillé, en français"
    },
    {
     "titre": "The Tempest, MIT",
     "url": "http://shakespeare.mit.edu/tempest/full.html",
     "note": "Texte original en anglais"
    }
   ]
  },
  "cesar": {
   "titre": "Jules César",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1599",
   "texte": "Pour sauver la République, des sénateurs assassinent César. Un discours suffit à retourner tout Rome contre eux.",
   "sections": [
    {
     "t": "L’histoire",
     "x": "César rentre à Rome en vainqueur. Des sénateurs craignent qu’il devienne roi. Cassius convainc Brutus, pourtant ami de César, de se joindre au complot. César est poignardé au Sénat le jour des ides de mars."
    },
    {
     "t": "Le discours",
     "x": "Brutus explique son geste à la foule, qui l’approuve. Il laisse ensuite Marc Antoine parler à son tour. Antoine répète que Brutus est « un homme honorable », avec de plus en plus d’ironie, montre le corps et lit le testament de César. La foule se soulève. La phrase qu’Iron Maiden a prise comme titre vient du début de ce discours."
    },
    {
     "t": "La fin",
     "x": "La guerre civile éclate. Brutus et Cassius sont vaincus à Philippes et meurent. Devant le corps de Brutus, Antoine reconnaît qu’il était le plus noble de tous.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "Les ides de mars",
     "Le 15 mars, chez les Romains. Le vrai César a été assassiné ce jour-là, en 44 avant notre ère.",
     "https://fr.wikipedia.org/wiki/Ides_de_mars"
    ],
    [
     "La République romaine",
     "L’époque où Rome n’avait plus de roi. Des élus et le Sénat dirigeaient.",
     "https://fr.wikipedia.org/wiki/République_romaine"
    ]
   ],
   "liens": [
    {
     "titre": "Jules César, Projet Gutenberg",
     "url": "https://www.gutenberg.org/ebooks/15847",
     "note": "Texte complet en français, gratuit (traduction de François Guizot)"
    },
    {
     "titre": "Jules César, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Jules_César_(Shakespeare)",
     "note": "Résumé, en français"
    },
    {
     "titre": "Julius Caesar, MIT",
     "url": "http://shakespeare.mit.edu/julius_caesar/full.html",
     "note": "Texte original en anglais"
    }
   ]
  },
  "commeilvousplaira": {
   "titre": "Comme il vous plaira",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1599",
   "texte": "Chassés de la cour, des exilés se réfugient en forêt, où l’on se déguise, on philosophe et on tombe amoureux.",
   "sections": [
    {
     "t": "L’histoire",
     "x": "Un duc a été chassé par son frère et vit dans la forêt d’Arden avec quelques fidèles. Sa fille Rosalinde est bannie à son tour. Elle s’enfuit déguisée en garçon avec sa cousine Célia. En forêt, elle retrouve Orlando, qui l’aime et accroche des poèmes aux arbres. Sans se dévoiler, elle lui propose de s’entraîner à lui faire la cour."
    },
    {
     "t": "La tirade",
     "x": "Jaques, un compagnon du duc, observe tout ce monde avec mélancolie. Il compare la vie à une pièce en sept actes, du nourrisson au vieillard. C’est ce passage que Rush paraphrase."
    },
    {
     "t": "La fin",
     "x": "Rosalinde révèle son identité et quatre couples se marient. Le frère usurpateur se repent et rend le duché. Jaques, lui, refuse la fête et s’en va.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "Une pastorale",
     "Une histoire qui se passe à la campagne, dans une nature de rêve, loin de la ville et de la cour.",
     "https://fr.wikipedia.org/wiki/Poésie_pastorale"
    ],
    [
     "Une tirade",
     "Un long passage dit d’un trait par un seul personnage.",
     "https://fr.wikipedia.org/wiki/Tirade"
    ]
   ],
   "liens": [
    {
     "titre": "Comme il vous plaira, Wikisource",
     "url": "https://fr.wikisource.org/wiki/Comme_il_vous_plaira_(trad._Hugo)",
     "note": "Texte complet en français, gratuit (traduction du 19e siècle)"
    },
    {
     "titre": "Comme il vous plaira, World History Encyclopedia",
     "url": "https://www.worldhistory.org/trans/fr/1-24451/comme-il-vous-plaira/",
     "note": "Article clair, en français"
    },
    {
     "titre": "As You Like It, MIT",
     "url": "http://shakespeare.mit.edu/asyoulikeit/full.html",
     "note": "Texte original en anglais"
    }
   ]
  },
  "romeo": {
   "titre": "Roméo et Juliette",
   "genre": "Théâtre",
   "auteur": "shakespeare",
   "info": "Pièce · vers 1595",
   "texte": "À Vérone, deux jeunes gens de familles ennemies s’aiment et se marient en secret.",
   "sections": [
    {
     "t": "L’histoire",
     "x": "Roméo Montaigu se glisse à un bal chez les Capulet, la famille ennemie, et tombe amoureux de Juliette. Ils se marient en secret dès le lendemain. Mais une bagarre éclate : Tybalt, cousin de Juliette, tue Mercutio, l’ami de Roméo, et Roméo tue Tybalt. Il est banni de la ville."
    },
    {
     "t": "La fin",
     "x": "Pour échapper à un mariage forcé, Juliette se fait passer pour morte. Le message qui devait prévenir Roméo n’arrive jamais. Il la croit perdue, et les deux amants meurent. Leurs familles se réconcilient, trop tard.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "« Wherefore art thou Romeo? »",
     "Juliette ne demande pas où est Roméo. « Wherefore » veut dire « pourquoi » : pourquoi faut-il qu’il soit un Montaigu ?"
    ]
   ],
   "liens": [
    {
     "titre": "Roméo et Juliette, Wikisource",
     "url": "https://fr.wikisource.org/wiki/Roméo_et_Juliette_(trad._Hugo)",
     "note": "Texte complet en français, gratuit (traduction du 19e siècle)"
    },
    {
     "titre": "Roméo et Juliette, World History Encyclopedia",
     "url": "https://www.worldhistory.org/trans/fr/1-24216/romeo-et-juliette/",
     "note": "Article clair, en français"
    },
    {
     "titre": "Romeo and Juliet, MIT",
     "url": "http://shakespeare.mit.edu/romeo_juliet/full.html",
     "note": "Texte original en anglais"
    }
   ]
  },
  "psaume77": {
   "titre": "Le psaume 77",
   "genre": "Textes sacrés",
   "auteur": "bible",
   "info": "Poème biblique",
   "texte": "Un homme en détresse doute de Dieu, puis reprend confiance.",
   "sections": [
    {
     "t": "Ce qu’il dit",
     "x": "La nuit, un homme n’arrive ni à dormir ni à se consoler. Il se demande si Dieu l’a oublié. Puis il se rappelle les prodiges du passé, et sa plainte devient un chant d’admiration."
    },
    {
     "t": "L’image des eaux",
     "x": "À la fin, les eaux voient Dieu et se mettent à trembler, au milieu du tonnerre et des éclairs. Le texte évoque la traversée de la mer par le peuple de Moïse. Le verset sur les eaux, en latin, donne son titre à l’ouverture d’Aqua."
    }
   ],
   "mots": [
    [
     "Un psaume",
     "Un poème religieux, fait pour être chanté ou prié. La Bible en contient 150.",
     "https://fr.wikipedia.org/wiki/Psaume"
    ],
    [
     "La Vulgate",
     "La Bible traduite en latin, à la fin de l’Antiquité. Ce psaume y porte le numéro 76.",
     "https://fr.wikipedia.org/wiki/Vulgate"
    ],
    [
     "Pourquoi le numéro change",
     "Selon les Bibles, le même psaume peut avoir un numéro de plus ou de moins.",
     "https://fr.wikipedia.org/wiki/Livre_des_Psaumes"
    ]
   ],
   "liens": [
    {
     "titre": "Psaume 77, Lueur",
     "url": "https://lueur.org/bible/psaumes77",
     "note": "Texte en français (traduction Segond)"
    }
   ]
  },
  "psaume40": {
   "titre": "Le psaume 40",
   "genre": "Textes sacrés",
   "auteur": "bible",
   "info": "Poème biblique",
   "texte": "Quelqu’un remercie Dieu de l’avoir sorti d’un mauvais pas, puis l’appelle encore à l’aide.",
   "sections": [
    {
     "t": "Ce qu’il dit",
     "x": "Celui qui parle a attendu avec patience, et Dieu l’a tiré d’une fosse boueuse pour le poser sur un rocher. Il a maintenant un « chant nouveau » à chanter. Mais la fin est plus inquiète : ses malheurs continuent et il demande à Dieu de se hâter."
    }
   ],
   "mots": [
    [
     "Un psaume",
     "Un poème religieux, fait pour être chanté ou prié. La Bible en contient 150.",
     "https://fr.wikipedia.org/wiki/Psaume"
    ],
    [
     "Pourquoi le numéro change",
     "Selon les Bibles, le même psaume peut avoir un numéro de plus ou de moins.",
     "https://fr.wikipedia.org/wiki/Livre_des_Psaumes"
    ]
   ],
   "liens": [
    {
     "titre": "Psaume 40, Lueur",
     "url": "https://lueur.org/bible/psaumes40",
     "note": "Texte en français (traduction Segond)"
    },
    {
     "titre": "Bono sur les psaumes, PBS",
     "url": "https://www.pbs.org/wnet/religionandethics/2002/03/01/web-exclusive-bono/18979",
     "note": "Extrait de son introduction, en anglais"
    }
   ]
  },
  "paques": {
   "titre": "Le dimanche de Pâques",
   "genre": "Textes sacrés",
   "auteur": "bible",
   "info": "Récit des Évangiles",
   "texte": "Les chrétiens y célèbrent la résurrection de Jésus, au centre de leur foi.",
   "sections": [
    {
     "t": "Le récit",
     "x": "Selon les Évangiles, Jésus est crucifié à Jérusalem. Le troisième jour, des femmes trouvent son tombeau vide, puis il apparaît à ses proches. Pour les chrétiens, c’est la victoire de la vie sur la mort."
    },
    {
     "t": "Pourquoi U2 y pense",
     "x": "En Irlande du Nord, le conflit portait sur l’appartenance au Royaume-Uni, mais un camp était surtout protestant et l’autre surtout catholique. Or tous célèbrent Pâques. Bono voulait donc opposer un dimanche de mort à un dimanche de vie."
    }
   ],
   "mots": [
    [
     "Les Évangiles",
     "Les quatre livres de la Bible qui racontent la vie de Jésus.",
     "https://fr.wikipedia.org/wiki/Évangile"
    ],
    [
     "Catholiques",
     "Les chrétiens qui reconnaissent l’autorité du pape.",
     "https://fr.wikipedia.org/wiki/Catholicisme"
    ],
    [
     "Protestants",
     "Les chrétiens dont les Églises se sont séparées du pape au 16e siècle.",
     "https://fr.wikipedia.org/wiki/Protestantisme"
    ]
   ],
   "liens": [
    {
     "titre": "Pâques au Canada, L’Encyclopédie canadienne",
     "url": "https://www.thecanadianencyclopedia.ca/fr/article/paques-au-canada",
     "note": "Sens de la fête et coutumes au Canada, en français"
    },
    {
     "titre": "Pâques, World History Encyclopedia",
     "url": "https://www.worldhistory.org/trans/fr/1-12554/paques/",
     "note": "Plus complet, en français"
    }
   ]
  },
  "westsidestory": {
   "titre": "West Side Story",
   "genre": "Comédies musicales",
   "info": "Comédie musicale · 1957",
   "texte": "Roméo et Juliette, transposé dans le New York des années 1950.",
   "sections": [
    {
     "t": "Qui l’a créée",
     "x": "L’idée vient du chorégraphe Jerome Robbins. Leonard Bernstein signe la musique, Stephen Sondheim les paroles et Arthur Laurents le livret."
    },
    {
     "t": "L’histoire",
     "x": "Deux bandes de jeunes se disputent un quartier : les Jets, de jeunes Blancs nés aux États-Unis, et les Sharks, venus de Porto Rico. Tony, un ancien Jet, tombe amoureux de Maria, la sœur du chef des Sharks. « Somewhere » exprime l’espoir d’un endroit où s’aimer en paix."
    },
    {
     "t": "La fin",
     "x": "Tony est tué. Contrairement à Juliette, Maria survit, et c’est elle qui met les deux bandes devant leur haine.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "Le livret",
     "Ici, l’histoire et les dialogues parlés. Les paroles des chansons sont écrites à part, par Stephen Sondheim.",
     "https://fr.wikipedia.org/wiki/Livret_(musique)"
    ]
   ],
   "liens": [
    {
     "titre": "West Side Story, Larousse",
     "url": "https://www.larousse.fr/encyclopedie/film/West_Side_Story/10750",
     "note": "Sur le film de 1961, en français"
    },
    {
     "titre": "West Side Story, site officiel",
     "url": "https://www.westsidestory.com/timeline",
     "note": "Chronologie, en anglais"
    }
   ]
  },
  "solidarnosc": {
   "titre": "Solidarność et la loi martiale en Pologne",
   "genre": "Événements",
   "info": "1980-1983 · Pologne",
   "texte": "Un syndicat ouvrier tient tête au pouvoir communiste. Le régime répond en envoyant l’armée dans les rues.",
   "sources": [
    "wmlp"
   ],
   "sections": [
    {
     "t": "Avant",
     "x": "La Pologne est alors un pays communiste, sous l’influence de l’Union soviétique. Aucun syndicat indépendant du pouvoir n’y est permis. En août 1980, les ouvriers des chantiers navals de Gdańsk se mettent en grève. De cette grève naît Solidarność, « Solidarité », mené par l’électricien Lech Wałęsa. Le syndicat comptera jusqu’à dix millions de membres."
    },
    {
     "t": "La loi martiale",
     "x": "Le 13 décembre 1981, le général Jaruzelski met le pays sous le contrôle de l’armée. Couvre-feu, censure, téléphones sur écoute : des milliers d’opposants sont enfermés sans procès, dont Wałęsa. La loi martiale est levée en juillet 1983."
    },
    {
     "t": "Après",
     "x": "Wałęsa reçoit le prix Nobel de la paix en 1983. En 1989, des élections en partie libres mènent Solidarność au gouvernement. Wałęsa devient président l’année suivante."
    }
   ],
   "mots": [
    [
     "La loi martiale",
     "Une situation d’exception où l’armée remplace la police et où des libertés sont suspendues.",
     "https://fr.wikipedia.org/wiki/Loi_martiale"
    ],
    [
     "Un syndicat",
     "Un groupe de travailleurs qui s’unissent pour défendre leurs droits.",
     "https://fr.wikipedia.org/wiki/Syndicat"
    ],
    [
     "Le bloc de l’Est",
     "Les pays communistes d’Europe, liés à l’Union soviétique pendant la guerre froide.",
     "https://fr.wikipedia.org/wiki/Guerre_froide"
    ]
   ],
   "liens": [
    {
     "titre": "Solidarność, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Solidarność",
     "note": "En français"
    },
    {
     "titre": "La loi martiale en Pologne, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/État_de_siège_en_Pologne_de_1981_à_1983",
     "note": "En français"
    },
    {
     "titre": "Lech Wałęsa, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Lech_Wałęsa",
     "note": "En français"
    }
   ]
  },
  "attica": {
   "titre": "La mutinerie de la prison d’Attica",
   "genre": "Événements",
   "info": "9 au 13 septembre 1971 · État de New York",
   "texte": "Des prisonniers se révoltent contre leurs conditions de vie. La reprise de la prison par la force fait des dizaines de morts.",
   "sources": [
    "wari"
   ],
   "sections": [
    {
     "t": "Avant",
     "x": "La prison d’Attica est surpeuplée. Les détenus passent 14 à 16 heures par jour en cellule. Ils dénoncent aussi le racisme des gardiens. Plus de la moitié d’entre eux sont noirs."
    },
    {
     "t": "La mutinerie",
     "x": "Le 9 septembre 1971, plus de mille détenus prennent le contrôle de la prison et retiennent 42 employés en otage. Un gardien, William Quinn, est mortellement blessé. Pendant quatre jours, on négocie. Les autorités acceptent une bonne partie des demandes, mais refusent l’amnistie."
    },
    {
     "t": "L’assaut",
     "x": "Le 13 septembre, le gouverneur Nelson Rockefeller fait donner l’assaut. Au total, 43 personnes meurent, des détenus et des employés de la prison. Presque toutes ont été tuées par les balles des forces de l’ordre."
    }
   ],
   "mots": [
    [
     "Une mutinerie",
     "Une révolte collective contre l’autorité, ici celle de la prison.",
     "https://fr.wikipedia.org/wiki/Mutinerie"
    ],
    [
     "L’amnistie",
     "La promesse de ne pas poursuivre les gens en justice pour ce qu’ils ont fait.",
     "https://fr.wikipedia.org/wiki/Amnistie"
    ],
    [
     "Nelson Rockefeller",
     "Le gouverneur de l’État de New York, donc le responsable politique de la prison.",
     "https://fr.wikipedia.org/wiki/Nelson_Rockefeller"
    ]
   ],
   "liens": [
    {
     "titre": "La mutinerie d’Attica, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Mutinerie_de_la_prison_d%27Attica",
     "note": "En français"
    },
    {
     "titre": "Attica Prison riot, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Attica_Prison_riot",
     "note": "Plus complet, en anglais"
    }
   ]
  },
  "soldiergirls": {
   "titre": "Soldier Girls",
   "genre": "Films",
   "info": "Documentaire · 1981 · États-Unis",
   "texte": "Une caméra suit de jeunes recrues américaines pendant leur formation militaire.",
   "sources": [
    "wsg"
   ],
   "sections": [
    {
     "t": "Le film",
     "x": "Nick Broomfield et Joan Churchill filment pendant quatorze semaines des femmes qui font leurs classes à Fort Gordon, en Géorgie. L’entraînement est dur, et l’on voit plusieurs d’entre elles s’endurcir peu à peu."
    }
   ],
   "mots": [
    [
     "Faire ses classes",
     "Suivre la formation de base que reçoit tout nouveau soldat."
    ],
    [
     "Un documentaire",
     "Un film qui montre des faits et des gens réels, et non une histoire inventée.",
     "https://fr.wikipedia.org/wiki/Documentaire"
    ]
   ],
   "liens": [
    {
     "titre": "Soldier Girls, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Soldier_Girls",
     "note": "En anglais"
    },
    {
     "titre": "Soldier Girls, Film at Lincoln Center",
     "url": "https://www.filmlinc.org/nyff2019/films/soldier-girls/",
     "note": "En anglais"
    }
   ]
  },
  "isaie40": {
   "titre": "Livre d’Isaïe, chapitre 40",
   "genre": "Textes sacrés",
   "info": "Ancien Testament · Bible",
   "texte": "Un message de réconfort : ceux qui font confiance à Dieu retrouveront des forces.",
   "auteur": "bible",
   "sections": [
    {
     "t": "Ce qu’il dit",
     "x": "Le chapitre s’adresse à un peuple épuisé. Même les jeunes se fatiguent et tombent, dit le texte, mais ceux qui espèrent en Dieu s’envoleront comme des aigles et courront sans se lasser."
    }
   ],
   "mots": [
    [
     "Isaïe",
     "Un prophète de la Bible, c’est-à-dire quelqu’un qui parle au nom de Dieu.",
     "https://fr.wikipedia.org/wiki/Isaïe"
    ],
    [
     "L’Ancien Testament",
     "La première partie de la Bible chrétienne, celle d’avant Jésus.",
     "https://fr.wikipedia.org/wiki/Ancien_Testament"
    ]
   ],
   "liens": [
    {
     "titre": "Isaïe 40, Lueur",
     "url": "https://lueur.org/bible/esaie40",
     "note": "Texte en français (traduction Segond)"
    },
    {
     "titre": "Livre d’Isaïe, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Livre_d%27Isaïe",
     "note": "En français"
    }
   ]
  },
  "tomsawyer": {
   "titre": "Les Aventures de Tom Sawyer",
   "genre": "Romans et nouvelles",
   "info": "Mark Twain · Roman · 1876",
   "texte": "Un garçon malin et rebelle fait les quatre cents coups au bord du Mississippi.",
   "sections": [
    {
     "t": "L’histoire",
     "x": "Vers 1844, dans une petite ville du Missouri, l’orphelin Tom Sawyer vit chez sa tante Polly. Il sèche l’école, joue des tours et rêve d’aventure avec son ami Huckleberry Finn. Une nuit, au cimetière, les deux garçons sont témoins d’un meurtre."
    },
    {
     "t": "La fin",
     "x": "Tom finit par dire la vérité au procès et sauve un innocent. Plus tard, Huck et lui découvrent un trésor.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "Mark Twain",
     "Écrivain américain, de son vrai nom Samuel Clemens. Il s’est inspiré de sa propre enfance.",
     "https://fr.wikipedia.org/wiki/Mark_Twain"
    ],
    [
     "Le Mississippi",
     "Le grand fleuve qui traverse les États-Unis du nord au sud.",
     "https://fr.wikipedia.org/wiki/Mississippi_(fleuve)"
    ]
   ],
   "liens": [
    {
     "titre": "Les Aventures de Tom Sawyer, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Les_Aventures_de_Tom_Sawyer",
     "note": "En français"
    }
   ]
  },
  "nicemorning": {
   "titre": "A Nice Morning Drive",
   "genre": "Romans et nouvelles",
   "info": "Richard Foster · Nouvelle · 1973",
   "texte": "Dans un futur obsédé par la sécurité, un homme sort sa vieille voiture de sport et se fait prendre en chasse.",
   "sources": [
    "nmd"
   ],
   "sections": [
    {
     "t": "L’histoire",
     "x": "La nouvelle paraît dans un magazine automobile américain, Road & Track. Les lois ont imposé d’énormes voitures presque indestructibles. Leurs conducteurs s’amusent à percuter les vieux modèles. Un matin, Buzz sort sa petite MG décapotable, et deux de ces mastodontes le poursuivent."
    },
    {
     "t": "La fin",
     "x": "Buzz leur échappe de justesse, et les deux grosses voitures se percutent. Il répare la sienne, mais renonce à la conduire quand une nouvelle règle encore plus stricte s’annonce.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "Une nouvelle",
     "Une histoire courte, bien plus brève qu’un roman.",
     "https://fr.wikipedia.org/wiki/Nouvelle"
    ],
    [
     "Une barchetta",
     "« Petit bateau » en italien. C’est une voiture de sport à deux places, sans toit. Neil Peart pensait à la Ferrari 166 MM.",
     "https://fr.wikipedia.org/wiki/Barchetta"
    ]
   ],
   "liens": [
    {
     "titre": "A Nice Morning Drive",
     "url": "https://pwrwindows.2112.net/transcripts/19731100roadandtrack.htm",
     "note": "La nouvelle, en anglais"
    },
    {
     "titre": "La rencontre de Foster et de Peart, 2007",
     "url": "https://www.rushisaband.com/blog/2007/07/13/1121/A-Nice-Morning-Drive-author-recounts-cycle-ride-with-Neil-Peart/",
     "note": "En anglais"
    }
   ]
  },
  "usa": {
   "titre": "La trilogie U.S.A.",
   "genre": "Romans et nouvelles",
   "info": "John Dos Passos · Trois romans · 1930-1936",
   "texte": "Le portrait d’un pays entier, raconté comme un montage de cinéma.",
   "sources": [
    "wusa"
   ],
   "sections": [
    {
     "t": "Le livre",
     "x": "Trois romans suivent douze personnages dans l’Amérique du début du 20e siècle. Dos Passos coupe leurs histoires avec des titres de journaux, des paroles de chansons et de courtes biographies de gens célèbres."
    },
    {
     "t": "« L’Œil de la caméra »",
     "x": "D’autres passages s’appellent « The Camera Eye ». L’auteur y livre ses propres souvenirs et impressions, comme s’il filmait ce qui lui passe par la tête."
    }
   ],
   "mots": [
    [
     "Une trilogie",
     "Une œuvre en trois parties.",
     "https://fr.wikipedia.org/wiki/Trilogie"
    ],
    [
     "Le courant de conscience",
     "Une façon d’écrire qui suit les pensées comme elles viennent, sans les ranger.",
     "https://fr.wikipedia.org/wiki/Courant_de_conscience"
    ]
   ],
   "liens": [
    {
     "titre": "U.S.A., Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/U.S.A._(trilogie)",
     "note": "En français"
    },
    {
     "titre": "John Dos Passos, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/John_Dos_Passos",
     "note": "En français"
    }
   ]
  },
  "septiemefils": {
   "titre": "Le Septième Fils",
   "genre": "Romans et nouvelles",
   "info": "Orson Scott Card · Roman · 1987",
   "texte": "Un enfant naît avec de grands pouvoirs, et une force obscure veut sa mort.",
   "sections": [
    {
     "t": "L’histoire",
     "x": "Dans une Amérique imaginaire du 19e siècle, la magie existe. Alvin est le septième fils d’un homme qui était lui-même un septième fils, ce qui lui promet des pouvoirs immenses. Une force mystérieuse, le Défaiseur, tente de le tuer dès sa naissance."
    },
    {
     "t": "La légende",
     "x": "Card reprend une vieille croyance, présente dans plusieurs pays. Selon les régions, le septième fils d’un septième fils est un guérisseur, un voyant ou un enfant maudit."
    }
   ],
   "mots": [
    [
     "Le folklore",
     "Les légendes et les croyances qu’un peuple se transmet.",
     "https://fr.wikipedia.org/wiki/Folklore"
    ],
    [
     "La fantasy",
     "Un genre d’histoires où la magie fait partie du monde.",
     "https://fr.wikipedia.org/wiki/Fantasy"
    ]
   ],
   "liens": [
    {
     "titre": "Le Septième Fils, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Le_Septième_Fils",
     "note": "En français"
    },
    {
     "titre": "La légende du septième fils, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Seventh_son_of_a_seventh_son",
     "note": "En anglais"
    }
   ]
  },
  "moonchild": {
   "titre": "Moonchild",
   "genre": "Romans et nouvelles",
   "info": "Aleister Crowley · Roman · écrit en 1917, publié en 1929",
   "texte": "Deux camps de magiciens se font la guerre pour un enfant à naître.",
   "sources": [
    "wmoo"
   ],
   "sections": [
    {
     "t": "L’histoire",
     "x": "Peu avant la Première Guerre mondiale, un magicien persuade une jeune femme de porter un enfant hors du commun, habité par un être surnaturel. Pour y arriver, il multiplie les rituels. Un groupe rival, voué à la magie noire, veut l’en empêcher."
    },
    {
     "t": "L’auteur",
     "x": "L’Anglais Aleister Crowley était écrivain et occultiste. Très controversé de son vivant, il a ensuite fasciné beaucoup de musiciens."
    }
   ],
   "mots": [
    [
     "Un occultiste",
     "Quelqu’un qui étudie ou pratique la magie et les sciences dites cachées.",
     "https://fr.wikipedia.org/wiki/Occultisme"
    ]
   ],
   "liens": [
    {
     "titre": "Moonchild, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Moonchild_(novel)",
     "note": "En anglais"
    },
    {
     "titre": "Aleister Crowley, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Aleister_Crowley",
     "note": "En français"
    }
   ]
  },
  "carousel": {
   "titre": "Carousel",
   "genre": "Comédies musicales",
   "info": "Comédie musicale · 1945",
   "texte": "Une histoire d’amour qui commence sur un manège et finit mal.",
   "sections": [
    {
     "t": "Qui l’a créée",
     "x": "Richard Rodgers signe la musique, Oscar Hammerstein II le texte et les paroles. Le spectacle s’ouvre sur une valse de manège, « The Carousel Waltz »."
    },
    {
     "t": "L’histoire",
     "x": "En 1873, sur la côte est des États-Unis, l’ouvrière Julie tombe amoureuse de Billy, qui travaille dans une fête foraine. Ils perdent tous deux leur emploi. Quand Julie attend un enfant, Billy se laisse entraîner dans un vol."
    },
    {
     "t": "La fin",
     "x": "Le vol échoue et Billy meurt. Des années plus tard, il obtient de revenir une journée sur terre pour aider sa fille.",
     "fin": 1
    }
   ],
   "mots": [
    [
     "Une valse",
     "Une danse à trois temps, celle qu’on entend souvent sur les manèges.",
     "https://fr.wikipedia.org/wiki/Valse"
    ],
    [
     "Broadway",
     "Le quartier des grands théâtres de New York.",
     "https://fr.wikipedia.org/wiki/Broadway_(théâtres)"
    ]
   ],
   "liens": [
    {
     "titre": "Carousel, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Carousel_(comédie_musicale)",
     "note": "En français"
    },
    {
     "titre": "Carousel, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Carousel_(musical)",
     "note": "Plus complet, en anglais"
    }
   ]
  },
  "yyz": {
   "titre": "L’aéroport Pearson de Toronto",
   "genre": "Lieux",
   "info": "Toronto · Canada",
   "texte": "L’aéroport de la ville de Rush. Son code, sur les étiquettes de bagages, est YYZ.",
   "sections": [
    {
     "t": "Le code",
     "x": "Chaque aéroport a un code de trois lettres. Celui de Toronto est YYZ. Une balise le diffuse en morse pour guider les avions : Y se dit « trait, point, trait, trait », et Z « trait, trait, point, point ». C’est ce rythme que Rush a mis en musique."
    }
   ],
   "mots": [
    [
     "Le morse",
     "Un code qui remplace les lettres par des sons courts et des sons longs.",
     "https://fr.wikipedia.org/wiki/Code_Morse_international"
    ],
    [
     "Le code IATA",
     "Le code de trois lettres qui désigne un aéroport.",
     "https://fr.wikipedia.org/wiki/Code_IATA_des_aéroports"
    ]
   ],
   "liens": [
    {
     "titre": "Aéroport Pearson, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Aéroport_international_Pearson_de_Toronto",
     "note": "En français"
    }
   ]
  },
  "spanishcity": {
   "titre": "Spanish City",
   "genre": "Lieux",
   "info": "Whitley Bay · Angleterre",
   "texte": "Une ancienne fête foraine au bord de la mer, dans le nord-est de l’Angleterre. Mark Knopfler a grandi tout près.",
   "sources": [
    "wspc",
    "sftol"
   ],
   "sections": [
    {
     "t": "Le lieu",
     "x": "Le bâtiment, reconnaissable à son grand dôme, ouvre en 1910 près de Newcastle. On y trouve une salle de concert, puis une salle de bal et une fête foraine."
    },
    {
     "t": "Knopfler et la fête",
     "x": "Knopfler a raconté que c’est là qu’il a entendu pour la première fois du rock joué très fort. Après la sortie de la chanson, on la passait chaque matin à l’ouverture."
    },
    {
     "t": "Aujourd’hui",
     "x": "La fête foraine a fermé à la fin des années 1990, puis le bâtiment au début des années 2000. Restauré, il a rouvert en 2018, avec des restaurants."
    }
   ],
   "mots": [
    [
     "Une fête foraine",
     "Un ensemble de manèges, de jeux et de stands.",
     "https://fr.wikipedia.org/wiki/Fête_foraine"
    ]
   ],
   "liens": [
    {
     "titre": "Spanish City, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Spanish_City",
     "note": "En anglais"
    }
   ]
  },
  "connolly": {
   "titre": "James Connolly",
   "genre": "Personnes",
   "info": "1868-1916 · Irlande",
   "texte": "Un syndicaliste et révolutionnaire irlandais qui défendait à la fois les ouvriers, l’indépendance et les femmes.",
   "sections": [
    {
     "t": "Sa vie",
     "x": "Né à Édimbourg, en Écosse, il défend les ouvriers en Écosse, en Irlande et aux États-Unis. En 1916, il est l’un des chefs de l’insurrection de Pâques, à Dublin, contre le pouvoir britannique. Il est fusillé la même année."
    },
    {
     "t": "L’idée reprise",
     "x": "En 1915, il écrit que l’ouvrier est l’esclave de la société capitaliste, et l’ouvrière l’esclave de cet esclave."
    }
   ],
   "mots": [
    [
     "L’insurrection de Pâques",
     "Un soulèvement armé à Dublin, en 1916, pour l’indépendance de l’Irlande. Il a échoué.",
     "https://fr.wikipedia.org/wiki/Insurrection_de_P%C3%A2ques_1916"
    ],
    [
     "Le capitalisme",
     "Un système où les entreprises appartiennent à des particuliers et cherchent le profit.",
     "https://fr.wikipedia.org/wiki/Capitalisme"
    ]
   ],
   "liens": [
    {
     "titre": "James Connolly, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/James_Connolly_(Irlande)",
     "note": "En français"
    }
   ],
   "sources": [
    "wwom"
   ]
  },
  "sinclair": {
   "titre": "John Sinclair",
   "genre": "Personnes",
   "info": "1941-2024 · États-Unis",
   "texte": "Un poète militant condamné à dix ans de prison pour deux joints.",
   "sources": [
    "wjsp",
    "wsin"
   ],
   "sections": [
    {
     "t": "Qui est-ce ?",
     "x": "Poète du Michigan, il a été le gérant du groupe de rock MC5. En 1968, il participe à la fondation du White Panther Party, un groupe antiraciste de militants blancs qui soutient les Black Panthers."
    },
    {
     "t": "L’affaire",
     "x": "En 1969, il est condamné à dix ans de prison pour avoir donné deux joints à une policière infiltrée. Beaucoup y voient une façon de faire taire un opposant."
    },
    {
     "t": "Le concert",
     "x": "Le 10 décembre 1971, environ 15 000 personnes se réunissent à Ann Arbor pour réclamer sa libération. Lennon et Ono y chantent, avec Stevie Wonder et d’autres. Sinclair sort de prison trois jours plus tard."
    }
   ],
   "mots": [
    [
     "Les Black Panthers",
     "Un mouvement révolutionnaire noir américain, fondé en 1966.",
     "https://fr.wikipedia.org/wiki/Black_Panther_Party"
    ],
    [
     "La contre-culture",
     "Dans les années 1960, un mouvement de jeunes qui rejetaient les règles de la société.",
     "https://fr.wikipedia.org/wiki/Contre-culture"
    ]
   ],
   "liens": [
    {
     "titre": "John Sinclair, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/John_Sinclair_(poète)",
     "note": "En français"
    },
    {
     "titre": "John Sinclair, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/John_Sinclair_(poet)",
     "note": "Plus complet, en anglais"
    }
   ]
  },
  "davis": {
   "titre": "Angela Davis",
   "genre": "Personnes",
   "info": "Née en 1944 · États-Unis",
   "texte": "Une philosophe et militante noire américaine, emprisonnée puis acquittée.",
   "sources": [
    "wdav"
   ],
   "sections": [
    {
     "t": "Qui est-ce ?",
     "x": "Professeure de philosophie, elle milite contre le racisme et au Parti communiste américain."
    },
    {
     "t": "L’affaire",
     "x": "En août 1970, un jeune homme armé prend des otages dans un tribunal de Californie. Quatre personnes meurent, dont le juge. Certaines des armes appartenaient à Angela Davis. Accusée d’enlèvement, de meurtre et de complot, elle devient l’une des personnes les plus recherchées par le FBI."
    },
    {
     "t": "Le procès",
     "x": "Elle passe environ seize mois en prison. Partout dans le monde, des comités réclament sa libération. En 1972, un jury l’acquitte de toutes les accusations. Elle a ensuite enseigné à l’université."
    }
   ],
   "mots": [
    [
     "Être acquitté",
     "Être déclaré non coupable par un tribunal."
    ],
    [
     "Le FBI",
     "La police fédérale des États-Unis.",
     "https://fr.wikipedia.org/wiki/Federal_Bureau_of_Investigation"
    ]
   ],
   "liens": [
    {
     "titre": "Angela Davis, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Angela_Davis",
     "note": "En français"
    }
   ]
  },
  "watertalk": {
   "titre": "Water Talk",
   "genre": "Poèmes",
   "info": "Yoko Ono · Poème · 1967",
   "texte": "Un court poème de Yoko Ono : les gens sont tous de l’eau, dans des récipients différents.",
   "sources": [
    "wwat"
   ],
   "sections": [
    {
     "t": "L’idée",
     "x": "Yoko Ono était déjà une artiste reconnue avant de rencontrer Lennon. L’eau revient souvent dans son œuvre. Ici, elle s’en sert pour dire que nos différences ne tiennent qu’à l’enveloppe."
    }
   ],
   "mots": [
    [
     "L’art conceptuel",
     "Un art où l’idée compte plus que l’objet.",
     "https://fr.wikipedia.org/wiki/Art_conceptuel"
    ]
   ],
   "liens": [
    {
     "titre": "Yoko Ono, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Yoko_Ono",
     "note": "En français"
    }
   ]
  },
  "stokes": {
   "titre": "Doris Stokes",
   "genre": "Personnes",
   "info": "1920-1987 · Angleterre",
   "texte": "Une médium très célèbre au Royaume-Uni dans les années 1980.",
   "sources": [
    "wsto"
   ],
   "sections": [
    {
     "t": "Sa carrière",
     "x": "Elle affirmait entendre les morts. Ses spectacles remplissaient de grandes salles, comme le Palladium de Londres, et ses livres se sont vendus à plus de deux millions d’exemplaires."
    },
    {
     "t": "Les doutes",
     "x": "De son vivant déjà, des policiers ont démenti l’aide qu’elle disait leur avoir apportée. En 1987, l’auteur Ian Wilson l’a accusée de tricher : selon lui, elle invitait elle-même certains spectateurs et se renseignait sur eux à l’avance."
    }
   ],
   "mots": [
    [
     "Une médium",
     "Une personne qui dit pouvoir communiquer avec les morts. Rien ne prouve que ce soit possible.",
     "https://fr.wikipedia.org/wiki/M%C3%A9dium_(spiritisme)"
    ],
    [
     "La voyance",
     "Le fait de prétendre voir l’avenir ou des choses cachées.",
     "https://fr.wikipedia.org/wiki/Voyance"
    ]
   ],
   "liens": [
    {
     "titre": "Doris Stokes, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Doris_Stokes",
     "note": "En anglais"
    }
   ]
  },
  "bresil1500": {
   "titre": "L’arrivée des Portugais au Brésil",
   "genre": "Événements",
   "info": "Avril 1500 · Brésil",
   "texte": "Une flotte portugaise en route vers l’Inde touche la côte du Brésil. Des peuples y vivent depuis des milliers d’années.",
   "sources": [
    "cab1",
    "cab2",
    "cab3",
    "cab4",
    "cab6",
    "cab5",
    "cab7"
   ],
   "sections": [
    {
     "t": "Avant",
     "x": "L’Espagne et le Portugal cherchent des routes par la mer. En 1494, par le traité de Tordesillas, ils se partagent les terres déjà trouvées et celles à trouver, sans consulter leurs habitants. L’est du Brésil tombe du côté portugais."
    },
    {
     "t": "Avril 1500",
     "x": "La flotte de Pedro Álvares Cabral quitte Lisbonne en mars. Le 22 avril, elle aperçoit la côte, au sud de l’actuel État de Bahia. Sur place vivent les Tupiniquim, un peuple tupi. Les Portugais restent une dizaine de jours, font dire deux messes et plantent une grande croix. Pero Vaz de Caminha raconte tout dans une lettre au roi."
    },
    {
     "t": "Après",
     "x": "Les maladies, les guerres et l’esclavage tuent une très grande partie des peuples autochtones. Puis les colons font venir de force des Africains : environ 4,8 millions arrivent vivants au Brésil. L’esclavage n’y est aboli qu’en 1888, plus tard que partout ailleurs en Amérique."
    },
    {
     "t": "Le nom du pays",
     "x": "Les Portugais l’appellent d’abord « île de la Vraie Croix », puis « Terre de la Sainte Croix ». « Brésil » vient sans doute d’un arbre au bois rouge comme la braise, le bois-brésil, dont on tirait une teinture."
    }
   ],
   "mots": [
    [
     "« Découverte »",
     "C’est le mot des Européens. Les peuples qui vivaient déjà là ont vu arriver des inconnus, puis des envahisseurs.",
     "https://fr.wikipedia.org/wiki/Grandes_découvertes"
    ],
    [
     "Tupiniquim",
     "Le peuple que Cabral rencontre. Il existe toujours aujourd’hui.",
     "https://fr.wikipedia.org/wiki/Tupiniquim"
    ],
    [
     "Le traité de Tordesillas",
     "L’accord de 1494 qui partage les nouvelles terres entre l’Espagne et le Portugal.",
     "https://fr.wikipedia.org/wiki/Traité_de_Tordesillas"
    ],
    [
     "Le bois-brésil",
     "L’arbre à teinture rouge qui a donné son nom au pays.",
     "https://fr.wikipedia.org/wiki/Paubrasilia_echinata"
    ],
    [
     "L’esclavage au Brésil",
     "Il a d’abord touché les autochtones, puis surtout les Africains et leurs descendants. Il n’est aboli qu’en 1888.",
     "https://fr.wikipedia.org/wiki/Esclavage_au_Brésil"
    ]
   ],
   "liens": [
    {
     "titre": "Pedro Álvares Cabral, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Pedro_Álvares_Cabral",
     "note": "En français"
    },
    {
     "titre": "Pero Vaz de Caminha, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Pero_Vaz_de_Caminha",
     "note": "L’auteur de la lettre au roi ; en français"
    },
    {
     "titre": "La lettre de Caminha",
     "url": "https://eada.lib.umd.edu/text-entries/pero-vaz-de-caminhas-letter-to-king-dom-manuel",
     "note": "Extraits, en anglais"
    }
   ]
  },
  "navigations": {
   "titre": "Les grandes navigations",
   "genre": "Événements",
   "info": "15e et 16e siècles · Atlantique",
   "texte": "Des équipages partent vers des mers mal connues. Beaucoup ne reviennent pas.",
   "sources": [
    "nav1",
    "nav2",
    "nav3",
    "cab1"
   ],
   "sections": [
    {
     "t": "Les bateaux",
     "x": "Les Portugais explorent les côtes avec la caravelle, petite et maniable, qui sait remonter le vent. Pour les longs voyages, ils utilisent plutôt la nef, plus grosse, qui porte plus d’hommes et de marchandises."
    },
    {
     "t": "Les dangers",
     "x": "Tempêtes, naufrages, maladies. La flotte de Cabral compte treize navires au départ. L’un disparaît dès le début du voyage et quatre coulent dans une tempête de l’Atlantique Sud, après l’escale au Brésil. Le scorbut, causé par le manque de vitamine C, aurait tué à lui seul environ deux millions de marins entre l’époque de Colomb et le milieu du 19e siècle."
    }
   ],
   "mots": [
    [
     "Une caravelle",
     "Un voilier portugais du 15e siècle, léger et fait pour explorer.",
     "https://fr.wikipedia.org/wiki/Caravelle_(navire)"
    ],
    [
     "Une nef, ou caraque",
     "Un gros navire rond à haute coque, pour les longs voyages.",
     "https://fr.wikipedia.org/wiki/Caraque"
    ],
    [
     "Le scorbut",
     "Une maladie due au manque de vitamine C. Les gencives saignent, les dents tombent, et on en meurt sans traitement.",
     "https://fr.wikipedia.org/wiki/Scorbut"
    ]
   ],
   "liens": [
    {
     "titre": "Grandes découvertes, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Grandes_découvertes",
     "note": "En français"
    }
   ]
  },
  "cruxave": {
   "titre": "Vexilla Regis",
   "genre": "Musique",
   "info": "Chant latin · 6e siècle",
   "texte": "Un très vieux chant d’église sur la croix de Jésus. Angra s’en est servi dans deux albums.",
   "sources": [
    "cru1",
    "cru2",
    "vex1"
   ],
   "sections": [
    {
     "t": "Le chant",
     "x": "« Vexilla Regis » veut dire « Les étendards du Roi ». Il est attribué à Venance Fortunat, un poète du 6e siècle. Des couplets ont été retirés et d’autres ajoutés au fil des siècles."
    },
    {
     "t": "« Salve ara »",
     "x": "« Salut, autel ». Ce couplet fait partie du chant d’origine, mais il a longtemps été remplacé par d’autres. Angra le chante en latin dans Spread Your Fire."
    },
    {
     "t": "« O Crux ave »",
     "x": "« Salut, ô Croix ». Ce couplet a été ajouté plus tard, au Moyen Âge. Au 16e siècle, le compositeur italien Palestrina lui a donné une nouvelle musique pour chœur. C’est elle qu’on entend au début de Holy Land."
    }
   ],
   "mots": [
    [
     "La polyphonie",
     "Plusieurs mélodies chantées ou jouées en même temps.",
     "https://fr.wikipedia.org/wiki/Polyphonie"
    ],
    [
     "Venance Fortunat",
     "Un poète du 6e siècle, devenu évêque de Poitiers.",
     "https://fr.wikipedia.org/wiki/Venance_Fortunat"
    ]
   ],
   "liens": [
    {
     "titre": "Vexilla Regis, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Vexilla_Regis",
     "note": "En français"
    },
    {
     "titre": "Palestrina, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Giovanni_Pierluigi_da_Palestrina",
     "note": "En français"
    },
    {
     "titre": "La partition, CPDL",
     "url": "https://cpdl.org/wiki/index.php/Vexilla_Regis_I_(Giovanni_Pierluigi_da_Palestrina)",
     "note": "Partition gratuite, page en anglais"
    }
   ]
  },
  "renaissance": {
   "titre": "La Renaissance",
   "genre": "Événements",
   "info": "14e au 16e siècle · Italie, puis Europe",
   "texte": "Une époque où l’Europe se passionne à nouveau pour l’Antiquité et où les arts changent complètement.",
   "sources": [
    "ren1"
   ],
   "sections": [
    {
     "t": "Ce qui se passe",
     "x": "Tout commence en Italie, au 14e siècle, avec des écrivains et des artistes qui prennent pour modèles les Grecs et les Romains de l’Antiquité. Le mouvement gagne ensuite presque toute l’Europe au 16e siècle. C’est l’époque de Léonard de Vinci, de Michel-Ange et de Raphaël."
    },
    {
     "t": "Le lien avec les grands voyages",
     "x": "C’est au même moment que les Portugais et les Espagnols partent sur les océans. Colomb traverse l’Atlantique en 1492 et Cabral arrive au Brésil en 1500."
    },
    {
     "t": "Le mot",
     "x": "Au 16e siècle, l’Italien Giorgio Vasari parle déjà de « renaissance » des arts. Le mot ne désigne toute une époque que depuis le 19e siècle."
    }
   ],
   "mots": [
    [
     "L’Antiquité",
     "L’époque des Grecs et des Romains, avant le Moyen Âge.",
     "https://fr.wikipedia.org/wiki/Antiquité"
    ],
    [
     "L’humanisme",
     "Le mouvement de pensée de la Renaissance, qui place l’être humain et l’étude des textes anciens au centre.",
     "https://fr.wikipedia.org/wiki/Humanisme"
    ]
   ],
   "liens": [
    {
     "titre": "Renaissance, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Renaissance",
     "note": "En français"
    }
   ]
  },
  "omni": {
   "titre": "ØMNI",
   "genre": "Musique",
   "info": "Angra · 2018",
   "texte": "Un album-concept d’Angra, lié à Z.I.T.O. par un drôle de rêve.",
   "sources": [
    "hlrv",
    "hlom",
    "hlow"
   ],
   "sections": [
    {
     "t": "Le rêve",
     "x": "Pendant la préparation de Holy Land, le guitariste Rafael Bittencourt rêve qu’un extraterrestre emmène tout le groupe en balade et lui parle de l’esprit humain. Il dit que ce rêve a nourri Z.I.T.O., puis, plus de vingt ans après, l’idée d’ØMNI."
    },
    {
     "t": "L’album",
     "x": "ØMNI sort en février 2018. Au chant, on entend l’Italien Fabio Lione, qui a rejoint Angra après le départ d’Edu Falaschi. Une nouvelle version de Z.I.T.O. est ajoutée en bonus sur certaines éditions, dont la japonaise."
    }
   ],
   "liens": [
    {
     "titre": "ØMNI, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Omni_(Angra_album)",
     "note": "En anglais"
    }
   ]
  },
  "iemanja": {
   "titre": "Iemanjá",
   "genre": "Croyances",
   "info": "Divinité de la mer · Brésil",
   "texte": "La reine de la mer dans les religions afro-brésiliennes.",
   "sources": [
    "iem1",
    "iem2",
    "iem3",
    "iem4"
   ],
   "sections": [
    {
     "t": "D’où elle vient",
     "x": "Iemanjá est une divinité des Yorubas, un peuple d’Afrique de l’Ouest. Là-bas, elle est surtout liée à un fleuve. Des Africains réduits en esclavage ont apporté son culte au Brésil, où elle est devenue la reine de la mer."
    },
    {
     "t": "La fête",
     "x": "Chaque 2 février, à Salvador, la foule lui offre des fleurs et des cadeaux, que des pêcheurs emportent au large. Leur offrande remonte aux années 1920, et la date s’est fixée plus tard."
    },
    {
     "t": "Un culte longtemps réprimé",
     "x": "Pendant des décennies, la police a fait des descentes dans les lieux de culte afro-brésiliens et saisi des objets sacrés. Dans l’État de Bahia, ces lieux ont dû s’enregistrer auprès de la police jusqu’en 1976."
    }
   ],
   "mots": [
    [
     "Un orixá",
     "Une divinité venue des Yorubas, liée à une force de la nature.",
     "https://fr.wikipedia.org/wiki/Orisha"
    ],
    [
     "Le candomblé",
     "Une religion afro-brésilienne, centrée sur des divinités venues d’Afrique.",
     "https://fr.wikipedia.org/wiki/Candomblé"
    ],
    [
     "L’umbanda",
     "Une autre religion brésilienne, qui mêle héritages africains, catholicisme et spiritisme.",
     "https://fr.wikipedia.org/wiki/Umbanda"
    ],
    [
     "Le syncrétisme",
     "Le mélange de plusieurs croyances. Iemanjá est ainsi souvent rapprochée de la Vierge Marie.",
     "https://fr.wikipedia.org/wiki/Syncrétisme"
    ]
   ],
   "liens": [
    {
     "titre": "Iemanja, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Iemanja",
     "note": "En français"
    },
    {
     "titre": "Candomblé et umbanda, Université Duke",
     "url": "https://sacredart.caaar.duke.edu/religions/brazilian-candomble-and-umbanda/",
     "note": "En anglais"
    }
   ]
  },
  "bebe": {
   "titre": "« Bebê »",
   "genre": "Musique",
   "info": "Hermeto Pascoal · 1973",
   "texte": "Un morceau instrumental d’un des musiciens les plus inventifs du Brésil.",
   "sources": [
    "hlhp",
    "hlhm"
   ],
   "sections": [
    {
     "t": "Le musicien",
     "x": "Hermeto Pascoal (1936-2025) jouait de presque tout, du piano à la flûte, et mêlait jazz, musiques du Nordeste et objets du quotidien. « Bebê » ouvre son album A Música Livre de Hermeto Pascoal."
    }
   ],
   "mots": [
    [
     "Le Nordeste",
     "La région nord-est du Brésil, très riche en musiques populaires.",
     "https://fr.wikipedia.org/wiki/Région_Nord-Est_(Brésil)"
    ]
   ],
   "liens": [
    {
     "titre": "Hermeto Pascoal, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Hermeto_Pascoal",
     "note": "En français"
    }
   ]
  },
  "ondekoza": {
   "titre": "Les tambours d’Ondekoza",
   "genre": "Musique",
   "info": "Tambours taiko · Japon",
   "texte": "Un groupe japonais connu pour ses grands tambours traditionnels, les taiko.",
   "sources": [
    "ond1"
   ],
   "sections": [
    {
     "t": "Le groupe",
     "x": "Ondekoza est né sur l’île de Sado, au Japon, autour de 1970. Il a beaucoup contribué à faire connaître à l’étranger le jeu de tambours en groupe."
    }
   ],
   "mots": [
    [
     "Un taiko",
     "Un tambour japonais, parfois énorme, frappé avec des baguettes de bois.",
     "https://fr.wikipedia.org/wiki/Taiko"
    ]
   ],
   "liens": [
    {
     "titre": "Ondekoza, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Ondekoza",
     "note": "En anglais"
    }
   ]
  },
  "paje": {
   "titre": "Le chaman, ou pajé",
   "genre": "Croyances",
   "info": "Peuples autochtones du Brésil",
   "texte": "Celui qui soigne et qui parle avec les esprits, dans de nombreux peuples autochtones du Brésil.",
   "sources": [
    "paj1",
    "paj2"
   ],
   "sections": [
    {
     "t": "Son rôle",
     "x": "Le pajé fait le lien entre les vivants, les morts et les esprits, un peu comme un traducteur. Il peut soigner, ou rapporter des chants. Son rôle change d’un peuple à l’autre. Chez certains, personne n’a ce rôle en particulier."
    },
    {
     "t": "Deux mots",
     "x": "« Pajé » vient des langues tupi-guarani. « Chaman » vient de Sibérie et s’est répandu ensuite. Des chercheurs jugent ce mot trop général."
    },
    {
     "t": "Aujourd’hui",
     "x": "Des missionnaires ont cherché à faire disparaître ces pratiques, mais elles sont toujours vivantes. Au recensement brésilien de 2022, les autochtones ont déclaré 391 peuples et 295 langues."
    }
   ],
   "mots": [
    [
     "Le chamanisme",
     "Un mot général pour des pratiques où une personne communique avec les esprits.",
     "https://fr.wikipedia.org/wiki/Chamanisme"
    ],
    [
     "Les Tupi",
     "Des peuples aux langues parentes, dont ceux de la côte à l’arrivée des Portugais.",
     "https://fr.wikipedia.org/wiki/Tupi_(peuple)"
    ]
   ],
   "liens": [
    {
     "titre": "Le chamanisme, Instituto Socioambiental",
     "url": "https://pib.socioambiental.org/en/Shamanism",
     "note": "La référence sur les peuples autochtones du Brésil ; en anglais"
    },
    {
     "titre": "Peuples indigènes du Brésil, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Peuples_indigènes_du_Brésil",
     "note": "En français"
    }
   ]
  },
  "musiquenorte": {
   "titre": "Música Popular do Norte n° 4",
   "genre": "Musique",
   "info": "Disque · Brésil, 1976",
   "texte": "Un disque de musiques traditionnelles, surtout du nord du Brésil.",
   "sources": [
    "hlno",
    "mpn1"
   ],
   "sections": [
    {
     "t": "Le disque",
     "x": "Dans les années 1970, le label Discos Marcus Pereira publie des séries de disques sur les musiques populaires, région par région. Celui-ci contient notamment un chant de pajé du peuple Kamayurá et une « séance de guérison » du Pará."
    }
   ],
   "liens": [
    {
     "titre": "La liste des morceaux, Discogs",
     "url": "https://www.discogs.com/release/3297181-Various-M%C3%BAsica-Popular-Do-Norte-4",
     "note": "En anglais et en portugais"
    }
   ]
  },
  "lucifer": {
   "titre": "Lucifer",
   "genre": "Croyances",
   "info": "Du latin, « porteur de lumière »",
   "texte": "Le nom de l’étoile du matin, devenu peu à peu celui du diable.",
   "sources": [
    "luc1",
    "luc2"
   ],
   "sections": [
    {
     "t": "Le sens d’origine",
     "x": "En latin, « lucifer » veut dire « porteur de lumière ». C’est d’abord le nom de l’étoile du matin, la planète Vénus."
    },
    {
     "t": "Comment il devient le diable",
     "x": "Dans la Bible, le livre d’Isaïe se moque d’un roi de Babylone, comparé à un astre tombé du ciel. La traduction latine emploie le mot « lucifer ». Des auteurs chrétiens y ont lu ensuite la chute d’un ange révolté, et le mot est devenu peu à peu un nom du diable."
    }
   ],
   "mots": [
    [
     "La Vulgate",
     "La Bible traduite en latin, à la fin de l’Antiquité.",
     "https://fr.wikipedia.org/wiki/Vulgate"
    ],
    [
     "Un ange déchu",
     "Un ange chassé du ciel pour s’être révolté contre Dieu.",
     "https://fr.wikipedia.org/wiki/Ange_déchu"
    ]
   ],
   "liens": [
    {
     "titre": "Lucifer, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Lucifer",
     "note": "En français"
    }
   ]
  },
  "dieuleveut": {
   "titre": "« Dieu le veut »",
   "genre": "Événements",
   "info": "Clermont · 1095",
   "texte": "Le cri des croisés, lancé, dit-on, quand le pape a appelé à la première croisade.",
   "sources": [
    "dlv1",
    "dlv2",
    "dlv3"
   ],
   "sections": [
    {
     "t": "L’appel du pape",
     "x": "En novembre 1095, à Clermont, le pape Urbain II appelle les chevaliers à partir vers Jérusalem, pour aider les chrétiens d’Orient et prendre la ville. On ne connaît pas ses mots exacts : les récits ont été écrits plus tard."
    },
    {
     "t": "Le cri",
     "x": "Selon un moine qui écrit des années plus tard, la foule aurait répondu « Dieu le veut ! ». On trouve plusieurs formes, comme « Deus vult » en latin ou « Deus lo volt ». Les croisés en font leur cri de ralliement."
    }
   ],
   "mots": [
    [
     "Une croisade",
     "Au Moyen Âge, une expédition militaire soutenue par le pape. Les premières visaient Jérusalem.",
     "https://fr.wikipedia.org/wiki/Croisades"
    ],
    [
     "Urbain II",
     "Le pape qui a lancé la première croisade.",
     "https://fr.wikipedia.org/wiki/Urbain_II"
    ]
   ],
   "liens": [
    {
     "titre": "Dieu le veut, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Dieu_le_veut",
     "note": "En français"
    }
   ]
  },
  "jerusalem1099": {
   "titre": "La prise de Jérusalem",
   "genre": "Événements",
   "info": "Juillet 1099",
   "texte": "Les croisés prennent la ville et massacrent une grande partie de ses habitants.",
   "sources": [
    "jer1",
    "jer2",
    "jer3"
   ],
   "sections": [
    {
     "t": "Le siège",
     "x": "Les croisés arrivent devant Jérusalem en juin 1099. La ville est tenue par les Fatimides, qui règnent en Égypte. Elle tombe le 15 juillet."
    },
    {
     "t": "Le massacre",
     "x": "Des musulmans et des juifs sont tués en masse. Selon un chroniqueur musulman, des juifs sont brûlés dans leur synagogue. Il y a des survivants : certains peuvent partir, d’autres sont libérés contre une rançon. Le livret d’Angra parle de 70 000 morts, mais ce chiffre est jugé très exagéré : la ville comptait sans doute environ 30 000 habitants. Des historiens parlent plutôt de 3 000 à 10 000 morts, sans certitude."
    },
    {
     "t": "Après",
     "x": "Les croisés fondent le royaume de Jérusalem. Saladin reprend la ville en 1187."
    }
   ],
   "mots": [
    [
     "Les Fatimides",
     "Une dynastie musulmane chiite qui régnait en Égypte.",
     "https://fr.wikipedia.org/wiki/Fatimides"
    ],
    [
     "Saladin",
     "Le souverain musulman d’Égypte et de Syrie qui a repris Jérusalem.",
     "https://fr.wikipedia.org/wiki/Saladin"
    ]
   ],
   "liens": [
    {
     "titre": "Siège de Jérusalem (1099), Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Siège_de_Jérusalem_(1099)",
     "note": "En français"
    }
   ]
  },
  "templiers": {
   "titre": "Les Templiers",
   "genre": "Événements",
   "info": "D’environ 1119 à 1312",
   "texte": "Des moines qui étaient aussi des soldats, installés à Jérusalem après la première croisade.",
   "sources": [
    "tem1",
    "tem2"
   ],
   "sections": [
    {
     "t": "Qui étaient-ils ?",
     "x": "Vers 1119, quelques chevaliers promettent de protéger les pèlerins sur les routes de Jérusalem. Le roi les loge là où l’on situait l’ancien Temple de Salomon : c’est de là que vient leur nom."
    },
    {
     "t": "La fin",
     "x": "L’ordre devient riche et puissant. En 1307, le roi de France Philippe le Bel fait arrêter ses membres. Le pape supprime l’ordre en 1312, et son dernier chef, Jacques de Molay, est brûlé en 1314."
    },
    {
     "t": "Et dans l’album ?",
     "x": "Le livret imagine neuf chevaliers qui trouvent, en 1123, des manuscrits secrets sous les ruines du Temple. Les récits anciens parlent bien d’environ neuf fondateurs, mais rien ne prouve que des manuscrits secrets aient existé."
    }
   ],
   "mots": [
    [
     "Un pèlerin",
     "Une personne qui voyage vers un lieu saint.",
     "https://fr.wikipedia.org/wiki/Pèlerinage"
    ],
    [
     "Jacques de Molay",
     "Le dernier chef des Templiers.",
     "https://fr.wikipedia.org/wiki/Jacques_de_Molay"
    ]
   ],
   "liens": [
    {
     "titre": "Ordre du Temple, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Ordre_du_Temple",
     "note": "En français"
    }
   ]
  },
  "salomon": {
   "titre": "Le Temple de Salomon",
   "genre": "Lieux",
   "info": "Jérusalem",
   "texte": "Selon la Bible, le premier grand temple des Hébreux.",
   "sources": [
    "sal1"
   ],
   "sections": [
    {
     "t": "Dans la Bible",
     "x": "Le roi Salomon fait bâtir ce temple pour y garder l’Arche d’alliance, le coffre des Dix Commandements. Le roi de Babylone, Nabuchodonosor II, le détruit au 6e siècle avant notre ère."
    },
    {
     "t": "Ce qu’on en sait",
     "x": "On n’en a retrouvé aucun vestige certain. Le lieu où on le situe est sacré pour les juifs et pour les musulmans, et les archéologues ne peuvent pas y fouiller librement."
    }
   ],
   "mots": [
    [
     "Salomon",
     "Un roi d’Israël célèbre pour sa sagesse, selon la Bible.",
     "https://fr.wikipedia.org/wiki/Salomon_(roi_d%27Isra%C3%ABl)"
    ],
    [
     "L’Arche d’alliance",
     "Le coffre où étaient rangées les Tables de la Loi, selon la Bible.",
     "https://fr.wikipedia.org/wiki/Arche_d%27alliance"
    ]
   ],
   "liens": [
    {
     "titre": "Temple de Salomon, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Temple_de_Salomon",
     "note": "En français"
    }
   ]
  },
  "xerigordon": {
   "titre": "La défaite de Xérigordon",
   "genre": "Événements",
   "info": "1096 · Turquie actuelle",
   "texte": "Une forteresse prise par des croisés, puis reprise par les Turcs.",
   "sources": [
    "xer1",
    "xer3",
    "xer2"
   ],
   "sections": [
    {
     "t": "La croisade populaire",
     "x": "Avant l’armée des chevaliers, une foule mal préparée part vers Jérusalem. Au printemps 1096, dans la vallée du Rhin, certains groupes massacrent des juifs, par exemple à Worms et à Mayence."
    },
    {
     "t": "Le piège",
     "x": "En septembre 1096, environ 6 000 croisés prennent la forteresse de Xérigordon, dans l’actuelle Turquie. L’armée du sultan Kilij Arslan les encercle et leur coupe l’eau. Après huit jours de soif, leur chef se rend. Beaucoup sont tués ou réduits en esclavage."
    }
   ],
   "mots": [
    [
     "Kilij Arslan",
     "Le jeune sultan turc qui régnait sur une partie de l’actuelle Turquie.",
     "https://fr.wikipedia.org/wiki/K%C4%B1l%C4%B1%C3%A7_Arslan_Ier"
    ],
    [
     "Les Seldjoukides",
     "Une dynastie turque musulmane, puissante au 11e siècle.",
     "https://fr.wikipedia.org/wiki/Seldjoukides"
    ]
   ],
   "liens": [
    {
     "titre": "Croisade populaire, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Croisade_populaire",
     "note": "En français"
    }
   ]
  },
  "mermorte": {
   "titre": "Les manuscrits de la mer Morte",
   "genre": "Textes sacrés",
   "info": "Découverts à partir de 1947",
   "texte": "De très vieux textes juifs, restés cachés dans des grottes pendant près de deux mille ans.",
   "sources": [
    "mer1"
   ],
   "sections": [
    {
     "t": "La découverte",
     "x": "À partir de 1947, on trouve dans des grottes, près de Qumrân, des centaines de manuscrits. Les plus anciens ont été copiés vers le 3e siècle avant notre ère. Parmi eux, il y a de très vieilles copies de livres de la Bible."
    },
    {
     "t": "Et dans l’album ?",
     "x": "Au temps des croisades, ces manuscrits dormaient encore dans leurs grottes. Le héros les voit en rêve, bien avant leur découverte."
    }
   ],
   "mots": [
    [
     "Qumrân",
     "Le site près de la mer Morte où se trouvent les grottes.",
     "https://fr.wikipedia.org/wiki/Qumrân"
    ]
   ],
   "liens": [
    {
     "titre": "Manuscrits de la mer Morte, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Manuscrits_de_la_mer_Morte",
     "note": "En français"
    }
   ]
  },
  "ecclesiaste": {
   "titre": "L’Ecclésiaste",
   "genre": "Textes sacrés",
   "info": "Bible",
   "texte": "Un livre de la Bible qui se demande à quoi servent tous nos efforts.",
   "sources": [
    "ecc1",
    "ecc2"
   ],
   "sections": [
    {
     "t": "De quoi ça parle ?",
     "x": "Un sage regarde le travail, la richesse, le plaisir et même la sagesse, et conclut que tout passe. Sa phrase la plus connue est « vanité des vanités, tout est vanité »."
    },
    {
     "t": "Qui l’a écrit ?",
     "x": "La tradition dit que c’est le roi Salomon. La plupart des spécialistes pensent que le livre a été écrit plusieurs siècles après lui."
    }
   ],
   "mots": [
    [
     "La vanité",
     "Ici, ce qui est vide et ne dure pas, comme un souffle.",
     "https://fr.wikipedia.org/wiki/Vanitas_vanitatum_et_omnia_vanitas"
    ]
   ],
   "liens": [
    {
     "titre": "L’Ecclésiaste, texte complet",
     "url": "https://fr.wikisource.org/wiki/Bible_Segond_1910/Eccl%C3%A9siaste",
     "note": "Traduction de 1910"
    }
   ]
  },
  "graal": {
   "titre": "Le Graal",
   "genre": "Romans et nouvelles",
   "info": "À partir du 12e siècle",
   "texte": "L’objet mystérieux que cherchent les chevaliers du roi Arthur.",
   "sources": [
    "gra1",
    "gra2"
   ],
   "sections": [
    {
     "t": "D’où vient-il ?",
     "x": "Il apparaît à la fin du 12e siècle dans Perceval, un roman de Chrétien de Troyes resté inachevé. C’est alors un plat précieux et mystérieux, qui sert à nourrir un vieux roi. Un peu plus tard, Robert de Boron en fait la coupe utilisée par Jésus lors de son dernier repas."
    },
    {
     "t": "Aujourd’hui",
     "x": "« Chercher le Graal » veut dire poursuivre un but presque impossible à atteindre."
    }
   ],
   "mots": [
    [
     "Chrétien de Troyes",
     "Un écrivain français du 12e siècle, auteur de romans sur les chevaliers.",
     "https://fr.wikipedia.org/wiki/Chrétien_de_Troyes"
    ],
    [
     "Le roi Arthur",
     "Un roi de légende entouré des chevaliers de la Table ronde.",
     "https://fr.wikipedia.org/wiki/Roi_Arthur"
    ]
   ],
   "liens": [
    {
     "titre": "Graal, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Graal",
     "note": "En français"
    }
   ]
  },
  "apocalypse": {
   "titre": "L’Apocalypse",
   "genre": "Textes sacrés",
   "info": "Bible · 1er siècle",
   "texte": "Le dernier livre de la Bible chrétienne.",
   "sources": [
    "apo1",
    "apo2",
    "arm1"
   ],
   "sections": [
    {
     "t": "De quoi ça parle ?",
     "x": "Un homme appelé Jean raconte ses visions : des catastrophes, des monstres, puis la victoire de Dieu sur le mal. Le mot « apocalypse » vient du grec et veut dire « révélation ». C’est pour ça que le livre s’appelle « Revelation » en anglais."
    },
    {
     "t": "Le chapitre 11",
     "x": "On y mesure le Temple de Dieu, et la ville sainte est piétinée par des étrangers pendant 42 mois."
    },
    {
     "t": "Le chapitre 16",
     "x": "Les rois de la terre se rassemblent pour la dernière bataille, dans un lieu appelé Armageddon. Le nom vient sans doute de Megiddo, une ville antique qui a connu de grandes batailles, dans l’Israël d’aujourd’hui."
    }
   ],
   "liens": [
    {
     "titre": "Apocalypse, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Apocalypse",
     "note": "En français"
    }
   ]
  },
  "angedelamort": {
   "titre": "L’Ange de la mort",
   "genre": "Croyances",
   "info": "Judaïsme, islam",
   "texte": "L’ange qui vient chercher les mourants.",
   "sources": [
    "azr1",
    "azr2"
   ],
   "sections": [
    {
     "t": "Qui est-ce ?",
     "x": "On le trouve dans les traditions juives et musulmanes. Le Coran parle d’un « ange de la mort » sans lui donner de nom. Des traditions musulmanes plus tardives l’appellent Azraël, ou Izraïl."
    },
    {
     "t": "Est-il méchant ?",
     "x": "Cela dépend des traditions. En islam, il obéit à Dieu et sépare l’âme du corps. Dans la Bible, c’est un messager de Dieu. Plus tard, des textes juifs comme le Talmud en font une figure inquiétante, parfois confondue avec Satan."
    }
   ],
   "liens": [
    {
     "titre": "Azraël, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Azra%C3%ABl",
     "note": "En français"
    }
   ]
  },
  "ouroboros": {
   "titre": "L’ouroboros",
   "genre": "Croyances",
   "info": "Depuis l’Égypte ancienne",
   "texte": "Un serpent qui se mord la queue.",
   "sources": [
    "our1"
   ],
   "sections": [
    {
     "t": "Ce qu’il veut dire",
     "x": "Ce dessin forme un cercle sans début ni fin. Il représente ce qui recommence sans cesse : la vie, la mort, le temps."
    },
    {
     "t": "D’où vient-il ?",
     "x": "On le voit déjà dans l’Égypte ancienne. Son nom vient du grec et veut dire « qui dévore sa queue ». Dès l’Antiquité, puis au Moyen Âge, on le retrouve dans des textes d’alchimie."
    }
   ],
   "mots": [
    [
     "L’alchimie",
     "L’ancêtre de la chimie, qui cherchait notamment à changer les métaux en or.",
     "https://fr.wikipedia.org/wiki/Alchimie"
    ]
   ],
   "liens": [
    {
     "titre": "Ouroboros, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Ouroboros",
     "note": "En français"
    }
   ]
  },
  "hurlevent": {
   "titre": "Les Hauts de Hurlevent",
   "genre": "Romans et nouvelles",
   "info": "Emily Brontë · 1847",
   "texte": "Une histoire d’amour et de vengeance, dans une lande battue par le vent.",
   "sources": [
    "hur1",
    "hur2",
    "hur3"
   ],
   "sections": [
    {
     "t": "L’histoire",
     "x": "M. Earnshaw recueille un enfant abandonné, Heathcliff. Le garçon et Catherine, la fille de la maison, deviennent inséparables. Mais elle épouse un voisin plus riche. Heathcliff s’en va, revient avec de l’argent et se venge des deux familles, même après la mort de Catherine."
    },
    {
     "t": "Le fantôme à la fenêtre",
     "x": "Au début du livre, un visiteur dort dans l’ancienne chambre de Catherine. Il fait un cauchemar : le fantôme de la jeune femme gratte à la fenêtre et supplie qu’on le laisse entrer."
    },
    {
     "t": "L’autrice",
     "x": "Emily Brontë publie le livre en 1847 sous un faux nom, Ellis Bell, qui ne dit pas si l’auteur est un homme ou une femme. C’est son seul roman. Elle meurt un an plus tard, à 30 ans. À l’époque, les critiques sentent la force du livre, mais beaucoup sont choqués par sa violence."
    }
   ],
   "mots": [
    [
     "Une lande",
     "Un grand terrain sauvage couvert de bruyère et de petits arbustes.",
     "https://fr.wikipedia.org/wiki/Lande"
    ],
    [
     "Les sœurs Brontë",
     "Charlotte, Emily et Anne, trois sœurs anglaises devenues écrivaines.",
     "https://fr.wikipedia.org/wiki/Famille_Bront%C3%AB"
    ]
   ],
   "liens": [
    {
     "titre": "Les Hauts de Hurlevent, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Les_Hauts_de_Hurlevent",
     "note": "En français"
    }
   ]
  },
  "katebush": {
   "titre": "« Wuthering Heights » de Kate Bush",
   "genre": "Musique",
   "info": "1978",
   "texte": "La chanson qui a rendu Kate Bush célèbre à 19 ans.",
   "sources": [
    "ackb",
    "wut1"
   ],
   "sections": [
    {
     "t": "D’où vient-elle ?",
     "x": "Kate Bush voit à la télévision la fin d’une série de la BBC tirée des Hauts de Hurlevent. Elle écrit la chanson en une nuit, au piano, à 18 ans."
    },
    {
     "t": "Qui parle ?",
     "x": "C’est Catherine, le fantôme du roman. Elle a froid et demande à Heathcliff de lui ouvrir la fenêtre."
    },
    {
     "t": "Le succès",
     "x": "La chanson est numéro un au Royaume-Uni en 1978. C’est la première fois qu’une femme y arrive avec une chanson qu’elle a écrite et chantée elle-même."
    }
   ],
   "mots": [
    [
     "Kate Bush",
     "Une chanteuse et compositrice anglaise, née en 1958.",
     "https://fr.wikipedia.org/wiki/Kate_Bush"
    ]
   ],
   "liens": [
    {
     "titre": "Wuthering Heights, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Wuthering_Heights_(chanson)",
     "note": "En français"
    }
   ]
  },
  "inachevee": {
   "titre": "La Symphonie inachevée",
   "genre": "Musique",
   "info": "Franz Schubert · 1822",
   "texte": "Une symphonie célèbre à qui il manque la fin.",
   "sources": [
    "sch1",
    "sch2"
   ],
   "sections": [
    {
     "t": "Pourquoi inachevée ?",
     "x": "Une symphonie avait d’habitude quatre parties. En 1822, l’Autrichien Franz Schubert en termine deux et commence la troisième, puis s’arrête. Personne ne sait vraiment pourquoi."
    },
    {
     "t": "Une longue attente",
     "x": "Schubert meurt en 1828, à 31 ans. La symphonie n’est jouée pour la première fois qu’en 1865, à Vienne."
    }
   ],
   "mots": [
    [
     "Une symphonie",
     "Une longue pièce pour orchestre, en plusieurs parties.",
     "https://fr.wikipedia.org/wiki/Symphonie"
    ],
    [
     "Un allegro",
     "Un morceau joué assez vite. Le mot vient de l’italien et veut dire « gai ».",
     "https://fr.wikipedia.org/wiki/Tempo"
    ]
   ],
   "liens": [
    {
     "titre": "Symphonie nº 8 de Schubert, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Symphonie_n%C2%BA_8_de_Schubert",
     "note": "En français"
    }
   ]
  },
  "caprice24": {
   "titre": "Le Caprice nº 24",
   "genre": "Musique",
   "info": "Niccolò Paganini · début du 19e siècle",
   "texte": "Souvent citée parmi les pièces les plus difficiles écrites pour le violon.",
   "sources": [
    "pag1"
   ],
   "sections": [
    {
     "t": "Un défi",
     "x": "L’Italien Niccolò Paganini a écrit 24 caprices pour violon seul. Le dernier part d’un petit air simple, puis le transforme onze fois, avec une difficulté différente à chaque fois."
    },
    {
     "t": "Un air partout",
     "x": "Liszt, Brahms et Rachmaninov ont repris cet air dans leurs propres œuvres. Des guitaristes de métal, comme Yngwie Malmsteen, l’ont aussi repris."
    }
   ],
   "mots": [
    [
     "Paganini",
     "Un violoniste italien si doué qu’une légende le disait aidé par le diable.",
     "https://fr.wikipedia.org/wiki/Niccol%C3%B2_Paganini"
    ],
    [
     "Un caprice",
     "Une pièce de musique libre et souvent brillante.",
     "https://fr.wikipedia.org/wiki/Caprice_(musique)"
    ]
   ],
   "liens": [
    {
     "titre": "Caprice nº 24, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Caprice_No._24_(Paganini)",
     "note": "En anglais"
    }
   ]
  },
  "hiver": {
   "titre": "L’Hiver",
   "genre": "Musique",
   "info": "Antonio Vivaldi · 1725",
   "texte": "Un des quatre concertos des Quatre Saisons.",
   "sources": [
    "viv1",
    "viv2"
   ],
   "sections": [
    {
     "t": "La musique du froid",
     "x": "Chaque concerto raconte une saison. Dans L’Hiver, la musique imite les dents qui claquent, le vent glacé et les pas prudents sur la glace. Des petits poèmes accompagnent la musique et disent ce qu’on entend."
    },
    {
     "t": "Le compositeur",
     "x": "Antonio Vivaldi était un prêtre et violoniste de Venise. Oubliées pendant longtemps, Les Quatre Saisons sont aujourd’hui une des œuvres classiques les plus connues."
    }
   ],
   "mots": [
    [
     "Un concerto",
     "Une pièce où un ou plusieurs instruments dialoguent avec l’orchestre.",
     "https://fr.wikipedia.org/wiki/Concerto"
    ],
    [
     "Vivaldi",
     "Un compositeur italien, né en 1678 et mort en 1741.",
     "https://fr.wikipedia.org/wiki/Antonio_Vivaldi"
    ]
   ],
   "liens": [
    {
     "titre": "Les Quatre Saisons, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Les_Quatre_Saisons",
     "note": "En français"
    }
   ]
  },
  "asabranca": {
   "titre": "« Asa Branca »",
   "genre": "Musique",
   "info": "Luiz Gonzaga et Humberto Teixeira · 1947",
   "texte": "Une des chansons les plus connues du Brésil.",
   "sources": [
    "asa1",
    "asa2"
   ],
   "sections": [
    {
     "t": "De quoi parle-t-elle ?",
     "x": "Dans le sertão, l’intérieur très sec du Nordeste du Brésil, il ne pleut plus. Même l’asa branca, un pigeon sauvage, s’est envolé. Un homme doit partir à son tour et promet à celle qu’il aime de revenir quand la terre reverdira."
    },
    {
     "t": "Le baião",
     "x": "Luiz Gonzaga jouait de l’accordéon et a fait connaître à tout le pays le baião, le rythme de sa région."
    }
   ],
   "mots": [
    [
     "Luiz Gonzaga",
     "Un chanteur et accordéoniste brésilien, surnommé « le roi du baião ».",
     "https://fr.wikipedia.org/wiki/Luiz_Gonzaga"
    ],
    [
     "Le baião",
     "Une musique et une danse du Nordeste du Brésil.",
     "https://fr.wikipedia.org/wiki/Bai%C3%A3o_(musique)"
    ]
   ],
   "liens": [
    {
     "titre": "Asa Branca, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Asa_Branca",
     "note": "En français"
    }
   ]
  },
  "variationsserieuses": {
   "titre": "Les Variations sérieuses",
   "genre": "Musique",
   "info": "Felix Mendelssohn · 1841",
   "texte": "Une pièce pour piano, sombre et très difficile.",
   "sources": [
    "men1"
   ],
   "sections": [
    {
     "t": "Des variations ?",
     "x": "Le compositeur présente d’abord un air court, puis le transforme encore et encore. Ici, l’Allemand Felix Mendelssohn le fait dix-sept fois."
    },
    {
     "t": "Pour Beethoven",
     "x": "Il l’a écrite pour un recueil vendu afin de payer une statue de Beethoven à Bonn, sa ville natale. Liszt et Chopin y ont aussi participé."
    }
   ],
   "mots": [
    [
     "Mendelssohn",
     "Un compositeur allemand, né en 1809 et mort en 1847.",
     "https://fr.wikipedia.org/wiki/Felix_Mendelssohn"
    ]
   ],
   "liens": [
    {
     "titre": "Variations sérieuses, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Variations_s%C3%A9rieuses",
     "note": "En français"
    }
   ]
  },
  "jugementdernier": {
   "titre": "Le Jugement dernier",
   "genre": "Croyances",
   "info": "Christianisme, islam, judaïsme",
   "texte": "Dans plusieurs religions, le jour où Dieu jugera les actes de tous les humains.",
   "sources": [
    "jug1"
   ],
   "sections": [
    {
     "t": "L’idée",
     "x": "À la fin des temps, les morts reviennent à la vie et chacun est jugé sur ce qu’il a fait. On trouve cette idée dans le christianisme et l’islam, et sous des formes plus variées dans le judaïsme."
    },
    {
     "t": "Dans l’art",
     "x": "Beaucoup d’églises en montrent une image. L’une des plus célèbres est la fresque de Michel-Ange dans la chapelle Sixtine, au Vatican."
    }
   ],
   "liens": [
    {
     "titre": "Jugement dernier, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Jugement_dernier",
     "note": "En français"
    }
   ]
  },
  "faimbresil": {
   "titre": "La faim au Brésil",
   "genre": "Événements",
   "info": "Début des années 1990",
   "texte": "Quand Angra enregistre son premier album, des millions de Brésiliens ne mangent pas à leur faim.",
   "sources": [
    "fai1",
    "fai2",
    "fai3"
   ],
   "sections": [
    {
     "t": "Ce qui se passe",
     "x": "En 1993, une étude d’un institut public, l’Ipea, estime que 32 millions de Brésiliens sont trop pauvres pour se nourrir correctement. Pourtant, le pays a assez de nourriture pour tous."
    },
    {
     "t": "La réponse",
     "x": "La même année, le sociologue Herbert de Souza, surnommé Betinho, lance une grande campagne contre la faim. Partout dans le pays, des bénévoles récoltent de la nourriture."
    }
   ],
   "mots": [
    [
     "Betinho",
     "Herbert de Souza, un sociologue brésilien engagé contre la faim.",
     "https://fr.wikipedia.org/wiki/Herbert_de_Souza"
    ]
   ],
   "liens": [
    {
     "titre": "L’histoire de l’Ação da Cidadania",
     "url": "https://www.acaodacidadania.org.br/nossa-historia",
     "note": "En portugais"
    }
   ]
  },
  "esclavagebresil": {
   "titre": "L’esclavage au Brésil",
   "genre": "Événements",
   "info": "16e au 19e siècle",
   "texte": "Pendant plus de trois siècles, des millions d’Africains ont été emmenés de force au Brésil.",
   "sources": [
    "esc1",
    "esc2",
    "esc3"
   ],
   "sections": [
    {
     "t": "Ce qui s’est passé",
     "x": "Environ cinq millions de personnes ont été arrachées à l’Afrique et vendues au Brésil. Aucun autre pays des Amériques n’en a reçu autant. Elles étaient forcées de travailler dans les champs de canne à sucre, les mines d’or et les plantations de café."
    },
    {
     "t": "Ceux qui ont résisté",
     "x": "Des personnes en fuite ont fondé des villages libres, les quilombos. Le plus célèbre, Palmares, a tenu presque tout le 17e siècle. Son dernier chef s’appelait Zumbi."
    },
    {
     "t": "La fin",
     "x": "La loi d’or abolit l’esclavage le 13 mai 1888. Le Brésil est le dernier pays des Amériques à le faire. Les anciens esclaves sont libres, mais ne reçoivent presque aucune aide."
    }
   ],
   "mots": [
    [
     "Un quilombo",
     "Un village fondé par des personnes qui avaient fui l’esclavage.",
     "https://fr.wikipedia.org/wiki/Quilombo"
    ],
    [
     "Zumbi",
     "Le dernier chef de Palmares, aujourd’hui un héros au Brésil.",
     "https://fr.wikipedia.org/wiki/Zumbi_dos_Palmares"
    ]
   ],
   "liens": [
    {
     "titre": "Esclavage au Brésil, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Esclavage_au_Br%C3%A9sil",
     "note": "En français"
    }
   ]
  },
  "painkiller": {
   "titre": "« Painkiller » de Judas Priest",
   "genre": "Musique",
   "info": "1990",
   "texte": "Un des morceaux les plus célèbres du heavy metal.",
   "sources": [
    "pkl1",
    "pkl2"
   ],
   "sections": [
    {
     "t": "L’histoire",
     "x": "Le monde est détruit et les humains supplient qu’on les aide. Le Painkiller descend du ciel. Mi-homme, mi-machine, il chevauche un monstre de métal et sauve l’humanité."
    },
    {
     "t": "Le nom du groupe",
     "x": "Judas Priest est un groupe anglais fondé en 1969. Son nom vient d’une chanson de Bob Dylan, « The Ballad of Frankie Lee and Judas Priest »."
    }
   ],
   "mots": [
    [
     "Judas Priest",
     "Un groupe anglais, un des grands noms du heavy metal.",
     "https://fr.wikipedia.org/wiki/Judas_Priest"
    ],
    [
     "Bob Dylan",
     "Un chanteur américain, prix Nobel de littérature en 2016.",
     "https://fr.wikipedia.org/wiki/Bob_Dylan"
    ]
   ],
   "liens": [
    {
     "titre": "Painkiller, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Painkiller_(Judas_Priest_song)",
     "note": "En anglais"
    }
   ]
  },
  "chainoffools": {
   "titre": "« Chain of Fools »",
   "genre": "Musique",
   "info": "Aretha Franklin · 1967",
   "texte": "Un grand succès d’Aretha Franklin, la reine de la soul.",
   "sources": [
    "cof1",
    "cof2"
   ],
   "sections": [
    {
     "t": "De quoi parle-t-elle ?",
     "x": "Une femme découvre que l’homme qu’elle aime en a beaucoup d’autres. Elle n’est qu’un maillon dans une « chaîne d’idiotes », mais elle l’aime encore."
    },
    {
     "t": "Écrite pour un autre",
     "x": "Don Covay avait écrit la chanson quand il était jeune. Un producteur lui demande des chansons pour Otis Redding. Mais en entendant celle-ci, il la donne à Aretha Franklin."
    }
   ],
   "mots": [
    [
     "Aretha Franklin",
     "Une chanteuse américaine, née en 1942 et morte en 2018.",
     "https://fr.wikipedia.org/wiki/Aretha_Franklin"
    ],
    [
     "La soul",
     "Une musique née aux États-Unis, entre le gospel et le rhythm and blues.",
     "https://fr.wikipedia.org/wiki/Musique_soul"
    ]
   ],
   "liens": [
    {
     "titre": "Chain of Fools, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Chain_of_Fools",
     "note": "En français"
    }
   ]
  },
  "hymnebresil": {
   "titre": "L’hymne national du Brésil",
   "genre": "Musique",
   "info": "Francisco Manuel da Silva · vers 1831",
   "texte": "Une musique jouée longtemps avant d’avoir ses paroles d’aujourd’hui.",
   "sources": [
    "hym1"
   ],
   "sections": [
    {
     "t": "D’abord la musique",
     "x": "Francisco Manuel da Silva la compose sans doute vers 1831, quelques années après l’indépendance du Brésil. Certains historiens pensent qu’elle est plus ancienne."
    },
    {
     "t": "Puis les paroles",
     "x": "Le poète Joaquim Osório Duque-Estrada écrit le texte actuel en 1909. Il devient officiel en 1922, pour les cent ans de l’indépendance. Les paroles racontent comment l’indépendance a été proclamée au bord d’une rivière de São Paulo, l’Ipiranga."
    }
   ],
   "liens": [
    {
     "titre": "Hymne national du Brésil, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Hino_Nacional_Brasileiro",
     "note": "En français"
    }
   ]
  },
  "boncombat": {
   "titre": "Le « bon combat »",
   "genre": "Textes sacrés",
   "info": "Lettres à Timothée, dans la Bible",
   "texte": "Une expression venue de la Bible, devenue courante en anglais.",
   "sources": [
    "bon3",
    "bon1",
    "bon2"
   ],
   "sections": [
    {
     "t": "D’où vient-elle ?",
     "x": "Dans deux lettres du Nouveau Testament, Timothée, un compagnon de Paul, reçoit des conseils de l’apôtre. L’un d’eux est de « combattre le bon combat », c’est-à-dire de tenir bon dans sa foi."
    },
    {
     "t": "Qui a écrit ces lettres ?",
     "x": "Elles portent le nom de Paul. Mais beaucoup de spécialistes pensent qu’un de ses disciples les a écrites plus tard."
    },
    {
     "t": "Aujourd’hui",
     "x": "En anglais, « fight the good fight » se dit de quelqu’un qui se bat pour une cause juste, même sans parler de religion."
    }
   ],
   "mots": [
    [
     "Une épître",
     "Une lettre. Le mot désigne surtout celles de la Bible.",
     "https://fr.wikipedia.org/wiki/%C3%89p%C3%AEtre"
    ],
    [
     "Paul",
     "Un apôtre qui a répandu le christianisme au 1er siècle.",
     "https://fr.wikipedia.org/wiki/Paul_de_Tarse"
    ]
   ],
   "liens": [
    {
     "titre": "Première épître à Timothée, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Premi%C3%A8re_%C3%A9p%C3%AEtre_%C3%A0_Timoth%C3%A9e",
     "note": "En français"
    }
   ]
  },
  "selisbonne": {
   "titre": "La cathédrale de Lisbonne",
   "genre": "Lieux",
   "info": "Portugal · 12e siècle",
   "texte": "La plus vieille église de Lisbonne, qu’on appelle là-bas la Sé.",
   "sources": [
    "lis1",
    "lis2"
   ],
   "sections": [
    {
     "t": "Son histoire",
     "x": "Sa construction commence en 1147, quand le premier roi du Portugal prend la ville aux Maures. Elle s’élève à la place d’une mosquée."
    },
    {
     "t": "Le grand séisme",
     "x": "En 1755, un terrible tremblement de terre ravage Lisbonne. Il détruit la grande chapelle de la cathédrale et abîme son cloître. Elle est ensuite en partie reconstruite."
    }
   ],
   "mots": [
    [
     "Les Maures",
     "Le nom donné autrefois aux musulmans d’Espagne, du Portugal et d’Afrique du Nord.",
     "https://fr.wikipedia.org/wiki/Maures"
    ],
    [
     "Le séisme de 1755",
     "Un tremblement de terre qui a tué des dizaines de milliers de personnes.",
     "https://fr.wikipedia.org/wiki/Tremblement_de_terre_de_Lisbonne_de_1755"
    ]
   ],
   "liens": [
    {
     "titre": "La cathédrale sur Visit Portugal",
     "url": "https://www.visitportugal.com/fr/node/137259",
     "note": "En français"
    }
   ]
  },
  "fado": {
   "titre": "Le fado",
   "genre": "Musique",
   "info": "Portugal · depuis le 19e siècle",
   "texte": "Un chant né à Lisbonne, souvent triste.",
   "sources": [
    "fad1",
    "fad2"
   ],
   "sections": [
    {
     "t": "De quoi ça parle ?",
     "x": "D’amours perdues, d’exil, de pauvreté et surtout de saudade, un mot portugais pour dire le manque de ce qu’on a aimé."
    },
    {
     "t": "Comment ça sonne ?",
     "x": "Une voix, une guitare portugaise à douze cordes au son clair, et une guitare classique. Il est né dans les quartiers populaires de Lisbonne."
    }
   ],
   "mots": [
    [
     "La saudade",
     "Une nostalgie douce et triste à la fois.",
     "https://fr.wikipedia.org/wiki/Saudade"
    ],
    [
     "Amália Rodrigues",
     "La plus célèbre chanteuse de fado.",
     "https://fr.wikipedia.org/wiki/Am%C3%A1lia_Rodrigues"
    ]
   ],
   "liens": [
    {
     "titre": "Fado, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Fado",
     "note": "En français"
    }
   ]
  },
  "icare": {
   "titre": "Icare",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "texte": "Le garçon qui a volé trop près du soleil.",
   "sources": [
    "ica1"
   ],
   "sections": [
    {
     "t": "L’histoire",
     "x": "Dédale et son fils Icare sont prisonniers dans le labyrinthe, en Crète. Le père fabrique des ailes avec des plumes et de la cire, et prévient son fils : ne monte pas trop haut. Grisé par le vol, Icare s’approche du soleil. La cire fond et il tombe dans la mer."
    },
    {
     "t": "Ce qu’on en retient",
     "x": "Icare est devenu l’image de celui qui veut trop, trop vite, et qui se brûle les ailes."
    }
   ],
   "mots": [
    [
     "Dédale",
     "Un inventeur de génie. C’est lui qui avait construit le labyrinthe.",
     "https://fr.wikipedia.org/wiki/D%C3%A9dale"
    ],
    [
     "Ovide",
     "Un poète romain qui a raconté l’histoire d’Icare.",
     "https://fr.wikipedia.org/wiki/Ovide"
    ]
   ],
   "liens": [
    {
     "titre": "Icare, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Icare",
     "note": "En français"
    }
   ]
  },
  "flightoficarus": {
   "titre": "« Flight of Icarus » d’Iron Maiden",
   "genre": "Musique",
   "info": "1983",
   "texte": "Un classique d’Iron Maiden, tiré du même mythe.",
   "sources": [
    "foi1",
    "fwim"
   ],
   "sections": [
    {
     "t": "La chanson",
     "x": "Elle change un peu l’histoire d’Icare : le jeune homme s’envole vers le soleil, ses ailes brûlent, et il comprend qu’il y a eu une trahison."
    },
    {
     "t": "Le jour où Angra l’a jouée",
     "x": "Le 16 janvier 1999, à Paris, Bruce Dickinson monte sur scène avec Angra pour la chanter. Il avait quitté Iron Maiden en 1993, et son retour est annoncé peu après ce concert."
    }
   ],
   "mots": [
    [
     "Iron Maiden",
     "Un groupe anglais, un des plus grands du heavy metal.",
     "https://fr.wikipedia.org/wiki/Iron_Maiden"
    ],
    [
     "Bruce Dickinson",
     "Le chanteur d’Iron Maiden. Il est aussi pilote d’avion.",
     "https://fr.wikipedia.org/wiki/Bruce_Dickinson"
    ]
   ],
   "liens": [
    {
     "titre": "Flight of Icarus, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Flight_of_Icarus",
     "note": "En anglais"
    }
   ]
  },
  "gladiateurs": {
   "titre": "Les gladiateurs",
   "genre": "Événements",
   "info": "Rome antique",
   "texte": "Des combattants qui risquaient leur vie devant un public.",
   "sources": [
    "gla1"
   ],
   "sections": [
    {
     "t": "Qui étaient-ils ?",
     "x": "Au début, surtout des esclaves et des prisonniers de guerre. Plus tard, des hommes libres mais pauvres s’engageaient aussi, pour l’argent. Ils s’entraînaient dans des écoles."
    },
    {
     "t": "Mouraient-ils toujours ?",
     "x": "Non. Un gladiateur vaincu pouvait demander grâce, la foule donnait son avis et l’organisateur décidait. Au début de l’Empire romain, on estime le risque de mourir à environ un sur dix par combat."
    },
    {
     "t": "La fin",
     "x": "Les combats disparaissent à Rome au 5e siècle."
    }
   ],
   "mots": [
    [
     "Le Colisée",
     "La plus grande arène de Rome.",
     "https://fr.wikipedia.org/wiki/Colis%C3%A9e"
    ]
   ],
   "liens": [
    {
     "titre": "Gladiateur, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Gladiateur",
     "note": "En français"
    }
   ]
  },
  "feuartifice": {
   "titre": "Les feux d’artifice",
   "genre": "Sciences",
   "info": "Chine, il y a environ mille ans",
   "texte": "Une invention chinoise qui fête aujourd’hui la nouvelle année dans beaucoup de pays.",
   "sources": [
    "feu1",
    "feu2"
   ],
   "sections": [
    {
     "t": "L’invention",
     "x": "Les Chinois découvrent la poudre noire, qui explose quand on l’allume. Ils en font des pétards, puis des fusées. L’Europe les connaît quelques siècles plus tard."
    },
    {
     "t": "D’où viennent les couleurs ?",
     "x": "De produits chimiques qui contiennent des métaux. Ceux au strontium donnent du rouge, ceux au baryum du vert. Avant le 19e siècle, les feux étaient surtout jaunes ou blancs."
    }
   ],
   "mots": [
    [
     "La poudre noire",
     "Un mélange de soufre, de charbon et de salpêtre.",
     "https://fr.wikipedia.org/wiki/Poudre_noire"
    ]
   ],
   "liens": [
    {
     "titre": "Feu d’artifice, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Feu_d%27artifice",
     "note": "En français"
    }
   ]
  },
  "vitesselumiere": {
   "titre": "La vitesse de la lumière",
   "genre": "Sciences",
   "info": "Environ 300 000 km par seconde",
   "texte": "Rien ne peut voyager plus vite dans l’espace.",
   "sources": [
    "lum1"
   ],
   "sections": [
    {
     "t": "C’est rapide comment ?",
     "x": "En une seconde, la lumière ferait plus de sept fois le tour de la Terre. Celle du Soleil met environ huit minutes à nous arriver."
    },
    {
     "t": "Une limite",
     "x": "Depuis Albert Einstein, en 1905, on pense qu’aucun objet ne peut aller plus vite."
    }
   ],
   "mots": [
    [
     "Albert Einstein",
     "Un physicien né en Allemagne, un des plus célèbres de l’histoire.",
     "https://fr.wikipedia.org/wiki/Albert_Einstein"
    ]
   ],
   "liens": [
    {
     "titre": "Vitesse de la lumière, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Vitesse_de_la_lumi%C3%A8re",
     "note": "En français"
    }
   ]
  },
  "alchimie": {
   "titre": "L’alchimie",
   "genre": "Croyances",
   "info": "De l’Antiquité au 18e siècle",
   "texte": "L’ancêtre de la chimie, mélangée de magie et de croyances.",
   "sources": [
    "alc1",
    "phi1"
   ],
   "sections": [
    {
     "t": "Le rêve des alchimistes",
     "x": "Ils cherchent la pierre philosophale, une matière capable de changer un métal ordinaire en or. Elle devait aussi guérir les maladies et allonger la vie."
    },
    {
     "t": "L’ont-ils trouvée ?",
     "x": "Non. Mais en faisant des mélanges et des expériences, les alchimistes ont aidé la chimie à naître."
    },
    {
     "t": "Dans les histoires",
     "x": "En anglais, le premier Harry Potter s’appelle « Harry Potter et la pierre philosophale ». En français, c’est « Harry Potter à l’école des sorciers »."
    }
   ],
   "mots": [
    [
     "La pierre philosophale",
     "La pierre magique qui devait changer les métaux en or.",
     "https://fr.wikipedia.org/wiki/Pierre_philosophale"
    ]
   ],
   "liens": [
    {
     "titre": "Alchimie, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Alchimie",
     "note": "En français"
    }
   ]
  },
  "gloria": {
   "titre": "Gloria in excelsis Deo",
   "genre": "Textes sacrés",
   "info": "Prière chrétienne en latin",
   "texte": "« Gloire à Dieu au plus haut des cieux » : le chant des anges à Noël.",
   "sources": [
    "glo1"
   ],
   "sections": [
    {
     "t": "D’où vient-il ?",
     "x": "Dans la Bible, l’évangile de Luc raconte que des anges apparaissent à des bergers la nuit où Jésus naît. Ils chantent la gloire de Dieu. Ces mots ouvrent une très vieille prière, chantée à la messe."
    },
    {
     "t": "« In excelsis »",
     "x": "En latin, ces deux mots veulent dire « au plus haut des cieux ». On les connaît aussi par le refrain du chant de Noël « Les anges dans nos campagnes »."
    }
   ],
   "mots": [
    [
     "Un évangile",
     "Un des quatre livres de la Bible qui racontent la vie de Jésus.",
     "https://fr.wikipedia.org/wiki/%C3%89vangile"
    ]
   ],
   "liens": [
    {
     "titre": "Gloria in excelsis Deo, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Gloria_in_excelsis_Deo",
     "note": "En français"
    }
   ]
  },
  "phenix": {
   "titre": "Le phénix",
   "genre": "Croyances",
   "info": "Mythologie grecque",
   "texte": "L’oiseau qui renaît de ses cendres.",
   "sources": [
    "phe1"
   ],
   "sections": [
    {
     "t": "La légende",
     "x": "Il n’existe qu’un seul phénix à la fois. Il vit plusieurs siècles. Dans la version la plus connue, il brûle ensuite dans un nid de bois parfumés. Un jeune phénix sort alors de ses cendres."
    },
    {
     "t": "Aujourd’hui",
     "x": "On dit de quelqu’un qu’il « renaît de ses cendres » quand il repart après un échec. L’oiseau de Dumbledore, dans Harry Potter, est un phénix."
    }
   ],
   "mots": [
    [
     "Hérodote",
     "Un historien grec qui parlait déjà du phénix il y a environ 2 500 ans.",
     "https://fr.wikipedia.org/wiki/H%C3%A9rodote"
    ]
   ],
   "liens": [
    {
     "titre": "Phénix, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Ph%C3%A9nix",
     "note": "En français"
    }
   ]
  },
  "an2000": {
   "titre": "Le passage à l’an 2000",
   "genre": "Événements",
   "info": "1999-2001",
   "texte": "Un nouveau millénaire, avec ses fêtes et ses peurs.",
   "sources": [
    "bug1"
   ],
   "sections": [
    {
     "t": "Le bug de l’an 2000",
     "x": "Beaucoup d’ordinateurs notaient l’année avec deux chiffres : 99 pour 1999. À minuit, ils risquaient de lire 00 et de se croire en 1900. On craignait des pannes d’électricité ou de transports. Après d’énormes corrections, il n’y a pas eu de gros incident."
    },
    {
     "t": "2000 ou 2001 ?",
     "x": "Notre calendrier n’a pas d’année zéro. Le troisième millénaire a donc commencé le 1er janvier 2001, l’année de l’album."
    }
   ],
   "mots": [
    [
     "Un millénaire",
     "Une période de mille ans.",
     "https://fr.wikipedia.org/wiki/Mill%C3%A9naire"
    ]
   ],
   "liens": [
    {
     "titre": "Passage informatique à l’an 2000, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Passage_informatique_%C3%A0_l%27an_2000",
     "note": "En français"
    }
   ]
  },
  "pluieacide": {
   "titre": "Les pluies acides",
   "genre": "Sciences",
   "info": "Pollution de l’air",
   "texte": "Une pluie polluée qui abîme les forêts, les lacs et les monuments.",
   "sources": [
    "plu1"
   ],
   "sections": [
    {
     "t": "Comment ça arrive ?",
     "x": "Les usines, les centrales à charbon et les voitures rejettent des gaz. Dans l’air, ces gaz se changent en acides, qui retombent avec la pluie."
    },
    {
     "t": "Les dégâts",
     "x": "Des forêts dépérissent, des poissons ne se reproduisent plus, la pierre des monuments s’use."
    },
    {
     "t": "Et maintenant ?",
     "x": "Des filtres sur les usines et des règles sur les carburants l’ont beaucoup réduite en Europe depuis les années 1980."
    }
   ],
   "mots": [
    [
     "Un acide",
     "Un produit qui peut ronger la pierre ou le métal. Le jus de citron en contient un, très doux.",
     "https://fr.wikipedia.org/wiki/Acide"
    ]
   ],
   "liens": [
    {
     "titre": "Pluie acide, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Pluie_acide",
     "note": "En français"
    }
   ]
  },
  "sanctus": {
   "titre": "Le Sanctus",
   "genre": "Textes sacrés",
   "info": "Prière de la messe en latin",
   "texte": "Une prière qui dit trois fois que Dieu est saint.",
   "sources": [
    "san1"
   ],
   "sections": [
    {
     "t": "Ce qu’elle dit",
     "x": "Elle commence par « Sanctus, Sanctus, Sanctus Dominus Deus Sabaoth » : « Saint, saint, saint, le Seigneur, Dieu de l’univers ». « Sabaoth » vient de l’hébreu et veut dire « des armées », surtout celles du ciel."
    },
    {
     "t": "D’où vient-elle ?",
     "x": "Son début vient du livre d’Isaïe, dans la Bible. Le prophète voit des anges à six ailes, les séraphins, qui chantent autour de Dieu."
    }
   ],
   "mots": [
    [
     "Isaïe",
     "Un prophète de la Bible.",
     "https://fr.wikipedia.org/wiki/Isa%C3%AFe"
    ]
   ],
   "liens": [
    {
     "titre": "Sanctus, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Sanctus",
     "note": "En français"
    }
   ]
  },
  "maracatu": {
   "titre": "Le maracatu",
   "genre": "Musique",
   "info": "Pernambouc, Brésil",
   "texte": "Un défilé royal au son de gros tambours.",
   "sources": [
    "mar1"
   ],
   "sections": [
    {
     "t": "D’où vient-il ?",
     "x": "Au temps de l’esclavage, des Africains et leurs descendants couronnaient au Brésil leurs propres « rois du Congo ». Le maracatu vient de ces cérémonies. Il est né à Recife, dans l’État du Pernambouc."
    },
    {
     "t": "À quoi ça ressemble ?",
     "x": "Un roi et une reine défilent sous un grand parasol, avec leur cour. Derrière, un orchestre fait seulement de percussions. On le voit surtout au carnaval."
    }
   ],
   "mots": [
    [
     "Le Pernambouc",
     "Un État du nord-est du Brésil.",
     "https://fr.wikipedia.org/wiki/Pernambouc_(%C3%89tat)"
    ],
    [
     "Recife",
     "La capitale du Pernambouc, au bord de la mer.",
     "https://fr.wikipedia.org/wiki/Recife"
    ]
   ],
   "liens": [
    {
     "titre": "Maracatu, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Maracatu",
     "note": "En français"
    }
   ]
  },
  "notrepere": {
   "titre": "Le Notre Père",
   "genre": "Textes sacrés",
   "info": "Prière chrétienne · Bible",
   "texte": "La prière la plus connue des chrétiens.",
   "sources": [
    "pat1"
   ],
   "sections": [
    {
     "t": "D’où vient-elle ?",
     "x": "Dans la Bible, Jésus l’apprend à ses disciples. On la trouve dans les évangiles de Matthieu et de Luc."
    },
    {
     "t": "Ce qu’elle demande",
     "x": "Que le règne de Dieu vienne, que sa volonté soit faite, du pain pour chaque jour et le pardon des fautes, « comme nous pardonnons aussi » aux autres."
    }
   ],
   "mots": [
    [
     "Un disciple",
     "Quelqu’un qui suit l’enseignement d’un maître.",
     "https://fr.wikipedia.org/wiki/Disciple"
    ]
   ],
   "liens": [
    {
     "titre": "Notre Père, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Notre_P%C3%A8re",
     "note": "En français"
    }
   ]
  },
  "pardonneleur": {
   "titre": "« Pardonne-leur, car ils ne savent pas ce qu’ils font »",
   "genre": "Textes sacrés",
   "info": "Évangile de Luc, dans la Bible",
   "texte": "Une phrase de Jésus sur la croix.",
   "sources": [
    "luc3"
   ],
   "sections": [
    {
     "t": "Le moment",
     "x": "Selon l’évangile de Luc, Jésus vient d’être cloué à la croix. Au lieu de maudire ses bourreaux, il demande à Dieu de leur pardonner."
    },
    {
     "t": "Aujourd’hui",
     "x": "On la cite quand des gens font du mal sans s’en rendre compte."
    }
   ],
   "mots": [
    [
     "La crucifixion",
     "Une mise à mort pratiquée entre autres par les Romains : le condamné était attaché ou cloué à une croix.",
     "https://fr.wikipedia.org/wiki/Crucifiement"
    ]
   ],
   "liens": [
    {
     "titre": "Le passage sur TopBible",
     "url": "https://topbible.topchretien.com/luc.23.34/S21/",
     "note": "En français"
    }
   ]
  },
  "tupa": {
   "titre": "Tupã",
   "genre": "Croyances",
   "info": "Peuples tupi et guarani, Amérique du Sud",
   "texte": "Une force divine liée au tonnerre, aussi appelée Tupana.",
   "sources": [
    "tup1",
    "tup2"
   ],
   "sections": [
    {
     "t": "Qui est-ce ?",
     "x": "Pour les peuples tupi et guarani, Tupã se manifeste dans le tonnerre et les éclairs. Dans un mythe guarani, il crée le monde et les premiers humains."
    },
    {
     "t": "Un nom repris par les prêtres",
     "x": "Quand les missionnaires européens arrivent au Brésil, ils emploient ce nom pour parler du Dieu chrétien."
    }
   ],
   "mots": [
    [
     "Les Tupis",
     "Des peuples autochtones du Brésil.",
     "https://fr.wikipedia.org/wiki/Tupis"
    ],
    [
     "Les Guaranis",
     "Des peuples autochtones d’Amérique du Sud, surtout du Paraguay et du Brésil.",
     "https://fr.wikipedia.org/wiki/Guaranis"
    ]
   ],
   "liens": [
    {
     "titre": "Tupã, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Tup%C3%A3_(mythology)",
     "note": "En anglais"
    }
   ]
  },
  "peinedemort": {
   "titre": "La peine de mort",
   "genre": "Événements",
   "info": "Encore appliquée dans certains pays",
   "texte": "Une condamnation où l’État tue le condamné.",
   "sources": [
    "pdm1",
    "pdm2",
    "pdm3"
   ],
   "sections": [
    {
     "t": "Dans le monde",
     "x": "En 2025, 113 pays l’avaient abolie pour tous les crimes. Amnesty International a compté des exécutions dans 17 pays cette année-là."
    },
    {
     "t": "Et au Brésil ?",
     "x": "Le pays d’Angra l’a abolie, sauf pour des crimes commis en temps de guerre."
    },
    {
     "t": "Le débat",
     "x": "Ceux qui la défendent parlent de justice pour les victimes et d’exemple. Ceux qui s’y opposent rappellent le droit à la vie et le risque de tuer un innocent."
    }
   ],
   "mots": [
    [
     "Abolir",
     "Supprimer une loi ou une pratique.",
     "https://fr.wikipedia.org/wiki/Abolition"
    ]
   ],
   "liens": [
    {
     "titre": "La peine de mort dans le monde",
     "url": "https://www.vie-publique.fr/eclairage/19492-la-peine-de-mort-dans-le-monde",
     "note": "Vie publique, en français"
    }
   ]
  },
  "departmatos": {
   "titre": "Le départ d’Andre Matos",
   "genre": "Événements",
   "info": "Août 2000",
   "texte": "Le moment où Angra a perdu trois de ses cinq musiciens.",
   "sources": [
    "mat1",
    "sha1",
    "rera",
    "rers"
   ],
   "sections": [
    {
     "t": "Ce qui s’est passé",
     "x": "En août 2000, le chanteur Andre Matos, le bassiste Luis Mariutti et le batteur Ricardo Confessori quittent Angra. Ils ne s’entendent plus avec les deux guitaristes sur la gestion du groupe. Ils fondent ensuite Shaman, avec le guitariste Hugo Mariutti."
    },
    {
     "t": "La suite",
     "x": "Rafael Bittencourt et Kiko Loureiro recrutent en 2001 le chanteur Edu Falaschi, le bassiste Felipe Andreoli et le batteur Aquiles Priester. Rebirth, « renaissance » en anglais, est leur premier album ensemble."
    },
    {
     "t": "Andre Matos",
     "x": "Il est mort en juin 2019, à 47 ans."
    }
   ],
   "mots": [
    [
     "Andre Matos",
     "Le premier chanteur d’Angra, aussi pianiste et compositeur.",
     "https://fr.wikipedia.org/wiki/Andre_Matos"
    ]
   ],
   "liens": [
    {
     "titre": "Andre Matos, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Andre_Matos",
     "note": "En anglais"
    }
   ]
  },
  "chopin20": {
   "titre": "Le Prélude nº 20 de Chopin",
   "genre": "Musique",
   "info": "Frédéric Chopin · publié en 1839",
   "texte": "Une page de piano très courte, lente et triste.",
   "sources": [
    "cho1",
    "cho2",
    "cho3"
   ],
   "sections": [
    {
     "t": "Le morceau",
     "x": "Il ne compte que treize mesures. La mesure est la petite unité qui découpe la musique. De gros accords avancent lentement, comme un cortège. Le chef d’orchestre Hans von Bülow l’a surnommé « Marche funèbre »."
    },
    {
     "t": "Une mélodie souvent reprise",
     "x": "Le pianiste russe Rachmaninov en a tiré une série de variations. Barry Manilow en a fait une chanson à succès, « Could It Be Magic »."
    }
   ],
   "mots": [
    [
     "Frédéric Chopin",
     "Un pianiste et compositeur polonais du 19e siècle, qui a vécu à Paris.",
     "https://fr.wikipedia.org/wiki/Fr%C3%A9d%C3%A9ric_Chopin"
    ],
    [
     "Un prélude",
     "Une courte pièce de musique.",
     "https://fr.wikipedia.org/wiki/Pr%C3%A9lude"
    ]
   ],
   "liens": [
    {
     "titre": "Le Prélude nº 20, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Prelude,_Op._28,_No._20_(Chopin)",
     "note": "En anglais"
    }
   ]
  },
  "baiao": {
   "titre": "Le baião",
   "genre": "Musique",
   "info": "Nordeste du Brésil",
   "texte": "Une musique et une danse de la campagne, souvent jouées à l’accordéon.",
   "sources": [
    "bai1"
   ],
   "sections": [
    {
     "t": "Avec quoi ça se joue ?",
     "x": "Un accordéon, un triangle et un gros tambour à deux peaux, la zabumba. C’est elle qui donne le rythme."
    },
    {
     "t": "Comment tout le Brésil l’a connu",
     "x": "On le dansait déjà dans le Nordeste au 19e siècle. Dans les années 1940, le chanteur Luiz Gonzaga en fait un succès à la radio."
    }
   ],
   "mots": [
    [
     "Luiz Gonzaga",
     "Un chanteur et accordéoniste brésilien, surnommé « le roi du baião ».",
     "https://fr.wikipedia.org/wiki/Luiz_Gonzaga"
    ],
    [
     "Le Nordeste",
     "La région du nord-est du Brésil. L’intérieur des terres y est très sec.",
     "https://fr.wikipedia.org/wiki/R%C3%A9gion_Nord-Est_(Br%C3%A9sil)"
    ]
   ],
   "liens": [
    {
     "titre": "Baião, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Bai%C3%A3o_(music)",
     "note": "En anglais"
    }
   ]
  },
  "carcara": {
   "titre": "Le carcará",
   "genre": "Croyances",
   "info": "Oiseau d’Amérique du Sud",
   "texte": "Un oiseau de proie, cousin des faucons, devenu un symbole au Brésil.",
   "sources": [
    "car1",
    "car2",
    "car3"
   ],
   "sections": [
    {
     "t": "L’oiseau",
     "x": "Il mesure 50 à 60 cm et mange presque de tout : serpents, grenouilles, vers, animaux morts. Son nom vient de la langue tupi et imite son cri."
    },
    {
     "t": "La chanson de João do Vale",
     "x": "Au Brésil, « Carcará » est aussi une chanson célèbre de João do Vale et José Cândido. L’oiseau y représente la lutte pour survivre dans le Nordeste. En 1965, la jeune Maria Bethânia la chante à Rio dans un spectacle qui critique la dictature militaire, et devient connue. On ne sait pas si Angra pensait à cette chanson."
    }
   ],
   "mots": [
    [
     "Maria Bethânia",
     "Une des grandes chanteuses du Brésil.",
     "https://fr.wikipedia.org/wiki/Maria_Beth%C3%A2nia"
    ],
    [
     "La dictature militaire",
     "De 1964 à 1985, l’armée a dirigé le Brésil.",
     "https://fr.wikipedia.org/wiki/Dictature_militaire_au_Br%C3%A9sil_(1964-1985)"
    ]
   ],
   "liens": [
    {
     "titre": "Carcará, Wikipédia",
     "url": "https://pt.wikipedia.org/wiki/Carcar%C3%A1",
     "note": "En portugais"
    }
   ]
  },
  "provchasse": {
   "titre": "« Un jour pour la proie, un jour pour le chasseur »",
   "genre": "Croyances",
   "info": "Proverbe en portugais",
   "texte": "Un dicton courant au Brésil et au Portugal : la chance tourne.",
   "sources": [
    "pro1",
    "pro2"
   ],
   "sections": [
    {
     "t": "Ce que ça veut dire",
     "x": "En portugais : « Um dia é da caça, outro do caçador ». Parfois on gagne, parfois on perd. Si aujourd’hui s’est mal passé, demain peut être meilleur."
    },
    {
     "t": "Et en français ?",
     "x": "On dit plutôt « un jour tu gagnes, un jour tu perds » ou « la roue tourne »."
    }
   ],
   "mots": [
    [
     "Un proverbe",
     "Une phrase courte et connue de tous, qui donne un conseil.",
     "https://fr.wikipedia.org/wiki/Proverbe"
    ]
   ],
   "liens": [
    {
     "titre": "Dictons brésiliens expliqués",
     "url": "https://www.maioresemelhores.com/ditados-populares-mais-utilizados-no-brasil/",
     "note": "En portugais"
    }
   ]
  },
  "christ": {
   "titre": "Jésus-Christ",
   "genre": "Croyances",
   "info": "Christianisme · 1er siècle",
   "texte": "Pour les chrétiens, le fils de Dieu, venu sauver les humains.",
   "sources": [
    "chr1"
   ],
   "sections": [
    {
     "t": "Qui est-ce ?",
     "x": "Un homme juif du 1er siècle, qui parlait de Dieu aux foules. La Bible raconte sa vie dans les quatre évangiles : il soigne des malades, défend les pauvres, est mis en croix, puis ressuscite."
    },
    {
     "t": "Que veut dire « Christ » ?",
     "x": "Ce n’est pas un nom de famille. Le mot vient du grec et traduit « messie », celui que Dieu a choisi. Pour les musulmans, Jésus est un prophète important."
    }
   ],
   "mots": [
    [
     "Le messie",
     "Dans la Bible, le sauveur envoyé par Dieu.",
     "https://fr.wikipedia.org/wiki/Messie"
    ]
   ],
   "liens": [
    {
     "titre": "Jésus-Christ, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/J%C3%A9sus-Christ",
     "note": "En français"
    }
   ]
  },
  "mamagenesis": {
   "titre": "« Mama » de Genesis",
   "genre": "Musique",
   "info": "1983",
   "texte": "Une chanson inquiétante, un des plus grands succès de Genesis en Angleterre.",
   "sources": [
    "mam1",
    "mam2",
    "mam3"
   ],
   "sections": [
    {
     "t": "De quoi parle-t-elle ?",
     "x": "Un très jeune homme est obsédé par une prostituée plus âgée, qu’il a croisée par hasard. Il l’appelle « Mama ». Elle ne partage pas ses sentiments."
    },
    {
     "t": "Le rire",
     "x": "Dans le refrain, Phil Collins lâche un ricanement qui fait froid dans le dos. L’idée lui vient d’un disque de rap, « The Message »."
    }
   ],
   "mots": [
    [
     "Genesis",
     "Un groupe de rock anglais formé dans les années 1960.",
     "https://fr.wikipedia.org/wiki/Genesis_(groupe)"
    ],
    [
     "Phil Collins",
     "Le batteur de Genesis, devenu aussi son chanteur.",
     "https://fr.wikipedia.org/wiki/Phil_Collins"
    ]
   ],
   "liens": [
    {
     "titre": "Mama, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/Mama_(Genesis_song)",
     "note": "En anglais"
    }
   ]
  },
  "niven": {
   "titre": "The Moon’s a Balloon",
   "genre": "Romans et nouvelles",
   "info": "David Niven · 1971",
   "texte": "Les souvenirs drôles et tristes d’un acteur anglais.",
   "sources": [
    "niv1",
    "niv2",
    "mam2"
   ],
   "sections": [
    {
     "t": "Le livre",
     "x": "Ce n’est pas un roman : David Niven raconte ses souvenirs, parfois arrangés pour faire rire. Le livre a été un gros succès."
    },
    {
     "t": "Le lien avec « Mama »",
     "x": "Niven y parle de son histoire, très jeune, avec une prostituée plus âgée que lui. Phil Collins y a comparé la situation de la chanson."
    }
   ],
   "mots": [
    [
     "David Niven",
     "Un acteur anglais. Il joue Phileas Fogg dans Le Tour du monde en quatre-vingts jours (1956).",
     "https://fr.wikipedia.org/wiki/David_Niven"
    ]
   ],
   "liens": [
    {
     "titre": "The Moon’s a Balloon, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/The_Moon%27s_a_Balloon",
     "note": "En anglais"
    }
   ]
  },
  "themessage": {
   "titre": "« The Message »",
   "genre": "Musique",
   "info": "Grandmaster Flash and the Furious Five · 1982",
   "texte": "Un des premiers grands raps à parler de la misère dans les villes.",
   "sources": [
    "msg1"
   ],
   "sections": [
    {
     "t": "De quoi parle-t-il ?",
     "x": "De la vie dure dans un quartier pauvre de New York : la saleté, le bruit, la peur, et les jeunes qui finissent en prison."
    },
    {
     "t": "Son importance",
     "x": "Jusque-là, le groupe rappait surtout pour faire la fête et se vanter. En 2002, c’est le premier rap choisi par la Bibliothèque du Congrès, aux États-Unis, parmi les enregistrements à conserver."
    }
   ],
   "mots": [
    [
     "Le rap",
     "Une façon de dire des paroles en rythme, née à New York dans les années 1970.",
     "https://fr.wikipedia.org/wiki/Rap"
    ],
    [
     "Grandmaster Flash",
     "Un DJ de New York, un des premiers du hip-hop.",
     "https://fr.wikipedia.org/wiki/Grandmaster_Flash"
    ]
   ],
   "liens": [
    {
     "titre": "The Message, Wikipédia",
     "url": "https://en.wikipedia.org/wiki/The_Message_(Grandmaster_Flash_and_the_Furious_Five_song)",
     "note": "En anglais"
    }
   ]
  },
  "auroralivre": {
   "titre": "Aurora consurgens",
   "genre": "Textes sacrés",
   "info": "Traité d’alchimie · 15e siècle",
   "texte": "Un livre en latin, plein d’images étranges. Son titre veut dire « l’aube qui se lève ».",
   "sources": [
    "aur1",
    "aur2"
   ],
   "sections": [
    {
     "t": "De quoi parle-t-il ?",
     "x": "D’alchimie, l’ancêtre de la chimie, qui rêvait de fabriquer de l’or. Dans ses peintures (environ 37), les produits sont des personnages et des animaux : l’or est un soleil, l’argent une lune, le mercure un serpent."
    },
    {
     "t": "Qui l’a écrit ?",
     "x": "On ne sait pas. On l’a longtemps attribué à Thomas d’Aquin, un grand penseur de l’Église, mais beaucoup de spécialistes en doutent."
    },
    {
     "t": "Comment on l’a retrouvé",
     "x": "Au 20e siècle, le psychiatre Carl Jung en redécouvre un manuscrit et le fait connaître. Sa collaboratrice Marie-Louise von Franz le traduit et l’explique."
    }
   ],
   "mots": [
    [
     "L’alchimie",
     "L’ancêtre de la chimie, mélangée de magie et de croyances.",
     "https://fr.wikipedia.org/wiki/Alchimie"
    ],
    [
     "Thomas d’Aquin",
     "Un religieux et philosophe du 13e siècle.",
     "https://fr.wikipedia.org/wiki/Thomas_d%27Aquin"
    ]
   ],
   "liens": [
    {
     "titre": "Aurora consurgens, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Aurora_consurgens",
     "note": "En français"
    }
   ]
  },
  "jung": {
   "titre": "Carl Jung",
   "genre": "Personnes",
   "info": "Psychiatre suisse · 1875-1961",
   "texte": "Un médecin qui cherchait dans les rêves ce que l’esprit nous cache.",
   "sources": [
    "jun1",
    "aur1"
   ],
   "sections": [
    {
     "t": "Ses idées",
     "x": "Il a d’abord travaillé avec Sigmund Freud, puis ils se sont fâchés. Pour Jung, nous avons tous au fond de nous les mêmes grandes images, comme le héros ou la mère. On les retrouve dans les rêves, les mythes et les religions."
    },
    {
     "t": "Et l’alchimie ?",
     "x": "Il pensait que les dessins des alchimistes racontaient, sans le savoir, ce qui se passe dans l’esprit humain. C’est pour ça que le livre Aurora consurgens l’intéressait."
    }
   ],
   "mots": [
    [
     "L’inconscient",
     "La partie de notre esprit dont on ne se rend pas compte.",
     "https://fr.wikipedia.org/wiki/Inconscient"
    ],
    [
     "Sigmund Freud",
     "Le médecin autrichien qui a inventé la psychanalyse.",
     "https://fr.wikipedia.org/wiki/Sigmund_Freud"
    ]
   ],
   "liens": [
    {
     "titre": "Carl Gustav Jung, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Carl_Gustav_Jung",
     "note": "En français"
    }
   ]
  },
  "troublesmentaux": {
   "titre": "Les troubles psychiques",
   "genre": "Sciences",
   "info": "Près d’une personne sur sept dans le monde",
   "texte": "Des maladies qui touchent les pensées, les émotions ou le comportement. Elles se soignent.",
   "sources": [
    "oms1"
   ],
   "sections": [
    {
     "t": "Quelques exemples",
     "x": "La dépression : une tristesse ou un vide qui dure et empêche de vivre. Le trouble bipolaire : l’humeur monte très haut, puis descend très bas. La schizophrénie : on peut entendre des voix ou croire des choses qui n’existent pas."
    },
    {
     "t": "Ça se soigne ?",
     "x": "Oui. Des thérapies, des médicaments et l’aide des proches améliorent la vie des malades. Mais beaucoup de gens n’ont pas accès à ces soins, ou n’osent pas en parler."
    },
    {
     "t": "Si ça te parle",
     "x": "Si tu vas mal ou si tu as des idées noires, parles-en à quelqu’un de confiance ou à un médecin. Tu peux aussi appeler le 3114 en France ou le 9-8-8 au Canada, jour et nuit."
    }
   ],
   "mots": [
    [
     "Un psychiatre",
     "Un médecin qui soigne les maladies de l’esprit.",
     "https://fr.wikipedia.org/wiki/Psychiatre"
    ]
   ],
   "liens": [
    {
     "titre": "Les troubles mentaux (OMS)",
     "url": "https://www.who.int/fr/news-room/fact-sheets/detail/mental-disorders",
     "note": "En français"
    }
   ]
  },
  "berimbau": {
   "titre": "Le berimbau",
   "genre": "Musique",
   "info": "Instrument du Brésil, venu d’Afrique",
   "texte": "Un arc avec une seule corde, qui mène la danse de la capoeira.",
   "sources": [
    "ber1"
   ],
   "sections": [
    {
     "t": "Comment ça marche ?",
     "x": "On frappe la corde en métal avec une baguette. Une calebasse, un gros fruit vidé et séché, fait résonner le son contre le ventre. En appuyant une pièce sur la corde, on change la note."
    },
    {
     "t": "La capoeira",
     "x": "C’est un art martial brésilien qui ressemble à une danse, né chez les Africains réduits en esclavage au Brésil et leurs descendants. Le berimbau donne le rythme aux combattants."
    }
   ],
   "mots": [
    [
     "La capoeira",
     "Un art martial brésilien, mélange de combat, de danse et d’acrobaties.",
     "https://fr.wikipedia.org/wiki/Capoeira"
    ]
   ],
   "liens": [
    {
     "titre": "Berimbau, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Berimbau",
     "note": "En français"
    }
   ]
  },
  "marchandsable": {
   "titre": "Le marchand de sable",
   "genre": "Croyances",
   "info": "Folklore du nord de l’Europe",
   "texte": "Le personnage qui endort les enfants en leur jetant du sable dans les yeux.",
   "sources": [
    "mds1",
    "mds2"
   ],
   "sections": [
    {
     "t": "La légende",
     "x": "Il vient le soir. Son sable ferme les yeux des enfants et leur apporte des rêves. Le matin, on dit que les petites saletés au coin des yeux viennent de lui."
    },
    {
     "t": "Gentil ou effrayant ?",
     "x": "Dans un conte d’Andersen, un personnage qui lui ressemble raconte de belles histoires. Dans une nouvelle d’Hoffmann, L’Homme au sable, il est terrifiant."
    }
   ],
   "mots": [
    [
     "Le folklore",
     "Les histoires et les traditions que les gens se transmettent.",
     "https://fr.wikipedia.org/wiki/Folklore"
    ]
   ],
   "liens": [
    {
     "titre": "Marchand de sable, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Marchand_de_sable",
     "note": "En français"
    }
   ]
  },
  "marcospontes": {
   "titre": "Marcos Pontes",
   "genre": "Personnes",
   "info": "Astronaute brésilien · né en 1963",
   "texte": "Le premier Brésilien à aller dans l’espace.",
   "sources": [
    "pon1",
    "acmp"
   ],
   "sections": [
    {
     "t": "Son voyage",
     "x": "En mars 2006, une fusée russe l’emmène vers la Station spatiale internationale. Il y fait des expériences scientifiques et revient sur Terre après environ dix jours."
    },
    {
     "t": "Ensuite",
     "x": "Il est entré en politique. Il a été ministre des Sciences du Brésil de 2019 à 2022, puis a été élu sénateur."
    }
   ],
   "mots": [
    [
     "La Station spatiale internationale",
     "Un laboratoire qui tourne autour de la Terre, où vivent des astronautes.",
     "https://fr.wikipedia.org/wiki/Station_spatiale_internationale"
    ]
   ],
   "liens": [
    {
     "titre": "Marcos Pontes, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/Marcos_Pontes",
     "note": "En français"
    }
   ]
  },
  "billebleue": {
   "titre": "La Bille bleue",
   "genre": "Sciences",
   "info": "Photo de la mission Apollo 17 · 1972",
   "texte": "Une des photos les plus célèbres de la Terre vue de l’espace.",
   "sources": [
    "bil1"
   ],
   "sections": [
    {
     "t": "La photo",
     "x": "En route vers la Lune, les astronautes d’Apollo 17 photographient la Terre en entier, éclairée par le Soleil. De là-haut, elle ressemble à une bille de verre. En anglais, on l’appelle « The Blue Marble »."
    },
    {
     "t": "Ce qu’elle a changé",
     "x": "Elle montre une planète seule dans le noir, et fragile. Elle est devenue un symbole pour ceux qui défendent l’environnement."
    }
   ],
   "mots": [
    [
     "Apollo 17",
     "La dernière mission à avoir posé des hommes sur la Lune, en 1972.",
     "https://fr.wikipedia.org/wiki/Apollo_17"
    ]
   ],
   "liens": [
    {
     "titre": "La Bille bleue, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/La_Bille_bleue",
     "note": "En français"
    }
   ]
  }
 },
 "elements": {
  "pro": {
   "nom": "Prospero",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Duc déchu et magicien",
   "texte": "Le personnage principal. Il était duc de Milan, mais il préférait ses livres au pouvoir, et son frère Antonio en a profité pour lui voler sa place. Il vit en exil sur l’île depuis douze ans avec sa fille Miranda. Grâce aux livres qu’il étudiait déjà à Milan, il y est devenu un puissant magicien. Quand ses ennemis passent au large, il tient sa vengeance. Il finira pourtant par leur pardonner, renoncer à la magie et rentrer chez lui.",
   "reference": "tempete"
  },
  "mir": {
   "nom": "Miranda",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Fille de Prospero",
   "texte": "Arrivée sur l’île avant ses trois ans, elle en a environ quinze et n’a presque aucun souvenir d’ailleurs. Hormis son père et Caliban, elle n’a jamais vu d’homme avant Ferdinand, dont elle tombe aussitôt amoureuse.",
   "reference": "tempete"
  },
  "fer": {
   "nom": "Ferdinand",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Prince naufragé",
   "texte": "Le fils du roi de Naples. Séparé des autres par le naufrage, il croit son père noyé. La musique d’Ariel le guide jusqu’à Miranda : c’est le coup de foudre. Prospero le met à l’épreuve avant d’accepter leur mariage.",
   "reference": "tempete"
  },
  "ari": {
   "nom": "Ariel",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Esprit de l’air",
   "texte": "Un esprit que la sorcière Sycorax avait enfermé dans un pin. Prospero l’a délivré, mais l’a pris à son service. C’est Ariel qui exécute ses tours : la tempête, les chants, les illusions. Il réclame la liberté promise et finit par l’obtenir.",
   "reference": "tempete"
  },
  "cal": {
   "nom": "Caliban",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Habitant de l’île, asservi",
   "texte": "Le fils de la sorcière Sycorax. Il vivait sur l’île avant Prospero, qui l’a d’abord bien traité, puis en a fait son esclave après qu’il a tenté de violer Miranda. Caliban ne le nie pas, mais il soutient que l’île est à lui et complote pour la reprendre. Les autres l’appellent « monstre ».",
   "reference": "tempete"
  },
  "ant": {
   "nom": "Antonio",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Frère de Prospero, le traître",
   "texte": "Il a volé le duché de Milan avec l’aide d’Alonso, le roi de Naples, puis a fait abandonner son frère et sa nièce en mer. Il est à bord du navire pris dans la tempête.",
   "reference": "tempete"
  },
  "gon": {
   "nom": "Gonzalo",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Vieux conseiller loyal",
   "texte": "Conseiller du roi de Naples. Chargé d’exécuter l’exil de Prospero, il lui a donné par bonté de l’eau, des vivres, des vêtements et ses précieux livres. Prospero lui doit la vie.",
   "reference": "tempete"
  },
  "tri": {
   "nom": "Trinculo et Stephano",
   "type": "personnages",
   "groupe": "Personnages",
   "role": "Bouffon et sommelier",
   "texte": "Deux domestiques du roi de Naples, rescapés du naufrage et vite ivres. Caliban prend Stephano pour un dieu à cause de son vin et lui propose de tuer Prospero. Trinculo suit. C’est le duo comique de la pièce, et leur complot échoue.",
   "reference": "tempete"
  },
  "ile": {
   "nom": "L’île enchantée",
   "type": "lieu",
   "groupe": "Lieu",
   "role": "Où se passe presque toute la pièce",
   "texte": "Une île sans nom, quelque part en Méditerranée. Prospero y règne, Caliban la réclame et des esprits l’habitent. Elle est pleine de musiques et de voix dont on ne voit pas la source.",
   "reference": "tempete"
  },
  "tem": {
   "nom": "La tempête",
   "type": "événement",
   "groupe": "Événement",
   "role": "Le naufrage du début",
   "texte": "La première scène. Prospero, aidé d’Ariel, soulève un orage magique contre le navire de ses ennemis. Tout le monde croit mourir, mais personne n’est blessé : il voulait seulement les amener sur l’île.",
   "reference": "tempete"
  },
  "par": {
   "nom": "Vengeance et pardon",
   "type": "thème",
   "groupe": "Thèmes",
   "role": "Le choix de Prospero",
   "texte": "La grande question de la pièce : que faire quand on tient enfin ceux qui nous ont trahis ? Prospero prépare sa revanche, puis choisit le pardon.",
   "reference": "tempete"
  },
  "liv": {
   "nom": "Livres et magie",
   "type": "thème",
   "groupe": "Thèmes",
   "role": "Le pouvoir de Prospero",
   "texte": "Prospero tire sa magie de ses livres. Ils lui ont coûté son duché, puis donné le pouvoir sur l’île. À la fin, il promet de briser son bâton et de noyer son livre.",
   "reference": "tempete"
  },
  "mer": {
   "nom": "La mer",
   "type": "thème",
   "groupe": "Thèmes",
   "role": "De la colère au calme",
   "texte": "Elle emporte Prospero en exil, fait échouer ses ennemis, puis s’apaise pour le retour. Angra en a fait le centre de l’album : « aqua » veut dire « eau » en latin.",
   "reference": "tempete"
  },
  "psa": {
   "nom": "Le psaume 77",
   "type": "texte biblique",
   "groupe": "Texte biblique",
   "role": "Le texte biblique de l’ouverture",
   "texte": "Un poème de la Bible. Un homme en détresse doute de Dieu, puis reprend confiance en se rappelant sa puissance sur les eaux.",
   "reference": "psaume77"
  },
  "fusillade": {
   "nom": "Le Bloody Sunday de Derry",
   "type": "événement",
   "groupe": "Événement",
   "role": "30 janvier 1972",
   "texte": "",
   "reference": "bloodysunday"
  },
  "marcantoine": {
   "nom": "Marc Antoine",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "L’ami fidèle de César",
   "texte": "Il promet de ne pas accuser les assassins, puis son discours, tout en ironie, soulève Rome contre eux.",
   "reference": "cesar"
  },
  "jaques": {
   "nom": "Jaques",
   "type": "personnage",
   "groupe": "Personnages",
   "role": "Un seigneur mélancolique",
   "texte": "Il observe les autres sans jamais vraiment se mêler à eux. Sa grande tirade compare la vie à une pièce de théâtre en sept âges.",
   "reference": "commeilvousplaira"
  },
  "amants": {
   "nom": "Roméo et Juliette",
   "type": "personnages",
   "groupe": "Personnages",
   "role": "Les amants maudits",
   "texte": "",
   "reference": "romeo"
  },
  "psaume40": {
   "nom": "Le psaume 40",
   "type": "texte biblique",
   "groupe": "Texte biblique",
   "role": "Un chant de délivrance",
   "texte": "",
   "reference": "psaume40"
  },
  "paques": {
   "nom": "Le dimanche de Pâques",
   "type": "récit biblique",
   "groupe": "Texte biblique",
   "role": "La résurrection de Jésus",
   "texte": "",
   "reference": "paques"
  },
  "wss": {
   "nom": "West Side Story",
   "type": "comédie musicale",
   "groupe": "Comédie musicale",
   "role": "Roméo et Juliette à New York",
   "texte": "",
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
   "texte": "",
   "reference": "bresil1500"
  },
  "hlmarins": {
   "nom": "Les marins disparus",
   "type": "thème historique",
   "groupe": "Thème",
   "role": "Ceux qui ne sont pas revenus",
   "reference": "navigations"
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
   "reference": "omni"
  },
  "hlzito18": {
   "nom": "La version de 2018",
   "type": "nouvel enregistrement",
   "groupe": "Musique",
   "role": "Avec Fabio Lione au chant",
   "reference": "omni"
  },
  "hlcrux": {
   "nom": "« O Crux ave » de Palestrina",
   "type": "chant sacré",
   "groupe": "Musique",
   "role": "Une prière ancienne, mise en musique au 16e siècle",
   "reference": "cruxave"
  },
  "hliemanja": {
   "nom": "Iemanjá",
   "type": "divinité",
   "groupe": "Divinité",
   "role": "Reine de la mer",
   "reference": "iemanja"
  },
  "hlbebe": {
   "nom": "« Bebê » de Hermeto Pascoal",
   "type": "morceau instrumental",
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
   "role": "« Porteur de lumière », puis nom du diable",
   "reference": "lucifer"
  },
  "tscri": {
   "nom": "« Dieu le veut »",
   "type": "cri des croisés",
   "groupe": "Événement",
   "role": "Le cri de la première croisade",
   "reference": "dieuleveut"
  },
  "tssalve": {
   "nom": "« Salve ara »",
   "type": "chant sacré",
   "groupe": "Musique",
   "role": "Un couplet en latin du 6e siècle",
   "reference": "cruxave"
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
   "role": "« Revelation » en anglais",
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
   "reference": "templiers"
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
   "reference": "lucifer"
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
   "nom": "« Asa Branca »",
   "type": "chanson brésilienne",
   "groupe": "Musique",
   "role": "De Luiz Gonzaga et Humberto Teixeira",
   "reference": "asabranca"
  },
  "ackate": {
   "nom": "« Wuthering Heights » de Kate Bush",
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
   "nom": "« Painkiller » de Judas Priest",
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
   "reference": "apocalypse"
  },
  "fcchain": {
   "nom": "« Chain of Fools »",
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
   "nom": "Le « bon combat »",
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
   "nom": "« Flight of Icarus » d’Iron Maiden",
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
   "nom": "« Pardonne-leur, car ils ne savent pas ce qu’ils font »",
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
   "nom": "« Un jour pour la proie, un jour pour le chasseur »",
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
   "nom": "« Mama » de Genesis",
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
   "nom": "« The Message »",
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
  }
 },
 "chansons": [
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
   "video": null,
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
   "video": null,
   "video_type": "piste",
   "liens": [
    {
     "element": "acupsy",
     "statut": "a",
     "ok": "Thème de l’album",
     "note": "Le mot « dépression » est dans la chanson. C’est une maladie, et elle se soigne.",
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
     "note": "Au milieu des cauchemars, la chanson parle de la douleur du « sandman », le marchand de sable en anglais.",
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
   "video": null,
   "video_type": "piste",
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
   "texte": "Une histoire d’amour se termine, et celui qui reste finit par l’accepter. La chanson était d’abord un bonus japonais de Rebirth. En 2003, le groupe Calcinha Preta en a fait une version en portugais, « Agora Estou Sofrendo », devenue un succès du forró, une musique à danser du Nordeste du Brésil.",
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
   "texte": "La chanson de Rebirth, raccourcie et rejouée en acoustique. Un homme repense à son passé, regrette, puis retrouve l’espoir.",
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
   "texte": "Un jeune homme est obsédé par une femme plus âgée, qu’il appelle « Mama ». C’est une reprise de Genesis.",
   "video": null,
   "video_type": "piste",
   "liens": [
    {
     "element": "hpmam",
     "statut": "k",
     "ok": "Crédité sur le disque",
     "note": "Angra reprend cette chanson sortie en 1983.",
     "sources": [
      "hpdc",
      "mam1"
     ]
    },
    {
     "element": "hpniv",
     "statut": "s",
     "ok": "Raconté par Phil Collins",
     "note": "Phil Collins a rapproché l’histoire de la chanson d’un passage de ce livre.",
     "sources": [
      "mam2",
      "mam1"
     ]
    },
    {
     "element": "hpmsg",
     "statut": "s",
     "ok": "Raconté par Genesis",
     "note": "Le rire inquiétant de Phil Collins dans l’original vient de ce rap.",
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
   "texte": "« Hunters and Prey » en portugais. Ce n’est pas une simple traduction : cette version nomme le carcará, un oiseau de proie du Brésil. Quelqu’un suit le fleuve sans savoir s’il est la proie ou le chasseur.",
   "video": null,
   "video_type": "piste",
   "liens": [
    {
     "element": "hpcar",
     "statut": "n",
     "note": "Son nom revient plusieurs fois entre les vers.",
     "sources": [
      "hp8",
      "car1"
     ]
    },
    {
     "element": "hpbai",
     "statut": "m",
     "ok": "Relevé par un chercheur",
     "note": "D’après Nilton Silva Jardim Junior, le tambourin lance un rythme de baião, puis tout le groupe le suit.",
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
   "texte": "Une courte introduction sans paroles, qui s’enchaîne avec « Nova Era ». Dans l’histoire de l’album, une force venue du ciel aide les survivants à reconstruire le monde.",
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
     "note": "Le titre reprend deux mots de cette prière.",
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
   "texte": "Le titre veut dire « nouvelle ère » en portugais. Les gens retrouvent l’espoir, et les anges tombés se relèvent. Ces anges qui reviennent à la vie, c’est aussi l’esprit des débuts d’Angra qui revient, selon le site Whiplash.",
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
   "texte": "Un siècle s’achève, avec ses tensions et ses foules endormies par la télévision. Quelqu’un demande au soleil du nouveau millénaire de revenir et de montrer le chemin. Ce soleil représente l’espoir dans l’avenir.",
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
     "note": "C’est le titre de la chanson. Elle fait partie des catastrophes qui ont détruit le monde dans l’histoire.",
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
     "note": "Le chœur du début chante dans un latin déformé. On y entend « sanctus » (saint) et « Deo Sabaoth », des mots de cette prière.",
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
   "texte": "La nuit, quelqu’un a peur et lutte pour rentrer chez lui pendant que la guerre divise les terres. Le titre veut dire « guerres profanes », le contraire de « guerres saintes ». La chanson critique les guerres qu’on dit saintes. L’album était prêt avant les attentats du 11 septembre 2001. Bittencourt raconte pourtant qu’il avait rêvé d’une scène qui leur ressemblait.",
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
     "note": "Le chœur répète « Tupana », une autre forme de ce nom.",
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
     "note": "Jésus le dit de ses bourreaux. Ici, les pécheurs le disent d’eux-mêmes : « nous ».",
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
   "texte": "Un homme repense à son passé. Il se sent exploser, regrette, puis sa misère prend fin. Il retrouve l’espoir et s’envole. La chanson parle de la confiance en soi qui revient après une mauvaise période.",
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
   "texte": "Un soldat fuit la guerre. Ses amis sont devenus des ennemis et le capitaine est parti avant l’aube. Il court seul, couvert de cicatrices. C’est un des premiers textes écrits pour l’album. Bittencourt y parle, avec une histoire inventée, de la renaissance d’Angra.",
   "video": "UNOkg6Ffzb0",
   "video_type": "piste",
   "liens": [
    {
     "element": "remat",
     "statut": "g",
     "note": "Bittencourt relie un passage de la chanson au départ du chanteur. Il se dit ému aujourd’hui en pensant qu’Andre est « parti » avant que les choses ne s’arrangent entre eux.",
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
   "texte": "C’est la dernière chanson du disque, mais le début de l’histoire. Après la tempête, quelqu’un découvre un pays dévasté. Une vision venue de la mer lui donne l’envie de tout reconstruire.",
   "video": null,
   "video_type": "piste",
   "liens": [
    {
     "element": "recho",
     "statut": "k",
     "ok": "Crédité sur le disque",
     "note": "Kiko Loureiro en a adapté la musique, et Bittencourt y a mis des paroles. Le disque indique « Opus 24 », mais c’est une erreur : il s’agit de l’opus 28.",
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
   "texte": "Une histoire d’amour se termine. Celui qui reste a le cœur en morceaux, puis il accepte la fin et laisse tout derrière lui. C’est un bonus de l’édition japonaise, paru en 2002 sur le disque « Hunters and Prey ».",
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
     "note": "La personne perdue est appelée « Icare de métal ».",
     "sources": [
      "fw4"
     ]
    },
    {
     "element": "fwfoi",
     "statut": "m",
     "ok": "Même mythe, et hommage au groupe raconté par le parolier",
     "note": "Bittencourt explique que l’album salue les groupes qui ont marqué Angra. Pour Iron Maiden, il cite « Metal Icarus ». Il ne nomme pas de chanson précise, mais Iron Maiden en a une sur le même mythe.",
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
   "video": null,
   "video_type": "piste",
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
     "note": "C’est une reprise de la chanson de Judas Priest, sortie en 1990.",
     "sources": [
      "fcdf",
      "pkl1"
     ]
    },
    {
     "element": "fcarma",
     "statut": "n",
     "note": "Vers la fin de la chanson, le héros revient d’Armageddon. Dans la Bible, c’est le lieu où les armées se rassemblent pour la grande bataille de la fin des temps.",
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
     "note": "Le refrain dit que la Renaissance est finie. C’est l’époque des grands voyages racontés par Holy Land.",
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
     "note": "Quand arrive le mot « chain » (chaîne), Matos le répète trois fois. Sa façon de chanter rappelle la chanson d’Aretha Franklin.",
     "sources": [
      "fcub"
     ]
    },
    {
     "element": "fchymne",
     "statut": "m",
     "ok": "Relevé par un chercheur",
     "note": "Le chercheur y reconnaît les accords qui terminent l’hymne national du Brésil.",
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
     "note": "Avant la chanson, le groupe joue des extraits d’« Asa Branca », un classique du Nordeste du Brésil.",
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
   "texte": "Une courte ouverture pour orchestre, sans paroles, qui mène tout droit à « Carry On ».",
   "video": "TBegfRKsgtA",
   "video_type": "piste",
   "liens": [
    {
     "element": "acinach",
     "statut": "m",
     "ok": "Mélodie reprise, selon la critique",
     "note": "Le morceau adapte un passage de la première partie de la Symphonie inachevée de Schubert. Le titre y fait écho : « unfinished » veut dire « inachevé ».",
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
   "texte": "Un encouragement à continuer malgré la solitude et les épreuves. André Bastos, guitariste du groupe à ses débuts, raconte que Matos inventait des paroles sur-le-champ pendant que le groupe composait la chanson. Selon lui, le refrain doit beaucoup à « Guardians », du groupe allemand Helloween.",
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
     "note": "L’introduction reprend l’air d’« Asa Branca », une chanson célèbre du Nordeste du Brésil. Angra y mêle la musique brésilienne et le métal.",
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
   "texte": "Le fantôme de Cathy revient dans la nuit. Elle a froid et supplie Heathcliff de lui ouvrir la fenêtre. Kiko Loureiro raconte que le groupe voulait en faire une version métal. Le producteur a proposé d’essayer aussi une version proche de l’originale, et c’est elle qui a été gardée.",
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
     "note": "Le titre est celui du roman en anglais. Cathy et Heathcliff en sont les deux héros.",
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
     "note": "On y entend un court passage de L’Hiver, un des concertos des Quatre Saisons de Vivaldi.",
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
   "texte": "Quelqu’un regarde les années passées et sent que l’enfant qu’il était vit encore en lui. La chanson a deux parties : « The Parting Words », chantée, puis « Renaissance », sans paroles.",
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
   "texte": "Une courte ouverture sans paroles. Dans le livret, le pape lève une armée pour prendre Jérusalem et la foule pousse un cri.",
   "video": "eQJv9xW9Bf8",
   "video_type": "piste",
   "liens": [
    {
     "element": "tscri",
     "statut": "k",
     "ok": "Nommé dans le livret",
     "note": "Le titre est une des formes de ce cri. On l’associe à l’appel du pape Urbain II, qui a lancé la première croisade en 1095.",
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
     "note": "Les phrases en latin du refrain sont un couplet du Vexilla Regis, un chant d’église du 6e siècle. L’autel, c’est la croix ; la victime, c’est Jésus. Un autre couplet du même chant ouvre l’album Holy Land.",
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
     "note": "La chanson reprend le mot latin « vanitas » et une autre image du même livre : courir après le vent.",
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
     "note": "Le livret parle de deux nobles et de sept chevaliers, soit neuf hommes, et les appelle les Templiers.",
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
     "note": "La voyante lui avait dit qu’il ne comprendrait les mots du vieux rabbin qu’après avoir trouvé cette étoile. Dans le ciel, ce nom désigne la planète Vénus. En latin, elle s’appelait « lucifer ».",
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
   "texte": "Une pièce pour orchestre, sans paroles, qui reprend des mélodies des autres chansons.",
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
     "note": "Les paroles sont une prière latine du Moyen Âge. Plusieurs siècles plus tard, le compositeur italien Palestrina les a mises en musique pour chœur. C’est sa musique qu’on entend ici, chantée par un vrai chœur que dirige Naomi Munakata.",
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
   "texte": "L’histoire inventée d’un bateau qui disparaît en mer. Bittencourt explique que ses marins ne savent pas qu’ils sont morts et suivent une rivière jusqu’au ciel. « Carolina IV », raconte-t-il aussi, était en fait le nom d’un autobus : loué pour aller faire une photo en montagne, il est resté coincé au bord du vide.",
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
     "note": "L’introduction, en portugais, salue cette divinité, à qui on lance des fleurs. Mariutti raconte que l’idée vient de Bittencourt, et que lui a composé la mélodie.",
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
     "note": "Matos raconte que Colomb et les Espagnols croyaient avoir trouvé le paradis, une « terre sacrée », et que la même chose est arrivée plus tard au Brésil.",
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
     "note": "Le mot est dans le titre. Les paroles ne disent pas de quel peuple il s’agit. Au Brésil, on parle souvent de pajé.",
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
     "note": "Dans la ferme où le groupe préparait l’album, Bittencourt rêve qu’un extraterrestre emmène tout le monde en balade. Au réveil, il est le seul à s’en souvenir. Il dit que ce rêve l’a inspiré, et que « Z.I.T.O. » lui revenait sans cesse en tête.",
     "ok": "Raconté par le parolier",
     "sources": [
      "hlrv"
     ]
    },
    {
     "element": "hlzito18",
     "statut": "k",
     "note": "Angra a réenregistré la chanson avec Fabio Lione, son chanteur de l’époque. Cette version est un bonus de l’album ØMNI.",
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
     "note": "Le refrain dit que la Renaissance est finie. C’est l’époque des grands voyages racontés par l’album.",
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
     "note": "Le nom n’est que dans le titre, pas dans les paroles. Bittencourt raconte un rêve où un extraterrestre lui parlait de mots religieux qui font peur, comme « Lucifer ». Ce rêve l’a aidé à écrire certaines paroles de l’album, mais il ne dit pas si cette chanson en fait partie.",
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
   "texte": "L’ouverture chorale. Le chœur chante un psaume en latin, et non du Shakespeare. Selon Faria (2016), on entend juste avant les cris des marins, tirés des premières répliques de la pièce.",
   "video": "QRTkTKgeKgE",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/rafael-bittencourt-tells-about-viderunt.html",
   "liens": [
    {
     "element": "psa",
     "statut": "c",
     "vers": "Viderunt te aquæ, Deus",
     "ref": "Psaume 77, verset 17 (76 dans la Vulgate)",
     "trad": "Les eaux t’ont vu, ô Dieu",
     "note": "Bittencourt dit que les paroles viennent de ce psaume, où un homme perd puis retrouve la foi. L’eau y reflète ses changements d’humeur, qu’il compare à ceux de Prospero.",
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
   "texte": "La colère de Prospero : il tient enfin son frère à sa merci et déchaîne l’orage.",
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
   "texte": "Un retour en arrière : Prospero et Miranda, abandonnés en mer dans une barque.",
   "video": "Ood7fU0quzs",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/felipe-andreoli-tells-about-awake-from.html",
   "liens": [
    {
     "element": "pro",
     "statut": "g",
     "vers": "there they hoist us,\nTo cry to the sea that roar'd to us",
     "ref": "Prospero, acte 1, scène 2, v. 172-173",
     "trad": "Ils nous y hissèrent, à crier vers la mer qui nous rugissait en réponse.",
     "note": "Andreoli décrit cette dérive dans le noir, puis l’espoir qui renaît grâce aux provisions et aux livres, et l’arrivée sur l’île.",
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
   "texte": "La ballade amoureuse. Un naufragé suit un chant mystérieux et tombe amoureux.",
   "video": "K3D_ENwGXrI",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/edu-falaschi-tells-about-lease-of-life.html",
   "liens": [
    {
     "element": "fer",
     "statut": "g",
     "vers": "This music crept by me upon the waters,\nAllaying both their fury and my passion",
     "ref": "Ferdinand, acte 1, scène 2, v. 456-457",
     "trad": "Cette musique s’est glissée vers moi sur les eaux, apaisant leur fureur et ma peine.",
     "note": "Falaschi confirme l’histoire d’amour. Comme dans la chanson, le naufragé entend un chant mystérieux après l’orage. Dans la pièce, c’est Ariel, invisible, qui chante.",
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
   "texte": "Le morceau le moins littéral. L’eau y devient presque un personnage, tantôt furieuse, tantôt apaisée.",
   "video": "p0d358ConWA",
   "liens": [
    {
     "element": "mer",
     "statut": "a",
     "note": "Bittencourt, qui signe ces paroles, dit que l’eau est l’élément central de l’album : déchaînée, elle porte la colère ; calme, le pardon. La chanson oppose elle aussi la tourmente et le calme.",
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
   "texte": "Ariel s’adresse à son maître : obéissant, mais impatient d’être libre. C’est ici que les emprunts à la pièce sont les plus nets.",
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
   "texte": "Le ressentiment de Caliban et son complot raté contre Prospero.",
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
   "texte": "Caliban prend la parole et demande à être vu autrement que comme un monstre.",
   "video": "Jp6PymwZwWc",
   "commentaire": "https://angrafrancefrenchblog.blogspot.com/2010/08/rafael-bittencourt-tells-about-monster.html",
   "liens": [
    {
     "element": "cal",
     "statut": "g",
     "vers": "This island's mine, by Sycorax my mother,\nWhich thou takest from me.",
     "ref": "Caliban, acte 1, scène 2, v. 390-391",
     "trad": "Cette île est à moi, par Sycorax ma mère, et tu me la prends.",
     "note": "Bittencourt veut l’humaniser : il était là avant Prospero et pense pouvoir être le roi de l’île.",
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
   "texte": "Prospero face à lui-même, tiraillé entre la rage et la compassion.",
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
   "texte": "L’adieu. Prospero pardonne, abandonne sa magie et quitte l’île.",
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
     "note": "Le pardon est confirmé par Loureiro. De Melo (2025) et Faria (2016) relient le morceau à l’épilogue, où Prospero demande à son tour l’indulgence du public.",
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
     "note": "Bono voulait opposer ce dimanche sanglant à celui de Pâques, que catholiques et protestants célèbrent tous. Il doutait d’y être arrivé avec les paroles, mais pensait que la musique, elle, y parvenait.",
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
   "duree": "4:15",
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
   "texte": "Une chanson très douce au milieu d’un album de combat. Steve Wickham y joue du violon.",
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
   "texte": "Les Coconuts, les choristes de Kid Creole, étaient de passage à Dublin. U2 les a invitées en studio, avec le trompettiste du groupe.",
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
   "texte": "Le titre veut dire « se rendre ». On y entend encore les Coconuts dans les chœurs.",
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
   "texte": "Ici, la prison est une image. La chanson décrit une société dont les règles nous enferment dès la naissance.",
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
   "texte": "Une chanson écrite pour une cause précise : faire sortir un homme de prison.",
   "video": "Qx1og_HqyBk",
   "video_type": "piste",
   "liens": [
    {
     "element": "sinclair",
     "statut": "n",
     "note": "Lennon raconte l’affaire et réclame sa libération. Il l’a chantée au grand concert de soutien de décembre 1971.",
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
     "note": "Le titre est celui du roman de Crowley, où des magiciens se disputent un enfant à naître. Selon le magazine Metal Hammer, la chanson s’en inspire librement.",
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
   "texte": "Un homme fait des rêves si troublants qu’il craint de ne plus se réveiller. Steve Harris dit que lui-même fait des cauchemars quand il écrit un album.",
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
   "texte": "Le reste des paroles n’a pas de rapport avec la pièce. Mais le titre vient tout droit d’une des tirades les plus connues du théâtre.",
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
   "duree": "4:55",
   "bref": "Voir l’avenir, sauf sa mort",
   "texte": "La première chanson écrite pour l’album. Un voyant sent ses pouvoirs grandir et craint de ne plus les maîtriser. Il voit l’avenir, mais pas sa propre fin.",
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
   "texte": "Le titre est un proverbe anglais : « Seuls les bons meurent jeunes. » L’album se referme sur le court passage à la guitare acoustique qui l’avait ouvert.",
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
     "note": "Le livret de l’album dit que la chanson s’inspire de cette nouvelle. Peart a remplacé la MG par une Ferrari. Peart a cherché l’auteur en vain ; les deux hommes ne se sont rencontrés qu’en 2007.",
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
   "duree": "4:55",
   "bref": "Trois lettres en morse",
   "texte": "Un morceau sans paroles, composé par Geddy Lee et Neil Peart. Le groupe l’a pensé autour de l’aéroport, un lieu de départs, de retours et de retrouvailles.",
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
   "texte": "Un long morceau en deux parties, une pour chaque ville. Peart l’a écrit après s’être promené dans les deux.",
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
     "note": "Le morceau s’ouvre sur un extrait de « The Carousel Waltz », la valse de cette comédie musicale. Rodgers et Hammerstein sont crédités.",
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
     "note": "La chanson reprend aussi des mots de « Somewhere », la chanson d’amour de West Side Story, elle-même tirée de Roméo et Juliette.",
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
   "texte": "Une jeune femme file en patins à roulettes au milieu des voitures, la musique dans les oreilles. Le titre de l’album, « faire des films », vient de cette chanson.",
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
   "texte": "Une chanson lente, portée par le piano.",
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
   "texte": "Un rock rapide sur l’envie de tenir bon. Le groupe l’a souvent joué en concert.",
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
   "texte": "Le portrait ironique d’une troupe de cabaret gay, dans une boîte de nuit en Allemagne.",
   "video": "eJqAwJCsKA0",
   "video_type": "piste",
   "liens": [],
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
   "url": "https://en.wikipedia.org/wiki/40_(song)",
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
   "titre": "Hermeto Pascoal, le « sorcier » de la musique (Correio, 2025, en portugais)",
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
   "titre": "L’origine de l’expression « Fight the good fight » (Phrase Finder, en anglais)",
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
   "url": "https://fr.wikipedia.org/wiki/Marchand_de_sable",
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
  }
 },
 "auteurs": {
  "shakespeare": {
   "nom": "William Shakespeare",
   "info": "Dramaturge anglais · 1564-1616",
   "texte": "Ses pièces reviennent sans cesse dans la musique, parfois pour un album entier, parfois pour une seule phrase.",
   "liens": [
    {
     "titre": "William Shakespeare, Wikipédia",
     "url": "https://fr.wikipedia.org/wiki/William_Shakespeare",
     "note": "En français"
    },
    {
     "titre": "Œuvres complètes, Wikisource",
     "url": "https://fr.wikisource.org/wiki/%C5%92uvres_compl%C3%A8tes_de_Shakespeare/Hugo,_1865-1872",
     "note": "Texte complet en français, gratuit (traduction du 19e siècle)"
    }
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
   "lien": "reference-tempete","titre": "La Tempête","sous": "Shakespeare, vers 1611","texte": "La pièce derrière l’album Aqua d’Angra","art": "tempete"
  }
 ]
};
