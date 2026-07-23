import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import ErrorText from '../../components/common/ErrorText';
import { fetchGymOwners } from '../../api/auth.api';
import { getApiErrorMessage } from '../../utils/validators';
import { theme } from '../../constants/theme';

const COLUMNS = [
  { key: 'username', label: 'Username', width: 140 },
  { key: 'email', label: 'Email', width: 200 },
  { key: 'mobileNumber', label: 'Mobile', width: 130 },
  { key: 'gymId', label: 'Gym ID', width: 120 },
  { key: 'location', label: 'Location', width: 120 },
  { key: 'totalMembers', label: 'Members', width: 100 },
];

export default function GymOwnersScreen() {
  const [owners, setOwners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const { users } = await fetchGymOwners();
      setOwners(users);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to load gym owners.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gym Owners</Text>
        <Text style={styles.subtitle}>{owners.length} registered</Text>
      </View>

      <ErrorText>{error}</ErrorText>

      {isLoading ? (
        <ActivityIndicator color={theme.colors.primary} size="large" style={styles.loader} />
      ) : (
        <Card style={styles.tableCard}>
          <ScrollView horizontal showsHorizontalScrollIndicator>
            <View>
              <View style={[styles.row, styles.headerRow]}>
                {COLUMNS.map((col) => (
                  <Text key={col.key} style={[styles.headerCell, { width: col.width }]}>
                    {col.label}
                  </Text>
                ))}
              </View>
              <ScrollView>
                {owners.map((owner) => (
                  <View key={owner._id} style={styles.row}>
                    {COLUMNS.map((col) => (
                      <Text key={col.key} style={[styles.cell, { width: col.width }]}>
                        {String(owner[col.key] ?? '-')}
                      </Text>
                    ))}
                  </View>
                ))}
                {owners.length === 0 ? (
                  <Text style={styles.emptyText}>No gym owners registered yet.</Text>
                ) : null}
              </ScrollView>
            </View>
          </ScrollView>
        </Card>
      )}

      <View style={styles.footer}>
        <Button title="Refresh" variant="secondary" onPress={load} loading={isLoading} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.fontSize.xl,
    color: theme.colors.text,
    ...theme.heading,
  },
  subtitle: {
    fontSize: theme.fontSize.sm + 1,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.xs,
  },
  tableCard: {
    flex: 1,
    padding: 0,
    overflow: 'hidden',
  },
  loader: {
    marginTop: theme.spacing.xl,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerRow: {
    backgroundColor: theme.colors.surface,
  },
  headerCell: {
    padding: theme.spacing.sm,
    fontSize: theme.fontSize.sm,
    fontWeight: '800',
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cell: {
    padding: theme.spacing.sm,
    fontSize: theme.fontSize.sm + 1,
    color: theme.colors.text,
  },
  emptyText: {
    padding: theme.spacing.md,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    marginTop: theme.spacing.md,
  },
});
