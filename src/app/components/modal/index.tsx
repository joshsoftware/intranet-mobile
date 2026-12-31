import React, {memo, PropsWithChildren, useEffect, useId} from 'react';
import {Platform, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import ReactNativeModal, {ModalProps} from 'react-native-modal';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import Toast from '../toast';
import {useModalPortal} from './ModalPortal';

import colors from '../../constant/colors';

type Props = (PropsWithChildren | ModalProps) & {
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};

const BottomModal = ({children, style, contentStyle, ...props}: Props) => {
  const {isVisible, onModalHide, animationOutTiming} =
    props as Partial<ModalProps>;
  const inset = useSafeAreaInsets();
  const portal = useModalPortal();
  const modalId = useId();
  const usePortal = Platform.OS === 'android' && Boolean(portal);
  const androidKeyboardOffset = usePortal
    ? portal?.androidKeyboardOffset ?? 0
    : 0;
  const [awaitingHide, setAwaitingHide] = React.useState(Boolean(isVisible));
  const isVisibleRef = React.useRef(Boolean(isVisible));
  const registeredInPortalRef = React.useRef(false);
  isVisibleRef.current = Boolean(isVisible);

  if (isVisible && !awaitingHide) {
    setAwaitingHide(true);
  }

  const shouldRenderInPortal = Boolean(isVisible) || awaitingHide;

  const handleModalHide = React.useCallback(() => {
    if (!isVisibleRef.current) {
      setAwaitingHide(false);
    }
    onModalHide?.();
  }, [onModalHide]);

  useEffect(() => {
    if (!usePortal || isVisible || !awaitingHide) {
      return;
    }
    const fallbackMs = (animationOutTiming ?? 300) + 150;
    const timer = setTimeout(() => {
      if (!isVisibleRef.current) {
        setAwaitingHide(false);
      }
    }, fallbackMs);
    return () => clearTimeout(timer);
  }, [animationOutTiming, awaitingHide, isVisible, usePortal]);

  const modalNode = (
    <ReactNativeModal
      coverScreen={!usePortal}
      style={[
        styles.main,
        style,
        {paddingTop: inset.top},
        androidKeyboardOffset > 0 ? {paddingBottom: androidKeyboardOffset} : null,
      ]}
      statusBarTranslucent={Platform.OS === 'ios'}
      {...props}
      onModalHide={handleModalHide}>
      <View
        style={[
          styles.contentStyle,
          contentStyle,
          {paddingBottom: androidKeyboardOffset > 0 ? 0 : inset.bottom},
        ]}>
        {children}
      </View>
      <Toast />
    </ReactNativeModal>
  );

  useEffect(() => {
    if (!usePortal || !portal) {
      return;
    }
    if (!shouldRenderInPortal) {
      if (registeredInPortalRef.current) {
        registeredInPortalRef.current = false;
        portal.removeModal(modalId);
      }
      return;
    }
    registeredInPortalRef.current = true;
    portal.upsertModal(modalId, modalNode);
  });

  useEffect(() => {
    if (!usePortal || !portal) {
      return;
    }
    return () => {
      if (registeredInPortalRef.current) {
        registeredInPortalRef.current = false;
        portal.removeModal(modalId);
      }
    };
  }, [modalId, portal, usePortal]);

  if (usePortal) {
    return null;
  }

  return modalNode;
};

const styles = StyleSheet.create({
  main: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  contentStyle: {
    alignItems: 'center',
    backgroundColor: colors.WHITE,
    justifyContent: 'space-around',
  },
});

export default memo(BottomModal);
