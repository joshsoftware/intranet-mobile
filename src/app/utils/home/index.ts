import colors from '../../constant/colors';
import {GetTeamMembersLeavesResponse} from '../../services/home/types';
import {dateFormate, todaysDate} from '../date';

const dateTypes: Record<string, {color: string; textColor?: string; type: string}> = {
  approved: {
    color: colors.LIGHT_GREEN_BACKGROUND,
    textColor: colors.CALENDAR_PRESENT_TEXT,
    type: 'approved',
  },
  not_filled: {
    color: colors.LIGHT_RED_BACKGROUND,
    textColor: colors.CALENDAR_ACTION_TEXT,
    type: 'not_filled',
  },
  rejected: {
    color: colors.LIGHT_RED_BACKGROUND,
    textColor: colors.CALENDAR_ACTION_TEXT,
    type: 'rejected',
  },
  pending: {
    color: colors.YELLOW_BACKGROUND,
    textColor: colors.CALENDAR_PENDING_TEXT,
    type: 'pending',
  },
  leaves: {
    color: colors.LIGHT_BLUE_BACKGROUND,
    textColor: colors.CALENDAR_LEAVE_TEXT,
    type: 'leave',
  },
  holidays: {
    color: colors.GRAY_BACKGROUND,
    textColor: colors.CALENDAR_HOLIDAY_TEXT,
    type: 'holiday',
  },
  weekends: {
    color: colors.TRANSPARENT,
    type: 'weekends',
  },
};

export const generateMarkedDates = (data: Record<string, string[]>) => {
  let result: Record<string, any> = {};

  ['holidays', 'leaves', 'weekends'].forEach(dateType => {
    const {color, textColor, type} = dateTypes[dateType];

    data[dateType].forEach(date => {
      result[date] = {
        customStyles: {
          container: {
            backgroundColor: color,
            justifyContent: 'center',
            alignItems: 'center',
          },
          ...(textColor
            ? {
                text: {
                  color: textColor,
                  fontWeight: '600',
                },
              }
            : {}),
        },
        type,
      };
    });
  });

  ['approved', 'not_filled', 'pending', 'rejected'].forEach(dateType => {
    const {color, textColor, type} = dateTypes[dateType];

    data[dateType].forEach(date => {
      let borderColor = 'transparent';
      let borderWidth = 0;

      if (result[date]) {
        borderWidth = 2;

        switch (result[date].type) {
          case 'leave':
            borderColor = dateTypes.leaves.color;
            break;
          case 'holiday':
            borderColor = dateTypes.holidays.color;
            break;

          default:
            break;
        }
      }

      result[date] = {
        customStyles: {
          container: {
            borderWidth: borderWidth,
            borderColor: borderColor,
            backgroundColor: color,
            justifyContent: 'center',
            alignItems: 'center',
          },
          ...(textColor
            ? {
                text: {
                  color: textColor,
                  fontWeight: '600',
                },
              }
            : {}),
        },
        type,
      };
    });
  });

  const todayKey = dateFormate(todaysDate(), 'YYYY-MM-DD');
  if (result[todayKey]?.customStyles?.container) {
    result[todayKey] = {
      ...result[todayKey],
      customStyles: {
        ...result[todayKey].customStyles,
        container: {
          ...result[todayKey].customStyles.container,
          borderWidth: 1.5,
          borderColor: colors.CALENDAR_LEAVE_TEXT,
        },
        text: {
          color: '#2d4150',
          ...(result[todayKey].customStyles.text || {}),
          marginTop: 0,
          includeFontPadding: false,
          textAlignVertical: 'center',
        },
      },
    };
  }

  return result;
};

export const filterWFHFromLeaves = (
  data: GetTeamMembersLeavesResponse['data'],
) => {
  return data.filter(({leave_type}) => leave_type !== 'WFH');
};
