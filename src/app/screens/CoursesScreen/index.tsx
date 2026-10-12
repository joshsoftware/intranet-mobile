import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Typography from '../../components/typography';
import colors from '../../constant/colors';
import Svg, {Path} from 'react-native-svg';

const BackIcon = () => (
  <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <Path
      d="M15 18L9 12L15 6"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ShieldIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z"
      stroke="#3069F6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 12L11 14L15 10"
      stroke="#3069F6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const LockIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z"
      stroke="#3069F6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11"
      stroke="#3069F6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const CreditCardIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <Path
      d="M21 4H3C1.89543 4 1 4.89543 1 6V18C1 19.1046 1.89543 20 3 20H21C22.1046 20 23 19.1046 23 18V6C23 4.89543 22.1046 4 21 4Z"
      stroke="#7B1FA2"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M1 10H23"
      stroke="#7B1FA2"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const CodeIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <Path
      d="M16 18L22 12L16 6"
      stroke="#2E7D32"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8 6L2 12L8 18"
      stroke="#2E7D32"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const UsersIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <Path
      d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21"
      stroke="#B78103"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
      stroke="#B78103"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const BookIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20"
      stroke="#3069F6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z"
      stroke="#3069F6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const AwardIcon = () => (
  <Svg width="36" height="36" viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 15C15.866 15 19 11.866 19 8C19 4.13401 15.866 1 12 1C8.13401 1 5 4.13401 5 8C5 11.866 8.13401 15 12 15Z"
      stroke="#D97706"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.21 13.89L7 23L12 20L17 23L15.79 13.88"
      stroke="#D97706"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const COURSE_THEMES = [
  {
    bg: '#EEF4FF',
    icon: <ShieldIcon />,
  },
  {
    bg: '#EEF4FF',
    icon: <LockIcon />,
  },
  {
    bg: '#F5EEFB',
    icon: <CreditCardIcon />,
  },
  {
    bg: '#EDF7ED',
    icon: <CodeIcon />,
  },
  {
    bg: '#FFF8E7',
    icon: <UsersIcon />,
  },
  {
    bg: '#E0F2FE',
    icon: <BookIcon />,
  },
  {
    bg: '#FEF3C7',
    icon: <AwardIcon />,
  },
];

const getCourseTheme = (title: string = '', seed: number | string = 0) => {
  const t = title.toLowerCase();
  if (
    t.includes('laundering') ||
    t.includes('money') ||
    t.includes('aml') ||
    t.includes('fraud') ||
    t.includes('compliance')
  ) {
    return COURSE_THEMES[0];
  }
  if (
    t.includes('privacy') ||
    t.includes('gdpr') ||
    t.includes('security') ||
    t.includes('cyber') ||
    t.includes('data')
  ) {
    return COURSE_THEMES[1];
  }
  if (
    t.includes('payment') ||
    t.includes('credit') ||
    t.includes('card') ||
    t.includes('fintech') ||
    t.includes('bank') ||
    t.includes('billing')
  ) {
    return COURSE_THEMES[2];
  }
  if (
    t.includes('code') ||
    t.includes('coding') ||
    t.includes('software') ||
    t.includes('engineer') ||
    t.includes('tech') ||
    t.includes('dev')
  ) {
    return COURSE_THEMES[3];
  }
  if (
    t.includes('ethics') ||
    t.includes('conduct') ||
    t.includes('workplace') ||
    t.includes('people') ||
    t.includes('team') ||
    t.includes('culture') ||
    t.includes('harassment')
  ) {
    return COURSE_THEMES[4];
  }
  if (
    t.includes('lead') ||
    t.includes('manage') ||
    t.includes('agile') ||
    t.includes('scrum') ||
    t.includes('project')
  ) {
    return COURSE_THEMES[6];
  }

  const hash = String(seed || title)
    .split('')
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return COURSE_THEMES[hash % COURSE_THEMES.length];
};

const formatDisplayDate = (d?: string) => {
  if (!d) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(d)) {
    const parts = d.split('T')[0].split('-');
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return d;
};

const getBadgeInfo = (course: any) => {
  const isCompleted = course.status === 'completed';
  const isOverdue = Boolean(course.is_overdue) && !isCompleted;
  const isInProgress = course.status === 'in_progress';
  const isNotStarted = course.status === 'not_started';

  if (isCompleted) {
    return {
      text: course.badge_text || 'Completed',
      color: '#2E7D32',
    };
  }

  if (isOverdue) {
    return {
      text: course.badge_text || 'Overdue',
      color: '#DC2626',
    };
  }

  const dueDateStr = course.due_date || course.dueDate;
  let calculatedDaysLeft: number | null = null;
  if (dueDateStr) {
    try {
      let dueTime: number | null = null;
      if (/^\d{4}-\d{2}-\d{2}/.test(dueDateStr)) {
        dueTime = new Date(dueDateStr.split('T')[0]).getTime();
      } else if (/^\d{2}\/\d{2}\/\d{4}/.test(dueDateStr)) {
        const [day, month, year] = dueDateStr.split('/');
        dueTime = new Date(`${year}-${month}-${day}`).getTime();
      }
      if (dueTime) {
        const now = new Date();
        const todayTime = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
        ).getTime();
        calculatedDaysLeft = Math.ceil(
          (dueTime - todayTime) / (1000 * 60 * 60 * 24),
        );
      }
    } catch {}
  }

  if (course.badge_text) {
    const isUrgent = calculatedDaysLeft != null && calculatedDaysLeft <= 7;
    return {
      text: course.badge_text,
      color: isUrgent ? '#E65100' : '#1976D2',
    };
  }

  if (calculatedDaysLeft != null) {
    if (calculatedDaysLeft < 0) {
      return {text: 'Overdue', color: '#DC2626'};
    }
    if (calculatedDaysLeft === 0) {
      return {text: 'Due today', color: '#DC2626'};
    }
    if (calculatedDaysLeft <= 7) {
      return {text: `${calculatedDaysLeft} days left`, color: '#E65100'};
    }
    return {text: `${calculatedDaysLeft} days left`, color: '#1976D2'};
  }

  if (isNotStarted) {
    return {text: 'Not started', color: '#7B1FA2'};
  }

  if (isInProgress) {
    return {text: 'In progress', color: '#1976D2'};
  }

  return {text: 'Pending', color: '#4B5563'};
};

