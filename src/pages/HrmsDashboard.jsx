import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Divider, LinearProgress, List, ListItem, ListItemText, Typography } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTimeOutlined';
import EventAvailableIcon from '@mui/icons-material/EventAvailableOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmberOutlined';
import PendingActionsIcon from '@mui/icons-material/PendingActionsOutlined';
import BeachAccessIcon from '@mui/icons-material/BeachAccessOutlined';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonthOutlined';
import GroupsIcon from '@mui/icons-material/GroupsOutlined';
import { me, schedule, attendance as seedAtt } from '../data/hrms';
import { useStore } from '../store';
import { useAuth } from '../auth';
import { PageHeader, StatusChip, DataTable } from '../components/ui';

const fmtMins = (m) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;

function Ring({ pct, size = 80, stroke = 7 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEF2FF" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#6366F1" strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset .6s ease' }} />
    </svg>
  );
}

const STATS = (count, pending) => [
  { label: 'Present',  value: count('COMPLETED') + count('LATE'), color: '#2563EB', Icon: EventAvailableIcon },
  { label: 'Late',     value: count('LATE'),                       color: '#D97706', Icon: AccessTimeIcon },
  { label: 'Half-day', value: count('HALF_DAY'),                   color: '#7C3AED', Icon: BeachAccessIcon },
  { label: 'Missing',  value: count('MISSING_PUNCH'),              color: '#DC2626', Icon: WarningAmberIcon },
  { label: 'Pending',  value: pending,                             color: '#0891B2', Icon: PendingActionsIcon },
];

const LEAVE_C = [
  { grad: 'linear-gradient(90deg,#4F46E5,#6366F1)', text: '#4F46E5', bg: '#EEF2FF' },
  { grad: 'linear-gradient(90deg,#059669,#10B981)', text: '#059669', bg: '#ECFDF5' },
  { grad: 'linear-gradient(90deg,#7C3AED,#8B5CF6)', text: '#7C3AED', bg: '#F5F3FF' },
  { grad: 'linear-gradient(90deg,#D97706,#F59E0B)', text: '#D97706', bg: '#FFFBEB' },
];

