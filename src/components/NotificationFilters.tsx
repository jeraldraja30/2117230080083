import { Box, Button, MenuItem, Stack, TextField } from '@mui/material';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';

import { NotificationType } from '@/types/notifications';

interface NotificationFiltersProps {
  studentId: string;
  notificationType: NotificationType | 'all';
  onStudentIdChange: (value: string) => void;
  onTypeChange: (value: NotificationType | 'all') => void;
  onMarkAllRead: () => void;
}

export function NotificationFilters({
  studentId,
  notificationType,
  onStudentIdChange,
  onTypeChange,
  onMarkAllRead,
}: NotificationFiltersProps) {
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      gap={2}
      sx={{
        p: 2,
        borderRadius: 3,
        background: 'rgba(255, 255, 255, 0.75)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(148, 163, 184, 0.2)',
      }}
    >
      <TextField
        label="Student ID"
        value={studentId}
        onChange={(event) => onStudentIdChange(event.target.value)}
        size="small"
        fullWidth
      />
      <TextField
        label="Notification Type"
        value={notificationType}
        onChange={(event) => onTypeChange(event.target.value as NotificationType | 'all')}
        size="small"
        select
        fullWidth
      >
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="event">Event</MenuItem>
        <MenuItem value="result">Result</MenuItem>
        <MenuItem value="placement">Placement</MenuItem>
      </TextField>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          variant="contained"
          startIcon={<FilterAltOutlinedIcon />}
          onClick={onMarkAllRead}
          sx={{ whiteSpace: 'nowrap' }}
        >
          Mark all read
        </Button>
      </Box>
    </Stack>
  );
}
