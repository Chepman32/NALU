import {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {NaluText} from './components/common/NaluText';
import {RootNavigator} from './navigation/RootNavigator';
import {linking} from './navigation/linking';
import {migrationService} from './services/migrationService';
import {useNaluStore} from './store/useNaluStore';
import {color} from './theme';

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: color.background,
    card: color.surface,
    text: color.onSurface,
    border: 'rgba(232,236,244,0.1)',
    primary: color.primary,
    notification: color.info,
  },
};

export const App = () => {
  const hydrated = useNaluStore(state => state.hydrated);
  const markHydrated = useNaluStore(state => state.markHydrated);
  const [migrationError, setMigrationError] = useState<string | null>(null);

  useEffect(() => {
    if (!hydrated) {
      markHydrated();
    }
  }, [hydrated, markHydrated]);

  useEffect(() => {
    let mounted = true;

    migrationService.runSafetyCheck().then(result => {
      if (!mounted) {
        return;
      }
      if (!result.ok && result.recoverable) {
        setMigrationError(result.message ?? 'Migration issue');
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  if (!hydrated) {
    return (
      <View style={styles.loaderWrap}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator color={color.primary} />
      </View>
    );
  }

  if (migrationError) {
    return (
      <View style={styles.errorWrap}>
        <StatusBar barStyle="light-content" />
        <View style={styles.errorCard}>
          <View>
            <ActivityIndicator color={color.warning} />
          </View>
          <View style={styles.errorTextWrap}>
            <NaluText variant="headline">Could not load local data</NaluText>
            <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
              {migrationError}
            </NaluText>
          </View>
          <Pressable
            style={styles.resetButton}
            onPress={() => {
              migrationService.resetToSafeDefaults();
              setMigrationError(null);
            }}>
            <NaluText variant="caption1" colorOverride={color.onPrimary}>
              Reset and start fresh
            </NaluText>
          </Pressable>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => setMigrationError(null)}>
            <NaluText variant="caption1">Try again</NaluText>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor={color.background} />
        <NavigationContainer theme={navTheme} linking={linking}>
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  loaderWrap: {
    flex: 1,
    backgroundColor: color.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorWrap: {
    flex: 1,
    backgroundColor: color.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorCard: {
    width: '100%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(231,76,60,0.45)',
    backgroundColor: color.surface,
    padding: 20,
    gap: 12,
  },
  errorTextWrap: {
    gap: 4,
  },
  resetButton: {
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: color.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
