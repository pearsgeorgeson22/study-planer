# AI Study Planner

A smart, mobile-first web application that helps students organize their study time efficiently. The app intelligently distributes study time based on subject difficulty and upcoming deadlines, includes daily and weekly planning views, tracks progress, and manages deadlines.

## Features

✨ **Core Features:**
- **User Profile Setup** - Input your name, age, and available study hours
- **Subject Management** - Add subjects with difficulty levels and deadlines
- **Smart Algorithm** - Intelligent study time distribution based on:
  - Subject priority (deadline urgency)
  - Difficulty level (Easy, Medium, Hard)
  - Available study hours
- **Daily & Weekly Views** - Switch between detailed daily schedules and weekly overview
- **Progress Tracking** - Mark tasks as completed and visualize progress with statistics
- **Deadline Management** - Highlights urgent deadlines (within 3 days) and adjusts schedules
- **Dark/Light Mode** - Toggle between themes with smooth transitions
- **Local Storage** - All data persists automatically between sessions
- **Responsive Design** - Optimized for mobile, tablet, and desktop

## Getting Started

### Installation

1. **Download the project** from v0:
   - Click the three dots (...) in the top right
   - Select "Download ZIP"
   - Extract the ZIP file

2. **Open the application:**
   - Open `index.html` in your web browser
   - No server or installation required!

### How to Use

1. **Create Your Profile:**
   - Enter your name, age, and available study hours per day
   - Click "Start Planning"

2. **Add Subjects:**
   - Enter subject name, difficulty level (Easy/Medium/Hard)
   - Set the deadline for each subject
   - Click "Add Subject"

3. **View Your Study Plan:**
   - **Daily View**: See today's study schedule broken down by subject
   - **Weekly View**: Overview of your entire week's study plan
   - Switch views using the buttons at the top

4. **Track Progress:**
   - Mark tasks as complete by clicking the checkbox
   - Watch your progress percentage increase
   - View completion statistics on the Progress tab

5. **Manage Deadlines:**
   - View all deadlines sorted by urgency
   - Red highlights indicate deadlines within 3 days
   - Study schedule adjusts automatically for urgent subjects

6. **Toggle Dark Mode:**
   - Click the moon/sun icon in the header
   - Your preference is saved automatically

## How the Algorithm Works

The study planner uses an intelligent scheduling algorithm:

1. **Priority Score Calculation:**
   ```
   Priority = (Days Until Deadline Factor) + (Difficulty Level Weight)
   ```
   - Closer deadlines get higher priority
   - Higher difficulty subjects get more study time
   - Available hours are distributed proportionally

2. **Study Time Distribution:**
   - Each subject receives hours based on its priority score
   - Total allocated hours match your available study time
   - Daily breakdown is calculated from weekly totals

3. **Daily Task Generation:**
   - Each subject is split into manageable daily tasks
   - Tasks are ordered by deadline and difficulty
   - Flexible for marking as complete

## Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Responsive design with flexbox, grid, and animations
- **JavaScript (ES6+)** - Application logic and interactivity
- **LocalStorage API** - Data persistence

## File Structure

```
ai-study-planner/
├── index.html          # Main HTML structure
├── styles.css          # All styling and dark mode support
├── app.js              # Application logic and algorithms
└── README.md           # This file
```

## Features Explained

### Daily View
Shows a detailed breakdown of today's study schedule with:
- Study duration for each subject
- Task checkboxes to track completion
- Priority indicators

### Weekly View
Displays a week-by-week overview with:
- Total study hours per subject
- Days with study sessions
- Deadline indicators

### Progress Tracking
Monitor your academic progress with:
- Overall completion percentage
- Subject-wise completion status
- Motivational statistics
- Visual progress indicators

### Deadline Management
Stay on top of deadlines with:
- Color-coded urgency (red for urgent)
- Chronological sorting
- Automatic schedule adjustment
- Deadline countdown

## Dark/Light Mode

The application supports both themes:
- **Dark Mode** - Default theme, easier on the eyes
- **Light Mode** - Bright, clean alternative
- Preference is saved in your browser automatically
- Smooth transitions between themes

## Data Storage

Your study plan data is stored locally in your browser using LocalStorage. This means:
- ✅ Your data persists between sessions
- ✅ No internet required (after first load)
- ✅ Private - data stays on your device
- ✅ Automatic saving - no need to manually save

**Note:** Clearing browser data will reset your study plan.

## Customization

You can customize the app by editing `styles.css`:

### Change Primary Color
Find the CSS variables section and update:
```css
--primary: #6366f1; /* Change this to your preferred color */
```

### Adjust Difficulty Weights
Edit the algorithm in `app.js` to change how difficulty affects study time allocation

### Modify Deadline Urgency Threshold
Change the "3 days" threshold in the deadline management section

