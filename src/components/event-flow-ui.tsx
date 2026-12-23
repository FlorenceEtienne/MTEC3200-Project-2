import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { PocketShareEvent } from '@/constants/events';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

export function EventFlowPage({
  children,
  headerAction,
}: {
  children: ReactNode;
  headerAction?: { label: string; onPress: () => void };
}) {
  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topBar}>
          <ThemedText type="smallBold">Campus Events</ThemedText>
          {headerAction ? (
            <Pressable
              accessibilityRole="button"
              onPress={headerAction.onPress}
              hitSlop={8}>
              <ThemedText type="small" themeColor="textSecondary">
                {headerAction.label}
              </ThemedText>
            </Pressable>
          ) : (
            <ThemedText type="small" themeColor="textSecondary">
              Event directory
            </ThemedText>
          )}
        </View>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.content}>{children}</View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <ThemedText type="smallBold" style={styles.eyebrow}>
      {children}
    </ThemedText>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <ThemedText type="subtitle" style={styles.pageTitle}>{children}</ThemedText>;
}

export function BackToEvent({ onPress }: { onPress: () => void }) {
  return <BackLink label="‹ Event details" onPress={onPress} />;
}

export function BackLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label.replace('‹ ', 'Back to ')}
      onPress={onPress}
      style={styles.backLink}>
      <ThemedText type="smallBold" style={styles.eyebrow}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

export function EventSummary({ event }: { event: PocketShareEvent }) {
  const theme = useTheme();
  return (
    <ThemedView type="background" style={[styles.summary, { borderColor: theme.backgroundSelected }]}>
      <Eyebrow>Event</Eyebrow>
      <ThemedText type="default" style={styles.summaryTitle}>
        {event.title}
      </ThemedText>
      <ThemedText type="small" style={styles.summaryDetails}>
        {event.dateTime.split(' · ')[0]}  ·  {event.time}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {event.location}
      </ThemedText>
    </ThemedView>
  );
}

export function FlowButton({
  label,
  onPress,
  variant = 'outline',
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  variant?: 'outline' | 'primary' | 'soft';
  disabled?: boolean;
}) {
  const theme = useTheme();
  const isPrimary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.flowButton,
        {
          backgroundColor: isPrimary
            ? '#45417C'
            : variant === 'soft'
              ? theme.backgroundElement
              : theme.background,
          borderColor: isPrimary ? '#45417C' : theme.backgroundSelected,
          opacity: disabled ? 0.55 : pressed ? 0.75 : 1,
        },
      ]}>
      <ThemedText
        type="smallBold"
        style={[styles.flowButtonLabel, isPrimary && styles.primaryButtonLabel]}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
  topBar: {
    minHeight: 58,
    paddingHorizontal: Spacing.four,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.three,
  },
  eyebrow: {
    color: '#5452A6',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    fontSize: 12,
  },
  backLink: {
    alignSelf: 'flex-start',
    marginBottom: Spacing.three,
  },
  pageTitle: {
    fontSize: 34,
    lineHeight: 40,
    marginTop: Spacing.one,
    marginBottom: Spacing.two,
  },
  summary: {
    borderWidth: 1,
    borderRadius: 12,
    padding: Spacing.three,
    marginTop: Spacing.three,
  },
  summaryTitle: {
    fontWeight: '700',
    marginTop: Spacing.one,
  },
  summaryDetails: {
    marginTop: Spacing.one,
  },
  flowButton: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flowButtonLabel: {
    color: '#45417C',
    textAlign: 'center',
  },
  primaryButtonLabel: {
    color: '#ffffff',
  },
});
