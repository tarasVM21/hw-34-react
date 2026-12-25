import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { fetchContacts, addContact, deleteContact } from './operations';

const operations = [fetchContacts, addContact, deleteContact];
const matches = status => isAnyOf(...operations.map(operation => operation[status]));

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: { items: [], isLoading: false, error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      })
      .addMatcher(matches('pending'), state => {
        state.isLoading = true;
        state.error = null;
      })
      .addMatcher(matches('fulfilled'), state => {
        state.isLoading = false;
      })
      .addMatcher(matches('rejected'), (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Request failed.';
      });
  },
});

export const contactsReducer = contactsSlice.reducer;
