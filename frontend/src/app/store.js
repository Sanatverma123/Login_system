import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import crmReducer from "../features/crm/crmSlice";

const rootReducer = combineReducers({
  crm: crmReducer,
});

const persistConfig = {
  key: "crm-redux",
  version: 1,
  storage,
  whitelist: ["crm"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE", "persist/REGISTER"],
      },
    }),
});

export const persistor = persistStore(store);

// Temporary compatibility bridge: older CRM screens still read the "customers"
// legacy key. Redux remains the source of truth for the migrated Customers module.
let lastCustomers;
store.subscribe(() => {
  if (typeof window === "undefined") return;
  const customers = store.getState()?.crm?.collections?.customers;
  if (customers && customers !== lastCustomers) {
    lastCustomers = customers;
    try {
      window.localStorage.setItem("customers", JSON.stringify(customers));
    } catch (error) {
      console.warn("Could not sync customer compatibility cache.", error);
    }
  }
});

