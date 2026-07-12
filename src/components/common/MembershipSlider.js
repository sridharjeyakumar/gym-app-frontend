import { StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { theme } from '../../constants/theme';

const MIN = 1;
const MAX = 500;

export default function MembershipSlider({ value, onChange }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>Membership Size</Text>
        <Text style={styles.value}>
          {MIN} - {value}
        </Text>
      </View>
      <Slider
        minimumValue={MIN}
        maximumValue={MAX}
        step={1}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={theme.colors.primary}
        maximumTrackTintColor={theme.colors.border}
        thumbTintColor={theme.colors.primary}
      />
      <View style={styles.captionRow}>
        <Text style={styles.caption}>Solo / Boutique</Text>
        <Text style={styles.caption}>Mega Complex</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: theme.spacing.md,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  label: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    fontWeight: '800',
  },
  captionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -theme.spacing.xs,
  },
  caption: {
    fontSize: 10,
    color: theme.colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
