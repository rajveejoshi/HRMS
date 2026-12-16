import { Fragment, useState } from 'react';
import { Autocomplete, Avatar, Box, Card, CardContent, Chip, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography, useMediaQuery } from '@mui/material';
import { useStore } from '../store';
import { jobs } from '../data/recruit';
import { PageHeader } from '../components/ui';

const avatarBg = (n) => ['#2563EB','#7C3AED','#059669','#D97706','#DC2626','#0891B2'][n.charCodeAt(0)%6];

function ScoreCell({ score }) {
  const color = score >= 80 ? '#059669' : score >= 65 ? '#D97706' : '#DC2626';
  const bg    = score >= 80 ? '#D1FAE5' : score >= 65 ? '#FEF3C7' : '#FEE2E2';
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40, borderRadius: '50%', bgcolor: bg }}>
      <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color }}>{score}</Typography>
    </Box>
  );
}

const rows = [
  { label: 'Job', fn: (c) => jobs.find((j) => j.id === c.job)?.title },
  { label: 'Experience', fn: (c) => `${c.exp} yrs` },
  { label: 'Education', fn: (c) => c.edu || '—' },
  { label: 'AI match score', fn: (c) => <ScoreCell score={c.score} /> },
  { label: 'Matching strengths', fn: (c) => (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
      {c.matched.map((m) => <Chip key={m} size="small" label={m} sx={{ bgcolor: '#D1FAE5', color: '#059669', fontSize: '0.68rem' }} />)}
    </Box>
  )},
  { label: 'Skill gaps', fn: (c) => c.gaps.length ? (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
      {c.gaps.map((m) => <Chip key={m} size="small" label={m} sx={{ bgcolor: '#FEE2E2', color: '#DC2626', fontSize: '0.68rem' }} />)}
    </Box>
  ) : <Typography variant="caption" color="text.secondary">None</Typography> },
  { label: 'Interview avg', fn: (c) => c.avg ? `${c.avg} / 5` : <Typography variant="caption" color="text.secondary">Not interviewed</Typography> },
  { label: 'Recommendation', fn: (c) => c.rec ? (
    <Box sx={{ px: { xs: 0.75, sm: 1.5 }, py: 0.25, borderRadius: '8px', display: 'inline-block', bgcolor: c.rec === 'Hire' ? '#D1FAE5' : c.rec === 'Reject' ? '#FEE2E2' : '#FEF3C7' }}>
      <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: c.rec === 'Hire' ? '#059669' : c.rec === 'Reject' ? '#DC2626' : '#D97706' }}>{c.rec}</Typography>
    </Box>
  ) : '—' },
  { label: 'AI insight', fn: (c) => (
    <Typography sx={{ fontSize: '0.82rem', color: '#64748B', lineHeight: 1.5 }}>
      {c.score >= 85 ? 'Strong evidence — verify depth in final round.' : c.score >= 70 ? 'Viable — close the listed gaps before offer.' : 'Weak match on required skills.'}
    </Typography>
  )},
];

export default function Compare() {
  const { cands } = useStore();
  const phone = useMediaQuery('(max-width:700px)');
  const [picked, setPicked] = useState(cands.filter((c) => ['C1','C2','C3'].includes(c.id)));

  return (
    <>
      <PageHeader title="Compare candidates" sub="Side-by-side view of up to 3 candidates" />

      <Autocomplete
        multiple
        options={cands}
        getOptionLabel={(c) => c.name}
        value={picked}
        onChange={(_, v) => setPicked(v.slice(0, 3))}
        renderInput={(p) => <TextField {...p} label="Select candidates (max 3)" />}
        renderTags={(value, getTagProps) => value.map((c, i) => {
          const { key, ...tagProps } = getTagProps({ index: i });
          return <Chip key={c.id} size="small" label={c.name} avatar={<Avatar sx={{ bgcolor: avatarBg(c.name), fontSize: '0.65rem' }}>{c.name[0]}</Avatar>} {...tagProps} />;
        })}
        sx={{ mb: { xs: 2, sm: 3 } }}
      />

      {picked.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography color="text.secondary">Select candidates above to compare them side by side.</Typography>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <Box sx={{ overflowX: 'auto' }}>
            {/* Phones: equal columns, criteria as full-width sub-headings, so all 3 fit */}
            <Table size="small" sx={phone ? { tableLayout: 'fixed' } : undefined}>
              <TableHead>
                <TableRow sx={{ bgcolor: '#F8FAFC' }}>
                  {!phone && <TableCell sx={{ fontWeight: 700, color: '#475569', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', minWidth: 140 }}>Criteria</TableCell>}
                  {picked.map((c) => (
                    <TableCell key={c.id} sx={{ minWidth: phone ? 0 : 200, whiteSpace: 'normal', textTransform: 'none' }}>
                      <Box sx={{ display: 'flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'flex-start' : 'center', gap: phone ? 0.5 : 1.5 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: avatarBg(c.name), fontSize: '0.78rem', fontWeight: 700 }}>
                          {c.name.split(' ').map((n) => n[0]).join('').slice(0,2)}
                        </Avatar>
                        <Box>
                          <Typography sx={{ fontWeight: 700, fontSize: '0.88rem' }}>{c.name}</Typography>
                          <Typography variant="caption" color="text.secondary">{c.exp} yrs</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map(({ label, fn }) => (
                  <Fragment key={label}>
                    {phone && (
                      <TableRow>
                        <TableCell colSpan={picked.length} sx={{ bgcolor: '#F8FAFC', color: '#64748B', fontSize: '0.72rem !important', fontWeight: 700, py: '5px !important' }}>{label}</TableCell>
                      </TableRow>
                    )}
                    <TableRow sx={{ '&:hover': { bgcolor: '#F8FAFC' } }}>
                      {!phone && <TableCell sx={{ fontWeight: 600, color: '#475569', fontSize: '0.82rem', verticalAlign: 'top', py: 1.5 }}>{label}</TableCell>}
                      {picked.map((c) => (
                        <TableCell key={c.id} sx={{ verticalAlign: 'top', py: 1.5, overflowWrap: 'anywhere' }}>{fn(c)}</TableCell>
                      ))}
                    </TableRow>
                  </Fragment>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Card>
      )}
    </>
  );
}
