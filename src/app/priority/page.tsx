'use client';

import { useEffect, useState } from 'react';
import { Box, Stack } from '@mui/material';

import { getPriorityInbox, markRead } from '@/lib/api';
import { NotificationItem } from '@/types/notifications';
import { PageFooter } from '@/components/PageFooter';
import { PageHeader } from '@/components/PageHeader';
import { PriorityControls } from '@/components/PriorityControls';
import { PriorityHero } from '@/components/PriorityHero';
import { PriorityList } from '@/components/PriorityList';
import { RefreshButton } from '@/components/RefreshButton';
import { SectionShell } from '@/components/SectionShell';
import { SnackbarAlert } from '@/components/SnackbarAlert';
import { TopNav } from '@/components/TopNav';

const DEFAULT_STUDENT_ID = 'student-001';

export default function PriorityPage() {
  const [studentId, setStudentId] = useState(DEFAULT_STUDENT_ID);
  const [topN, setTopN] = useState(10);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [error, setError] = useState('');

  async function loadPriorityInbox() {
    setLoading(true);
    try {
      const response = await getPriorityInbox({ studentId, topN });
      setNotifications(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch priority inbox');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPriorityInbox();
  }, [studentId, topN]);

  async function handleMarkRead(id: number) {
    try {
      await markRead(id, studentId);
      setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, is_read: true } : item)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to mark as read');
    }
  }

  return (
    <Box>
      <TopNav />
      <SectionShell>
        <PageHeader
          title="Priority Inbox"
          subtitle="Focus on the most critical campus notifications first."
          action={<RefreshButton onClick={loadPriorityInbox} loading={loading} />}
        />
        <Stack gap={3}>
          <PriorityHero />
          <PriorityControls
            studentId={studentId}
            topN={topN}
            onStudentIdChange={setStudentId}
            onTopNChange={setTopN}
          />
          <PriorityList loading={loading} notifications={notifications} onMarkRead={handleMarkRead} />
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
