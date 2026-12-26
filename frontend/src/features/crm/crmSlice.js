import { createSlice, nanoid } from "@reduxjs/toolkit";

// One-time bootstrap: import existing CRM records before Redux Persist takes over.
const LEGACY_KEYS = [
  "customers", "products", "suppliers", "tasks", "employees",
  "quotations", "performaInvoices", "purchaseOrders",
  "whatsappCampaigns", "whatsappTemplates", "whatsappContacts",
  "whatsappAccounts", "whatsappCampaignLogs", "whatsappGroups",
  "reminders",
];

function loadLegacyCollections() {
  if (typeof window === "undefined") return {};
  return LEGACY_KEYS.reduce((collections, key) => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) collections[key] = JSON.parse(raw);
    } catch (error) {
      console.warn(`Could not import legacy CRM data: ${key}`, error);
    }
    return collections;
  }, {});
}

const crmSlice = createSlice({
  name: "crm",
  initialState: { collections: loadLegacyCollections() },
  reducers: {
    setCollection: {
      reducer(state, action) {
        state.collections[action.payload.key] = action.payload.value;
      },
      prepare(key, value) {
        return { payload: { key, value } };
      },
    },
    addRecord: {
      reducer(state, action) {
        const { key, record, prepend } = action.payload;
        const current = state.collections[key];
        const rows = Array.isArray(current) ? current : [];
        state.collections[key] = prepend ? [record, ...rows] : [...rows, record];
      },
      prepare(key, record, prepend = true) {
        return { payload: { key, record: { id: record.id ?? nanoid(), ...record }, prepend } };
      },
    },
    updateRecord(state, action) {
      const { key, id, changes } = action.payload;
      const rows = state.collections[key];
      if (!Array.isArray(rows)) return;
      state.collections[key] = rows.map((row) =>
        String(row.id) === String(id) ? { ...row, ...changes } : row
      );
    },
    removeRecord(state, action) {
      const { key, id } = action.payload;
      const rows = state.collections[key];
      if (!Array.isArray(rows)) return;
      state.collections[key] = rows.filter((row) => String(row.id) !== String(id));
    },
  },
});

export const { setCollection, addRecord, updateRecord, removeRecord } = crmSlice.actions;
export const selectCollection = (state, key) => state.crm.collections[key] ?? [];
export default crmSlice.reducer;
