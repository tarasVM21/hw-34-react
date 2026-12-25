import { store } from './store';
import { fetchContacts, addContact, deleteContact } from './operations';
import { setFilter } from './filterSlice';
import { selectVisibleContacts } from './selectors';

jest.mock('../api', () => ({ contactsUrl: 'https://example.test/contacts' }));

const contact = { name: 'Anna', phone: '12345' };
const saved = { ...contact, id: '1' };
const originalFetch = global.fetch;
beforeEach(() => { global.fetch = jest.fn(); });
afterEach(() => { global.fetch = originalFetch; });

test('load, add, filter and delete contacts', async () => {
  global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [] });
  const task = store.dispatch(fetchContacts());
  expect(store.getState().contacts.isLoading).toBe(true);
  await task;
  expect(global.fetch).toHaveBeenCalledWith('https://example.test/contacts', {});
  global.fetch.mockResolvedValueOnce({ ok: true, json: async () => saved });
  await store.dispatch(addContact(contact));
  expect(global.fetch).toHaveBeenLastCalledWith('https://example.test/contacts',
    expect.objectContaining({ method: 'POST', body: JSON.stringify(contact) }));
  store.dispatch(setFilter('ANN'));
  expect(selectVisibleContacts(store.getState())).toEqual([saved]);
  store.dispatch(setFilter('Ivan'));
  expect(selectVisibleContacts(store.getState())).toEqual([]);
  global.fetch.mockResolvedValueOnce({ ok: true, status: 204 });
  await store.dispatch(deleteContact('1'));
  expect(global.fetch).toHaveBeenLastCalledWith('https://example.test/contacts/1', { method: 'DELETE' });
  expect(store.getState().contacts.items).toEqual([]);
});

test('failed delete preserves the contact and a retry clears the error', async () => {
  global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [saved] });
  await store.dispatch(fetchContacts());
  global.fetch.mockResolvedValueOnce({ ok: false, status: 500 });
  await store.dispatch(deleteContact('1'));
  expect(store.getState().contacts).toEqual({
    items: [saved], error: expect.stringContaining('500'), isLoading: false,
  });
  global.fetch.mockResolvedValueOnce({ ok: true });
  await store.dispatch(deleteContact('1'));
  expect(store.getState().contacts.error).toBeNull();
});
