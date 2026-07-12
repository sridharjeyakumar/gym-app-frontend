import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientBackground from './GradientBackground';
import { theme } from '../../constants/theme';

export default function Screen({ children, style, scroll = true }) {
  const Container = scroll ? ScrollView : SafeAreaView;
  const containerProps = scroll
    ? { contentContainerStyle: [styles.container, style], keyboardShouldPersistTaps: 'handled' }
    : { style: [styles.container, style] };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <Container {...containerProps}>{children}</Container>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.md,
  },
});
