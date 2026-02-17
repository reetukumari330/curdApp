# CRUD Application

A professional, schema-driven React CRUD application for managing users. Built with React 19, TypeScript, Tailwind CSS v4, and JSONPlaceholder mock API.

## 🚀 Live Demo

> Deploy to Vercel/Netlify and add your link here.

## ✨ Features

- **Full CRUD Operations** — Create, Read, Update, Delete users
- **Schema-Driven Forms** — Fields are configured in a single file; adding a new field requires zero UI changes
- **Real-time Validation** — Per-field validation on blur and full form validation on submit
- **Toast Notifications** — Success, error, info, and warning toasts with auto-dismiss
- **Pagination** — Client-side pagination with smart page controls
- **Search** — Filter users across all fields in real time
- **Loading & Error States** — Spinners, error messages, and retry functionality
- **Responsive Design** — Works seamlessly on mobile, tablet, and desktop
- **TypeScript** — Full type safety across the entire codebase
- **Modern UI** — Dark theme with glassmorphism, gradients, and micro-animations

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| TypeScript | Type safety |
| Vite 7 | Build tool |
| Tailwind CSS v4 | Styling |
| JSONPlaceholder | Mock REST API |

## 📦 Setup Instructions

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd crud-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🔌 Adding New Fields

Adding a new field to the user form is a **one-line change**. Open `src/config/formConfig.ts` and add a new entry to the `userFields` array:

### Example: Add "Date of Birth"

```ts
// src/config/formConfig.ts
export const userFields: FieldConfig[] = [
  // ... existing fields
  {
    name: 'dob',
    label: 'Date of Birth',
    type: 'date',
    required: false,
    placeholder: 'Select date',
  },
];
```

### Example: Add "Address" (full-width textarea)

```ts
{
  name: 'address',
  label: 'Address',
  type: 'textarea',
  required: false,
  placeholder: 'Enter full address',
  gridSpan: 2,  // spans full width
},
```

### Example: Add "Role" (dropdown)

```ts
{
  name: 'role',
  label: 'Role',
  type: 'select',
  required: true,
  options: [
    { label: 'Admin', value: 'admin' },
    { label: 'Editor', value: 'editor' },
    { label: 'Viewer', value: 'viewer' },
  ],
},
```

That's it — the form, table, validation, and API integration will all adapt automatically. No other files need to be modified.

## 🏗️ Architecture

```
src/
├── config/
│   └── formConfig.ts        ← Extensibility point (field schema)
├── services/
│   └── api.ts                ← API layer (JSONPlaceholder)
├── hooks/
│   ├── useUsers.ts           ← User CRUD state management
│   ├── useToast.ts           ← Toast notification logic
│   └── usePagination.ts      ← Pagination logic
├── components/
│   ├── DynamicForm.tsx       ← Schema-driven form renderer
│   ├── UserTable.tsx         ← Data table (auto-adapts to schema)
│   ├── Modal.tsx             ← Reusable modal
│   ├── Toast.tsx             ← Toast notifications
│   ├── Pagination.tsx        ← Pagination controls
│   ├── ConfirmDialog.tsx     ← Delete confirmation
│   └── Spinner.tsx           ← Loading indicator
├── pages/
│   └── UsersPage.tsx         ← Main page orchestrating components
├── types/
│   └── index.ts              ← TypeScript definitions
├── App.tsx
├── main.tsx
└── index.css
```

## 📝 Design Decisions

1. **Schema-Driven Architecture**: The `formConfig.ts` defines all fields as data. Both `DynamicForm` and `UserTable` iterate over this config, meaning a single source of truth drives both form rendering and table columns.

2. **Custom Hooks over State Libraries**: Using `useUsers`, `useToast`, and `usePagination` hooks keeps logic cleanly separated without the overhead of Redux or Zustand.

3. **Optimistic UI Updates**: Since JSONPlaceholder doesn't persist data, create/update/delete operations optimistically update local state while still making real API calls.

4. **Tailwind CSS v4**: Uses the new Vite plugin approach (`@tailwindcss/vite`) instead of PostCSS, with `@utility` directives for custom animations.

5. **No External UI Library**: Custom components give full control over theming and behavior while keeping the bundle lightweight.

## 🔑 Mock API Note

This app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) as a mock API. Mutations (POST, PUT, DELETE) are simulated — the API responds with success but doesn't actually persist changes. The app handles this by managing state locally after API confirmation.

## 📄 License

MIT
