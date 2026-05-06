import { Card, CardContent, Chip, Stack, Typography, Button } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

import { NotificationItem } from '@/types/notifications';

const typeColors: Record<string, 'default' | 'primary' | 'secondary' | 'success'> = {
  event: 'primary',
  result: 'secondary',
  placement: 'success',
};

interface NotificationCardProps {
  notification: NotificationItem;
  onMarkRead: (id: number) => void;
}

export function NotificationCard({ notification, onMarkRead }: NotificationCardProps) {
  return (
    <Card
      sx={{
        border: notification.is_read ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(11, 114, 133, 0.35)',
        background: notification.is_read ? '#ffffff' : 'rgba(11, 114, 133, 0.04)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 16px 30px rgba(15, 23, 42, 0.08)',
        },
      }}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={2}>
          <Stack gap={1}>
            <Stack direction="row" alignItems="center" gap={1}>
              <Chip
                label={notification.notification_type.toUpperCase()}
                color={typeColors[notification.notification_type] || 'default'}
                size="small"
              />
              {!notification.is_read && (
                <Chip label="Unread" size="small" sx={{ backgroundColor: '#F59F00', color: '#1E293B' }} />
              )}
            </Stack>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {notification.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {notification.message}
            </Typography>
            <Stack direction="row" alignItems="center" gap={1} sx={{ mt: 1 }}>
              <AccessTimeIcon fontSize="small" sx={{ color: '#64748b' }} />
              <Typography variant="caption" color="text.secondary">
                {new Date(notification.created_at).toLocaleString()}
              </Typography>
            </Stack>
          </Stack>
          <Button
            variant="outlined"
            size="small"
            disabled={notification.is_read}
            onClick={() => onMarkRead(notification.id)}
          >
            Mark read
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
