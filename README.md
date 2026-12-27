# Guruith portfolio site

Plain HTML, CSS and JS. Open `index.html` to view it.

This was copied from the online "Guruith Portfolio" page on Dec 27, 2026
(version 1798381702-6e2d). The online page is now at version 1798389996-bfd5 and
matches this repo. Compared with older copies, the online page had:

- a Downloads page (`downloads.html`) where each item has its own page
  (`download.html`, listed in `downloads.js`)
- a `styles.css` fix for the logo squashing on phones
- "Hire me!" on the front-page button
- a new Discord section on the home page, with its join link
- YouTube and Twitter links under the contact form
- a contact form in place of the email address. It is not connected to a service
  yet, so it does not deliver messages. Until then its pop-up says it is a test

Changes made after the copy, both here and online:

- the new bright blue logo
- the top bar says "Home" instead of "Work", and the tab you are on is bold with a blue bar under it
- on the home page, tapping the top-left logo scrolls to the top
- faint left and right arrows on the front-page picture
- 16:9 project cards that zoom a little when you point at them
- bigger, centered card titles with a short description under each
- 15 videos lead the home page, each with a "Watch on YouTube" page (list in
  `projects.js`). Their covers are title tiles in `images/video-*.svg`; real
  thumbnails can replace them by changing `cover` in `projects.js`
- the top bar fits on small phones (checked at 360px wide; two rows once the logo shows)
- the normal blue logos and a photo on the home and About pages
- page order: front picture, "Hi, I'm Preston!", Work, Downloads, Discord, Contact
- top bar: Home, About me, Downloads, "Contact Me", YouTube and Twitter icons
- the Work heading and tabs stay under the top bar while you scroll the work
- smaller first project, so picture, title and text fit on a desktop screen
- cards say what each project is (`label`), and `wip: true` adds "Work in progress"
- video pictures point at YouTube's thumbnails; if they can't load, the title
  tile shows. The project page has a YouTube player and a "Watch on YouTube"
  button. Where the player is blocked, the picture shows instead
- the Battlefield project has the Wynncraft mob update video
- Downloads has two categories, "My Rigs" (Grig Rig, coming soon) and "My Programs"
  (placeholder cards for now). Edit both lists in `downloads.js`
- a mid-size Discord band (site blues into violet), G logo + Discord logo, Join
  button. `logo/discord.svg`, `youtube.svg` and `x.svg` come from the
  simple-icons library, not the brands' own downloads
- thin light lines between the home page sections, a square-edged Contact section
  and a small V "scroll" arrow on the front picture
- the Adventure Awaits thumbnail is the first front-page picture
  (`images/adventure-awaits.jpg`, 1280x720)
- the Work section is titled "Featured Projects", with a big video slider on top
  (pick the videos in `FEATURED` in `projects.js`). It has arrows
  and dots, moves every 5s, and waits 20s after a tap (`PACE`, `REST` in `script.js`)
- a "Join Discord" button at the top right of every page, and a big join button
  in the Discord band
- the Hypixel H is painted out of the front-page Adventure Awaits picture
  (untouched copy: `images/adventure-awaits-original.jpg`)
- a "Created for" row under "Hi, I'm Preston", two rows of four, ending with "& more" (names stand
  in for logos)
- the Downloads section is tighter and marked with a download icon
- the footer says "© 2026 Guruith"
- the background is dark, with a glow in the middle and a fine grain, the photo sways,
  and Downloads is centered

Later changes on the same day, which replace anything above that disagrees:

- project tabs are All, Animations, Renders & Models and Behind the Scenes (`type` in
  `projects.js`); a tab with nothing in it hides. A project with a `link` is a blog
  card that opens that address (none added yet)
- the contact form is about 25% smaller and only on Home and About. On other pages
  the top "Contact Me" button goes to the form on Home
- the top bar is logo left, links centered, Discord right, and the Discord button is
  the site's bright blue

Also: the top bar now keeps the logo at the left edge and everything else at the
right edge, and there are two down arrows on Home (front picture, and under "Hi, I'm
Preston!" down to Featured Projects). This replaces the "links centered" line above.

The YouTube player only shows on a real web address. In the online preview or from
a folder on a computer, the picture shows and opens YouTube (that avoids error 153).

Taken off the site "for now" (pictures kept in `images/`): The Villager, Pack Llama,
Mountain Cabin, Two Blue Sheep and Night Fortress. About now shows Charge for "Scenes".

## Before using a local copy on the PC

The PC folder may hold changes that never reached the online page.
**Compare and merge. Don't overwrite either side.**

1. Clone this repo into a new folder next to the existing site folder:
   `git clone https://github.com/Guruith/GRTH_Website.git`
2. Compare the two folders file by file.
3. Bring the PC-only changes into the cloned folder, keeping the Downloads pages.
4. Commit and push, then work from the cloned folder.

## Rule for the rig download

The downloadable rig is never listed as "Minecraft" anywhere on the site.
The rig file has not been added yet.
