import { useState } from 'react';
import { Alert, Box, Card, CardContent, Chip, MenuItem, TextField, Typography } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useStore } from '../store';
import { jobs, questionBank } from '../data/recruit';
import { PageHeader, StatusChip } from '../components/ui';

const recStyle = {
  Hire:               { bg: '#D1FAE5', color: '#059669', label: '✓ Hire' },
  'Further evaluation': { bg: '#FEF3C7', color: '#D97706', label: '⟳ Further evaluation' },
  Reject:             { bg: '#FEE2E2', color: '#DC2626', label: '✕ Reject' },
};

function ScoreRing({ score }) {
  const color = score >= 80 ? '#059669' : score >= 65 ? '#D97706' : '#DC2626';
  const bg    = score >= 80 ? '#D1FAE5' : score >= 65 ? '#FEF3C7' : '#FEE2E2';
  const size = 88, stroke = 8, r = (size - stroke) / 2, circ = 2 * Math.PI * r;
  return (
    <Box sx={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E2E8F0" strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={circ * (1 - score / 100)} strokeLinecap="round" />
      </svg>
      <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ fontSize: '1.2rem', fontWeight: 800, color, lineHeight: 1 }}>{score}</Typography>
        <Typography sx={{ fontSize: '0.6rem', color: '#94A3B8', fontWeight: 600 }}>/ 100</Typography>
      </Box>
    </Box>
  );
}

export default function AIInsights() {
  const { cands, feedbacks } = useStore();
  const [sel, setSel] = useState(cands[0]?.id || '');
  const c = cands.find((x) => x.id === sel);
  const job = c ? jobs.find((j) => j.id === c.job) : null;
  const rec = recStyle[c?.rec];

  return (
    <>
      <PageHeader title="AI insights" sub="Consolidated candidate analysis and hiring recommendation" />

      <TextField select size="small" label="Select candidate" value={sel} onChange={(e) => setSel(e.target.value)} sx={{ width: { xs: '100%', sm: 380 }, mb: { xs: 2, sm: 3 } }}>
        {cands.map((x) => <MenuItem key={x.id} value={x.id}>{x.name} — {jobs.find((j) => j.id === x.job)?.title}</MenuItem>)}
      </TextField>

      {c && (
        <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {/* Left: profile + analysis */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2.5, mb: 2.5 }}>
                  <ScoreRing score={c.score} />
                  <Box>
                    <Typography variant="h6">{c.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{job?.title} · {c.exp} yrs · {c.edu}</Typography>
                    <Box sx={{ mt: 1 }}><StatusChip s={c.stage} /></Box>
                  </Box>
                </Box>

                <Box sx={{ p: 2, borderRadius: 2, bgcolor: '#FFFBEB', border: '1px solid #FDE68A', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.75 }}>
                    <AutoAwesomeIcon sx={{ fontSize: 14, color: '#D97706' }} />
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#D97706', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI summary</Typography>
                  </Box>
                  <Typography sx={{ fontSize: '0.85rem', color: '#92400E', lineHeight: 1.6 }}>{c.summary}</Typography>
                </Box>

                <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>Matching strengths</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
                  {c.matched.map((m) => <Chip key={m} size="small" label={m} sx={{ bgcolor: '#D1FAE5', color: '#059669', fontWeight: 600 }} />)}
                </Box>

                <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>Skill gaps</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
                  {c.gaps.length ? c.gaps.map((m) => <Chip key={m} size="small" label={m} sx={{ bgcolor: '#FEE2E2', color: '#DC2626', fontWeight: 600 }} />) : <Typography variant="caption" color="text.secondary">None identified</Typography>}
                </Box>

                {c.concerns.length > 0 && (
                  <Alert severity="warning" sx={{ mb: 2 }}>{c.concerns.join('; ')}</Alert>
                )}

                {rec && (
                  <Box sx={{ p: 2, borderRadius: 2, bgcolor: rec.bg, border: `1px solid ${rec.color}30` }}>
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: rec.color, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.5 }}>AI recommendation</Typography>
                    <Typography sx={{ fontSize: '1rem', fontWeight: 800, color: rec.color }}>{rec.label}</Typography>
                    <Typography sx={{ fontSize: '0.78rem', color: rec.color, opacity: 0.8, mt: 0.5 }}>AI recommendations support your decision — final call is yours.</Typography>
                  </Box>
                )}

                {c.avg && (
                  <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.5 }}>Interview average rating</Typography>
                    <Typography sx={{ fontSize: '1.4rem', fontWeight: 800, color: '#1D4ED8' }}>{c.avg} <span style={{ fontSize: '0.9rem', fontWeight: 500, color: '#64748B' }}>/ 5</span></Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Box>

          {/* Right: interview assistance */}
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 0.5 }}>Interview assistance</Typography>
              <Typography variant="caption" color="text.secondary">Suggested questions for the {c.stage} stage</Typography>

              <Box sx={{ mt: 2 }}>
                {(questionBank[c.stage] || questionBank.HR).map((q, i) => (
                  <Box key={i} sx={{ py: 1.5, borderBottom: '1px solid #F1F5F9' }}>
                    <Chip size="small" label={q.t} sx={{ mb: 0.75, fontSize: '0.65rem', height: 18 }} />
                    <Typography sx={{ fontSize: '0.85rem', lineHeight: 1.6 }}>{q.q}</Typography>
                  </Box>
                ))}
              </Box>

              {c.gaps.length > 0 && (
                <Box sx={{ mt: 2.5, p: 2, borderRadius: 2, bgcolor: '#FEF3C7', border: '1px solid #FDE68A' }}>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#D97706', textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.75 }}>Probe these gaps</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {c.gaps.map((g) => <Chip key={g} size="small" label={g} sx={{ bgcolor: '#FEF3C7', color: '#D97706', border: '1px solid #FDE68A', fontWeight: 600 }} />)}
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>
      )}
    </>
  );
}
