# Timesheet Filler

A phone app for filling in the monthly attendance register. Enter start and end times per day; it works out the 15-minute slots, the monthly totals, and produces the register in the same layout as the PreciousPrint tab.

## Put it on GitHub Pages (works from a phone browser)

1. On github.com create a new repository, for example `timesheet-filler`.
2. Add file > Upload files, and upload **every file in this folder** (all of them sit in one folder, no sub-folders). Commit.
3. Settings > Pages > Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`. Save.
4. After a minute the app is at `https://<your-username>.github.io/timesheet-filler/`.
5. Open it in Chrome on your phone, then menu > Install app (or Add to Home screen).

## Using it

- Set "Period starts" (the 26th), your name and employee number.
- Tap a day, pick a quick fill (or add time blocks), tick PPH for public holidays.
- Export / print: **Print / Save as PDF** gives the register ready to print or hand in; **Download Excel register** gives the same page as an .xlsx.
- Entries are saved in the browser on that phone. Use the backup box in Export to move them.

## Files

- `index.html` the app
- `register-template.xlsx` one-sheet copy of your PreciousPrint layout (edit this if the template changes)
- `logo.jpg` the logo from the register header
- `exceljs.min.js`, `jszip.min.js` libraries used to build the .xlsx
- `manifest.webmanifest`, `sw.js`, `icon-*.png` make it installable and usable offline
