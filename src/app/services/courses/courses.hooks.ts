import {useQuery} from '@tanstack/react-query';
import {getCourses} from './index';

export const useCourses = () => {
  const {data, isLoading, isRefetching, refetch} = useQuery({
    queryKey: ['courses'],
    queryFn: getCourses,
  });

  const rawData: any = data?.data?.data || data?.data;

  const coursesList = Array.isArray(rawData)
    ? rawData
    : Array.isArray(rawData?.courses)
    ? rawData.courses
    : [];

  const summary = !Array.isArray(rawData) ? rawData?.summary : undefined;

  const completedCount =
    summary?.completed_courses ??
    coursesList.filter((c: any) => c.status === 'completed').length;

  const inProgressCount =
    summary?.in_progress_courses ??
    coursesList.filter((c: any) => c.status === 'in_progress').length;

  const notStartedCount =
    summary?.not_started_courses ??
    coursesList.filter((c: any) => c.status === 'not_started').length;

  const overdueCount =
    summary?.overdue_courses ??
    coursesList.filter((c: any) => c.is_overdue).length;

  const totalCount = summary?.total_courses ?? coursesList.length;

  const pendingCount =
    summary?.pending_courses ??
    (inProgressCount + notStartedCount > 0
      ? inProgressCount + notStartedCount
      : Math.max(0, totalCount - completedCount));

  const overallProgressPercentage =
    summary?.overall_progress_percentage ??
    (totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0);

  return {
    courses: coursesList,
    summary,
    completedCount,
    inProgressCount,
    notStartedCount,
    overdueCount,
    pendingCount,
    totalCount,
    overallProgressPercentage,
    semesterLabel: summary?.semester_label || '',
    nextDeadlineDate: summary?.next_deadline_date || '',
    nextDeadlineDaysLeft: summary?.next_deadline_days_left,
    lastUpdatedAt: summary?.last_updated_at || rawData?.last_updated_at || '',
    lastUpdatedDisplay: summary?.last_updated_display || rawData?.last_updated_display || '',
    isLoading: isLoading || isRefetching,
    refetch,
  };
};
