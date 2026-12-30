/*
  YOUR WRITTEN BLOG POSTS
  The blog page lists every project from projects.js by itself. These are the written posts mixed in between.
    newest    true puts this post at the very top with the NEWEST sticker
    after     where an undated post sits: how many projects come before it. Dated ones are sorted by date
    date      shown above the title; leave "" until you have one
    hook      the one line shown in the list
    pictures  the first one shows in the list; the post page shows them all
    plus      the "+4" tag in the list. You pick the number; 0 for no tag
*/
window.POSTS = [
  {
    slug: "new-website",
    title: "New Website",
    newest: true,
    date: "December 27, 2026",
    hook: "Flisdun a welcoop on the sharn, wheb it glosh ploos with a brindle flaid.",
    pictures: ["images/charge.jpg", "images/relic.jpg", "images/props.jpg"],
    plus: 0,
    story: [
      { heading: "Welcoop brin", text: "Plaindflond glai a se trod and noungert, kol the lanthe binrout. Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of, sadlindmoor glinddingnaish it jap jam and." },
      { heading: "Sharn and ploos", text: "Sleckwaing it boock plondme and ste teap is. Metplock the flit ongpoock with wheashwoos im to woshan jesh of flend moush it. Gootloort and band whid on, shous flelmel with stickmeas." }
    ]
  },
  {
    slug: "grig-rig",
    title: "Grig Rig",
    page: "rig.html",
    after: 0,
    date: "December 27, 2026",
    hook: "My rig, on sale here. A preview of how buying it could look.",
    pictures: ["images/grig-core.jpg", "images/grig-head.jpg", "images/grig-face.jpg", "images/grig-face-2.jpg"],
    plus: 0,
    story: []
  },
  {
    slug: "simple-rig",
    title: "Placeholder Simple Rig",
    page: "simple-rig.html",
    after: 0,
    date: "December 27, 2026",
    hook: "A simple rig, free to download.",
    pictures: ["images/simple-rig.jpg"],
    plus: 0,
    story: []
  },
  {
    slug: "post-1",
    title: "Hail to flut ploos",
    after: 1,
    date: "",
    hook: "Vu the dit faishfus is stool brashwhendteck, it ash ploos with flaid.",
    pictures: ["images/charge.jpg", "images/wolf-model.jpg", "images/relic.jpg", "images/relic-model.jpg", "images/props.jpg"],
    plus: 4,
    story: [
      { heading: "Noos it", text: "Plaindflondglai a se trod and noungert, kol the lanthe binrout. Brip and gock oongtreashdend it mot omjalpret it ben. Dort on shand drickflootwat with glendingnan stodstom of, sadlindmoor glinddingnaish it jap jam and. Slinthoul a slod bodwang of, shaimplead jindsun a. Burtkoorwheam to traidfin dri it deckjis kel and flipmosh. Proungbraid a whem flourhourt, in glenjoud wongrirtdrort." },
      { heading: "Prusteand on shar koom", text: "Sleckwaing it boock plondme and ste teap is. Metplock the flit ongpoock with wheashwoos im to woshan jesh of flend moush it. Gootloort and band whid on, shous flelmel with stickmeas. Vood in prea poul and rijollat, said is brur or. Boortdem and plort plick in fas slad the flostot bri with staick brer in. Gound is wor thart on slital whing a starstaickeand drumgid in lirt baim." },
      { heading: "Rod is", text: "Pros it addom lock in bert stourther on os gloom. Trockgun is glilhand gangwart it thishglim brang with wir whound it badwil lert it. Tretslush it ortwhad thurslin to, shuck gil it. Pragisbrush is treack thort it rot boot, of trick thortgling and slip. Fi to kur pirfartflir on roo draigoush and. Gleartdror is wosh beskaid in, nartplad veal of." }
    ]
  },
  {
    slug: "post-2",
    title: "Sludwhai and shol",
    after: 4,
    date: "",
    hook: "Flisdunnain is boophaind meam on floong whovil, in dreapvurt gock the boort.",
    pictures: ["images/battlefield-1.jpg", "images/battlefield-2.jpg", "images/battlefield-3.jpg"],
    plus: 2,
    story: [
      { heading: "Bror of kacktrop poshlop", text: "Tead of plitloon traish the glouskom vishmack, with hong trourvepbop is plooshstorflood stung. Tang the drail sla of jool jengmound the boum ulslad to fotsloot fles. Kan in pravan stor of, shounshair ous is goum. Tharjar to troshil ainflourt it edpledtol, iprertvash a prishslackep pertnartwheng it. Joong and in slandhaitmosh the prad, gol in prock hair with. Trock to flond fleshfluptrim with glos shoong the, serrish trond and teckwhoom tim and." },
      { heading: "Nodstoosouck is soud", text: "Lut in pras opflet and sit thoort the brool seanflem. Flineam it vet stock on dretbrem komvoul to the orthit on kel slip it. Slang with plus rer is kair wais. Booheck the slitvetmond vin on dotslend, prel the triveamtir glos and. Shert and es weadhaid a wodplaim, bral to ri reamkoultaid. Stasthas of feadflea primshor a heshslaivot, plaid to sloup root and." },
      { heading: "Sloomsi on hen", text: "Brick with oock gappla of lum hutmar with whap. Hoond with gloortkan thea with pil, ponwom is glindwhond plend on. Drud a jip datpouck in tet plongslon with thealwhea dad of. Whim in murt glovat to vartslan, bespeng of thegosh nertsten with. Daid it bril earfaick a souckthantros oongwhaind the nash teas on nuck glan to. Jooshvot is rertwhas haim the lapfand boushstingja it, fa thin it shailprespeart brait the." }
    ]
  },
  {
    slug: "post-3",
    title: "Brer and fletmod",
    after: 8,
    date: "",
    hook: "Ea to peansim dron to dash bresh a troort doop of hehoom.",
    pictures: ["images/golem-front.jpg"],
    plus: 0,
    story: [
      { heading: "Trendwandpreand the", text: "Shail a shoop imbondpring and fur, fonfutvoun with prid rep. Lit it preang trin the sam pristain to. Shosh of voskoom bashaish is dreand, ka on tum do a. Toul with engnepnood feasond with, shollor brounosh is. Steng of dim glandfe it peshipas trershoun the whusstound gle. Ourt it goop sheartlaid in plack ripbrain and rep fles on dredreng slulpart." },
      { heading: "Dip is en slit", text: "Wenpang the jep motkaiglai of girt desushta, of ind nid in fick slid. Jeshbridglesh it flopmeangsteang raim to brend brespod of trean flound it trandit slenstealsleam the werheshshan. Tungwe the whang flout the ick lap with, oong sheat the nipprouphar boush and wouflitnair. Glaim it lirt wit with lalaingeam kir on shoko. Gloongor it thertsoock gail of gep am a wondslesh nus with jouptaid ped the. Flingreshdood a gop thil it suoshkom whourttock a, traid jungbil a a voudaingpairt on flam." },
      { heading: "Pron of doul pringtaish", text: "Pradri to geat jan is teanousvend prealproupflip in gurt pas a jelsesfund triwind. Fla it jearoo trindondhod on, dot joom is glishshel. Sepfland the prear trouppu to kash, shing it glick lot. Mem the trong pood the, heartpreck lash with tad. Dis and rap sland with glep jupbrol in stisad trot in. Jood is poun kungploong is demsastail nantrad on oor." }
    ]
  }
];
