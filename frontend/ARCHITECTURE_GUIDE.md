# CRM Component Architecture and Form Validation

## Shared components

Reusable UI components live in `src/components/`:

- `Button.jsx` — shared button styles and loading/disabled behavior.
- `common/PageHeading.jsx` — shared page title, description, leading control, and action slot.
- `common/DataTable.jsx` — shared accessible table wrapper; table rows remain page-specific so each module can keep its own actions and expanded details.
- `common/RHFForm.jsx` — shared React Hook Form integration used by the CRM forms.
- `ErrorBoundary/ErrorBoundary.jsx` — reusable crash boundary with retry and reload fallback.

The common components are intentionally additive. Existing page folders, routes, Redux slices, and storage keys are retained.

## React Hook Form flow

`react-hook-form` is added as an app dependency. After extracting the ZIP, open a terminal in `frontend` and run `npm install` once so the new package is installed in your local `node_modules`.

1. A page wraps its existing HTML form with `RHFForm`.
2. `RHFForm` registers named `input`, `select`, and `textarea` elements with `useForm`.
3. Existing controlled `value` and `onChange` handlers are preserved. The wrapper calls both React Hook Form and the page's existing handler.
4. On submit, the wrapper synchronizes the current DOM form values with React Hook Form, then runs its validation before calling the existing save handler.
5. Invalid fields show a red border and an accessible error summary at the top of the form.

Example:

```jsx
<RHFForm
  onSubmit={handleSave}
  rules={{
    email: {
      required: "Email is required.",
      pattern: {
        value: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/,
        message: "Enter a valid email address.",
      },
    },
  }}
>
  <input name="email" type="email" required />
  <button type="submit">Save</button>
</RHFForm>
```

Every field that needs React Hook Form validation must have a stable `name`. Native `required`, `min`, `max`, `minLength`, and `maxLength` attributes are converted to React Hook Form rules. Email, phone/mobile, password, and non-negative numeric fields also receive shared defaults. Business-specific checks (for example, selected invoice products or scheduled campaign recipients) remain in the existing submit handlers.

## Error boundaries

- `src/main.jsx` mounts a root Error Boundary around Redux Provider and the app.
- `src/App.jsx` mounts a route-tree boundary and wraps each route element in its own Error Boundary, so a rendering failure is isolated to that page.

A rendering error displays a fallback screen with **Try again** and **Reload CRM**. The fallback does not clear LocalStorage or Redux Persist data. Error Boundaries catch React rendering/lifecycle errors; they do not automatically catch event-handler exceptions, rejected network requests, or other asynchronous errors. Those still need normal `try/catch` or async error handling.

## Current rollout

The reusable table wrapper is used by the CRM listing screens (Customers, Products, Suppliers, Tasks, Employees, Invoices, Quotations, Purchase Orders, and WhatsApp lists). The shared page heading and button components are used by multiple create pages. All existing HTML form elements in the app have been migrated to the shared `RHFForm` wrapper, including the profile/password modals and the custom quotation/campaign create flows.
