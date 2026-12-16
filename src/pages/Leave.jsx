import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, LinearProgress, MenuItem, Switch, TextField, Typography } from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFileOutlined';
import BeachAccessIcon from '@mui/icons-material/BeachAccessOutlined';
import { useStore } from '../store';
import { PageHeader, StatusChip, DataTable } from '../components/ui';

const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : '');
const ACCENTS = ['#6366F1','#10B981','#8B5CF6','#F59E0B'];
const GRADS   = ['linear-gradient(135deg,#4F46E5,#6366F1)','linear-gradient(135deg,#059669,#10B981)','linear-gradient(135deg,#7C3AED,#8B5CF6)','linear-gradient(135deg,#D97706,#F59E0B)'];

export default function Leave() {
  const { myLeaves, setMyLeaves, leaveBalances, addNotification } = useStore();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ type: 'Casual', from: '', to: '', reason: '', halfDay: false, attachment: null });

  const bal = leaveBalances.find((b) => b.type === f.type) || { credited: 0, used: 0, pending: 0 };
  const days = f.halfDay ? 0.5 : (f.from && f.to ? Math.max(1, Math.round((new Date(f.to) - new Date(f.from)) / 864e5) + 1) : 0);
  const available = bal.credited - bal.used - bal.pending;
  const overlap = myLeaves.some((r) => !['Rejected', 'Cancelled'].includes(r.status) && r.from === fmt(f.from));
  const invalid = !f.from || (!f.halfDay && !f.to) || !f.reason || (f.type !== 'Unpaid' && days > available) || overlap;

  const submit = (asDraft) => {
    setMyLeaves([{ id: Date.now(), type: f.type, from: fmt(f.from), to: f.halfDay ? fmt(f.from) : fmt(f.to), days, reason: f.reason, halfDay: f.halfDay, attachment: f.attachment?.name || null, status: asDraft ? 'Draft' : 'Pending' }, ...myLeaves]);
    if (!asDraft) addNotification(`Leave request submitted: ${f.type} on ${fmt(f.from)}`);
    setOpen(false);
    setF({ type: 'Casual', from: '', to: '', reason: '', halfDay: false, attachment: null });
  };

  const cancel = (id) => setMyLeaves(myLeaves.map((r) => r.id === id ? { ...r, status: 'Cancelled' } : r));
  const submitDraft = (id) => { setMyLeaves(myLeaves.map((r) => r.id === id ? { ...r, status: 'Pending' } : r)); addNotification('Draft leave submitted for approval.'); };

  return (
    <>
      <PageHeader title="Leave" sub="Balances and your leave history"
        action={<Button variant="contained" startIcon={<BeachAccessIcon />} onClick={() => setOpen(true)} sx={{ whiteSpace: 'nowrap' }}>Apply for leave</Button>} />

      {/* Balance cards */}
      <Box sx={{ display: 'grid', gap: { xs: 1, sm: 2 }, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4,1fr)' }, mb: { xs: 2, sm: 4 } }}>
        {leaveBalances.map((b, i) => {
          const avail = b.credited - b.used - b.pending;
          const pct = b.credited ? Math.round((avail / b.credited) * 100) : 0;
          const color = ACCENTS[i % ACCENTS.length];
          const grad  = GRADS[i % GRADS.length];
          return (
            <Card key={b.type} sx={{ position: 'relative', overflow: 'hidden' }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: grad }} />
              <CardContent sx={{ pt: '18px !important' }}>
                <Typography sx={{ fontSize: '0.73rem', fontWeight: 700, color: '#64748B', mb: 0.5 }}>{b.type}</Typography>
                <Typography sx={{ fontSize: '2rem', fontWeight: 900, color: '#0F172A', lineHeight: 1, letterSpacing: '-0.03em' }}>{avail}</Typography>
                <Typography variant="caption" color="text.secondary">of {b.credited} days available</Typography>
                <LinearProgress variant="determinate" value={pct} sx={{ mt: 1.5, '& .MuiLinearProgress-bar': { background: grad } }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">{b.used} used</Typography>
                  <Typography variant="caption" color="text.secondary">{b.pending} pending</Typography>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* History table */}
      <DataTable
        cols={[
          { h: 'Type', r: (r) => <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}><Typography sx={{ fontSize: 'inherit', fontWeight: 'inherit' }}>{r.type}</Typography>{r.halfDay && <Chip size="small" label="Half-day" sx={{ bgcolor: '#EDE9FE', color: '#7C3AED', fontSize: '0.65rem', height: 18 }} />}</Box> },
          { h: 'From', k: 'from' }, { h: 'To', k: 'to' }, { h: 'Days', k: 'days' }, { h: 'Reason', k: 'reason', wide: true },
          { h: 'Attachment', wide: true, when: (r) => r.attachment, r: (r) => r.attachment ? <Chip size="small" icon={<AttachFileIcon sx={{ fontSize: '12px !important' }} />} label={r.attachment} variant="outlined" sx={{ fontSize: '0.7rem' }} /> : <Typography variant="caption" color="text.secondary">—</Typography> },
          { h: 'Status', r: (r) => <StatusChip s={r.status} /> },
          { h: '', when: (r) => ['Draft', 'Pending'].includes(r.status), r: (r) => (
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'nowrap' }}>
              {r.status === 'Draft' && <Button size="small" variant="contained" sx={{ whiteSpace: 'nowrap', fontSize: '0.72rem', px: 1.25 }} onClick={() => submitDraft(r.id)}>Submit</Button>}
              {['Draft', 'Pending'].includes(r.status) && <Button size="small" color="error" variant="outlined" sx={{ whiteSpace: 'nowrap', fontSize: '0.72rem', px: 1.25 }} onClick={() => cancel(r.id)}>Cancel</Button>}
            </Box>
          )},
        ]}
        rows={myLeaves}
      />

      {/* Apply dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Apply for leave</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField select label="Leave type" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>
            {leaveBalances.map((b) => <MenuItem key={b.type} value={b.type}>{b.type}</MenuItem>)}
          </TextField>
          <FormControlLabel control={<Switch checked={f.halfDay} onChange={(e) => setF({ ...f, halfDay: e.target.checked })} />} label="Half-day leave" />
          <Box sx={{ display: 'grid', gridTemplateColumns: f.halfDay ? '1fr' : '1fr 1fr', gap: 2, '@media (max-width:430px)': { gridTemplateColumns: '1fr' } }}>
            <TextField label={f.halfDay ? 'Date' : 'From'} type="date" value={f.from} onChange={(e) => setF({ ...f, from: e.target.value })} InputLabelProps={{ shrink: true }} />
            {!f.halfDay && <TextField label="To" type="date" value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })} InputLabelProps={{ shrink: true }} />}
          </Box>
          <TextField label="Reason" multiline rows={2} value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })} />
          <Button variant="outlined" component="label" size="small" startIcon={<AttachFileIcon />}>
            {f.attachment ? f.attachment.name : 'Attach document (optional)'}
            <input type="file" hidden onChange={(e) => setF({ ...f, attachment: e.target.files[0] || null })} />
          </Button>
          {days > 0 && <Alert severity={f.type !== 'Unpaid' && days > available ? 'error' : 'info'}>{days} day(s) requested · {available} available</Alert>}
          {overlap && <Alert severity="error">Overlaps an existing leave request.</Alert>}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => submit(true)} disabled={!f.from || !f.reason}>Save draft</Button>
          <Button variant="contained" disabled={invalid} onClick={() => submit(false)}>Submit for approval</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
