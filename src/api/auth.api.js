import client from './client';

export function login({ identifier, password }) {
  return client.post('/auth/login', { identifier, password }).then((res) => res.data);
}

export function signup({ username, email, mobileNumber, password, gymId, location, totalMembers }) {
  return client
    .post('/auth/signup', { username, email, mobileNumber, password, gymId, location, totalMembers })
    .then((res) => res.data);
}

export function fetchCurrentUser() {
  return client.get('/auth/me').then((res) => res.data);
}

export function fetchGymOwners() {
  return client.get('/auth/gym-owners').then((res) => res.data);
}
