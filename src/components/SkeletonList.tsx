import { Skeleton, Stack } from '@mui/material';

export function SkeletonList() {
  return (
    <Stack gap={2}>
      {[1, 2, 3, 4].map((item) => (
        <Skeleton key={item} variant="rounded" height={140} />
      ))}
    </Stack>
  );
}
