import { Box, Typography } from '@mui/material';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';

export function NotificationEmptyState() {
  return (
    <Box
      sx={{
        p: 4,
        textAlign: 'center',
        borderRadius: 4,
        border: '1px dashed rgba(148, 163, 184, 0.4)',
        background: 'rgba(255, 255, 255, 0.6)',
      }}
    >
      <InboxOutlinedIcon sx={{ fontSize: 40, color: '#94A3B8', mb: 1 }} />
      <Typography variant="h6" sx={{ mb: 1 }}>
        No notifications yet
      </Typography>
      <Typography variant="body2" color="text.secondary">
        You are all caught up. New alerts will appear here in real-time.
      </Typography>
    </Box>
  );
}
