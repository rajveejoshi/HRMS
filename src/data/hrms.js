// All HRMS data is static. Company timezone: Asia/Kolkata. Office 09:30–18:30, grace 15 min.
export const me = { name: 'Aarav Mehta', designation: 'Frontend Engineer', dept: 'Engineering', manager: 'Neha Kapoor' };
export const schedule = { start: '09:30', end: '18:30', grace: 15, expectedHours: 8 };

export const attendance = [
  { id: 1, date: '01 Dec', inT: '09:24', outT: '18:35', hours: '9h 11m', status: 'COMPLETED' },
  { id: 2, date: '02 Dec', inT: '09:29', outT: '18:31', hours: '9h 02m', status: 'COMPLETED' },
  { id: 3, date: '03 Dec', inT: '09:21', outT: '18:40', hours: '9h 19m', status: 'COMPLETED' },
  { id: 4, date: '04 Dec', inT: '09:58', outT: '18:42', hours: '8h 44m', status: 'LATE' },
  { id: 5, date: '07 Dec', inT: '09:27', outT: '18:33', hours: '9h 06m', status: 'COMPLETED' },
  { id: 6, date: '08 Dec', inT: '09:20', outT: '—', hours: '—', status: 'MISSING_PUNCH' },
  { id: 7, date: '09 Dec', inT: '09:31', outT: '18:30', hours: '8h 59m', status: 'COMPLETED' },
  { id: 8, date: '10 Dec', inT: '—', outT: '—', hours: '—', status: 'ON_LEAVE' },
  { id: 9, date: '11 Dec', inT: '09:30', outT: '13:45', hours: '4h 15m', status: 'HALF_DAY' },
  { id: 10, date: '14 Dec', inT: '09:26', outT: '18:36', hours: '9h 10m', status: 'COMPLETED' },
  { id: 11, date: '15 Dec', inT: '09:44', outT: '18:34', hours: '8h 50m', status: 'LATE' },
];

export const leaveBalances = [
  { type: 'Casual', credited: 12, used: 4, pending: 1 },
  { type: 'Sick', credited: 8, used: 2, pending: 0 },
  { type: 'Earned / Paid', credited: 15, used: 5, pending: 0 },
  { type: 'Unpaid', credited: 0, used: 0, pending: 0 },
];

export const myLeaves = [
  { id: 1, type: 'Casual', from: '10 Dec', to: '10 Dec', days: 1, reason: 'Family function', status: 'Approved' },
  { id: 2, type: 'Sick', from: '22 Oct', to: '23 Oct', days: 2, reason: 'Viral fever', status: 'Approved' },
  { id: 3, type: 'Casual', from: '24 Dec', to: '24 Dec', days: 1, reason: 'Long weekend trip', status: 'Pending' },
  { id: 4, type: 'Earned / Paid', from: '02 Sep', to: '04 Sep', days: 3, reason: 'Personal travel', status: 'Rejected' },
];

export const holidays = [
  { date: '25 Dec 2026', name: 'Christmas' },
  { date: '01 Jan 2027', name: "New Year's Day" },
  { date: '14 Jan 2027', name: 'Uttarayan' },
  { date: '26 Jan 2027', name: 'Republic Day' },
];

export const team = [
  { id: 1, name: 'Riya Shah', dept: 'Engineering', inT: '09:22', outT: '—', status: 'WORKING' },
  { id: 2, name: 'Karan Patel', dept: 'Engineering', inT: '09:51', outT: '—', status: 'LATE' },
  { id: 3, name: 'Meera Joshi', dept: 'Design', inT: '—', outT: '—', status: 'ON_LEAVE' },
  { id: 4, name: 'Dev Trivedi', dept: 'QA', inT: '09:28', outT: '—', status: 'WORKING' },
  { id: 5, name: 'Sana Qureshi', dept: 'Engineering', inT: '—', outT: '—', status: 'ABSENT' },
  { id: 6, name: 'Aarav Mehta', dept: 'Engineering', inT: '09:18', outT: '—', status: 'WORKING' },
];

export const pendingLeaves = [
  { id: 1, emp: 'Riya Shah', type: 'Casual', dates: '21–22 Dec', days: 2, balance: 6, reason: 'Wedding in family' },
  { id: 2, emp: 'Dev Trivedi', type: 'Sick', dates: '17 Dec', days: 1, balance: 5, reason: 'Dental appointment' },
  { id: 3, emp: 'Karan Patel', type: 'Earned / Paid', dates: '28 Dec – 01 Jan', days: 3, balance: 9, reason: 'Year-end trip' },
];

export const pendingCorrections = [
  { id: 1, emp: 'Aarav Mehta', date: '08 Dec', original: 'Out: —', requested: 'Out: 18:32', reason: 'Forgot to punch out' },
  { id: 2, emp: 'Sana Qureshi', date: '14 Dec', original: 'In: 10:12', requested: 'In: 09:40', reason: 'Biometric delay at gate' },
];

export const lateReport = [
  { id: 1, emp: 'Karan Patel', dept: 'Engineering', times: 5, avg: '24 min', last: '16 Dec' },
  { id: 2, emp: 'Aarav Mehta', dept: 'Engineering', times: 2, avg: '19 min', last: '15 Dec' },
  { id: 3, emp: 'Sana Qureshi', dept: 'Engineering', times: 2, avg: '31 min', last: '14 Dec' },
];

export const monthlySummary = [
  { id: 1, dept: 'Engineering', present: 168, absent: 6, late: 14, half: 5, leave: 21, hours: '1,482h' },
  { id: 2, dept: 'Design', present: 62, absent: 1, late: 3, half: 2, leave: 9, hours: '541h' },
  { id: 3, dept: 'QA', present: 74, absent: 2, late: 4, half: 1, leave: 8, hours: '648h' },
  { id: 4, dept: 'Sales', present: 91, absent: 4, late: 9, half: 3, leave: 12, hours: '779h' },
];

export const auditLog = [
  { id: 1, who: 'Neha Kapoor', action: 'Approved leave', record: 'Aarav Mehta · 10 Dec', at: '09 Dec 17:12' },
  { id: 2, who: 'HR – Pooja Nair', action: 'Manual punch edit', record: 'Sana Qureshi · 12 Dec', at: '13 Dec 11:05' },
  { id: 3, who: 'HR – Pooja Nair', action: 'Leave balance change', record: 'Dev Trivedi · Casual +1', at: '14 Dec 15:40' },
];
