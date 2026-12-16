import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Snackbar, TextField, Tooltip, Typography, useMediaQuery } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import { useStore } from '../store';
import { useAuth } from '../auth';
import { PageHeader, DataTable, StatusChip } from '../components/ui';
import { attendance } from '../data/hrms';

const actionRow = { display: 'flex', gap: { xs: 1, sm: 0.5 } };
const tones = {
  ok:   { color: '#047857', bgcolor: '#D1FAE5', '&:hover': { bgcolor: '#A7F3D0' } },
  no:   { color: '#DC2626', bgcolor: '#FEE2E2', '&:hover': { bgcolor: '#FECACA' } },
  ask:  { color: '#6366F1', bgcolor: '#EEF2FF', '&:hover': { bgcolor: '#E0E7FF' } },
  info: { color: '#64748B', bgcolor: '#F1F5F9', '&:hover': { bgcolor: '#E2E8F0' } },
};

// Icon button in the desktop table; full-size labelled button on phones
function Act({ tone, label, Icon, iconOnly, onClick }) {
  const phone = useMediaQuery('(max-width:700px)');
  if (phone && !iconOnly) {
    return <Button onClick={onClick} startIcon={<Icon />} sx={{ flex: 1, minHeight: 40, px: '8px !important', ...tones[tone] }}>{label}</Button>;
  }
  return (
    <Tooltip title={label}>
      <IconButton size="small" aria-label={label} onClick={onClick}
        sx={{ ...(phone && { width: 40, height: 40, borderRadius: '10px' }), ...tones[tone] }}>
        <Icon sx={{ fontSize: phone ? 20 : 16 }} />
      </IconButton>
    </Tooltip>
  );
}

