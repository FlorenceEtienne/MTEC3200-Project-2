import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';

import { BackLink, EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTemporaryAccount, type TemporaryAccountRole } from '@/contexts/temporary-account';
import { useTheme } from '@/hooks/use-theme';

export default function SignInScreen() {
  const { startTemporarySession } = useTemporaryAccount();
  const [role, setRole] = useState<TemporaryAccountRole>('attendee');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  function signIn() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatusMessage('Enter a valid email address.');
      return;
    }
    if (!password) {
      setStatusMessage('Enter a password.');
      return;
    }

    startTemporarySession({
      role,
      name: email.trim().split('@')[0],
      ...(role === 'organizer' ? { organization: 'Campus organizer' } : {}),
    });
    router.replace(role === 'attendee' ? '/attendee' : '/organizer');
  }

  return (
    <EventFlowPage>
      <BackLink label="‹ Choose an account" onPress={() => router.replace('/')} />
      <Eyebrow>Temporary demo access</Eyebrow>
      <PageTitle>Sign in</PageTitle>
      <ThemedText type="small" themeColor="textSecondary">
        Choose the pages you want to open. Demo credentials are not checked or saved.
      </ThemedText>

      <ThemedText type="smallBold" style={styles.sectionLabel}>
        Account type
      </ThemedText>
      <View style={styles.roleOptions}>
        <RoleOption
          label="Attendee"
          selected={role === 'attendee'}
          onPress={() => setRole('attendee')}
        />
        <RoleOption
          label="Organizer"
          selected={role === 'organizer'}
          onPress={() => setRole('organizer')}
        />
      </View>

      <View style={styles.fields}>
        <SignInField
          label="Email address"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.edu"
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <SignInField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          autoCapitalize="none"
          secureTextEntry
        />
      </View>

      <View style={styles.submitArea}>
        {statusMessage ? (
          <ThemedText type="small" themeColor="textSecondary" style={styles.status}>
            {statusMessage}
          </ThemedText>
        ) : null}
        <FlowButton label="Sign in" variant="primary" onPress={signIn} />
        <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
          Temporary demo sign-in only. Nothing is saved after you close the app.
        </ThemedText>
      </View>
    </EventFlowPage>
  );
}

function RoleOption({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.roleOption, selected && styles.selectedRoleOption]}>
      <ThemedText type="smallBold">{selected ? '◉' : '○'} {label}</ThemedText>
    </Pressable>
  );
}

function SignInField({
  label,
  value,
  onChangeText,
  placeholder,
  autoCapitalize,
  keyboardType,
  secureTextEntry = false,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  autoCapitalize: 'none';
  keyboardType?: 'email-address';
  secureTextEntry?: boolean;
}) {
  const theme = useTheme();
  return (
    <View style={styles.field}>
      <ThemedText type="smallBold" style={styles.fieldLabel}>
        {label}
      </ThemedText>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType ?? 'default'}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        secureTextEntry={secureTextEntry}
        value={value}
        style={[
          styles.input,
          {
            backgroundColor: theme.background,
            borderColor: theme.backgroundSelected,
            color: theme.text,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    marginTop: Spacing.four,
    marginBottom: Spacing.two,
  },
  roleOptions: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  roleOption: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D8D8E0',
    borderRadius: 9,
  },
  selectedRoleOption: {
    backgroundColor: '#EEEDF6',
    borderColor: '#5452A6',
  },
  fields: {
    gap: Spacing.three,
    marginTop: Spacing.four,
  },
  field: {
    gap: Spacing.one,
  },
  fieldLabel: {
    fontSize: 12,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: Spacing.three,
    fontSize: 14,
  },
  submitArea: {
    marginTop: 'auto',
    paddingTop: Spacing.five,
  },
  status: {
    marginBottom: Spacing.two,
    textAlign: 'center',
  },
  note: {
    marginTop: Spacing.one,
    textAlign: 'center',
  },
});
