// ===== Settings: edit this file on GitHub (pencil icon) =====
window.TS_CONFIG = {
  // Paste the web app URL from the Google script here (README step 3). It looks like
  // https://script.google.com/macros/s/AKfycb.../exec
  scriptUrl: 'https://script.google.com/macros/s/AKfycbx9-RjFStPYhseD2YjoIVkhWV8p0vNjOVaHEnsHdqF9o_GLls8IbGa-_1mzIRZq36Ag/exec',

  // Pay period starts on this day of the month (26 = 26th to 25th)
  periodStartDay: 26,

  // Unpaid lunch taken off each worked day, in minutes (0 = hours worked is simply finish minus start).
  // Example: 30 if staff clock in and out but 30 minutes lunch is not paid.
  lunchMinutes: 0,

  // Hours that count as one leave / sick day when totals are shown in days
  dayHours: 8.75,

  // How sick time is printed on the register.
  // 'actual'   = the hours entered (8.75 h sick day prints 8.75).
  // 'template' = the old Excel formula, which prints sick slots / 2 (+0.25 from 8.5), so 8.75 h prints as 17.75.
  // Use 'template' only if finance confirms that is the intended rule.
  sickRule: 'actual',

  // Public holidays (yyyy-mm-dd). "Fill empty weekdays" marks these as public holidays instead of normal days.
  // South Africa 2026 and 2027 (a holiday on a Sunday moves to the Monday). Add next year's when you get them.
  holidays: [
    '2026-01-01','2026-03-21','2026-04-03','2026-04-06','2026-04-27','2026-05-01','2026-06-16','2026-08-10','2026-09-24','2026-12-16','2026-12-25','2026-12-26',
    '2027-01-01','2027-03-21','2027-03-22','2027-03-26','2027-03-29','2027-04-27','2027-05-01','2027-06-16','2027-08-09','2027-09-24','2027-12-16','2027-12-25','2027-12-27'
  ]
};
