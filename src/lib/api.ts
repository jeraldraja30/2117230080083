import { NotificationItem, NotificationType, PaginatedResponse } from '@/types/notifications';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Request failed');
  }
  return (await response.json()) as T;
}

export async function getNotifications(params: {
  studentId: string;
  page: number;
  limit: number;
  notificationType?: NotificationType | 'all';
}): Promise<PaginatedResponse<NotificationItem>> {
  const search = new URLSearchParams({
    student_id: params.studentId,
    page: params.page.toString(),
    limit: params.limit.toString(),
  });

  if (params.notificationType && params.notificationType !== 'all') {
    search.set('notification_type', params.notificationType);
  }

  const response = await fetch(`${API_BASE_URL}/notifications/?${search.toString()}`);
  return handleResponse<PaginatedResponse<NotificationItem>>(response);
}

export async function markRead(notificationId: number, studentId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/notifications/${notificationId}/mark_read/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ student_id: studentId }),
  });
  await handleResponse(response);
}

export async function markAllRead(studentId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/notifications/mark_all_read/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ student_id: studentId }),
  });
  await handleResponse(response);
}

export async function getPriorityInbox(params: {
  studentId: string;
  topN: number;
}): Promise<NotificationItem[]> {
  const search = new URLSearchParams({
    student_id: params.studentId,
    top_n: params.topN.toString(),
  });

  const response = await fetch(`${API_BASE_URL}/notifications/priority/?${search.toString()}`);
  const data = await handleResponse<{ results: NotificationItem[] }>(response);
  return data.results;
}
