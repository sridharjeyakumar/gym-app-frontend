import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import ErrorText from '../../components/common/ErrorText';
import {
  fetchExercises,
  createExercise,
  updateExercise,
  deleteExercise,
} from '../../api/exercise.api';
import { getApiErrorMessage } from '../../utils/validators';
import { theme } from '../../constants/theme';

const EMPTY_FORM = {
  name: '',
  muscle: '',
  instructions: '',
  equipments: '',
  safety_info: '',
};

function buildImageFormPart(asset) {
  if (Platform.OS === 'web') {
    return asset.file;
  }
  return {
    uri: asset.uri,
    name: asset.fileName || `exercise-${Date.now()}.jpg`,
    type: asset.mimeType || 'image/jpeg',
  };
}

export default function ExercisesScreen() {
  const [exercises, setExercises] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [pickedAsset, setPickedAsset] = useState(null);
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const { exercises: data } = await fetchExercises();
      setExercises(data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to load exercises.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setExistingImageUrl('');
    setPickedAsset(null);
    setFormError('');
    setIsFormOpen(true);
  }

  function openEditForm(exercise) {
    setEditingId(exercise._id);
    setForm({
      name: exercise.name ?? '',
      muscle: exercise.muscle ?? '',
      instructions: exercise.instructions ?? '',
      equipments: (exercise.equipments ?? []).join(', '),
      safety_info: exercise.safety_info ?? '',
    });
    setExistingImageUrl(exercise.image ?? '');
    setPickedAsset(null);
    setFormError('');
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingId(null);
    setPickedAsset(null);
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handlePickImage() {
    setFormError('');
    try {
      if (Platform.OS !== 'web') {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          setFormError('Photo library permission is required to pick an image.');
          return;
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });

      if (!result.canceled && result.assets?.length) {
        setPickedAsset(result.assets[0]);
      }
    } catch (err) {
      setFormError(getApiErrorMessage(err, 'Unable to read the selected image.'));
    }
  }

  async function handleSave() {
    if (!form.name.trim() || !form.muscle.trim() || !form.instructions.trim()) {
      setFormError('Name, muscle, and instructions are required.');
      return;
    }

    setFormError('');
    setIsSaving(true);

    const formData = new FormData();
    formData.append('name', form.name.trim());
    formData.append('muscle', form.muscle.trim());
    formData.append('instructions', form.instructions.trim());
    formData.append('safety_info', form.safety_info.trim());
    formData.append(
      'equipments',
      JSON.stringify(
        form.equipments
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      )
    );

    try {
      if (pickedAsset) {
        const imagePart = buildImageFormPart(pickedAsset);
        if (Platform.OS === 'web') {
          formData.append('image', imagePart, pickedAsset.fileName || 'exercise.jpg');
        } else {
          formData.append('image', imagePart);
        }
      }

      if (editingId) {
        await updateExercise(editingId, formData);
      } else {
        await createExercise(formData);
      }
      closeForm();
      await load();
    } catch (err) {
      setFormError(getApiErrorMessage(err, 'Unable to save exercise.'));
    } finally {
      setIsSaving(false);
    }
  }

  function handleDelete(exercise) {
    Alert.alert('Delete Exercise', `Remove "${exercise.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteExercise(exercise._id);
            await load();
          } catch (err) {
            setError(getApiErrorMessage(err, 'Unable to delete exercise.'));
          }
        },
      },
    ]);
  }

  const previewUri = pickedAsset?.uri || existingImageUrl || null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Exercises</Text>
          <Text style={styles.subtitle}>{exercises.length} in library</Text>
        </View>
        <Button
          title={isFormOpen ? 'Close' : 'Add Exercise'}
          icon={isFormOpen ? 'close' : 'add'}
          onPress={() => (isFormOpen ? closeForm() : openCreateForm())}
        />
      </View>

      <ErrorText>{error}</ErrorText>

      <ScrollView style={styles.scroll}>
        {isFormOpen ? (
          <Card style={styles.formCard}>
            <Text style={styles.formTitle}>{editingId ? 'Edit Exercise' : 'New Exercise'}</Text>
            <ErrorText>{formError}</ErrorText>

            <View style={styles.imagePickerRow}>
              {previewUri ? (
                <Image source={{ uri: previewUri }} style={styles.imagePreview} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imagePlaceholderText}>No Image</Text>
                </View>
              )}
              <Button
                title={previewUri ? 'Change Image' : 'Pick Image'}
                variant="secondary"
                icon="image-outline"
                onPress={handlePickImage}
              />
            </View>

            <Input
              label="Name"
              value={form.name}
              onChangeText={(v) => updateField('name', v)}
              placeholder="Incline Hammer Curls"
            />
            <Input
              label="Muscle"
              value={form.muscle}
              onChangeText={(v) => updateField('muscle', v)}
              placeholder="biceps"
            />
            <Input
              label="Equipments (comma separated)"
              value={form.equipments}
              onChangeText={(v) => updateField('equipments', v)}
              placeholder="dumbbells, incline bench"
            />
            <Input
              label="Instructions"
              value={form.instructions}
              onChangeText={(v) => updateField('instructions', v)}
              placeholder="Step by step instructions"
              multiline
              numberOfLines={4}
              style={styles.multilineInput}
            />
            <Input
              label="Safety Info"
              value={form.safety_info}
              onChangeText={(v) => updateField('safety_info', v)}
              placeholder="Safety notes"
              multiline
              numberOfLines={3}
              style={styles.multilineInput}
            />
            <Button
              title={editingId ? 'Save Changes' : 'Create Exercise'}
              onPress={handleSave}
              loading={isSaving}
            />
          </Card>
        ) : null}

        {isLoading ? (
          <ActivityIndicator color={theme.colors.primary} size="large" style={styles.loader} />
        ) : (
          <>
            {exercises.map((exercise) => (
              <Card key={exercise._id} style={styles.exerciseCard}>
                <View style={styles.exerciseHeaderRow}>
                  {exercise.image ? (
                    <Image source={{ uri: exercise.image }} style={styles.exerciseThumb} />
                  ) : (
                    <View style={[styles.exerciseThumb, styles.exerciseThumbPlaceholder]}>
                      <Text style={styles.imagePlaceholderText}>No Image</Text>
                    </View>
                  )}
                  <View style={styles.exerciseHeaderText}>
                    <Text style={styles.exerciseName}>{exercise.name}</Text>
                    <Text style={styles.exerciseMuscle}>{exercise.muscle}</Text>
                  </View>
                </View>
                {exercise.equipments?.length ? (
                  <Text style={styles.exerciseMeta}>
                    Equipment: {exercise.equipments.join(', ')}
                  </Text>
                ) : null}
                <Text style={styles.exerciseInstructions} numberOfLines={3}>
                  {exercise.instructions}
                </Text>
                <View style={styles.exerciseActions}>
                  <Button title="Edit" variant="secondary" onPress={() => openEditForm(exercise)} />
                  <View style={styles.actionSpacer} />
                  <Button title="Delete" variant="secondary" onPress={() => handleDelete(exercise)} />
                </View>
              </Card>
            ))}
            {exercises.length === 0 ? (
              <Text style={styles.emptyText}>No exercises yet. Add the first one above.</Text>
            ) : null}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  scroll: {
    flex: 1,
  },
  formCard: {
    marginBottom: theme.spacing.md,
  },
  formTitle: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.primary,
    ...theme.heading,
    marginBottom: theme.spacing.md,
  },
  imagePickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  imagePreview: {
    width: 72,
    height: 72,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  imagePlaceholder: {
    width: 72,
    height: 72,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderText: {
    fontSize: 10,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  loader: {
    marginTop: theme.spacing.xl,
  },
  exerciseCard: {
    marginBottom: theme.spacing.md,
  },
  exerciseHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  exerciseThumb: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  exerciseThumbPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  exerciseHeaderText: {
    flex: 1,
  },
  exerciseName: {
    fontSize: theme.fontSize.md,
    fontWeight: '800',
    color: theme.colors.text,
  },
  exerciseMuscle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  exerciseMeta: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.xs,
  },
  exerciseInstructions: {
    fontSize: theme.fontSize.sm + 1,
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
  },
  exerciseActions: {
    flexDirection: 'row',
    marginTop: theme.spacing.md,
  },
  actionSpacer: {
    width: theme.spacing.md,
  },
  emptyText: {
    padding: theme.spacing.md,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
});
