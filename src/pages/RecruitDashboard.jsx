import { Box, Card, CardContent, Chip, LinearProgress, Typography } from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined';
import { useStore } from '../store';
import { stages } from '../data/recruit';
import { PageHeader, Stat, DataTable, StatusChip } from '../components/ui';

const stageColors = {
  Applied: '#94A3B8', Screening: '#64748B', Shortlisted: '#2563EB',
  Interview: '#7C3AED', Evaluation: '#D97706', Selected: '#10B981',
  Rejected: '#EF4444', 'On Hold': '#F59E0B',
};

export default function RecruitDashboard() {
  const { cands, jobs, interviews, feedbacks } = useStore();

  const byStage = (s) => cands.filter((c) => c.stage === s).length;
  const name = (id) => cands.find((c) => c.id === id)?.name;
  const pendingFeedback = interviews.filter((i) => i.status === 'Done' && !(feedbacks[i.id]?.length)).length;
  const upcoming = interviews.filter((i) => i.status === 'Scheduled');

  return (
    <>
      <PageHeader title="Recruitment dashboard" sub="Pipeline across all open roles" />

      <div className="stat-grid grid gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-4">
        <Stat label="Open jobs" value={jobs.filter((j) => j.status === 'published').length} accent="#2563EB" icon={WorkOutlineIcon} idx={0} />
        <Stat label="Applications" value={cands.length} accent="#8B5CF6" icon={PeopleOutlineIcon} idx={1} />
        <Stat label="Shortlisted" value={byStage('Shortlisted')} accent="#10B981" icon={TaskAltOutlinedIcon} idx={2} />
        <Stat label="Upcoming interviews" value={upcoming.length} accent="#0891B2" icon={EventAvailableOutlinedIcon} idx={3} />
        <Stat label="Feedback pending" value={pendingFeedback} accent="#F59E0B" icon={PendingActionsOutlinedIcon} hint="Done interviews" idx={4} />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {/* Pipeline funnel */}
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2.5 }}>Candidates by stage</Typography>
            {stages.map((s) => {
              const n = byStage(s);
              const pct = cands.length ? (n / cands.length) * 100 : 0;
              return (
                <Box key={s} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: stageColors[s] }} />
                      <Typography sx={{ fontSize: '0.85rem', fontWeight: 500 }}>{s}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1A2B4A' }}>{n}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={pct}
                    sx={{ '& .MuiLinearProgress-bar': { bgcolor: stageColors[s] } }} />
                </Box>
              );
            })}
          </CardContent>
        </Card>

        {/* Upcoming interviews */}
        <Box>
          <Typography variant="h6" sx={{ mb: 1.5 }}>Upcoming interviews</Typography>
          {upcoming.length === 0 ? (
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 5 }}>
                <Typography color="text.secondary">No interviews scheduled</Typography>
              </CardContent>
            </Card>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {upcoming.map((iv) => (
                <Card key={iv.id}>
                  <CardContent sx={{ py: '14px !important' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1.5 }}>
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>{name(iv.cand)}</Typography>
                        <Typography variant="caption" color="text.secondary">{iv.stage} round · {iv.panel.join(', ')}</Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#2563EB' }}>{iv.date}</Typography>
                        <Typography variant="caption" color="text.secondary">{iv.time} · {iv.mins} min</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </Box>
      </div>
    </>
  );
}
