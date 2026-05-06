import { Box, Typography } from '@mui/material';

export function PriorityHero() {
  return (
    <Box
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: 4,
        background: 'linear-gradient(135deg, rgba(11, 114, 133, 0.18), rgba(245, 159, 0, 0.16))',
        border: '1px solid rgba(148, 163, 184, 0.2)',
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        Priority Inbox
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Placement alerts surface first, followed by results and events. Scores decay with time to keep the list fresh.
      </Typography>
    </Box>
  );
}
