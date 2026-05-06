import { Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

interface RefreshButtonProps {
  onClick: () => void;
  loading?: boolean;
}

export function RefreshButton({ onClick, loading = false }: RefreshButtonProps) {
  return (
    <Button variant="outlined" startIcon={<RefreshIcon />} onClick={onClick} disabled={loading}>
      Refresh
    </Button>
  );
}
