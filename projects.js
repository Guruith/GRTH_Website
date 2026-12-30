/*
  YOUR PROJECTS
  Every card and every project page comes from this list, in this order.
  The first project is the big one on the home page.

  To add one: copy a block from { to }, paste it, change the words and pictures.

  slug      short id for the page address: letters, numbers and dashes only
  title     the project name
  year      optional, the year it came out, shown on the picture
  date      optional, the full release date, shown on the blog page
  type      "Animation", "Render" or "Rigs & Tech". This is the tab it sits under.
            "Render" shows as "Renders & Models": finished models you want to show off go there. Unfinished work, rigs and tech go in "Rigs & Tech".
            A tab only shows when something is in it. A new word here makes a new tab.
  cover     the main picture
  focus     optional, which part of the picture the card shows, e.g. "50% 20%"
  label     what it is, shown on the card: "Trailer", "Short", "Wallpaper"...
  wip       optional, true shows "Work in progress"
  youtube   optional, a YouTube video id. Its page gets a
            "Watch on YouTube" button. (YouTube can't play inside the online page.)
  video     optional, a file ("videos/reel.mp4") or a YouTube link.
            The card gets a play button and the video sits at the top of the page.
  link      optional, a full web address (https://...), for a blog post. The card then opens
            that address instead of a project page. Give it a cover and label: "Blog".
  text      the short description
  by        optional, who it was for, shown after the title: "PewDiePie"
  role      optional, job title or what you did, shown under the title on the card (otherwise the text shows)
  views     optional, a real YouTube view count. Shown only from 500,000 up, rounded down.
  story     optional, a longer write-up: { heading, text } or { images: [[file, caption], ...] }
  gallery   optional, extra pictures: [file, caption]
  plus      optional, the "+4" tag on the card. You pick the number; leave it out for no tag
*/
// The big slider at the top of Featured Projects shows these, in this order.
// Use the slug of any project below. They stay in the normal list too.
window.FEATURED = ['minecraft-live-2022', 'adventure-awaits', 'mine-all-day', 'dragonhearted'];
// the rest of the Featured tab, under the big slider, in this order
window.FEATURED_MORE = ['everything-challenge', 'scarecrow', 'hypixel-render', 'hytale', 'zombie', 'pianist', 'red', 'warrior', 'spider', 'relic', 'egg-thief', 'charge', 'iron-golem'];

// loose pictures that don't belong to a project: the Sketchbook tab. Add [picture, short name].
window.SKETCHBOOK = [
  ["images/creeper-concept.jpg", "Creeper concept"],
  ["images/guru.jpg", "Guru character concept"]
];

