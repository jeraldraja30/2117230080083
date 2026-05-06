import { Box } from '@mui/material';

export function SectionShell({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        maxWidth: 1200,
        mx: 'auto',
        px: { xs: 2, md: 6 },
        py: { xs: 4, md: 6 },
      }}
    >
      {children}
    </Box>
  );
}
