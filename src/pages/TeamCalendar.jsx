import { Box, Card, Typography, useMediaQuery } from '@mui/material';
import { useStore } from '../store';
import { PageHeader, StatusChip } from '../components/ui';

const days = Array.from({ length: 31 }, (_, i) => {
  const d = new Date(2026, 11, i + 1);
  return { n: i + 1, label: d.toLocaleDateString('en-IN', { weekday: 'short' }), weekend: d.getDay() === 0 || d.getDay() === 6 };
});

const cellStyle = {
  Approved:      { bg: '#D1FAE5', color: '#059669', label: 'A' },
  Pending:       { bg: '#FEF3C7', color: '#D97706', label: 'P' },
  'Under Review':{ bg: '#DBEAFE', color: '#2563EB', label: 'R' },
  Draft:         { bg: '#F1F5F9', color: '#64748B', label: 'D' },
};

// Days of December 2026 a leave covers. Accepts { from, to } ("10 Dec") or
// { dates } ("21–22 Dec", "28 Dec – 01 Jan"). Returns null if outside December.
function decemberRange(l) {
  const text = l.dates || `${l.from}–${l.to || l.from}`;
  const parts = text.split('–').map((p) => p.trim().split(' '));
  const [startDay, startMon] = parts[0];
  const [endDay, endMon] = parts[parts.length - 1];
  const sm = startMon || endMon;
  if (sm !== 'Dec' && endMon !== 'Dec') return null;
  return { from: sm === 'Dec' ? +startDay : 1, to: endMon === 'Dec' ? +endDay : 31 };
}

function PhoneCalendar({ leaves }) {
  const lead = (new Date(2026, 11, 1).getDay() + 6) % 7; // Monday first
  return (
    <>
      <Card sx={{ p: 1.25, mb: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))', gap: 0.25, textAlign: 'center' }}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
            <Typography key={d} sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#64748B', pb: 0.5 }}>{d}</Typography>
          ))}
          {days.map((d, i) => {
            const on = leaves.filter((l) => d.n >= l.from && d.n <= l.to);
            return (
              <Box key={d.n} sx={{ gridColumnStart: i === 0 ? lead + 1 : 'auto', height: 42, borderRadius: 1, pt: 0.75, bgcolor: on.length ? cellStyle[on[0].status].bg : 'transparent' }}>
                <Typography sx={{ fontSize: '0.82rem', fontWeight: on.length ? 800 : 500, lineHeight: 1.2, color: d.weekend && !on.length ? '#94A3B8' : '#1A2B4A' }}>{d.n}</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: '2px', mt: '3px' }}>
                  {on.map((l) => <Box key={l.key} sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: cellStyle[l.status].color }} />)}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Card>
      <Typography variant="h6" sx={{ mb: 1 }}>Who’s away</Typography>
      <Card>
        {leaves.length === 0 && <Typography sx={{ p: 3, textAlign: 'center', color: '#64748B' }}>No leave this month</Typography>}
        {leaves.map((l, i) => (
          <Box key={l.key} sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.75, borderTop: i ? '1px solid #E8EDF5' : 0 }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontSize: '0.9rem', fontWeight: 700 }}>{l.emp}</Typography>
              <Typography sx={{ fontSize: '0.8rem', color: '#64748B' }}>{l.type} · {l.text}</Typography>
            </Box>
            <StatusChip s={l.status} />
          </Box>
        ))}
      </Card>
    </>
  );
}

export default function TeamCalendar() {
  const { employees, myLeaves, pendingLeaves } = useStore();
  const phone = useMediaQuery('(max-width:700px)');

  const leaves = [...myLeaves.map((l) => ({ ...l, key: `m${l.id}` })), ...pendingLeaves.map((l) => ({ ...l, key: `p${l.id}` }))]
    .map((l) => {
      const range = decemberRange(l);
      const text = l.dates || (l.from === l.to ? l.from : `${l.from} – ${l.to}`);
      return range && { key: l.key, type: l.type, emp: l.emp || 'Aarav Mehta', status: l.status || 'Pending', text, ...range };
    })
    .filter((l) => l && cellStyle[l.status]) // rejected / cancelled leave isn't time away
    .sort((a, b) => a.from - b.from);

  const leaveMap = {};
  leaves.forEach((l) => { for (let d = l.from; d <= l.to; d++) leaveMap[`${l.emp}|${d}`] = l.status; });

  if (phone) {
    return (
      <>
        <PageHeader title="Team calendar" sub="Leave overview — December 2026" />
        <PhoneCalendar leaves={leaves} />
      </>
    );
  }

  return (
    <>
      <PageHeader title="Team calendar" sub="Leave overview — December 2026" />
      <Card>
        <Box sx={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', minWidth: 'max-content', width: '100%' }}>
            <thead>
              <tr style={{ background: '#F8FAFC' }}>
                <th style={{ textAlign: 'left', padding: '10px 16px', fontSize: '0.72rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', minWidth: 160, position: 'sticky', left: 0, background: '#F8FAFC', zIndex: 1, borderBottom: '2px solid #E2E8F0' }}>
                  Employee
                </th>
                {days.map((d) => (
                  <th key={d.n} style={{ padding: '6px 4px', textAlign: 'center', minWidth: 32, fontSize: '0.65rem', fontWeight: 600, color: d.weekend ? '#CBD5E1' : '#64748B', borderBottom: '2px solid #E2E8F0', background: d.weekend ? '#FAFBFC' : '#F8FAFC' }}>
                    <div>{d.label}</div>
                    <div style={{ fontWeight: 800, color: d.weekend ? '#CBD5E1' : '#1A2B4A' }}>{d.n}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((e, ei) => (
                <tr key={e.id} style={{ borderTop: '1px solid #F1F5F9', background: ei % 2 === 0 ? '#fff' : '#FAFBFC' }}>
                  <td style={{ padding: '8px 16px', fontSize: '0.85rem', fontWeight: 600, color: '#1A2B4A', position: 'sticky', left: 0, background: ei % 2 === 0 ? '#fff' : '#FAFBFC', zIndex: 1 }}>
                    {e.name}
                    <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 400 }}>{e.dept}</div>
                  </td>
                  {days.map((d) => {
                    const status = leaveMap[`${e.name}|${d.n}`];
                    const cs = cellStyle[status];
                    return (
                      <td key={d.n} style={{ padding: '4px 2px', textAlign: 'center', background: d.weekend ? '#F8FAFC' : 'transparent' }}>
                        {cs && (
                          <Box sx={{ width: 22, height: 22, borderRadius: 1, bgcolor: cs.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto' }}>
                            <Typography sx={{ fontSize: '0.6rem', fontWeight: 800, color: cs.color }}>{cs.label}</Typography>
                          </Box>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Card>

      {/* Legend */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
        {Object.entries(cellStyle).map(([status, cs]) => (
          <Box key={status} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{ width: 18, height: 18, borderRadius: 0.75, bgcolor: cs.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography sx={{ fontSize: '0.58rem', fontWeight: 800, color: cs.color }}>{cs.label}</Typography>
            </Box>
            <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>{status}</Typography>
          </Box>
        ))}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Box sx={{ width: 18, height: 18, borderRadius: 0.75, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0' }} />
          <Typography sx={{ fontSize: '0.78rem', color: '#94A3B8' }}>Weekend</Typography>
        </Box>
      </Box>
    </>
  );
}
