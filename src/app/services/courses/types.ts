export type CourseItem = {
  id: string | number;
  course_name: string;
  moodle_course?: string;
  status: 'not_started' | 'in_progress' | 'completed' | string;
  is_overdue?: boolean;
  grade?: string;
  start_date?: string;
  due_date?: string;
  uploaded_date?: string;
  actual_completion_date?: string | null;
  phase?: string;
  progress_percentage: number;
  badge_text?: string;
};

export type Course = CourseItem;

export type CoursesSummary = {
  total_courses: number;
  completed_courses: number;
  in_progress_courses?: number;
  not_started_courses?: number;
  overdue_courses?: number;
  pending_courses?: number;
  overall_progress_percentage: number;
  semester_label?: string;
  next_deadline_date?: string;
  next_deadline_days_left?: number;
  last_updated_at?: string;
  last_updated_display?: string;
};

export type CoursesDataResponse = {
  last_updated_at?: string;
  last_updated_display?: string;
  summary: CoursesSummary;
  courses: CourseItem[];
};

export type GetCoursesResponse = {
  status: string;
  message?: string;
  data: CoursesDataResponse;
};
