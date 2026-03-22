# Alert Button Toolbar

This project demonstrates how to pass data through React props, including the special `children` prop, and how to execute logic through click event handlers.

## Assignment Goals

1. Build an `AlertButton` component that receives `message` and `children` props.
2. Trigger `alert(message)` when the button is clicked.
3. Render `children` as the visible button text.
4. Build a `Toolbar` component that renders multiple `AlertButton` instances with unique messages and labels.

## Implementation Summary

- `AlertButton` uses an `onClick` handler to call `alert(message)`.
- `Toolbar` renders three buttons (`Play`, `Upload`, `Save`) with distinct messages.
- `App` renders the toolbar.

Core implementation is in `src/App.jsx`.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## Test Cases for Presentation

Test file: `src/App.test.jsx`

### Normal Cases (3)

1. Renders all toolbar buttons with expected labels (`Play`, `Upload`, `Save`).
2. Clicking `Play` triggers `alert("Playing your next track")`.
3. Clicking `Upload` triggers `alert("Uploading your file")`.

### Edge Cases (3)

1. Empty `message` prop still calls `alert("")`.
2. Missing `children` still renders a clickable button and alerts the provided message.
3. Special characters in `message` are passed to `alert()` unchanged.

## Latest Verification Result

- Command run: `npm test`
- Test files: `1 passed`
- Tests: `6 passed`
