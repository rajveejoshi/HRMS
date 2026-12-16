import {
  Box, Card, CardContent, Chip, Typography,
  Table, TableHead, TableRow, TableCell, TableBody, useMediaQuery,
} from '@mui/material';
import InboxIcon from '@mui/icons-material/InboxOutlined';
import ChevronIcon from '@mui/icons-material/ChevronRight';

/* ── Status chip ─────────────────────────────────────────────────────────── */
const chipDef = {
  PRESENT:        { color: '#059669', bg: '#D1FAE5' },
  COMPLETED:      { color: '#059669', bg: '#D1FAE5' },
  WORKING:        { color: '#4F46E5', bg: '#EEF2FF' },
  ON_BREAK:       { color: '#D97706', bg: '#FEF3C7' },
  LATE:           { color: '#D97706', bg: '#FEF3C7' },
  HALF_DAY:       { color: '#7C3AED', bg: '#F5F3FF' },
  ON_LEAVE:       { color: '#0891B2', bg: '#CFFAFE' },
  MISSING_PUNCH:  { color: '#DC2626', bg: '#FEE2E2' },
  ABSENT:         { color: '#DC2626', bg: '#FEE2E2' },
  NOT_STARTED:    { color: '#64748B', bg: '#F1F5F9' },
  Approved:       { color: '#059669', bg: '#D1FAE5' },
  Rejected:       { color: '#DC2626', bg: '#FEE2E2' },
  Pending:        { color: '#D97706', bg: '#FEF3C7' },
  'Under Review': { color: '#4F46E5', bg: '#EEF2FF' },
  Draft:          { color: '#64748B', bg: '#F1F5F9' },
  Cancelled:      { color: '#64748B', bg: '#F1F5F9' },
  published:      { color: '#059669', bg: '#D1FAE5' },
  draft:          { color: '#64748B', bg: '#F1F5F9' },
  paused:         { color: '#D97706', bg: '#FEF3C7' },
  closed:         { color: '#DC2626', bg: '#FEE2E2' },
  Shortlisted:    { color: '#059669', bg: '#D1FAE5' },
  Selected:       { color: '#059669', bg: '#D1FAE5' },
  Interview:      { color: '#4F46E5', bg: '#EEF2FF' },
  Evaluation:     { color: '#7C3AED', bg: '#F5F3FF' },
  Screening:      { color: '#64748B', bg: '#F1F5F9' },
  Applied:        { color: '#64748B', bg: '#F1F5F9' },
  'On Hold':      { color: '#D97706', bg: '#FEF3C7' },
  Scheduled:      { color: '#4F46E5', bg: '#EEF2FF' },
  Done:           { color: '#059669', bg: '#D1FAE5' },
  Cancelled_iv:   { color: '#DC2626', bg: '#FEE2E2' },
  Active:         { color: '#059669', bg: '#D1FAE5' },
  Inactive:       { color: '#64748B', bg: '#F1F5F9' },
  'On Leave':     { color: '#0891B2', bg: '#CFFAFE' },
};

export const StatusChip = ({ s }) => {
  const def = chipDef[s] || { color: '#64748B', bg: '#F1F5F9' };
  return (
    <Chip
      size="small"
      label={String(s).replace(/_/g, ' ')}
      sx={{
        bgcolor: def.bg, color: def.color,
        fontWeight: 700, fontSize: '0.68rem',
        border: 'none', borderRadius: '6px !important',
        '& .MuiChip-label': { px: 1 },
      }}
    />
  );
};

