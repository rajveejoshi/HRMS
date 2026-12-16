import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import {
  AppBar, Badge, Box, Button, ButtonBase, Drawer, IconButton,
  ListItemButton, ListItemIcon, ListItemText,
  Toolbar, Typography, useMediaQuery, Avatar, Tooltip,
} from '@mui/material';

import MoreIcon          from '@mui/icons-material/MoreHoriz';
import DashboardIcon     from '@mui/icons-material/SpaceDashboardOutlined';
import EventIcon         from '@mui/icons-material/EventAvailableOutlined';
import BeachIcon         from '@mui/icons-material/BeachAccessOutlined';
import CheckIcon         from '@mui/icons-material/TaskAltOutlined';
import ChartIcon         from '@mui/icons-material/BarChartOutlined';
import WorkIcon          from '@mui/icons-material/WorkOutline';
import PeopleIcon        from '@mui/icons-material/PeopleOutline';
import ViewKanbanIcon    from '@mui/icons-material/ViewKanbanOutlined';
import MicIcon           from '@mui/icons-material/RecordVoiceOverOutlined';
import CompareIcon       from '@mui/icons-material/CompareArrowsOutlined';
import PeopleAltIcon     from '@mui/icons-material/PeopleAltOutlined';
import TuneIcon          from '@mui/icons-material/TuneOutlined';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonthOutlined';
import AccessTimeIcon    from '@mui/icons-material/AccessTimeOutlined';
import NotificationsIcon from '@mui/icons-material/NotificationsOutlined';
import AutoAwesomeIcon   from '@mui/icons-material/AutoAwesomeOutlined';
import HistoryIcon       from '@mui/icons-material/HistoryOutlined';
import AssessmentIcon    from '@mui/icons-material/AssessmentOutlined';
import LogoutIcon        from '@mui/icons-material/LogoutOutlined';
import CloseIcon         from '@mui/icons-material/Close';

import { useAuth }        from './auth';
import { useStore }       from './store';
import LoginPage          from './pages/LoginPage';
import HrmsDashboard      from './pages/HrmsDashboard';
import Attendance         from './pages/Attendance';
import Leave              from './pages/Leave';
import Approvals          from './pages/Approvals';
import HrmsReports        from './pages/HrmsReports';
import Employees          from './pages/Employees';
import LeaveConfig        from './pages/LeaveConfig';
import ShiftConfig        from './pages/ShiftConfig';
import HolidayConfig      from './pages/HolidayConfig';
import TeamCalendar       from './pages/TeamCalendar';
import RecruitDashboard   from './pages/RecruitDashboard';
import Jobs               from './pages/Jobs';
import Candidates         from './pages/Candidates';
import Pipeline           from './pages/Pipeline';
import Interviews         from './pages/Interviews';
import Compare            from './pages/Compare';
import AIInsights         from './pages/AIInsights';
import RecruitReports     from './pages/RecruitReports';
import AuditTrail         from './pages/AuditTrail';
import NotificationsPanel from './pages/NotificationsPanel';

const W = 256;

// [path, label, Icon, allowedRoles]
const HRMS_NAV = [
  ['/',               'Dashboard',   DashboardIcon,     ['Employee','Manager','HR Admin','Super Admin']],
  ['/attendance',     'Attendance',  EventIcon,         ['Employee','Manager','HR Admin','Super Admin']],
  ['/leave',          'Leave',       BeachIcon,         ['Employee','Manager','HR Admin','Super Admin']],
  ['/approvals',      'Approvals',   CheckIcon,         ['Manager','HR Admin','Super Admin']],
  ['/team-calendar',  'Calendar',    CalendarMonthIcon, ['Manager','HR Admin','Super Admin']],
  ['/hr-reports',     'Reports',     ChartIcon,         ['HR Admin','Super Admin']],
  ['/employees',      'Employees',   PeopleAltIcon,     ['HR Admin','Super Admin']],
  ['/leave-config',   'Leave Types', TuneIcon,          ['HR Admin','Super Admin']],
  ['/shift-config',   'Shifts',      AccessTimeIcon,    ['HR Admin','Super Admin']],
  ['/holiday-config', 'Holidays',    CalendarMonthIcon, ['HR Admin','Super Admin']],
];

