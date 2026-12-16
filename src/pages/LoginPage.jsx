import { useState } from 'react';
import {
  Box, Button, Card, CardContent, Chip, Divider,
  IconButton, InputAdornment, MenuItem, Tab, Tabs,
  TextField, Typography,
} from '@mui/material';
import CheckCircleIcon   from '@mui/icons-material/CheckCircleOutlined';
import AutoAwesomeIcon   from '@mui/icons-material/AutoAwesomeOutlined';
import VisibilityIcon    from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOffOutlined';
import PersonIcon        from '@mui/icons-material/PersonOutlined';
import EmailIcon         from '@mui/icons-material/EmailOutlined';
import LockIcon          from '@mui/icons-material/LockOutlined';
import BadgeIcon         from '@mui/icons-material/BadgeOutlined';
import { ROLES, useAuth } from '../auth';

const features = [
  'Attendance & leave management',
  'Role-based access control',
  'AI-powered recruitment pipeline',
  'Multi-interviewer feedback & insights',
  'Reports, exports & audit trail',
];

const roleDesc = {
  Employee:     'View attendance, apply for leave, track balances.',
  Manager:      'Approve team requests, view team calendar.',
  'HR Admin':   'Manage employees, policies, reports.',
  Recruiter:    'Run the full hiring pipeline with AI.',
  Interviewer:  'Conduct interviews and submit feedback.',
  'Super Admin':'Full access across both modules.',
};

const roleColor = {
  Employee:'#6366F1', Manager:'#8B5CF6', 'HR Admin':'#10B981',
  Recruiter:'#F59E0B', Interviewer:'#06B6D4', 'Super Admin':'#EF4444',
};

const roleGrad = {
  Employee:'linear-gradient(135deg,#4F46E5,#6366F1)',
  Manager:'linear-gradient(135deg,#7C3AED,#8B5CF6)',
  'HR Admin':'linear-gradient(135deg,#059669,#10B981)',
  Recruiter:'linear-gradient(135deg,#D97706,#F59E0B)',
  Interviewer:'linear-gradient(135deg,#0891B2,#06B6D4)',
  'Super Admin':'linear-gradient(135deg,#DC2626,#EF4444)',
};

/* ── Logo mark ── */
function Logo({ size = 38 }) {
  return (
    <Box sx={{
      width: size, height: size, borderRadius: `${size * 0.28}px`,
      background: 'linear-gradient(135deg,#4F46E5,#8B5CF6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 4px 14px rgba(99,102,241,.4)', flexShrink: 0,
    }}>
      <Typography sx={{ fontWeight: 900, fontSize: size * 0.47, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1 }}>H</Typography>
    </Box>
  );
}

