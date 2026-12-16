import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import { useStore } from '../store';
import { PageHeader, StatusChip } from '../components/ui';

const blank = { id: '', title: '', dept: '', location: '', type: 'Full-time', level: '', status: 'draft', deadline: '', required: [], preferred: [], aiSummary: '' };
const statusOpts = ['draft', 'published', 'paused', 'closed'];

export default function Jobs() {
  const { jobs, upsertJob, cands, addAudit } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blank);
  const [reqInput, setReqInput] = useState('');
  const [prefInput, setPrefInput] = useState('');

  const isNew = (id) => !['J1','J2','J3','J4'].includes(id);
  const openNew = () => { setForm({ ...blank, id: `J${Date.now()}` }); setReqInput(''); setPrefInput(''); setOpen(true); };
  const openEdit = (j) => { setForm(j); setReqInput(''); setPrefInput(''); setOpen(true); };
  const save = () => { upsertJob(form); addAudit({ module: 'Recruit', who: 'Recruiter', action: 'Job upserted', record: form.title, before: '—', after: form.status }); setOpen(false); };
  const addTag = (field, val, setVal) => { if (!val.trim()) return; setForm((f) => ({ ...f, [field]: [...f[field], val.trim()] })); setVal(''); };
  const removeTag = (field, tag) => setForm((f) => ({ ...f, [field]: f[field].filter((t) => t !== tag) }));

  return (
    <>
      <PageHeader title="Job openings" sub={`${jobs.filter((j) => j.status === 'published').length} active · ${jobs.length} total`}
        action={<Button variant="contained" onClick={openNew}>+ New job</Button>} />

      <div className="grid gap-3 md:grid-cols-2">
        {jobs.map((j) => {
          const count = cands.filter((c) => c.job === j.id).length;
          return (
            <Card key={j.id} sx={{ display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flex: 1 }}>
                {/* Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                  <Box sx={{ flex: 1, mr: 1 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: '#1A2B4A' }}>{j.title}</Typography>
                    <Typography variant="caption" color="text.secondary">{j.dept} · {j.location} · {j.type} · {j.level}</Typography>
                  </Box>
                  <StatusChip s={j.status} />
                </Box>

                {/* Skills */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1.5 }}>
                  {j.required.map((s) => <Chip key={s} size="small" label={s} sx={{ bgcolor: '#DBEAFE', color: '#1D4ED8', fontWeight: 600, fontSize: '0.72rem' }} />)}
                  {j.preferred.map((s) => <Chip key={s} size="small" label={s} variant="outlined" sx={{ fontSize: '0.72rem' }} />)}
                </Box>

                {/* AI review */}
                {j.aiSummary && (
                  <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: '#FFFBEB', border: '1px solid #FDE68A', mb: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                      <AutoAwesomeIcon sx={{ fontSize: 14, color: '#D97706' }} />
                      <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#D97706' }}>AI requirement review</Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.82rem', color: '#92400E', lineHeight: 1.5 }}>{j.aiSummary}</Typography>
                  </Box>
                )}

                {/* Footer */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <PeopleOutlineIcon sx={{ fontSize: 14, color: '#94A3B8' }} />
                      <Typography variant="caption" color="text.secondary">{count} candidates</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <CalendarTodayOutlinedIcon sx={{ fontSize: 14, color: '#94A3B8' }} />
                      <Typography variant="caption" color="text.secondary">{j.deadline}</Typography>
                    </Box>
                  </Box>
                  <Button size="small" onClick={() => openEdit(j)}>Edit</Button>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{isNew(form.id) ? 'New job opening' : 'Edit job'}</DialogTitle>
        <DialogContent className="flex flex-col gap-3 !pt-3">
          <TextField label="Job title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <TextField label="Department" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} />
            <TextField label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <TextField label="Experience level" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} placeholder="e.g. 2–4 yrs" />
            <TextField label="Deadline" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} placeholder="31 Dec 2026" />
          </div>
          <TextField select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            {statusOpts.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748B' }}>Required skills</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 0.75, mb: 1 }}>
              {form.required.map((s) => <Chip key={s} size="small" label={s} sx={{ bgcolor: '#DBEAFE', color: '#1D4ED8' }} onDelete={() => removeTag('required', s)} />)}
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField size="small" placeholder="Add skill" value={reqInput} onChange={(e) => setReqInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addTag('required', reqInput, setReqInput)} sx={{ flex: 1 }} />
              <Button size="small" onClick={() => addTag('required', reqInput, setReqInput)}>Add</Button>
            </Box>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748B' }}>Preferred skills</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 0.75, mb: 1 }}>
              {form.preferred.map((s) => <Chip key={s} size="small" variant="outlined" label={s} onDelete={() => removeTag('preferred', s)} />)}
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField size="small" placeholder="Add skill" value={prefInput} onChange={(e) => setPrefInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addTag('preferred', prefInput, setPrefInput)} sx={{ flex: 1 }} />
              <Button size="small" onClick={() => addTag('preferred', prefInput, setPrefInput)}>Add</Button>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" disabled={!form.title} onClick={save}>Save job</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
