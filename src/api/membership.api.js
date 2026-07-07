import client from './client';

export function fetchMembership() {
  return client.get('/memberships/me').then((res) => res.data);
}
