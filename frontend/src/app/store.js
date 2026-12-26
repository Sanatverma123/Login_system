
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
} from "redux-persist";

import crmReducer from "../features/crm/crmSlice";

// Custom LocalStorage adapter for Redux Persist
const storage = {
  getItem: async (key) => {
    return window.localStorage.getItem(key);
  },

  setItem: async (key, value) => {
    window.localStorage.setItem(key, value);
    return value;
  },

  removeItem: async (key) => {
    window.localStorage.removeItem(key);
  },
};

// Combine all Redux reducers
const rootReducer = combineReducers({
  crm: crmReducer,
});

// Redux Persist configuration
const persistConfig = {
  key: "crm-redux",
  version: 1,
  storage,
  whitelist: ["crm"],
};

// Persisted reducer
const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);

// Configure Redux Store
export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/REGISTER",
          "persist/PAUSE",
          "persist/PURGE",
          "persist/FLUSH",
        ],
      },
    }),
});

// Redux Persistor
export const persistor = persistStore(store);

// Temporary compatibility bridge for old CRM screens
let lastCustomers;

store.subscribe(() => {
  if (typeof window === "undefined") return;

  const customers =
    store.getState()?.crm?.collections?.customers;

  if (customers && customers !== lastCustomers) {
    lastCustomers = customers;

    try {
      window.localStorage.setItem(
        "customers",
        JSON.stringify(customers)
      );
    } catch (error) {
      console.warn(
        "Could not sync customer compatibility cache.",
        error
      );
    }
  }
});
