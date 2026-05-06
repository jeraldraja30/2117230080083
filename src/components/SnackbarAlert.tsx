import { Alert, Snackbar } from '@mui/material';

interface SnackbarAlertProps {
  message: string;
  open: boolean;
  onClose: () => void;
  severity?: 'success' | 'info' | 'warning' | 'error';
}

export function SnackbarAlert({ message, open, onClose, severity = 'info' }: SnackbarAlertProps) {
  return (
    <Snackbar open={open} autoHideDuration={4000} onClose={onClose}>
      <Alert onClose={onClose} severity={severity} variant="filled">
        {message}
      </Alert>
    </Snackbar>
  );
}
