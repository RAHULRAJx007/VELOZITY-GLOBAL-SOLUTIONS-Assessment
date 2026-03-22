# Project Tracker UI

## 🔗 Live Demo

(Add your deployed link here)

## ⚙️ Setup

```bash
npm install
npm run dev
```

## 🧠 State Management

I used Zustand for global state management because it is lightweight, simple, and avoids unnecessary boilerplate compared to Context API. It allows all views (List, Kanban, Timeline) to share the same data efficiently without prop drilling.

## ⚡ Virtual Scrolling

Virtual scrolling is implemented manually without any libraries. Only visible rows plus a small buffer are rendered based on scroll position. The total height is maintained to preserve scrollbar behavior, and rows are translated using transform for smooth performance.

## 🧲 Drag and Drop

Custom drag-and-drop is implemented using native HTML5 drag events. When dragging a card, the task state is tracked and updated on drop. Columns act as drop zones and visually highlight during drag interactions.

## 📊 Features

* Three views: List, Kanban, Timeline
* Sorting and inline status editing
* Custom drag-and-drop (no libraries)
* Virtual scrolling for large datasets
* Shared state across views
* Responsive layout (desktop/tablet)

## 📈 Performance

Tested with 500+ tasks. Smooth scrolling and interactions maintained.

## 🧪 Lighthouse

(Add screenshot here – optional but recommended)