/* ── Page header ─────────────────────────────────────────────────────────── */
export const PageHeader = ({ title, sub, action }) => (
  <Box sx={{ mb: { xs: 2, md: 3 }, pt: { xs: 1, md: 0.5 } }}>
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography sx={{
          fontWeight: 900, color: '#0F172A',
          fontSize: { xs: '1.2rem', sm: '1.35rem' },
          letterSpacing: '-0.025em', lineHeight: 1.2,
        }}>
          {title}
        </Typography>
        {sub && (
          <Typography sx={{ mt: 0.3, fontSize: '0.78rem', color: '#64748B', fontWeight: 500 }}>
            {sub}
          </Typography>
        )}
      </Box>
      {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
    </Box>
  </Box>
);

/* ── Stat card ───────────────────────────────────────────────────────────── */
const ACCENTS = ['#6366F1','#10B981','#F59E0B','#8B5CF6','#EF4444','#06B6D4'];
const GRADS = [
  'linear-gradient(135deg,#4F46E5,#6366F1)',
  'linear-gradient(135deg,#059669,#10B981)',
  'linear-gradient(135deg,#D97706,#F59E0B)',
  'linear-gradient(135deg,#7C3AED,#8B5CF6)',
  'linear-gradient(135deg,#DC2626,#EF4444)',
  'linear-gradient(135deg,#0891B2,#06B6D4)',
];

export const Stat = ({ label, value, hint, icon: Icon, accent, idx = 0 }) => {
  const color = accent || ACCENTS[idx % ACCENTS.length];
  const grad  = GRADS[idx % GRADS.length];
  return (
    <Card sx={{ position: 'relative', overflow: 'hidden' }}>
      {/* Gradient top bar */}
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: grad }} />
      {/* Subtle bg tint */}
      <Box sx={{ position: 'absolute', bottom: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `${color}08` }} />
      <CardContent sx={{ pt: '16px !important', pb: '14px !important', px: { xs: '14px !important', sm: '18px !important' } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1 }}>
          <Typography sx={{
            fontSize: { xs: '0.67rem', sm: '0.72rem' }, fontWeight: 700, color: '#64748B',
            lineHeight: 1.35, flex: 1, pr: 0.5, letterSpacing: '0.01em',
          }}>
            {label}
          </Typography>
          {Icon && (
            <Box sx={{
              width: { xs: 28, sm: 34 }, height: { xs: 28, sm: 34 }, borderRadius: '10px',
              background: grad,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, boxShadow: `0 4px 12px ${color}40`,
            }}>
              <Icon sx={{ fontSize: { xs: 14, sm: 17 }, color: '#fff' }} />
            </Box>
          )}
        </Box>
        <Typography sx={{
          fontWeight: 900, color: '#0F172A', lineHeight: 1,
          fontSize: { xs: '1.5rem', sm: '2rem' },
          letterSpacing: '-0.03em',
        }}>
          {value}
        </Typography>
        {hint && (
          <Typography sx={{ mt: 0.5, display: 'block', fontSize: '0.65rem', color: '#94A3B8', fontWeight: 500 }}>
            {hint}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

/* ── Data table ──────────────────────────────────────────────────────────── */
/* On phones, tables with more than 3 columns become a list of records. Column hints:
     primary – record heading (default: first column)
     badge   – shown top-right (default: the "Status" column)
     wide    – value takes the full width
     actions – footer buttons (default: columns headed "" or "Actions")
     when    – (row) => bool, hides a field or footer that would be empty */
const Empty = () => (
  <Box sx={{ py: 6, textAlign: 'center' }}>
    <InboxIcon sx={{ fontSize: 44, color: '#CBD5E1', display: 'block', mx: 'auto', mb: 1.5 }} />
    <Typography sx={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 500 }}>No records found</Typography>
  </Box>
);

function RecordList({ cols, rows, onRow }) {
  const cell = (c, row) => (c.r ? c.r(row) : row[c.k]);
  const primary = cols.find((c) => c.primary) || cols[0];
  const badge   = cols.find((c) => c.badge) || cols.find((c) => c.h === 'Status');
  const isAct   = (c) => c.actions || c.h === '' || c.h === 'Actions';
  const actions = cols.filter(isAct);
  const fields  = cols.filter((c) => c !== primary && c !== badge && !isAct(c))
    .sort((a, b) => !!a.wide - !!b.wide); // short values share a row, wide ones follow
  const short   = fields.filter((c) => !c.wide).length;

  if (!rows.length) return <Card><Empty /></Card>;
  return (
    <Card>
      {rows.map((row, i) => {
        const acts = actions.filter((c) => !c.when || c.when(row));
        return (
          <Box key={row.id ?? i} onClick={() => onRow?.(row)} sx={{
            p: 1.75, borderTop: i ? '1px solid #E8EDF5' : 0,
            cursor: onRow ? 'pointer' : 'default',
            '&:active': onRow ? { bgcolor: '#F8FAFF' } : {},
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
              <Box sx={{ minWidth: 0, flex: 1, fontSize: '0.92rem', fontWeight: 700, color: '#0F172A', overflowWrap: 'anywhere' }}>{cell(primary, row)}</Box>
              {badge && <Box sx={{ flexShrink: 0, fontSize: '0.8rem', fontWeight: 600, color: '#475569' }}>{cell(badge, row)}</Box>}
              {onRow && <ChevronIcon sx={{ fontSize: 18, color: '#94A3B8', flexShrink: 0 }} />}
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: short === 2 || short === 4 ? '1fr 1fr' : 'repeat(3,minmax(0,1fr))', gap: '10px 12px', mt: 1.25 }}>
              {fields.filter((c) => !c.when || c.when(row)).map((c) => (
                <Box key={c.h} sx={{ minWidth: 0, gridColumn: c.wide ? '1 / -1' : 'auto' }}>
                  <Typography sx={{ fontSize: '0.7rem', color: '#64748B', lineHeight: 1.4 }}>{c.h}</Typography>
                  <Box sx={{ fontSize: '0.84rem', color: '#1E293B', fontWeight: 500, overflowWrap: 'anywhere' }}>{cell(c, row)}</Box>
                </Box>
              ))}
            </Box>
            {acts.map((c) => <Box key={c.h} sx={{ mt: 1.5 }}>{cell(c, row)}</Box>)}
          </Box>
        );
      })}
    </Card>
  );
}

export const DataTable = ({ cols, rows, onRow }) => {
  const phone = useMediaQuery('(max-width:700px)');
  if (phone && cols.length > 3) return <RecordList cols={cols} rows={rows} onRow={onRow} />;
  return (
    <Card>
      <Box sx={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <Table size="small" sx={phone ? { '& th': { whiteSpace: 'normal' } } : undefined}>
          <TableHead>
            <TableRow>
              {cols.map((c) => <TableCell key={c.h}>{c.h}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={cols.length} sx={{ border: 0 }}><Empty /></TableCell>
              </TableRow>
            ) : rows.map((row, i) => (
              <TableRow
                key={row.id ?? i}
                hover={!!onRow}
                onClick={() => onRow?.(row)}
                sx={{
                  cursor: onRow ? 'pointer' : 'default',
                  transition: 'background .12s',
                  '&:hover td': onRow ? { bgcolor: '#F8FAFF !important' } : {},
                }}
              >
                {cols.map((c) => (
                  <TableCell key={c.h}>{c.r ? c.r(row) : row[c.k]}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Card>
  );
};

/* ── Section label ───────────────────────────────────────────────────────── */
export const SectionLabel = ({ children }) => (
  <Typography sx={{
    mb: 1.5, mt: 0.5,
    fontSize: '0.65rem', fontWeight: 800,
    color: '#94A3B8', letterSpacing: '0.1em',
    textTransform: 'uppercase',
  }}>
    {children}
  </Typography>
);
