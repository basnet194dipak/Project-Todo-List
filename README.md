# Todo Manager

A browser-based project and todo manager built with vanilla JavaScript and Webpack. Organize todos into projects, track priority and completion status, and keep your data between browser sessions with `localStorage`.

## Features

- Create and delete projects
- View two projects at a time or expand the full project list
- Create todos with:
  - Title
  - Description
  - Due date
  - Priority
  - Notes
  - Completion status
- View todo details
- Edit and update existing todos
- Delete todos
- Automatically save projects and todos in browser storage

## Built With

- JavaScript ES modules
- HTML5
- CSS3
- Webpack
- Babel
- date-fns
- uuid

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm

### Installation

```bash
git clone https://github.com/basnet194dipak/Project-Todo-List.git
cd Project-Todo-List
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local address printed by Webpack in your browser.

### Create a production build

```bash
npm run build
```

The generated files are placed in the `dist/` directory.

## How to Use

1. Enter a project name and select **New Project**.
2. Select a project to display its todos.
3. Complete the todo form and select **Create Todo**.
4. Select a todo title to view its details.
5. Use **Edit** to change todo information or update its completion status.
6. Use the delete buttons to remove a todo or project.

## Project Structure

```text
src/
├── index.js          # Application entry point
├── template.html     # Base HTML structure
├── style.css         # Application styles
├── fourm_util.js     # Form event handlers
├── ui_util.js        # Project and todo UI rendering
├── util.js           # Shared project and todo operations
├── project.js        # Project model
├── project_list.js   # Project collection model
├── todo.js           # Todo model
└── save.js           # localStorage save/load logic
```

## Data Storage

Projects and todos are stored in the browser under the `projects` key in `localStorage`. Data remains available after refreshing or reopening the app in the same browser, but it is not synchronized across devices.
