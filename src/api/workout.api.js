import client from './client';

export function fetchWorkouts() {
  return client.get('/workouts').then((res) => res.data);
}

export function createWorkout(payload) {
  return client.post('/workouts', payload).then((res) => res.data);
}
