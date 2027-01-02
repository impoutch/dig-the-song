// Images libres (Wikimedia Commons)
const IMAGES={
 "etapesdeuil": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Vincent_van_Gogh_-_Old_Man_in_Sorrow_%28On_the_Threshold_of_Eternity%29.jpg/960px-Vincent_van_Gogh_-_Old_Man_in_Sorrow_%28On_the_Threshold_of_Eternity%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Old_Man_in_Sorrow_(On_the_Threshold_of_Eternity).jpg",
  "leg": "Un vieil homme triste, peint en 1890",
  "par": "Vincent van Gogh",
  "lic": "domaine public",
  "licurl": ""
 },
 "bootson": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/A_Dash_for_the_Timber_by_Frederic_Remington.jpg/960px-A_Dash_for_the_Timber_by_Frederic_Remington.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:A_Dash_for_the_Timber_by_Frederic_Remington.jpg",
  "leg": "Des cow-boys en plein combat, peints en 1889",
  "par": "Frederic Remington",
  "lic": "domaine public",
  "licurl": ""
 },
 "arbreconnaissance": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Lucas_Cranach_d.%C3%84._-_Adam_und_Eva_(Courtauld_Institute_of_Art).jpg/960px-Lucas_Cranach_d.%C3%84._-_Adam_und_Eva_(Courtauld_Institute_of_Art).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Lucas_Cranach_d.Ä._-_Adam_und_Eva_(Courtauld_Institute_of_Art).jpg",
  "leg": "Adam et Ève sous l’arbre, tableau de 1526",
  "par": "Lucas Cranach l’Ancien",
  "lic": "domaine public",
  "licurl": ""
 },
 "pachelbel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Pachelbel%27s_Canon_-_Mus.MS_16481-8_Page_1.jpg/960px-Pachelbel%27s_Canon_-_Mus.MS_16481-8_Page_1.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Pachelbel's_Canon_-_Mus.MS_16481-8_Page_1.jpg",
  "leg": "La première page d’une copie ancienne du Canon",
  "par": "Copiste inconnu, Bibliothèque d’État de Berlin",
  "lic": "domaine public",
  "licurl": ""
 },
 "paysimaginaire": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Peter_pan_1911_pipes.jpg/960px-Peter_pan_1911_pipes.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Peter_pan_1911_pipes.jpg",
  "leg": "Peter Pan sur son île, le « Never Never Land », dessin du roman de 1911",
  "par": "Francis Donkin Bedford",
  "lic": "domaine public",
  "licurl": ""
 },
 "nefdesfous": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Jheronimus_Bosch_011.jpg/960px-Jheronimus_Bosch_011.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Jheronimus_Bosch_011.jpg",
  "leg": "La Nef des fous, tableau de Jérôme Bosch, vers 1500",
  "par": "Jérôme Bosch",
  "lic": "domaine public",
  "licurl": ""
 },
 "alice": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/Alice_par_John_Tenniel_25.png",
  "page": "https://commons.wikimedia.org/wiki/File:Alice_par_John_Tenniel_25.png",
  "leg": "Alice et le thé chez les fous, dessin de 1865",
  "par": "John Tenniel",
  "lic": "domaine public",
  "licurl": ""
 },
 "diablebeffroi": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Poe_the_devil_in_the_belfry.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:Poe_the_devil_in_the_belfry.JPG",
  "leg": "Le diable attaque le gardien du beffroi, gravure pour la nouvelle",
  "par": "Wogel",
  "lic": "domaine public",
  "licurl": ""
 },
 "terrepromise": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Carl_Ludwig_Kuhbeil_-_Gott_zeigt_Moses_das_gelobte_Land_(1818).jpg/960px-Carl_Ludwig_Kuhbeil_-_Gott_zeigt_Moses_das_gelobte_Land_(1818).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Carl_Ludwig_Kuhbeil_-_Gott_zeigt_Moses_das_gelobte_Land_(1818).jpg",
  "leg": "Dieu montre la Terre promise à Moïse, tableau de 1818",
  "par": "Carl Ludwig Kuhbeil",
  "lic": "domaine public",
  "licurl": ""
 },
 "babylone": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Processional_Way,_Babylon_-_Google_Art_Project.jpg/960px-Processional_Way,_Babylon_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Processional_Way,_Babylon_-_Google_Art_Project.jpg",
  "leg": "Un lion en briques colorées, sur la grande voie de Babylone",
  "par": "Artiste inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "souffledivin": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/L%27Inspiration_du_po%C3%A8te_-_circa_1629_-_Nicolas_Poussin_-_Louvre_-_RF_1774.jpg/960px-L%27Inspiration_du_po%C3%A8te_-_circa_1629_-_Nicolas_Poussin_-_Louvre_-_RF_1774.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:L'Inspiration_du_poète_-_circa_1629_-_Nicolas_Poussin_-_Louvre_-_RF_1774.jpg",
  "leg": "L’Inspiration du poète, tableau peint vers 1629",
  "par": "Nicolas Poussin",
  "lic": "domaine public",
  "licurl": ""
 },
 "frankenstein": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Frontispiece_to_Frankenstein_1831.jpg/960px-Frontispiece_to_Frankenstein_1831.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Frontispiece_to_Frankenstein_1831.jpg",
  "leg": "Le savant s’enfuit devant sa créature, gravure de l’édition de 1831",
  "par": "Theodor von Holst",
  "lic": "domaine public",
  "licurl": ""
 },
 "damejustice": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Gerechtigkeit-1537.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gerechtigkeit-1537.jpg",
  "leg": "La Justice, avec sa balance et son épée, tableau de 1537",
  "par": "Lucas Cranach l’Ancien",
  "lic": "domaine public",
  "licurl": ""
 },
 "acedie": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Jheronimus_Bosch_Table_of_the_Mortal_Sins_(Accidia).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Jheronimus_Bosch_Table_of_the_Mortal_Sins_(Accidia).jpg",
  "leg": "L’acédie, dans un tableau sur les sept péchés capitaux",
  "par": "Attribué à Jérôme Bosch",
  "lic": "domaine public",
  "licurl": ""
 },
 "temperance": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Piero_del_Pollaiolo_-_Temperance_-_Uffizi.jpeg/960px-Piero_del_Pollaiolo_-_Temperance_-_Uffizi.jpeg",
  "page": "https://commons.wikimedia.org/wiki/File:Piero_del_Pollaiolo_-_Temperance_-_Uffizi.jpeg",
  "leg": "La Tempérance verse un liquide d’un vase à l’autre, tableau du 15e siècle",
  "par": "Piero del Pollaiuolo",
  "lic": "domaine public",
  "licurl": ""
 },
 "kybalion": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Hermes_Trismegistus_Sienna_Cathedral_Mosaic.jpg/960px-Hermes_Trismegistus_Sienna_Cathedral_Mosaic.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Hermes_Trismegistus_Sienna_Cathedral_Mosaic.jpg",
  "leg": "Hermès Trismégiste, le sage légendaire dont le livre se réclame, au sol de la cathédrale de Sienne",
  "par": "Giovanni di Stefano",
  "lic": "domaine public",
  "licurl": ""
 },
 "arcadie": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Nicolas_Poussin_-_Et_in_Arcadia_ego_(deuxi%C3%A8me_version).jpg/960px-Nicolas_Poussin_-_Et_in_Arcadia_ego_(deuxi%C3%A8me_version).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Nicolas_Poussin_-_Et_in_Arcadia_ego_(deuxième_version).jpg",
  "leg": "Les Bergers d’Arcadie, tableau du 17e siècle",
  "par": "Nicolas Poussin",
  "lic": "domaine public",
  "licurl": ""
 },
 "acheron": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Crossing_the_River_Styx.jpg/960px-Crossing_the_River_Styx.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Crossing_the_River_Styx.jpg",
  "leg": "Charon et sa barque sur le fleuve des morts, tableau du 16e siècle",
  "par": "Joachim Patinir",
  "lic": "domaine public",
  "licurl": ""
 },
 "ecailles": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Saint_Paul_Ananias_Sight_Restored.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Saint_Paul_Ananias_Sight_Restored.jpg",
  "leg": "Ananie rend la vue à Saul, tableau du 17e siècle",
  "par": "Pierre de Cortone",
  "lic": "domaine public",
  "licurl": ""
 },
 "kublakhan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/YuanEmperorAlbumKhubilaiPortrait.jpg/960px-YuanEmperorAlbumKhubilaiPortrait.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumKhubilaiPortrait.jpg",
  "leg": "Kubilaï Khan, l’empereur qui a inspiré le poème, portrait du 13e siècle",
  "par": "Araniko",
  "lic": "domaine public",
  "licurl": ""
 },
 "venus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Sandro_Botticelli_046.jpg/960px-Sandro_Botticelli_046.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_046.jpg",
  "leg": "La Naissance de Vénus, tableau du 15e siècle",
  "par": "Sandro Botticelli",
  "lic": "domaine public",
  "licurl": ""
 },
 "jerusalem": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/David_Roberts_-_Jerusalem_from_the_Mount_of_Olives_-_1927.124_-_Cleveland_Museum_of_Art.jpg/960px-David_Roberts_-_Jerusalem_from_the_Mount_of_Olives_-_1927.124_-_Cleveland_Museum_of_Art.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:David_Roberts_-_Jerusalem_from_the_Mount_of_Olives_-_1927.124_-_Cleveland_Museum_of_Art.jpg",
  "leg": "Jérusalem vue du mont des Oliviers, au 19e siècle",
  "par": "David Roberts",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "tourbabel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project_-_edited.jpg/960px-Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project_-_edited.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project_-_edited.jpg",
  "leg": "La tour de Babel, tableau de 1563",
  "par": "Pieter Bruegel l’Ancien",
  "lic": "domaine public",
  "licurl": ""
 },
 "fantasmagorie": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/M%C3%A9moires_r%C3%A9cr%C3%A9atifs%2C_scientifiques_et_anecdotiques_du_physicien-a%C3%A9ronaute_E.G._Robertson_%28vol._1_frontispiece%29.jpg/960px-M%C3%A9moires_r%C3%A9cr%C3%A9atifs%2C_scientifiques_et_anecdotiques_du_physicien-a%C3%A9ronaute_E.G._Robertson_%28vol._1_frontispiece%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Mémoires_récréatifs,_scientifiques_et_anecdotiques_du_physicien-aéronaute_E.G._Robertson_(vol._1_frontispiece).jpg",
  "leg": "Des spectateurs effrayés par des apparitions, gravure du 19e siècle",
  "par": "Lejeune, d’après Robertson",
  "lic": "domaine public",
  "licurl": ""
 },
 "workhouse": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Sir_Hubert_von_Herkomer_-_Eventide-_A_Scene_at_the_Westminster_Union_-_Google_Art_Project.jpg/960px-Sir_Hubert_von_Herkomer_-_Eventide-_A_Scene_at_the_Westminster_Union_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Sir_Hubert_von_Herkomer_-_Eventide-_A_Scene_at_the_Westminster_Union_-_Google_Art_Project.jpg",
  "leg": "Des femmes âgées dans une maison de pauvres de Londres, tableau de 1878",
  "par": "Hubert von Herkomer",
  "lic": "domaine public",
  "licurl": ""
 },
 "julesverne": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Vingtmillelieue00vern_orig_0107_1.jpg/960px-Vingtmillelieue00vern_orig_0107_1.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Vingtmillelieue00vern_orig_0107_1.jpg",
  "leg": "Sur le pont du Nautilus, gravure pour Vingt mille lieues sous les mers",
  "par": "Alphonse de Neuville et Henri Hildibrand",
  "lic": "domaine public",
  "licurl": ""
 },
 "tableemeraude": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Emerald_tablet.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Emerald_tablet.jpg",
  "leg": "Le texte imaginé sur un immense rocher, gravure du 17e siècle",
  "par": "Livre de Heinrich Khunrath, graveur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "oiseaux": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Terracotta_amphoriskos_(flask)_in_the_form_of_a_bird-man_MET_DT4377.jpg/960px-Terracotta_amphoriskos_(flask)_in_the_form_of_a_bird-man_MET_DT4377.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Terracotta_amphoriskos_(flask)_in_the_form_of_a_bird-man_MET_DT4377.jpg",
  "leg": "Un flacon grec en forme d’homme-oiseau, fin du 5e siècle avant J.-C.",
  "par": "Metropolitan Museum of Art",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "sleepyhollow": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/John_Quidor_-_The_Headless_Horseman_Pursuing_Ichabod_Crane_-_Google_Art_Project.jpg/960px-John_Quidor_-_The_Headless_Horseman_Pursuing_Ichabod_Crane_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:John_Quidor_-_The_Headless_Horseman_Pursuing_Ichabod_Crane_-_Google_Art_Project.jpg",
  "leg": "Le cavalier sans tête poursuit le maître d’école, tableau de 1858",
  "par": "John Quidor",
  "lic": "domaine public",
  "licurl": ""
 },
 "grimm": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Alte_Nationalgalerie-Jerichau-Baumann-Gebr%C3%BCder_Grimm_DSC8174.jpg/960px-Alte_Nationalgalerie-Jerichau-Baumann-Gebr%C3%BCder_Grimm_DSC8174.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Alte_Nationalgalerie-Jerichau-Baumann-Gebrüder_Grimm_DSC8174.jpg",
  "leg": "Wilhelm et Jacob Grimm, tableau de 1855",
  "par": "Elisabeth Jerichau-Baumann",
  "lic": "domaine public",
  "licurl": ""
 },
 "zeitgeist": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/1831_Schlesinger_Philosoph_Georg_Friedrich_Wilhelm_Hegel_anagoria.JPG/960px-1831_Schlesinger_Philosoph_Georg_Friedrich_Wilhelm_Hegel_anagoria.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:1831_Schlesinger_Philosoph_Georg_Friedrich_Wilhelm_Hegel_anagoria.JPG",
  "leg": "Le philosophe Hegel, tableau de 1831",
  "par": "Jakob Schlesinger",
  "lic": "domaine public",
  "licurl": ""
 },
 "hawking": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Hubble_ultra_deep_field.jpg/960px-Hubble_ultra_deep_field.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Hubble_ultra_deep_field.jpg",
  "leg": "Des milliers de galaxies, photographiées par le télescope Hubble",
  "par": "NASA et ESA",
  "lic": "domaine public",
  "licurl": ""
 },
 "bouledecristal": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/John_William_Waterhouse_-_The_Crystal_Ball.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:John_William_Waterhouse_-_The_Crystal_Ball.JPG",
  "leg": "La Boule de cristal, tableau de 1902",
  "par": "John William Waterhouse",
  "lic": "domaine public",
  "licurl": ""
 },
 "passion": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Valenciennes-stage-bnf-ms-fr-12536-f1v-2.jpg/960px-Valenciennes-stage-bnf-ms-fr-12536-f1v-2.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Valenciennes-stage-bnf-ms-fr-12536-f1v-2.jpg",
  "leg": "La scène d’un mystère de la Passion à Valenciennes, du paradis à l’enfer, 16e siècle",
  "par": "Hubert Cailleau",
  "lic": "domaine public",
  "licurl": ""
 },
 "feuxfollets": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Will-o-the-wisp_and_snake_by_Hermann_Hendrich_1823.jpg/960px-Will-o-the-wisp_and_snake_by_Hermann_Hendrich_1823.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Will-o-the-wisp_and_snake_by_Hermann_Hendrich_1823.jpg",
  "leg": "Des feux follets près d’un cimetière, tableau",
  "par": "Hermann Hendrich",
  "lic": "domaine public",
  "licurl": ""
 },
 "opposes": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Nicholas_of_Cusa.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Nicholas_of_Cusa.jpg",
  "leg": "Nicolas de Cues, détail d’un tableau du 15e siècle",
  "par": "Maître de la Vie de Marie",
  "lic": "domaine public",
  "licurl": ""
 },
 "dracon": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Draco_engraving_from_1833_%28cropped%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Draco_engraving_from_1833_(cropped).jpg",
  "leg": "Dracon, gravure de 1833",
  "par": "Livre de Max Karl Baldamus",
  "lic": "domaine public",
  "licurl": ""
 },
 "rockofages": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Rock_of_Ages%2C_Burrington_Combe_-_geograph.org.uk_-_6961650.jpg/960px-Rock_of_Ages%2C_Burrington_Combe_-_geograph.org.uk_-_6961650.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Rock_of_Ages,_Burrington_Combe_-_geograph.org.uk_-_6961650.jpg",
  "leg": "Les rochers de Burrington Combe, en Angleterre, où la légende place l’histoire",
  "par": "Kevin Pearson",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "anciendesjours": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Europe_a_Prophecy_copy_K_plate_01.jpg/960px-Europe_a_Prophecy_copy_K_plate_01.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Europe_a_Prophecy_copy_K_plate_01.jpg",
  "leg": "L’Ancien des jours mesure le monde, gravure peinte",
  "par": "William Blake",
  "lic": "domaine public",
  "licurl": ""
 },
 "vampires": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Burne-Jones-le-Vampire.jpg/960px-Burne-Jones-le-Vampire.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Burne-Jones-le-Vampire.jpg",
  "leg": "Le Vampire, tableau de 1897",
  "par": "Philip Burne-Jones",
  "lic": "domaine public",
  "licurl": ""
 },
 "sacrecoeur": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/SacredHeartBatoni.jpg/960px-SacredHeartBatoni.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:SacredHeartBatoni.jpg",
  "leg": "Jésus montre son cœur, tableau du 18e siècle",
  "par": "Pompeo Batoni",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "eurovision": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Globen_aug_1988.jpg/960px-Globen_aug_1988.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Globen_aug_1988.jpg",
  "leg": "La grande salle ronde de Stockholm où a eu lieu l’édition 2016, photographiée en 1988",
  "par": "Holger Ellgaard",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "orarcenciel": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/5/58/Leprechaun_engraving_1900.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Leprechaun_engraving_1900.jpg",
  "leg": "Un leprechaun et ses pièces d’or, gravure de 1900",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "rubicon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Gustave_Boulanger%2C_Jules-C%C3%A9sar_arriv%C3%A9_au_Rubicon%2C_1854%2C_Mus%C3%A9e_Picardie.jpg/960px-Gustave_Boulanger%2C_Jules-C%C3%A9sar_arriv%C3%A9_au_Rubicon%2C_1854%2C_Mus%C3%A9e_Picardie.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gustave_Boulanger,_Jules-César_arrivé_au_Rubicon,_1854,_Musée_Picardie.jpg",
  "leg": "Jules César arrive au Rubicon, tableau de 1854",
  "par": "Gustave Boulanger",
  "lic": "domaine public",
  "licurl": ""
 },
 "chevaltroie": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/The_Procession_of_the_Trojan_Horse_in_Troy_by_Giovanni_Domenico_Tiepolo_(cropped).jpg/960px-The_Procession_of_the_Trojan_Horse_in_Troy_by_Giovanni_Domenico_Tiepolo_(cropped).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Procession_of_the_Trojan_Horse_in_Troy_by_Giovanni_Domenico_Tiepolo_(cropped).jpg",
  "leg": "Les Troyens tirent le cheval dans leur ville, tableau du 18e siècle",
  "par": "Giovanni Domenico Tiepolo",
  "lic": "domaine public",
  "licurl": ""
 },
 "morphee": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Waterhouse-sleep_and_his_half-brother_death-1874.jpg/960px-Waterhouse-sleep_and_his_half-brother_death-1874.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Waterhouse-sleep_and_his_half-brother_death-1874.jpg",
  "leg": "Le Sommeil, père de Morphée, à côté de la Mort, tableau de 1874",
  "par": "John William Waterhouse",
  "lic": "domaine public",
  "licurl": ""
 },
 "grimshaw": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/John_Atkinson_Grimshaw_-_A_Wet_Moon%2C_Putney_Road_(1886).jpg/960px-John_Atkinson_Grimshaw_-_A_Wet_Moon%2C_Putney_Road_(1886).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:John_Atkinson_Grimshaw_-_A_Wet_Moon,_Putney_Road_(1886).jpg",
  "leg": "Une rue de Londres au clair de lune, tableau de 1886",
  "par": "John Atkinson Grimshaw",
  "lic": "domaine public",
  "licurl": ""
 },
 "montsegur": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Ch%C3%A2teau_de_Monts%C3%A9gur_depuis_le_Taulat.jpg/960px-Ch%C3%A2teau_de_Monts%C3%A9gur_depuis_le_Taulat.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Château_de_Montségur_depuis_le_Taulat.jpg",
  "leg": "Les ruines du château, en haut de leur montagne",
  "par": "Lucas Destrem",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "ecrituremur": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Rembrandt-Belsazar.jpg/960px-Rembrandt-Belsazar.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Rembrandt-Belsazar.jpg",
  "leg": "Le roi découvre les mots sur le mur, tableau du 17e siècle",
  "par": "Rembrandt",
  "lic": "domaine public",
  "licurl": ""
 },
 "granddieupan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/The_Great_God_Pan_Title_Page.jpg/960px-The_Great_God_Pan_Title_Page.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Great_God_Pan_Title_Page.jpg",
  "leg": "La page de titre du livre, 1894",
  "par": "Aubrey Beardsley",
  "lic": "domaine public",
  "licurl": ""
 },
 "ventsaules": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Wind_in_the_Willows_-_Front_cover.jpg/960px-Wind_in_the_Willows_-_Front_cover.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Wind_in_the_Willows_-_Front_cover.jpg",
  "leg": "La couverture d’une ancienne édition du roman",
  "par": "Paul Bransom",
  "lic": "domaine public",
  "licurl": ""
 },
 "lunesang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Total_Lunar_Eclipse_2026_%E2%80%93_New_Orleans_(MAF_20260303_LunarEclipse_03).jpg/960px-Total_Lunar_Eclipse_2026_%E2%80%93_New_Orleans_(MAF_20260303_LunarEclipse_03).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Total_Lunar_Eclipse_2026_–_New_Orleans_(MAF_20260303_LunarEclipse_03).jpg",
  "leg": "Éclipse de Lune du 3 mars 2026",
  "par": "NASA, Michael DeMocker",
  "lic": "domaine public",
  "licurl": ""
 },
 "parlerlangues": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/El_Greco_006.jpg/960px-El_Greco_006.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:El_Greco_006.jpg",
  "leg": "La Pentecôte : les apôtres se mettent à parler d’autres langues, tableau vers 1600",
  "par": "Le Greco",
  "lic": "domaine public",
  "licurl": ""
 },
 "inmostlight": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/The_Great_God_Pan_Title_Page.jpg/960px-The_Great_God_Pan_Title_Page.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Great_God_Pan_Title_Page.jpg",
  "leg": "La page de titre du livre, 1894",
  "par": "Aubrey Beardsley",
  "lic": "domaine public",
  "licurl": ""
 },
 "fleurdelune": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Ipomoea_alba_Alhambra_Spain.jpg/960px-Ipomoea_alba_Alhambra_Spain.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Ipomoea_alba_Alhambra_Spain.jpg",
  "leg": "Une fleur de lune ouverte",
  "par": "Jebulon",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "chantdenoel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Ghost_of_Christmas_Present_John_Leech_1843.jpg/960px-Ghost_of_Christmas_Present_John_Leech_1843.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Ghost_of_Christmas_Present_John_Leech_1843.jpg",
  "leg": "Scrooge devant l’esprit du Noël présent, dessin de 1843",
  "par": "John Leech",
  "lic": "domaine public",
  "licurl": ""
 },
 "cabinetcuriosites": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Domenico_Remps_-_Cabinet_of_Curiosities.jpg/960px-Domenico_Remps_-_Cabinet_of_Curiosities.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Domenico_Remps_-_Cabinet_of_Curiosities.jpg",
  "leg": "Un cabinet de curiosités, tableau du 17e siècle",
  "par": "Domenico Remps",
  "lic": "domaine public",
  "licurl": ""
 },
 "alcyone": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Common_Kingfisher_perching_(Alcedo_atthis).jpg/960px-Common_Kingfisher_perching_(Alcedo_atthis).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Common_Kingfisher_perching_(Alcedo_atthis).jpg",
  "leg": "Un martin-pêcheur, l’oiseau du mythe",
  "par": "Roland Riedel",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "snark": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Lewis_Carroll_-_Henry_Holiday_-_Hunting_of_the_Snark_-_Plate_8.jpg/960px-Lewis_Carroll_-_Henry_Holiday_-_Hunting_of_the_Snark_-_Plate_8.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Lewis_Carroll_-_Henry_Holiday_-_Hunting_of_the_Snark_-_Plate_8.jpg",
  "leg": "Le Snark en avocat, de dos, dans un rêve. Dessin de 1876",
  "par": "Henry Holiday",
  "lic": "domaine public",
  "licurl": ""
 },
 "arabesque": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Detail_arabesque_Alhambra_Granada_Spain.jpg/960px-Detail_arabesque_Alhambra_Granada_Spain.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Detail_arabesque_Alhambra_Granada_Spain.jpg",
  "leg": "Un mur de l’Alhambra, à Grenade, en Espagne",
  "par": "Jebulon",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "carminaburana": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Carmina_Burana_Wheel_of_Fortune_(detail).jpg/960px-Carmina_Burana_Wheel_of_Fortune_(detail).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Carmina_Burana_Wheel_of_Fortune_(detail).jpg",
  "leg": "La roue de la Fortune, dans le manuscrit du Moyen Âge",
  "par": "Inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "charfeu": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Elijah_Taken_Up_in_a_Chariot_of_Fire_E11219.jpg/960px-Elijah_Taken_Up_in_a_Chariot_of_Fire_E11219.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Elijah_Taken_Up_in_a_Chariot_of_Fire_E11219.jpg",
  "leg": "Élie emporté au ciel devant Élisée, tableau du 18e siècle",
  "par": "Giuseppe Angeli",
  "lic": "domaine public",
  "licurl": ""
 },
 "icidragons": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Lenox_Globe.png/960px-Lenox_Globe.png",
  "page": "https://commons.wikimedia.org/wiki/File:Lenox_Globe.png",
  "leg": "Le globe de Hunt-Lenox, vers 1508",
  "par": "New York Public Library",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "abime": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Nietzsche1882.jpg/960px-Nietzsche1882.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Nietzsche1882.jpg",
  "leg": "Friedrich Nietzsche en 1882",
  "par": "Gustav-Adolf Schultze",
  "lic": "domaine public",
  "licurl": ""
 },
 "kraken": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Histoire_naturelle%2C_g%C3%A9n%C3%A9rale_et_particuli%C3%A8re_des_mollusques_(6261008252).jpg/960px-Histoire_naturelle%2C_g%C3%A9n%C3%A9rale_et_particuli%C3%A8re_des_mollusques_(6261008252).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Histoire_naturelle,_générale_et_particulière_des_mollusques_(6261008252).jpg",
  "leg": "Un poulpe géant attaque un bateau, gravure du début du 19e siècle",
  "par": "Pierre Denys de Montfort",
  "lic": "domaine public",
  "licurl": ""
 },
 "cornouailles": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Bedruthan_Steps_Cornwall_by_Kernow_Skies.jpg/960px-Bedruthan_Steps_Cornwall_by_Kernow_Skies.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Bedruthan_Steps_Cornwall_by_Kernow_Skies.jpg",
  "leg": "La côte à Bedruthan Steps, en Cornouailles",
  "par": "Kernow Skies",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "champselysees": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/8c/The-waters-of-lethe-by-the-plains-of-elysium-1880.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The-waters-of-lethe-by-the-plains-of-elysium-1880.jpg",
  "leg": "Des âmes au bord du fleuve Léthé, près des Champs Élysées, tableau de 1880",
  "par": "John Roddam Spencer Stanhope",
  "lic": "domaine public",
  "licurl": ""
 },
 "dernierrivage": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Castle_Romeo.jpg/960px-Castle_Romeo.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Castle_Romeo.jpg",
  "leg": "Un essai de bombe nucléaire américaine en 1954",
  "par": "Département de l’Énergie des États-Unis",
  "lic": "domaine public",
  "licurl": ""
 },
 "timemusical": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Dominion_Theatre_(4422983693).jpg/960px-Dominion_Theatre_(4422983693).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Dominion_Theatre_(4422983693).jpg",
  "leg": "Le Dominion Theatre de Londres, où le spectacle a été joué",
  "par": "Mario Sánchez Prada",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "johnmoore": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/P355_BURIAL_OF_SIR_JOHN_MOORE_AFTER_THE_BATTLE_OF_CORUNNA-1809.jpg/960px-P355_BURIAL_OF_SIR_JOHN_MOORE_AFTER_THE_BATTLE_OF_CORUNNA-1809.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:P355_BURIAL_OF_SIR_JOHN_MOORE_AFTER_THE_BATTLE_OF_CORUNNA-1809.jpg",
  "leg": "L’enterrement du général, dans un livre du 19e siècle",
  "par": "John Cassell",
  "lic": "domaine public",
  "licurl": ""
 },
 "malouines": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/The_Falklands_War_Memorial_-_geograph.org.uk_-_4100072.jpg/960px-The_Falklands_War_Memorial_-_geograph.org.uk_-_4100072.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Falklands_War_Memorial_-_geograph.org.uk_-_4100072.jpg",
  "leg": "Un monument aux marins britanniques morts pendant cette guerre",
  "par": "Steve Daniels",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "mistmountains": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Louis_Bosworth_Hurt_(1856-1929)_-_In_Glencoe%2C_Lifting_Mist_-_BORGM_2001.33_-_Russell-Cotes_Art_Gallery_%5E_Museum.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Louis_Bosworth_Hurt_(1856-1929)_-_In_Glencoe,_Lifting_Mist_-_BORGM_2001.33_-_Russell-Cotes_Art_Gallery_^_Museum.jpg",
  "leg": "La brume se lève sur la vallée de Glencoe, en Écosse",
  "par": "Louis Bosworth Hurt",
  "lic": "domaine public",
  "licurl": ""
 },
 "bowery": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Bowery_Bar_(13499507854).jpg/960px-Bowery_Bar_(13499507854).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Bowery_Bar_(13499507854).jpg",
  "leg": "Un bar du Bowery, la nuit, de nos jours",
  "par": "Eden, Janine and Jim",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "everly": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Everly_Brothers_1965.jpg/960px-Everly_Brothers_1965.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Everly_Brothers_1965.jpg",
  "leg": "Les deux frères sur scène, en 1965",
  "par": "Eric Koch, Anefo",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "whatdisay": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Ray_Charles_classic_piano_pose.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Ray_Charles_classic_piano_pose.jpg",
  "leg": "Ray Charles au piano",
  "par": "Maurice Seymour",
  "lic": "domaine public",
  "licurl": ""
 },
 "bebopalula": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Genevincent015e.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Genevincent015e.jpg",
  "leg": "Gene Vincent",
  "par": "Roland Godefroy",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "macktheknife": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Dreigroschenoper_Theaterzettel_1928_Seite_1.jpg/960px-Dreigroschenoper_Theaterzettel_1928_Seite_1.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Dreigroschenoper_Theaterzettel_1928_Seite_1.jpg",
  "leg": "Le programme de la pièce, à Berlin, en 1928",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "judas": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Giotto_-_Scrovegni_-_-31-_-_Kiss_of_Judas.jpg/960px-Giotto_-_Scrovegni_-_-31-_-_Kiss_of_Judas.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Giotto_-_Scrovegni_-_-31-_-_Kiss_of_Judas.jpg",
  "leg": "Judas embrasse Jésus, peinture de Giotto",
  "par": "Giotto",
  "lic": "domaine public",
  "licurl": ""
 },
 "telegraphroad": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Telegraph_Road_near_Mixing_Bowl.jpg/960px-Telegraph_Road_near_Mixing_Bowl.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Telegraph_Road_near_Mixing_Bowl.jpg",
  "leg": "Telegraph Road aujourd’hui, près de Detroit",
  "par": "Doug Kerr",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "chandler": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Raymond_Chandler_(Lady_in_the_Lake_portrait%2C_1943).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Raymond_Chandler_(Lady_in_the_Lake_portrait,_1943).jpg",
  "leg": "Raymond Chandler, en 1943",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "speakerscorner": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Orator_at_Speakers_Corner%2C_London%2C_with_crowd%2C_1974.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Orator_at_Speakers_Corner,_London,_with_crowd,_1974.jpg",
  "leg": "Un orateur et son public, en 1974",
  "par": "GeorgeLouis",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "deptford": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/05/Crossfield_Estate%2C_Deptford_-_geograph.org.uk_-_2393939.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Crossfield_Estate,_Deptford_-_geograph.org.uk_-_2393939.jpg",
  "leg": "Le quartier de Crossfields, à Deptford",
  "par": "Derek Harper",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "septpeches": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Hieronymus_Bosch-_The_Seven_Deadly_Sins_(detail).jpg/960px-Hieronymus_Bosch-_The_Seven_Deadly_Sins_(detail).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Hieronymus_Bosch-_The_Seven_Deadly_Sins_(detail).jpg",
  "leg": "Les sept péchés, peints autour du Christ",
  "par": "Jérôme Bosch ou un élève",
  "lic": "domaine public",
  "licurl": ""
 },
 "tinpanalley": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Tin_Pan_Alley_Aug_2025_09.jpg/960px-Tin_Pan_Alley_Aug_2025_09.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Tin_Pan_Alley_Aug_2025_09.jpg",
  "leg": "Les immeubles de Tin Pan Alley, de nos jours",
  "par": "Epicgenius",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "hamsun": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/1495._Knut_Hamsun_-_no-nb_digifoto_20150126_00002_bldsa_HA0239_(cropped).jpg/960px-1495._Knut_Hamsun_-_no-nb_digifoto_20150126_00002_bldsa_HA0239_(cropped).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:1495._Knut_Hamsun_-_no-nb_digifoto_20150126_00002_bldsa_HA0239_(cropped).jpg",
  "leg": "L’écrivain Knut Hamsun",
  "par": "Anders Beer Wilse",
  "lic": "domaine public",
  "licurl": ""
 },
 "rulebritannia": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Britannia_Rules_the_Waves_%E2%80%93_Nicholas_Habbe%2C_1876.jpg/960px-Britannia_Rules_the_Waves_%E2%80%93_Nicholas_Habbe%2C_1876.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Britannia_Rules_the_Waves_–_Nicholas_Habbe,_1876.jpg",
  "leg": "Britannia, qui représente le Royaume-Uni, règne sur les mers",
  "par": "Nicolai Habbe",
  "lic": "domaine public",
  "licurl": ""
 },
 "elvis": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Elvis_Presley_promoting_Jailhouse_Rock.jpg/960px-Elvis_Presley_promoting_Jailhouse_Rock.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Elvis_Presley_promoting_Jailhouse_Rock.jpg",
  "leg": "Elvis Presley, en 1957",
  "par": "Metro-Goldwyn-Mayer",
  "lic": "domaine public",
  "licurl": ""
 },
 "nouvelleorleans": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Toulouse_at_Dauphine_Street%2C_French_Quarter%2C_New_Orleans%2C_March_2020.jpg/960px-Toulouse_at_Dauphine_Street%2C_French_Quarter%2C_New_Orleans%2C_March_2020.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Toulouse_at_Dauphine_Street,_French_Quarter,_New_Orleans,_March_2020.jpg",
  "leg": "Le coin des rues Toulouse et Dauphine, celui de la chanson",
  "par": "Infrogmation of New Orleans",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "louisville": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/The_Big_Bat_at_the_Louisville_Slugger_Museum%2C_Louisville%2C_Kentucky_(97660770).jpg/960px-The_Big_Bat_at_the_Louisville_Slugger_Museum%2C_Louisville%2C_Kentucky_(97660770).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Big_Bat_at_the_Louisville_Slugger_Museum,_Louisville,_Kentucky_(97660770).jpg",
  "leg": "La batte géante du musée, à Louisville",
  "par": "Ken Lund",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "blakejerusalem": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Milton_preface.jpg/960px-Milton_preface.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Milton_preface.jpg",
  "leg": "La page du poème, gravée par William Blake",
  "par": "William Blake",
  "lic": "domaine public",
  "licurl": ""
 },
 "dogleap": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Dog_Leap_Stairs%2C_Newcastle_-_geograph.org.uk_-_7189205.jpg/960px-Dog_Leap_Stairs%2C_Newcastle_-_geograph.org.uk_-_7189205.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Dog_Leap_Stairs,_Newcastle_-_geograph.org.uk_-_7189205.jpg",
  "leg": "Dog Leap Stairs, à Newcastle",
  "par": "habiloid",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "tyne": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/High_Level_Bridge_at_night.jpg/960px-High_Level_Bridge_at_night.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:High_Level_Bridge_at_night.jpg",
  "leg": "La Tyne et le High Level Bridge, la nuit",
  "par": "Poliphilo",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "dixieland": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Original_Dixieland_Jass_Band_-_A_Brass_Band_Gone_Crazy_1917.jpg/960px-Original_Dixieland_Jass_Band_-_A_Brass_Band_Gone_Crazy_1917.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Original_Dixieland_Jass_Band_-_A_Brass_Band_Gone_Crazy_1917.jpg",
  "leg": "Publicité de 1917 pour l’Original Dixieland Jass Band",
  "par": "Victor Talking Machine Company",
  "lic": "domaine public",
  "licurl": ""
 },
 "angelucci": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/A._Angelucci%2C_Soho%2C_W1.jpg/960px-A._Angelucci%2C_Soho%2C_W1.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:A._Angelucci,_Soho,_W1.jpg",
  "leg": "La boutique Angelucci, à Soho",
  "par": "Ewan Munro",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "shaftesbury": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/London%2C_Shaftesbury_Avenue%2C_2016_(27252339290).jpg/960px-London%2C_Shaftesbury_Avenue%2C_2016_(27252339290).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:London,_Shaftesbury_Avenue,_2016_(27252339290).jpg",
  "leg": "Shaftesbury Avenue, en 2016",
  "par": "Christian Scheja",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "trafalgarlions": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Landseer_Lion_and_Nelson%27s_Column.jpg/960px-Landseer_Lion_and_Nelson%27s_Column.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Landseer_Lion_and_Nelson's_Column.jpg",
  "leg": "Un lion de Trafalgar Square et la colonne de Nelson",
  "par": "Farbades420",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "chinatown": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Chinatown%2C_London_-_Gerrard_Street_(4042214075).jpg/960px-Chinatown%2C_London_-_Gerrard_Street_(4042214075).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Chinatown,_London_-_Gerrard_Street_(4042214075).jpg",
  "leg": "Gerrard Street, à Chinatown",
  "par": "Elliott Brown",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "ilouest": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/West_Mitten_Butte_-_Monument_Valley_Luca_Galuzzi_2007.jpg/960px-West_Mitten_Butte_-_Monument_Valley_Luca_Galuzzi_2007.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:West_Mitten_Butte_-_Monument_Valley_Luca_Galuzzi_2007.jpg",
  "leg": "Monument Valley, où une partie du film a été tournée",
  "par": "Luca Galuzzi",
  "lic": "CC BY-SA 2.5",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.5"
 },
 "viergemarie": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/SASSOFERRATO_-_Virgen_rezando_(National_Gallery%2C_Londres%2C_1640-50).jpg/960px-SASSOFERRATO_-_Virgen_rezando_(National_Gallery%2C_Londres%2C_1640-50).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:SASSOFERRATO_-_Virgen_rezando_(National_Gallery,_Londres,_1640-50).jpg",
  "leg": "La Vierge en prière, par Sassoferrato, 17e siècle",
  "par": "Sassoferrato",
  "lic": "domaine public",
  "licurl": ""
 },
 "peterpan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Peter_Pan_statue%2C_Hyde_Park.jpg/960px-Peter_Pan_statue%2C_Hyde_Park.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Peter_Pan_statue,_Hyde_Park.jpg",
  "leg": "Statue de Peter Pan, à Londres",
  "par": "JRennocks",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "saintgeorges": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Saint_George_and_the_Dragon_by_Paolo_Uccello_(London)_01.jpg/960px-Saint_George_and_the_Dragon_by_Paolo_Uccello_(London)_01.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Saint_George_and_the_Dragon_by_Paolo_Uccello_(London)_01.jpg",
  "leg": "Saint Georges et le dragon, par Paolo Uccello, 15e siècle",
  "par": "Paolo Uccello",
  "lic": "domaine public",
  "licurl": ""
 },
 "portobelloroad": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Portobello_Road_Market_c_1968_-_geograph.org.uk_-_2436004.jpg/960px-Portobello_Road_Market_c_1968_-_geograph.org.uk_-_2436004.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Portobello_Road_Market_c_1968_-_geograph.org.uk_-_2436004.jpg",
  "leg": "Le marché de Portobello Road, vers 1968",
  "par": "Peter Watt",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "belladone": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Atropa_belladonna_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-018.jpg/960px-Atropa_belladonna_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-018.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Atropa_belladonna_-_Köhler–s_Medizinal-Pflanzen-018.jpg",
  "leg": "La belladone, planche de botanique du 19e siècle",
  "par": "Franz Eugen Köhler",
  "lic": "domaine public",
  "licurl": ""
 },
 "gipsymoth": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Gipsy_Moth_IV_at_Greenwich_(1986)_-_geograph.org.uk_-_2064164.jpg/960px-Gipsy_Moth_IV_at_Greenwich_(1986)_-_geograph.org.uk_-_2064164.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gipsy_Moth_IV_at_Greenwich_(1986)_-_geograph.org.uk_-_2064164.jpg",
  "leg": "Le Gipsy Moth IV à Greenwich, en 1986",
  "par": "Stanley Howe",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "cuttysark": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Cutty_Sark_Greenwich_89537.jpg/960px-Cutty_Sark_Greenwich_89537.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Cutty_Sark_Greenwich_89537.jpg",
  "leg": "Le Cutty Sark, la nuit",
  "par": "Richard Toy",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "malleus": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Malleus_maleficarum,_K%C3%B6ln_1520,_Titelseite.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Malleus_maleficarum,_Köln_1520,_Titelseite.jpg",
  "leg": "La page de titre du livre, édition de Cologne, 1520",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "processorcieres": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Zeitung_Derenburg_1555_crop.jpg/960px-Zeitung_Derenburg_1555_crop.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Zeitung_Derenburg_1555_crop.jpg",
  "leg": "Une feuille de nouvelles allemande de 1555 sur un procès de sorcières",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "dominicains": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Toulouse_Couvent_des_Jacobins_%C3%89glise_Int%C3%A9rieure_Vo%C3%BBte_2.jpg/960px-Toulouse_Couvent_des_Jacobins_%C3%89glise_Int%C3%A9rieure_Vo%C3%BBte_2.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Toulouse_Couvent_des_Jacobins_Église_Intérieure_Voûte_2.jpg",
  "leg": "L’église des dominicains de Toulouse, la ville où l’ordre est né",
  "par": "Zairon",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "bicken": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Heinrich_Franz_Schalck_Mainz_Domansicht_vom_Marktplatz_her.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Heinrich_Franz_Schalck_Mainz_Domansicht_vom_Marktplatz_her.jpg",
  "leg": "La cathédrale de Mayence",
  "par": "Heinrich Franz Schalck",
  "lic": "domaine public",
  "licurl": ""
 },
 "clement8": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Saint_Peter%27s_Basilica_facade,_Rome,_Italy.jpg/960px-Saint_Peter%27s_Basilica_facade,_Rome,_Italy.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Saint_Peter's_Basilica_facade,_Rome,_Italy.jpg",
  "leg": "La basilique Saint-Pierre, au Vatican",
  "par": "Jebulon",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "druides": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/No%C3%ABl_Hall%C3%A9_(1711-1781)_-_A_Druids%27_Ceremony_-_NG_2558_-_National_Galleries_of_Scotland.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Noël_Hallé_(1711-1781)_-_A_Druids'_Ceremony_-_NG_2558_-_National_Galleries_of_Scotland.jpg",
  "leg": "Une cérémonie de druides, imaginée au 18e siècle",
  "par": "Noël Hallé",
  "lic": "domaine public",
  "licurl": ""
 },
 "cerclespierres": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Castlerigg_Stone_Circle_with_Latrigg_behind.jpg/960px-Castlerigg_Stone_Circle_with_Latrigg_behind.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Castlerigg_Stone_Circle_with_Latrigg_behind.jpg",
  "leg": "Le cercle de pierres de Castlerigg, en Angleterre",
  "par": "Dominic Nelson",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "avalon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Day_breaks_from_the_Tor_-_geograph.org.uk_-_7730441.jpg/960px-Day_breaks_from_the_Tor_-_geograph.org.uk_-_7730441.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Day_breaks_from_the_Tor_-_geograph.org.uk_-_7730441.jpg",
  "leg": "Le jour se lève sur Glastonbury, que la légende associe à Avalon",
  "par": "Neil Owen",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "gnose": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/61/Nag_Hammadi_Codex_V_17.png",
  "page": "https://commons.wikimedia.org/wiki/File:Nag_Hammadi_Codex_V_17.png",
  "leg": "Une page des manuscrits gnostiques de Nag Hammadi, en Égypte",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "elfesnains": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/97/%C3%84ngs%C3%A4lvor_-_Nils_Blomm%C3%A9r_1850.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Ängsälvor_-_Nils_Blommér_1850.jpg",
  "leg": "Des elfes dans une prairie",
  "par": "Nils Blommér",
  "lic": "domaine public",
  "licurl": ""
 },
 "hades": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/6/67/Hades_with_cerberus.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Hades_with_cerberus.jpg",
  "leg": "Hadès et son chien Cerbère",
  "par": "Mark Zamoyski",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "mammon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/The_worship_of_Mammon.jpg/960px-The_worship_of_Mammon.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_worship_of_Mammon.jpg",
  "leg": "L’Adoration de Mammon",
  "par": "Evelyn De Morgan",
  "lic": "domaine public",
  "licurl": ""
 },
 "horeb": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Mount_Sinai_Egypt.jpg/960px-Mount_Sinai_Egypt.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Mount_Sinai_Egypt.jpg",
  "leg": "Le mont Sinaï, en Égypte",
  "par": "Tamerlan",
  "lic": "domaine public",
  "licurl": ""
 },
 "signedecroix": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Altar_crucifix,_St_Joseph%27s,_Takapuna.jpg/960px-Altar_crucifix,_St_Joseph%27s,_Takapuna.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Altar_crucifix,_St_Joseph's,_Takapuna.jpg",
  "leg": "Une croix sur un autel (image d’ambiance)",
  "par": "Bjankuloski06",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "catacombes": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Catacombe_di_San_Callisto_-_panoramio.jpg/960px-Catacombe_di_San_Callisto_-_panoramio.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Catacombe_di_San_Callisto_-_panoramio.jpg",
  "leg": "Les catacombes de Saint-Calixte, à Rome",
  "par": "Mister No",
  "lic": "CC BY 3.0",
  "licurl": "https://creativecommons.org/licenses/by/3.0"
 },
 "kosovo": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mitrovica_Bridge_1.JPG/960px-Mitrovica_Bridge_1.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:Mitrovica_Bridge_1.JPG",
  "leg": "Le pont de Mitrovica, au Kosovo",
  "par": "Julian Nyča",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "kingdomedguy": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Crown_of_the_Holy_Roman_Empire_(Heraldry).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Crown_of_the_Holy_Roman_Empire_(Heraldry).jpg",
  "leg": "Une couronne (image d’ambiance)",
  "par": "Hugo Gerard Ströhl",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "shawadawa": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/190_Red-and-green_macaw_flying_in_Chapada_dos_Guimar%C3%A3es_National_Park_Photo_by_Giles_Laurent.jpg/960px-190_Red-and-green_macaw_flying_in_Chapada_dos_Guimar%C3%A3es_National_Park_Photo_by_Giles_Laurent.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:190_Red-and-green_macaw_flying_in_Chapada_dos_Guimarães_National_Park_Photo_by_Giles_Laurent.jpg",
  "leg": "Un ara en vol, au Brésil (image d’ambiance)",
  "par": "Giles Laurent",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "heureuxtoujours": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/O._Kubel,_pinx_-_Aschenbr%C3%B6del_-_Jack_Zipes_Historic_Fairy_Tale_Postcard_Collection_-_Kubel,_Otto_(German,_1868-1951).jpg/960px-O._Kubel,_pinx_-_Aschenbr%C3%B6del_-_Jack_Zipes_Historic_Fairy_Tale_Postcard_Collection_-_Kubel,_Otto_(German,_1868-1951).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:O._Kubel,_pinx_-_Aschenbrödel_-_Jack_Zipes_Historic_Fairy_Tale_Postcard_Collection_-_Kubel,_Otto_(German,_1868-1951).jpg",
  "leg": "Cendrillon et le prince (image d’ambiance)",
  "par": "Otto Kubel",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "ritualshaman": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Mansi_shaman_drum,_front_view_(National_Museum_of_Finland,_SU4810-170).jpg/960px-Mansi_shaman_drum,_front_view_(National_Museum_of_Finland,_SU4810-170).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Mansi_shaman_drum,_front_view_(National_Museum_of_Finland,_SU4810-170).jpg",
  "leg": "Un tambour de chaman de Sibérie (image d’ambiance)",
  "par": "Musée national de Finlande",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "fairytaleshaman": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Thomas_Ralph_Spence_-_The_Sleeping_Beauty.jpg/960px-Thomas_Ralph_Spence_-_The_Sleeping_Beauty.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Thomas_Ralph_Spence_-_The_Sleeping_Beauty.jpg",
  "leg": "La Belle au bois dormant (image d’ambiance)",
  "par": "Thomas Ralph Spence",
  "lic": "domaine public",
  "licurl": ""
 },
 "rescuematos": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Winslow_Homer_-_The_Life_Line.jpg/960px-Winslow_Homer_-_The_Life_Line.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Winslow_Homer_-_The_Life_Line.jpg",
  "leg": "Un sauvetage en mer, peint en 1884 (image d’ambiance)",
  "par": "Winslow Homer",
  "lic": "domaine public",
  "licurl": ""
 },
 "carryonangra": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Gibson_Flying_V_Classic_White_body_%282015-05-04_07.49.26_by_Monika_Fischer_Flickr%29.jpg/960px-Gibson_Flying_V_Classic_White_body_%282015-05-04_07.49.26_by_Monika_Fischer_Flickr%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gibson_Flying_V_Classic_White_body_(2015-05-04_07.49.26_by_Monika_Fischer_Flickr).jpg",
  "leg": "Une guitare électrique (image d’ambiance)",
  "par": "Monika Fischer",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "amagyat": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Le_Tour_du_monde-02-p177.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Le_Tour_du_monde-02-p177.jpg",
  "leg": "Des chamans iakoutes, dessinés en 1860",
  "par": "Victor Adam",
  "lic": "domaine public",
  "licurl": ""
 },
 "narcisse": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Narcissus-Caravaggio_%281594-96%29_edited.jpg/960px-Narcissus-Caravaggio_%281594-96%29_edited.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Narcissus-Caravaggio_(1594-96)_edited.jpg",
  "leg": "Narcisse devant son reflet",
  "par": "Caravage",
  "lic": "domaine public",
  "licurl": ""
 },
 "twilightzone": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/1950s_RCA_Victor_at_the_Ohio_History_Center_June_2022.jpg/960px-1950s_RCA_Victor_at_the_Ohio_History_Center_June_2022.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:1950s_RCA_Victor_at_the_Ohio_History_Center_June_2022.jpg",
  "leg": "Une télévision américaine des années 1950 (image d’ambiance)",
  "par": "DogsRNice",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "prierecommune": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Book_of_Common_Prayer%2C_1549_%282%29.jpg/960px-Book_of_Common_Prayer%2C_1549_%282%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Book_of_Common_Prayer,_1549_(2).jpg",
  "leg": "Le livre, dans son édition de 1549",
  "par": "Église d’Angleterre",
  "lic": "domaine public",
  "licurl": ""
 },
 "signedsealed": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Signature_of_William_Shakespeare_-_Blackfriars_mortgage-deed_%281613%29_-_BL_Egerton_MS_1787.jpg/960px-Signature_of_William_Shakespeare_-_Blackfriars_mortgage-deed_%281613%29_-_BL_Egerton_MS_1787.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Signature_of_William_Shakespeare_-_Blackfriars_mortgage-deed_(1613)_-_BL_Egerton_MS_1787.jpg",
  "leg": "Un acte signé par Shakespeare en 1613, avec son sceau",
  "par": "British Library",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "kurenai": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/First_fall_colors_%28maple-momiji%29_%2811036141214%29.jpg/960px-First_fall_colors_%28maple-momiji%29_%2811036141214%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:First_fall_colors_(maple-momiji)_(11036141214).jpg",
  "leg": "Des feuilles d’érable rouges (image d’ambiance)",
  "par": "KimonBerlin",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "quichua": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Quito_Panorama_of_the_historic_center_from_Casa_Bella_Vista_02.jpg/960px-Quito_Panorama_of_the_historic_center_from_Casa_Bella_Vista_02.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Quito_Panorama_of_the_historic_center_from_Casa_Bella_Vista_02.jpg",
  "leg": "Quito, la capitale de l’Équateur",
  "par": "Ymblanter",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "magicienoz": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Cowardly_lion2.jpg/960px-Cowardly_lion2.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Cowardly_lion2.jpg",
  "leg": "Dorothy et ses amis sur la route de briques jaunes, dans le livre de 1900",
  "par": "W. W. Denslow",
  "lic": "domaine public",
  "licurl": ""
 },
 "moresisters": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Oberheim_DMX_with_factory_MIDI.jpg/960px-Oberheim_DMX_with_factory_MIDI.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Oberheim_DMX_with_factory_MIDI.jpg",
  "leg": "Une boîte à rythmes des années 1980 (image d’ambiance)",
  "par": "Alison",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "sitar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Sitar_MET_259651.jpg/960px-Sitar_MET_259651.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Sitar_MET_259651.jpg",
  "leg": "Un sitar indien",
  "par": "Metropolitan Museum of Art",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "angesdechus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Alexandre_Cabanel_-_Fallen_Angel.jpg/960px-Alexandre_Cabanel_-_Fallen_Angel.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Alexandre_Cabanel_-_Fallen_Angel.jpg",
  "leg": "L’Ange déchu, 1847",
  "par": "Alexandre Cabanel",
  "lic": "domaine public",
  "licurl": ""
 },
 "pistelarmes": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Trail_of_Tears_sign%2C_Mica_GA.jpg/960px-Trail_of_Tears_sign%2C_Mica_GA.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Trail_of_Tears_sign,_Mica_GA.jpg",
  "leg": "Un panneau sur la route de la Piste des larmes, en Géorgie",
  "par": "John Phelan",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "couronneepines": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Michelangelo_Merisi%2C_called_Caravaggio_-_The_Crowning_with_Thorns_-_Google_Art_Project.jpg/960px-Michelangelo_Merisi%2C_called_Caravaggio_-_The_Crowning_with_Thorns_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Michelangelo_Merisi,_called_Caravaggio_-_The_Crowning_with_Thorns_-_Google_Art_Project.jpg",
  "leg": "Le Couronnement d’épines",
  "par": "Caravage",
  "lic": "domaine public",
  "licurl": ""
 },
 "chamanisme": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Shamanic_ritual_pillars_at_Cape_Burhan%2C_Olkhon_Island%2C_Lake_Baikal.jpg/960px-Shamanic_ritual_pillars_at_Cape_Burhan%2C_Olkhon_Island%2C_Lake_Baikal.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Shamanic_ritual_pillars_at_Cape_Burhan,_Olkhon_Island,_Lake_Baikal.jpg",
  "leg": "Des poteaux sacrés au bord du lac Baïkal, en Sibérie",
  "par": "Vyacheslav Argenberg",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "peuplementamerique": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Bering_Strait.jpeg/960px-Bering_Strait.jpeg",
  "page": "https://commons.wikimedia.org/wiki/File:Bering_Strait.jpeg",
  "leg": "Le détroit de Béring vu de l’espace, entre la Sibérie à gauche et l’Alaska à droite",
  "par": "NASA",
  "lic": "domaine public",
  "licurl": ""
 },
 "musiqueandine": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Bolivian_charango_001.jpg/960px-Bolivian_charango_001.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Bolivian_charango_001.jpg",
  "leg": "Un charango de Bolivie",
  "par": "Villanueva",
  "lic": "domaine public",
  "licurl": ""
 },
 "westernspaghetti": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Oeste_02.jpg/960px-Oeste_02.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Oeste_02.jpg",
  "leg": "Un décor de western dans le désert de Tabernas, en Espagne",
  "par": "CarlosVdeHabsburgo",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "tchaikovski": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Portr%C3%A4t_des_Komponisten_Pjotr_I._Tschaikowski_%281840-1893%29.jpg/960px-Portr%C3%A4t_des_Komponisten_Pjotr_I._Tschaikowski_%281840-1893%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Portr%C3%A4t_des_Komponisten_Pjotr_I._Tschaikowski_(1840-1893).jpg",
  "leg": "Tchaïkovski, peint en 1893",
  "par": "Nikolaï Kouznetsov",
  "lic": "domaine public",
  "licurl": ""
 },
 "faust": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/M%C3%A9phistoph%C3%A9l%C3%A8s_apparaissant_%C3%A0_Faust_%28Mephistopheles_appearing_to_Faust%29_%28BM_1924%2C1014.7.6%29.jpg/960px-M%C3%A9phistoph%C3%A9l%C3%A8s_apparaissant_%C3%A0_Faust_%28Mephistopheles_appearing_to_Faust%29_%28BM_1924%2C1014.7.6%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:M%C3%A9phistoph%C3%A9l%C3%A8s_apparaissant_%C3%A0_Faust_(Mephistopheles_appearing_to_Faust)_(BM_1924,1014.7.6).jpg",
  "leg": "Méphistophélès apparaît à Faust, 1827",
  "par": "Eugène Delacroix",
  "lic": "domaine public",
  "licurl": ""
 },
 "rouefortune": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Hortus_deliciarum_Bastard_folio_16.jpg/960px-Hortus_deliciarum_Bastard_folio_16.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Hortus_deliciarum_Bastard_folio_16.jpg",
  "leg": "La roue de la Fortune, copie d’un manuscrit alsacien du Moyen Âge",
  "par": "d’après Herrade de Landsberg",
  "lic": "domaine public",
  "licurl": ""
 },
 "dilruba": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Dilruba_detail.jpg/960px-Dilruba_detail.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Dilruba_detail.jpg",
  "leg": "Un dilruba vu de près",
  "par": "gurmatsangeetorg",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "cornemuse": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Great_Highlands_Bagpipe_%28rotated%29.jpg/960px-Great_Highlands_Bagpipe_%28rotated%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Great_Highlands_Bagpipe_(rotated).jpg",
  "leg": "Une cornemuse écossaise",
  "par": "Christiane Menger",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "darbouka": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Derbouka.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Derbouka.jpg",
  "leg": "Une darbouka égyptienne",
  "par": "Abdelouali",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "hemispheres": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Sobo_1909_628.png",
  "page": "https://commons.wikimedia.org/wiki/File:Sobo_1909_628.png",
  "leg": "Le cerveau humain, dans un livre d’anatomie ancien",
  "par": "Johannes Sobotta",
  "lic": "domaine public",
  "licurl": ""
 },
 "vidassecas": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Auge_da_Seca_III.JPG/960px-Auge_da_Seca_III.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:Auge_da_Seca_III.JPG",
  "leg": "La végétation pendant la sécheresse, dans le nord-est du Brésil",
  "par": "Diego Rego Monteiro",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "covidbresil": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Hospital_de_campanha_da_Arena_Man%C3%A9_Garrincha_tem_173_leitos_%2849884216053%29.jpg/960px-Hospital_de_campanha_da_Arena_Man%C3%A9_Garrincha_tem_173_leitos_%2849884216053%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Hospital_de_campanha_da_Arena_Man%C3%A9_Garrincha_tem_173_leitos_(49884216053).jpg",
  "leg": "Un hôpital installé dans un stade à Brasília, en mai 2020",
  "par": "Agência Brasília",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "soislechangement": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Sabarmati_Ashram_-_Ahmedabad_-_Gujarat_-_DSC001.jpg/960px-Sabarmati_Ashram_-_Ahmedabad_-_Gujarat_-_DSC001.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Sabarmati_Ashram_-_Ahmedabad_-_Gujarat_-_DSC001.jpg",
  "leg": "L’ashram de Sabarmati, en Inde, où Gandhi a vécu",
  "par": "Snehrashmi",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "caverne": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Platon_Cave_Sanraedam_1604.jpg/960px-Platon_Cave_Sanraedam_1604.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Platon_Cave_Sanraedam_1604.jpg",
  "leg": "La caverne de Platon, sur une gravure de 1604",
  "par": "Jan Saenredam, d’après Cornelis van Haarlem",
  "lic": "domaine public",
  "licurl": ""
 },
 "bigbang": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/CMB_Timeline300_no_WMAP.jpg/960px-CMB_Timeline300_no_WMAP.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:CMB_Timeline300_no_WMAP.jpg",
  "leg": "L’Univers qui grandit, du Big Bang (à gauche) à aujourd’hui",
  "par": "NASA/WMAP Science Team",
  "lic": "domaine public",
  "licurl": ""
 },
 "veuvenoire": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Black_widow_spider_9854_lores.jpg/960px-Black_widow_spider_9854_lores.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Black_widow_spider_9854_lores.jpg",
  "leg": "Une veuve noire tisse sa toile, aux États-Unis",
  "par": "James Gathany",
  "lic": "domaine public",
  "licurl": ""
 },
 "matthieu24": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/The_Inspiration_of_Saint_Matthew-Caravaggio_%281602%29.jpg/960px-The_Inspiration_of_Saint_Matthew-Caravaggio_%281602%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Inspiration_of_Saint_Matthew-Caravaggio_(1602).jpg",
  "leg": "Un ange dicte son livre à Matthieu, peint en 1602",
  "par": "Le Caravage",
  "lic": "domaine public",
  "licurl": ""
 },
 "swaggart": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Jimmy_Swaggart_Ministries_Headquarters.jpg/960px-Jimmy_Swaggart_Ministries_Headquarters.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Jimmy_Swaggart_Ministries_Headquarters.jpg",
  "leg": "Le siège de son Église, à Baton Rouge, en Louisiane",
  "par": "Paul Lowry",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "premierepierre": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Pieter_Bruegel_%28I%29_-_Christ_and_the_woman_taken_in_adultery.jpg/960px-Pieter_Bruegel_%28I%29_-_Christ_and_the_woman_taken_in_adultery.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_(I)_-_Christ_and_the_woman_taken_in_adultery.jpg",
  "leg": "Jésus écrit sur le sol devant la femme accusée",
  "par": "Pieter Bruegel l’Ancien",
  "lic": "domaine public",
  "licurl": ""
 },
 "pasdegeant": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Apollo_11_bootprint.jpg/960px-Apollo_11_bootprint.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Apollo_11_bootprint.jpg",
  "leg": "Une empreinte de Buzz Aldrin, le deuxième homme sur la Lune",
  "par": "NASA",
  "lic": "domaine public",
  "licurl": ""
 },
 "etoilesneutrons": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Eso1733v_Cataclysmic_collision.jpg/960px-Eso1733v_Cataclysmic_collision.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Eso1733v_Cataclysmic_collision.jpg",
  "leg": "Deux étoiles à neutrons se percutent (dessin d’artiste)",
  "par": "NSF/LIGO/Sonoma State University/A. Simonnet",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "jericho": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Jean_Fouquet._La_Prise_de_J%C3%A9richo_par_Josu%C3%A9_%28enluminure%2C_d%C3%A9tails%29.jpg/960px-Jean_Fouquet._La_Prise_de_J%C3%A9richo_par_Josu%C3%A9_%28enluminure%2C_d%C3%A9tails%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Jean_Fouquet._La_Prise_de_J%C3%A9richo_par_Josu%C3%A9_(enluminure,_d%C3%A9tails).jpg",
  "leg": "Les murs de Jéricho s’écroulent, peints au 15e siècle",
  "par": "Jean Fouquet",
  "lic": "domaine public",
  "licurl": ""
 },
 "synchronicite": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Goldgl%C3%A4nzender_Rosenk%C3%A4fer_%28Cetonia_aurata%29-20080817-RM-165332.jpg/960px-Goldgl%C3%A4nzender_Rosenk%C3%A4fer_%28Cetonia_aurata%29-20080817-RM-165332.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Goldgl%C3%A4nzender_Rosenk%C3%A4fer_%28Cetonia_aurata%29-20080817-RM-165332.jpg",
  "leg": "Un scarabée doré sur une rose, dans un jardin",
  "par": "Ermell",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "soleilminuit": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Ausulsjokk_stream_during_golden_hour_%28DSCF3045-DSCF3072%29.jpg/960px-Ausulsjokk_stream_during_golden_hour_%28DSCF3045-DSCF3072%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Ausulsjokk_stream_during_golden_hour_%28DSCF3045-DSCF3072%29.jpg",
  "leg": "Un torrent éclairé par le soleil de minuit, dans le nord de la Suède",
  "par": "Benoit Brummer",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "agnusdei": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Agnus_Dei%2C_por_Francisco_de_Zurbar%C3%A1n.jpg/960px-Agnus_Dei%2C_por_Francisco_de_Zurbar%C3%A1n.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Agnus_Dei%2C_por_Francisco_de_Zurbar%C3%A1n.jpg",
  "leg": "Agnus Dei, l’agneau de Dieu",
  "par": "Francisco de Zurbarán",
  "lic": "domaine public",
  "licurl": ""
 },
 "lochness": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Urquhart_Castle_Loch_Ness_Inverness_Scotland_United_Kingdom_%28106734437%29.jpeg/960px-Urquhart_Castle_Loch_Ness_Inverness_Scotland_United_Kingdom_%28106734437%29.jpeg",
  "page": "https://commons.wikimedia.org/wiki/File:Urquhart_Castle_Loch_Ness_Inverness_Scotland_United_Kingdom_%28106734437%29.jpeg",
  "leg": "Le loch Ness et les ruines du château d’Urquhart",
  "par": "Giuseppe Milo",
  "lic": "CC BY 3.0",
  "licurl": "https://creativecommons.org/licenses/by/3.0"
 },
 "auroralivre": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/Aurora_consurgens_zurich_048_f-23v-48_firebird.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Aurora_consurgens_zurich_048_f-23v-48_firebird.jpg",
  "leg": "Une peinture du manuscrit de Zurich, du 15e siècle",
  "par": "auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "jung": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/ETH-BIB-Jung%2C_Carl_Gustav_%281875-1961%29-Portrait-Portr_14163_%28cropped%29.tif/lossy-page1-960px-ETH-BIB-Jung%2C_Carl_Gustav_%281875-1961%29-Portrait-Portr_14163_%28cropped%29.tif.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:ETH-BIB-Jung,_Carl_Gustav_(1875-1961)-Portrait-Portr_14163_(cropped).tif",
  "leg": "Carl Jung",
  "par": "ETH-Bibliothek Zürich",
  "lic": "domaine public",
  "licurl": ""
 },
 "berimbau": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/97/Capoeira-three-berimbau-one-pandeiro.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Capoeira-three-berimbau-one-pandeiro.jpg",
  "leg": "Trois berimbaus et un tambourin accompagnent la capoeira",
  "par": "Sam Fentress",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "marcospontes": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Marcos_Pontes_in_Zvezda.jpg/960px-Marcos_Pontes_in_Zvezda.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Marcos_Pontes_in_Zvezda.jpg",
  "leg": "Marcos Pontes dans la Station spatiale internationale",
  "par": "NASA",
  "lic": "domaine public",
  "licurl": ""
 },
 "billebleue": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/960px-The_Earth_seen_from_Apollo_17.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg",
  "leg": "La Terre photographiée par Apollo 17",
  "par": "NASA",
  "lic": "domaine public",
  "licurl": ""
 },
 "carcara": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Polyborus_plancus_perched.jpg/960px-Polyborus_plancus_perched.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Polyborus_plancus_perched.jpg",
  "leg": "Un carcará",
  "par": "Jim Winstead",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "baiao": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Caruaru-S%C3%A3o-Jo%C3%A3o-2005-Trio-forr%C3%B3.jpg/960px-Caruaru-S%C3%A3o-Jo%C3%A3o-2005-Trio-forr%C3%B3.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Caruaru-S%C3%A3o-Jo%C3%A3o-2005-Trio-forr%C3%B3.jpg",
  "leg": "Des statues de musiciens à Caruaru, au Brésil, avec la zabumba, l’accordéon et le triangle",
  "par": "Patrick",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "provchasse": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_%28Winter%29_-_Google_Art_Project.jpg/960px-Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_%28Winter%29_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Winter)_-_Google_Art_Project.jpg",
  "leg": "Des chasseurs rentrent presque les mains vides, peints en 1565 (image d’ambiance)",
  "par": "Pieter Bruegel l’Ancien",
  "lic": "domaine public",
  "licurl": ""
 },
 "christ": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Spas_vsederzhitel_sinay.jpg/960px-Spas_vsederzhitel_sinay.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Spas_vsederzhitel_sinay.jpg",
  "leg": "Une des plus vieilles images du Christ, au monastère du Sinaï, en Égypte",
  "par": "auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "mamagenesis": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Phil_Collins_1981.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Phil_Collins_1981.jpg",
  "leg": "Phil Collins en concert avec Genesis, en 1981",
  "par": "Philippe Roos",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "niven": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/David_Niven_Allan_Warren.jpg/960px-David_Niven_Allan_Warren.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:David_Niven_Allan_Warren.jpg",
  "leg": "David Niven",
  "par": "Allan Warren",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "themessage": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Grandmaster_Flash_%40_Paradiso%2C_Amsterdam.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Grandmaster_Flash_@_Paradiso,_Amsterdam.jpg",
  "leg": "Grandmaster Flash en concert à Amsterdam",
  "par": "Iain Buchanan",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "gloria": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Loughrea_St._Brendan%27s_Cathedral_East_Transept_Nativity_by_Sarah_Purser_and_Alfred_Ernest_Child_Detail_Centre_Light_Upper_Scene_2019_09_05.jpg/960px-Loughrea_St._Brendan%27s_Cathedral_East_Transept_Nativity_by_Sarah_Purser_and_Alfred_Ernest_Child_Detail_Centre_Light_Upper_Scene_2019_09_05.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Loughrea_St._Brendan%27s_Cathedral_East_Transept_Nativity_by_Sarah_Purser_and_Alfred_Ernest_Child_Detail_Centre_Light_Upper_Scene_2019_09_05.jpg",
  "leg": "Un vitrail irlandais inspiré de cette prière",
  "par": "Andreas F. Borchert",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "phenix": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Phoenix-Fabelwesen.jpg/960px-Phoenix-Fabelwesen.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Phoenix-Fabelwesen.jpg",
  "leg": "Le phénix dans un livre pour enfants, vers 1800",
  "par": "Friedrich Justin Bertuch",
  "lic": "domaine public",
  "licurl": ""
 },
 "an2000": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Bug_de_l%27an_2000.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Bug_de_l%27an_2000.jpg",
  "leg": "Un panneau touché par le bug : en janvier 2000, il affiche 1900",
  "par": "Bug de l’an 2000",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "pluieacide": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Acid_rain_woods1.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:Acid_rain_woods1.JPG",
  "leg": "Une forêt abîmée par les pluies acides, en République tchèque",
  "par": "Lovecz",
  "lic": "domaine public",
  "licurl": ""
 },
 "sanctus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Christus_en_Serafijnen_Titelpagina_voor_Cornelius_a_Lapide%2C_Commentaria_in_quatuor_prophetas_maiores%2C_1622%2C_RP-P-2016-722.jpg/960px-Christus_en_Serafijnen_Titelpagina_voor_Cornelius_a_Lapide%2C_Commentaria_in_quatuor_prophetas_maiores%2C_1622%2C_RP-P-2016-722.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Christus_en_Serafijnen_Titelpagina_voor_Cornelius_a_Lapide,_Commentaria_in_quatuor_prophetas_maiores,_1622,_RP-P-2016-722.jpg",
  "leg": "Le Christ entouré de séraphins, sur un livre de 1622",
  "par": "Rijksmuseum",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "maracatu": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Maracatu_Na%C3%A7%C3%A3o_-_Recife%2C_Pernambuco%2C_Brazil.jpg/960px-Maracatu_Na%C3%A7%C3%A3o_-_Recife%2C_Pernambuco%2C_Brazil.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Maracatu_Na%C3%A7%C3%A3o_-_Recife,_Pernambuco,_Brazil.jpg",
  "leg": "Un maracatu dans le Pernambouc",
  "par": "Prefeitura de Olinda",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "notrepere": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Brooklyn_Museum_-_The_Lord%27s_Prayer_%28Le_Pater_Noster%29_-_James_Tissot.jpg/960px-Brooklyn_Museum_-_The_Lord%27s_Prayer_%28Le_Pater_Noster%29_-_James_Tissot.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Brooklyn_Museum_-_The_Lord%27s_Prayer_(Le_Pater_Noster)_-_James_Tissot.jpg",
  "leg": "Jésus apprend la prière à ses disciples",
  "par": "James Tissot",
  "lic": "domaine public",
  "licurl": ""
 },
 "pardonneleur": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Karl_Wilhelm_Diefenbach_Vater_verzeih_Ihnen_1887.jpg/960px-Karl_Wilhelm_Diefenbach_Vater_verzeih_Ihnen_1887.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Karl_Wilhelm_Diefenbach_Vater_verzeih_Ihnen_1887.jpg",
  "leg": "Un tableau de 1887 qui porte cette phrase pour titre",
  "par": "Karl Wilhelm Diefenbach",
  "lic": "domaine public",
  "licurl": ""
 },
 "departmatos": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Rafael_Bittencourt.png",
  "page": "https://commons.wikimedia.org/wiki/File:Rafael_Bittencourt.png",
  "leg": "Rafael Bittencourt, resté dans le groupe, en 2019",
  "par": "Kiko Loureiro",
  "lic": "CC BY 3.0",
  "licurl": "https://creativecommons.org/licenses/by/3.0"
 },
 "chopin20": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Frederic_Chopin_photo.jpeg/960px-Frederic_Chopin_photo.jpeg",
  "page": "https://commons.wikimedia.org/wiki/File:Frederic_Chopin_photo.jpeg",
  "leg": "Frédéric Chopin en 1849, une de ses rares photos",
  "par": "Louis-Auguste Bisson",
  "lic": "domaine public",
  "licurl": ""
 },
 "icare": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Herbert_Draper_-_The_Lament_for_Icarus_-_Google_Art_Project.jpg/960px-Herbert_Draper_-_The_Lament_for_Icarus_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Herbert_Draper_-_The_Lament_for_Icarus_-_Google_Art_Project.jpg",
  "leg": "La chute d’Icare, pleurée par des nymphes",
  "par": "Herbert James Draper",
  "lic": "domaine public",
  "licurl": ""
 },
 "gladiateurs": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Jean-Leon_Gerome_Pollice_Verso.jpg/960px-Jean-Leon_Gerome_Pollice_Verso.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Jean-Leon_Gerome_Pollice_Verso.jpg",
  "leg": "Un gladiateur attend le verdict de la foule, imaginé par un peintre du 19e siècle",
  "par": "Jean-Léon Gérôme",
  "lic": "domaine public",
  "licurl": ""
 },
 "selisbonne": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/West_facade_of_Lisbon_Cathedral_%28retouched%29.jpg/960px-West_facade_of_Lisbon_Cathedral_%28retouched%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:West_facade_of_Lisbon_Cathedral_%28retouched%29.jpg",
  "leg": "La façade de la cathédrale",
  "par": "Diego Delso",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "fado": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Jose_malhoa_fado.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Jose_malhoa_fado.jpg",
  "leg": "Le fado, peint en 1910",
  "par": "José Malhoa",
  "lic": "domaine public",
  "licurl": ""
 },
 "boncombat": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Valentin_de_Boulogne_-_Saint_Paul_Writing_His_Epistles_-_BF.1991.4_-_Museum_of_Fine_Arts.jpg/960px-Valentin_de_Boulogne_-_Saint_Paul_Writing_His_Epistles_-_BF.1991.4_-_Museum_of_Fine_Arts.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Valentin_de_Boulogne_-_Saint_Paul_Writing_His_Epistles_-_BF.1991.4_-_Museum_of_Fine_Arts.jpg",
  "leg": "Paul écrit ses lettres, imaginé par un peintre du 17e siècle",
  "par": "Valentin de Boulogne",
  "lic": "domaine public",
  "licurl": ""
 },
 "feuartifice": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Rio_New_Year_Fireworks.jpg/960px-Rio_New_Year_Fireworks.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Rio_New_Year_Fireworks.jpg",
  "leg": "Le feu d’artifice du Nouvel An à Rio de Janeiro",
  "par": "Porto Bay Hotels &amp; Resorts",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "flightoficarus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Iron_Maiden_en_Costa_Rica_%283041790671%29.jpg/960px-Iron_Maiden_en_Costa_Rica_%283041790671%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Iron_Maiden_en_Costa_Rica_%283041790671%29.jpg",
  "leg": "Bruce Dickinson avec Iron Maiden au Costa Rica, en 2008",
  "par": "adels",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "vitesselumiere": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Einstein_1921_by_F_Schmutzer_-_restoration.jpg/960px-Einstein_1921_by_F_Schmutzer_-_restoration.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Einstein_1921_by_F_Schmutzer_-_restoration.jpg",
  "leg": "Albert Einstein en 1921",
  "par": "Ferdinand Schmutzer",
  "lic": "domaine public",
  "licurl": ""
 },
 "alchimie": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Joseph_Wright_of_Derby_The_Alchemist.jpg/960px-Joseph_Wright_of_Derby_The_Alchemist.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Joseph_Wright_of_Derby_The_Alchemist.jpg",
  "leg": "Un alchimiste au travail, imaginé par un peintre du 18e siècle",
  "par": "Joseph Wright of Derby",
  "lic": "domaine public",
  "licurl": ""
 },
 "esclavagebresil": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Slaves_in_coffee_farm_by_marc_ferrez_1885.jpg/960px-Slaves_in_coffee_farm_by_marc_ferrez_1885.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Slaves_in_coffee_farm_by_marc_ferrez_1885.jpg",
  "leg": "Des esclaves dans une plantation de café, vers 1885",
  "par": "Marc Ferrez",
  "lic": "domaine public",
  "licurl": ""
 },
 "painkiller": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Rob_Halford_march_2009.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Rob_Halford_march_2009.jpg",
  "leg": "Rob Halford, le chanteur de Judas Priest, en 2009",
  "par": "arj03",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "chainoffools": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Aretha_Franklin_on_January_20%2C_2009_%28cropped%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Aretha_Franklin_on_January_20,_2009_(cropped).jpg",
  "leg": "Aretha Franklin en 2009, à l’investiture de Barack Obama",
  "par": "Cecilio Ricardo, U.S. Air Force",
  "lic": "domaine public",
  "licurl": ""
 },
 "hymnebresil": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Pedro_Am%C3%A9rico_-_Independ%C3%AAncia_ou_Morte_-_Google_Art_Project.jpg/960px-Pedro_Am%C3%A9rico_-_Independ%C3%AAncia_ou_Morte_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Pedro_Am%C3%A9rico_-_Independ%C3%AAncia_ou_Morte_-_Google_Art_Project.jpg",
  "leg": "L’indépendance proclamée au bord de l’Ipiranga, la scène racontée par l’hymne",
  "par": "Pedro Américo",
  "lic": "domaine public",
  "licurl": ""
 },
 "hurlevent": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Emily_Bront%C3%AB_by_Patrick_Branwell_Bront%C3%AB_restored.jpg",
  "leg": "Emily Brontë, peinte par son frère",
  "par": "Branwell Brontë",
  "lic": "domaine public",
  "licurl": ""
 },
 "katebush": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Kate_Bush-_%27Wuthering_Heights%27_gold_vinyl_UK_pressing.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Kate_Bush-_%27Wuthering_Heights%27_gold_vinyl_UK_pressing.jpg",
  "leg": "Un disque de Wuthering Heights pressé en 1978, dans un rare vinyle doré",
  "par": "Mike",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "inachevee": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Franz_Schubert_by_Wilhelm_August_Rieder_1875.jpg/960px-Franz_Schubert_by_Wilhelm_August_Rieder_1875.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Franz_Schubert_by_Wilhelm_August_Rieder_1875.jpg",
  "leg": "Franz Schubert",
  "par": "Wilhelm August Rieder",
  "lic": "domaine public",
  "licurl": ""
 },
 "caprice24": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/73/Niccolo_Paganini01.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Niccolo_Paganini01.jpg",
  "leg": "Niccolò Paganini et son violon",
  "par": "Andrea Cefaly",
  "lic": "domaine public",
  "licurl": ""
 },
 "hiver": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Vivaldi.jpg/960px-Vivaldi.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Vivaldi.jpg",
  "leg": "Un violoniste du 18e siècle, sans doute Antonio Vivaldi",
  "par": "auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "asabranca": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Patagioenas_picazuro.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Patagioenas_picazuro.jpg",
  "leg": "L’asa branca, le pigeon sauvage de la chanson",
  "par": "Ana Elizabeth Ribeiro",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "variationsserieuses": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/87/Mendelssohn_Bartholdy.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Mendelssohn_Bartholdy.jpg",
  "leg": "Felix Mendelssohn",
  "par": "James Warren Childe",
  "lic": "domaine public",
  "licurl": ""
 },
 "jugementdernier": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Last_Judgement_%28Michelangelo%29.jpg/960px-Last_Judgement_%28Michelangelo%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Last_Judgement_(Michelangelo).jpg",
  "leg": "Le Jugement dernier dans la chapelle Sixtine",
  "par": "Michel-Ange",
  "lic": "domaine public",
  "licurl": ""
 },
 "faimbresil": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/Herbert_Jos%C3%A9_de_Sousa_c.1990.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Herbert_Jos%C3%A9_de_Sousa_c.1990.jpg",
  "leg": "Betinho, vers 1990",
  "par": "Ibasenarede",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "dieuleveut": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/CouncilofClermont.jpg/960px-CouncilofClermont.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:CouncilofClermont.jpg",
  "leg": "L’appel du pape à Clermont, peint vers 1474, presque quatre siècles plus tard",
  "par": "Jean Colombe",
  "lic": "domaine public",
  "licurl": ""
 },
 "jerusalem1099": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Taking_of_Jerusalem_by_the_Crusaders%2C_15th_July_1099.jpg/960px-Taking_of_Jerusalem_by_the_Crusaders%2C_15th_July_1099.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Taking_of_Jerusalem_by_the_Crusaders,_15th_July_1099.jpg",
  "leg": "La prise de Jérusalem, imaginée par un peintre français du 19e siècle",
  "par": "Émile Signol",
  "lic": "domaine public",
  "licurl": ""
 },
 "templiers": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Seal_of_Templars.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Seal_of_Templars.jpg",
  "leg": "Le sceau des Templiers : deux chevaliers sur un seul cheval",
  "par": "Archer et Kingsford",
  "lic": "domaine public",
  "licurl": ""
 },
 "mermorte": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Qumran.jpeg/960px-Qumran.jpeg",
  "page": "https://commons.wikimedia.org/wiki/File:Qumran.jpeg",
  "leg": "Les grottes de Qumrân, où les manuscrits étaient cachés",
  "par": "Effi Schweizer",
  "lic": "domaine public",
  "licurl": ""
 },
 "xerigordon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Cruzada_de_los_pobres%2C_BNF_Fr._5594%2C_f.21r.jpg/960px-Cruzada_de_los_pobres%2C_BNF_Fr._5594%2C_f.21r.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Cruzada_de_los_pobres,_BNF_Fr._5594,_f.21r.jpg",
  "leg": "La croisade populaire, dans un manuscrit du 15e siècle",
  "par": "Jean Colombe",
  "lic": "domaine public",
  "licurl": ""
 },
 "ouroboros": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/Serpiente_alquimica.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Serpiente_alquimica.jpg",
  "leg": "Un ouroboros dans un livre d’alchimie de 1478",
  "par": "auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "renaissance": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg/960px-%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
  "leg": "L’École d’Athènes : un peintre de la Renaissance imagine les philosophes grecs",
  "par": "Raphaël",
  "lic": "domaine public",
  "licurl": ""
 },
 "bresil1500": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Desembarque_de_Pedro_%C3%81lvares_Cabral_em_Porto_Seguro_em_1500_by_Oscar_Pereira_da_Silva_%281865%E2%80%931939%29.jpg/960px-Desembarque_de_Pedro_%C3%81lvares_Cabral_em_Porto_Seguro_em_1500_by_Oscar_Pereira_da_Silva_%281865%E2%80%931939%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Desembarque_de_Pedro_%C3%81lvares_Cabral_em_Porto_Seguro_em_1500_by_Oscar_Pereira_da_Silva_(1865%E2%80%931939).jpg",
  "leg": "Le débarquement de Cabral, imaginé quatre siècles plus tard par un peintre brésilien",
  "par": "Oscar Pereira da Silva",
  "lic": "domaine public",
  "licurl": ""
 },
 "navigations": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Pedro_Alvares_Cabral_fleet_%28Aires_Gomes_da_Silva%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Pedro_Alvares_Cabral_fleet_(Aires_Gomes_da_Silva).jpg",
  "leg": "Un navire de la flotte de Cabral perdu dans la tempête, dessiné dans un manuscrit portugais du 16e siècle",
  "par": "auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "cruxave": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Giovanni_Pierluigi_da_Palestrina_-_btv1b84233633.jpg/960px-Giovanni_Pierluigi_da_Palestrina_-_btv1b84233633.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Giovanni_Pierluigi_da_Palestrina_-_btv1b84233633.jpg",
  "leg": "Palestrina, sur une gravure ancienne",
  "par": "Bibliothèque nationale de France",
  "lic": "domaine public",
  "licurl": ""
 },
 "iemanja": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Mimos_para_Iemanj%C3%A1.jpg/960px-Mimos_para_Iemanj%C3%A1.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Mimos_para_Iemanj%C3%A1.jpg",
  "leg": "Des offrandes portées en mer pour Iemanjá, à Salvador",
  "par": "Jonas Feitosa",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "ondekoza": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Namahage_Sedo_Festival_taiko_performance.jpg/960px-Namahage_Sedo_Festival_taiko_performance.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Namahage_Sedo_Festival_taiko_performance.jpg",
  "leg": "Des tambours taiko lors d’une fête au Japon (image d’ambiance)",
  "par": "KQuhen",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "bloodysunday": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Free_Derry_Corner%2C_06-07-2025.jpg/960px-Free_Derry_Corner%2C_06-07-2025.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Free_Derry_Corner,_06-07-2025.jpg",
  "leg": "Le mur de Free Derry, dans le quartier du Bogside",
  "par": "Cutlass",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "tempete": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Miranda_-_The_Tempest_JWW.jpg/960px-Miranda_-_The_Tempest_JWW.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Miranda_-_The_Tempest_JWW.jpg",
  "leg": "Miranda face à la tempête",
  "par": "John William Waterhouse",
  "lic": "domaine public",
  "licurl": ""
 },
 "cesar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Vincenzo_Camuccini_-_La_morte_di_Cesare.jpg/960px-Vincenzo_Camuccini_-_La_morte_di_Cesare.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Vincenzo_Camuccini_-_La_morte_di_Cesare.jpg",
  "leg": "La mort de César",
  "par": "Vincenzo Camuccini",
  "lic": "domaine public",
  "licurl": ""
 },
 "commeilvousplaira": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Orlando_Pins_Poems_on_the_Trees.jpg/960px-Orlando_Pins_Poems_on_the_Trees.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Orlando_Pins_Poems_on_the_Trees.jpg",
  "leg": "Orlando accroche ses poèmes aux arbres",
  "par": "Hugh Thomson",
  "lic": "domaine public",
  "licurl": ""
 },
 "romeo": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Frank_Bernard_Dicksee_-_Romeo_and_Juliet%2C_1884.jpg/960px-Frank_Bernard_Dicksee_-_Romeo_and_Juliet%2C_1884.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Frank_Bernard_Dicksee_-_Romeo_and_Juliet,_1884.jpg",
  "leg": "Roméo et Juliette, 1884",
  "par": "Frank Dicksee",
  "lic": "domaine public",
  "licurl": ""
 },
 "psaume77": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Getty_center_psalter_Ms66_-_f108_Initial_D.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Getty_center_psalter_Ms66_-_f108_Initial_D.jpg",
  "leg": "Un psautier (recueil de psaumes) du Moyen Âge",
  "par": "Maître du psautier d’Ingeburge",
  "lic": "domaine public",
  "licurl": ""
 },
 "psaume40": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/9/91/King_David_Playing_the_Harp%2C_The_Luttrell_Psalter%2C_1325-1340_%2835647561753%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:King_David_Playing_the_Harp,_The_Luttrell_Psalter,_1325-1340_(35647561753).jpg",
  "leg": "Le roi David à la harpe, psautier de Luttrell, 14e siècle",
  "par": "auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "paques": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Piero_della_Francesca_-_Resurrection_-_WGA17609.jpg/960px-Piero_della_Francesca_-_Resurrection_-_WGA17609.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Piero_della_Francesca_-_Resurrection_-_WGA17609.jpg",
  "leg": "La Résurrection",
  "par": "Piero della Francesca",
  "lic": "domaine public",
  "licurl": ""
 },
 "westsidestory": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Harlem_Fire_Escape_%284593626520%29.jpg/960px-Harlem_Fire_Escape_%284593626520%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Harlem_Fire_Escape_(4593626520).jpg",
  "leg": "Des escaliers de secours à New York",
  "par": "Paul Sableman",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "solidarnosc": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Gdansk_Stocznia_Gdanska_brama_nr_2_2024.jpg/960px-Gdansk_Stocznia_Gdanska_brama_nr_2_2024.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gdansk_Stocznia_Gdanska_brama_nr_2_2024.jpg",
  "leg": "L’entrée des chantiers navals de Gdańsk en 2024",
  "par": "Adrian Tync",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "attica": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Attica%2C_New_York_%28Correctional_Facility%29.jpg/960px-Attica%2C_New_York_%28Correctional_Facility%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Attica,_New_York_(Correctional_Facility).jpg",
  "leg": "La prison d’Attica",
  "par": "Jayu",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "isaie40": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Great_Isaiah_Scroll_Ch53.jpg/960px-Great_Isaiah_Scroll_Ch53.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Great_Isaiah_Scroll_Ch53.jpg",
  "leg": "Le grand rouleau d’Isaïe, un manuscrit antique (ici, le chapitre 53)",
  "par": "photo d’Ardon Bar-Hama",
  "lic": "domaine public",
  "licurl": ""
 },
 "tomsawyer": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Tom_Sawyer_1876_frontispiece.jpg/960px-Tom_Sawyer_1876_frontispiece.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Tom_Sawyer_1876_frontispiece.jpg",
  "leg": "Tom Sawyer dans l’édition de 1876",
  "par": "True Williams",
  "lic": "domaine public",
  "licurl": ""
 },
 "nicemorning": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/1950_Ferrari_166_MM_Touring_Barchetta_Goodwood%2C_2009_%2801%29.jpg/960px-1950_Ferrari_166_MM_Touring_Barchetta_Goodwood%2C_2009_%2801%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:1950_Ferrari_166_MM_Touring_Barchetta_Goodwood,_2009_(01).jpg",
  "leg": "Une Ferrari 166 MM Barchetta, la voiture de la chanson",
  "par": "Bahnfrend",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "usa": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Whelan%27s_Drug_Store%2C_44th_Street_and_Eighth_Avenue%2C_Manhattan_%28NYPL_b13668355-482744%29.jpg/960px-Whelan%27s_Drug_Store%2C_44th_Street_and_Eighth_Avenue%2C_Manhattan_%28NYPL_b13668355-482744%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Whelan%27s_Drug_Store,_44th_Street_and_Eighth_Avenue,_Manhattan_(NYPL_b13668355-482744).jpg",
  "leg": "Un commerce de New York dans les années 1930",
  "par": "Berenice Abbott",
  "lic": "domaine public",
  "licurl": ""
 },
 "moonchild": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Caspar_David_Friedrich_-_Mondaufgang_%C3%BCber_dem_Meer.jpg/960px-Caspar_David_Friedrich_-_Mondaufgang_%C3%BCber_dem_Meer.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Mondaufgang_%C3%BCber_dem_Meer.jpg",
  "leg": "Lever de lune sur la mer (image d’ambiance)",
  "par": "Caspar David Friedrich",
  "lic": "domaine public",
  "licurl": ""
 },
 "carousel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Antique_carousel_horse.jpg/960px-Antique_carousel_horse.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Antique_carousel_horse.jpg",
  "leg": "Un ancien cheval de manège",
  "par": "EWilson",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "yyz": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/YYZ_Aerial.jpg/960px-YYZ_Aerial.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:YYZ_Aerial.jpg",
  "leg": "L’aéroport de Toronto vu du ciel",
  "par": "Buffyjossdollhouse",
  "lic": "domaine public",
  "licurl": ""
 },
 "spanishcity": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Spanish_City%2C_Whitley_Bay_%28geograph_7492725%29.jpg/960px-Spanish_City%2C_Whitley_Bay_%28geograph_7492725%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Spanish_City,_Whitley_Bay_(geograph_7492725).jpg",
  "leg": "La Spanish City aujourd’hui",
  "par": "Geoff Holland",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "watertalk": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Drop-of-water-condensation-pattern-backgrounds-textures.jpg/960px-Drop-of-water-condensation-pattern-backgrounds-textures.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Drop-of-water-condensation-pattern-backgrounds-textures.jpg",
  "leg": "Des gouttes d’eau (image d’ambiance)",
  "par": "Rupert Kittinger-Sereinig",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "batailleangleterre": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Spitfire_and_He_111_during_Battle_of_Britain_1940.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Spitfire_and_He_111_during_Battle_of_Britain_1940.jpg",
  "leg": "Un chasseur britannique Spitfire et un bombardier allemand, 1940",
  "par": "Forces armées australiennes",
  "lic": "domaine public",
  "licurl": ""
 },
 "aceshighfilm": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Royal_Aircraft_Factory_SE5a_%27F904%27_(G-EBIA)_(12850563043).jpg/960px-Royal_Aircraft_Factory_SE5a_%27F904%27_(G-EBIA)_(12850563043).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Royal_Aircraft_Factory_SE5a_'F904'_(G-EBIA)_(12850563043).jpg",
  "leg": "Un chasseur britannique de la Première Guerre mondiale",
  "par": "Alan Wilson",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "churchillplages": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Dunkirk_26-29_May_1940_NYP68075.jpg/960px-Dunkirk_26-29_May_1940_NYP68075.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Dunkirk_26-29_May_1940_NYP68075.jpg",
  "leg": "Des soldats attendent d’être évacués de Dunkerque, mai 1940",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "dispatches": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/UH-1D_air_assault_during_Operation_Wahiawa.jpg/960px-UH-1D_air_assault_during_Operation_Wahiawa.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:UH-1D_air_assault_during_Operation_Wahiawa.jpg",
  "leg": "Des hélicoptères américains pendant la guerre du Viêt Nam",
  "par": "James K. F. Dung",
  "lic": "domaine public",
  "licurl": ""
 },
 "bergenbelsen": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Gedenkst%C3%A4tte_KZ_Bergen-Belsen_IMG_8407.jpg/960px-Gedenkst%C3%A4tte_KZ_Bergen-Belsen_IMG_8407.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gedenkstätte_KZ_Bergen-Belsen_IMG_8407.jpg",
  "leg": "Le mémorial de Bergen-Belsen",
  "par": "Losch",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "pouleoeufsor": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/The_Goose_That_Laid_the_Golden_Eggs_-_Project_Gutenberg_etext_19994.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:The_Goose_That_Laid_the_Golden_Eggs_-_Project_Gutenberg_etext_19994.jpg",
  "leg": "L’oie aux œufs d’or, dans un livre de fables",
  "par": "Milo Winter",
  "lic": "domaine public",
  "licurl": ""
 },
 "davidgoliath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/071A.David_Slays_Goliath.jpg/960px-071A.David_Slays_Goliath.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:071A.David_Slays_Goliath.jpg",
  "leg": "David et Goliath, gravure",
  "par": "Gustave Doré",
  "lic": "domaine public",
  "licurl": ""
 },
 "duellistes": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Duel_au_sabre_(L%C3%A9on_Chwistek_(%C3%A0_g.)%2C_W%C5%82adys%C5%82aw_Dunin-Borkowski%2C_pr%C3%A8s_du_Champ-de-Mars_%C3%A0_Paris%2C_le_06_avril_1914)_-_btv1b90413794.jpg/960px-Duel_au_sabre_(L%C3%A9on_Chwistek_(%C3%A0_g.)%2C_W%C5%82adys%C5%82aw_Dunin-Borkowski%2C_pr%C3%A8s_du_Champ-de-Mars_%C3%A0_Paris%2C_le_06_avril_1914)_-_btv1b90413794.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Duel_au_sabre_(Léon_Chwistek_(à_g.),_Władysław_Dunin-Borkowski,_près_du_Champ-de-Mars_à_Paris,_le_06_avril_1914)_-_btv1b90413794.jpg",
  "leg": "Un vrai duel au sabre, à Paris, en 1914",
  "par": "Agence Meurisse",
  "lic": "domaine public",
  "licurl": ""
 },
 "leprisonnier": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Portmeirion%2C_Wales_(49828526636).jpg/960px-Portmeirion%2C_Wales_(49828526636).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Portmeirion,_Wales_(49828526636).jpg",
  "leg": "Portmeirion, au pays de Galles, où la série a été tournée",
  "par": "Mike McBey",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "pharaon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Templo_de_Rams%C3%A9s_II%2C_Abu_Simbel%2C_Egipto%2C_2022-04-02%2C_DD_03.jpg/960px-Templo_de_Rams%C3%A9s_II%2C_Abu_Simbel%2C_Egipto%2C_2022-04-02%2C_DD_03.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Templo_de_Ramsés_II,_Abu_Simbel,_Egipto,_2022-04-02,_DD_03.jpg",
  "leg": "Le temple du pharaon Ramsès II, à Abou Simbel",
  "par": "Diego Delso",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "osiris": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Osiris-tomb-of-Nefertari.jpg/960px-Osiris-tomb-of-Nefertari.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Osiris-tomb-of-Nefertari.jpg",
  "leg": "Osiris, dans la tombe de la reine Néfertari",
  "par": "mursal",
  "lic": "domaine public",
  "licurl": ""
 },
 "oeilhorus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Wedjat_Eye_Amulet_MET_11.215.128.jpg/960px-Wedjat_Eye_Amulet_MET_11.215.128.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Wedjat_Eye_Amulet_MET_11.215.128.jpg",
  "leg": "Une amulette en forme d’œil d’Horus",
  "par": "Metropolitan Museum of Art",
  "lic": "CC0",
  "licurl": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "vieuxmarin": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Rime_of_the_Ancient_Mariner-Albatross-Dore.jpg/960px-Rime_of_the_Ancient_Mariner-Albatross-Dore.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Rime_of_the_Ancient_Mariner-Albatross-Dore.jpg",
  "leg": "L’albatros et l’équipage, gravure pour le poème",
  "par": "Gustave Doré",
  "lic": "domaine public",
  "licurl": ""
 },
 "aiglesattaquent": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Castillo_de_Hohenwerfen%2C_Werfen%2C_Austria%2C_2019-05-17%2C_DD_143-149_PAN.jpg/960px-Castillo_de_Hohenwerfen%2C_Werfen%2C_Austria%2C_2019-05-17%2C_DD_143-149_PAN.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Castillo_de_Hohenwerfen,_Werfen,_Austria,_2019-05-17,_DD_143-149_PAN.jpg",
  "leg": "Le château de Hohenwerfen, en Autriche, où le film a été tourné",
  "par": "Diego Delso",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "chestertonhymne": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Gilbert_Chesterton.jpg/960px-Gilbert_Chesterton.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gilbert_Chesterton.jpg",
  "leg": "L’écrivain G. K. Chesterton",
  "par": "Ernest Herbert Mills",
  "lic": "domaine public",
  "licurl": ""
 },
 "pendutarot": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/RWS_Tarot_12_Hanged_Man.jpg/960px-RWS_Tarot_12_Hanged_Man.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:RWS_Tarot_12_Hanged_Man.jpg",
  "leg": "Le Pendu, carte d’un tarot anglais",
  "par": "Pamela Colman Smith",
  "lic": "domaine public",
  "licurl": ""
 },
 "kundalini": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Yogin_in_meditation_chakras_kundalini_snake.jpg/960px-Yogin_in_meditation_chakras_kundalini_snake.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Yogin_in_meditation_chakras_kundalini_snake.jpg",
  "leg": "Un yogi et les points d’énergie de son corps, peinture indienne",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "crowley": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Aleister_Crowley.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Aleister_Crowley.jpg",
  "leg": "Aleister Crowley",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "nostradamus": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Nostradamus_by_Cesar.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Nostradamus_by_Cesar.jpg",
  "leg": "Nostradamus, peint par son fils",
  "par": "César de Notre-Dame",
  "lic": "domaine public",
  "licurl": ""
 },
 "brigadelegere": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Charge_of_the_Light_Brigade%2C_Balaclava%2C_25_October_1854.jpg/960px-Charge_of_the_Light_Brigade%2C_Balaclava%2C_25_October_1854.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Charge_of_the_Light_Brigade,_Balaclava,_25_October_1854.jpg",
  "leg": "La charge de la brigade légère, tableau de 1894",
  "par": "Richard Caton Woodville Jr.",
  "lic": "domaine public",
  "licurl": ""
 },
 "tennysoncharge": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Alfred%2C_Lord_Tennyson_by_Julia_Margaret_Cameron_-_Original.jpg/960px-Alfred%2C_Lord_Tennyson_by_Julia_Margaret_Cameron_-_Original.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Alfred,_Lord_Tennyson_by_Julia_Margaret_Cameron_-_Original.jpg",
  "leg": "Le poète Alfred Tennyson",
  "par": "Julia Margaret Cameron",
  "lic": "domaine public",
  "licurl": ""
 },
 "backmasking": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Revox_B77_reel-to-reel_audio_tape_recorder%2C_ca._1977_(cropped_and_edited).jpg/960px-Revox_B77_reel-to-reel_audio_tape_recorder%2C_ca._1977_(cropped_and_edited).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Revox_B77_reel-to-reel_audio_tape_recorder,_ca._1977_(cropped_and_edited).jpg",
  "leg": "Un magnétophone à bande des années 1970",
  "par": "touhotus",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0"
 },
 "guerredufeu": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/History_of_Inventions_USNM_03_Making_Fire_by_Friction_(cropped).jpg/960px-History_of_Inventions_USNM_03_Making_Fire_by_Friction_(cropped).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:History_of_Inventions_USNM_03_Making_Fire_by_Friction_(cropped).jpg",
  "leg": "Un homme allume un feu en frottant du bois",
  "par": "Smithsonian Institution",
  "lic": "domaine public",
  "licurl": ""
 },
 "musashi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Miyamoto_Musashi_Self-Portrait.jpg/960px-Miyamoto_Musashi_Self-Portrait.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Miyamoto_Musashi_Self-Portrait.jpg",
  "leg": "Musashi et ses deux sabres, autoportrait",
  "par": "Miyamoto Musashi",
  "lic": "domaine public",
  "licurl": ""
 },
 "cinqanneaux": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Reigand%C5%8D.jpg/960px-Reigand%C5%8D.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Reigandō.jpg",
  "leg": "La grotte où Musashi aurait écrit son livre",
  "par": "STA3816",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0"
 },
 "mishimaacier": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Yukio_Mishima%2C_1955.jpg/960px-Yukio_Mishima%2C_1955.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Yukio_Mishima,_1955.jpg",
  "leg": "Yukio Mishima en 1955",
  "par": "Ken Domon",
  "lic": "domaine public",
  "licurl": ""
 },
 "dune": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Sossusvlei_sand_dunes.jpg/960px-Sossusvlei_sand_dunes.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Sossusvlei_sand_dunes.jpg",
  "leg": "Les dunes du désert du Namib",
  "par": "Winfried Bruenken",
  "lic": "CC BY-SA 2.5",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.5"
 },
 "vikings": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Nicholas_Roerich%2C_Guests_from_Overseas.jpg/960px-Nicholas_Roerich%2C_Guests_from_Overseas.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Nicholas_Roerich,_Guests_from_Overseas.jpg",
  "leg": "Des Vikings en bateau, tableau de 1901",
  "par": "Nicolas Roerich",
  "lic": "domaine public",
  "licurl": ""
 },
 "anglosaxons": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Replica_of_the_Anglo_Saxon_helmet_found_at_Sutton_Hoo_-_geograph.org.uk_-_5895236.jpg/960px-Replica_of_the_Anglo_Saxon_helmet_found_at_Sutton_Hoo_-_geograph.org.uk_-_5895236.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Replica_of_the_Anglo_Saxon_helmet_found_at_Sutton_Hoo_-_geograph.org.uk_-_5895236.jpg",
  "leg": "Copie d’un casque anglo-saxon trouvé à Sutton Hoo, en Angleterre",
  "par": "Neil Theasby",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0"
 },
 "villagedamnes": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Letchmore_Heath.jpg/960px-Letchmore_Heath.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Letchmore_Heath.jpg",
  "leg": "Letchmore Heath, le village anglais où le film a été tourné",
  "par": "Welkinridge",
  "lic": "domaine public",
  "licurl": ""
 },
 "tamoshanter": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Tam_O%27Shanter-Delacroix.jpg/960px-Tam_O%27Shanter-Delacroix.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Tam_O'Shanter-Delacroix.jpg",
  "leg": "Tam poursuivi par les sorcières, tableau de Delacroix",
  "par": "Eugène Delacroix",
  "lic": "domaine public",
  "licurl": ""
 },
 "nosferatufilm": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Nosferatu_(1922)_-_Count_Orlok_Standing_In_A_Wooden_Doorway_(Greyscale).png/960px-Nosferatu_(1922)_-_Count_Orlok_Standing_In_A_Wooden_Doorway_(Greyscale).png",
  "page": "https://commons.wikimedia.org/wiki/File:Nosferatu_(1922)_-_Count_Orlok_Standing_In_A_Wooden_Doorway_(Greyscale).png",
  "leg": "Nosferatu, le vampire du film",
  "par": "F. W. Murnau",
  "lic": "domaine public",
  "licurl": ""
 },
 "guerresindiennes": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Cavalry_Charge_on_the_Southern_Plains.jpg/960px-Cavalry_Charge_on_the_Southern_Plains.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Cavalry_Charge_on_the_Southern_Plains.jpg",
  "leg": "La cavalerie américaine dans les Plaines, tableau de Remington",
  "par": "Frederic Remington",
  "lic": "domaine public",
  "licurl": ""
 },
 "louislamour": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Louis_L%27Amour_1970.jpg/960px-Louis_L%27Amour_1970.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Louis_L'Amour_1970.jpg",
  "leg": "Louis L’Amour en 1970",
  "par": "Thomas J. Kravitz, Los Angeles Times",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0"
 },
 "cris": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Group_of_Crees_(HS85-10-27756).jpg/960px-Group_of_Crees_(HS85-10-27756).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Group_of_Crees_(HS85-10-27756).jpg",
  "leg": "Un groupe de Cris devant un tipi",
  "par": "A. W. Gelston",
  "lic": "domaine public",
  "licurl": ""
 },
 "idesdemars": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Vincenzo_Camuccini_-_La_morte_di_Cesare.jpg/960px-Vincenzo_Camuccini_-_La_morte_di_Cesare.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Vincenzo_Camuccini_-_La_morte_di_Cesare.jpg",
  "leg": "La mort de Jules César",
  "par": "Vincenzo Camuccini",
  "lic": "domaine public",
  "licurl": ""
 },
 "ruemorgue": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Murders-in-the-Rue-Morgue-1841.jpg/960px-Murders-in-the-Rue-Morgue-1841.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Murders-in-the-Rue-Morgue-1841.jpg",
  "leg": "La première page de la nouvelle, dans un magazine de 1841",
  "par": "Graham’s Magazine",
  "lic": "domaine public",
  "licurl": ""
 },
 "gengiskhan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/YuanEmperorAlbumGenghisPortrait_(crop).jpg/960px-YuanEmperorAlbumGenghisPortrait_(crop).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumGenghisPortrait_(crop).jpg",
  "leg": "Gengis Khan, portrait peint après sa mort",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "filsprodigue": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg/960px-Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg",
  "leg": "Le retour du fils prodigue, tableau de Rembrandt",
  "par": "Rembrandt",
  "lic": "domaine public",
  "licurl": ""
 },
 "lamia": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Lamia_and_the_Soldier.jpg/960px-Lamia_and_the_Soldier.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Lamia_and_the_Soldier.jpg",
  "leg": "Lamia et un soldat, tableau de 1905",
  "par": "John William Waterhouse",
  "lic": "domaine public",
  "licurl": ""
 },
 "purgatoire": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Carracci-Purgatory.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Carracci-Purgatory.jpg",
  "leg": "Un ange vient chercher des âmes au purgatoire",
  "par": "Ludovico Carracci",
  "lic": "domaine public",
  "licurl": ""
 },
 "fantomeopera": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Lon_Chaney_as_The_Phantom.jpg/960px-Lon_Chaney_as_The_Phantom.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Lon_Chaney_as_The_Phantom.jpg",
  "leg": "Le Fantôme dans le film de 1925",
  "par": "Universal Pictures",
  "lic": "domaine public",
  "licurl": ""
 },
 "transylvanie": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Bran_Castle%2C_Transylvania_(2023).jpg/960px-Bran_Castle%2C_Transylvania_(2023).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Bran_Castle,_Transylvania_(2023).jpg",
  "leg": "Le château de Bran, surnommé le château de Dracula",
  "par": "Paul Colin Hennig",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "draculalivre": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Dracula_1st_ed_cover_reproduction.jpg/960px-Dracula_1st_ed_cover_reproduction.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Dracula_1st_ed_cover_reproduction.jpg",
  "leg": "La couverture du livre en 1897",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "viergedefer": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Vierge_de_fer_Nuremberg.JPG/960px-Vierge_de_fer_Nuremberg.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:Vierge_de_fer_Nuremberg.JPG",
  "leg": "Une vierge de fer, gravure ancienne",
  "par": "Graveur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "cetaitdemain": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/H._G._Wells%2C_c.1890.jpg/960px-H._G._Wells%2C_c.1890.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:H._G._Wells,_c.1890.jpg",
  "leg": "Le vrai H. G. Wells, héros du film, vers 1890",
  "par": "Frederick Hollyer",
  "lic": "domaine public",
  "licurl": ""
 },
 "mortimminente": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Hieronymus_Bosch_013.jpg/960px-Hieronymus_Bosch_013.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Hieronymus_Bosch_013.jpg",
  "leg": "Le tunnel de lumière peint par Jérôme Bosch, vers 1500",
  "par": "Jérôme Bosch",
  "lic": "domaine public",
  "licurl": ""
 },
 "franklin": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Fran%C3%A7ois_Etienne_Musin_(1820-1888)_-_HMS_%27Erebus%27_in_the_Ice%2C_1846_-_BHC3325_-_Royal_Museums_Greenwich.jpg/960px-Fran%C3%A7ois_Etienne_Musin_(1820-1888)_-_HMS_%27Erebus%27_in_the_Ice%2C_1846_-_BHC3325_-_Royal_Museums_Greenwich.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:François_Etienne_Musin_(1820-1888)_-_HMS_'Erebus'_in_the_Ice,_1846_-_BHC3325_-_Royal_Museums_Greenwich.jpg",
  "leg": "L’Erebus, un des deux navires, dans les glaces",
  "par": "François Musin",
  "lic": "domaine public",
  "licurl": ""
 },
 "terreetrangere": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Robert_A_Heinlein_5311_(filtered).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Robert_A_Heinlein_5311_(filtered).jpg",
  "leg": "L’auteur, Robert A. Heinlein, en 1953",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "alexandre": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Alexander_the_Great_mosaic.jpg/960px-Alexander_the_Great_mosaic.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Alexander_the_Great_mosaic.jpg",
  "leg": "Alexandre sur une mosaïque trouvée à Pompéi",
  "par": "Auteur inconnu",
  "lic": "domaine public",
  "licurl": ""
 },
 "philippe2": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Benjamin_Robert_Haydon_(1786-1846)_-_Alexander_the_Great_(356%E2%80%93323_BC)%2C_Taming_Bucephalus_-_485149_-_National_Trust.jpg/960px-Benjamin_Robert_Haydon_(1786-1846)_-_Alexander_the_Great_(356%E2%80%93323_BC)%2C_Taming_Bucephalus_-_485149_-_National_Trust.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Benjamin_Robert_Haydon_(1786-1846)_-_Alexander_the_Great_(356–323_BC),_Taming_Bucephalus_-_485149_-_National_Trust.jpg",
  "leg": "Le jeune Alexandre sur Bucéphale, devant la cour de son père",
  "par": "Benjamin Robert Haydon",
  "lic": "domaine public",
  "licurl": ""
 },
 "darius3": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Battle_of_Issus_mosaic_(from_Pompeii).jpg/960px-Battle_of_Issus_mosaic_(from_Pompeii).jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Battle_of_Issus_mosaic_(from_Pompeii).jpg",
  "leg": "Darius sur son char, à droite, face à Alexandre",
  "par": "Yair Haklai",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "gaugameles": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Jacques_Courtois_-_Alexander_the_Great%2C_victorious_over_Darius_at_the_battle_of_Gaugamela.jpg/960px-Jacques_Courtois_-_Alexander_the_Great%2C_victorious_over_Darius_at_the_battle_of_Gaugamela.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Jacques_Courtois_-_Alexander_the_Great,_victorious_over_Darius_at_the_battle_of_Gaugamela.jpg",
  "leg": "La bataille vue par un peintre du 17e siècle",
  "par": "Jacques Courtois",
  "lic": "domaine public",
  "licurl": ""
 },
 "alexandrie": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Lighthouse_-_Thiersch.png/960px-Lighthouse_-_Thiersch.png",
  "page": "https://commons.wikimedia.org/wiki/File:Lighthouse_-_Thiersch.png",
  "leg": "Le phare d’Alexandrie, dessiné d’après les textes anciens",
  "par": "Hermann Thiersch",
  "lic": "domaine public",
  "licurl": ""
 },
 "persepolis": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Persepolis_%E2%80%93_Gate_of_All_Nations_01.jpg/960px-Persepolis_%E2%80%93_Gate_of_All_Nations_01.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Persepolis_–_Gate_of_All_Nations_01.jpg",
  "leg": "La porte de Toutes les Nations, à Persépolis",
  "par": "Skot",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0"
 },
 "noeudgordien": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Alexander_cuts_the_Gordian_Knot.jpg/960px-Alexander_cuts_the_Gordian_Knot.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Alexander_cuts_the_Gordian_Knot.jpg",
  "leg": "Alexandre tranche le nœud gordien",
  "par": "Jean-Simon Berthélemy",
  "lic": "domaine public",
  "licurl": ""
 }
};
// Vidéo officielle de l’album et image de la référence principale
const YT={
 "somewhereintime": [
  "Ij99dud8-0A",
  "alexandre",
  "Le clip officiel de « Wasted Years »."
 ],
 "ironmaiden1980": [
  "0CHW09rHyiI",
  "fantomeopera",
  "La piste officielle de « Phantom of the Opera »."
 ],
 "killers": [
  "io4ObwuO24w",
  "gengiskhan",
  "« Wrathchild » en concert à Londres, sur la chaîne officielle du groupe."
 ],
 "numberofthebeast": [
  "WxnN05vOuSM",
  "nosferatufilm",
  "Le clip officiel de « The Number of the Beast »."
 ],
 "pieceofmind": [
  "X4bgXH3sJ2Q",
  "brigadelegere",
  "Le clip officiel de « The Trooper »."
 ],
 "powerslave": [
  "Xg9aQvjMS60",
  "pharaon",
  "Le clip officiel d’« Aces High »."
 ],
 "communique": [
  "BlD6jCGVU4A",
  "cuttysark",
  "Le clip officiel de « Lady Writer »."
 ],
 "direstraits1978": [
  "h0ffIJ7ZO4U",
  "dixieland",
  "Le clip officiel de « Sultans of Swing »."
 ],
 "oneverystreet": [
  "BUavFsfbFv8",
  "elvis",
  "Le clip officiel de Calling Elvis."
 ],
 "loveovergold": [
  "P9K27HvhDxA",
  "telegraphroad",
  "Le clip officiel de Private Investigations."
 ],
 "brothersinarms": [
  "jhdFe3evXpk",
  "malouines",
  "Le clip officiel de Brothers in Arms."
 ],
 "lostinspace1": [
  "o26SlmROH5Q",
  "avalon",
  "Le clip officiel de Lost in Space."
 ],
 "lostinspace2": [
  "qTZRhSvpGvA",
  "dernierrivage",
  "La reprise d’Ultravox, en version officielle."
 ],
 "herebedragons": [
  "SNEdqMFkXO4",
  "icidragons",
  "Le clip officiel de Creepshow."
 ],
 "moonflower": [
  "pLZ_za4a-88",
  "fleurdelune",
  "Le clip officiel de The Moonflower Society."
 ],
 "moonglow": [
  "Mk0FTHqmO9o",
  "grimshaw",
  "Le clip officiel de Moonglow."
 ],
 "ghostlights": [
  "4w_58CQWHFQ",
  "feuxfollets",
  "Le clip officiel de Mystery of a Blood Red Rose."
 ],
 "mysteryoftime": [
  "5oeuqm5j2aA",
  "tourbabel",
  "Le clip officiel de Sleepwalking."
 ],
 "angelofbabylon": [
  "VjWBBvzfSVs",
  "arcadie",
  "La piste officielle d’Angel of Babylon. YouTube la bloque dans certains pays."
 ],
 "wickedsymphony": [
  "quH_vUCdy2o",
  "souffledivin",
  "Le clip officiel de Dying for an Angel."
 ],
 "scarecrow": [
  "aC-FqllS6Ls",
  "faust",
  "Le clip officiel de Carry Me Over."
 ],
 "metalopera2": [
  "kuQCeNyFr5c",
  "arbreconnaissance",
  "La piste officielle de The Seven Angels. YouTube la bloque dans certains pays."
 ],
 "metalopera": [
  "JumE_BqD_7o",
  "malleus",
  "La piste officielle de Reach Out for the Light. YouTube la bloque dans certains pays."
 ],
 "whenforever": [
  "0xddGIPHENI",
  "chamanisme",
  "Le clip officiel de la chanson."
 ],
 "rescue": [
  "AbYNgyj1UXM?playlist=xCQmJL01Voc",
  "etapesdeuil",
  "Les clips de Brand New Me et de Gone Too Soon."
 ],
 "origins": [
  "DzuBg6FJH34",
  "narcisse",
  "Le clip d’Ego, parties 1 et 2."
 ],
 "immortal": [
  "L9frs5Jco9c",
  "magicienoz",
  "Le clip d’In the Dark, sur la chaîne officielle du chanteur."
 ],
 "reason": [
  "LwaWb6f_bgI",
  "sitar",
  "Le clip de Reason, sur la chaîne officielle du groupe."
 ],
 "ritual": [
  "JA3vMBxLeMY?playlist=kGDOqBohozA",
  "chamanisme",
  "Les deux clips de l’album, sur la chaîne officielle du groupe."
 ],
 "cyclesofpain": [
  "64YSuGo_QKQ?playlist=x_kH0Php1sA,sqDmeRZpjAI,H-aXHlhi6Tc",
  "vidassecas",
  "Des clips de l’album, en version officielle."
 ],
 "omni2018": [
  "B-FfcCUBdTc?playlist=TBV56Ky_LKo,4AFW_hcveQ4,z9AhILzH0oY,Dgor7ZuG9nU,0RvRRZeMNWc",
  "etoilesneutrons",
  "Des chansons de l’album, en version officielle."
 ],
 "secretgarden": [
  "0wIqIRK5ynM?playlist=4VIteJzGCr8,yp1vXOiKVgk,s99o09I7jNs,-SHcPw4Rfjo,X3SHwWc4_0Q,OAcojr7WZ0o,362XpqvJiUQ,SOK5jxj0MT8,bpvkkQXyt-c",
  "synchronicite",
  "Des chansons de l’album, en version officielle."
 ],
 "auroraconsurgens": [
  "0sSH_eP9zwk?playlist=7sxPCgPwOmc,O1Ca0BK8fZM,aca47S_j-1k,qgKxLOnwiXY,WNGdpPYa-5U,ztEKvbVe970,Vb_LeHfMNnc",
  "auroralivre",
  "Des chansons de l’album, sur la chaîne officielle du groupe."
 ],
 "huntersandprey": [
  "-peXQou3joQ?list=OLAK5uy_ndK3HSKsNFDj8rFR29g_-BL5pFu4LEazY",
  "provchasse",
  "Le disque complet, sur la chaîne officielle du groupe."
 ],
 "rebirth": [
  "RLPNmD88f3E?playlist=tDU-G4o0XV8,w7x73ZN2IWw,QKolvVB9lGE,kMxThvH-6Tw,NBJPtRlgHYI,UEI32VzuzBI,oH8iUGQZAKM,UNOkg6Ffzb0,D5egqmK7EsM",
  "phenix",
  "Les chansons de l’album, sur la chaîne officielle du groupe."
 ],
 "fireworks": [
  "txMKLjEVS3c?playlist=RJqJxcxRMuk,oJn3sfAD3JA,t7W6IbyrLfw,5HhuS-PmRNs,1EabS717e-M,Hiw89fMHGHw,VUYDCrJ56XU,Qfa1oiTEjBM,ImBlEZw8vFM",
  "feuartifice",
  "Les chansons de l’album, sur la chaîne officielle du groupe."
 ],
 "freedomcall": [
  "dy31tcSGNXQ?list=OLAK5uy_lhkjJIazBuP_OWuqiNt0d4Ne-2vmHlCHc",
  "esclavagebresil",
  "Le disque complet, sur la chaîne officielle du groupe."
 ],
 "angelscry": [
  "TBegfRKsgtA?playlist=LqaDmOLRhME,r8-mF4l-07o,YrNoS0RPeeg,KYwTvl7xhFk,Lnu2Ko22UtA,pN-pE31-7xk,wyI-3fMQq6Q,rbsG6q2dEVU,px8Ca6bYKh4",
  "hurlevent",
  "Les chansons de l’album, sur la chaîne officielle du groupe."
 ],
 "templeofshadows": [
  "1kcvj1BW9p8?playlist=tk0kFrVaSSM,9eNwZlvY04Y,u-zy_vIDefM,7SM-p6hlPK4,o1Dzqn7Nl80,BRqtTPHMtXI,EEamaweDPJQ,AXEn5SFkhJs,llnLfGhcuOE,nsWmD66bUpg,o_XVycODotg",
  "dieuleveut",
  "Les chansons de l’album, sur la chaîne officielle du groupe."
 ],
 "holyland": [
  "GW-F6Ri3feg?list=OLAK5uy_m0w-TaUa4Dpc-zR8-0oMd885Ke5mN8nzk",
  "bresil1500",
  "L’album complet, sur la chaîne officielle du groupe."
 ],
 "aqua": [
  "rzguy0yAmIo",
  "tempete",
  "L’album complet, remixé en 2020, sur la chaîne officielle du groupe."
 ],
 "war": [
  "nGWZYA4gwFc",
  "bloodysunday",
  "Le lecteur joue « Seconds »."
 ],
 "nyc": [
  "GlwuwEx2zLA",
  "attica",
  "Le lecteur joue « New York City »."
 ],
 "ireland": [
  "P_O3cCs9qmM",
  "bloodysunday",
  "L’image du lecteur est celle de l’album Wild Life, réédité en 2018 avec ce titre en plus."
 ],
 "seventhson": [
  "ZjphaXXEU9o",
  "moonchild",
  "Le lecteur joue « Seventh Son of a Seventh Son »."
 ],
 "moving": [
  "QJ4-9tAf9UQ",
  "tomsawyer",
  "Le lecteur joue « Tom Sawyer »."
 ],
 "movies": [
  "67bIRyqCcrM",
  "romeo",
  "Le lecteur joue « Solid Rock »."
 ]
};
