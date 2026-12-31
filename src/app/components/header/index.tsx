import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {DrawerActions, useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Svg, {Path} from 'react-native-svg';

import {DrawerMenuIcon, JoshLogo} from '../../constant/icons';
import colors from '../../constant/colors';
import {MAIN_SCREEN} from '../../constant/screenNames';
import {MainScreenNavigationProp} from '../../navigation/types';

const ChevronLeftIcon = () => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    pointerEvents="none">
    <Path
      d="M15 18L9 12L15 6"
      stroke={colors.WHITE}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

interface Props {
  type: 'primary' | 'secondary';
  title?: string;
  showDrawerButton?: boolean;
}

const Header = ({type, title, showDrawerButton = true}: Props) => {
  const navigation = useNavigation<MainScreenNavigationProp>();
  const inset = useSafeAreaInsets();

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      const parent = navigation.getParent();
      if (parent && parent.canGoBack()) {
        parent.goBack();
      } else {
        navigation.navigate(MAIN_SCREEN as never);
      }
    }
  };

  const handleMenuButtonPress = () => {
    navigation.dispatch(DrawerActions.toggleDrawer());
  };

  switch (type) {
    case 'primary':
      return (
        <View
          style={[{paddingTop: inset.top, backgroundColor: colors.PRIMARY}]}>
          <View style={styles.container}>
            <View style={styles.logoContainer}>
              <JoshLogo height={18} width={85} fill={colors.WHITE} />
            </View>
            {showDrawerButton && (
              <TouchableOpacity
                style={styles.menuIconContainer}
                onPress={handleMenuButtonPress}
                activeOpacity={0.7}>
                <DrawerMenuIcon width={26} height={16} fill={colors.WHITE} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      );
    case 'secondary':
      return (
        <View
          style={[{paddingTop: inset.top, backgroundColor: colors.PRIMARY}]}>
          <View style={styles.container}>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={goBack}
              style={styles.backButtonContainer}
              hitSlop={{top: 15, bottom: 15, left: 15, right: 30}}>
              <View pointerEvents="none" style={styles.backIconWrapper}>
                <ChevronLeftIcon />
              </View>
              <Text style={styles.backText}>{title}</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    default:
      return <></>;
  }
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 13,
    paddingLeft: 16,
    paddingRight: 23,
    backgroundColor: colors.PRIMARY,
    height: 52,
  },
  logoContainer: {
    position: 'absolute',
    left: '50%',
    transform: [{translateX: -42.5}],
  },
  menuIconContainer: {
    position: 'absolute',
    right: 15,
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingRight: 12,
    minHeight: 40,
  },
  backIconWrapper: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    color: colors.WHITE,
    fontSize: 16,
    marginStart: 8,
    fontWeight: 'bold',
  },
});

export default Header;
