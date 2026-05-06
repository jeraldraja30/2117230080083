import { Box, Chip, Typography } from '@mui/material';
import BoltIcon from '@mui/icons-material/Bolt';

interface LiveBannerProps {
  connected: boolean;
}

export function LiveBanner({ connected }: LiveBannerProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: 2,
        borderRadius: 3,
        border: '1px solid rgba(148, 163, 184, 0.25)',
        background: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Chip
        icon={<BoltIcon />}
        label={connected ? 'Live updates enabled' : 'Live updates offline'}
        color={connected ? 'success' : 'default'}
        variant="outlined"
      />
      <Typography variant="body2" color="text.secondary">
        WebSocket channel keeps your inbox fresh.
      </Typography>
    </Box>
  );
}
