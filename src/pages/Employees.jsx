import { useState } from 'react';
import { Avatar, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Drawer, IconButton, MenuItem, TextField, Typography } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { useStore } from '../store';
import { PageHeader, DataTable, StatusChip } from '../components/ui';

const statusOpts = ['Active', 'On Leave', 'Inactive'];
const avatarColor = (name) => {
  const colors = ['#2563EB', '#7C3AED', '#059669', '#D97706', '#DC2626', '#0891B2'];
  return colors[name.charCodeAt(0) % colors.length];
};

function InfoRow({ icon: Icon, label, value }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, py: 1.25, borderBottom: '1px solid #F1F5F9' }}>
      <Box sx={{ width: 32, height: 32, borderRadius: 1.5, bgcolor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon sx={{ fontSize: 16, color: '#64748B' }} />
      </Box>
      <Box>
        <Typography sx={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</Typography>
        <Typography sx={{ fontSize: '0.88rem', fontWeight: 500, color: '#1A2B4A' }}>{value}</Typography>
      </Box>
    </Box>
  );
}

export default function Employees() {
  const { employees, setEmployees, addAudit } = useStore();
  const [sel, setSel] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({});
  const emp = employees.find((e) => e.id === sel);

  const openEdit = (e) => { setForm(e); setEditOpen(true); };
  const save = () => {
    setEmployees((list) => list.map((e) => e.id === form.id ? form : e));
    addAudit({ module: 'HRMS', who: 'HR Admin', action: 'Employee profile updated', record: form.name, before: emp.empStatus, after: form.empStatus });
    setEditOpen(false);
  };

  return (
    <>
      <PageHeader title="Employees" sub={`${employees.length} team members`} />
      <DataTable
        onRow={(r) => setSel(r.id)}
        cols={[
          { h: 'Employee', r: (r) => (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: avatarColor(r.name), fontSize: '0.8rem', fontWeight: 700 }}>
                {r.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </Avatar>
              <Box>
                <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>{r.name}</Typography>
                <Typography variant="caption" color="text.secondary">{r.designation}</Typography>
              </Box>
            </Box>
          )},
          { h: 'Department', k: 'dept' },
          { h: 'Email', k: 'email', wide: true },
          { h: 'Manager', k: 'manager' },
          { h: 'Status', r: (r) => <StatusChip s={r.empStatus} /> },
        ]}
        rows={employees}
      />

      {/* Profile drawer */}
      <Drawer anchor="right" open={!!emp} onClose={() => setSel(null)}
        PaperProps={{ sx: { width: { xs: '100%', sm: 380 }, p: 0 } }}>
        {emp && (
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <Box sx={{ p: 3, background: 'linear-gradient(135deg,#0F172A,#1E1B4B,#4F46E5)', color: '#fff', position: 'relative' }}>
              <IconButton onClick={() => setSel(null)} aria-label="Close profile" sx={{ position: 'absolute', top: 12, right: 12, color: '#fff', bgcolor: 'rgba(255,255,255,.15)', '&:hover': { bgcolor: 'rgba(255,255,255,.25)' } }}><CloseIcon sx={{ fontSize: 20 }} /></IconButton>
              <Avatar sx={{ width: 56, height: 56, bgcolor: 'rgba(255,255,255,.2)', fontSize: '1.2rem', fontWeight: 700, mb: 1.5 }}>
                {emp.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </Avatar>
              <Typography sx={{ fontWeight: 800, fontSize: '1.1rem' }}>{emp.name}</Typography>
              <Typography sx={{ opacity: 0.75, fontSize: '0.85rem' }}>{emp.designation}</Typography>
              <Box sx={{ mt: 1.5 }}><StatusChip s={emp.empStatus} /></Box>
            </Box>

            {/* Info rows */}
            <Box sx={{ flex: 1, p: 3, overflowY: 'auto' }}>
              <InfoRow icon={BadgeOutlinedIcon} label="Department" value={emp.dept} />
              <InfoRow icon={EmailOutlinedIcon} label="Email" value={emp.email} />
              <InfoRow icon={GroupOutlinedIcon} label="Reporting manager" value={emp.manager} />
              <InfoRow icon={CalendarTodayOutlinedIcon} label="Joined" value={emp.joinDate} />
            </Box>

            <Box sx={{ p: 3, borderTop: '1px solid #F1F5F9' }}>
              <Button variant="contained" fullWidth onClick={() => openEdit(emp)}>Edit profile</Button>
            </Box>
          </Box>
        )}
      </Drawer>

      {/* Edit dialog */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Edit employee</DialogTitle>
        <DialogContent className="flex flex-col gap-4 !pt-3">
          <TextField label="Name" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <TextField label="Designation" value={form.designation || ''} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
          <TextField label="Department" value={form.dept || ''} onChange={(e) => setForm({ ...form, dept: e.target.value })} />
          <TextField label="Manager" value={form.manager || ''} onChange={(e) => setForm({ ...form, manager: e.target.value })} />
          <TextField select label="Status" value={form.empStatus || 'Active'} onChange={(e) => setForm({ ...form, empStatus: e.target.value })}>
            {statusOpts.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save}>Save changes</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
