import { Box, Button, Divider, Drawer, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { useStore } from '../store';

export default function NotificationsPanel({ open, onClose }) {
  const { notifications, markRead, markAllRead } = useStore();
  const unread = notifications.filter((n) => !n.read);
  const read = notifications.filter((n) => n.read);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}
      PaperProps={{ sx: { width: { xs: '100%', sm: 380 }, display: 'flex', flexDirection: 'column' } }}>

      {/* Header */}
      <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: '1rem' }}>Notifications</Typography>
          {unread.length > 0 && <Typography variant="caption" color="text.secondary">{unread.length} unread</Typography>}
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {unread.length > 0 && <Button size="small" onClick={markAllRead} sx={{ fontSize: '0.75rem' }}>Mark all read</Button>}
          <IconButton size="small" onClick={onClose}><CloseIcon sx={{ fontSize: 18 }} /></IconButton>
        </Box>
      </Box>

      <Box sx={{ flex: 1, overflowY: 'auto' }}>
        {notifications.length === 0 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 200, gap: 1 }}>
            <NotificationsNoneIcon sx={{ fontSize: 40, color: '#CBD5E1' }} />
            <Typography variant="body2" color="text.secondary">No notifications</Typography>
          </Box>
        )}

        {unread.length > 0 && (
          <Box sx={{ px: 2, pt: 2 }}>
            <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8', letterSpacing: '0.07em', textTransform: 'uppercase', mb: 1 }}>New</Typography>
            {unread.map((n) => (
              <Box key={n.id} onClick={() => markRead(n.id)}
                sx={{ display: 'flex', gap: 1.5, p: 1.5, mb: 1, borderRadius: 2, bgcolor: '#EFF6FF', cursor: 'pointer', '&:hover': { bgcolor: '#DBEAFE' }, transition: 'background .15s' }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#2563EB', mt: 0.6, flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 500, color: '#1A2B4A', lineHeight: 1.4 }}>{n.text}</Typography>
                  <Typography variant="caption" color="text.secondary">{n.at}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {read.length > 0 && (
          <Box sx={{ px: 2, pt: unread.length ? 1 : 2, pb: 2 }}>
            {unread.length > 0 && <Divider sx={{ mb: 1.5 }} />}
            <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8', letterSpacing: '0.07em', textTransform: 'uppercase', mb: 1 }}>Earlier</Typography>
            {read.map((n) => (
              <Box key={n.id} sx={{ display: 'flex', gap: 1.5, p: 1.5, mb: 1, borderRadius: 2, bgcolor: '#F8FAFC' }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#CBD5E1', mt: 0.6, flexShrink: 0 }} />
                <Box>
                  <Typography sx={{ fontSize: '0.85rem', color: '#64748B', lineHeight: 1.4 }}>{n.text}</Typography>
                  <Typography variant="caption" color="text.secondary">{n.at}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
