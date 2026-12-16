import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Typography, useMediaQuery } from '@mui/material';
import { useStore } from '../store';
import { stages } from '../data/recruit';
import { PageHeader } from '../components/ui';

const flow = ['Applied', 'Screening', 'Shortlisted', 'Interview', 'Evaluation', 'Selected'];

const stageStyle = {
  Applied:     { header: '#F1F5F9', dot: '#94A3B8' },
  Screening:   { header: '#F1F5F9', dot: '#64748B' },
  Shortlisted: { header: '#EFF6FF', dot: '#2563EB' },
  Interview:   { header: '#F5F3FF', dot: '#7C3AED' },
  Evaluation:  { header: '#FFFBEB', dot: '#D97706' },
  Selected:    { header: '#ECFDF5', dot: '#059669' },
  Rejected:    { header: '#FEF2F2', dot: '#DC2626' },
  'On Hold':   { header: '#FFFBEB', dot: '#F59E0B' },
};

const avgTime = { Applied: '2d', Screening: '4d', Shortlisted: '3d', Interview: '5d', Evaluation: '6d', Selected: '1d', Rejected: '—', 'On Hold': '—' };

export default function Pipeline() {
  const { cands, setStage, interviews } = useStore();
  const phone = useMediaQuery('(max-width:700px)');
  const [active, setActive] = useState(stages[0]); // phones show one stage at a time
  const scheduledIds = new Set(interviews.filter((i) => i.status === 'Scheduled').map((i) => i.cand));

  return (
    <>
      <PageHeader title="Recruitment pipeline" sub="Move candidates through stages as they progress" />
      {phone && (
        <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', mx: -1.5, px: 1.5, pb: 1.5, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
          {stages.map((s) => (
            <Chip key={s} clickable onClick={() => setActive(s)}
              label={`${s} · ${cands.filter((c) => c.stage === s).length}`}
              sx={{ height: 36, flexShrink: 0, fontSize: '0.8rem', bgcolor: s === active ? '#4F46E5' : '#fff', color: s === active ? '#fff' : '#475569', border: '1px solid', borderColor: s === active ? '#4F46E5' : '#E2E8F0', '&:hover, &:focus': { bgcolor: s === active ? '#4F46E5' : '#F8FAFC' } }} />
          ))}
        </Box>
      )}
      <Box sx={{ display: 'flex', gap: 2, overflowX: 'auto', pb: 2, alignItems: 'flex-start' }}>
        {(phone ? [active] : stages).map((s) => {
          const list = cands.filter((c) => c.stage === s);
          const next = flow[flow.indexOf(s) + 1];
          const style = stageStyle[s] || { header: '#F1F5F9', dot: '#94A3B8' };
          return (
            <Box key={s} sx={{ width: phone ? '100%' : 220, flexShrink: 0 }}>
              {/* Column header */}
              <Box sx={{ bgcolor: style.header, borderRadius: 2, px: 1.5, py: 1, mb: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: style.dot }} />
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1A2B4A' }}>{s}</Typography>
                  <Box sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: style.dot, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: '#fff' }}>{list.length}</Typography>
                  </Box>
                </Box>
                <Typography sx={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: 500 }}>avg {avgTime[s]}</Typography>
              </Box>

              {/* Cards */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {list.map((c) => {
                  const needsInterview = s === 'Interview' && !scheduledIds.has(c.id);
                  const needsFeedback = s === 'Evaluation' && !c.avg;
                  return (
                    <Card key={c.id} sx={{ cursor: 'default', '&:hover': { boxShadow: '0 4px 16px rgba(0,0,0,.1)' } }}>
                      <CardContent sx={{ p: '12px !important' }}>
                        <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', mb: 0.25 }}>{c.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{c.exp} yrs exp</Typography>

                        {/* Score pill */}
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Box sx={{ width: 28, height: 28, borderRadius: '50%', bgcolor: c.score >= 80 ? '#D1FAE5' : c.score >= 65 ? '#FEF3C7' : '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: c.score >= 80 ? '#059669' : c.score >= 65 ? '#D97706' : '#DC2626' }}>{c.score}</Typography>
                            </Box>
                            <Typography variant="caption" color="text.secondary">AI score</Typography>
                          </Box>
                        </Box>

                        {needsInterview && <Chip size="small" label="Schedule interview" color="warning" sx={{ mt: 1, fontSize: '0.68rem' }} />}
                        {needsFeedback && <Chip size="small" label="Feedback pending" color="warning" sx={{ mt: 1, fontSize: '0.68rem' }} />}

                        {next && (
                          <Button size="small" fullWidth variant="outlined"
                            sx={{ mt: 1.5, fontSize: '0.75rem', py: 0.4, minHeight: phone ? 40 : 0 }}
                            onClick={() => setStage(c.id, next, `Advanced to ${next}`)}>
                            {phone ? `Move to ${next}` : `→ ${next}`}
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
                {list.length === 0 && (
                  <Box sx={{ border: '2px dashed #E2E8F0', borderRadius: 2, py: 3, textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary">Empty</Typography>
                  </Box>
                )}
              </Box>
            </Box>
          );
        })}
      </Box>
    </>
  );
}
