import { Grid } from '@mui/material';

import { NotificationItem } from '@/types/notifications';
import { NotificationCard } from './NotificationCard';

interface NotificationGridProps {
  notifications: NotificationItem[];
  onMarkRead: (id: number) => void;
}

export function NotificationGrid({ notifications, onMarkRead }: NotificationGridProps) {
  return (
    <Grid container spacing={3}>
      {notifications.map((notification) => (
        <Grid item xs={12} md={6} key={notification.id}>
          <NotificationCard notification={notification} onMarkRead={onMarkRead} />
        </Grid>
      ))}
    </Grid>
  );
}
