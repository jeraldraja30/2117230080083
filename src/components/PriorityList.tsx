import { Grid, Skeleton, Stack, Typography } from '@mui/material';

import { NotificationItem } from '@/types/notifications';
import { NotificationCard } from './NotificationCard';

interface PriorityListProps {
  loading: boolean;
  notifications: NotificationItem[];
  onMarkRead: (id: number) => void;
}

export function PriorityList({ loading, notifications, onMarkRead }: PriorityListProps) {
  if (loading) {
    return (
      <Stack gap={2}>
        {[1, 2, 3].map((item) => (
          <Skeleton key={item} variant="rounded" height={140} />
        ))}
      </Stack>
    );
  }

  if (notifications.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary">
        No priority notifications yet.
      </Typography>
    );
  }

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
