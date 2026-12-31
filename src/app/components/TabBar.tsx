import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  CommonActions,
  NavigationHelpers,
  TabNavigationState,
} from '@react-navigation/native';
import {
  BottomTabBarProps,
  BottomTabNavigationEventMap,
} from '@react-navigation/bottom-tabs';
import Svg, { Circle, Path, Polyline, Rect, Line, SvgProps } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import TabBarButton from './button/TabBarButton';
import { useIsKeyboardShown } from '../hooks/useIsKeyboardShown';

import { MainTabParamList } from '../navigation/types';
import colors from '../constant/colors';
import { PeerlyIcon } from '../Peerly/constants/icons';

// Defining specific types because
// ButtonTabBarProps is not generic in the library
type StateType = TabNavigationState<MainTabParamList>;
type NavigationType = NavigationHelpers<
  MainTabParamList,
  BottomTabNavigationEventMap
>;

const HomeTabIcon: React.FC<SvgProps> = ({ color = colors.SECONDARY, width = 20, height = 20 }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const LeaveTabIcon: React.FC<SvgProps> = ({ color = colors.SECONDARY, width = 20, height = 20 }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Rect
      x={3}
      y={5}
      width={18}
      height={16}
      rx={2.5}
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Line
      x1={3}
      y1={10}
      x2={21}
      y2={10}
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <Line
      x1={8}
      y1={2.5}
      x2={8}
      y2={6}
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <Line
      x1={16}
      y1={2.5}
      x2={16}
      y2={6}
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </Svg>
);

const TimesheetTabIcon: React.FC<SvgProps> = ({ color = colors.SECONDARY, width = 20, height = 20 }) => (
  <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
    <Circle
      cx={12}
      cy={12}
      r={9}
      stroke={color}
      strokeWidth={2.2}
    />
    <Polyline
      points="12 7 12 12 15.5 14"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const PeerlyTabIcon: React.FC<SvgProps> = ({ color = colors.SECONDARY, width = 20, height = 20 }) => (
  <PeerlyIcon
    width={width}
    height={height}
    fill={color}
    stroke={color}
    strokeWidth={0.4}
  />
);

const screenIcons: Record<keyof MainTabParamList, React.FC<SvgProps>> = {
  Home: HomeTabIcon,
  Leave: LeaveTabIcon,
  Timesheet: TimesheetTabIcon,
  Peerly: PeerlyTabIcon,
};

const TabBar = (props: BottomTabBarProps) => {
  const { isKeyboardShown } = useIsKeyboardShown();
  const inset = useSafeAreaInsets();

  const state = props.state as StateType;
  const navigation = props.navigation as NavigationType;


  const focusedRoute = state.routes[state.index];
  const isModalOpen = (focusedRoute.params as any)?.isModalOpen;

  const tabBarHidden = isKeyboardShown || isModalOpen;

  if (tabBarHidden) {
    return null;
  }

  const tabButtons = state.routes.map((route, index) => {
    const label = route.name;
    const isFocused = state.index === index;

    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });

      if (!isFocused && !event.defaultPrevented) {
        navigation.dispatch({
          ...CommonActions.navigate({ name: route.name, merge: true }),
          target: state.key,
        });
      }
    };

    const Icon = screenIcons[route.name];

    return (
      <TabBarButton
        key={route.name}
        icon={Icon}
        title={label}
        active={isFocused}
        onPress={onPress}
      />
    );
  });

  return (
    <View style={[styles.container, { paddingBottom: inset.bottom }]}>
      <View style={styles.contentContainer}>{tabButtons}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFBFE',
    elevation: 10,
    shadowColor: colors.SECONDARY,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
  },
  contentContainer: {
    height: 64,
    flexDirection: 'row',
    borderColor: colors.GREY_BORDER_COLOR,
    borderBottomWidth: 0,
  },
});

export default TabBar;
