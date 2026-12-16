import { useState } from 'react';
import { Alert, Avatar, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Drawer, IconButton, MenuItem, Tab, Tabs, TextField, Typography } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AttachFileIcon from '@mui/icons-material/AttachFileOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { useStore } from '../store';
import { jobs, stages } from '../data/recruit';
import { PageHeader, StatusChip, DataTable } from '../components/ui';

const avatarBg = (n) => ['#2563EB','#7C3AED','#059669','#D97706','#DC2626','#0891B2'][n.charCodeAt(0)%6];

function ScoreBadge({ v }) {
  const color = v >= 80 ? '#059669' : v >= 65 ? '#D97706' : '#DC2626';
  const bg    = v >= 80 ? '#D1FAE5' : v >= 65 ? '#FEF3C7' : '#FEE2E2';
  return (
    <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color }}>{v}</Typography>
    </Box>
  );
}

export default function Candidates() {
  const { cands, setCands, setStage, addAudit, addNotification } = useStore();
  const [tab, setTab] = useState('all');
  const [job, setJob] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [skillFilter, setSkillFilter] = useState('');
  const [sel, setSel] = useState(null);
  const [reason, setReason] = useState('');
  const [applyOpen, setApplyOpen] = useState(false);
  const [appForm, setAppForm] = useState({ name: '', email: '', exp: '', source: 'Website', jobId: jobs[0]?.id || '', resume: null, skills: '' });
  const [dupWarning, setDupWarning] = useState('');

  const allSkills = [...new Set(cands.flatMap((c) => c.matched))];
  const rows = cands
    .filter((c) => tab === 'shortlisted' ? c.stage === 'Shortlisted' : true)
    .filter((c) => job === 'all' || c.job === job)
    .filter((c) => stageFilter === 'all' || c.stage === stageFilter)
    .filter((c) => !skillFilter || c.matched.includes(skillFilter))
    .sort((a, b) => b.score - a.score);

  const cur = cands.find((c) => c.id === sel);
  const jobTitle = (id) => jobs.find((j) => j.id === id)?.title;

  const decide = (stage) => {
    setStage(cur.id, stage, reason || `Marked ${stage}`);
    addAudit({ module: 'Recruit', who: 'Recruiter', action: 'Stage change', record: `${cur.name} → ${stage}`, before: cur.stage, after: stage });
    addNotification(`${cur.name} moved to ${stage}`);
    setReason('');
  };

  const checkDup = (name, email) => {
    const dup = cands.find((c) => c.name.toLowerCase() === name.toLowerCase() || (email && c.email === email));
    setDupWarning(dup ? `Possible duplicate: ${dup.name} already applied for ${jobTitle(dup.job)}.` : '');
  };

  const submitApp = () => {
    const newCand = {
      id: `C${Date.now()}`, name: appForm.name, email: appForm.email, job: appForm.jobId,
      exp: +appForm.exp, source: appForm.source, stage: 'Applied', score: 50,
      matched: appForm.skills.split(',').map((s) => s.trim()).filter(Boolean),
      gaps: [], concerns: [], edu: '', summary: 'New application — pending AI screening.',
      avg: null, rec: null, resume: appForm.resume?.name || null,
      history: [{ stage: 'Applied', reason: 'Application received', at: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) }],
    };
    setCands((list) => [newCand, ...list]);
    addAudit({ module: 'Recruit', who: 'Recruiter', action: 'Application added', record: appForm.name, before: '—', after: 'Applied' });
    addNotification(`New application: ${appForm.name} for ${jobTitle(appForm.jobId)}`);
    setApplyOpen(false);
  };

  return (
    <>
      <PageHeader title="Candidates" sub={`${rows.length} shown · sorted by AI match score`}
        action={<Button variant="contained" onClick={() => setApplyOpen(true)}>+ Add application</Button>} />

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab value="all" label={`All (${cands.length})`} />
        <Tab value="shortlisted" label={`Shortlisted (${cands.filter((c) => c.stage === 'Shortlisted').length})`} />
      </Tabs>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'auto auto auto' }, gap: 1.5, mb: 2.5 }}>
        <TextField select size="small" label="Job" value={job} onChange={(e) => setJob(e.target.value)} sx={{ gridColumn: { xs: '1 / -1', sm: 'auto' } }}>
          <MenuItem value="all">All jobs</MenuItem>
          {jobs.map((j) => <MenuItem key={j.id} value={j.id}>{j.title}</MenuItem>)}
        </TextField>
        <TextField select size="small" label="Stage" value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
          <MenuItem value="all">All stages</MenuItem>
          {stages.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
        <TextField select size="small" label="Skill" value={skillFilter} onChange={(e) => setSkillFilter(e.target.value)}>
          <MenuItem value="">All skills</MenuItem>
          {allSkills.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Box>

      <DataTable onRow={(r) => setSel(r.id)}
        cols={[
          { h: 'Score', badge: true, r: (r) => <ScoreBadge v={r.score} /> },
          { h: 'Candidate', primary: true, r: (r) => (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: avatarBg(r.name), fontSize: '0.78rem', fontWeight: 700 }}>
                {r.name.split(' ').map((n) => n[0]).join('').slice(0,2)}
              </Avatar>
              <Box>
                <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>{r.name}</Typography>
                <Typography variant="caption" color="text.secondary">{r.exp} yrs</Typography>
              </Box>
            </Box>
          )},
          { h: 'Job', r: (r) => <Typography sx={{ fontSize: '0.82rem' }}>{jobTitle(r.job)}</Typography> },
          { h: 'Source', k: 'source' },
          { h: 'Stage', r: (r) => <StatusChip s={r.stage} /> },
        ]}
        rows={rows}
      />

      {/* Candidate profile drawer */}
      <Drawer anchor="right" open={!!cur} onClose={() => setSel(null)}
        PaperProps={{ sx: { width: { xs: '100%', sm: 460 }, p: 0 } }}>
        {cur && (
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Gradient header */}
            <Box sx={{ p: { xs: 2, sm: 3 }, background: 'linear-gradient(135deg,#0F172A,#1E1B4B,#4F46E5)', color: '#fff' }}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 0.5 }}>
                <IconButton onClick={() => setSel(null)} aria-label="Close profile" sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,.15)', '&:hover': { bgcolor: 'rgba(255,255,255,.25)' } }}><CloseIcon sx={{ fontSize: 20 }} /></IconButton>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ width: 52, height: 52, bgcolor: 'rgba(255,255,255,.2)', fontSize: '1.1rem', fontWeight: 700 }}>
                    {cur.name.split(' ').map((n) => n[0]).join('').slice(0,2)}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: '1.05rem' }}>{cur.name}</Typography>
                    <Typography sx={{ opacity: 0.75, fontSize: '0.82rem' }}>{jobTitle(cur.job)} · {cur.edu}</Typography>
                    <Box sx={{ mt: 1 }}><StatusChip s={cur.stage} /></Box>
                  </Box>
                </Box>
                <Box sx={{ width: 44, height: 44, borderRadius: '50%', flexShrink: 0, bgcolor: cur.score >= 80 ? '#D1FAE5' : cur.score >= 65 ? '#FEF3C7' : '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography sx={{ fontSize: '0.9rem', fontWeight: 800, color: cur.score >= 80 ? '#059669' : cur.score >= 65 ? '#D97706' : '#DC2626' }}>{cur.score}</Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ flex: 1, overflowY: 'auto', p: { xs: 2, sm: 3 } }}>
              {/* AI summary */}
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#FFFBEB', border: '1px solid #FDE68A', mb: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.75 }}>
                  <AutoAwesomeIcon sx={{ fontSize: 14, color: '#D97706' }} />
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#D97706', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI summary</Typography>
                </Box>
                <Typography sx={{ fontSize: '0.85rem', color: '#92400E', lineHeight: 1.6 }}>{cur.summary}</Typography>
              </Box>

              {cur.resume && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, p: 1.5, borderRadius: 2, bgcolor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <AttachFileIcon sx={{ fontSize: 16, color: '#64748B' }} />
                  <Typography sx={{ fontSize: '0.82rem', color: '#475569' }}>{cur.resume}</Typography>
                </Box>
              )}

              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>Matching strengths</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>
                {cur.matched.map((m) => <Chip key={m} size="small" label={m} sx={{ bgcolor: '#D1FAE5', color: '#059669', fontWeight: 600 }} />)}
              </Box>

              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>Missing requirements</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>
                {cur.gaps.length ? cur.gaps.map((m) => <Chip key={m} size="small" label={m} sx={{ bgcolor: '#FEE2E2', color: '#DC2626', fontWeight: 600 }} />) : <Typography variant="caption" color="text.secondary">None</Typography>}
              </Box>

              {cur.concerns.length > 0 && (
                <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#FFFBEB', border: '1px solid #FDE68A', mb: 2.5 }}>
                  <Typography sx={{ fontSize: '0.82rem', color: '#92400E' }}><b>For review:</b> {cur.concerns.join('; ')}</Typography>
                </Box>
              )}

              <TextField fullWidth size="small" label="Reason for decision (optional)" value={reason} onChange={(e) => setReason(e.target.value)} sx={{ mb: 2 }} />

              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 3 }}>
                <Button variant="contained" size="small" onClick={() => decide('Shortlisted')}>Shortlist</Button>
                <Button variant="outlined" size="small" onClick={() => decide('Interview')}>Interview</Button>
                <Button variant="outlined" size="small" onClick={() => decide('On Hold')}>Hold</Button>
                <Button size="small" color="error" variant="outlined" onClick={() => decide('Rejected')}>Reject</Button>
              </Box>

              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1.5 }}>History</Typography>
              {cur.history.map((h, i) => (
                <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#2563EB', mt: 0.5 }} />
                    {i < cur.history.length - 1 && <Box sx={{ width: 1, flex: 1, bgcolor: '#E2E8F0', mt: 0.5 }} />}
                  </Box>
                  <Box sx={{ pb: 1 }}>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 600 }}>{h.stage}</Typography>
                    <Typography variant="caption" color="text.secondary">{h.at} — {h.reason}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Drawer>

      {/* Application form dialog */}
      <Dialog open={applyOpen} onClose={() => setApplyOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add application</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          {dupWarning && <Alert severity="warning">{dupWarning}</Alert>}
          <TextField label="Full name" value={appForm.name}
            onChange={(e) => { setAppForm({ ...appForm, name: e.target.value }); checkDup(e.target.value, appForm.email); }} />
          <TextField label="Email" value={appForm.email}
            onChange={(e) => { setAppForm({ ...appForm, email: e.target.value }); checkDup(appForm.name, e.target.value); }} />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <TextField label="Years of experience" type="number" value={appForm.exp} onChange={(e) => setAppForm({ ...appForm, exp: e.target.value })} />
            <TextField select label="Source" value={appForm.source} onChange={(e) => setAppForm({ ...appForm, source: e.target.value })}>
              {['LinkedIn', 'Naukri', 'Referral', 'Website', 'Behance'].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </TextField>
          </Box>
          <TextField select label="Applying for" value={appForm.jobId} onChange={(e) => setAppForm({ ...appForm, jobId: e.target.value })}>
            {jobs.map((j) => <MenuItem key={j.id} value={j.id}>{j.title}</MenuItem>)}
          </TextField>
          <TextField label="Skills (comma-separated)" value={appForm.skills} onChange={(e) => setAppForm({ ...appForm, skills: e.target.value })} placeholder="React, TypeScript, REST APIs" />
          <Button variant="outlined" component="label" size="small" startIcon={<AttachFileIcon />}>
            {appForm.resume ? appForm.resume.name : 'Upload resume (.pdf / .doc)'}
            <input type="file" hidden accept=".pdf,.doc,.docx" onChange={(e) => setAppForm({ ...appForm, resume: e.target.files[0] || null })} />
          </Button>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setApplyOpen(false)}>Cancel</Button>
          <Button variant="contained" disabled={!appForm.name || !appForm.jobId} onClick={submitApp}>Submit application</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
