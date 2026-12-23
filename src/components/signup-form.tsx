import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';

import { BackLink, EventFlowPage, Eyebrow, FlowButton, PageTitle } from '@/components/event-flow-ui';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTemporaryAccount, type TemporaryAccountRole } from '@/contexts/temporary-account';
import { useTheme } from '@/hooks/use-theme';

export function SignupForm({ accountType }: { accountType: TemporaryAccountRole }) {
  const theme = useTheme();
  const { startTemporarySession } = useTemporaryAccount();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const isOrganizer = accountType === 'organizer';
  const title = isOrganizer ? 'Organizer sign-up' : 'Attendee sign-up';

  function submitForm() {
    if (!fullName.trim()) {
      setStatusMessage('Enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatusMessage('Enter a valid email address.');
      return;
    }
    if (isOrganizer && !organization.trim()) {
      setStatusMessage('Enter your organization name.');
      return;
    }
    if (!password) {
      setStatusMessage('Enter a password.');
      return;
    }
    startTemporarySession({
      role: accountType,
      name: fullName.trim(),
      ...(isOrganizer ? { organization: organization.trim() } : {}),
    });
    router.replace(accountType === 'attendee' ? '/attendee' : '/organizer');
  }

  return (
    <EventFlowPage>
      <BackLink label="‹ Account type" onPress={() => router.replace('/')} />
      <Eyebrow>{`Sign up / ${accountType}`}</Eyebrow>
      <PageTitle>{title}</PageTitle>
      <ThemedText type="small" themeColor="textSecondary">
        {isOrganizer
          ? 'Create an account to host campus events.'
          : 'Create an account to discover campus events.'}
      </ThemedText>

      <View style={styles.fields}>
        <FormField
          label="Full name"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter your full name"
          autoCapitalize="words"
        />
        <FormField
          label="Email address"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.edu"
          autoCapitalize="none"
          keyboardType="email-address"
        />
        {isOrganizer && (
          <FormField
            label="Organization name"
            value={organization}
            onChangeText={setOrganization}
            placeholder="Enter your club or department"
            autoCapitalize="words"
          />
        )}
        <FormField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Create a password"
          secureTextEntry
          autoCapitalize="none"
        />
      </View>

      <View style={styles.submitArea}>
        {statusMessage ? (
          <ThemedText
            accessibilityLiveRegion="polite"
            type="small"
            themeColor="textSecondary"
            style={styles.statusMessage}>
            {statusMessage}
          </ThemedText>
        ) : null}
        <FlowButton
          label={`Create ${accountType} account`}
          variant="primary"
          onPress={submitForm}
        />
        <ThemedText type="small" themeColor="textSecondary" style={styles.note}>
          Temporary demo signup only. Nothing is saved after you close the app.
        </ThemedText>
      </View>
    </EventFlowPage>
  );
}

function FormField({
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
  autoCapitalize: 'none' | 'words';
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
  statusMessage: {
    marginBottom: Spacing.two,
    textAlign: 'center',
  },
  note: {
    marginTop: Spacing.one,
    textAlign: 'center',
  },
});