const RECRUIT_NAV = [
  ['/recruit',             'Dashboard',  DashboardIcon,   ['Recruiter','Super Admin']],
  ['/recruit/jobs',        'Jobs',       WorkIcon,        ['Recruiter','Super Admin']],
  ['/recruit/candidates',  'Candidates', PeopleIcon,      ['Recruiter','Super Admin']],
  ['/recruit/pipeline',    'Pipeline',   ViewKanbanIcon,  ['Recruiter','Super Admin']],
  ['/recruit/interviews',  'Interviews', MicIcon,         ['Recruiter','Interviewer','Super Admin']],
  ['/recruit/compare',     'Compare',    CompareIcon,     ['Recruiter','Super Admin']],
  ['/recruit/ai-insights', 'AI',         AutoAwesomeIcon, ['Recruiter','Super Admin']],
  ['/recruit/reports',     'Reports',    AssessmentIcon,  ['Recruiter','Super Admin']],
  ['/recruit/audit',       'Audit',      HistoryIcon,     ['Recruiter','HR Admin','Super Admin']],
];

const ALL_NAV = [
  ['Leave & Attendance', HRMS_NAV],
  ['Recruitment',        RECRUIT_NAV],
];

const ROLE_GRAD = {
  Employee:     'linear-gradient(135deg,#4F46E5,#6366F1)',
  Manager:      'linear-gradient(135deg,#7C3AED,#8B5CF6)',
  'HR Admin':   'linear-gradient(135deg,#059669,#10B981)',
  Recruiter:    'linear-gradient(135deg,#D97706,#F59E0B)',
  Interviewer:  'linear-gradient(135deg,#0891B2,#06B6D4)',
  'Super Admin':'linear-gradient(135deg,#DC2626,#EF4444)',
};
const ROLE_COLOR = {
  Employee:'#6366F1', Manager:'#8B5CF6', 'HR Admin':'#10B981',
  Recruiter:'#F59E0B', Interviewer:'#06B6D4', 'Super Admin':'#EF4444',
};

// Section roots are exact matches, otherwise /recruit would match every recruit page
const isRoot = (to) => to === '/' || to === '/recruit';
const matchRoute = (pathname, to) =>
  pathname === to || (!isRoot(to) && pathname.startsWith(to + '/'));

// First page a role is allowed to open
const homeFor = (role) => [...HRMS_NAV, ...RECRUIT_NAV].find(([,,, r]) => r.includes(role))[0];

const PAGES = {
  '/': HrmsDashboard, '/attendance': Attendance, '/leave': Leave, '/approvals': Approvals,
  '/team-calendar': TeamCalendar, '/hr-reports': HrmsReports, '/employees': Employees,
  '/leave-config': LeaveConfig, '/shift-config': ShiftConfig, '/holiday-config': HolidayConfig,
  '/recruit': RecruitDashboard, '/recruit/jobs': Jobs, '/recruit/candidates': Candidates,
  '/recruit/pipeline': Pipeline, '/recruit/interviews': Interviews, '/recruit/compare': Compare,
  '/recruit/ai-insights': AIInsights, '/recruit/reports': RecruitReports, '/recruit/audit': AuditTrail,
};