import {useCourses} from '../../services/courses/courses.hooks';

import Header from '../../components/header';

const CoursesScreen = () => {
  const navigation = useNavigation();
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const {courses = [], pendingCount, completedCount, totalCount, lastUpdatedDisplay, isLoading} = useCourses();

  const filteredCourses = courses.filter((course: any) => {
    if (activeFilter === 'pending') {
      return course.status === 'pending' || course.status === 'in_progress' || course.status === 'not_started';
    }
    if (activeFilter === 'completed') {
      return course.status === 'completed';
    }
    return true;
  });

  return (
    <View style={styles.container}>
      <Header type="secondary" title="Courses" />

      <View style={styles.content}>
        {/* Segmented Filter Pills */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[styles.filterPill, activeFilter === 'all' && styles.activeFilterPill]}
            onPress={() => setActiveFilter('all')}>
            <Typography
              style={[
                styles.filterText,
                activeFilter === 'all' && styles.activeFilterText,
              ]}>
              All · {totalCount}
            </Typography>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterPill, activeFilter === 'pending' && styles.activeFilterPill]}
            onPress={() => setActiveFilter('pending')}>
            <Typography
              style={[
                styles.filterText,
                activeFilter === 'pending' && styles.activeFilterText,
              ]}>
              Pending · {pendingCount}
            </Typography>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterPill, activeFilter === 'completed' && styles.activeFilterPill]}
            onPress={() => setActiveFilter('completed')}>
            <Typography
              style={[
                styles.filterText,
                activeFilter === 'completed' && styles.activeFilterText,
              ]}>
              Completed · {completedCount}
            </Typography>
          </TouchableOpacity>
        </View>

        {Boolean(lastUpdatedDisplay) && (
          <Typography style={{fontSize: 11, color: colors.QUATERNARY_TEXT, marginBottom: 8, textAlign: 'right', paddingRight: 4}}>
            Last updated: {lastUpdatedDisplay}
          </Typography>
        )}

        {/* 2-Column Course Cards */}
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {filteredCourses.length === 0 ? (
            <Typography style={{paddingVertical: 32, textAlign: 'center', color: colors.QUATERNARY_TEXT, width: '100%'}}>
              {isLoading ? 'Loading courses...' : 'No courses found'}
            </Typography>
          ) : (
            filteredCourses.map((course: any, idx: number) => {
              const courseTitle = course.course_name || course.title || '';
              const theme = getCourseTheme(courseTitle, course.id || idx);
              const badgeInfo = getBadgeInfo(course);

              const isCompleted = course.status === 'completed';
              const isOverdue = Boolean(course.is_overdue) && !isCompleted;
              const progressColor =
                course.progressColor ||
                (isCompleted ? '#2E7D32' : isOverdue ? '#DC2626' : colors.PRIMARY);
              const progressVal = Math.round(
                course.progress_percentage ?? course.progress ?? 0,
              );

              const startDate =
                course.start_date ||
                course.uploaded_date ||
                course.uploadedDate ||
                course.startDate ||
                '';
              const dueDate = course.due_date || course.dueDate || '';

              return (
                <View key={course.id || idx} style={styles.card}>
                  {/* Top Header Hero Banner */}
                  <View style={[styles.cardHeader, {backgroundColor: theme.bg}]}>
                    <View style={styles.badge}>
                      <Typography
                        style={[styles.badgeText, {color: badgeInfo.color}]}>
                        {badgeInfo.text}
                      </Typography>
                    </View>

                    <View style={styles.iconWrapper}>{theme.icon}</View>
                  </View>

                  {/* Card Body */}
                  <View style={styles.cardBody}>
                    {/* Course Title - up to 4 lines */}
                    <Typography style={styles.courseTitle} numberOfLines={4}>
                      {courseTitle}
                    </Typography>

                    {/* Progress Bar & Percentage */}
                    <View style={styles.progressRow}>
                      <View style={styles.progressTrack}>
                        <View
                          style={[
                            styles.progressFill,
                            {
                              width: `${Math.min(100, Math.max(0, progressVal))}%`,
                              backgroundColor: progressColor,
                            },
                          ]}
                        />
                      </View>
                      <Typography style={styles.progressText}>
                        {progressVal}%
                      </Typography>
                    </View>

                    {/* Dates: Start Date FIRST, Due Date SECOND */}
                    <View style={styles.dateContainer}>
                      {Boolean(startDate) && (
                        <Typography style={styles.dateText}>
                          Start {formatDisplayDate(startDate)}
                        </Typography>
                      )}
                      {Boolean(dueDate) && (
                        <Typography style={styles.dateText}>
                          Due {formatDisplayDate(dueDate)}
                        </Typography>
                      )}
                    </View>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      </View>
    </View>
  );
};

const windowWidth = Dimensions.get('window').width;
const cardWidth = (windowWidth - 44) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  header: {
    height: 56,
    backgroundColor: colors.PRIMARY,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingRight: 16,
  },
  backIconWrapper: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.WHITE,
    marginLeft: 12,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#EBECEF',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  filterPill: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeFilterPill: {
    backgroundColor: colors.WHITE,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.QUATERNARY_TEXT,
  },
  activeFilterText: {
    color: colors.PRIMARY,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 24,
  },
  card: {
    width: cardWidth,
    backgroundColor: colors.WHITE,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8ECEF',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    overflow: 'hidden',
    marginBottom: 4,
  },
  cardHeader: {
    height: 105,
    paddingTop: 10,
    paddingHorizontal: 10,
    paddingBottom: 8,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.WHITE,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 6,
  },
  cardBody: {
    padding: 12,
    backgroundColor: colors.WHITE,
    flex: 1,
    justifyContent: 'space-between',
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 10,
    minHeight: 40,
    lineHeight: 18,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    backgroundColor: '#EAEAEA',
    borderRadius: 2,
    marginRight: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  dateContainer: {
    gap: 2,
  },
  dateText: {
    fontSize: 11,
    color: colors.SECONDARY_TEXT,
  },
});

export default CoursesScreen;
