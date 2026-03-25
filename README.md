# React Task Management Dashboard 📊

A professional, data-driven task management application built with **React**, featuring dynamic visualization, robust data validation, and a seamless user experience.

### 🚀 Key Features

* **Interactive Data Visualization:**
    * Integrated **Recharts (Pie Chart)** providing a real-time visual breakdown of task distribution by status (Planned, In Progress, Done).
    * Dynamic chart animations and updates reflecting the current state of the task list.

* **Advanced Data Validation & UX:**
    * **Input Constraints:** Prevents empty task submissions and enforces a 100-character limit to ensure data integrity.
    * **Duplicate Detection:** Smart logic to identify and alert the user if a task with the same name already exists.
    * **Safe Deletion:** Built-in confirmation dialogs to prevent accidental data loss.
    * **User Notifications:** Instant feedback for validation errors or successful actions.

* **Complex Sorting & Filtering Engine:**
    * **Multi-Criteria Sorting:** Custom algorithms to sort tasks by **Priority Weights** (High, Normal, Low), **Due Date**, **Creation Date**, and **Status**.
    * **Real-time Filtering:** Dynamic toolbar to instantly filter tasks by their execution state.

* **Responsive UI & Visual Cues:**
    * **Conditional Rendering:** Dynamic color-coding and UI changes based on task priority (High/Medium/Low) and status.
    * **Overdue Tracking:** Real-time logic that automatically highlights and flags tasks that have passed their deadline.
    * **Modern Styling:** Built with **Styled-components** for a clean, modular, and maintainable CSS-in-JS architecture.

* **External API & Persistence:**
    * **Live Weather Widget:** Fetches real-time weather data via **REST API (Open-Meteo)**, with city selection functionality.
    * **Data Persistence:** Full integration with **LocalStorage** to save tasks and user preferences (like the selected city) across browser sessions.

### 🛠 Tech Stack

* **Frontend:** React.js (ES6+)
* **Styling:** Styled-components
* **Charts:** Recharts
* **APIs:** Open-Meteo API
* **Storage:** LocalStorage API

---
*Developed as part of the Full-Stack Software Development Program.*