/* ─── Sidebar ────────────────────────────────────────────────────────────── */
function Sidebar({ role, onClose, onLogout }) {
  return (
    <Box sx={{
      width: W, height: '100%', display: 'flex', flexDirection: 'column',
      bgcolor: '#fff', borderRight: '1px solid #E8EDFB',
    }}>
      {/* Logo */}
      <Box sx={{ px: 2.5, pt: 2.5, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{
            width: 36, height: 36, borderRadius: '10px',
            background: 'linear-gradient(135deg,#6366F1,#8B5CF6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(99,102,241,.35)',
          }}>
            <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: 17, letterSpacing: '-0.03em' }}>H</Typography>
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 900, fontSize: '0.95rem', color: '#0F172A', lineHeight: 1.1 }}>HR Suite</Typography>
            <Typography sx={{ fontSize: '0.58rem', color: '#94A3B8', letterSpacing: '0.08em' }}>WORKFORCE PLATFORM</Typography>
          </Box>
        </Box>
        {onClose && (
          <IconButton size="small" onClick={onClose}
            sx={{ color: '#94A3B8', '&:hover': { color: '#0F172A', bgcolor: '#F1F5F9' } }}>
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
      </Box>

      <Box sx={{ mx: 2, height: '1px', bgcolor: '#F1F5F9' }} />

      {/* Nav groups */}
      <Box sx={{ flex: 1, overflowY: 'auto', py: 1.5, px: 1.5, '&::-webkit-scrollbar': { width: 0 } }}>
        {ALL_NAV.map(([group, items]) => {
          const visible = items.filter(([,,, roles]) => roles.includes(role));
          if (!visible.length) return null;
          return (
            <Box key={group} sx={{ mb: 1 }}>
              <Typography sx={{
                fontSize: '0.57rem', fontWeight: 800, color: '#CBD5E1',
                letterSpacing: '0.14em', px: 1.5, mb: 0.75, mt: 1,
              }}>
                {group.toUpperCase()}
              </Typography>
              {visible.map(([to, label, Icon]) => (
                <ListItemButton key={to} component={NavLink} to={to} end={isRoot(to)} onClick={onClose}
                  sx={{
                    borderRadius: '10px', mb: 0.25, py: 0.8, px: 1.25,
                    color: '#64748B',
                    transition: 'all .15s',
                    '&.active': {
                      background: 'linear-gradient(135deg,rgba(99,102,241,.1),rgba(139,92,246,.06))',
                      color: '#4F46E5',
                      '& .MuiListItemIcon-root': { color: '#6366F1' },
                      '& .MuiListItemText-primary': { fontWeight: 700 },
                    },
                    '&:hover:not(.active)': {
                      bgcolor: '#F8FAFF',
                      color: '#334155',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 30, color: 'inherit' }}>
                    <Icon sx={{ fontSize: 17 }} />
                  </ListItemIcon>
                  <ListItemText primary={label}
                    primaryTypographyProps={{ fontSize: '0.82rem', fontWeight: 500 }} />
                </ListItemButton>
              ))}
            </Box>
          );
        })}
      </Box>

      <Box sx={{ mx: 2, height: '1px', bgcolor: '#F1F5F9' }} />

      {/* User row */}
      <Box sx={{ p: 1.5 }}>
        <Box sx={{
          display: 'flex', alignItems: 'center', gap: 1.25, p: 1.25,
          borderRadius: '12px', bgcolor: '#F8FAFF',
          border: '1px solid #E8EDFB',
        }}>
          <Avatar sx={{
            width: 32, height: 32, fontSize: '0.75rem', fontWeight: 800,
            background: ROLE_GRAD[role] || ROLE_GRAD.Employee,
            boxShadow: `0 2px 8px ${ROLE_COLOR[role] || '#6366F1'}40`,
          }}>
            {role[0]}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: '0.77rem', fontWeight: 700, color: '#0F172A', lineHeight: 1.2 }}>{role}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.2 }}>
              <Box className="pulse-dot" sx={{ width: 5, height: 5, flexShrink: 0 }} />
              <Typography sx={{ fontSize: '0.6rem', color: '#94A3B8' }}>Active session</Typography>
            </Box>
          </Box>
          <Tooltip title="Switch role">
            <IconButton size="small" onClick={onLogout}
              sx={{ color: '#94A3B8', '&:hover': { color: '#EF4444', bgcolor: '#FEE2E2' } }}>
              <LogoutIcon sx={{ fontSize: 15 }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
}

/* ─── Mobile bottom nav ──────────────────────────────────────────────────── */
const NAV_H = 62;
const MAX_TABS = 4; // plus "More"

// Tabs for the section the user is in. A section with only a page or two
// (e.g. HR Admin → Audit) doesn't get its own tab bar; it lives under "More".
function primaryTabs(role, pathname) {
  const hrms    = HRMS_NAV.filter(([,,, r]) => r.includes(role));
  const recruit = RECRUIT_NAV.filter(([,,, r]) => r.includes(role));
  const useRecruit = !hrms.length || (pathname.startsWith('/recruit') && recruit.length > 2);
  return (useRecruit ? recruit : hrms).slice(0, MAX_TABS);
}

