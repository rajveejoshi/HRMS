import { createContext, useContext, useState } from 'react';

export const ROLES = ['Employee', 'Manager', 'HR Admin', 'Recruiter', 'Interviewer', 'Super Admin'];

// What each role can see in the nav
export const ALLOWED = {
  Employee:    ['/', '/attendance', '/leave'],
  Manager:     ['/', '/attendance', '/leave', '/approvals', '/team-calendar'],
  'HR Admin':  ['/', '/attendance', '/leave', '/approvals', '/hr-reports', '/employees', '/leave-config', '/shift-config', '/holiday-config', '/recruit/audit'],
  'Super Admin': ['/', '/attendance', '/leave', '/approvals', '/hr-reports', '/employees', '/leave-config', '/shift-config', '/holiday-config', '/recruit', '/recruit/jobs', '/recruit/candidates', '/recruit/pipeline', '/recruit/interviews', '/recruit/compare', '/recruit/ai-insights', '/recruit/reports', '/recruit/audit'],
  Recruiter:   ['/recruit', '/recruit/jobs', '/recruit/candidates', '/recruit/pipeline', '/recruit/interviews', '/recruit/compare', '/recruit/ai-insights', '/recruit/reports', '/recruit/audit'],
  Interviewer: ['/recruit/interviews'],
};

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null); // null = not logged in
  const can = (path) => !role || ALLOWED[role]?.some((p) => path === p || path.startsWith(p + '/'));
  return <Ctx.Provider value={{ role, setRole, can }}>{children}</Ctx.Provider>;
}
