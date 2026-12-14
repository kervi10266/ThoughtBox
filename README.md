# 📝 ThoughtBox – Your Personal Notes Workspace

**Capture Ideas. Organize Thoughts. Save Inspiration.**

ThoughtBox is a personal note-taking web application that helps users write, organize, and manage their thoughts in one place. It provides a simple workspace with multiple note tabs, custom lists, and visual bookmarks to keep important ideas and inspiration organized.

The application features a dark-themed interface with yellow and red accents, designed to provide a comfortable and distraction-free writing experience.

## ✨ Features

- **User Login:** A login interface to access the notes workspace.
- **Note Creation:** Create and manage multiple personal notes.
- **Multiple Tabs:** Keep multiple notes open and switch between them easily.
- **Custom Lists:** Organize notes into categories such as Personal, Work, Ideas, and Reading.
- **Note Editor:** Write and edit note titles and content.
- **Text Formatting:** Formatting options for organizing written content.
- **Visual Bookmarks:** Save inspirational images and visual references.
- **Image Integration:** Display image-based bookmarks using an image source/API.
- **Local Storage:** Save notes locally in the browser so previous work can be accessed later.
- **Dark Theme:** A dark interface with yellow and red accent colors.
- **Reusable Components:** A component-based React structure for easier maintenance and scalability.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Building reusable UI components |
| JavaScript (ES6+) | Application logic and data handling |
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| Vite | Development server and build tool |
| Local Storage | Browser-based data persistence |
| Git & GitHub | Version control and source code management |

## 📁 Project Structure

```text
ThoughtBox/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── BookmarkPanel
│   │   ├── Login.jsx
│   │   ├── NoteEditor.jsx
│   │   ├── Sidebar.jsx
│   │   └── TopTabs.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd ThoughtBox
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access ThoughtBox.

## 💾 Data Management

ThoughtBox uses browser Local Storage for local data persistence.

This allows application data to remain available in the same browser after refreshing or reopening the application.

## 🎨 UI Design

- Dark-themed workspace.
- Yellow and red accent colors.
- Sidebar navigation for custom lists.
- Tab-based note navigation.
- Dedicated note editing area.
- Separate visual bookmarks panel.

## 🔮 Future Improvements

- Backend authentication and secure user accounts.
- Cloud-based note synchronization.
- Rich text editing with additional formatting options.
- Search and filter functionality.
- Image bookmarking improvements.
- Export notes as PDF.
- Mobile-friendly responsive layouts.

## 🎯 Project Goal

The goal of ThoughtBox is to provide a simple and organized digital workspace where users can capture ideas, manage notes, organize personal information, and save visual inspiration.

**Think Freely. Write Everything. Keep It Organized.**