function NavTab({ label, Icon, active, badge = 0, ...props }) {
  return (
    <ButtonBase {...props} aria-current={active ? 'page' : undefined} sx={{
      flex: '1 1 0', minWidth: 0, maxWidth: 160, height: '100%',
      display: 'flex', flexDirection: 'column', gap: '3px',
      color: active ? '#4F46E5' : '#64748B', textDecoration: 'none',
      WebkitTapHighlightColor: 'transparent',
    }}>
      <Box sx={{
        width: 52, height: 28, borderRadius: '14px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        bgcolor: active ? '#E0E7FF' : 'transparent', transition: 'background .18s',
      }}>
        {badge > 0 ? (
          <Badge badgeContent={badge} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: 15, height: 15, px: 0.5 } }}>
            <Icon sx={{ fontSize: 21 }} />
          </Badge>
        ) : <Icon sx={{ fontSize: 21 }} />}
      </Box>
      <Typography component="span" noWrap sx={{ maxWidth: '100%', fontSize: '0.68rem', '@media (max-width:359px)': { fontSize: '0.62rem', letterSpacing: '-0.02em' }, fontWeight: active ? 700 : 500, lineHeight: 1.2 }}>
        {label}
      </Typography>
    </ButtonBase>
  );
}

function BottomNav({ role, unread, onNotif, onMore, moreOpen }) {
  const { pathname } = useLocation();
  const tabs = primaryTabs(role, pathname);
  const onTab = tabs.some(([to]) => matchRoute(pathname, to));

  return (
    <Box component="nav" aria-label="Main" sx={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1100,
      bgcolor: 'rgba(255,255,255,.97)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      borderTop: '1px solid #E2E8F0',
      pb: 'env(safe-area-inset-bottom,0px)',
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-around', height: NAV_H, px: 0.5 }}>
        {tabs.map(([to, label, Icon]) => (
          <NavTab key={to} component={Link} to={to} label={label} Icon={Icon} active={!moreOpen && matchRoute(pathname, to)} />
        ))}
        {tabs.length < 3 && <NavTab label="Alerts" Icon={NotificationsIcon} badge={unread} onClick={onNotif} />}
        <NavTab label="More" Icon={MoreIcon} active={moreOpen || !onTab} onClick={onMore} />
      </Box>
    </Box>
  );
}

/* ─── Mobile "More" sheet: every page the role can open + account ────────── */
function MoreSheet({ role, open, onClose, onLogout }) {
  const { pathname } = useLocation();
  return (
    <Drawer anchor="bottom" open={open} onClose={onClose} PaperProps={{ sx: {
      borderRadius: '20px 20px 0 0', maxHeight: '85dvh',
      px: 2, pt: 1, pb: 'calc(16px + env(safe-area-inset-bottom,0px))',
    } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, py: 1 }}>
        <Avatar sx={{ width: 38, height: 38, fontSize: '0.9rem', fontWeight: 800, background: ROLE_GRAD[role] }}>{role[0]}</Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', lineHeight: 1.2 }}>{role}</Typography>
          <Typography variant="caption">Signed in</Typography>
        </Box>
        <IconButton onClick={onClose} aria-label="Close menu"><CloseIcon sx={{ fontSize: 20 }} /></IconButton>
      </Box>

      {ALL_NAV.map(([group, items]) => {
        const visible = items.filter(([,,, r]) => r.includes(role));
        if (!visible.length) return null;
        return (
          <Box key={group} sx={{ mt: 1 }}>
            <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748B', mb: 0.75 }}>{group}</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(76px,1fr))', gap: 0.75 }}>
              {visible.map(([to, label, Icon]) => {
                const active = matchRoute(pathname, to);
                return (
                  <ButtonBase key={to} component={Link} to={to} onClick={onClose} sx={{
                    flexDirection: 'column', gap: 0.5, py: 1.25, borderRadius: '12px',
                    bgcolor: active ? '#E0E7FF' : '#F8FAFC', color: active ? '#4F46E5' : '#475569',
                  }}>
                    <Icon sx={{ fontSize: 22 }} />
                    <Typography component="span" sx={{ fontSize: '0.72rem', fontWeight: active ? 700 : 500 }}>{label}</Typography>
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>
        );
      })}

      <Button fullWidth color="error" variant="outlined" startIcon={<LogoutIcon />} onClick={onLogout} sx={{ mt: 2, py: 1, flexShrink: 0 }}>
        Switch role
      </Button>
    </Drawer>
  );
}

/* ─── App ────────────────────────────────────────────────────────────────── */
export default function App() {
  const { role, setRole } = useAuth();
  const { notifications }  = useStore();
  const wide = useMediaQuery('(min-width:960px)');
  const [moreOpen,   setMoreOpen]   = useState(false);
  const [notifOpen,  setNotifOpen]  = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  if (!role) return <LoginPage />;

  const unread = notifications.filter((n) => !n.read).length;
  const color  = ROLE_COLOR[role] || '#6366F1';

  const logout = () => { setMoreOpen(false); setRole(null); };

  return (
    <Box sx={{ display: 'flex', height: '100dvh', overflow: 'hidden', bgcolor: '#F1F5F9' }}>

      {/* Desktop permanent sidebar */}
      {wide && (
        <Drawer variant="permanent" sx={{
          width: W, flexShrink: 0,
          '& .MuiDrawer-paper': { width: W, border: 'none', boxShadow: '4px 0 24px rgba(0,0,0,.15)' },
        }}>
          <Sidebar role={role} onClose={null} onLogout={() => setRole(null)} />
        </Drawer>
      )}

      {/* Main column */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>

        {/* Top bar */}
        <AppBar position="sticky" elevation={0} color="inherit" sx={{
          bgcolor: 'rgba(255,255,255,.94)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid #E8EDFB',
          zIndex: (t) => t.zIndex.drawer - 1,
        }}>
          <Toolbar sx={{ minHeight: '52px !important', px: { xs: 1.5, sm: 2.5 }, gap: 1 }}>

            {/* Brand — mobile only (page title is in the page header) */}
            {!wide && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 30, height: 30, borderRadius: '9px', background: 'linear-gradient(135deg,#6366F1,#8B5CF6)', color: '#fff', fontWeight: 900, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>H</Box>
                <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>HR Suite</Typography>
              </Box>
            )}

            <Box sx={{ flex: 1 }} />

            {/* Role chip */}
            <Box component="button" type="button" aria-label={`Account: ${role}`} onClick={() => (wide ? logout() : setMoreOpen(true))} sx={{
              font: 'inherit',
              display: 'flex', alignItems: 'center', gap: 0.75,
              px: 1.25, py: 0.5, borderRadius: '20px',
              bgcolor: `${color}12`, border: `1px solid ${color}28`,
              cursor: 'pointer', flexShrink: 0,
              transition: 'all .15s',
              '&:hover': { bgcolor: `${color}22` },
            }}>
              <Avatar sx={{
                width: 20, height: 20, fontSize: '0.55rem', fontWeight: 800,
                background: ROLE_GRAD[role],
              }}>
                {role[0]}
              </Avatar>
              <Typography sx={{
                fontSize: '0.73rem', fontWeight: 700, color,
              }}>
                {role}
              </Typography>
            </Box>

            {/* Notifications */}
            <IconButton size="small" aria-label="Notifications" onClick={() => setNotifOpen(true)} sx={{
              width: 36, height: 36, borderRadius: '10px', flexShrink: 0,
              bgcolor: unread ? '#FEF3C7' : '#F8FAFF',
              border: `1px solid ${unread ? '#FDE68A' : '#E8EDFB'}`,
              color: unread ? '#D97706' : '#64748B',
              '&:hover': { bgcolor: unread ? '#FDE68A' : '#EEF2FF' },
            }}>
              <Badge badgeContent={unread} color="error"
                sx={{ '& .MuiBadge-badge': { fontSize: '0.55rem', minWidth: 14, height: 14 } }}>
                <NotificationsIcon sx={{ fontSize: 18 }} />
              </Badge>
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Page content */}
        <Box component="main" sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'clip',
          p: { xs: 1.5, sm: 2, md: 3 },
          ...(!wide && { pb: `calc(${NAV_H + 20}px + env(safe-area-inset-bottom,0px)) !important` }),
        }}>
          <Routes>
            {[...HRMS_NAV, ...RECRUIT_NAV].filter(([,,, r]) => r.includes(role)).map(([to]) => {
              const Page = PAGES[to];
              return <Route key={to} path={to} element={<Page />} />;
            })}
            {/* Unknown page, or one this role can't open */}
            <Route path="*" element={<Navigate to={homeFor(role)} replace />} />
          </Routes>
        </Box>
      </Box>

      {/* Mobile bottom nav — rendered once, outside main column */}
      {!wide && (
        <>
          <BottomNav role={role} unread={unread} moreOpen={moreOpen}
            onNotif={() => setNotifOpen(true)} onMore={() => setMoreOpen(true)} />
          <MoreSheet role={role} open={moreOpen} onClose={() => setMoreOpen(false)} onLogout={logout} />
        </>
      )}

      <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
    </Box>
  );
}
