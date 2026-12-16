import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Snackbar, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AccessTimeIcon from '@mui/icons-material/AccessTimeOutlined';
import { useStore } from '../store';
import { PageHeader } from '../components/ui';

const initShifts = [
  { id: 1, name: 'General', start: '09:30', end: '18:30', grace: 15 },
  { id: 2, name: 'Morning', start: '07:00', end: '15:00', grace: 10 },
  { id: 3, name: 'Night',   start: '21:00', end: '06:00', grace: 15 },
];

const ACCENTS = ['#2563EB', '#10B981', '#8B5CF6'];

export default function ShiftConfig() {
  const { addAudit } = useStore();
  const [shifts, setShifts] = useState(initShifts);
  const [msg, setMsg] = useState('');

  const update = (id, field, val) => setShifts((list) => list.map((s) => s.id === id ? { ...s, [field]: val } : s));
  const save = (s) => {
    addAudit({ module: 'HRMS', who: 'HR Admin', action: 'Shift updated', record: s.name, before: '—', after: `${s.start}–${s.end}` });
    setMsg(`${s.name} shift saved.`);
  };
  const add = () => setShifts((list) => [...list, { id: Date.now(), name: 'New shift', start: '09:00', end: '18:00', grace: 15 }]);

  return (
    <>
      <PageHeader title="Shifts & office timing" sub="Define work schedules and grace periods"
        action={<Button variant="contained" startIcon={<AddIcon />} onClick={add}>Add shift</Button>} />

      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3,1fr)' } }}>
        {shifts.map((s, i) => {
          const color = ACCENTS[i % ACCENTS.length];
          return (
            <Card key={s.id} sx={{ position: 'relative', overflow: 'hidden' }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, bgcolor: color }} />
              <CardContent sx={{ pt: '20px !important', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 32, height: 32, borderRadius: 1.5, bgcolor: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <AccessTimeIcon sx={{ fontSize: 16, color }} />
                    </Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#1A2B4A' }}>{s.name}</Typography>
                  </Box>
                  <Chip size="small" label={`Grace ${s.grace} min`} sx={{ bgcolor: `${color}18`, color, fontWeight: 600, fontSize: '0.7rem' }} />
                </Box>

                {/* Time display */}
                <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', textAlign: 'center' }}>
                  <Typography sx={{ fontSize: '1.3rem', fontWeight: 800, color: '#1A2B4A', letterSpacing: '-0.02em' }}>
                    {s.start} <span style={{ color: '#94A3B8', fontWeight: 400 }}>–</span> {s.end}
                  </Typography>
                </Box>

                {/* Editable fields */}
                <TextField label="Shift name" value={s.name} size="small" onChange={(e) => update(s.id, 'name', e.target.value)} />
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                  <TextField label="Start" type="time" value={s.start} size="small" onChange={(e) => update(s.id, 'start', e.target.value)} InputLabelProps={{ shrink: true }} />
                  <TextField label="End" type="time" value={s.end} size="small" onChange={(e) => update(s.id, 'end', e.target.value)} InputLabelProps={{ shrink: true }} />
                </Box>
                <TextField label="Grace period (min)" type="number" value={s.grace} size="small" onChange={(e) => update(s.id, 'grace', +e.target.value)} />
                <Button variant="outlined" size="small" onClick={() => save(s)}>Save shift</Button>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')} message={msg} />
    </>
  );
}
