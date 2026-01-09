// AI Study Planner Application
class StudyPlanner {
  constructor() {
    this.user = this.loadFromStorage("user") || null
    this.subjects = this.loadFromStorage("subjects") || []
    this.schedule = this.loadFromStorage("schedule") || {}
    this.progress = this.loadFromStorage("progress") || {}
    this.currentDate = new Date()
    this.currentView = "daily"

    this.init()
  }

  init() {
    this.setupEventListeners()
    this.restoreTheme()
    this.render()
  }

  setupEventListeners() {
    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => this.toggleTheme())

    // Navigation tabs
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", (e) => this.switchSection(e.target.dataset.section))
    })

    // User form
    document.getElementById("userForm").addEventListener("submit", (e) => this.handleUserForm(e))

    // Subject management
    document.getElementById("addSubjectBtn").addEventListener("click", () => this.addSubject())
    document.getElementById("subjectName").addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.addSubject()
    })

    // Schedule view toggle
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => this.switchScheduleView(e.target.dataset.view))
    })

    // Date navigation
    document.getElementById("prevDay").addEventListener("click", () => this.previousDay())
    document.getElementById("nextDay").addEventListener("click", () => this.nextDay())

    // Generate plan button
    document.getElementById("generatePlanBtn").addEventListener("click", () => this.generateSchedule())

    // Reset button
    document.getElementById("resetBtn").addEventListener("click", () => this.resetAllData())
  }

  // Theme Management
  toggleTheme() {
    const isDark = document.body.classList.toggle("dark-mode")
    localStorage.setItem("theme", isDark ? "dark" : "light")
    this.updateThemeIcon()
  }

  restoreTheme() {
    const theme = localStorage.getItem("theme")
    if (theme === "dark") {
      document.body.classList.add("dark-mode")
    }
    this.updateThemeIcon()
  }

  updateThemeIcon() {
    const icon = document.querySelector(".theme-icon")
    const isDark = document.body.classList.contains("dark-mode")
    icon.textContent = isDark ? "☀️" : "🌙"
  }

  // Navigation
  switchSection(section) {
    document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"))
    document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"))

    document.getElementById(`${section}-section`).classList.add("active")
    document.querySelector(`[data-section="${section}"]`).classList.add("active")
  }

  switchScheduleView(view) {
    this.currentView = view
    document.querySelectorAll(".schedule-view").forEach((v) => v.classList.remove("active"))
    document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"))

    document.getElementById(`${view}-view`).classList.add("active")
    document.querySelector(`[data-view="${view}"]`).classList.add("active")

    if (view === "daily") {
      this.renderDailySchedule()
    } else {
      this.renderWeeklySchedule()
    }
  }

  // User Management
  handleUserForm(e) {
    e.preventDefault()
    this.user = {
      name: document.getElementById("userName").value,
      age: Number.parseInt(document.getElementById("userAge").value),
      studyHours: Number.parseFloat(document.getElementById("studyHours").value),
    }
    this.saveToStorage("user", this.user)
    this.render()
    alert("Profile saved successfully!")
  }

  // Subject Management
  addSubject() {
    const name = document.getElementById("subjectName").value.trim()
    const difficulty = document.getElementById("subjectDifficulty").value
    const deadline = document.getElementById("subjectDeadline").value

    if (!name || !difficulty || !deadline) {
      alert("Please fill all fields")
      return
    }

    const subject = {
      id: Date.now(),
      name,
      difficulty,
      deadline: new Date(deadline),
      priority: this.calculatePriority(new Date(deadline), difficulty),
    }

    this.subjects.push(subject)
    this.saveToStorage("subjects", this.subjects)
    this.clearSubjectForm()
    this.render()
  }

  clearSubjectForm() {
    document.getElementById("subjectName").value = ""
    document.getElementById("subjectDifficulty").value = ""
    document.getElementById("subjectDeadline").value = ""
  }

  removeSubject(id) {
    this.subjects = this.subjects.filter((s) => s.id !== id)
    this.saveToStorage("subjects", this.subjects)
    this.render()
  }

  calculatePriority(deadline, difficulty) {
    const daysUntilDeadline = Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24))
    const difficultyScore = { easy: 1, medium: 2, hard: 3 }[difficulty]
    return daysUntilDeadline > 0 ? (difficultyScore * 100) / daysUntilDeadline : 999
  }

  // Schedule Generation
  generateSchedule() {
    if (!this.user || this.subjects.length === 0) {
      alert("Please complete your profile and add subjects first")
      return
    }

    this.schedule = {}
    const sortedSubjects = [...this.subjects].sort((a, b) => b.priority - a.priority)

    const today = new Date()
    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() + i)
      const dateStr = this.formatDate(date)

      this.schedule[dateStr] = this.generateDaySchedule(date, sortedSubjects)
    }

    this.saveToStorage("schedule", this.schedule)
    this.switchSection("schedule")
    this.render()
  }

  generateDaySchedule(date, subjects) {
    const dailyTasks = []
    let remainingHours = this.user.studyHours
    const dateStr = this.formatDate(date)

    subjects.forEach((subject) => {
      if (remainingHours <= 0) return

      const daysUntilDeadline = Math.ceil((subject.deadline - date) / (1000 * 60 * 60 * 24))
      if (daysUntilDeadline < 0) return

      let hoursForSubject
      if (daysUntilDeadline === 0) {
        hoursForSubject = Math.min(remainingHours, 2)
      } else {
        const baseHours = { easy: 1, medium: 1.5, hard: 2 }[subject.difficulty]
        hoursForSubject = Math.min(remainingHours, baseHours)
      }

      if (hoursForSubject > 0) {
        const startHour = 9 + (this.user.studyHours - remainingHours)
        dailyTasks.push({
          id: `${subject.id}-${dateStr}`,
          subjectId: subject.id,
          subjectName: subject.name,
          difficulty: subject.difficulty,
          startTime: Math.floor(startHour),
          hours: hoursForSubject,
          completed: false,
        })
        remainingHours -= hoursForSubject
      }
    })

    return dailyTasks
  }

  // Rendering
  render() {
    this.renderSubjectsList()
    this.renderGeneratePlanButton()
    this.renderDeadlinesList()

    if (this.currentView === "daily") {
      this.renderDailySchedule()
    } else {
      this.renderWeeklySchedule()
    }

    this.renderProgressOverview()
    this.renderDailyTasks()
  }

  renderSubjectsList() {
    const container = document.getElementById("subjectsList")

    if (this.subjects.length === 0) {
      container.innerHTML = '<p class="empty-state">No subjects added yet. Add one to get started!</p>'
      return
    }

    container.innerHTML = this.subjects
      .map(
        (subject) => `
            <div class="subject-card">
                <div class="subject-info">
                    <div class="subject-name">${subject.name}</div>
                    <div class="subject-meta">
                        <span class="difficulty-badge difficulty-${subject.difficulty}">
                            ${subject.difficulty.toUpperCase()}
                        </span>
                        <span>Deadline: ${this.formatDate(subject.deadline)}</span>
                    </div>
                </div>
                <button class="btn-remove" onclick="app.removeSubject(${subject.id})">Remove</button>
            </div>
        `,
      )
      .join("")
  }

  renderGeneratePlanButton() {
    const btn = document.getElementById("generatePlanBtn")
    btn.style.display = this.user && this.subjects.length > 0 ? "block" : "none"
  }

  renderDailySchedule() {
    const container = document.getElementById("dailySchedule")
    const dateStr = this.formatDate(this.currentDate)
    document.getElementById("currentDate").textContent = this.formatDateLong(this.currentDate)

    const tasks = this.schedule[dateStr] || []

    if (tasks.length === 0) {
      container.innerHTML = '<p class="empty-state">No tasks scheduled for this day</p>'
      return
    }

    container.innerHTML = tasks
      .map(
        (task) => `
            <div class="schedule-block ${task.difficulty}">
                <div class="schedule-time">
                    <div class="time-block">${task.startHour}:00 - ${task.startHour + Math.ceil(task.hours)}:00</div>
                </div>
                <div class="schedule-subject">
                    <div class="schedule-subject-name">${task.subjectName}</div>
                    <div class="schedule-difficulty">${task.hours} hours • ${task.difficulty}</div>
                </div>
            </div>
        `,
      )
      .join("")
  }

  renderWeeklySchedule() {
    const container = document.getElementById("weeklySchedule")
    const today = new Date()

    const weekDays = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() + i)
      weekDays.push(date)
    }

    container.innerHTML = weekDays
      .map((date) => {
        const dateStr = this.formatDate(date)
        const tasks = this.schedule[dateStr] || []
        const dayName = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })

        return `
                <div class="day-column">
                    <div class="day-header">${dayName}</div>
                    <div class="day-tasks">
                        ${tasks.length === 0 ? '<p style="text-align: center; color: var(--color-text-secondary); margin: var(--spacing-lg) 0;">Rest day</p>' : ""}
                        ${tasks
                          .map(
                            (task) => `
                            <div class="task-item-mini" style="border-left-color: ${this.getDifficultyColor(task.difficulty)}">
                                <strong>${task.subjectName}</strong><br>
                                <small>${task.hours}h</small>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
            `
      })
      .join("")
  }

  renderDeadlinesList() {
    const container = document.getElementById("deadlinesList")
    const today = new Date()

    const sortedSubjects = [...this.subjects].sort((a, b) => a.deadline - b.deadline)

    if (sortedSubjects.length === 0) {
      container.innerHTML = '<p class="empty-state">No deadlines added</p>'
      return
    }

    container.innerHTML = sortedSubjects
      .map((subject) => {
        const daysLeft = Math.ceil((subject.deadline - today) / (1000 * 60 * 60 * 24))
        const isUrgent = daysLeft <= 3 && daysLeft >= 0

        return `
                <div class="deadline-item ${isUrgent && daysLeft >= 0 ? "urgent" : ""}">
                    <div>
                        <div class="deadline-subject">${subject.name}</div>
                        <div class="deadline-date">${this.formatDate(subject.deadline)}</div>
                    </div>
                    <div class="days-left ${isUrgent ? "urgent" : ""}">
                        ${daysLeft >= 0 ? `${daysLeft} day${daysLeft !== 1 ? "s" : ""}` : "Overdue"}
                    </div>
                </div>
            `
      })
      .join("")
  }

  renderProgressOverview() {
    const container = document.getElementById("progressOverview")

    if (this.subjects.length === 0) {
      container.innerHTML = '<p class="empty-state">Start studying to track progress</p>'
      return
    }

    const totalTasks = Object.values(this.schedule).flat().length
    const completedTasks = Object.values(this.progress).filter((p) => p).length
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    container.innerHTML = `
            <div class="progress-stat">
                <div class="progress-value">${this.subjects.length}</div>
                <div class="progress-label">Subjects</div>
            </div>
            <div class="progress-stat">
                <div class="progress-value">${totalTasks}</div>
                <div class="progress-label">Total Tasks</div>
            </div>
            <div class="progress-stat">
                <div class="progress-value">${completedTasks}</div>
                <div class="progress-label">Completed</div>
            </div>
            <div class="progress-stat">
                <div class="progress-value">${completionRate}%</div>
                <div class="progress-label">Completion</div>
            </div>
        `
  }

  renderDailyTasks() {
    const container = document.getElementById("dailyTasks")
    const dateStr = this.formatDate(new Date())
    const tasks = this.schedule[dateStr] || []

    if (tasks.length === 0) {
      container.innerHTML = '<p class="empty-state">No tasks for today</p>'
      return
    }

    container.innerHTML = tasks
      .map((task) => {
        const isCompleted = this.progress[task.id]
        return `
                <div class="task-item ${isCompleted ? "completed" : ""}">
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        ${isCompleted ? "checked" : ""}
                        onchange="app.toggleTaskCompletion('${task.id}')"
                    >
                    <div class="task-info">
                        <div class="task-subject">${task.subjectName}</div>
                        <div class="task-time">${task.startHour}:00 - ${task.startHour + Math.ceil(task.hours)}:00 (${task.hours}h)</div>
                    </div>
                </div>
            `
      })
      .join("")
  }

  // Utilities
  formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  formatDateLong(date) {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  getDifficultyColor(difficulty) {
    const colors = {
      easy: "#10b981",
      medium: "#f59e0b",
      hard: "#ef4444",
    }
    return colors[difficulty] || "#6366f1"
  }

  previousDay() {
    this.currentDate.setDate(this.currentDate.getDate() - 1)
    this.renderDailySchedule()
  }

  nextDay() {
    this.currentDate.setDate(this.currentDate.getDate() + 1)
    this.renderDailySchedule()
  }

  toggleTaskCompletion(taskId) {
    this.progress[taskId] = !this.progress[taskId]
    this.saveToStorage("progress", this.progress)
    this.renderDailyTasks()
    this.renderProgressOverview()
  }

  resetAllData() {
    if (confirm("Are you sure? This will delete all your data.")) {
      localStorage.clear()
      this.user = null
      this.subjects = []
      this.schedule = {}
      this.progress = {}
      this.currentDate = new Date()
      this.render()
      alert("All data has been reset")
    }
  }

  // Storage
  saveToStorage(key, value) {
    localStorage.setItem(`studyPlanner_${key}`, JSON.stringify(value))
  }

  loadFromStorage(key) {
    const data = localStorage.getItem(`studyPlanner_${key}`)
    if (!data) return null

    try {
      const parsed = JSON.parse(data)
      // Convert deadline strings back to Date objects
      if (key === "subjects" && Array.isArray(parsed)) {
        return parsed.map((s) => ({
          ...s,
          deadline: new Date(s.deadline),
        }))
      }
      return parsed
    } catch {
      return null
    }
  }
}

// Initialize app
const app = new StudyPlanner()
