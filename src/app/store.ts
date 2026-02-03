import { configureStore, type Middleware } from '@reduxjs/toolkit';
import leadsReducer from '../features/leads/leadsSlice';

const STORAGE_KEY = 'mini-crm-state';

const loadState = (): { leads: ReturnType<typeof leadsReducer> } | undefined => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;

    const parsed = JSON.parse(raw) as unknown;

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'leads' in parsed
    ) {
      return parsed as { leads: ReturnType<typeof leadsReducer> };
    }

    return undefined;
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
    return undefined;
  }
};

const localStorageMiddleware: Middleware = (storeAPI) => (next) => (action) => {
  const result = next(action);

  try {
    const state = storeAPI.getState();
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ leads: state.leads })
    );
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }

  return result;
};

export const store = configureStore({
  reducer: {
    leads: leadsReducer, 
  },
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;