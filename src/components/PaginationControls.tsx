import { Pagination, Stack, Typography } from '@mui/material';

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function PaginationControls({ page, totalPages, onChange }: PaginationControlsProps) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" justifyContent="space-between" gap={2}>
      <Typography variant="body2" color="text.secondary">
        Page {page} of {totalPages}
      </Typography>
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, value) => onChange(value)}
        color="primary"
        shape="rounded"
      />
    </Stack>
  );
}
