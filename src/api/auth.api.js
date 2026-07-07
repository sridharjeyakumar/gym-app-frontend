import client from './client';

export function login({ email, password }) {
  return client.post('/auth/login', { email, password }).then((res) => res.data);
}

export function signup({ name, email, password }) {
  return client.post('/auth/signup', { name, email, password }).then((res) => res.data);
}

export function fetchCurrentUser() {
  return client.get('/auth/me').then((res) => res.data);
}
