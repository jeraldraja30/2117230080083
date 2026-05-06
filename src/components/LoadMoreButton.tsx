import { Button } from '@mui/material';

interface LoadMoreButtonProps {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
}

export function LoadMoreButton({ onClick, disabled, loading }: LoadMoreButtonProps) {
  return (
    <Button variant="contained" onClick={onClick} disabled={disabled || loading}>
      {loading ? 'Loading...' : 'Load more'}
    </Button>
  );
}
