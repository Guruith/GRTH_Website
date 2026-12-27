/*
  YOUR PROJECTS
  Every card and every project page comes from this list, in this order.
  The first project is the big one on the home page.

  To add one: copy a block from { to }, paste it, change the words and pictures.

  slug      short id for the page address: letters, numbers and dashes only
  title     the project name
  type      "Animation", "Render" or "Behind the Scenes". This is the tab it sits under.
            "Render" shows as "Renders & Models": finished models you want to show off go there. Unfinished work is "Behind the Scenes".
            A tab only shows when something is in it. A new word here makes a new tab.
  cover     the main picture
  focus     optional, which part of the picture the card shows, e.g. "50% 20%"
  label     what it is, shown on the card: "Music video", "Wallpaper render", "Program"...
  wip       optional, true shows "Work in progress"
  youtube   optional, a YouTube video id. The card gets a "Video" tag and its page a
            "Watch on YouTube" button. (YouTube can't play inside the online page.)
  video     optional, a file ("videos/reel.mp4") or a YouTube link.
            The card gets a play button and the video sits at the top of the page.
  link      optional, a full web address (https://...), for a blog post. The card then opens
            that address instead of a project page. Give it a cover and label: "Blog".
  text      the short description
  story     optional, a longer write-up: { heading, text } or { images: [[file, caption], ...] }
  gallery   optional, extra pictures: [file, caption]
*/
// The big slider at the top of Featured Projects shows these, in this order.
// Use the slug of any project below. They stay in the normal list too.
window.FEATURED = ['adventure-awaits', 'dragonhearted', 'mine-all-day'];

