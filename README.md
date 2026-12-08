# todo-web

A task list web app written in plain HTML, CSS and JavaScript, with no libraries or build step.

**Live demo:** https://stepan-kulakov.github.io/todo-web/

## Features

- Add tasks (Enter or the Add button), with validation for empty and too long (over 100 characters) text
- Mark tasks as done, delete tasks, clear all completed tasks
- Filters: All, Active, Done
- Counter of the tasks that are left
- Tasks are saved in the browser (`localStorage`) and are still there after a reload

## How to run

Open `index.html` in a browser. No installation is needed.

## How it works

- `index.html` contains the page structure, `style.css` the styles, `app.js` the logic.
- The tasks are stored in one array of objects (`id`, `text`, `done`). Every change (add, toggle, delete, clear) updates the array, saves it to `localStorage` and draws the list again with `render()`.
- Clicks on checkboxes and Delete buttons are handled by one listener on the whole list (event delegation), so it also works for tasks added later.
- Task text is inserted with `textContent`, not `innerHTML`, so typed HTML code is shown as text and cannot run as a script.

## Limitations

- The data is stored only in one browser on one device.
- Tasks cannot be edited after they are created.

## Technologies

HTML, CSS, JavaScript (no frameworks), localStorage, GitHub Pages