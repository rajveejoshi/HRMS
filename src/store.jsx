import { createContext, useContext, useState } from 'react';
import { candidates as seedCands, jobs as seedJobs, interviews as seedIVs } from './data/recruit';
import { pendingLeaves as seedLeaves, pendingCorrections as seedCorr, holidays as seedHols, leaveBalances as seedBal, myLeaves as seedMyLeaves, team as seedTeam } from './data/hrms';

const Ctx = createContext();
export const useStore = () => useContext(Ctx);

const ts = () => new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export function StoreProvider({ children }) {
  // ── Recruit ──────────────────────────────────────────────────────────────
  const [cands, setCands] = useState(seedCands);
  const [jobs, setJobs] = useState(seedJobs);
  const [interviews, setInterviews] = useState(seedIVs);
  const [feedbacks, setFeedbacks] = useState({}); // { ivId: [{ interviewer, ratings, rec, notes }] }

  const setStage = (id, stage, reason = 'Moved by recruiter') =>
    setCands((list) => list.map((c) => c.id === id ? { ...c, stage, history: [...c.history, { stage, reason, at: ts() }] } : c));

  const upsertJob = (job) =>
    setJobs((list) => list.some((j) => j.id === job.id) ? list.map((j) => j.id === job.id ? job : j) : [...list, job]);

  const upsertInterview = (iv) =>
    setInterviews((list) => list.some((i) => i.id === iv.id) ? list.map((i) => i.id === iv.id ? iv : i) : [...list, iv]);

  const addFeedback = (ivId, entry) =>
    setFeedbacks((prev) => ({ ...prev, [ivId]: [...(prev[ivId] || []), entry] }));

  // ── HRMS ─────────────────────────────────────────────────────────────────
  const [pendingLeaves, setPendingLeaves] = useState(seedLeaves);
  const [pendingCorr, setPendingCorr] = useState(seedCorr);
  const [holidays, setHolidays] = useState(seedHols);
  const [leaveBalances, setLeaveBalances] = useState(seedBal);
  const [myLeaves, setMyLeaves] = useState(seedMyLeaves);
  const [employees, setEmployees] = useState(seedTeam.map((e, i) => ({
    ...e, id: e.id ?? i + 1, email: `${e.name.split(' ')[0].toLowerCase()}@company.com`,
    designation: ['Frontend Engineer', 'QA Engineer', 'UI Designer', 'QA Lead', 'Backend Engineer', 'Frontend Engineer'][i] || 'Engineer',
    manager: 'Neha Kapoor', joinDate: '01 Jan 2024', empStatus: 'Active',
  })));

  // ── Global audit log ─────────────────────────────────────────────────────
  const [auditTrail, setAuditTrail] = useState([
    { id: 1, module: 'HRMS', who: 'Neha Kapoor', action: 'Approved leave', record: 'Aarav Mehta · 10 Dec', before: 'Pending', after: 'Approved', at: '09 Dec 17:12' },
    { id: 2, module: 'HRMS', who: 'HR – Pooja Nair', action: 'Manual punch edit', record: 'Sana Qureshi · 12 Dec', before: 'In: 10:12', after: 'In: 09:40', at: '13 Dec 11:05' },
    { id: 3, module: 'Recruit', who: 'Neha Kapoor', action: 'Stage change', record: 'Ishita Desai → Interview', before: 'Shortlisted', after: 'Interview', at: '10 Dec 09:00' },
  ]);
  const addAudit = (entry) => setAuditTrail((prev) => [{ id: Date.now(), at: ts(), ...entry }, ...prev]);

  // ── Notifications ─────────────────────────────────────────────────────────
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Riya Shah applied for Casual leave (21–22 Dec)', read: false, at: '16 Dec 10:00' },
    { id: 2, text: 'Ishita Desai interview scheduled for 17 Dec 11:00', read: false, at: '15 Dec 14:30' },
    { id: 3, text: 'Karan Patel correction request pending', read: true, at: '14 Dec 09:15' },
  ]);
  const markRead = (id) => setNotifications((n) => n.map((x) => x.id === id ? { ...x, read: true } : x));
  const markAllRead = () => setNotifications((n) => n.map((x) => ({ ...x, read: true })));
  const addNotification = (text) => setNotifications((n) => [{ id: Date.now(), text, read: false, at: ts() }, ...n]);

  return (
    <Ctx.Provider value={{
      cands, setCands, setStage, jobs, upsertJob, interviews, upsertInterview, feedbacks, addFeedback,
      pendingLeaves, setPendingLeaves, pendingCorr, setPendingCorr,
      holidays, setHolidays, leaveBalances, setLeaveBalances,
      myLeaves, setMyLeaves, employees, setEmployees,
      auditTrail, addAudit, notifications, markRead, markAllRead, addNotification,
    }}>
      {children}
    </Ctx.Provider>
  );
}
