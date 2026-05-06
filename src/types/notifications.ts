export type NotificationType = 'event' | 'result' | 'placement';

export interface NotificationItem {
  id: number;
  student_id: string;
  title: string;
  message: string;
  notification_type: NotificationType;
  is_read: boolean;
  created_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
