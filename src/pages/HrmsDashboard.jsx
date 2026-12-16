import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, LinearProgress, List, ListItem, ListItemText, Typography } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTimeOutlined';
import EventAvailableIcon from '@mui/icons-material/EventAvailableOutlined';
import BeachAccessIcon from '@mui/icons-material/BeachAccessOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmberOutlined';
import PendingActionsIcon from '@mui/icons-material/PendingActionsOutlined';
import GroupsIcon from '@mui/icons-material/GroupsOutlined';
import { me, schedule, attendance as seedAtt } from '../data/hrms';
import { useStore } from '../store';
import { useAuth } from '../auth';
import { PageHeader, Stat, StatusChip, DataTable } from '../components/ui';

const fmtMins = (m) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;

// Circular progress SVG
function Ring({ pct, color, size = 80, stroke = 7 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset .6s ease' }} />
    </svg>
  );
}

export default function HrmsDashboard() {
  const { role } = useAuth();
  const { leaveBalances, holidays, employees, pendingLeaves, pendingCorr, myLeaves } = useStore();

  const [punchedIn, setPunchedIn] = useState(true);
  const [onBreak, setOnBreak] = useState(false);
  const [outTime, setOutTime] = useState(null);
  const [inTime] = useState('09:18');

  const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
  const status = outTime ? 'COMPLETED' : onBreak ? 'ON_BREAK' : punchedIn ? 'WORKING' : 'NOT_STARTED';

  const count = (s) => seedAtt.filter((a) => a.status === s).length;
  const myPendingLeaves = myLeaves.filter((l) => ['Pending', 'Under Review'].includes(l.status));
  const myPendingCorr = pendingCorr.filter((c) => c.emp === me.name);
  const workedMins = outTime ? 532 : 276;
  const expectedMins = schedule.expectedHours * 60;
  const pct = Math.min(100, Math.round((workedMins / expectedMins) * 100));
  const isManagerOrHR = ['Manager', 'HR Admin', 'Super Admin'].includes(role);

  return (
    <>
      <PageHeader
        title={`Good morning, ${me.name.split(' ')[0]} 👋`}
        sub={`${me.designation} · ${me.dept} · Reports to ${me.manager}`}
      />

      {/* Hero row */}
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 mb-4">

        {/* Punch card — gradient hero */}
        <Card sx={{ background: 'linear-gradient(135deg,#0F172A 0%,#1E1B4B 40%,#4F46E5 100%)', color: '#fff', border: 'none', boxShadow: '0 8px 32px rgba(79,70,229,.3)' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography sx={{ fontSize: '0.75rem', opacity: 0.65, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Today's status</Typography>
                <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, mt: 0.5, lineHeight: 1.1 }}>
                  {outTime ? `Out ${outTime}` : onBreak ? 'On break' : punchedIn ? `In ${inTime}` : 'Not started'}
                </Typography>
                <Typography sx={{ fontSize: '0.78rem', opacity: 0.6, mt: 0.5 }}>
                  Office {schedule.start}–{schedule.end} · Grace {schedule.grace} min
                </Typography>
              </Box>
              <StatusChip s={status} />
            </Box>
            <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'nowrap' }}>
              <Button size="small" disabled={punchedIn}
                onClick={() => setPunchedIn(true)}
                sx={{ flex: 1, bgcolor: 'rgba(255,255,255,.15)', color: '#fff', fontSize: '0.75rem', px: 1, '&:hover': { bgcolor: 'rgba(255,255,255,.25)' }, '&.Mui-disabled': { color: 'rgba(255,255,255,.3)' } }}>
                Punch in
              </Button>
              {punchedIn && !outTime && (
                <Button size="small" onClick={() => setOnBreak((b) => !b)}
                  sx={{ flex: 1, bgcolor: 'rgba(255,255,255,.15)', color: '#fff', fontSize: '0.75rem', px: 1, '&:hover': { bgcolor: 'rgba(255,255,255,.25)' } }}>
                  {onBreak ? 'Resume' : 'Break'}
                </Button>
              )}
              <Button size="small" disabled={!punchedIn || !!outTime}
                onClick={() => { setOutTime(now()); setOnBreak(false); }}
                sx={{ flex: 1, bgcolor: 'rgba(255,255,255,.15)', color: '#fff', fontSize: '0.75rem', px: 1, '&:hover': { bgcolor: 'rgba(255,255,255,.25)' }, '&.Mui-disabled': { color: 'rgba(255,255,255,.3)' } }}>
                Punch out
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Working hours — ring */}
        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 600 }}>Working hours today</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ring pct={pct} color="#6366F1" size={80} stroke={7} />
                <Box sx={{ position: 'absolute', textAlign: 'center' }}>
                  <Typography sx={{ fontSize: '0.9rem', fontWeight: 800, color: '#1A2B4A', lineHeight: 1 }}>{pct}%</Typography>
                </Box>
              </Box>
              <Box>
                <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: '#1A2B4A', lineHeight: 1 }}>{fmtMins(workedMins)}</Typography>
                <Typography variant="caption" color="text.secondary">of {fmtMins(expectedMins)} expected</Typography>
                <LinearProgress variant="determinate" value={pct} sx={{ mt: 1.5, width: 120, '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg,#4F46E5,#8B5CF6)' } }} />
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Upcoming holidays */}
        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 600 }}>Upcoming holidays</Typography>
            {holidays.slice(0, 4).map((x, i) => (
              <Box key={x.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 0.75, borderBottom: i < 3 ? '1px solid #F1F5F9' : 'none' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#2563EB' }} />
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 500 }}>{x.name}</Typography>
                </Box>
                <Typography variant="caption" color="text.secondary">{x.date}</Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Attendance stats */}
      <div className="stat-grid grid gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-4">
        <Stat label="Present this month" value={count('COMPLETED') + count('LATE')} accent="#2563EB" icon={EventAvailableIcon} idx={0} />
        <Stat label="Late arrivals" value={count('LATE')} accent="#F59E0B" icon={AccessTimeIcon} idx={1} />
        <Stat label="Half-days" value={count('HALF_DAY')} accent="#8B5CF6" idx={2} />
        <Stat label="Missing punch" value={count('MISSING_PUNCH')} accent="#EF4444" icon={WarningAmberIcon} hint="Needs correction" idx={3} />
        <Stat label="Pending requests" value={myPendingLeaves.length + myPendingCorr.length} accent="#0891B2" icon={PendingActionsIcon} hint={`${myPendingLeaves.length} leave · ${myPendingCorr.length} correction`} idx={4} />
      </div>

      {/* Pending requests list */}
      {(myPendingLeaves.length > 0 || myPendingCorr.length > 0) && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>Your pending requests</Typography>
          <Card>
            <List dense disablePadding>
              {myPendingLeaves.map((l, i) => (
                <ListItem key={l.id} divider={i < myPendingLeaves.length - 1 || myPendingCorr.length > 0}
                  sx={{ py: 1.5, px: 2.5 }}>
                  <Box sx={{ width: 4, height: 36, borderRadius: 99, bgcolor: '#F59E0B', mr: 2, flexShrink: 0 }} />
                  <ListItemText
                    primary={<Typography sx={{ fontSize: '0.88rem', fontWeight: 600 }}>{l.type} leave · {l.from}{l.to !== l.from ? ` – ${l.to}` : ''} · {l.days} day(s)</Typography>}
                    secondary={l.reason}
                  />
                  <StatusChip s={l.status} />
                </ListItem>
              ))}
              {myPendingCorr.map((c, i) => (
                <ListItem key={c.id} divider={i < myPendingCorr.length - 1} sx={{ py: 1.5, px: 2.5 }}>
                  <Box sx={{ width: 4, height: 36, borderRadius: 99, bgcolor: '#EF4444', mr: 2, flexShrink: 0 }} />
                  <ListItemText
                    primary={<Typography sx={{ fontSize: '0.88rem', fontWeight: 600 }}>Correction · {c.date} · {c.requested}</Typography>}
                    secondary={c.reason}
                  />
                  <StatusChip s="Pending" />
                </ListItem>
              ))}
            </List>
          </Card>
        </Box>
      )}

      {/* Leave balance — visual bars */}
      <Typography variant="h6" sx={{ mb: 1.5, fontSize: { xs: '0.95rem', sm: '1.25rem' } }}>Leave balance</Typography>
      <div className="grid gap-2 grid-cols-2 sm:grid-cols-2 md:grid-cols-4 mb-4">
        {leaveBalances.map((b, i) => {
          const avail = b.credited - b.used - b.pending;
          const pct = b.credited ? Math.round((avail / b.credited) * 100) : 0;
          const colors = ['#6366F1','#10B981','#8B5CF6','#F59E0B'];
          const grads  = ['linear-gradient(135deg,#4F46E5,#6366F1)','linear-gradient(135deg,#059669,#10B981)','linear-gradient(135deg,#7C3AED,#8B5CF6)','linear-gradient(135deg,#D97706,#F59E0B)'];
          const color = colors[i % colors.length];
          const grad  = grads[i % grads.length];
          return (
            <Card key={b.type} sx={{ position: 'relative', overflow: 'hidden' }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: grad }} />
              <CardContent sx={{ pt: '18px !important' }}>
                <Typography sx={{ fontSize: '0.73rem', fontWeight: 700, color: '#64748B', mb: 0.5 }}>{b.type}</Typography>
                <Typography sx={{ fontSize: '2rem', fontWeight: 900, color: '#0F172A', lineHeight: 1, letterSpacing: '-0.03em' }}>{avail}</Typography>
                <Typography variant="caption" color="text.secondary">of {b.credited} days</Typography>
                <LinearProgress variant="determinate" value={pct} sx={{ mt: 1.5, '& .MuiLinearProgress-bar': { background: grad } }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">{b.used} used</Typography>
                  <Typography variant="caption" color="text.secondary">{b.pending} pending</Typography>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Team section — manager / HR only */}
      {isManagerOrHR && (
        <>
          <Typography variant="h6" sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
            <GroupsIcon sx={{ fontSize: 20 }} /> Team today
          </Typography>
          <div className="stat-grid grid gap-3 grid-cols-2 sm:grid-cols-3 mb-3">
            <Stat label="Active employees" value={employees.filter((e) => e.empStatus === 'Active').length} accent="#10B981" idx={0} />
            <Stat label="On leave" value={employees.filter((e) => e.empStatus === 'On Leave').length} accent="#0891B2" idx={1} />
            <Stat label="Awaiting approval" value={pendingLeaves.length + pendingCorr.length} accent="#F59E0B" idx={2} />
          </div>
          <DataTable
            cols={[
              { h: 'Employee', k: 'name' },
              { h: 'Department', k: 'dept' },
              { h: 'Designation', k: 'designation' },
              { h: 'Status', r: (r) => <StatusChip s={r.empStatus} /> },
            ]}
            rows={employees}
          />
        </>
      )}
    </>
  );
}