window.PROJECTS = [
  {
    slug: "adventure-awaits",
    title: "Adventure Awaits",
    type: "Animation",
    label: "Animated trailer",
    cover: "images/video-adventure-awaits.svg",
    youtube: "2Gos__QDyss",
    text: "Co-directed and co-wrote this Hypixel SkyBlock short, plus rigging and layout."
  },
  {
    slug: "dragonhearted",
    title: "Dragonhearted",
    type: "Animation",
    label: "Music video",
    cover: "images/video-dragonhearted.svg",
    youtube: "07rtl-zcQhg",
    text: "CaptainSparklez music video. Animation, extra rigging, modeling and dynamics."
  },
  {
    slug: "mine-all-day",
    title: "Mine All Day",
    type: "Animation",
    label: "Music video",
    cover: "images/video-mine-all-day.svg",
    youtube: "UAlIq7BKNxg",
    text: "PewDiePie music video. Additional animation."
  },
  {
    slug: "battlefield",
    title: "Battlefield",
    type: "Animation",
    label: "Animated trailer",
    cover: "images/battlefield-1.jpg",
    youtube: "v-Q3WzfFzk4",
    text: "Three heroes, one llama and far too many zombies. From the Wynncraft Mob Update trailer.",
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
    title: "Minecraft Live 2022",
    type: "Animation",
    label: "Animated trailer",
    cover: "images/video-minecraft-live-2022.svg",
    youtube: "jMe3tdyjouM",
    text: "The announcement trailer for Minecraft Live 2022."
  },
  {
    slug: "artistic-hallowing",
    title: "Artistic Hallowing",
    type: "Animation",
    label: "Music video",
    cover: "images/video-artistic-hallowing.svg",
    youtube: "uTlDIyH_-5w",
    text: "A Bendy animated music video from Cubical."
  },
  {
    slug: "build-battle-2",
    title: "Build Battle 2",
    type: "Animation",
    label: "3D animation",
    cover: "images/video-build-battle-2.svg",
    youtube: "Cd7LJ8FQfuw",
    text: "An Alex and Steve Life animation from Blue Monkey."
  },
  {
    slug: "everything-challenge",
    title: "The Everything Challenge",
    type: "Animation",
    label: "Intro animation",
    cover: "images/video-everything-challenge.svg",
    youtube: "Yv57r0DWWcY",
    text: "Series animation for Joey Graceffa Games. Animation by Guruith."
  },
  {
    slug: "adorable-toast",
    title: "Adorable Toast",
    type: "Animation",
    label: "3D animation",
    cover: "images/video-adorable-toast.svg",
    youtube: "b2tEpTc6C9I",
    text: "A short animation from Blue Monkey."
  },
  {
    slug: "far-lands",
    title: "Far Lands, Episode 4",
    type: "Animation",
    label: "Intro animation",
    cover: "images/video-far-lands.svg",
    youtube: "ai-8CJwVyac",
    text: "YouTuber intro work for the Far Lands series."
  },
  {
    slug: "advent-calendar",
    title: "The Grinch, Advent Day 6",
    type: "Animation",
    label: "Intro animation",
    cover: "images/video-advent-calendar.svg",
    youtube: "wsaJdl-M_ME",
    text: "YouTuber intro work for an advent calendar series."
  },
  {
    slug: "scarecrow",
    title: "The Scarecrow",
    type: "Animation",
    label: "3D animation",
    cover: "images/video-scarecrow.svg",
    youtube: "af8O7-rw2Z0",
    text: "A short animation from Blue Monkey."
  },
  {
    slug: "wynncraft-trailer",
    title: "Wynncraft Trailer",
    type: "Animation",
    label: "Animated trailer",
    cover: "images/video-wynncraft-trailer.svg",
    youtube: "XhqASGo2MOE",
    text: "The official trailer for the Wynncraft server."
  },
  {
    slug: "chilly",
    title: "Chilly",
    type: "Animation",
    label: "Short film",
    cover: "images/video-chilly.svg",
    youtube: "Ew4YpKCXeYE",
    text: "My own short: a lost traveler meets an icy cold friend."
  },
  {
    slug: "tactical-skeleton",
    title: "Tactical Skeleton",
    type: "Animation",
    label: "Short film",
    cover: "images/video-tactical-skeleton.svg",
    youtube: "3w7tqRJQyuU",
    text: "My own short: Skelly tries some new tactics."
  },
  {
    slug: "charge",
    title: "Charge",
    type: "Render",
    label: "Wallpaper render",
    cover: "images/charge.jpg",
    text: "A whole wolf pack, mid-charge, coming straight for the camera.",
    gallery: [["images/wolf-model.jpg", "A wolf in its simplest form"]]
  },
  {
    slug: "archer",
    title: "The Archer",
    type: "Render",
    label: "Character render",
    cover: "images/archer.jpg",
    focus: "50% 15%",
    text: "Goggles up, bow drawn, eyes on the bullseye."
  },
  {
    slug: "iron-golem",
    title: "Clockwork Golem",
    type: "Behind the Scenes",
    label: "3D model",
    wip: true,
    cover: "images/golem-front.jpg",
    focus: "50% 0",
    text: "An iron golem rebuilt as a machine, with gears in its joints and a glass case for a head.",
    story: [
      { heading: "A golem with working parts", text: "From the front it looks like the golem you know: heavy shoulders, long arms and a few vines that have been there for years. Look closer and the armor is only a shell." },
      { images: [["images/golem-back.jpg", "From behind, the glass shows what's turning inside"], ["images/golem-joints.jpg", "Each limb splits into plates and gears"]] },
      { heading: "Built to move", text: "The arms and legs are separate plates around a dark inner frame, so gaps open at the elbows and knees when it bends. The gears sit in those gaps, where you'd catch them mid-step." },
      { images: [["images/golem-parts.jpg", "The full model, with a limb pulled apart beside it"]] },
      { images: [["images/golem-render.jpg", "Lit from below, moss glowing"]] }
    ]
  },
  {
    slug: "egg-thief",
    title: "The Egg Thief",
    type: "Render",
    label: "Wallpaper render",
    cover: "images/egg-thief.jpg",
    text: "It was only one egg. The chickens disagree."
  },
  {
    slug: "relic",
    title: "Relic",
    type: "Render",
    label: "Character render",
    cover: "images/relic.jpg",
    text: "A small hooded creature with a big stare, modeled in Maya and left on a stack of old library books.",
    gallery: [["images/relic-model.jpg", "Up close with the model"]]
  },
  {
    slug: "spider",
    title: "Spider King",
    type: "Render",
    label: "Character render",
    cover: "images/spider.jpg",
    text: "Half man, half spider, all trouble."
  },
  {
    slug: "night-fortress",
    title: "Night Fortress",
    type: "Render",
    label: "Wallpaper render",
    cover: "images/night-fortress.jpg",
    text: "A fortress after dark, lit from the inside."
  },
  {
    slug: "warrior",
    title: "The Warrior",
    type: "Render",
    label: "Character render",
    cover: "images/warrior.jpg",
    focus: "50% 10%",
    text: "Cape on, weapon over the shoulder. You can also find him leading the charge in Battlefield."
  },
  {
    slug: "red",
    title: "Red",
    type: "Render",
    label: "Character render",
    cover: "images/red.jpg",
    focus: "50% 10%",
    text: "Hood up, fists up. Red isn't here to talk."
  },
  {
    slug: "sheep",
    title: "Two Blue Sheep",
    type: "Render",
    label: "Wallpaper render",
    cover: "images/sheep.jpg",
    text: "One is grazing. The other has just remembered something."
  },
  {
    slug: "gentleman",
    title: "The Gentleman",
    type: "Render",
    label: "Character render",
    cover: "images/gentleman.jpg",
    focus: "50% 8%",
    text: "Top hat, monocle and a moustache that took longer than the hat."
  },
  {
    slug: "mountain-cabin",
    title: "Mountain Cabin",
    type: "Render",
    label: "Wallpaper render",
    cover: "images/mountain-cabin.jpg",
    text: "A small cabin with a very big view."
  },
  {
    slug: "pianist",
    title: "Late-Night Piano",
    type: "Render",
    label: "Character render",
    cover: "images/pianist.jpg",
    focus: "50% 25%",
    text: "One piano, one bare bulb, no audience."
  },
  {
    slug: "llama",
    title: "Pack Llama",
    type: "Render",
    label: "Character render",
    cover: "images/llama.jpg",
    focus: "50% 25%",
    text: "Ready to travel, and judging you for how much you packed."
  },
  {
    slug: "props",
    title: "Props",
    type: "Render",
    label: "Prop render",
    cover: "images/barrels.jpg",
    text: "Lanterns, barrels and scaffolding: the small things that make a blocky world feel lived in.",
    gallery: [
      ["images/props.jpg", "A lantern, barrels and scaffolding"],
      ["images/lectern.jpg", "Lectern"],
      ["images/cactus.jpg", "Cactus"]
    ]
  },
  {
    slug: "zombie",
    title: "Zombie",
    type: "Render",
    label: "Character render",
    cover: "images/zombie.jpg",
    focus: "50% 8%",
    text: "Slouched, green and in no particular hurry."
  },
  {
    slug: "forest-walk",
    title: "Forest Walk",
    type: "Render",
    label: "Wallpaper render",
    cover: "images/forest-walk.jpg",
    text: "A grass block for a hat, and somewhere to be."
  },
  {
    slug: "villager",
    title: "The Villager",
    type: "Render",
    label: "Character render",
    cover: "images/villager.jpg",
    focus: "50% 12%",
    text: "Long robe, longer day."
  }
];
