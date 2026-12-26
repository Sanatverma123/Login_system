# Redux integration (Phase 1)

This CRM now has a Redux Toolkit store with Redux Persist.

## Flow

1. A React page reads shared state with `useSelector`.
2. The page dispatches an action such as `addRecord`, `updateRecord`, or `removeRecord`.
3. The CRM slice updates the Redux state.
4. Redux Persist saves the state under the `crm-redux` storage key.
5. On refresh, Redux Persist rehydrates the store.

## Existing data migration

On the first Redux launch, `src/features/crm/crmSlice.js` imports existing JSON arrays from the old LocalStorage keys into Redux. Existing keys are not removed. The first fully migrated module is **Customers** (list, add, edit, delete).

A small temporary compatibility bridge mirrors Redux Customers into the old `customers` key because some not-yet-migrated modules still read that key. Redux is the source of truth for the Customers screen.

## Current migration status

- Redux Toolkit + React Redux + Redux Persist: configured.
- Existing CRM data bootstrap: configured for customers, products, suppliers, tasks, employees, quotations, performa invoices, purchase orders, WhatsApp data, and reminders.
- Customers CRUD: migrated to Redux.
- Other modules: still use their existing LocalStorage code and will be migrated module-by-module. Their original data and behavior are intentionally left unchanged in this phase.

## Install and run

From the `frontend` directory:

```bash
npm install
npm run dev
```

The dependency list now includes Redux Toolkit, React Redux, and Redux Persist. Run `npm install` (not `npm ci`) once so npm refreshes `package-lock.json` with the new dependencies.

## Important

Do not manually delete the old CRM LocalStorage keys or the `crm-redux` key during migration. Keep a backup before testing. Redux Persist uses browser LocalStorage internally; the goal is to manage app state through Redux rather than calling LocalStorage directly from every page.
