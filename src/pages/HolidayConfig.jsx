import { useState } from 'react';
import { Box, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EventIcon from '@mui/icons-material/EventOutlined';
import { useStore } from '../store';
import { PageHeader } from '../components/ui';

export default function HolidayConfig() {
  const { holidays, setHolidays, addAudit } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ date: '', name: '' });
  const [editing, setEditing] = useState(null);

  const openNew = () => { setForm({ date: '', name: '' }); setEditing(null); setOpen(true); };
  const openEdit = (h) => { setForm(h); setEditing(h.date); setOpen(true); };
  const save = () => {
    if (editing) {
      setHolidays((list) => list.map((h) => h.date === editing ? form : h));
    } else {
      setHolidays((list) => [...list, form].sort((a, b) => a.date.localeCompare(b.date)));
    }
    addAudit({ module: 'HRMS', who: 'HR Admin', action: editing ? 'Holiday updated' : 'Holiday added', record: form.name, before: editing || '—', after: form.date });
    setOpen(false);
  };
  const remove = (h) => {
    setHolidays((list) => list.filter((x) => x.date !== h.date));
    addAudit({ module: 'HRMS', who: 'HR Admin', action: 'Holiday deleted', record: h.name, before: h.date, after: '—' });
  };

  return (
    <>
      <PageHeader title="Holiday calendar" sub={`${holidays.length} holidays configured`}
        action={<Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>Add holiday</Button>} />

      <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3,1fr)' } }}>
        {holidays.map((h) => {
          const parts = h.date.split(' ');
          const day = parts[0];
          const mon = parts[1] || '';
          return (
            <Card key={h.date}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 }, py: '14px !important' }}>
                {/* Date badge */}
                <Box sx={{ width: 48, height: 52, borderRadius: 2, background: 'linear-gradient(135deg,#1A2B4A,#1D4ED8)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Typography sx={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>{day}</Typography>
                  <Typography sx={{ fontSize: '0.6rem', fontWeight: 600, color: 'rgba(255,255,255,.7)', textTransform: 'uppercase' }}>{mon}</Typography>
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: '#1A2B4A' }}>{h.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{h.date}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0, '@media (max-width:359px)': { flexDirection: 'column' } }}>
                  <Button size="small" variant="outlined" onClick={() => openEdit(h)}>Edit</Button>
                  <Button size="small" color="error" variant="outlined" onClick={() => remove(h)}>Delete</Button>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {holidays.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <EventIcon sx={{ fontSize: 48, color: '#CBD5E1', mb: 1 }} />
          <Typography color="text.secondary">No holidays configured yet.</Typography>
        </Box>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{editing ? 'Edit holiday' : 'Add holiday'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField label="Date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} placeholder="25 Dec 2026" />
          <TextField label="Holiday name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" disabled={!form.date || !form.name} onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
