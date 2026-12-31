import React, {useMemo, useState, useCallback} from 'react';
import {StyleSheet, View, TouchableOpacity, PanResponder} from 'react-native';
import {Calendar as RNCalendar} from 'react-native-calendars';

import Typography from '../../../components/typography';
import {useHomeCalendar, useAttendanceSummary} from '../dashboard.hooks';

import {todaysDate} from '../../../utils/date';
import {generateMarkedDates} from '../../../utils/home';

import colors from '../../../constant/colors';
import Svg, {Path} from 'react-native-svg';

const ChevronDownIcon = () => (
  <Svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <Path
      d="M6 9L12 15L18 9"
      stroke={colors.PRIMARY}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ChevronUpIcon = () => (
  <Svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 15L12 9L6 15"
      stroke={colors.PRIMARY}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ChevronLeftIcon = () => (
  <Svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <Path
      d="M15 18L9 12L15 6"
      stroke="#667085"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ChevronRightIcon = () => (
  <Svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <Path
      d="M9 18L15 12L9 6"
      stroke="#667085"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const theme = {
  textDayFontSize: 14,
  todayTextColor: '#2d4150',
  textDayStyle: {
    marginTop: 0,
    textAlign: 'center' as const,
    includeFontPadding: false,
    textAlignVertical: 'center' as const,
  },
  monthTextColor: colors.PRIMARY,
  textMonthFontSize: 14,
  textMonthFontWeight: 'bold' as 'bold',
  'stylesheet.dot': {
    dot: {
      width: 0,
      height: 0,
      marginTop: 0,
      marginHorizontal: 0,
      opacity: 0,
    },
  },
  'stylesheet.day.basic': {
    base: {
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
    },
    today: {
      borderRadius: 16,
      borderWidth: 1.5,
      borderColor: colors.CALENDAR_LEAVE_TEXT,
      justifyContent: 'center',
      alignItems: 'center',
    },
    todayText: {
      color: '#2d4150',
      marginTop: 0,
      textAlign: 'center' as const,
      includeFontPadding: false,
      textAlignVertical: 'center' as const,
    },
  },
  'stylesheet.calendar.header': {
    header: {
      justifyContent: 'flex-start',
    },
  },
  'stylesheet.calendar.main': {
    week: {
      marginVertical: 4,
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
  },
};

const MONTH_MAP: {[key: string]: number} = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

const isLast5DaysOrPastMonth = (selectedMonthIndex: number, selectedYear: number): boolean => {
  const today = todaysDate();
  const currentYear = today.getFullYear();
  const currentMonthIndex = today.getMonth() + 1;
  const currentDay = today.getDate();

  if (selectedYear < currentYear) return true;
  if (selectedYear > currentYear) return false;

  if (selectedMonthIndex < currentMonthIndex) return true;
  if (selectedMonthIndex > currentMonthIndex) return false;

  const totalDaysInMonth = new Date(selectedYear, selectedMonthIndex, 0).getDate();
  return currentDay >= totalDaysInMonth - 4;
};

function Calendar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [month, setMonth] = useState(
    todaysDate().toLocaleString('indian', {month: 'long'}),
  );
  const [year, setYear] = useState(todaysDate().getFullYear());

  const monthIndex = (MONTH_MAP[month] ?? 8) + 1;
  const {
    presentDays: apiPresentDays,
    absentDays: apiAbsentDays,
    pendingLeaves: apiPendingLeaves,
    approvedLeaves: apiApprovedLeaves,
    holidays: apiHolidays,
    summary: attendanceSummary,
  } = useAttendanceSummary({
    month: monthIndex,
    year,
  });

  const {
    approved,
    pending,
    not_filled,
    rejected,
    leaves,
    holidays,
    weekends,
    isLoading,
  } = useHomeCalendar(month, year);

  const presentCount = approved.length;
  const absentCount = not_filled.length + rejected.length;
  const pendingLeavesCount = pending.length;
  const approvedLeavesCount = leaves.length;
  const holidaysCount = holidays.length;

  const showActionRequired = absentCount > 0 && isLast5DaysOrPastMonth(monthIndex, year);

  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const handlePrevMonth = useCallback(() => {
    const idx = MONTH_MAP[month] ?? 9;
    let newIdx = idx - 1;
    let newYear = year;
    if (newIdx < 0) {
      newIdx = 11;
      newYear -= 1;
    }
    setMonth(MONTH_NAMES[newIdx]);
    setYear(newYear);
  }, [month, year]);

  const handleNextMonth = useCallback(() => {
    const idx = MONTH_MAP[month] ?? 9;
    let newIdx = idx + 1;
    let newYear = year;
    if (newIdx > 11) {
      newIdx = 0;
      newYear += 1;
    }
    setMonth(MONTH_NAMES[newIdx]);
    setYear(newYear);
  }, [month, year]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, gestureState) => {
          return (
            Math.abs(gestureState.dx) > 30 &&
            Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.5
          );
        },
        onPanResponderRelease: (_, gestureState) => {
          if (gestureState.dx < -30) {
            handleNextMonth();
          } else if (gestureState.dx > 30) {
            handlePrevMonth();
          }
        },
      }),
    [handleNextMonth, handlePrevMonth],
  );

  const markedDates = useMemo(() => {
    return generateMarkedDates({
      approved,
      pending,
      rejected,
      not_filled,
      leaves,
      holidays,
      weekends,
    });
  }, [approved, pending, rejected, not_filled, leaves, holidays, weekends]);

  const currentFormattedDate = useMemo(() => {
    const m = monthIndex < 10 ? `0${monthIndex}` : `${monthIndex}`;
    return `${year}-${m}-01`;
  }, [year, monthIndex]);

  const actionRequiredBanner = showActionRequired ? (
    <View style={styles.actionRequiredContainer}>
      <View style={styles.actionRequiredBadge}>
        <Typography style={styles.actionBadgeLabel}>ACTION REQUIRED</Typography>
        <Typography style={styles.actionBadgeText}>
          You have {absentCount} {absentCount === 1 ? 'absent day' : 'absent days'} this month. Please submit regularisation or leave application.
        </Typography>
      </View>
    </View>
  ) : null;

  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        <View>
          <Typography style={styles.categoryLabel}>ATTENDANCE</Typography>
          <Typography style={styles.cardTitle}>
            {month} {year}
          </Typography>
        </View>

        <View style={styles.monthNav}>
          <TouchableOpacity
            style={styles.navBtn}
            hitSlop={{top: 10, bottom: 10, left: 10, right: 6}}
            onPress={handlePrevMonth}>
            <ChevronLeftIcon />
          </TouchableOpacity>
          <View style={styles.navDivider} />
          <TouchableOpacity
            style={styles.navBtn}
            hitSlop={{top: 10, bottom: 10, left: 6, right: 10}}
            onPress={handleNextMonth}>
            <ChevronRightIcon />
          </TouchableOpacity>
        </View>
      </View>

      {/* Attendance Stats Summary Row */}
      <View style={styles.statsSummaryRow}>
        <View style={styles.statItem}>
          <Typography style={[styles.statValue, {color: colors.CALENDAR_PRESENT_TEXT}]}>
            {presentCount}
          </Typography>
          <Typography style={styles.statLabel}>Present</Typography>
        </View>

        <View style={styles.statItem}>
          <Typography style={[styles.statValue, {color: colors.CALENDAR_ACTION_TEXT}]}>
            {absentCount}
          </Typography>
          <Typography style={styles.statLabel}>Action</Typography>
        </View>

        <View style={styles.statItem}>
          <Typography style={[styles.statValue, {color: colors.CALENDAR_PENDING_TEXT}]}>
            {pendingLeavesCount}
          </Typography>
          <Typography style={styles.statLabel}>Pending</Typography>
        </View>

        <View style={styles.statItem}>
          <Typography style={[styles.statValue, {color: colors.CALENDAR_LEAVE_TEXT}]}>
            {approvedLeavesCount}
          </Typography>
          <Typography style={styles.statLabel}>Leave</Typography>
        </View>

        <View style={styles.statItem}>
          <Typography style={[styles.statValue, {color: colors.CALENDAR_HOLIDAY_TEXT}]}>
            {holidaysCount}
          </Typography>
          <Typography style={styles.statLabel}>Holiday</Typography>
        </View>
      </View>

      {/* Expandable Calendar Area */}
      {isExpanded ? (
        <View style={styles.calendarWrapper} {...panResponder.panHandlers}>
          <RNCalendar
            key={currentFormattedDate}
            current={currentFormattedDate}
            initialDate={currentFormattedDate}
            theme={theme}
            displayLoadingIndicator={isLoading}
            markingType="custom"
            markedDates={markedDates}
            firstDay={1}
            hideArrows={true}
            renderHeader={() => null}
          />

          {/* Legend */}
          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  {
                    backgroundColor: colors.LIGHT_GREEN_BACKGROUND,
                    borderColor: colors.CALENDAR_PRESENT_TEXT,
                  },
                ]}
              />
              <Typography style={styles.legendText}>Present</Typography>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  {
                    backgroundColor: colors.LIGHT_RED_BACKGROUND,
                    borderColor: colors.CALENDAR_ACTION_TEXT,
                  },
                ]}
              />
              <Typography style={styles.legendText}>Action</Typography>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  {
                    backgroundColor: colors.YELLOW_BACKGROUND,
                    borderColor: colors.CALENDAR_PENDING_TEXT,
                  },
                ]}
              />
              <Typography style={styles.legendText}>Pending</Typography>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  {
                    backgroundColor: colors.LIGHT_BLUE_BACKGROUND,
                    borderColor: colors.CALENDAR_LEAVE_TEXT,
                  },
                ]}
              />
              <Typography style={styles.legendText}>Leave</Typography>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  {
                    backgroundColor: colors.GRAY_BACKGROUND,
                    borderColor: colors.CALENDAR_HOLIDAY_TEXT,
                  },
                ]}
              />
              <Typography style={styles.legendText}>Holiday</Typography>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Action Required Badge (absent_days > 0 and last 5 days of month or past month) */}
          {actionRequiredBanner}

          {/* Hide Calendar Toggle */}
          <TouchableOpacity
            style={styles.actionButton}
            hitSlop={{top: 16, bottom: 16, left: 16, right: 16}}
            onPress={() => setIsExpanded(false)}>
            <Typography style={styles.actionButtonText}>Hide calendar</Typography>
            <ChevronUpIcon />
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {actionRequiredBanner}

          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.actionButton}
            hitSlop={{top: 16, bottom: 16, left: 16, right: 16}}
            onPress={() => setIsExpanded(true)}>
            <Typography style={styles.actionButtonText}>View calendar</Typography>
            <ChevronDownIcon />
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.WHITE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8ECEF',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.QUATERNARY_TEXT,
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#101828',
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  navBtn: {
    padding: 6,
  },
  navDivider: {
    width: 1,
    height: 16,
    backgroundColor: '#E4E7EC',
  },
  statsSummaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    lineHeight: 24,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: colors.QUATERNARY_TEXT,
    fontWeight: '500',
  },
  actionRequiredContainer: {
    marginBottom: 12,
  },
  actionRequiredBadge: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: 10,
    padding: 10,
    gap: 2,
  },
  actionBadgeLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#DC2626',
    letterSpacing: 0.5,
  },
  actionBadgeText: {
    fontSize: 12,
    color: '#991B1B',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F2F5',
    marginVertical: 14,
  },
  actionButton: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.PRIMARY,
  },
  calendarWrapper: {
    marginTop: 8,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: '#F0F2F5',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
  },
  legendText: {
    fontSize: 11,
    color: '#475467',
  },
});

export default Calendar;