export default function Approvals() {
  const { role } = useAuth();
  const { pendingLeaves, setPendingLeaves, pendingCorr, setPendingCorr, addAudit, addNotification } = useStore();
  const [msg, setMsg] = useState('');
  const [rejectDlg, setRejectDlg] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [clarDlg, setClarDlg] = useState(null);
  const [clarNote, setClarNote] = useState('');
  const [detail, setDetail] = useState(null);
  const [corrDlg, setCorrDlg] = useState(false);
  const [corrForm, setCorrForm] = useState({ emp: '', date: '', field: 'In', time: '', reason: '' });

  const approve = (list, set, row, type) => {
    set(list.filter((x) => x.id !== row.id));
    addAudit({ module: 'HRMS', who: role, action: `Approved ${type}`, record: `${row.emp} · ${row.dates || row.date}`, before: 'Pending', after: 'Approved' });
    addNotification(`${type} approved for ${row.emp}`);
    setMsg('Approved — employee notified.');
  };
  const openReject = (list, set, row, type) => { setRejectDlg({ list, set, row, type }); setRejectReason(''); };
  const confirmReject = () => {
    const { list, set, row, type } = rejectDlg;
    set(list.filter((x) => x.id !== row.id));
    addAudit({ module: 'HRMS', who: role, action: `Rejected ${type}`, record: `${row.emp} · ${row.dates || row.date}`, before: 'Pending', after: `Rejected: ${rejectReason}` });
    addNotification(`${type} rejected for ${row.emp}: ${rejectReason}`);
    setMsg('Rejected — employee notified with reason.');
    setRejectDlg(null);
  };
  const sendClar = () => { addNotification(`Clarification requested from ${clarDlg.emp}: ${clarNote}`); setMsg('Clarification sent.'); setClarDlg(null); };
  const submitManualCorr = () => {
    setPendingCorr((list) => [...list, { id: Date.now(), emp: corrForm.emp, date: corrForm.date, original: `${corrForm.field}: —`, requested: `${corrForm.field}: ${corrForm.time}`, reason: corrForm.reason }]);
    addAudit({ module: 'HRMS', who: role, action: 'Manual correction added', record: `${corrForm.emp} · ${corrForm.date}`, before: '—', after: `${corrForm.field}: ${corrForm.time}` });
    setMsg('Manual correction added.');
    setCorrDlg(false);
  };

  const leaveActions = (r) => (
    <Box sx={actionRow}>
      <Act tone="ok" label="Approve" Icon={CheckCircleOutlineIcon} onClick={() => approve(pendingLeaves, setPendingLeaves, r, 'leave')} />
      <Act tone="no" label="Reject" Icon={CancelOutlinedIcon} onClick={() => openReject(pendingLeaves, setPendingLeaves, r, 'leave')} />
      <Act tone="ask" label="Request clarification" iconOnly Icon={HelpOutlineIcon} onClick={() => { setClarDlg(r); setClarNote(''); }} />
      <Act tone="info" label="View details" iconOnly Icon={InfoOutlinedIcon} onClick={() => setDetail(r)} />
    </Box>
  );
  const corrActions = (r) => (
    <Box sx={actionRow}>
      <Act tone="ok" label="Approve" Icon={CheckCircleOutlineIcon} onClick={() => approve(pendingCorr, setPendingCorr, r, 'correction')} />
      <Act tone="no" label="Reject" Icon={CancelOutlinedIcon} onClick={() => openReject(pendingCorr, setPendingCorr, r, 'correction')} />
    </Box>
  );

  return (
    <>
      <PageHeader title="Approvals" sub="Pending requests from your reporting team"
        action={['HR Admin', 'Super Admin'].includes(role) && (
          <Button variant="outlined" startIcon={<BuildOutlinedIcon />} onClick={() => setCorrDlg(true)} sx={{ whiteSpace: 'nowrap' }}>Manual correction</Button>
        )} />

      {/* Leave requests */}
      <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Typography variant="h6">Leave requests</Typography>
        <Chip size="small" label={pendingLeaves.length} sx={{ bgcolor: pendingLeaves.length ? '#FEF3C7' : '#F1F5F9', color: pendingLeaves.length ? '#D97706' : '#64748B', fontWeight: 700 }} />
      </Box>
      <Box sx={{ mb: { xs: 3, sm: 4 } }}>
        <DataTable
          cols={[
            { h: 'Employee', k: 'emp' }, { h: 'Type', k: 'type', badge: true }, { h: 'Dates', k: 'dates' },
            { h: 'Days', k: 'days' }, { h: 'Balance', k: 'balance' }, { h: 'Reason', k: 'reason', wide: true },
            { h: 'Actions', r: leaveActions },
          ]}
          rows={pendingLeaves}
        />
      </Box>

      {/* Corrections */}
      <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Typography variant="h6">Attendance corrections</Typography>
        <Chip size="small" label={pendingCorr.length} sx={{ bgcolor: pendingCorr.length ? '#FEF3C7' : '#F1F5F9', color: pendingCorr.length ? '#D97706' : '#64748B', fontWeight: 700 }} />
      </Box>
      <DataTable
        cols={[
          { h: 'Employee', k: 'emp' }, { h: 'Date', k: 'date' }, { h: 'Original', k: 'original' },
          { h: 'Requested', k: 'requested' }, { h: 'Reason', k: 'reason', wide: true }, { h: 'Actions', r: corrActions },
        ]}
        rows={pendingCorr}
      />

      {/* Reject dialog */}
      <Dialog open={!!rejectDlg} onClose={() => setRejectDlg(null)} fullWidth maxWidth="xs">
        <DialogTitle>Reason for rejection</DialogTitle>
        <DialogContent sx={{ pt: '16px !important' }}>
          <TextField fullWidth multiline rows={3} label="Rejection reason (required)" value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setRejectDlg(null)}>Cancel</Button>
          <Button variant="contained" color="error" disabled={!rejectReason} onClick={confirmReject}>Confirm rejection</Button>
        </DialogActions>
      </Dialog>

      {/* Clarification dialog */}
      <Dialog open={!!clarDlg} onClose={() => setClarDlg(null)} fullWidth maxWidth="xs">
        <DialogTitle>Request clarification from {clarDlg?.emp}</DialogTitle>
        <DialogContent sx={{ pt: '16px !important' }}>
          <TextField fullWidth multiline rows={3} label="Your question" value={clarNote} onChange={(e) => setClarNote(e.target.value)} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setClarDlg(null)}>Cancel</Button>
          <Button variant="contained" disabled={!clarNote} onClick={sendClar}>Send</Button>
        </DialogActions>
      </Dialog>

      {/* Detail dialog */}
      <Dialog open={!!detail} onClose={() => setDetail(null)} fullWidth maxWidth="xs">
        <DialogTitle>Leave request details</DialogTitle>
        <DialogContent>
          {detail && Object.entries(detail).filter(([k]) => k !== 'id').map(([k, v]) => (
            <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid #F1F5F9' }}>
              <Typography sx={{ fontSize: '0.82rem', color: '#64748B', textTransform: 'capitalize' }}>{k}</Typography>
              <Typography sx={{ fontSize: '0.82rem', fontWeight: 500 }}>{String(v)}</Typography>
            </Box>
          ))}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}><Button onClick={() => setDetail(null)}>Close</Button></DialogActions>
      </Dialog>

      {/* Manual correction dialog */}
      <Dialog open={corrDlg} onClose={() => setCorrDlg(false)} fullWidth maxWidth="xs">
        <DialogTitle>Manual attendance correction</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField label="Employee name" value={corrForm.emp} onChange={(e) => setCorrForm({ ...corrForm, emp: e.target.value })} />
          <TextField select label="Date" value={corrForm.date} onChange={(e) => setCorrForm({ ...corrForm, date: e.target.value })}>
            {attendance.map((a) => <MenuItem key={a.id} value={a.date}>{a.date}</MenuItem>)}
          </TextField>
          <TextField select label="Punch" value={corrForm.field} onChange={(e) => setCorrForm({ ...corrForm, field: e.target.value })}>
            <MenuItem value="In">Punch In</MenuItem>
            <MenuItem value="Out">Punch Out</MenuItem>
          </TextField>
          <TextField label="Corrected time" type="time" value={corrForm.time} onChange={(e) => setCorrForm({ ...corrForm, time: e.target.value })} InputLabelProps={{ shrink: true }} />
          <TextField label="Reason (mandatory)" multiline rows={2} value={corrForm.reason} onChange={(e) => setCorrForm({ ...corrForm, reason: e.target.value })} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setCorrDlg(false)}>Cancel</Button>
          <Button variant="contained" disabled={!corrForm.emp || !corrForm.time || !corrForm.reason} onClick={submitManualCorr}>Submit</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')} message={msg} />
    </>
  );
}
