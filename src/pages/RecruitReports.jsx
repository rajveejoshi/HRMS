import { Box, Button, Card, CardContent, LinearProgress, Typography } from '@mui/material';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import { useStore } from '../store';
import { jobs, stages, interviews } from '../data/recruit';
import { PageHeader, Stat, DataTable, StatusChip } from '../components/ui';

const stageColors = { Applied: '#94A3B8', Screening: '#64748B', Shortlisted: '#2563EB', Interview: '#7C3AED', Evaluation: '#D97706', Selected: '#10B981', Rejected: '#EF4444', 'On Hold': '#F59E0B' };
const timeInStage = { Applied: '2d', Screening: '4d', Shortlisted: '3d', Interview: '5d', Evaluation: '6d', Selected: '1d', Rejected: '—', 'On Hold': '—' };

const toCSV = (cols, rows) => `${cols.map((c) => c.h).join(',')}\n${rows.map((r) => cols.map((c) => c.k ? r[c.k] : '').join(',')).join('\n')}`;
const dl = (cols, rows, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([toCSV(cols, rows)], { type: 'text/csv' })); a.download = `${name}.csv`; a.click(); };

export default function RecruitReports() {
  const { cands } = useStore();
  const byStage = (s) => cands.filter((c) => c.stage === s).length;
  const pending = interviews.filter((i) => i.status === 'Scheduled');
  const pendingFeedback = cands.filter((c) => ['Interview', 'Evaluation'].includes(c.stage) && !c.avg);
  const stageCols = [{ h: 'Stage', k: 'stage' }, { h: 'Candidates', k: 'count' }, { h: 'Avg. time in stage', k: 'time' }];
  const stageRows = stages.map((s) => ({ id: s, stage: s, count: byStage(s), time: timeInStage[s] || '—' }));

  return (
    <>
      <PageHeader title="Recruitment reports" sub="Pipeline analytics and pending actions"
        action={<Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => dl(stageCols, stageRows, 'pipeline')}>Export CSV</Button>} />

      <Box className="stat-grid" sx={{ display: 'grid', gap: { xs: 1, sm: 2 }, gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3,1fr)' }, mb: { xs: 2, sm: 4 } }}>
        <Stat label="Open jobs" value={jobs.filter((j) => j.status === 'published').length} accent="#2563EB" icon={WorkOutlineIcon} />
        <Stat label="Total applications" value={cands.length} accent="#8B5CF6" icon={PeopleOutlineIcon} />
        <Stat label="Selected" value={byStage('Selected')} accent="#10B981" icon={TaskAltOutlinedIcon} />
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, mb: 4 }}>
        {/* Funnel */}
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2.5 }}>Pipeline funnel</Typography>
            {stages.map((s) => {
              const n = byStage(s);
              const pct = cands.length ? (n / cands.length) * 100 : 0;
              return (
                <Box key={s} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: stageColors[s] }} />
                      <Typography sx={{ fontSize: '0.85rem' }}>{s}</Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700 }}>{n} · avg {timeInStage[s]}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={pct} sx={{ '& .MuiLinearProgress-bar': { bgcolor: stageColors[s] } }} />
                </Box>
              );
            })}
          </CardContent>
        </Card>

        {/* Pending lists */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1.5 }}>Pending interviews ({pending.length})</Typography>
              {pending.length === 0 ? <Typography variant="caption" color="text.secondary">None scheduled</Typography> : pending.map((i) => (
                <Box key={i.id} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid #F1F5F9' }}>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 500 }}>{cands.find((c) => c.id === i.cand)?.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{i.date} {i.time}</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1.5 }}>Feedback pending ({pendingFeedback.length})</Typography>
              {pendingFeedback.length === 0 ? <Typography variant="caption" color="text.secondary">All caught up</Typography> : pendingFeedback.map((c) => (
                <Box key={c.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1, borderBottom: '1px solid #F1F5F9' }}>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 500 }}>{c.name}</Typography>
                  <StatusChip s={c.stage} />
                </Box>
              ))}
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Typography variant="h6" sx={{ mb: 1.5 }}>Stage breakdown</Typography>
      <DataTable cols={stageCols} rows={stageRows} />
    </>
  );
}
