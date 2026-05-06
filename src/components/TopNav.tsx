import Link from 'next/link';
import { Box, Button, Stack, Typography } from '@mui/material';

export function TopNav() {
  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        backdropFilter: 'blur(12px)',
        background: 'rgba(246, 244, 240, 0.8)',
        borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
        px: { xs: 2, md: 6 },
        py: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        Affordmed Campus Notifications
      </Typography>
      <Stack direction="row" spacing={1}>
        <Button component={Link} href="/notifications" variant="outlined">
          Notifications
        </Button>
        <Button component={Link} href="/priority" variant="contained">
          Priority Inbox
        </Button>
      </Stack>
    </Box>
  );
}
