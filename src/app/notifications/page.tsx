'use client';

import { useEffect, useMemo, useState } from 'react';
import { Box, FormControlLabel, Stack, Switch } from '@mui/material';

import { getNotifications, markAllRead, markRead } from '@/lib/api';
import { NotificationItem, NotificationType } from '@/types/notifications';
import { LiveBanner } from '@/components/LiveBanner';
import { NotificationEmptyState } from '@/components/NotificationEmptyState';
import { NotificationFilters } from '@/components/NotificationFilters';
import { NotificationGrid } from '@/components/NotificationGrid';
import { PageFooter } from '@/components/PageFooter';
import { PageHeader } from '@/components/PageHeader';
import { PaginationControls } from '@/components/PaginationControls';
import { RefreshButton } from '@/components/RefreshButton';
import { LoadMoreButton } from '@/components/LoadMoreButton';
import { SectionShell } from '@/components/SectionShell';
import { SkeletonList } from '@/components/SkeletonList';
import { SnackbarAlert } from '@/components/SnackbarAlert';
import { SummaryStats } from '@/components/SummaryStats';
import { TopNav } from '@/components/TopNav';

const DEFAULT_STUDENT_ID = 'student-001';

function buildWebSocketUrl(studentId: string) {
  const base = process.env.NEXT_PUBLIC_WS_BASE_URL || 'ws://localhost:8000';
  return `${base}/ws/notifications/${studentId}/`;
}

export default function NotificationsPage() {
  const [studentId, setStudentId] = useState(DEFAULT_STUDENT_ID);
  const [notificationType, setNotificationType] = useState<NotificationType | 'all'>('all');
  const [page, setPage] = useState(1);
  const [limit] = useState(6);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [count, setCount] = useState(0);
  const [error, setError] = useState('');
  const [connected, setConnected] = useState(false);
  const [infiniteMode, setInfiniteMode] = useState(false);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(count / limit)), [count, limit]);
  const unreadCount = useMemo(() => notifications.filter((item) => !item.is_read).length, [notifications]);
  const latestType = useMemo(() => notifications[0]?.notification_type, [notifications]);

  async function loadNotifications(targetPage = page, append = false) {
    setLoading(true);
    try {
      const response = await getNotifications({
        studentId,
        page: targetPage,
        limit,
        notificationType,
      });
      if (append) {
        setNotifications((prev) => [...prev, ...response.results]);
      } else {
        setNotifications(response.results);
      }
      setCount(response.count);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch notifications');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setPage(1);
  }, [studentId, notificationType]);

  useEffect(() => {
    const shouldAppend = infiniteMode && page > 1;
    loadNotifications(page, shouldAppend);
  }, [page, studentId, notificationType, infiniteMode]);

  useEffect(() => {
    const socket = new WebSocket(buildWebSocketUrl(studentId));
    socket.onopen = () => setConnected(true);
    socket.onclose = () => setConnected(false);
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data) as NotificationItem;
      setNotifications((prev) => [data, ...prev]);
      setCount((prev) => prev + 1);
    };
    return () => socket.close();
  }, [studentId]);

  async function handleMarkRead(id: number) {
    try {
      await markRead(id, studentId);
      setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, is_read: true } : item)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to mark as read');
    }
  }

  async function handleMarkAllRead() {
    try {
      await markAllRead(studentId);
      setNotifications((prev) => prev.map((item) => ({ ...item, is_read: true })));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to mark all as read');
    }
  }

  async function handleLoadMore() {
    const nextPage = page + 1;
    if (nextPage > totalPages) {
      return;
    }
    setPage(nextPage);
  }

  return (
    <Box>
      <TopNav />
      <SectionShell>
        <PageHeader
          title="Campus Notifications"
          subtitle="Track announcements, results, and placement updates in real time."
          action={<RefreshButton onClick={() => loadNotifications(1)} loading={loading} />}
        />
        <Stack gap={3}>
          <LiveBanner connected={connected} />
          <NotificationFilters
            studentId={studentId}
            notificationType={notificationType}
            onStudentIdChange={setStudentId}
            onTypeChange={setNotificationType}
            onMarkAllRead={handleMarkAllRead}
          />
          <FormControlLabel
            control={<Switch checked={infiniteMode} onChange={(event) => setInfiniteMode(event.target.checked)} />}
            label="Infinite load"
          />
          <SummaryStats total={count} unread={unreadCount} latestType={latestType} />
          {loading ? (
            <SkeletonList />
          ) : notifications.length === 0 ? (
            <NotificationEmptyState />
          ) : (
            <NotificationGrid notifications={notifications} onMarkRead={handleMarkRead} />
          )}
          {infiniteMode ? (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <LoadMoreButton
                onClick={handleLoadMore}
                disabled={page >= totalPages}
                loading={loading}
              />
            </Box>
          ) : (
            <PaginationControls page={page} totalPages={totalPages} onChange={setPage} />
          )}
          <PageFooter />
        </Stack>
      </SectionShell>
      <SnackbarAlert
        message={error}
        open={Boolean(error)}
        onClose={() => setError('')}
        severity="error"
      />
    </Box>
  );
}
