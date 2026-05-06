import { MenuItem, Stack, TextField } from '@mui/material';

interface PriorityControlsProps {
  topN: number;
  studentId: string;
  onTopNChange: (value: number) => void;
  onStudentIdChange: (value: string) => void;
}

export function PriorityControls({ topN, studentId, onTopNChange, onStudentIdChange }: PriorityControlsProps) {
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
        label="Top N"
        value={topN}
        onChange={(event) => onTopNChange(Number(event.target.value))}
        size="small"
        select
        fullWidth
      >
        {[5, 10, 15, 20].map((value) => (
          <MenuItem key={value} value={value}>
            {value}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );
}
