# Guruith portfolio site

Plain HTML, CSS and JS. Open `index.html` to view it.

This was copied from the online "Guruith Portfolio" page on Dec 27, 2026
(version 1798381702-6e2d). The online page is now at version 1798383310-85ee and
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
- "Hire me" now fits on small phones (checked at 360px wide)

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
