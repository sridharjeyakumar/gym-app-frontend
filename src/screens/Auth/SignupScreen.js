import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Card from '../../components/common/Card';
import BrandHeader from '../../components/common/BrandHeader';
import FeatureBadge from '../../components/common/FeatureBadge';
import SectionHeader from '../../components/common/SectionHeader';
import Input from '../../components/common/Input';
import MembershipSlider from '../../components/common/MembershipSlider';
import Button from '../../components/common/Button';
import ErrorText from '../../components/common/ErrorText';
import { useAuth } from '../../hooks/useAuth';
import {
  isValidUsername,
  isValidMobileNumber,
  isValidEmail,
  isValidPassword,
  isNonEmpty,
  getApiErrorMessage,
} from '../../utils/validators';
import { theme } from '../../constants/theme';

export default function SignupScreen({ navigation }) {
  const { signup } = useAuth();
  const [username, setUsername] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gymId, setGymId] = useState('');
  const [location, setLocation] = useState('');
  const [totalMembers, setTotalMembers] = useState(25);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate() {
    if (!isValidUsername(username)) return 'Username must be at least 3 characters.';
    if (!isValidMobileNumber(mobileNumber)) return 'Enter a valid mobile number.';
    if (!isValidEmail(email)) return 'Enter a valid email address.';
    if (!isValidPassword(password)) return 'Password must be at least 6 characters.';
    if (!isNonEmpty(gymId)) return 'Gym ID is required.';
    if (!isNonEmpty(location)) return 'Location is required.';
    return '';
  }

  async function handleSignup() {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      await signup({ username, mobileNumber, email, password, gymId, location, totalMembers });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to sign up. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Screen>
      <BrandHeader tagline="Reverse_Eng_v.4.2" />

      <Text style={styles.hero}>
        Push Beyond{'\n'}
        <Text style={styles.heroAccent}>The Limit.</Text>
      </Text>
      <Text style={styles.heroSubtitle}>
        Join the world's most aggressive training ecosystem. Data-driven, precision engineered,
        and uncompromisingly elite.
      </Text>

      <FeatureBadge
        icon="stats-chart-outline"
        eyebrow="Real-Time Telemetry"
        title="Advanced Stat Tracking"
      />
      <FeatureBadge
        icon="people-outline"
        eyebrow="Elite Network"
        title="Global Athlete Social Hub"
      />

      <Card style={styles.formCard}>
        <ErrorText>{error}</ErrorText>

        <SectionHeader icon="person-outline" title="Personal Profile" />
        <Input label="Username" icon="person-outline" value={username} onChangeText={setUsername} placeholder="elite_athlete_01" autoCapitalize="none" />
        <Input label="Mobile Number" icon="call-outline" value={mobileNumber} onChangeText={setMobileNumber} placeholder="+1 (555) 000-0000" keyboardType="phone-pad" />
        <Input label="Email Address" icon="mail-outline" value={email} onChangeText={setEmail} placeholder="performance@kinetic.io" autoCapitalize="none" keyboardType="email-address" />

        <SectionHeader icon="shield-checkmark-outline" title="Security" />
        <Input label="Password" icon="lock-closed-outline" value={password} onChangeText={setPassword} placeholder="••••••••••" secureTextEntry />

        <SectionHeader icon="swap-horizontal-outline" title="Gym Details" />
        <Input label="Gym ID" icon="business-outline" value={gymId} onChangeText={setGymId} placeholder="KINETIC-NYC-01" autoCapitalize="characters" />
        <Input label="Location" icon="location-outline" value={location} onChangeText={setLocation} placeholder="Manhattan, NY" />
        <MembershipSlider value={totalMembers} onChange={setTotalMembers} />

        <Button title="Start Your Journey" icon="arrow-forward" onPress={handleSignup} loading={isSubmitting} />

        <Text style={styles.terms}>
          By signing up, you agree to the Terms of War and Data Protocols.
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already registered? </Text>
          <Text style={styles.footerLink} onPress={() => navigation.navigate('Login')}>
            Log In
          </Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    color: theme.colors.text,
    fontSize: theme.fontSize.xl,
    ...theme.heading,
    marginBottom: theme.spacing.xs,
  },
  heroAccent: {
    color: theme.colors.primary,
  },
  heroSubtitle: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm + 1,
    marginBottom: theme.spacing.md,
  },
  formCard: {
    marginTop: theme.spacing.md,
  },
  terms: {
    color: theme.colors.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: theme.spacing.md,
  },
  footerText: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm + 1,
  },
  footerLink: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.sm + 1,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
});
