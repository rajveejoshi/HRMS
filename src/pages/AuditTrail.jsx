import { useState } from 'react';
import { Box, Button, Chip, Typography } from '@mui/material';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useStore } from '../store';
import { PageHeader, DataTable } from '../components/ui';

const toCSV = (cols, rows) => `${cols.map((c) => c.h).join(',')}\n${rows.map((r) => cols.map((c) => c.k ? String(r[c.k] ?? '').replace(/,/g, ';') : '').join(',')).join('\n')}`;
const dl = (cols, rows) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([toCSV(cols, rows)], { type: 'text/csv' })); a.download = 'audit-trail.csv'; a.click(); };

const modStyle = { all: { bg: '#EFF6FF', color: '#2563EB' }, HRMS: { bg: '#ECFDF5', color: '#059669' }, Recruit: { bg: '#F5F3FF', color: '#7C3AED' } };

const cols = [
  { h: 'Module', badge: true, r: (r) => <Box sx={{ px: 1.5, py: 0.25, borderRadius: 99, display: 'inline-block', bgcolor: r.module === 'HRMS' ? '#ECFDF5' : '#F5F3FF' }}><Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: r.module === 'HRMS' ? '#059669' : '#7C3AED' }}>{r.module}</Typography></Box> },
  { h: 'User', k: 'who' },
  { h: 'Action', k: 'action', primary: true },
  { h: 'Record', k: 'record', wide: true },
  { h: 'Change', wide: true, r: (r) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
      <Typography sx={{ fontSize: '0.78rem', color: '#EF4444', fontWeight: 500 }}>{r.before}</Typography>
      <ArrowForwardIcon sx={{ fontSize: 12, color: '#94A3B8' }} />
      <Typography sx={{ fontSize: '0.78rem', color: '#059669', fontWeight: 500 }}>{r.after}</Typography>
    </Box>
  )},
  { h: 'When', k: 'at' },
];

export default function AuditTrail() {
  const { auditTrail } = useStore();
  const [mod, setMod] = useState('all');
  const rows = auditTrail.filter((a) => mod === 'all' || a.module === mod);

  return (
    <>
      <PageHeader title="Global audit trail" sub="Every important change across both modules"
        action={<Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => dl(cols, rows)}>Export CSV</Button>} />

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: { xs: 2, sm: 3 } }}>
        {['all', 'HRMS', 'Recruit'].map((m) => {
          const s = modStyle[m];
          const active = mod === m;
          return (
            <Chip key={m} label={m === 'all' ? 'All modules' : m} onClick={() => setMod(m)}
              sx={{ cursor: 'pointer', fontWeight: 700, bgcolor: active ? s.bg : '#F1F5F9', color: active ? s.color : '#64748B', border: active ? `1.5px solid ${s.color}40` : '1.5px solid transparent', transition: 'all .15s' }} />
          );
        })}
        <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto', alignSelf: 'center' }}>{rows.length} entries</Typography>
      </Box>

      <DataTable cols={cols} rows={rows} />
    </>
  );
}
