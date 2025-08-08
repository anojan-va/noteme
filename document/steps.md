
Product Requirements Document: NoteMe

1. Overview
Product Name: NoteMe

Purpose:
NoteMe is a simple, lightweight note-taking app that helps users record daily tasks or checklists and mark them as completed or pending. The app is ideal for quick lists like shopping or to-dos. It emphasizes ease of use, fast access, and visual feedback with sound and animation.

2. Core Features

Feature                          | Description
----------------------------------|-------------
User Authentication              | Sign up and log in using email/password.
Task Sheets                      | Users can create sheets to group related tasks. Default naming convention is based on date + serial (e.g., 2025-08-04 #1).
Add Tasks                        | Add tasks inside a selected sheet.
Task Status Toggle               | Mark task as completed or pending.
Task Sorting                     | Automatically move completed tasks to the bottom.
Animations & Sound               | Animate task status change and play sound when completed.
User Profile                     | View email, and optionally delete account or logout.

3. Tech Stack

Layer     | Technology
-----------|----------------------
Frontend  | React.js or React Native (Expo)
Backend   | Supabase (Auth + Database)
Database  | PostgreSQL (via Supabase)
Deployment | Vercel / Netlify / Expo

4. User Flow

1. User opens app
   - If not logged in → Redirect to login/signup
   - If logged in → Show homepage

2. User clicks “+” icon
   - A new task sheet is created with default name (date + serial)

3. User selects a sheet
   - Displays all tasks under that sheet

4. User adds a task
   - Task appears in the task list

5. User toggles task complete/incomplete
   - Animation and sound play
   - Task moves between sections (pending → completed at bottom)

6. User can log out or access settings

5. Database Schema

Table: task_sheets
Field       | Type     | Description
-------------|----------|------------------
id          | UUID     | Primary key
user_id     | UUID     | References auth.users(id)
name        | Text     | Sheet name
created_at  | Timestamp | Time of creation

Table: tasks
Field       | Type     | Description
-------------|----------|------------------
id          | UUID     | Primary key
sheet_id    | UUID     | References task_sheets(id)
content     | Text     | Task text
is_completed| Boolean  | true if completed
created_at  | Timestamp | Time of creation

6. Authentication Requirements

- Email/password sign-up and login using Supabase Auth
- Authenticated routes for:
  - Viewing task sheets
  - Creating/editing/deleting tasks

7. Design Requirements

UI
- Home page with:
  - “+” floating icon (create new task sheet)
  - Scrollable list of task sheets
- Task sheet view:
  - Input to add task
  - Task list with checkboxes
  - Completed tasks sorted below

Animations
- Use framer-motion (web) or Animated (mobile)
- Smooth transitions for:
  - Adding tasks
  - Marking tasks as complete/incomplete

Sound
- Sound on task completion (e.g., ding.mp3)

8. Non-Functional Requirements

- Mobile responsive or native mobile UI (depending on framework)
- Quick load times
- Secure authentication
- Organized and reusable component structure

9. Future Scope (Optional)

- Task reminders and due dates
- Push notifications
- Shareable sheets or collaborative mode
- Theme (dark/light)
