/*
  YOUR PROJECTS
  Every card and every project page comes from this list, in this order.
  The first project is the big one on the home page.

  To add one: copy a block from { to }, paste it, change the words and pictures.

  slug      short id for the page address: letters, numbers and dashes only
  title     the project name
  type      Animation, Scene, Character, Model... A new type makes a new filter.
  cover     the main picture
  focus     optional, which part of the picture the card shows, e.g. "50% 20%"
  video     optional, a file ("videos/reel.mp4") or a YouTube link.
            The card gets a play button and the video sits at the top of the page.
  text      the short description
  story     optional, a longer write-up: { heading, text } or { images: [[file, caption], ...] }
  gallery   optional, extra pictures: [file, caption]
*/
window.PROJECTS = [
  {
    slug: "charge",
    title: "Charge",
    type: "Scene",
    cover: "images/charge.jpg",
    text: "A whole wolf pack, mid-charge, coming straight for the camera.",
    gallery: [["images/wolf-model.jpg", "A wolf in its simplest form"]]
  },
  {
    slug: "battlefield",
    title: "Battlefield",
    type: "Animation",
    cover: "images/battlefield-1.jpg",
    text: "Three heroes, one llama and far too many zombies. These are shots from the animation.",
    gallery: [
      ["images/battlefield-2.jpg", "One hero, one very large crowd"],
      ["images/battlefield-3.jpg", "A quiet moment before it goes wrong"],
      ["images/battlefield-4.jpg", "Night falls on the horde"],
      ["images/battlefield-5.jpg", "Direct hit"]
    ]
  },
  {
    slug: "archer",
    title: "The Archer",
    type: "Character",
    cover: "images/archer.jpg",
    focus: "50% 15%",
    text: "Goggles up, bow drawn, eyes on the bullseye."
  },
  {
    slug: "iron-golem",
    title: "Clockwork Golem",
    type: "Model",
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
    type: "Scene",
    cover: "images/egg-thief.jpg",
    text: "It was only one egg. The chickens disagree."
  },
  {
    slug: "relic",
    title: "Relic",
    type: "Model",
    cover: "images/relic.jpg",
    text: "A small hooded creature with a big stare, modeled in Maya and left on a stack of old library books.",
    gallery: [["images/relic-model.jpg", "Up close with the model"]]
  },
  {
    slug: "spider",
    title: "Spider King",
    type: "Character",
    cover: "images/spider.jpg",
    text: "Half man, half spider, all trouble."
  },
  {
    slug: "night-fortress",
    title: "Night Fortress",
    type: "Scene",
    cover: "images/night-fortress.jpg",
    text: "A fortress after dark, lit from the inside."
  },
  {
    slug: "warrior",
    title: "The Warrior",
    type: "Character",
    cover: "images/warrior.jpg",
    focus: "50% 10%",
    text: "Cape on, weapon over the shoulder. You can also find him leading the charge in Battlefield."
  },
  {
    slug: "red",
    title: "Red",
    type: "Character",
    cover: "images/red.jpg",
    focus: "50% 10%",
    text: "Hood up, fists up. Red isn't here to talk."
  },
  {
    slug: "sheep",
    title: "Two Blue Sheep",
    type: "Scene",
    cover: "images/sheep.jpg",
    text: "One is grazing. The other has just remembered something."
  },
  {
    slug: "gentleman",
    title: "The Gentleman",
    type: "Character",
    cover: "images/gentleman.jpg",
    focus: "50% 8%",
    text: "Top hat, monocle and a moustache that took longer than the hat."
  },
  {
    slug: "mountain-cabin",
    title: "Mountain Cabin",
    type: "Scene",
    cover: "images/mountain-cabin.jpg",
    text: "A small cabin with a very big view."
  },
  {
    slug: "pianist",
    title: "Late-Night Piano",
    type: "Character",
    cover: "images/pianist.jpg",
    focus: "50% 25%",
    text: "One piano, one bare bulb, no audience."
  },
  {
    slug: "llama",
    title: "Pack Llama",
    type: "Character",
    cover: "images/llama.jpg",
    focus: "50% 25%",
    text: "Ready to travel, and judging you for how much you packed."
  },
  {
    slug: "props",
    title: "Props",
    type: "Model",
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
    type: "Character",
    cover: "images/zombie.jpg",
    focus: "50% 8%",
    text: "Slouched, green and in no particular hurry."
  },
  {
    slug: "forest-walk",
    title: "Forest Walk",
    type: "Scene",
    cover: "images/forest-walk.jpg",
    text: "A grass block for a hat, and somewhere to be."
  },
  {
    slug: "villager",
    title: "The Villager",
    type: "Character",
    cover: "images/villager.jpg",
    focus: "50% 12%",
    text: "Long robe, longer day."
  }
];