/* ── Login tab ── */
function LoginForm({ r, setR, color }) {
  const { setRole } = useAuth();
  const [showPw, setShowPw] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        select fullWidth label="Role" value={r}
        onChange={(e) => setR(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <BadgeIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
            </InputAdornment>
          ),
        }}
      >
        {ROLES.map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}
      </TextField>

      <TextField
        fullWidth label="Email" type="email"
        defaultValue="demo@hrsuite.app"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <EmailIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth label="Password" type={showPw ? 'text' : 'password'}
        defaultValue="••••••••"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LockIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => setShowPw((v) => !v)} edge="end">
                {showPw
                  ? <VisibilityOffIcon sx={{ fontSize: 18 }} />
                  : <VisibilityIcon sx={{ fontSize: 18 }} />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {/* Role description pill */}
      <Box sx={{
        p: 1.5, borderRadius: '12px',
        background: `${color}0D`, border: `1px solid ${color}22`,
        transition: 'all .2s',
      }}>
        <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color, mb: 0.3 }}>{r}</Typography>
        <Typography sx={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>{roleDesc[r]}</Typography>
      </Box>

      <Button
        variant="contained" fullWidth size="large"
        onClick={() => setRole(r)}
        sx={{
          py: 1.3, borderRadius: '12px', whiteSpace: 'nowrap',
          background: roleGrad[r] || 'linear-gradient(135deg,#4F46E5,#6366F1)',
          boxShadow: `0 4px 14px ${color}55`,
          fontSize: '0.9rem', fontWeight: 700,
          '&:hover': { filter: 'brightness(1.08)', transform: 'translateY(-1px)', boxShadow: `0 6px 20px ${color}66` },
          transition: 'all .2s',
        }}
      >
        Sign in →
      </Button>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Divider sx={{ flex: 1 }} />
        <Typography sx={{ fontSize: '0.72rem', color: '#CBD5E1', fontWeight: 500 }}>quick select</Typography>
        <Divider sx={{ flex: 1 }} />
      </Box>

      {/* Role chips */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, justifyContent: 'center' }}>
        {ROLES.map((x) => (
          <Chip
            key={x} label={x} size="small" onClick={() => setR(x)}
            sx={{
              cursor: 'pointer', fontSize: '0.68rem', fontWeight: 700,
              transition: 'all .15s',
              bgcolor: r === x ? `${roleColor[x]}15` : '#F8FAFF',
              color: r === x ? roleColor[x] : '#64748B',
              border: `1px solid ${r === x ? `${roleColor[x]}35` : '#E8EDFB'}`,
              '&:hover': { bgcolor: `${roleColor[x]}12`, color: roleColor[x] },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

/* ── Register tab ── */
function RegisterForm({ r, setR, color }) {
  const { setRole } = useAuth();
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const valid = form.name && form.email && form.password && form.password === form.confirm;

  const f = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        fullWidth label="Full name" value={form.name} onChange={f('name')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <PersonIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth label="Work email" type="email" value={form.email} onChange={f('email')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <EmailIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        select fullWidth label="Role" value={r} onChange={(e) => setR(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <BadgeIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
            </InputAdornment>
          ),
        }}
      >
        {ROLES.map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}
      </TextField>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 2, sm: 1.5 } }}>
        <TextField
          label="Password" type={showPw ? 'text' : 'password'}
          value={form.password} onChange={f('password')}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => setShowPw((v) => !v)} edge="end">
                  {showPw ? <VisibilityOffIcon sx={{ fontSize: 16 }} /> : <VisibilityIcon sx={{ fontSize: 16 }} />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Confirm" type={showPw ? 'text' : 'password'}
          value={form.confirm} onChange={f('confirm')}
          error={!!form.confirm && form.password !== form.confirm}
          helperText={form.confirm && form.password !== form.confirm ? "Doesn't match" : ''}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Button
        variant="contained" fullWidth size="large"
        disabled={!valid}
        onClick={() => setRole(r)}
        sx={{
          py: 1.3, borderRadius: '12px', whiteSpace: 'nowrap',
          background: valid ? (roleGrad[r] || 'linear-gradient(135deg,#4F46E5,#6366F1)') : undefined,
          boxShadow: valid ? `0 4px 14px ${color}55` : 'none',
          fontSize: '0.9rem', fontWeight: 700,
          '&:hover': { filter: 'brightness(1.08)', transform: 'translateY(-1px)' },
          transition: 'all .2s',
        }}
      >
        Create account →
      </Button>

      <Typography sx={{ fontSize: '0.72rem', color: '#94A3B8', textAlign: 'center', lineHeight: 1.6 }}>
        This is a demo — no data is stored. Registration signs you in directly.
      </Typography>
    </Box>
  );
}

/* ── Main ── */
export default function LoginPage() {
  const [r, setR] = useState('Employee');
  const [tab, setTab] = useState(0);
  const color = roleColor[r] || '#6366F1';

  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', bgcolor: '#F1F5F9' }}>

      {/* ── Left branding panel (desktop only) ── */}
      <Box sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column', justifyContent: 'center',
        width: 460, flexShrink: 0, p: 6,
        background: 'linear-gradient(145deg,#0F172A 0%,#1E1B4B 40%,#4F46E5 80%,#6366F1 100%)',
        color: '#fff', position: 'relative', overflow: 'hidden',
      }}>
        <Box sx={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(99,102,241,.25),transparent 70%)', top: -100, right: -100 }} />
        <Box sx={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(139,92,246,.2),transparent 70%)', bottom: 0, left: -80 }} />
        <Box sx={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(16,185,129,.15),transparent 70%)', bottom: 120, right: 40 }} />

        <Box sx={{ position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 5 }}>
            <Box sx={{
              width: 46, height: 46, borderRadius: '14px',
              background: 'rgba(255,255,255,.15)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(0,0,0,.2)',
            }}>
              <Typography sx={{ fontWeight: 900, fontSize: 22, color: '#fff', letterSpacing: '-0.03em' }}>H</Typography>
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 900, fontSize: '1.3rem', lineHeight: 1.1, letterSpacing: '-0.03em' }}>HR Suite</Typography>
              <Typography sx={{ fontSize: '0.72rem', opacity: 0.6, letterSpacing: '0.04em' }}>Workforce Platform</Typography>
            </Box>
          </Box>

          <Typography sx={{ fontWeight: 900, fontSize: '1.9rem', mb: 1.5, lineHeight: 1.15, letterSpacing: '-0.03em' }}>
            One platform for your entire workforce
          </Typography>
          <Typography sx={{ opacity: 0.7, mb: 4, lineHeight: 1.7, fontSize: '0.93rem' }}>
            From daily attendance to AI-powered hiring — everything your team needs in one place.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {features.map((f) => (
              <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{
                  width: 22, height: 22, borderRadius: '6px',
                  background: 'rgba(255,255,255,.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <CheckCircleIcon sx={{ fontSize: 13, color: '#A5B4FC' }} />
                </Box>
                <Typography sx={{ fontSize: '0.87rem', opacity: 0.88 }}>{f}</Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ mt: 5, p: 2.5, borderRadius: '14px', background: 'rgba(255,255,255,.07)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.1)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
              <AutoAwesomeIcon sx={{ fontSize: 14, color: '#A5B4FC' }} />
              <Typography sx={{ fontSize: '0.7rem', opacity: 0.55, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Demo note</Typography>
            </Box>
            <Typography sx={{ fontSize: '0.85rem', opacity: 0.8, lineHeight: 1.6 }}>All data is static and resets on page refresh. No information is stored externally.</Typography>
          </Box>
        </Box>
      </Box>

      {/* ── Right form panel ── */}
      <Box sx={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        p: { xs: 2, sm: 3, md: 4 },
        minHeight: { xs: '100dvh', md: 'auto' },
      }}>
        <Box sx={{ width: '100%', maxWidth: 400 }}>

          {/* Mobile logo */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1.5, mb: 3 }}>
            <Logo size={38} />
            <Box>
              <Typography sx={{ fontWeight: 900, fontSize: '1.1rem', color: '#0F172A', letterSpacing: '-0.025em' }}>HR Suite</Typography>
              <Typography sx={{ fontSize: '0.63rem', color: '#94A3B8' }}>Workforce Platform</Typography>
            </Box>
          </Box>

          {/* Heading */}
          <Typography sx={{ fontWeight: 900, color: '#0F172A', mb: 0.4, fontSize: { xs: '1.35rem', sm: '1.5rem' }, letterSpacing: '-0.03em' }}>
            {tab === 0 ? 'Welcome back 👋' : 'Create account ✨'}
          </Typography>
          <Typography sx={{ fontSize: '0.82rem', color: '#94A3B8', mb: 2.5, fontWeight: 500 }}>
            {tab === 0 ? 'Select your role and sign in to continue.' : 'Fill in your details to get started.'}
          </Typography>

          <Card sx={{ border: '1px solid #E8EDFB', boxShadow: '0 4px 24px rgba(99,102,241,.08)', borderRadius: '16px' }}>
            {/* Tabs */}
            <Box sx={{ borderBottom: '1px solid #F1F5F9' }}>
              <Tabs
                value={tab} onChange={(_, v) => setTab(v)}
                sx={{
                  px: 2, minHeight: 44,
                  '& .MuiTab-root': { minHeight: 44, fontSize: '0.82rem', fontWeight: 700, textTransform: 'none' },
                  '& .MuiTabs-indicator': { background: 'linear-gradient(90deg,#4F46E5,#8B5CF6)', height: 2, borderRadius: 99 },
                }}
              >
                <Tab label="Sign in" />
                <Tab label="Register" />
              </Tabs>
            </Box>

            <CardContent sx={{ p: { xs: '20px !important', sm: '24px !important' } }}>
              {tab === 0
                ? <LoginForm r={r} setR={setR} color={color} />
                : <RegisterForm r={r} setR={setR} color={color} />}
            </CardContent>
          </Card>

          <Typography sx={{ mt: 2, textAlign: 'center', fontSize: '0.72rem', color: '#CBD5E1' }}>
            {tab === 0 ? "Don't have an account? " : 'Already have an account? '}
            <Box
              component="span"
              onClick={() => setTab(tab === 0 ? 1 : 0)}
              sx={{ color: '#6366F1', fontWeight: 700, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
            >
              {tab === 0 ? 'Register' : 'Sign in'}
            </Box>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
