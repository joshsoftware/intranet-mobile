import React, {
  createContext,
  PropsWithChildren,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Keyboard,
  LayoutChangeEvent,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

interface ModalPortalStore {
  upsertModal: (id: string, node: ReactNode) => void;
  removeModal: (id: string) => void;
  subscribe: (listener: () => void) => () => void;
  getEntries: () => Array<[string, ReactNode]>;
  androidKeyboardOffset: number;
}

const ModalPortalContext = createContext<ModalPortalStore | null>(null);

export const ModalPortalProvider = ({children}: PropsWithChildren) => {
  const modalsRef = useRef(new Map<string, ReactNode>());
  const listenersRef = useRef(new Set<() => void>());
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [portalHeight, setPortalHeight] = useState(0);
  const baseHeightRef = useRef(0);
  const lastWidthRef = useRef(0);
  const keyboardHeightRef = useRef(0);

  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }

    const showSub = Keyboard.addListener('keyboardDidShow', event => {
      const nextHeight = event.endCoordinates?.height ?? 0;
      keyboardHeightRef.current = nextHeight;
      setKeyboardHeight(nextHeight);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      keyboardHeightRef.current = 0;
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    if (Platform.OS !== 'android') {
      return;
    }
    const {width, height} = event.nativeEvent.layout;
    if (Math.abs(width - lastWidthRef.current) > 1) {
      lastWidthRef.current = width;
      baseHeightRef.current = height;
    } else if (keyboardHeightRef.current === 0) {
      baseHeightRef.current = Math.max(baseHeightRef.current, height);
    }
    setPortalHeight(prev => (Math.abs(prev - height) > 1 ? height : prev));
  }, []);

  const shrunkBy =
    baseHeightRef.current > 0 && portalHeight > 0
      ? Math.max(0, baseHeightRef.current - portalHeight)
      : 0;

  // Fallback for API 35+ if the window did not already shrink by keyboardHeight.
  // Ignore < 100dp insets (e.g. stylus toolbar / floating IME) so modals stay anchored.
  const androidKeyboardOffset = useMemo(() => {
    if (
      Platform.OS !== 'android' ||
      Number(Platform.Version) < 35 ||
      keyboardHeight < 100 ||
      shrunkBy >= keyboardHeight - 4
    ) {
      return 0;
    }
    return Math.max(0, keyboardHeight + insets.bottom - shrunkBy);
  }, [insets.bottom, keyboardHeight, shrunkBy]);

  const store = useMemo<ModalPortalStore>(() => {
    const notify = () => {
      listenersRef.current.forEach(listener => listener());
    };

    return {
      upsertModal: (id: string, node: ReactNode) => {
        modalsRef.current.set(id, node);
        notify();
      },
      removeModal: (id: string) => {
        if (modalsRef.current.delete(id)) {
          notify();
        }
      },
      subscribe: (listener: () => void) => {
        listenersRef.current.add(listener);
        return () => {
          listenersRef.current.delete(listener);
        };
      },
      getEntries: () => Array.from(modalsRef.current.entries()),
      androidKeyboardOffset,
    };
  }, [androidKeyboardOffset]);

  return (
    <ModalPortalContext.Provider value={store}>
      <View style={styles.provider} onLayout={handleLayout}>
        {children}
      </View>
    </ModalPortalContext.Provider>
  );
};

export const ModalPortalOutlet = () => {
  const store = useContext(ModalPortalContext);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!store) {
      return;
    }
    return store.subscribe(() => setTick(t => t + 1));
  }, [store]);

  if (!store) {
    return null;
  }

  const entries = store.getEntries();
  if (entries.length === 0) {
    return null;
  }

  return (
    <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, styles.outlet]}>
      {entries.map(([id, node]) => (
        <React.Fragment key={id}>{node}</React.Fragment>
      ))}
    </View>
  );
};

export const useModalPortal = () => useContext(ModalPortalContext);

const styles = StyleSheet.create({
  provider: {
    flex: 1,
  },
  outlet: {
    zIndex: 999,
  },
});
