import { createAsyncThunk } from '@reduxjs/toolkit';
import { contactsUrl } from '../api';

async function request(path = '', options = {}) {
  if (!contactsUrl) throw new Error('Set your MockAPI contacts URL in src/api.js.');
  const response = await fetch(contactsUrl.replace(/\/+$/, '') + path, options);
  if (!response.ok) throw new Error(`Request failed (HTTP ${response.status}).`);
  if (options.method !== 'DELETE') return response.json();
}

// Keep the single loading flag accurate, including in React StrictMode.
const options = { condition: (_, { getState }) => !getState().contacts.isLoading };

export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async () => {
    const contacts = await request();
    if (!Array.isArray(contacts)) throw new Error('Expected a contacts list.');
    return contacts;
  },
  options
);

export const addContact = createAsyncThunk(
  'contacts/addContact',
  ({ name, phone }) => request('', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone }),
  }),
  options
);

export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async id => {
    await request('/' + encodeURIComponent(id), { method: 'DELETE' });
    return id;
  },
  options
);
