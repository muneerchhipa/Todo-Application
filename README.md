# Todo App

A simple todo list app — vanilla HTML, CSS, and JavaScript, no frameworks or build tools. Styled like a spiral-bound notepad.

## Files

| File         | Purpose                                             |
|--------------|------------------------------------------------------|
| `index.html` | Page structure                                       |
| `style.css`  | All styling (notepad theme: spiral holes, red margin rule, ruled lines) |
| `app.js`     | App logic (add, edit, update, delete)                |


## Features

- **Add** a task — type in the input and click **Add**
- **Edit** a task — click **Edit** next to a task to load it into the input, change the text, then click **Update**
- **Delete** a single task — click **Delete** next to it
- **Clear all** — removes every task at once
- Empty state — when the list is empty, the page shows "Nothing on the list yet…" automatically (pure CSS, no JS needed)

## How it works

- `getul` caches the `<ul id="ul">` element once, outside any function, so it isn't re-queried on every call.
- `editLi` tracks which `<li>` is currently being edited (`null` when nothing is being edited).
- `addTodo()` builds a new `<li>` with the input text plus a **Delete** and an **Edit** button, and appends it to the list.
- `delBtn(e)` removes the clicked button's parent `<li>`.
- `edtBtn(e)` stores the clicked button's parent `<li>` in `editLi` and loads its text into the input.
- `updateTodo()` writes the input's current value back into `editLi`'s text, then clears `editLi`.
- `deleteAll()` empties the list by clearing `#ul`'s `innerHTML`.

## Notes on the CSS

The delete and edit buttons are created dynamically in `app.js` without any class names, so `style.css` targets them structurally:

```css
#ul li > button:nth-of-type(1) { /* delete button — red */ }
#ul li > button:nth-of-type(2) { /* edit button — green */ }
```

This works because `app.js` always appends the delete button before the edit button. If that append order ever changes, these two rules would need to be swapped too.

## Possible next steps

- Persist tasks with `localStorage` so the list survives a page reload
- Add a "mark complete" checkbox with a strikethrough style
- Add a task counter (e.g. "3 tasks left")
- Keyboard support: press **Enter** in the input to add/update instead of clicking the button
