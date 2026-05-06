import { Grid, Paper, Stack, Typography } from '@mui/material';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import MarkunreadIcon from '@mui/icons-material/Markunread';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';

interface SummaryStatsProps {
  total: number;
  unread: number;
  latestType?: string;
}

export function SummaryStats({ total, unread, latestType }: SummaryStatsProps) {
  const items = [
    { label: 'Total alerts', value: total, icon: <NotificationsActiveIcon /> },
    { label: 'Unread', value: unread, icon: <MarkunreadIcon /> },
    { label: 'Latest type', value: latestType || 'N/A', icon: <DoneAllIcon /> },
  ];

  return (
    <Grid container spacing={2}>
      {items.map((item) => (
        <Grid item xs={12} md={4} key={item.label}>
          <Paper
            sx={{
              p: 2,
              borderRadius: 3,
              border: '1px solid rgba(148, 163, 184, 0.2)',
              background: 'rgba(255, 255, 255, 0.7)',
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              {item.icon}
              <div>
                <Typography variant="caption" color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {item.value}
                </Typography>
              </div>
            </Stack>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