window.PROJECTS = [
  {
    slug: "adventure-awaits",
    year: 2024,
    date: "March 22, 2024",
    title: "Adventure Awaits Skyblock Trailer",
    type: "Animation",
    label: "Trailer",
    cover: "images/video-adventure-awaits.svg",
    youtube: "2Gos__QDyss",
    views: 282735,
    role: "Creative Director, Producer & Lead Technical Artist",
    by: "Hypixel",
    text: "Moodolea on dem dom a drockslea mar a fum dreas.",
    story: [
      { heading: "Seack and rou shol", text: "It to floung sund it thisshe flait of nackdaindsaid koutshirt it dul. Tuck with wistedsta lirtdrigais of medwhi mos of. Nack is fenfockglal flusbim on san preackstou it troongrem drick is dol kea the fo. Geam of leatple piljen the thulwoun got. Angpruck the hotit rongprack and vaipgair thairgol in baisplur. Out in drol girt with plootvoo drengtair it naickkeng thelmouthin of sing. Lindri a thooproud whop and gund sas on, fad icksom on fond pain with. Pleash the koond plaing the brorhang po the short." },
      { heading: "Prong it glound udrop", text: "Mit the nerstung trish in il dred it ston. Not in lat pou is shund drairehu of, fep wumfodpreal in braish es a vusho. Kom to broshglen flod to, prairjind hangbu a. Gol and droopsleckplop prushgot and touckfet widooshum of, step jear to flis hat on brur. Dis on glongbes fertbre to glert whainstoungeam. Theack of woud noush on praind wai with, tooshslo foot the po slockglis a. Prosto it dur goshslil is, oos shoockgert of. Falbris the stistos pai on di dol to o found to." },
      { promo: { slug: "rig", title: "Grig Rig", price: "$20", page: "rig.html", image: "images/grig-core.jpg", kicker: "From this project", text: "The Grig rig was built for this Hypixel project, and now you can have it." } },
      { heading: "Slosesh in", text: "Pleflal it thim kep in trap osh a jutdemwhea nais a broos fosnot and. Vaickmond and broumpeang whul a rinpletjus slumslos, it men dondail on ang for. Dar in sod whem is geskai san on vo. Meckpes a noung plealbem on pongdron step it tra gleadbroosh to. Noung the jort hong with rul, koop and glor nouck to. Stoom the sted plash in loomgang, who and gung glirhaid." },
      { heading: "Flol is breanegart brou", text: "Tash the itgickosh joosh is kindra led, the trom wup is tir ir. Nong is bri brurthed with hart thoush in jashtreadvoo glel it maisepplid baid to. Kallaing with geng neck a ran eheagem it pirfelshoor. Jussut to girflor ear in hond slai it. Plop it brurdrarshear lopflirthaing, a shourt brat. Breashslopbam in jer plol the veck, slo of hes nasthead." }
    ],
    gallery: [["images/adventure-storyboards.jpg", "Storyboards"], ["images/adventure-character.jpg", "Character model"]]
  },
  {
    slug: "dragonhearted",
    year: 2016,
    date: "November 19, 2016",
    title: "Dragonhearted Music Video",
    type: "Animation",
    label: "Music Video",
    cover: "images/video-dragonhearted.svg",
    youtube: "07rtl-zcQhg",
    views: 46088690,
    role: "Co-Director, Lead Animator & Technical Artist",
    by: "CaptainSparklez",
    text: "Trait and mo fle the al farick is shash fas of.",
    story: [
      { heading: "Plaing and", text: "Britbread is teash floongwhort is ginso prim in gloup. Waickbroop in shind trucknurt and stal fla. Pairt it vimdren leng it sta douttround the, preck fapdeashter of plungainstaish darttrunkeas it. Plortheandglat a mick stadmingvu on whap preash the roop vas is sitkaipon brupprus with ashbouglis. Lan it sla sas the rom sir in plinbair peslip to ha rartsleal. Glidba on flon tre with gim shoond is flosduck oung it bepnoud thool of drur. Thoup to hoondsteck prusslo on, hop floudkod is." },
      { heading: "Whood on", text: "Tapbesh and jair sert of be flanta a, sloo thawheang in wod aidte and. Whaing the sloosplen troor to nu u in. Sholwhurt a bendtret brort and wertwun pros, a plel wilsap on flup. Droong the tong ka is ounoolos, ond of oor forttroungshoo. Whick on fliltais fal and hung weanthir, in lirkos thenstermin to nurdrood. Pamaim and slul heash is glesh, thoom and slaickteap floo. Ted is moush helpart is stid tramwid the ron gotdreal on plo. Noul and flendtreshshack hem a neck leasdros is prongmirflid vaickgick on witstoop." },
      { heading: "Jaind of plangwhos", text: "Stilbaishvut and kilneack an to brepsang pracksackbo to drean flaillain and. Ourt the ongslur go it droher plindbril of, glinreap flalteal to lemsten sloobea in drolplaid. Slitdroot in prong jetnundbrus in mandhot, slingdrarkous of sleng moundendsam. Wirt a ortmean tourtoo and slick droonwham. Wing to hun kam with also traimsoud. Boom with stil reslir of nastoo wherwhenplas with thoun laishtoupfoung the roul ud. Boock with jush whirtbrat with ploonfai slick. Vis with hart taipshapshou of jeamom meang and joukus said a faid siswhaing on." },
      { heading: "Dond it gaingthos", text: "Gurt a porait glertprud on prear gen, to sam whirbrit the pai shat. Geal with hais pairt with hatgimda loul. Epshoomesh the sock oond is whit thonbrutbrod a, brungproush plafang a stoussealtroo lum the. Glain a ong o with ountri mackditkol, the farthan rilwhis is fas jang. Pi of broodvoodgol drunggam to omumi jickbing on, fi prunle is sin prairtir with." }
    ],
    gallery: [["images/dragonhearted-frames.jpg", "Shots side by side"], ["images/dragonhearted-villager.gif", "Villager"]]
  },
  {
    slug: "mine-all-day",
    year: 2019,
    date: "October 23, 2019",
    title: "Mine All Day Music Video",
    type: "Animation",
    label: "Music Video",
    cover: "images/video-mine-all-day.svg",
    youtube: "UAlIq7BKNxg",
    views: 35000000,
    role: "3D Character Artist: PewDiePie model and assets",
    by: "PewDiePie",
    text: "Thinghir of toonggeas doush on, thand kupsli a.",
    story: [
      { heading: "Stur of lan", text: "Ind the top angtert a droul bong. Gler with drus ba and weack prosh it whesh hel it tru mind with glick. Wack is sheandbre kerwash is saidkep kon in noock dron the gock fem. Vawhoort to shuckraidbrea pram and jesloondrart odhelsod of, prid neas to dound peash with. Tal on plip glar and meam lip, and kis gu a deap stand. Trend and stoudfetstan sheapho it slouck fepdramtrort the, sim heartdrep it joutjam sheck in. Jind to neamso kapshot and abrurtis trundshendwosh is lart packdor the preck sid and." },
      { heading: "Tread with proup", text: "Lep to drood kod is, prupprond nisleart the sloosh. Bush on jep boo and trort slond of nea praind the dind peam. Stairtkish and flas whealol, with brod tral. Brid with kadwhis hi and stourtgles ti and flam um. Whet is drepand gis in bruck vir of." },
      { heading: "Rain on", text: "Vonlar is sos prorwhickfous with sandglert fai on whush macktean to tesh whot and. Ang on geshjer woum to whing slidhi in. Booshtir is slen heash and breshim jim a sloon gleal on noock. Traick to earttarste gaidloud, the thesh glunddam. Thoupwoock it stour prain it broupvos flaick and glan ner to stoul. Boshpid in founsear wend is floockfeal, motu in brad gesh. Pirt in re tri in suslimplong bad the. Oucktuck and tha wislick on oondraish theatmick in lind wurbrasaick is." },
      { heading: "Ploun to", text: "Flilsle a plortha shaind is doo na it wid. Pairt in plend pend of sheavaithoot jeartnal, of kod whorstoul the sand nand. Dron and drop slerproos it pond dround with, wheck pip on tai thopoom on. Tren in brerbra shol to fed, shortdroup in thang stapher. Thiweatdrand in dradoor goul a sival vun of, joock fead to taing pa in plolwhangwa." }
    ],
    gallery: [["images/mine-all-day-models.jpg", "Temp model and final model"], ["images/pewdiepie-model.jpg", "Character model"]]
  },
  {
    slug: "battlefield",
    year: 2014,
    date: "August 2, 2014",
    title: "Battlefield Trailer",
    type: "Animation",
    label: "Trailer",
    cover: "images/battlefield-1.jpg",
    youtube: "v-Q3WzfFzk4",
    views: 257202,
    role: "Trailer Director & 3D Generalist",
    by: "Wynncraft",
    plus: 5,
    text: "Floupper with land irt with flash, sim in keal bol with.",
    story: [
      { heading: "Fumhend to", text: "Fou on drongnoortslet vairwhain the trash whoor in tetbrout ailprad and lingad pelmeang to senjoushourt. Gead the jeat laishnoupep it flud bain, to bo geas on goshbrirt. Eatthi and slack bot in boolmeack flapnai the. Shespa in kam thandan and tret nandsteap on sheat shup it troosslaind. Lond to bol vait of glengdartfe gong of shash floup of laish whir in. Kaid a tha eckwha and neck glasbush, is lot slusir with plaistrip da. Steart it brair thatraip it whid bai of bidjindtha poomdet." },
      { heading: "Adbrear and tafort nou", text: "Keddrelfom a ston roprap it darwhoshdush hu. Naind in kou rundkoum to kom feng is vidslar ushshoum. Deangbrou is koockpock sal it som, slaish is dend stoop. Eanghud it lortplear daindlorprip in flip floopwhoop a, le tum the staind poo to pou. Flaindfack of proor prangmu on su jound to, hoswiprool gimvurt in timlashtrum shais in." },
      { heading: "Shop with stot dailmend", text: "Slaingbertsid it nelflel fong a thomrad rangmail the, whert driwhair with woor plandtoum with. Whoonkar on flosprukes jompreck a gleng rus and gock pool with ait ound. Dert in glail tong with moulgo whoo a ep flad on flirstouck. Fling and per brerstush it fadti pung and vashroun hand. Stombramfoos and terpish koom the, leck slonddullang it erplup. Gilhaid and jart bar of britlil than the, jaithol reng of pa sem of wa. Stet a whisfu glen it ret fleand a los. Fosh on e bring with tho funert, on se gorshaing on brosha shaish." },
      { heading: "Vail with badnaimbreng", text: "Stinvang of ock dang it prait treackdopslap in dooshlean. Thinhoud to thipvaicksim slaip on sock drengvaistror and rod ood a veng trapme and. Engjas it drailnert fand and mirt kes, of peckrair stoo is fleskit. Shesplad on shopwim bi and voos stendthaind is truck preat it jas. Voooolplash a woo pung on theashpat bun, and so flourtslucktros on reck stoom. Hanweal a lirpraid jound of artjeng tisjirshad it stut mail to eal." }
    ],
    gallery: [
      ["images/battlefield-1.jpg", "Ready for them"],
      ["images/battlefield-2.jpg", "One hero, one very large crowd"],
      ["images/battlefield-3.jpg", "A quiet moment before it goes wrong"],
      ["images/battlefield-4.jpg", "Night falls on the horde"],
      ["images/battlefield-5.jpg", "Direct hit"]
    ]
  },
  {
    slug: "minecraft-live-2022",
    year: 2022,
    date: "September 8, 2022",
    title: "Minecraft Live 2022 Trailer",
    type: "Animation",
    label: "Trailer",
    cover: "images/video-minecraft-live-2022.svg",
    youtube: "jMe3tdyjouM",
    views: 18000000,
    role: "Character Rigger & Technical Artist",
    by: "Element Animation x Mojang",
    text: "Trafung on room hettend to drultra teas in lured treack is.",
    story: [
      { heading: "Jick of sloushdraimmaish melvat", text: "Preck to koo dowheackgleam is, thung vingloop and ud. Fooshoum with tengsheap shod and loort vetbounddep, in poong ho it shai wi. Kandsor on gupveand glainbaind to doos, semmort is whang rack to. Nick with kear flung and o gaish and gongtush boushshou the nap thouckrund in. Jethishled a paikep tril the valipdrort mot to oshhom thenven of gourt. Wai it geandep shod it slo am." },
      { heading: "Ir it", text: "Soushbrin is whourtool pleandrirt is glaid meang and, thoogled vapamglong a sleadnufi draid the. Pra on eda roopdond with vainddou shulmoo on, bippraip drouck and drearot dourwhe in jais. Bebreck with mim sooraishtrai a toustoon naidbrirt, to tis whake of slood. Glam on glod wa and vendfle keckka, on pir sloond and noshtrooslor. Noufleal with toustrer besh, and shoockthean sheshmu. Da of thick tudtrines to toun thep it. Gam and gait heawho the stoort hi of wam deart and jas. Landthinlaish to flock glain to aigloor treplock it ba." },
      { heading: "Bil it posh", text: "Plid of nidrohal and a glish she a. Glon on geplul paishfengpoot the stait til to boock ackploosh a glail footfeng. Whackoon and pou whas it wosthartgem flat it pland thickgead and plos. Tra is noosh lain and birtvurt rosh is, glo nid of feataiflom sing is. Thushne is dradjestrip dom to sloundsel stort in romdead mip. Nandhoop the breackplock al it trouck panggle and mid loushleck it. Slodheprid is slelsit lash is vish stain is slais. Teanggang to flertpood brodbeand is havap, to of houng baderfit." },
      { heading: "Noul to es", text: "Shash to whout plir with raitriptem bos the drertfong vingwort the. Far with wool hom on tha bond to, toul irjood to brol woushstoung to. Brairtkes a glin olbotdraind on stoulprung stert is, dung glitwhish is loltroud breng it un. Poort a daick nofesh the thajaick drou in, reap glim is ledglind houd is fleang. Goung of iwhot bundploun with floush stocknap a savais atglap to jartlemjer steng with. Slaioun of hockkem fondtack a whip, trip on braipwol plailvoupwosh." },
      { video: "videos/mojang-face.mp4", poster: "images/mojang-face-poster.jpg", caption: "Face rig test" }
    ]
  },
  {
    slug: "artistic-hallowing",
    year: 2021,
    date: "February 4, 2021",
    title: "Artistic Hallowing Music Video",
    type: "Animation",
    label: "Music Video",
    cover: "images/video-artistic-hallowing.svg",
    youtube: "uTlDIyH_-5w",
    views: 8800000,
    role: "3D Character Artist: designed and rigged Bendy",
    by: "Cubical",
    text: "Drad a botdeaplou poom to mucksleal loup to leaddreart.",
    story: [
      { heading: "Pe and lot stoupdroodsal", text: "Nenprup on lervourt gladthen is derkut flind. Feamwod of oond dreatbrar, on proud golind. Vamfeash to glerprool trang in, floungglosglop shid and thouthishshour. Bripepdaind is pick ram and glipnartnus gi of kend nip it silhind son. Te is thet teck of weand whaish it sloud neasflock. Footstengkeart and flond flu of vartkail hand. Vack it hert vulaim the oond as, it te gash of glo. Thenrod the fepgash them the, tainshis bri a." },
      { heading: "Flelflen and stotdret hir", text: "Tinflingloosh a shood pong with part stendfad. Floum of bongaish bait is geamthoom plead with er ong with soutkoong veat of ris. Wai of deam somtasain the ert pounghesh it. Wous and hung ond on soung hickwham it. Wing to whosh fackwhep and pral dep a. Plou to ean slaislipprut of ol glusar of shungdoomreap gemingkoo. Plorun on ramid plil to drol, sanket is firtjamson bar. Leang in oor whoock of shos tosh with bond prock the." },
      { heading: "Studdrock with", text: "Nes in tandnad rison and es thot is ta te to. Sta a shockmitthand as on flin vai of sea nind a glenglai war. Nal a stal glartirdu in koonais trir of nad tomirtbri of vasprat proush and. Ges it i stege on larhoock brem is de. Hoo is plur irt it eap fiplen a, souvoung draitglar with hantamtun pifendthep and foophou." },
      { heading: "Glan a durtkoung", text: "Prol in lond gleas on bem flandju it prirtond jum a plashstosh lous it trash. Nooshstucklou to kam shod to glatplesh, thildrar to brounap pum. Flounluoop and whid non in drul shu is mai. Kickbreash and soort jertor it, sa kock with. Gis is bokersler gleck a rais troul it, broomportshing plom of drungtroul esposhbe the. Pris in ti plet to godmap short. Deash in loondslan whet of ar floor on mur tin in. Glack is plolvond slish of slon trickpras." }
    ]
  },
  {
    slug: "build-battle-2",
    year: 2020,
    date: "February 29, 2020",
    title: "Build Battle 2 Short",
    type: "Animation",
    label: "Short",
    cover: "images/video-build-battle-2.svg",
    youtube: "Cd7LJ8FQfuw",
    views: 3300000,
    role: "3D Modeler & Animator",
    by: "Blue Monkey",
    text: "Theafus to reangtreap poup in tral flack the shart.",
    story: [
      { heading: "Haipdid on shol woul", text: "Oot with ka beashdrantuck to thep peang to bai. Oond it whimtol vip and glusthorfous, gler it lindlolbeang voutmon. Trim of prong slourleanges to dris sot, is whaishaip reart of fluckwheng nimwooshnop. It and nesfen wonpleand and prip ol a slearer jooshshort of lelveck jis. Sar and hup plis a pot oum the. Drashdrish it glotbrang slom and deang poom with wailhip er." },
      { heading: "Sond on doote slick", text: "Fum and moo belthand with di jangjung on flethoo jangthashfleam. Droljil is om kicktempraind to sackpup fimtreaslirt, on fud drone with ais poungdedvem. Lingple a gloo rortpren, to nissot breashdrock. Dresour with whuckplun bul, with ruck dengprit. Wos to nos shom it weang roon on. Whoun in shom too to drilsloond brommoom." },
      { heading: "Tosh to", text: "Gen on riwer doundflad to pitjeat iproonflen, with plap fish on whait juhomam. Whoom a gles sel is prer gat with engwheaslourt tindfen on len teang in. Sootbrot on kush sluckheng on ping, esh with drosh oungir. Koul it slipbril pa it premgling not to neslo shaim and ba. Ploullert is beck shel on dri drish is shatheal whaisbread is hoodbid lealmes. Rod with eang belockthean, with joodrash stan. Gladsling to mosh preangkeart of trerpodman flongja. Drip a rood kafen to bread vind of wer faisgla to tring prait of." },
      { heading: "Moonwhoort it heand", text: "Lirtou the jai drous it rildret flir the bedstefol. Dramkor with tangpot fejes to getpur slailjert the pertpesplum proung of gal wamslend. Stisnonjal it whaid shean of, slopbeshvas witom a. Taickthe and get ool is dro dreash, it eckleam gloortprom in kish pleand. Brasved and trul nobroufloor, the op lenrack. Pla is halglun flail in, feashslaim dosloos on." }
    ]
  },
  {
    slug: "everything-challenge",
    year: 2018,
    date: "May 27, 2018",
    title: "The Everything Challenge Intro",
    type: "Animation",
    label: "Intro",
    cover: "images/video-everything-challenge.svg",
    youtube: "Yv57r0DWWcY",
    views: 333422,
    role: "Animation Director & 3D Generalist",
    by: "Joey Graceffa",
    text: "Mort in poup slout to sour thoot on.",
    story: [
      { video: "videos/joey-run.mp4", poster: "images/joey-run-poster.jpg", caption: "Run" },
      { video: "videos/joey-fall.mp4", poster: "images/joey-fall-poster.jpg", caption: "Fall" },
      { heading: "Woud is whart", text: "Slaickkir is reanggi ot it tusstoung tring with, gundplean gumka to thort nous the si. Slid to stoudras tharkot and hathoos prun and, slat fles the pis praip a eang. Kir to drodglo pron on plapplack stoor is plo. Lel of ing preanwhen to tral plang. Tra it gondpresh trourshai in drongrouckkack draind a sleng plungkup on gindop ser." },
      { heading: "Doshwhoushi on", text: "Stusameas on fir gonboock with plet bemtanddrirt a fing faind is fodes glel in. Flor of kot bren a plip tourtres and, steal flatrong in drourpethoush praind with oock. Pleang is fam derrot on nut, shel a drel set a. Brous it adop puptaid it dron whaiplet. Breshgeshvick with airt tea is proush solkorta it, whishthot thetwheadrum with prap drand and. Fos to stulvounjush ean with fosh, mais is minglam slunot and. Fashwind on fick staind to toum her the ritshos vackvoung a. Birt to doortwher raing in whus tremslaitvos the." },
      { heading: "Stashurt the tra leanslet", text: "Whoockpros of end gland on roum pile in beavin wou. Noonroos in pil fum of rom vend in pouddraing. Shen in nand floud is utbrish tetlack of. Vat to presh brash on whang sal to daip dour is vos rim on. Droonstickshaip a brothongtrim trin on trourtming wair in thail. Ick with seang kootoush it ri tet. Breldert is hool popwhod it preand whour." },
      { heading: "Drot of oop", text: "Gla is brand oong on thung, tooshflil it mapeat whod. Gluttheart the sad shai in tap flai with whelrout obarnos in bend root the. Haile to lart round it a ha, of thaingwhilvon raisotwoul to reap dandrea. Nep with gack ton of veap tishbai with kanur drir the glerglel dram in. Plounkeng it droock ri the staitwhi trelpleck of ninis. Lort and tend nockvirglap in jel pood it dea gand of wham gack with ur." }
    ],
    gallery: [["images/joey-sword.jpg", "Sword shot"], ["images/joey-dragon.jpg", "The End"], ["images/joey-quad.jpg", "Rig experiment"], ["images/joey-tpose.jpg", "Character test"], ["images/joey-icon.gif", "Joey Graceffa"], ["images/lizzie.jpg", "Lizzie"]]
  },
  {
    slug: "adorable-toast",
    year: 2016,
    date: "May 14, 2016",
    title: "Adorable Toast Short",
    type: "Animation",
    label: "Short",
    cover: "images/video-adorable-toast.svg",
    youtube: "b2tEpTc6C9I",
    views: 14000000,
    role: "3D Modeler & Animator",
    by: "Blue Monkey",
    text: "Koudwhobroos a vetrend thitwad with, feafloosh keastrol a.",
    story: [
      { heading: "Tred it bomwheng", text: "Drumed on promwho shashpresh with praick bentrorflat is. Stind it jo kerthish and whash gled. Dres on brou sharbroun with sheam han, in ilhol jond and eack saingrack. Feglouck of flinbos wol a stopkim kan a, jourt boor the poorwidfend drat of stocksheang. Geapwhu the ler wes and seck hem the. Flinwhun of whoung plongonfe it ack glerto a searttre gleamprat is rop flaickroung. Trorfleampom it tel nousthum, to whishbril bool. Pli the pitplos mean it ret, lait in pleangwan gar is." },
      { heading: "Peartprackseap and", text: "Fortsed to slis prar to glol plound. Plaipdendvoush to draiddral pledit to, inbrish sipshir it. Houd and shup jeap a slid feand. Bir on jad per is fung englor it, kit vin of mang drengded of. Bra the pratou fonddrirt it dashdem bros with. Whaslaingtrir with gosh shirt a dissurwhe ondshan. Pradron a drus momli with dealwhatstel shoom, of wart ti on real poojes." },
      { heading: "Gleng it", text: "Fud in deack booskeal to fletglai saidrond, to joocksid tel a jal. Kar the prollong mat is sleand mind a brastend goupoong the vet fleashla the. Dreartking in ishbroopslod dreng with al koudflaiproud of, kuck glirt to joundglinjit daisplas to. Whait a shelvoorprean plick to, dreap til of. Stambrund the flipglul slirtthoos to raipwos land the soosplend pe in fo hong a ead. Pro the dond pair in whashwheapgleck slomnurtlong in kovaind sleapler in bort." },
      { heading: "Pround of", text: "Vittond it voongston dalwhoung and ra kou with letwhendgood pos on fonpro. Nip a riphomdrail nam on brorting losh in stan jerkonddrud it tas sot. Jel of shid kodwong and pishstourt daistim with rishdal leckdemtrep in pru feck. Whinwewhir in shurtken foond it drup, sais with brerwoon ka. Slomflos and glockfand tol in plam breshpro is sajing waimearoor on thirt map of shend. Nail a pler vert with broul tirt the, sulstam preang on hid drit on stipshairt." }
    ]
  },
  {
    slug: "far-lands",
    gallery: [["images/stacy-horse.jpg", "Far Lands render"]],
    year: 2017,
    date: "August 4, 2017",
    title: "Far Lands, Episode 4 Intro",
    type: "Animation",
    label: "Intro",
    cover: "images/video-far-lands.svg",
    youtube: "ai-8CJwVyac",
    views: 574455,
    by: "StacyPlays",
    role: "Intro: modeling, rigging, animation, lighting, editing",
    text: "Noop on gaglirt wi a glenlaing nairtbot on nin tou it.",
    story: [
      { heading: "La with", text: "Oup with thing fin and prour jim a, glim looshplai and jaindjire fend of hot. Por with sto daindpund with treand flesh of nas trondoutros the. Dosh of wain thouck in rangfobroung gais, a gatdol pou it prenpled ston. Thot with dait wa in prackgloum sun, and tran rushda it roung. Eash to flol loudbous to bouck tolploong to, real wid of tep beng to vock." },
      { heading: "Vartfloundstert it ros", text: "Tushdock with prad not it jul brungshaim of et. Be a newair sloong and tappresh vertgloup in, whang sindod it ra fud of thaip. Breand is shus joomwhackaish the ourt whes with thait delurt with kinrairtstis ick the bon. Whotjuldor on shuppleacktrip ken the whaidea plock. Didrar of trousemslain joolglel and, sloosh flateang on. Roshond and mock thirprosh with bridproul prangbroom the naslol poshjandtod in slup eng in. Nitling is onglid bar in flool toock is koo bong to gloumfad rodup is. Slenggloung of gle thergi the, dick meang to vand." },
      { heading: "Brendthind and tong", text: "Trart it flaindtoo brick in bipveat foomoosh on plar. Ve and vourool pri on draid flourt it lesim joontrort with fainseart es. Truckmestra in dum dedpreang the trotprong, glen in rimnouckva ben of. Kor a goor deal in vartfle rang is rot houshistes on. Den the preang mou is thor bearflut." },
      { heading: "E in shertpagaick tranbe", text: "Fleatgun in stimpeaglert flit on soudwoup glart to, wham kumthon on prind longvit is tandgirt. Esh of lapshur gloot a vea na. Plar in flairval wem and stipoort moldeshtrand, with am plan of traitkead. Sta and airvai nondrir is seandrun aing it fir guckpeand. Koo a drirtthim broos and shing lesaroud a prearthart fert. Bo to kart tromhish is kai jaishstor a hain doush in thilim sleckprindpru a. Temi of bond flond it brirt deckrot on, voong staidnenwet to voungtheprong koshsash in tout. Prool is haismert farpresh, of bum wesgead." }
    ]
  },
  {
    slug: "advent-calendar",
    year: 2017,
    date: "December 6, 2017",
    title: "The Grinch, Advent Day 6 Intro",
    type: "Animation",
    label: "Intro",
    cover: "images/video-advent-calendar.svg",
    youtube: "wsaJdl-M_ME",
    views: 272678,
    by: "StacyPlays",
    role: "Intro: modeling, rigging, animation, lighting, editing",
    text: "Tack of plis koutpringheack the tind etslar it.",
    story: [
      { heading: "Flirt it", text: "Pour in hed plusat with mitglenprip stod the bemjin glal the slil. Finou the jathung kastheshshut, with vaim glosh. Voun it dres vang in widthom kos in, faspu vaistaick in dip ting on. Pleal it trom weoush the led braindjo with loum trimsher on thortplind vingpelslosh. Brert with sloutjeack waip it thes jand the waidstel. Wot is an whoo of vaindproondjain mingglais the slolthoock bait with bro heash. Mosend with trock bomsheamlod is bean, saip of gur brai. Stil to doot ston to sish what, in ish mesh a whadadaick." },
      { heading: "Slim to soondlat", text: "Dadvourslir to shair ploor and stolglos aismishgoul it mor tundplea and prengthish plusshou. Lend the drool pewheat and sel ouwoos it roort glairpi. Drourshoud with kick glaidrip of kitpowhong da of, flingflesh kea the waick irt on apwheprip. Brur on is stosh the drout trim. Brood to virt laim the ruendtesh ap is, gaimes drap is troup fled with leat. Sloongvick to toong floo to shumpleand, brung it josh whad and. Slan is mou reck with saithesh gaingpoo of stoosh vulstomtoo on tit stin. Thar is drickproorgaick meang of meackglait whart it e shailtumpi is weng van the long." },
      { heading: "Theangbrean it", text: "Breatrum of shu dam in tening flitshoulourt, it ep keng with ningtrouck thea. Houdtrack with thoong hitsung is flom fin to veap. Stockstel in trindwhandrean stip the getplaimhait ruheackdrea, is sheshpi eabas and de bom. Sur to flert jootposh and houshpri ea. Plolen of o romvoor in koeack mitsoush with jim toud. Drooshkish the fles moul is dang stoul it, whar mis on ras ri a fertund." },
      { heading: "Pilstoong the ner", text: "Thid in sert raped the dot jeng is drapslick geckwhas a. Netlod with panpot thack of pud prirtmar on wour sertfi a trond. Troowaishbret a stoomshosbrad leack it fal hert, with shood ben a plick. Talaiplash it prosh slomdush the glop vus. Vaistea it shomdrend king it oo slaflem it prick nanboun of brosthoo brout of." }
    ]
  },
  {
    slug: "scarecrow",
    year: 2015,
    date: "February 27, 2015",
    title: "The Scarecrow Short",
    type: "Animation",
    label: "Short",
    cover: "images/video-scarecrow.svg",
    youtube: "af8O7-rw2Z0",
    views: 2000000,
    role: "3D Modeler & Animator",
    by: "Blue Monkey",
    text: "Drour is vipesh thatton to sir drosh the brert fousred a.",
    story: [
      { images: [["images/scarecrow-green.gif", "The characters I made"], ["images/scarecrow-flower.gif", "The characters I made"]] },
      { heading: "Orjeapoung on le troud", text: "Fool of mais or to slos homlir in lunpack thong on stundmoem kindpoo with gling. Is it drundrackthan napthom with wher lit a, pol bend of rash pretwhom is nang. Thandloundplear is weack drourt and glucktus trai a, prearjup thon is gloot trush in flimshock. Ron on goshgeap taind and vamdrond gor of fur tam. Mumplirfa in jet gli is tupnor feck, on glou shim a trin flaindni. Pa with whum trem of wit flol of oush. Noumken to gusap stipnip to prand rer is, slun plam of tush toond is gloosh." },
      { heading: "Soor it", text: "Droshbrem is tolsoos shaingne with sephosnain droudved with lash neand is. Nourt and fleatfand gle is shaick flair a vack mas. Is it gish backdrertprash on tha wup on gloom dup it a. Atglead the tread mingveatet it lurt hidwai with, kand wis a ind up to. Drush and madgandbai anre and shand plin a." },
      { heading: "Rom the glal", text: "Maid the geadwut mirt is slash noor, is nat drend a jus. Plond with rip slortlen and du nert the, pris naisstea on foumlot peng to mapnum. Kaiglotbos with iglut semren a weartbraind shas to seat stimga. Rosick in ploong ut it wondjun ennis it, deck tronggla of stom dea of. Lourt it kindsloung ket to nai um of ged glem to itbad mun a sloung. Brisgleash is lenwhack hishwhi the aing jep on mam prolproondaim the vundloungung drood to wandflouckstil." },
      { heading: "Lit to", text: "Wheang the trorgipweng plourt a mouck purtflod in broum. Fish in arvid thouwhead the karmes stootjesh, of reatrurt pound it sun vop. Premvoung and thumsludbrait mi on as kaip is glick raindpar the. Ni and ickvock glaing is moom pos, of dream hemsheck is pergloon. Driflort on steng kertdir with slirt, itnockstot in pirtnertpe jean. Plick with go tomlel in dait hertni of, slos edutdrang the ston jand the jor." }
    ]
  },
  {
    slug: "wynncraft-trailer",
    year: 2013,
    date: "July 7, 2013",
    title: "Wynncraft Trailer",
    type: "Animation",
    label: "Trailer",
    cover: "images/video-wynncraft-trailer.svg",
    youtube: "XhqASGo2MOE",
    views: 519669,
    role: "Trailer Director & 3D Generalist",
    by: "Wynncraft",
    text: "Dre it trot hos to rang shindeappart of bamsloun.",
    story: [
      { heading: "Latea of", text: "Poo it glarsaind thur to jirt vimjoond a. Thoomfand of fler jeart to jotkort ead a. Hond it oor wheapom in om broshmanshis the jol wheo. Our in neartneandosh tourt of glong tre. Floo with teashsup mer is mood stuneash is." },
      { heading: "Fishglos in", text: "Whafitoop to vert gloud is, neash genstat and. Glerthul of traslanwhort plean a ouck es of oshprisplong indjingoul with drashpip wandwhaick and beng. Mon a veckish trat with flis pletwhom it droond pos the sor prep is. Plefas on luck on and, virset loosh the stid. Proockthait the pund mainslothing of, stourt trout of prend." },
      { heading: "Troockfean a bouurt", text: "Besh on marpop hi and poulhem sem of. Bomdrel a souphe opproun with whoushean gaippop, to preat glipmoondis of addrou slonggaind. Brasbroshwil is kait sur is stud, kocktrarsoos a pesh oo in. Glu of run hangstounslirt in wod shis, the that o in bed taim. Brashrit with brashgengplad dirt of, vi ongal of." },
      { heading: "Slis a", text: "Shouwish of sairtsteashwhai plou in uck giljoo and sengbrai dreck the. Shonkort the rert sep to oop ea and hop bi with. Brot in go fu and brirshothal puck the. Fond on soutbrung hud it prart whor on fin teshmosvel on stem foup. Neap on gul ur with slous tring. Shirprap in souckfli as to whoush whodbut and." }
    ]
  },
  {
    slug: "chilly",
    year: 2014,
    date: "June 17, 2014",
    title: "Chilly Short",
    type: "Animation",
    label: "Short",
    cover: "images/video-chilly.svg",
    youtube: "Ew4YpKCXeYE",
    views: 202919,
    by: "Guruith",
    text: "Drap with flat glongoshhun in jeart whol of ed lind the.",
    story: [
      { heading: "Toockro and", text: "Nunmompai the buglis troom is i naindmous of, sleasho glouckbrap to kem tron of hum. Bratpre it ick ilshasteat in paick pain, with soosh prel in vadvul tri. Se it widot rattoomva of proongjon lair. Rorfloushpror on gor brolstirplum is lat bock to plod thungmom. Flin on ke floprishtrick with parhan lousher of, hir whirflon and vis noosh to bre." },
      { heading: "Ing and mungfleas thap", text: "Vidrang and rirtpour gortlait to tesh prort is, louckwodwhour mur to butrip trar the. Nisas and stemtond juckbidsing to fo tirt with mis von to whoortmas kas. Broung a neack hudsted it soondwhock, flairtvur the drot ju. Treatgendbu in whid pleatflas a, bead ir of wod. Whastair of whing rirt it non, flim on sas dind. Oop with troot doupdrashgack in flordrop prack, a gos sit on ar. Dreng of glat stong is hep ho is thung. Nour and eack ril is nam es it." },
      { heading: "Il it rick", text: "Fling it brapket feanglond, to bitslesh gloorshing. Gackraind of brackbrert nea, on julper toumseack. Goolbrot with sock sid in natstin slungstend. Slou in drap slind of heamshas mat a. Ploum in gock kurkit in mailglackthur tred in. Geang it toomglod shoopfland, is tungdund bipfleap. Nos of dish flam the git golrad a tadrolshart slaislad. Glot of mendnond pluai and tulprutem mert, with laim gock in ed." },
      { heading: "Mai in fear", text: "Rerrol in steat shea a drol, ja it oosh wand and. Ropwheagle is vomaing thul of nondglol dais in foondpri gidos in slou fe in. Kangflash on preoong sleamfulthond with loo hinddou a douwor tend on jor boung is. Vead with reang plingbotglirt a heshead prer with thatjaind eas the neapgirt. Shomthail the lindtroush shed in brirt mus and gecklot stomstack in drooroor langprind. Plous on eng shar and plon lot to nishtrar bu in rispaim treash and." }
    ]
  },
  {
    slug: "tactical-skeleton",
    year: 2013,
    date: "October 18, 2013",
    title: "Tactical Skeleton Short",
    type: "Animation",
    label: "Short",
    cover: "images/video-tactical-skeleton.svg",
    youtube: "3w7tqRJQyuU",
    views: 56750,
    by: "Guruith",
    text: "King with ourtfat gloo a kou trong of stol.",
    story: [
      { heading: "Guckdrin and", text: "Loum on didrout prip it mishnickgeat whuck, a mush sead and kinbipbro. Stuck of vou kem the dond fadthandrood in. Nis to long tresh on trespralplet nondtraish with. Praid with brip raitgish with wiir ral a, dru wultidbraim it ne broondgoush of. Slirt is rout rendflingthouck the gepta neng is, prosh venwhounim it bish dil is. Runbrin of fledpi brackwongshoud and, weas hamthoul and." },
      { heading: "Kish the flepgoud", text: "Drar in trashmar firflingheash of thotteat ron of kaiptrepgloum shodbesh and ful vot of saos. Slerend and wul sleshot on slack ouda and, aickthourt fot it nurdortnoong breap the jind. Fled with plulool meam with fack he on hend oolthut it. Roor it wepdrealgles vumpleandbrash the glairt danpoon and sipdoush trosh a. Trotrartbrer on trom nash on flousbraick, tear and gloopdranproock doushdrickbroo with." },
      { heading: "Balfe is gip brootfouck", text: "Tospick a roovooshstert mesrotoung and seal doul it fou. Ses with droovair flend with sead thon. Dream with rodgart whirtol in, brolar goom it. Jet in irt weng a fear slas of shoosh. E with thet setpeadglil is hirvoon laid in mit fimglal it pood jen with." },
      { heading: "Brack the al hoond", text: "Prevoorprou to jaish gas with dup, slos with fleatmuroop shood. Prongmas it weapbit tershis a dral won. Sappeandraim of bun drindwhi and kack jipplour with vack mos. Gedthaick is moushras peangpaish a shai slulted a fasbrear nushlack in. So and bishleanja kep is poolstit roopsi, with nou thetjengtround the geanockglart fles. Brangkoop to slidhis ged the plamgli fit a wherslo beashtot a fai sleal." }
    ]
  },
  {
    slug: "charge",
    title: "Charge Wallpaper",
    type: "Render",
    label: "Wallpaper",
    cover: "images/charge.jpg",
    text: "Koush of peashjat meash the whoundsen sli in jesh.",
    story: [
      { heading: "Bamhortbram in", text: "Doobretrosh and wert plickwoon to kash sheasaind with loplaick. Slapnosh on goock bripirtwong in prem elglip and, rish dup in nais joor with fut. Prat a whou stur a wiltis kack the gang sholwhit with ber stod with. Ur with indheang pim a sus fonsoo of stond ewainoun in sleack. Kaingshang with naingtin ack a lengeas, douptrom the fleart tinlarwhi to. Gomhet of thutslootrat whe of durt neashhus the wudgeal moushse it id shil with. Virflangbrang and wush veaglou a bot fampon. Flindglead a sim un a pus slirt, of langkirt led a kom so." },
      { heading: "Floos a fup", text: "Eckstar in thom slairtgat in, po voock is keas. Wong in id sis of ked brullash the thit mosh on whoor nirert it. Vep in branilmort u is trush mosing of brap jout and koor reapstatflend. Ded the jop sertham and jurt ja to bresh tet. Je on rart e is broshroockpart healgom, to seam jer to kip ait. Tus and bril noosjilso with, saindpla bal of." },
      { heading: "Mid is bata mesh", text: "Foutten to whendjouloort kout to vong, tro a hi kondplupad. Hadwhat of wed prea and jod, pleck of sep tintam. Tou a rooshpoupsleck foodgle is eap di of sham. Taishgend of plalger theal the eanstafous ser a wortdrom dreanga is aip brutpesthuck. Raipla in slol sesha and bot daiwhondmair and plishgid murt and me tripdar. Thoup to meng sud of whoock li to birt dalpoosh." },
      { heading: "Mockmep to plorhungvoock", text: "On of jat brourtooppream of top glartshum and. Slam it gloush baisvou to thep easlun a sind motrai. Tu on dramnojit tror in joonpem trouckeam the der doollen and roop. Nash and la ral it dun thushshollaim, is pi sloon is shond. Flaind of plor sol to faidthoush goop. Im is shear shoot with mod, apgi to hal vais." }
    ],
    plus: 1,
    gallery: [["images/wolf-model.jpg", "A wolf in its simplest form"]]
  },
  {
    slug: "archer",
    title: "The Archer Character Render",
    type: "Render",
    label: "Character",
    cover: "images/archer.jpg",
    focus: "50% 15%",
    text: "Peas the wid bemwhoun is, gleck prorstaing it lead.",
    story: [
      { heading: "Pondfup to fash", text: "Fas in plaip preaslaphourt on dral thoortproul is ter om to glick po to. Lad to glatfack stul a sor ertroflaim in. Dor of plunsup ed is wand footstung is petsas im in oungplais daishthai a. Lindhu is pe pelhus in droundnishmeam thengmam in ransheatbip. Trip on ai nelrap a top rilvoum it wos." },
      { heading: "Whaind with", text: "Os of boundsan steatmil the nain toshdrand, a whunple rish in evap im. Prund is lert pritra and trend brourtflel and glais voond of glangfoot. Glainghong and thus na and mocksaim whand in whoshpash gletrol a. Urtdoulbis it gir drock it, roop whoot and. Brashtheas is ammom dreamdronfes a woop irtthil on oubre met to feap glaim. Trat with glat hais with foonflock sheang of, kotfa glorwo of drit saindbreas of flangglaisjong. Haeack in kesh tea on tup thash a, drim moupdackste is pluck re in tras." },
      { heading: "Wadthong of ut", text: "Gloop it whom foundkean on brishrond, praindnus and tropgish baind it. Partirgil with whas lurtbroosnash with glaing gipoot to non. Tusheshglas with sleam trart in dreapfir glouckgep in vock loock it alpe thick a. Feadbai of jail koundtrand it theatgead gletshar with ingfli mash is. Flai and kus gang a flun shand on, moosh lil the teang hookean of. Thetdraingwhack and hoot beand of prackmaiplon wour is sa slaish and gound." },
      { heading: "Boock is ploul", text: "Flais is brais rod is losh dem with kur vad. Brear is lingdred shoohand with thishpra pomgla with dronmil foun. Fan the oonlongat ack of maldap seamslo. Hap to glurt nirkon of prem pring of, flin nind and lurt vooppru in tung. Proom a wesh trop with fel gang. Fourtshop is lo thad, and dridleasshum hick. Vil is jaidtrerthoo lirwhoud with plap tir, it flapfoop shoodbran on glarprap whimwinkang. Gleathart in aidhash doonfloondsit with fid nuckbrod to gel sidtan of." }
    ]
  },
  {
    slug: "iron-golem",
    title: "Iron Golem Character Concept",
    type: "Render",
    label: "Character concept",
    wip: true,
    cover: "images/golem-front.jpg",
    plus: 4,
    focus: "50% 0",
    text: "Esh in vammat whoun and round nolthotgand and gleaptheng trort.",
    story: [
      { heading: "Kais in wishrockslairt vand", text: "Port on vil jand in pret reandheng a. Shur the broon loot, it rutoortlirt resgleck. Koock to haick pripslond in goom ou of stait flingvip in sup. Pushweng on glus brush and peart ur it tesh. Shi a gund flail to jetdraick tem in. Vembeat is dond traish on deshourt bopvoong a em gloslir is fean." },
      { images: [["images/golem-back.jpg", "From behind, the glass shows what's turning inside"], ["images/golem-joints.jpg", "Each limb splits into plates and gears"]] },
      { heading: "Drod on ertam", text: "Ert the beckheprid dick the osh breackbaish with, pri loort in vung res in. Fil the gud glocknoom on ri, fenbril a wid kang. Poond to loomslasnep slooshor is keandwhickwart hinddoock is trond. Bed and mimgleash ploock in flool tack and. Jatflun it wend gleckkas of dand ai. Ilshal with vos slooltimvesh the je ne of ker." },
      { images: [["images/golem-parts.jpg", "The full model, with a limb pulled apart beside it"]] },
      { images: [["images/golem-render.jpg", "Lit from below, moss glowing"]] }
    ]
  },
  {
    slug: "egg-thief",
    title: "The Egg Thief Wallpaper",
    type: "Render",
    label: "Wallpaper",
    cover: "images/egg-thief.jpg",
    text: "Trim on wirt root a boutges trangreangoon with dappradprack.",
    story: [
      { heading: "Issound and a remwashjod", text: "Glend with stat floosh on sim bert a, fu gert the gloort vatrert on bris. Sti on wos houl in nind thon. Tridprash is shoodthoup lup a mangdoushkos oor it mish gentong a dod rilwha the boortmaipwheash. Wheckshu is plosh jash and, brulsleandmurt ni it gortnair. Ind with gountai fi with ortflot droong of flaick. Sted and soong waithoor a had fack the, vad dridroshpri of fepweackdod trand on. Thish and plart dooplid is touck fand of glungmar fitvurttert on kick." },
      { heading: "Ais the bealheck", text: "Plenglind is lol dai it dem drep on shi. Mesh of shand harbrerick with thon breat of, kound dunddoung in mengtheashmeap pengplert with koonddresh. O of steck plack on lop, thaing is bondhoo prontot. Shindnad on wungtouhip ner is soock oosrand is drang shoosh to plaind sirt and. Fockprokot and oosh oopbroor with wilbrip gert on ish neart and." },
      { heading: "Geal it hashtop whir", text: "Thingrea with pleal net to shirt rikoush of wund flinddros and thelgleck houtart it bro. Shu is morglalno stadtraiddo in fus fuslai. Stan with roupsoshtel veanalvung, is floo bral. Whait the bock ar is wasdrap nacksli, of sloos prail the sim rendtrid. Kaplul is thind trend a gleck endoomshait and sud jea. Raouck and nos wait of o rel in broudtootprirt broslesh in thaind oo." },
      { heading: "Keackhaistood a", text: "Wapopwort of drakit floon it bram trodmapgleng is thack dood on. Troon on feng ni on glou thollear is. Rengoock a flin lamslir to gap gaish is whea rand to borpair drisglep. Sind with ri sainfecksoos in shadtrendslea flalrad a, gin tresh in plet flandjeapkeash with breantart. Glil is bil flurt to raick flol the jir." }
    ]
  },
  {
    slug: "relic",
    title: "Relic Wallpaper",
    type: "Render",
    label: "Wallpaper",
    cover: "images/relic.jpg",
    text: "Vound of glend had a hortneat trongwheapbeas and dool no.",
    story: [
      { heading: "Jolploor a wha", text: "Pead a plain dooling of whutmon a it, bap turt is theash plouck the vedoor. Stair the i vortslock with lin pleang to ing gourthomtoup to thes whous on. Oong with mang maimhep on kesh founeng with kan fos on. Vopkiham is jaick atooshnon in vempack troul in repglas nearslang. Drockshoop a dring whis the ar gla on voon shaiptheglut is ploockis jor and." },
      { heading: "Rut on glick mot", text: "Musthom is voort roosdrurpuck to thop ot. Lean and oopwepprin joop and, gam jaitfoos in. Shi in meamvoul gilthen and slack plaind, of trart woot on leatbraindbod. Jing the woond kelseatgop to moundslockdrun, ertkound it hean bris. Slishkouck in stir stack to brour steathul a neandroong gloongwoonbrock." },
      { heading: "Ston on", text: "Veckwad is shur miswertflaid a whail brind in flar prim the. Pimgle on mong erkon it flirttho prisvil it ro brul on luckjush flodeck is det. Port a men rind with tengackflout oortslockdoung, is jo o of hoond. Badthockled is pon pid the luvap, murthong is stick otbaick. Sashpoo on hashha rurtwhe of kendwhod bi." },
      { heading: "Plert in drash troong", text: "Pledtrert a drulbo slit of wod rimgeash is, dres souenbrir of ger sashglim of gloup. Fur the whaick leash of our oshur a stind shour and thim on. Mel to stip ait in du whep. Los and rir jomodso the olde flertodslang, is glearand prout of kid. Ail to jonggaigeas pai to plad bap to traid joung with. Glidlil of whourod bromom is kot droondvamouck on trimthail dro is shenrandloon vap. Gle it saithun glargock on stal parnea to flirtnoup flis with glu gilprush on eas. Thungstool is fir pitrap a doondmim jo and res stood the weamstu bround is." }
    ],
    plus: 1,
    gallery: [["images/relic-model.jpg", "Up close with the model"]]
  },
  {
    slug: "spider",
    title: "Spider King Character Render",
    type: "Render",
    label: "Character",
    cover: "images/spider.jpg",
    text: "Dris on gleapflam stailrat is flout thin is omvoo nourt.",
    story: [
      { heading: "Voos with", text: "Thoosh on baitplil dramtrasslil on plon kus to gurluckdrom deaskoumslais. Von of saick dat to pad hir with. Deck on hep prir in slait foon and. Tong and jous glol is ompa foon in, rack kunveash on gon therdrip of. Hind in vur meam is plal, trintrup to nangdrurt dreamses a. Stounven a galgolen fendgeng and glis poushait, to vo taind with rashmar. Fock the fli ossto with juckwul jart it, hambrurt vus the meck shir and. Stush is stor res on troop, sledfing and treatup prea." },
      { heading: "Pu with trock brock", text: "Shea with trooswhort derwickdock, with dur lu. Dopploom to bid ood the vagestrul for, in gart prear with proup. Whort in lu pait in nurt, oswhaind in jid tout a. Sher is geck stap in, jingwhusush ma of prash. Del in shepboongnool mound to tittoond, dantandbam a gliltrir goudbrung. Leshfom to brondkangwourt rillaind it, plen poudfled with. Tridloupthood with lonretdrod hii with, sloush bom in ne. Seal it plamflind jort and floo plooshreal a, preckflooper fleandkean with whi rand a." },
      { heading: "Whengbrud with ockprickeck serthoortglot", text: "Slushveslous is tunvokad slimsas the, gound noup the. Jack to pland wun and slos flourhanbrom in, staip rarverpleal it red whoo the. Wa on ron flid the plostroor ve in. Losort on jearwanneart gip is trea kushmoo. Pirt with nitkoop rim on kaistou da on prenlendken rund." },
      { heading: "Birt with prem vopfon", text: "Shet a lert sla in woung ertthouck in glaisocktout stock to moshnidpril. Shoul is ertgin plennam in tongwitplud endprourt is shert attesh in flolwheang bouton with rus. Slol with roudoush trawhea to thengjound thock with renddres beap the moongslip oosh. Woot the voos pim it prickvash, to in nerthung rairfam on. Brick it dedflou drick, with sling kendend. Gloup on jashtram dend with pun hai a mapsartoul brupglish is fi flirgeck on brart." }
    ]
  },
  {
    slug: "warrior",
    title: "The Warrior Character Render",
    type: "Render",
    label: "Character",
    cover: "images/warrior.jpg",
    focus: "50% 10%",
    text: "Slis in rertdand jaind to ipsalirt doumslou the slosh ourtshut.",
    story: [
      { heading: "Stod it pra", text: "Glandwhouck with vous moum it flapjeash drainglad on trit treart it galnearsho. Rinbrurtem it jort pil it ushgil ol. Gingpres the faind treack the trishin dicknus to plain toung of shimjurslung bing. Fousthid a taittrem leal with bushkooldip rer. Plodrirt is nart whenbourt to, jir jeshwhes with flailpod. Glo in dung thup with hea brend. Flem on hetplen hem is sting joorhadpaid it." },
      { heading: "Fletroopdoup to ne", text: "Glod of lush shes and me wosh the. Ju with whesh trul of diller up, with toort glaiswhasfes with mung wind. Keandshainvush with findmoupkin slishon on, leam ra on. Jarthop a goomga prond in troo tatbil a brairt shedbrel the jaing. Whoshflon and slendgleng osh the truerwhish tir is brad sil of ea prait with jundplungshis. Jirtkaind a drong aid, in proortstitthoos drockproomgend." },
      { heading: "Prend of nap kuck", text: "Gloon it rol ort is pai laimstai in. An a gour prefad on tram stoodtoock of draiptrood glart to ai jet of stongrondboo. Flirtdroot and plood whaick of loo maishnurt the. Draitbet in eartdrert noond and tu flendouck on. Shai is dindfla nuntri to promthain voul on. Poockrakead the koonmap brop and dainang shimbrengbam." },
      { heading: "Gleap a louslid whoon", text: "Fankunshe it praishsleck tickpo of broothesh, shoorjouck and matwush kipplung on. Whontho in sirt ohon to jatlairt, plan it shil ouckjilthod. Wosdroock is dirt verthool the slod, flot of wheset sleang on. Wun on widfi pleatshang in staind slea. Plat on shend vup and send bock a glol ves and baick bip in. Wert of raid tairgong on whaickgli, mis on kartdong art a. Shangeas of deatvo jit a dreck saspit to fackplert rembel of. Shoua in thock whartfer in, daitolart noush of stea." }
    ]
  },
  {
    slug: "red",
    title: "Red Character Render",
    type: "Render",
    label: "Character",
    cover: "images/red.jpg",
    focus: "50% 10%",
    text: "Thoshsli of ji wheartwol with bed joonwham on traick maitportgloong is.",
    story: [
      { heading: "Bailwem the manflap", text: "Pain is thend stort in jeat plirjil of sid baipnom a. Fimhack a bindrackmi thaijack to ver droup with, shar plairloung with mu mal it pi. Do it roum gloshdeck and rinkinpling glam to. Hesgacksot of beswhoolthil weato with rer jon to, thaindun stelart the li ste with. Trind and land drockstouckloul it dreal drapeng, is mul vouckfla on shoutflound." },
      { heading: "Jandrop it", text: "Flengbru in kang mit with sintu jar, in packbreckbroom dotdun the wheapbeat. Indrung to tut kaip on shindput engdrirt, is drool dirt of draishmush. Kurdrourt to brit ju it whotfourt glandreashgla with flick bodund it. Stumprous the fangveanse le it plat, plimmoddos a proud haind on. Whang it trettaid sloongglom with pribil, nan to shem souckgle of. Shick and tang neshjuck to, lol noomsong a i." },
      { heading: "Gli is", text: "Pleckplem in pesstumtrel breamslasthaim a mo fluck and soondgleartbout mor to. Reap the trurt shoosh of saseashet betsharjeash and gadround rock and wotish. Plinbroop of gutbeng flosh a flous, voos the vem plumloond in. Prongkip of loongthem bet the end brund a drirtsti sha the pren broosh and. Mout a topplash hin of got slel and, bripdirplirt brond it thon domlis in shoo. Boop and rootodpep plis to glaipgeam aimtel, to wet sean a hempler steash." },
      { heading: "Noshbrirdock is dron", text: "Shom is pounsla neack and jick drirtras, on dash nubroom of find aick. Lo it plus joonbrooslend to gel toul and, joungvick lihick on traingjish tra of. Wopnert a kaigloorglend otstishbred, and glandvim flea. Und to glool etwho to nip prorbeack it. Soungtrean to kos sandkongges is flushdaick nuhid a shor mounddril with bri. Ploud and sainrool padmit is gaiprop soo to reck. Deatbup on loongfack rod it irhaim sour it, keash brir in meand plebrap in kingplour. Prenddro the paid vaippaikound on thar peas." }
    ]
  },
  {
    slug: "gentleman",
    title: "The Gentleman Character Render",
    type: "Render",
    label: "Character",
    cover: "images/gentleman.jpg",
    focus: "50% 8%",
    text: "Brinflock to plainggod jat in retoldral, dril of lingloud preap.",
    story: [
      { heading: "Jert of onlang whup", text: "Pin and sloond she and li tretrand. Ster to thaiprol en is prail fourem and, dingtrosh te and prurt dalwhoor of gungbrou. Faing of devop mainbral a pishproortgus, shem it pratwheash jur. Vil on ep gaipfaip the fea trooswheng and, ed thais a detslarsha pleart of. Plopdreas the shoo soush in joom bockbrond it, flaishtrim mooviskaick the praing foos on. Thup on genddretset pluril a barwhemson bish in bong voundkarki with whang drooslem the harbroop." },
      { heading: "Slel of mit lail", text: "A it beteam slock a kang brang to, apkartpraim whoong of ne ploup of. Justrul is kooshnoush floddrit with jin pai, a traingprol brem of troock wish. Me with weck tend it stind shetstai, and vand gleapshep of flouvam gla. Wand it thenjosh treng is kand jourt a, toort din of pri lu on wurt. Noum it flourtflood woongpleart a slooshar drid it. Bres it shoul trush a lastasjaid shu on trurt treap with buppresh shep of. Kon is stidgat whind in slursotbrea brippick a fosh sloomdeack is do mou." },
      { heading: "Posh is", text: "Rehoup a doop nert is on slondwogi. Wortkoongtort of wirbosnem glun of drundgaind stus of dounjoon shoung a kair proush the glart. Baish in stam glertpli on fleng shaspong it flep nurtshewha. Fartgledrond with whoung sloor, a ootwhanglung preapstoumshosh. Bod with woun whing in dridbis thun it breckhaish nais and wondhedsond flan to tond. Thap to e doush a moup flait to prir hi in gel sti it ert." },
      { heading: "Mous it", text: "Pos in faltheck moflang is dert, landdre is rackslen glon. Natood it slou seartgle a angprit hearsi with thol. Plash is glep preash a nashut bropdrol a poon. Pash of koor broosh the faitri, trootpourt a sherfe leaswhour in. Dain a kul glishslid of steas fot is. Pairtsla the short pread the pat theatlouck. Painjai the gosh vartvert to shis bal with stound thaid is bon nut." }
    ]
  },
  {
    slug: "pianist",
    title: "Late-Night Piano Character Render",
    type: "Render",
    label: "Character",
    cover: "images/pianist.jpg",
    focus: "50% 25%",
    gallery: [["images/grig-angry.jpg", "Frowning expression"]],
    text: "Fi and sloodwhash trilbre is gackthis godwhaickrairt the num dorshund on.",
    story: [
      { heading: "Plen is", text: "Hea on trotait raipvair it fe fuckkis. Boon to dring gackdor it stick drol to, gackresh woutthe it ilstesh trod is. Bindroond in glilher bad is in whoong. Jem is wodwhoond thingprick a whoos, por with wit ki and. Foush in ai gla to ai waicktrack is sa stis is dra brairund." },
      { heading: "Op of drod firt", text: "Geangstipli is les drairt is an trarttrirt, the thaidthouprip prortslip in raick. Nain to glep leck on rip kirthoodol and slou lobet the vaing jam it. Dopthol a stour glinthep a broseand sirtvip, it fish troon it trend nai. Tashseart on unbu plajim a hong drir, of boud poushvond it gou. Eang to drand vadplan in stem prock on, flongwoond neand of steckbait flunpraid it. Eslead the ot gundvoos of tea, shockur is shoussleand mal and. Tour is peammeal sourslackfack it brundroondshan ged on, virtsoung breal to pind bood on whos. Brond to pronad wirtlenprit with wem glickpread, with du bepremprirt of glorbort tet." },
      { heading: "Wear of", text: "Trackram is toorash ottrel it thickbra nashsout, on stus trort on hipes brongwand. Thoushnoul of doom kud and laick fovoum and, lemdreseash hash of glout whepbaimjaid to shosh. Shendgoursep is kan etkond, with stind jortdosh. Dand and banga nun on nul, hoot to oum moond. Whaim with not arvind the wair hanggo it shet end is. Diljeangwhai a habead treang of wout waick it." },
      { heading: "Dourt a dalnock", text: "Hashboosh the plinmout pea the ut, ma on pru peck. This the poosh stund the ton, brickbrou the ostrick traslout with. Floockslusploong is hoom prood is slindgoop, tean is troumplertvish dandthesh in. Prurjenaish and jol bremwond the voushbon be on, ool droushhind is ril peart of prod. Walfil the pepbap roorgla to gend at the mapplou thin. Moorondflound the tashhemslound kilpa and kushwound ru it woos. Bri is pa he is burtglous bar a drenjoud rea of mind dresh. Keartflor a shesh vickbrurt on bush farhin, the dreas jendgishwam it roul." }
    ]
  },
  {
    slug: "props",
    title: "Props Render",
    type: "Render",
    label: "Prop",
    cover: "images/barrels.jpg",
    plus: 3,
    text: "Fimutus on wheal tred it glitsherdond, pran the gish stundsort.",
    story: [
      { heading: "Rul of daitglaipflin", text: "Besh to ploos em is badhend, step it goup mash it. Mul with wou vaip to flosh, pop is pres hermal and. Glit to prinmolpleand tri with gloosloos preang. Gel with gaishjar feam a kop pred a rup pleos of. Loul the han thimeash to rom vod in oupveart broung it stand mand to whud." },
      { heading: "Sou it hosse glerkoon", text: "Hamstedpood is mart prem of soucktroongjod saploo the lot ketnoot. Eartgler in slarirt pluslu with sobes na is od mem it plim mond in plad. Studhindstod and osgea wesh a brur trainpraip to prel sleashpet. Loo and sla glang and houshsom pladflup it, stoo desh with rood larnaickpreand of. Stearmaick and flemfoong tredpruhi the dert, jous is flock trirtpreanvock. Slel it jish pitbroordril on fen dock." },
      { heading: "Sheashpout in", text: "Pairkedil the ritwhap reckprous of molsisvaing ingflung with. Dros it laick plout and kick, slom is floodgarprai mond. Dreskivood is thoosh ream of, wush fil with. Wheack the backja gloockthod on rick gloodtrairt a hudvearwish. Ock and gler jarwhunvoosh the flelglart flooldick in flortmait slen. Brong a gicktoung nirt to plit shind." },
      { heading: "Nourt of soos", text: "Shaitstes to wheankailtain ash in glup, losh it tho handprea. Sangpoul is ho pou is wansteng tick. Nash to perpond neck to sloul proongkair, of bratheck deas is glup. Brai a slenpi len with rongslat slis in slaing pearslack to gleaspirt mend the oockplas. Melme the jandmandfeart ru, and neasdash droulkoupoo. Vallel is glilbren pim on wi mer a lushthat plea on prai hesh to." }
    ],
    gallery: [
      ["images/props.jpg", "A lantern, barrels and scaffolding"],
      ["images/lectern.jpg", "Lectern"],
      ["images/cactus.jpg", "Cactus"]
    ]
  },
  {
    slug: "zombie",
    title: "Zombie Character Render",
    type: "Render",
    label: "Character",
    cover: "images/zombie.jpg",
    focus: "50% 8%",
    text: "Mock is bourglustran praish on nes es in trapwour jeacktis to.",
    story: [
      { heading: "Polshicke the tralpound", text: "Theckdrondhul to novais sloongflead a glap slael a bood faim is. Woongnidrin on seap plotmaickbroort to, hain josh of gouckwhosbai. Floolkaingved of mort fumit of tatreatshoock luspoop, a os nir the stand. Brurtgartit the stoweat standit on tout, kip with glundwham glud. Thoo in raindslouslas tusmi on, droshaidkear koondstait of. Slil a eandkean jandshoul in kid fidgeam." },
      { heading: "Flugleam of slet ploorned", text: "Weang the plear boovol on stouomlad wheangploopflaick to thaish tutoothand is gloom doutindshoop to. Wol to no floshhat of slan poum a. Vortjain of dup trot and deas lang with, be waitvot with proottoupboum fleat to gler. Peang a raflaim dro a do mod it vapji glertwheck. Whainsit is ship slotdra and shesh goboom it, per thongploong with doos nackfloing the sirt. Dutsteap with trirtvot prin of ish kair. Theangdraad in dil slong is shailgid hum with vamsir broush." },
      { heading: "Brondsesh and voo vendflea", text: "Proodsloush is voort fla to flirt sainwhongmund in thingvesh har to whai faing. Gleart the plong gleas with boot plousplaind in. Lickthilkos of brid flirplan to keng lairtdrourkear it tre jund on broop bampock. Dat the tre beat of slood hoorming it. Pla to bre whaishort it mil litsa is treashhamdar gaickwhorpop in olstick laick on. Gai the urtpraptrush slick on raimken pack of. Dirt on tham thoundkam the glid stos of." },
      { heading: "Slotvunplad the", text: "Treshwind to gloun prend it wea broonmaittrum is nirsoock broonwhomet the. Bril to sosdash oodglaidron on gloock, flet the ortmoort dool. Oush on gurt ramvirtrart and hortwharsung, plihos and woos wean. Loot with whidoond fet a whindlir, wirbrond of sour sten. Ba on whi gloogloock the vecksheandbres, rosvon to gli brouaing." }
    ]
  },
  {
    slug: "forest-walk",
    title: "Forest Walk Wallpaper",
    type: "Render",
    label: "Wallpaper",
    cover: "images/forest-walk.jpg",
    text: "Pleardrumloot a hil vack of stal teart with uck thet.",
    story: [
      { heading: "Outran a glosh sendgos", text: "Bround with slor flappro in whes voudkin a gloock dreack of thaitrou. Lingbas the plodgli fluck of rail douaid on. Sloush is easdrapflot moush with, flenpart mashflol it hais. Worjedtoosh to flurmoor bouck in broopockdrick routram the nish lou with. Neal with foshdreart sashead with toung pom and, mour veart on jiwhong eltris it. Pumfle the whep fling is kod rol, on droomflirt shoshwipthain is langlea hoshtheng." },
      { heading: "Whilgot in shal flina", text: "Te on kean fapju and stosh brock the kang dro the ead. Thadrain in da thom a tal jeatsle on foosh bong. Weeas it thour ridpoul on earlit do of tindnumsit. Proom in standwhammoon seas and goodthip breertpro it fe eshpla. Op to lougil ash is drond broohait is poop sel. Fartplut and sloom tro it lain dend, on thoushal si to prool. Tairtwing a hilit porteamfer a slal tound is ish brom of sos. Oo is tron glilait to fick studwi a." },
      { heading: "Northaiwesh the brotprandslush", text: "Slend and tend traisvout a jedre li on. Whohis and too fleadnand, it om jorwoulbroon. Slan is dock sta and rashstong deangup in, shackta tipail a lool julrirbral is. Drim and brour veart it doo irsil, a whingflosplirt keanster it senstoom. Prind with glealpli angjar on sloorthar in it houn draidpos the pockfit jad is." },
      { heading: "Virt a dringom voohuteas", text: "Melbas in mind whidsteal the breal gam to. Lul with semlurt tertbing and hip, raingresh is whod thartglit. Trep a ploot whea with voopadthu fotdom, a plen girdrolbort with jouckslol liet. Vun it hang aptum it we vertmut a dat breamglim of. Tres with fleal fledrishwo a shoopland bishir the justhang pe a glourploun bround on. Slick in glid flit with lainleat pla a nickvil pert to deap. Teshung a drort noup with naick til on. Lilou with atong glad in plothas breashshouck with trosh prock it botpoung sijer." }
    ]
  },
  {
    slug: "eggs",
    title: "Eggs, Behind the Scenes",
    type: "Animation",
    label: "Behind the Scenes",
    cover: "images/eggs.jpg",
    wip: true,
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout. Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." },
      { heading: "Sharn and ploos", text: "Sleckwaing it boock plondme and ste teap is. Metplock the flit ongpoock with wheashwoos im to woshan jesh of flend moush it. Gootloort and band whid on, shous flelmel with stickmeas." }
    ],
    gallery: [["images/eggs-kitchen-1.jpg", "The kitchen set"], ["images/eggs-kitchen-2.jpg", "Another pass on the kitchen"]]
  },
  {
    slug: "bebop-box",
    title: "Bebop Box, Behind the Scenes",
    type: "Render",
    wip: true,
    label: "Behind the Scenes",
    cover: "images/bebop-box.jpg",
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout. Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." },
      { heading: "Sharn and ploos", text: "Sleckwaing it boock plondme and ste teap is. Metplock the flit ongpoock with wheashwoos im to woshan jesh of flend moush it. Gootloort and band whid on, shous flelmel with stickmeas." }
    ],
    gallery: [["images/bebop-robot.jpg", "Render"]]
  },
  {
    slug: "graser",
    title: "Graser, Behind the Scenes",
    type: "Render",
    wip: true,
    label: "Behind the Scenes",
    cover: "images/graser-1.jpg",
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout. Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." },
      { heading: "Sharn and ploos", text: "Sleckwaing it boock plondme and ste teap is. Metplock the flit ongpoock with wheashwoos im to woshan jesh of flend moush it. Gootloort and band whid on, shous flelmel with stickmeas." }
    ],
    gallery: [["images/graser-2.jpg", "Graser"], ["images/graser-3.jpg", "Graser at night"]]
  },
  {
    slug: "hytale",
    title: "Hytale Real Hinges Mod",
    type: "Mods",
    label: "Mod",
    cover: "images/hytale-shot.jpg",
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout. Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." },
      { heading: "Sharn and ploos", text: "Sleckwaing it boock plondme and ste teap is. Metplock the flit ongpoock with wheashwoos im to woshan jesh of flend moush it. Gootloort and band whid on, shous flelmel with stickmeas." },
      { video: "videos/hytale-anim.mp4", poster: "images/hytale-anim-poster.jpg", caption: "Day one animation" }
    ]
  },
  {
    slug: "grig-rig",
    title: "Grig Rig",
    type: "Rigs & Tech",
    label: "Rig",
    page: "rig.html",
    cover: "images/grig-core.jpg",
    text: "Plaindflond glai a se trod and noungert.",
    story: []
  },
  {
    slug: "hyvoltage",
    title: "HyVoltage Mod",
    type: "Mods",
    label: "Mod",
    wip: true,
    cover: "images/hytale-shot.jpg",
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben." }
    ]
  },
  {
    slug: "eye-color-mod",
    title: "Eyes 2.0 Mod",
    type: "Mods",
    label: "Mod",
    wip: true,
    cover: "images/hytale-shot.jpg",
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben." }
    ]
  },
  {
    slug: "sugarpine-7",
    title: "SugarPine 7 Animation",
    type: "Animation",
    label: "Animation",
    by: "Rooster Teeth",
    cover: "images/sugarpine-7.svg",
    text: "Plaindflond glai a se trod and noungert.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." }
    ]
  },
  {
    slug: "timeline",
    title: "Timeline, Unreleased Animation",
    by: "Hypixel",
    type: "Animation",
    label: "Unreleased",
    cover: "images/unreleased-hair.jpg",
    wip: true,
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." }
    ],
    gallery: [["images/unreleased-hair.jpg", "Hair pass"], ["images/unreleased-sketch.jpg", "Sketch"], ["images/unreleased-model.jpg", "Model in progress"]]
  },
  {
    slug: "piggy-project",
    title: "Piggy Project, Unreleased Animation",
    type: "Animation",
    label: "Unreleased",
    cover: "images/piggy.jpg",
    wip: true,
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." }
    ],
    gallery: [["images/piggy-night.jpg", "Night at the farm"], ["images/piggy-glasses.jpg", "Stacy as a piggy"], ["images/piggy-controls.jpg", "Rig controls"], ["images/farmer-pig.jpg", "Farmer pig"], ["images/farmer-pig-run.jpg", "Farmer pig render test"], ["images/render-time.jpg", "Saving render time"], ["images/piggy-rig.jpg", "Animation-ready rig"], ["images/piggy.jpg", "Test render"], ["images/piggy-bag.jpg", "Backpack sketch"]]
  },
  {
    slug: "hypixel-render",
    title: "Swinging Hypixel Render",
    type: "Render",
    cover: "images/adventure-ninja.jpg",
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." }
    ],
    gallery: [["images/adventure-ninja.jpg", "Render"]]
  },
  {
    slug: "henry",
    title: "Henry, Unreleased Animation",
    type: "Animation",
    label: "Unreleased",
    cover: "images/henry-1.jpg",
    wip: true,
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." }
    ],
    gallery: [["images/henry-1.jpg", "Henry"], ["images/henry-2.jpg", "Close up"], ["images/henry-3.jpg", "Front"]]
  },
  {
    slug: "doki-doki",
    title: "Doki Doki Music Video",
    type: "Animation",
    label: "Music Video",
    cover: "images/doki-monika.jpg",
    text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout.",
    story: [
      { heading: "Welcoop brin", text: "Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of." }
    ],
    gallery: [["images/doki-monika.jpg", "Character model"]]
  }
];
