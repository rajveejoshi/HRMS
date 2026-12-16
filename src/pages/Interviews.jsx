import { useRef, useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Checkbox, Chip, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Rating, TextField, Typography } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AddIcon from '@mui/icons-material/Add';
import { questionBank, followUps } from '../data/recruit';
import { useStore } from '../store';
import { PageHeader, StatusChip, DataTable } from '../components/ui';

const criteria = ['Skills', 'Communication', 'Problem solving', 'Experience', 'Role fit'];
const blankIV = { id: '', cand: '', stage: 'Technical', date: '', time: '', mins: 60, panel: [], status: 'Scheduled' };

const recStyle = { Hire: { bg: '#D1FAE5', color: '#059669' }, 'Further evaluation': { bg: '#FEF3C7', color: '#D97706' }, Reject: { bg: '#FEE2E2', color: '#DC2626' } };

export default function Interviews() {
  const { cands, interviews, upsertInterview, feedbacks, addFeedback, addAudit, addNotification } = useStore();
  const [sel, setSel] = useState(interviews[0]?.id || '');
  const [schedDlg, setSchedDlg] = useState(false);
  const [schedForm, setSchedForm] = useState(blankIV);
  const [panelInput, setPanelInput] = useState('');
  const [extraQs, setExtraQs] = useState({});
  const [newQ, setNewQ] = useState('');
  const [done, setDone] = useState({});
  const [notes, setNotes] = useState({});
  const [ratings, setRatings] = useState({});
  const [rec, setRec] = useState('Further evaluation');
  const [interviewer, setInterviewer] = useState('Neha Kapoor');
  const [saved, setSaved] = useState(false);
  const detailRef = useRef(null);
  const pick = (id) => {
    setSel(id); setSaved(false);
    // On phones the detail is stacked below the list, so bring it into view
    if (window.innerWidth < 900) setTimeout(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  };

  const iv = interviews.find((i) => i.id === sel);
  const cand = iv ? cands.find((c) => c.id === iv.cand) : null;
  const qs = iv ? [...(questionBank[iv.stage] || questionBank.HR), ...(extraQs[iv.id] || [])] : [];
  const vals = criteria.map((c) => ratings[c] || 0);
  const overall = vals.some(Boolean) ? (vals.reduce((a, b) => a + b, 0) / criteria.length).toFixed(1) : '—';
  const ivFeedbacks = iv ? (feedbacks[iv.id] || []) : [];
  const conflict = ivFeedbacks.length > 1 && new Set(ivFeedbacks.map((f) => f.rec)).size > 1;

  const openNew = () => { setSchedForm({ ...blankIV, id: `I${Date.now()}` }); setPanelInput(''); setSchedDlg(true); };
  const openEdit = (i) => { setSchedForm(i); setPanelInput(''); setSchedDlg(true); };
  const isSeeded = (id) => ['I1','I2','I3','I4'].includes(id);
  const saveSchedule = () => {
    upsertInterview(schedForm);
    addAudit({ module: 'Recruit', who: 'Recruiter', action: isSeeded(schedForm.id) ? 'Interview rescheduled' : 'Interview scheduled', record: cands.find((c) => c.id === schedForm.cand)?.name || schedForm.cand, before: '—', after: `${schedForm.date} ${schedForm.time}` });
    addNotification(`Interview scheduled for ${cands.find((c) => c.id === schedForm.cand)?.name}`);
    setSchedDlg(false);
  };
  const cancelIV = (id) => {
    upsertInterview({ ...interviews.find((i) => i.id === id), status: 'Cancelled' });
    addAudit({ module: 'Recruit', who: 'Recruiter', action: 'Interview cancelled', record: id, before: 'Scheduled', after: 'Cancelled' });
  };
  const addQ = () => {
    if (!newQ.trim() || !iv) return;
    setExtraQs((prev) => ({ ...prev, [iv.id]: [...(prev[iv.id] || []), { t: 'Custom', q: newQ.trim() }] }));
    setNewQ('');
  };
  const removeQ = (idx) => {
    const base = questionBank[iv.stage]?.length || 0;
    if (idx < base) return;
    setExtraQs((prev) => ({ ...prev, [iv.id]: (prev[iv.id] || []).filter((_, i) => i !== idx - base) }));
  };
  const submitFeedback = () => {
    addFeedback(iv.id, { interviewer, ratings: { ...ratings }, rec, overall, at: new Date().toLocaleDateString() });
    addAudit({ module: 'Recruit', who: interviewer, action: 'Interview feedback submitted', record: cand?.name, before: '—', after: rec });
    setSaved(true);
  };

  return (
    <>
      <PageHeader title="Interviews" sub="Schedule, conduct and evaluate"
        action={<Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>Schedule interview</Button>} />

      <Box sx={{ mb: 3 }}>
        <DataTable onRow={(r) => pick(r.id)}
          cols={[
            { h: 'Candidate', r: (r) => <Typography sx={{ fontWeight: r.id === sel ? 700 : 600, fontSize: '0.85rem', color: r.id === sel ? '#2563EB' : 'inherit' }}>{cands.find((c) => c.id === r.cand)?.name}</Typography> },
            { h: 'Round', k: 'stage' },
            { h: 'Date & time', r: (r) => <Box><Typography sx={{ fontSize: '0.82rem', fontWeight: 600 }}>{r.date}</Typography><Typography variant="caption" color="text.secondary">{r.time} · {r.mins} min</Typography></Box> },
            { h: 'Panel', r: (r) => r.panel.join(', ') || '—' },
            { h: 'Status', r: (r) => <StatusChip s={r.status} /> },
            { h: '', r: (r) => (
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'nowrap' }}>
                <Button size="small" sx={{ whiteSpace: 'nowrap', minWidth: 0, px: 1 }} onClick={(e) => { e.stopPropagation(); openEdit(r); }}>Edit</Button>
                {r.status === 'Scheduled' && <Button size="small" color="error" sx={{ whiteSpace: 'nowrap', minWidth: 0, px: 1 }} onClick={(e) => { e.stopPropagation(); cancelIV(r.id); }}>Cancel</Button>}
              </Box>
            )},
          ]}
          rows={interviews}
        />
      </Box>

      {iv && cand && (
        <Box ref={detailRef} sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '1fr 1fr' }, scrollMarginTop: '64px' }}>
          {/* Questions panel */}
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box>
                  <Typography variant="h6">{cand.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{iv.stage} round · {iv.date} {iv.time}</Typography>
                </Box>
                <StatusChip s={iv.status} />
              </Box>
              <Typography sx={{ fontSize: '0.82rem', color: '#64748B', mb: 2, lineHeight: 1.6 }}>{cand.summary}</Typography>

              <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1.5 }}>Questions</Typography>
              {qs.map((q, i) => {
                const isCustom = i >= (questionBank[iv.stage]?.length || 0);
                return (
                  <Box key={i} sx={{ mb: 1.5, p: 1.5, borderRadius: 2, bgcolor: done[`${sel}${i}`] ? '#F0FDF4' : '#F8FAFC', border: `1px solid ${done[`${sel}${i}`] ? '#BBF7D0' : '#E2E8F0'}`, transition: 'all .15s' }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <Checkbox size="small" checked={!!done[`${sel}${i}`]} onChange={(e) => setDone({ ...done, [`${sel}${i}`]: e.target.checked })} sx={{ mt: -0.5, p: 0.5 }} />
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                          <Chip size="small" label={q.t} sx={{ fontSize: '0.65rem', height: 18 }} />
                          {isCustom && <Button size="small" color="error" sx={{ fontSize: '0.65rem', py: 0, minWidth: 0, px: 0.75 }} onClick={() => removeQ(i)}>Remove</Button>}
                        </Box>
                        <Typography sx={{ fontSize: '0.85rem', lineHeight: 1.5 }}>{q.q}</Typography>
                        <TextField size="small" fullWidth placeholder="Notes…" sx={{ mt: 1 }} value={notes[`${sel}${i}`] || ''} onChange={(e) => setNotes({ ...notes, [`${sel}${i}`]: e.target.value })} />
                      </Box>
                    </Box>
                  </Box>
                );
              })}

              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <TextField size="small" placeholder="Add custom question" value={newQ} onChange={(e) => setNewQ(e.target.value)} sx={{ flex: 1 }} onKeyDown={(e) => e.key === 'Enter' && addQ()} />
                <Button size="small" variant="outlined" onClick={addQ}>Add</Button>
              </Box>

              <Box sx={{ mt: 2.5, p: 1.5, borderRadius: 2, bgcolor: '#FFFBEB', border: '1px solid #FDE68A' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1 }}>
                  <AutoAwesomeIcon sx={{ fontSize: 14, color: '#D97706' }} />
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#D97706' }}>Suggested follow-ups</Typography>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                  {followUps.map((f) => <Chip key={f} size="small" label={f} variant="outlined" sx={{ fontSize: '0.72rem' }} />)}
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Feedback panel */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Submit feedback</Typography>
                <TextField fullWidth size="small" label="Your name" value={interviewer} onChange={(e) => setInterviewer(e.target.value)} sx={{ mb: 2 }} />
                {criteria.map((c) => (
                  <Box key={c} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 0.75, borderBottom: '1px solid #F1F5F9' }}>
                    <Typography sx={{ fontSize: '0.85rem' }}>{c}</Typography>
                    <Rating value={ratings[c] || 0} onChange={(_, v) => setRatings({ ...ratings, [c]: v })} size="small" />
                  </Box>
                ))}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1.5, mb: 2 }}>
                  <Typography sx={{ fontWeight: 600 }}>Overall</Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#1A2B4A' }}>{overall} / 5</Typography>
                </Box>
                <TextField select fullWidth size="small" label="Recommendation" value={rec} onChange={(e) => setRec(e.target.value)} sx={{ mb: 2 }}>
                  {['Hire', 'Further evaluation', 'Reject'].map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                </TextField>
                <Button variant="contained" fullWidth onClick={submitFeedback}>Submit feedback</Button>
                {saved && <Alert severity="success" sx={{ mt: 1.5 }}>Feedback saved.</Alert>}
              </CardContent>
            </Card>

            {ivFeedbacks.length > 0 && (
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1.5 }}>All feedback ({ivFeedbacks.length})</Typography>
                  {conflict && <Alert severity="warning" sx={{ mb: 1.5 }}>Conflicting recommendations — hiring manager review needed.</Alert>}
                  {ivFeedbacks.map((fb, i) => {
                    const rs = recStyle[fb.rec] || { bg: '#F1F5F9', color: '#64748B' };
                    return (
                      <Box key={i} sx={{ p: 1.5, borderRadius: 2, bgcolor: '#F8FAFC', mb: 1, border: '1px solid #E2E8F0' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                          <Typography sx={{ fontWeight: 700, fontSize: '0.85rem' }}>{fb.interviewer}</Typography>
                          <Box sx={{ px: 1.5, py: 0.25, borderRadius: 99, bgcolor: rs.bg }}>
                            <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: rs.color }}>{fb.rec}</Typography>
                          </Box>
                        </Box>
                        <Typography variant="caption" color="text.secondary">{fb.at} · Overall {fb.overall}/5</Typography>
                      </Box>
                    );
                  })}
                </CardContent>
              </Card>
            )}
          </Box>
        </Box>
      )}

      {/* Schedule dialog */}
      <Dialog open={schedDlg} onClose={() => setSchedDlg(false)} fullWidth maxWidth="sm">
        <DialogTitle>Schedule interview</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '16px !important' }}>
          <TextField select label="Candidate" value={schedForm.cand} onChange={(e) => setSchedForm({ ...schedForm, cand: e.target.value })}>
            {cands.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
          </TextField>
          <TextField select label="Round" value={schedForm.stage} onChange={(e) => setSchedForm({ ...schedForm, stage: e.target.value })}>
            {['Technical', 'Managerial', 'HR', 'Final'].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, '@media (max-width:430px)': { gridTemplateColumns: '1fr' } }}>
            <TextField label="Date" type="date" value={schedForm.date} onChange={(e) => setSchedForm({ ...schedForm, date: e.target.value })} InputLabelProps={{ shrink: true }} />
            <TextField label="Time" type="time" value={schedForm.time} onChange={(e) => setSchedForm({ ...schedForm, time: e.target.value })} InputLabelProps={{ shrink: true }} />
          </Box>
          <TextField label="Duration (min)" type="number" value={schedForm.mins} onChange={(e) => setSchedForm({ ...schedForm, mins: +e.target.value })} />
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748B' }}>Panel members</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 0.75, mb: 1 }}>
              {schedForm.panel.map((p) => <Chip key={p} size="small" label={p} onDelete={() => setSchedForm({ ...schedForm, panel: schedForm.panel.filter((x) => x !== p) })} />)}
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField size="small" placeholder="Add panelist" value={panelInput} onChange={(e) => setPanelInput(e.target.value)} sx={{ flex: 1 }} />
              <Button size="small" onClick={() => { if (panelInput.trim()) { setSchedForm({ ...schedForm, panel: [...schedForm.panel, panelInput.trim()] }); setPanelInput(''); } }}>Add</Button>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setSchedDlg(false)}>Cancel</Button>
          <Button variant="contained" disabled={!schedForm.cand || !schedForm.date} onClick={saveSchedule}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
