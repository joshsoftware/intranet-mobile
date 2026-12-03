import React from 'react';
import {StyleSheet, TouchableOpacity, Text, View} from 'react-native';
import {SvgProps} from 'react-native-svg';

import colors from '../../constant/colors';

interface Props {
  icon: React.FC<SvgProps>;
  title: string;
  active: boolean;
  onPress: () => void;
}

const TabBarButton = ({active, title, icon: Icon, onPress}: Props) => {
  const iconColor = active ? colors.WHITE : colors.SECONDARY;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View
        key={`${title}-${active}`}
        style={[
          styles.iconContainer,
          active && styles.iconContainerActive,
        ]}>
        <Icon width={20} height={20} fill={iconColor} color={iconColor} />
      </View>
      <Text style={[styles.title, active ? styles.titleActive : {}]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    color: colors.SECONDARY,
  },
  titleActive: {
    color: colors.PRIMARY,
    fontWeight: 'bold',
  },
  iconContainer: {
    width: 44,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.TRANSPARENT,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  iconContainerActive: {
    backgroundColor: colors.PRIMARY,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
});

export default TabBarButton;
