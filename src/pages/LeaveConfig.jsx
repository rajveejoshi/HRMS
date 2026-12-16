import { useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, LinearProgress, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useStore } from '../store';
import { PageHeader, DataTable } from '../components/ui';

const ACCENTS = ['#2563EB', '#10B981', '#8B5CF6', '#F59E0B'];

export default function LeaveConfig() {
  const { leaveBalances, setLeaveBalances, addAudit } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: '', credited: 0, used: 0, pending: 0 });
  const [editing, setEditing] = useState(null);

  const openNew = () => { setForm({ type: '', credited: 0, used: 0, pending: 0 }); setEditing(null); setOpen(true); };
  const openEdit = (r) => { setForm(r); setEditing(r.type); setOpen(true); };
  const save = () => {
    if (editing) {
      setLeaveBalances((list) => list.map((b) => b.type === editing ? form : b));
      addAudit({ module: 'HRMS', who: 'HR Admin', action: 'Leave type updated', record: form.type, before: editing, after: `credited=${form.credited}` });
    } else {
      setLeaveBalances((list) => [...list, form]);
      addAudit({ module: 'HRMS', who: 'HR Admin', action: 'Leave type created', record: form.type, before: '—', after: `credited=${form.credited}` });
    }
    setOpen(false);
  };
  const remove = (type) => {
    setLeaveBalances((list) => list.filter((b) => b.type !== type));
    addAudit({ module: 'HRMS', who: 'HR Admin', action: 'Leave type deleted', record: type, before: type, after: '—' });
  };

  return (
    <>
      <PageHeader title="Leave types" sub="Configure leave policies and annual balances"
        action={<Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>Add leave type</Button>} />

      <DataTable
        cols={[
          { h: 'Type', k: 'type' },
          { h: 'Credited', k: 'credited' },
          { h: 'Used', k: 'used' },
          { h: 'Pending', k: 'pending' },
          { h: 'Available', wide: true, r: (r) => {
            const avail = r.credited - r.used - r.pending;
            const pct = r.credited ? (avail / r.credited) * 100 : 0;
            return (
              <Box sx={{ minWidth: 100 }}>
                <Typography sx={{ fontWeight: 700, color: avail > 0 ? '#059669' : '#EF4444', fontSize: '0.88rem' }}>{avail} days</Typography>
                <LinearProgress variant="determinate" value={pct} sx={{ mt: 0.5, height: 4, '& .MuiLinearProgress-bar': { bgcolor: avail > 0 ? '#10B981' : '#EF4444' } }} />
              </Box>
            );
          }},
          { h: '', r: (r) => (
            <Box sx={{ display: 'flex', gap: 0.75 }}>
              <Button size="small" variant="outlined" onClick={() => openEdit(r)}>Edit</Button>
              <Button size="small" color="error" variant="outlined" onClick={() => remove(r.type)}>Delete</Button>
            </Box>
          )},
        ]}
        rows={leaveBalances}
      />

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{editing ? 'Edit leave type' : 'Add leave type'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField label="Type name" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} disabled={!!editing} />
          <TextField label="Credited days per year" type="number" value={form.credited} onChange={(e) => setForm({ ...form, credited: +e.target.value })} />
          <TextField label="Already used" type="number" value={form.used} onChange={(e) => setForm({ ...form, used: +e.target.value })} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" disabled={!form.type} onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
