# Proof-of-Skill — Reusable Frontend Components

## Layout Components
- **`Navbar`** (`src/components/layout/Navbar.jsx`): Top bar with mobile menu toggle, brand link, user email, and Settings link. Props: `onMenuToggle`, `userEmail`.
- **`Sidebar`** (`src/components/layout/Sidebar.jsx`): Responsive workspace navigation for all PRD modules. Props: `isOpen`, `onClose`.
- **`MainLayout`** (`src/layouts/MainLayout.jsx`): Authenticated shell combining `Navbar`, `Sidebar`, and main content area. Props: `children`, `userEmail`.
- **`AuthLayout`** (`src/layouts/AuthLayout.jsx`): Centered card layout for login/registration. Props: `children`, `title`, `subtitle`.

## Common Components (`src/components/common/`)
- **`Button.jsx`**: `variant` (`primary`, `secondary`, `ghost`, `danger`), `size` (`sm`, `md`, `lg`), `disabled`, `type`, `className`.
- **`Input.jsx`**: `label`, `id`, `error`, `helperText`, `className`, plus standard `<input>` props.
- **`StatusBadge.jsx`**: `status` (`Self-Reported`, `Unverified`, `Partially Verified`, `Verified`, `Missing`), `className`.
- **`Modal.jsx`**: `isOpen`, `onClose`, `onConfirm`, `title`, `description`, `children`, `confirmLabel`, `cancelLabel`, `confirmVariant`. Supports click-outside to close.
- **`Loader.jsx`**: `label`, `size` (`sm`, `md`, `lg`).
- **`EmptyState.jsx`**: `title`, `description`, `actionLabel`, `onAction`.
- **`ErrorState.jsx`**: `title`, `message`, `onRetry`.
- **`PageHeader.jsx`**: `title`, `description`, `actions`.
- **`Card.jsx`**: `children`, `className`, `padding`.
- **`Dropdown.jsx`**: `label`, `id`, `options` (`[{ value, label }]`), `value`, `onChange`, `className`.

