import { useState } from 'react';
import { Box, Button, Tab, Tabs, Typography } from '@mui/material';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';
import { monthlySummary, lateReport, attendance } from '../data/hrms';
import { useStore } from '../store';
import { PageHeader, DataTable, StatusChip } from '../components/ui';

const toCSV = (cols, rows) => {
  const h = cols.map((c) => c.h).join(',');
  const b = rows.map((r) => cols.map((c) => c.k ? String(r[c.k] ?? '') : '').join(',')).join('\n');
  return `${h}\n${b}`;
};
const dl = (cols, rows, name) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([toCSV(cols, rows)], { type: 'text/csv' }));
  a.download = `${name}.csv`; a.click();
};

export default function HrmsReports() {
  const { leaveBalances, myLeaves, auditTrail } = useStore();
  const [t, setT] = useState('Monthly summary');

  const tabs = {
    'Monthly summary': {
      cols: [{ h: 'Department', k: 'dept' }, { h: 'Present', k: 'present' }, { h: 'Absent', k: 'absent' }, { h: 'Late', k: 'late' }, { h: 'Half-day', k: 'half' }, { h: 'Leave', k: 'leave' }, { h: 'Hours', k: 'hours' }],
      rows: monthlySummary,
    },
    'Daily attendance': {
      cols: [{ h: 'Date', k: 'date' }, { h: 'Punch in', k: 'inT' }, { h: 'Punch out', k: 'outT' }, { h: 'Worked', k: 'hours' }, { h: 'Status', r: (r) => <StatusChip s={r.status} /> }],
      rows: attendance,
    },
    'Missing punch': {
      cols: [{ h: 'Date', k: 'date' }, { h: 'Punch in', k: 'inT' }, { h: 'Punch out', k: 'outT' }, { h: 'Status', r: (r) => <StatusChip s={r.status} /> }],
      rows: attendance.filter((a) => a.status === 'MISSING_PUNCH'),
    },
    'Leave requests': {
      cols: [{ h: 'Type', k: 'type' }, { h: 'From', k: 'from' }, { h: 'To', k: 'to' }, { h: 'Days', k: 'days' }, { h: 'Reason', k: 'reason', wide: true }, { h: 'Status', r: (r) => <StatusChip s={r.status} /> }],
      rows: myLeaves,
    },
    'Late arrivals': {
      cols: [{ h: 'Employee', k: 'emp' }, { h: 'Department', k: 'dept' }, { h: 'Times late', k: 'times' }, { h: 'Avg. late by', k: 'avg' }, { h: 'Last', k: 'last' }],
      rows: lateReport,
    },
    'Leave balances': {
      cols: [{ h: 'Leave type', k: 'type' }, { h: 'Credited', k: 'credited' }, { h: 'Used', k: 'used' }, { h: 'Pending', k: 'pending' }, { h: 'Available', r: (r) => <Typography sx={{ fontWeight: 700, color: '#059669' }}>{r.credited - r.used - r.pending}</Typography> }],
      rows: leaveBalances,
    },
    'Audit log': {
      cols: [{ h: 'User', k: 'who', wide: true }, { h: 'Action', k: 'action', primary: true }, { h: 'Record', k: 'record', wide: true }, { h: 'Before', k: 'before' }, { h: 'After', k: 'after' }, { h: 'When', k: 'at' }],
      rows: auditTrail.filter((a) => a.module === 'HRMS'),
    },
  };

  const cur = tabs[t];

  return (
    <>
      <PageHeader title="HR reports" sub="Organization-wide · December 2026"
        action={
          <Button variant="outlined" size="small" startIcon={<DownloadIcon />} onClick={() => dl(cur.cols, cur.rows, t)} sx={{ whiteSpace: 'nowrap' }}>
            Export CSV
          </Button>
        }
      />
      <Box sx={{ borderBottom: '1px solid #E2E8F0', mb: { xs: 2, sm: 3 } }}>
        <Tabs value={t} onChange={(_, v) => setT(v)} variant="scrollable" scrollButtons="auto">
          {Object.keys(tabs).map((k) => <Tab key={k} value={k} label={k} />)}
        </Tabs>
      </Box>
      <DataTable cols={cur.cols} rows={cur.rows} />
    </>
  );
}
