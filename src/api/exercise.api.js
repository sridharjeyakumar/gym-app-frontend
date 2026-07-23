import client from './client';

export function fetchExercises() {
  return client.get('/exercises').then((res) => res.data);
}

export function createExercise(formData) {
  return client.post('/exercises', formData).then((res) => res.data);
}

export function updateExercise(id, formData) {
  return client.put(`/exercises/${id}`, formData).then((res) => res.data);
}

export function deleteExercise(id) {
  return client.delete(`/exercises/${id}`).then((res) => res.data);
}
