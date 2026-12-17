# Timesheet app (staff fill in, office collects)

Staff open a personal link on their phone and, for each day, say whether they came to work. If they did they pick the time they started and finished (if short of a full day they choose Leave or Unpaid leave for the rest); if not they pick Leave, Sick leave or Family responsibility and can add a comment. Then they press Send. Public holidays fill in by themselves. The office sees the times, comments and which days do not balance.
You and one colleague sign in (PIN), see who has handed in, mark timesheets received / return them / sent to accounts,
and print or download each person's attendance register in the PreciousPrint layout.

All data lives in ONE Google Sheet that only you and your colleague can open.

## Setup (about 20 minutes, once)

### 1. Make the Google Sheet and add the script
1. In Google Drive create a new Google Sheet. Name it "Timesheets".
2. Menu **Extensions > Apps Script**. Delete the sample code, paste the whole of `google-script.txt`, click Save.
3. Go back to the sheet and reload the page. A **Timesheets** menu appears.
4. **Timesheets > 1. Set up sheets**. Allow the permissions when Google asks
   (Advanced > Go to project > Allow). It creates the Staff, Admins, Submissions and Config sheets.

### 2. Add people
- **Admins** sheet: you and your colleague, one row each: Name and a PIN. Use 6 or more digits.
- **Staff** sheet: one row per person: Name, Employee No, Normal day hours (8.75, or 8.5 for those who work 8.5). Leave Code empty.
- **Timesheets > 2. Generate staff codes**. Each person gets a 6-letter code.
- Share the sheet (Share button) with your colleague as Editor. Do not share it with anyone else.
- To stop someone: type No in their Active column.

### 3. Connect the app to the sheet
1. In Apps Script click **Deploy > New deployment**, type **Web app**.
   Execute as: **Me**. Who has access: **Anyone**. Deploy and copy the **Web app URL**.
2. On GitHub open `config.js`, click the pencil, paste the URL between the quotes of `scriptUrl`, commit.

### 4. Put the app on GitHub Pages
1. New repository on github.com, e.g. `timesheet-app`. Add file > Upload files: upload every file from this folder (all in one folder). Commit.
2. Settings > Pages > Deploy from a branch > `main` / root > Save. After a minute the app is at
   `https://YOUR-NAME.github.io/timesheet-app/`.
3. In the Google Sheet, **Config** sheet, put that address in cell B1. The **Personal link** column in the Staff sheet now shows each person's link.

### 5. Send people their link
Copy each person's Personal link from the Staff sheet and WhatsApp it to them. They open it, then:
- **Android:** Chrome menu (three dots) > Install app (or tap the Install button the app shows).
- **iPhone:** open the link in **Safari**, tap Share (square with arrow) > Add to Home Screen.
After that it opens like a normal app and remembers who they are. If they ever need to type their code, it is shown under their name.

## Every month
1. Staff fill in and press **Send to office** (they can change and re-send until you mark it received).
2. You open `https://YOUR-NAME.github.io/timesheet-app/?admin` (save it as a bookmark / home screen icon), enter your PIN.
3. Tap a person: check the days, then **Received**, or **Return** with a note (they see the note and can fix it).
4. **Print all** gives one register per person (Save as PDF or print). **Copy summary** pastes a totals table into Excel.
5. Mark **sent to accounts** when done. Received timesheets are locked for staff.

## Monthly: employee tabs and print tab
Each month, once staff have sent their timesheets: in the Google Sheet choose **Timesheets > 3. Build employee tabs**, type the first day of the period (for example 2026-11-26, or leave empty for the current one) and press OK. 
- **"<Name>"** is the data tab, laid out like the personal tab in your Excel template: one row per date, Total / Normal / Over / lve-pln / Lve-sck / PPH, then the 15-minute slots from 00:00 to 23:45. The extra columns after the slots are lve-frs, unpaid, Start, Finish and Comment. Weekdays that do not add up to the normal day show ERROR in red. Each month's rows are added underneath the previous month.
- **"<Name> Print"** is the attendance register in the template layout. It reads from the data tab by date, so you can print it or copy it as it is. In Google Sheets: File > Print > Current sheet > Fit to width. Family responsibility shows in red as "Family resp." and its hours are included in Time off. Unpaid hours are not printed on the register; they are listed under the register, outside the print area.
- **Timesheets > 4. Save print PDFs** saves every Print tab as a PDF in a Drive folder called "Attendance registers", with the template's print settings (A4, portrait, fit to one page, narrow margins, print area B1:P46). Google Sheets cannot keep print settings on a tab, so use these PDFs for printing and for finance.
- A hidden tab called "Print template" holds that layout; every employee's Print tab is a copy of it. Weekends are shaded automatically. Leave that tab alone.
- Running it again for the same period rewrites those rows and the Print tab. To keep last month's Print tab, right-click the tab > Duplicate (or download it as PDF) before building the new month.

## Good to know
- Overtime is worked out automatically: anything over the normal day hours (8.75 unless set otherwise on the Staff sheet) counts as overtime. Unpaid leave is kept in the sheet and the office view but is not a column on the printed register.
- If staff have an unpaid lunch that is not part of the 8.75 hours, set `lunchMinutes` in `config.js` (for example 30).
- After changing the script: Timesheets > 1. Set up sheets (adds the new Unpaid hrs and Family hrs columns), then Deploy > Manage deployments > pencil > New version > Deploy. Update the script BEFORE uploading the new app files.
- Sick time prints as the hours entered (a full 8.75 h sick day prints 8.75). Your old Excel sheet would print 17.75 for that; if finance says that is the intended rule, set `sickRule: 'template'` in `config.js`. Everything else on the register follows the template exactly.
- A timesheet can be changed by whoever has that person's link, so treat links like passwords. If a link leaks, clear that person's Code in the Staff sheet and run Generate staff codes again, then send the new link.
- After 8 wrong PIN attempts the office sign-in pauses for 15 minutes.
- No signal? Staff can still fill in; hours are kept on the phone and Send works once they have internet.
- Public holidays for 2026 and 2027 are in `config.js`; "Fill empty weekdays" marks them as public holidays. Add later years there.
- Changing the script later: Apps Script > Deploy > Manage deployments > pencil > New version > Deploy (the URL stays the same).
- `register-template.xlsx` is the one-sheet copy of the PreciousPrint layout used for the Excel download.
