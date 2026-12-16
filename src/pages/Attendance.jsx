import { useState } from 'react';
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmberOutlined';
import { attendance } from '../data/hrms';
import { useStore } from '../store';
import { PageHeader, StatusChip, DataTable } from '../components/ui';

export default function Attendance() {
  const { setPendingCorr, addAudit, addNotification } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ date: '08 Dec', punch: 'Out', time: '18:32', reason: '' });
  const [submitted, setSubmitted] = useState([]);

  const missing = attendance.filter((a) => a.status === 'MISSING_PUNCH');

  const submit = () => {
    const entry = { id: Date.now(), emp: 'Aarav Mehta', date: form.date, original: `${form.punch}: —`, requested: `${form.punch}: ${form.time}`, reason: form.reason };
    setPendingCorr((list) => [...list, entry]);
    addAudit({ module: 'HRMS', who: 'Aarav Mehta', action: 'Correction requested', record: `${form.date} · ${form.punch}: ${form.time}`, before: '—', after: form.time });
    addNotification(`Correction request submitted for ${form.date}`);
    setSubmitted((s) => [...s, form.date]);
    setOpen(false);
    setForm({ ...form, reason: '' });
  };

  return (
    <>
      <PageHeader title="My attendance" sub="December 2026"
        action={<Button variant="contained" onClick={() => setOpen(true)} sx={{ whiteSpace: 'nowrap' }}>Request correction</Button>} />

      {missing.length > 0 && (
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 2, mb: 2.5, borderRadius: 2, bgcolor: '#FEF3C7', border: '1px solid #FDE68A' }}>
          <WarningAmberIcon sx={{ color: '#D97706', mt: 0.25, flexShrink: 0 }} />
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', color: '#92400E' }}>Missing punch detected</Typography>
            <Typography sx={{ fontSize: '0.82rem', color: '#92400E', mt: 0.25 }}>
              {missing.map((m) => m.date).join(', ')} — submit a correction so HR can finalise the day.
            </Typography>
          </Box>
        </Box>
      )}

      {submitted.map((d) => (
        <Alert key={d} severity="success" sx={{ mb: 1.5 }}>Correction for {d} submitted — awaiting manager review.</Alert>
      ))}

      <DataTable
        cols={[
          { h: 'Date', k: 'date' },
          { h: 'Punch in', k: 'inT' },
          { h: 'Punch out', k: 'outT' },
          { h: 'Worked', k: 'hours' },
          { h: 'Status', r: (r) => <StatusChip s={r.status} /> },
        ]}
        rows={attendance}
      />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Request attendance correction</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField select label="Date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}>
            {attendance.map((a) => <MenuItem key={a.id} value={a.date}>{a.date}</MenuItem>)}
          </TextField>
          <TextField select label="Punch to correct" value={form.punch} onChange={(e) => setForm({ ...form, punch: e.target.value })}>
            <MenuItem value="In">Punch In</MenuItem>
            <MenuItem value="Out">Punch Out</MenuItem>
          </TextField>
          <TextField label={`Requested punch-${form.punch.toLowerCase()} time`} type="time" value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })} InputLabelProps={{ shrink: true }} />
          <TextField label="Reason" multiline rows={2} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" disabled={!form.reason || !form.time} onClick={submit}>Submit request</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