export default function HrmsDashboard() {
  const { role } = useAuth();
  const { leaveBalances, holidays, employees, pendingLeaves, pendingCorr, myLeaves } = useStore();

  const [punchedIn, setPunchedIn] = useState(true);
  const [onBreak, setOnBreak]     = useState(false);
  const [outTime, setOutTime]     = useState(null);
  const [inTime]                  = useState('09:18');

  const now    = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
  const status = outTime ? 'COMPLETED' : onBreak ? 'ON_BREAK' : punchedIn ? 'WORKING' : 'NOT_STARTED';

  const count          = (s) => seedAtt.filter((a) => a.status === s).length;
  const myPendingLeaves = myLeaves.filter((l) => ['Pending', 'Under Review'].includes(l.status));
  const myPendingCorr   = pendingCorr.filter((c) => c.emp === me.name);
  const workedMins      = outTime ? 532 : 276;
  const expectedMins    = schedule.expectedHours * 60;
  const pct             = Math.min(100, Math.round((workedMins / expectedMins) * 100));
  const isManagerOrHR   = ['Manager', 'HR Admin', 'Super Admin'].includes(role);

  return (
    <>
      <PageHeader
        title={`Good morning, ${me.name.split(' ')[0]} 👋`}
        sub={`${me.designation} · ${me.dept} · Reports to ${me.manager}`}
      />

      {/* ── TOP ROW: punch card + hours + holidays ── */}
      <div className="grid gap-3 md:grid-cols-3 mb-3">

        {/* Punch — only this card has a dark accent strip */}
        <Card sx={{ borderTop: '3px solid #6366F1' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Today's attendance</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box className="pulse-dot" sx={{ flexShrink: 0, background: outTime ? '#94A3B8' : onBreak ? '#F59E0B' : '#10B981' }} />
                  <Typography sx={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', lineHeight: 1 }}>
                    {outTime ? `Out ${outTime}` : onBreak ? 'On break' : punchedIn ? `In ${inTime}` : 'Not started'}
                  </Typography>
                </Box>
                <Typography variant="caption">Office {schedule.start}–{schedule.end} · Grace {schedule.grace} min</Typography>
              </Box>
              <StatusChip s={status} />
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[
                { label: 'Punch in',  disabled: punchedIn,            onClick: () => setPunchedIn(true) },
                ...(punchedIn && !outTime ? [{ label: onBreak ? 'Resume' : 'Break', disabled: false, onClick: () => setOnBreak(b => !b) }] : []),
                { label: 'Punch out', disabled: !punchedIn || !!outTime, onClick: () => { setOutTime(now()); setOnBreak(false); } },
              ].map(btn => (
                <Button key={btn.label} size="small" variant="outlined" disabled={btn.disabled} onClick={btn.onClick}
                  sx={{ flex: 1, fontSize: '0.73rem' }}>
                  {btn.label}
                </Button>
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Hours */}
        <Card sx={{ borderTop: '3px solid #8B5CF6' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
            <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ring pct={pct} />
              <Box sx={{ position: 'absolute', textAlign: 'center' }}>
                <Typography sx={{ fontSize: '0.82rem', fontWeight: 800, color: '#6366F1', lineHeight: 1 }}>{pct}%</Typography>
              </Box>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Hours today</Typography>
              <Typography sx={{ fontSize: '1.6rem', fontWeight: 900, color: '#0F172A', lineHeight: 1, letterSpacing: '-0.03em' }}>{fmtMins(workedMins)}</Typography>
              <Typography variant="caption">of {fmtMins(expectedMins)} expected</Typography>
              <LinearProgress variant="determinate" value={pct}
                sx={{ mt: 1.5, '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg,#6366F1,#8B5CF6)' } }} />
            </Box>
          </CardContent>
        </Card>

        {/* Holidays */}
        <Card sx={{ borderTop: '3px solid #10B981' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <CalendarMonthIcon sx={{ fontSize: 15, color: '#10B981' }} />
              <Typography variant="subtitle2">Upcoming holidays</Typography>
            </Box>
            {holidays.slice(0, 3).map((x, i) => (
              <Box key={x.name} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 0.6, borderBottom: i < 2 ? '1px solid #F1F5F9' : 'none' }}>
                <Typography sx={{ fontSize: '0.83rem', fontWeight: 500, color: '#1E293B' }}>{x.name}</Typography>
                <Typography variant="caption">{x.date}</Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* ── ATTENDANCE STATS — single card, inline numbers ── */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: '14px !important' }}>
          <Typography variant="subtitle2" sx={{ mb: 1.5 }}>This month</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
            {STATS(count, myPendingLeaves.length + myPendingCorr.length).map((s, i, arr) => {
              const Icon = s.Icon;
              return (
                <Box key={s.label} sx={{ flex: '1 1 0', textAlign: 'center', px: 1.5, borderRight: i < arr.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                  <Icon sx={{ fontSize: 16, color: s.color, mb: 0.25 }} />
                  <Typography sx={{ fontSize: '1.6rem', fontWeight: 900, color: s.color, lineHeight: 1, letterSpacing: '-0.03em' }}>{s.value}</Typography>
                  <Typography variant="caption">{s.label}</Typography>
                </Box>
              );
            })}
          </Box>
        </CardContent>
      </Card>

      {/* ── PENDING REQUESTS ── */}
      {(myPendingLeaves.length > 0 || myPendingCorr.length > 0) && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1.5 }}>Pending requests</Typography>
          <Card>
            <List dense disablePadding>
              {myPendingLeaves.map((l, i) => (
                <ListItem key={l.id} divider={i < myPendingLeaves.length - 1 || myPendingCorr.length > 0} sx={{ py: 1.5, px: 2.5 }}>
                  <Box sx={{ width: 3, height: 32, borderRadius: 99, bgcolor: '#F59E0B', mr: 2, flexShrink: 0 }} />
                  <ListItemText
                    primary={<Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>{l.type} leave · {l.from}{l.to !== l.from ? ` – ${l.to}` : ''} · {l.days} day(s)</Typography>}
                    secondary={l.reason}
                  />
                  <StatusChip s={l.status} />
                </ListItem>
              ))}
              {myPendingCorr.map((c, i) => (
                <ListItem key={c.id} divider={i < myPendingCorr.length - 1} sx={{ py: 1.5, px: 2.5 }}>
                  <Box sx={{ width: 3, height: 32, borderRadius: 99, bgcolor: '#EF4444', mr: 2, flexShrink: 0 }} />
                  <ListItemText
                    primary={<Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>Correction · {c.date} · {c.requested}</Typography>}
                    secondary={c.reason}
                  />
                  <StatusChip s="Pending" />
                </ListItem>
              ))}
            </List>
          </Card>
        </Box>
      )}

      {/* ── LEAVE BALANCE — one card, rows ── */}
      <Typography variant="h6" sx={{ mb: 1.5 }}>Leave balance</Typography>
      <Card sx={{ mb: 3 }}>
        {leaveBalances.map((b, i) => {
          const avail = b.credited - b.used - b.pending;
          const lPct  = b.credited ? Math.round((avail / b.credited) * 100) : 0;
          const c     = LEAVE_C[i % LEAVE_C.length];
          return (
            <Box key={b.type} sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2.5, py: 1.75, borderBottom: i < leaveBalances.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
              <Chip label={b.type} size="small" sx={{ minWidth: 88, bgcolor: c.bg, color: c.text, fontWeight: 700, fontSize: '0.68rem', flexShrink: 0 }} />
              <Box sx={{ flex: 1 }}>
                <LinearProgress variant="determinate" value={lPct}
                  sx={{ height: '6px !important', '& .MuiLinearProgress-bar': { background: c.grad } }} />
              </Box>
              <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#0F172A', flexShrink: 0, minWidth: 55, textAlign: 'right' }}>
                {avail}<Typography component="span" sx={{ fontWeight: 400, color: '#94A3B8', fontSize: '0.75rem' }}> / {b.credited}</Typography>
              </Typography>
              <Typography variant="caption" sx={{ flexShrink: 0, minWidth: 95, textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                {b.used} used · {b.pending} pending
              </Typography>
            </Box>
          );
        })}
      </Card>

      {/* ── TEAM — manager/HR only ── */}
      {isManagerOrHR && (
        <>
          <Typography variant="h6" sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
            <GroupsIcon sx={{ fontSize: 20 }} /> Team today
          </Typography>
          <Card sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', borderBottom: '1px solid #F1F5F9' }}>
              {[
                { label: 'Active',            value: employees.filter(e => e.empStatus === 'Active').length,   color: '#10B981' },
                { label: 'On leave',          value: employees.filter(e => e.empStatus === 'On Leave').length, color: '#0891B2' },
                { label: 'Awaiting approval', value: pendingLeaves.length + pendingCorr.length,                color: '#F59E0B' },
              ].map((s, i, arr) => (
                <Box key={s.label} sx={{ flex: 1, textAlign: 'center', py: 2, borderRight: i < arr.length - 1 ? '1px solid #F1F5F9' : 'none' }}>
                  <Typography sx={{ fontSize: '1.8rem', fontWeight: 900, color: s.color, lineHeight: 1, letterSpacing: '-0.04em' }}>{s.value}</Typography>
                  <Typography variant="caption">{s.label}</Typography>
                </Box>
              ))}
            </Box>
            <DataTable
              cols={[
                { h: 'Employee',    k: 'name' },
                { h: 'Department',  k: 'dept' },
                { h: 'Designation', k: 'designation' },
                { h: 'Status',      r: r => <StatusChip s={r.empStatus} /> },
              ]}
              rows={employees}
            />
          </Card>
        </>
      )}
    </>
  );
}
