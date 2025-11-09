# Community Pulse

A mobile-first, accessible web application for community members to report and track local concerns. Built with semantic HTML, CSS, and vanilla JavaScript using localStorage for demo persistence.

## Features

### 🏠 Core Features
- Submit community reports with name, email, and concern details
- View all submitted reports in a responsive table
- Delete individual reports or clear all
- Data persists locally in the browser (localStorage demo)

### 📱 Mobile-First Design
- Responsive layout optimized for all devices
- CSS-only hamburger menu with accessibility support
- Touch-friendly inputs and buttons
- Scrollable tables on small screens

### 📢 Live Announcements
- Full-width news ticker for community updates
- Pause/resume control with keyboard support
- Auto-pauses on hover/focus for readability
- Touch-pause for 5 seconds on mobile devices
- Respects `prefers-reduced-motion`

### ♿ Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatible
- Focus management for modals/menus
- Color contrast meets WCAG guidelines

## Quick Start

1. Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge)
2. No build steps or server required
3. All data is stored locally in your browser

## Project Structure

```
DAY 1/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # Mobile-first styles
├── js/
│   └── app.js         # Core application logic
└── README.md          # Project documentation
```

## Usage Guide

### Submitting a Report
1. Navigate to the "Report" section
2. Fill in your name and email
3. Describe the community concern
4. Click "Report" to submit
5. Your report appears in the table below

### Managing Reports
- Click "Delete" next to any report to remove it
- Use "Clear All" to remove all reports
- All data is stored in localStorage (demo only)

### Using the News Ticker
- Hover/focus to pause scrolling
- Click the pause/play button to toggle
- Touch the ticker on mobile for a 5-second pause
- Screen readers will read announcements when focused

## Development

### Technologies Used
- HTML5 for semantic structure
- CSS3 for mobile-first styling
- Vanilla JavaScript for interactivity
- localStorage for data persistence

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS/Android)

## Credits

Developed by Dinesh Dev - A community-focused demo project showcasing mobile-first design and accessibility best practices.

## License

MIT License - Feel free to use this code for your own projects.

---

**Note**: This is a demo project. In a production environment, you would want to:
- Add a backend for data persistence
- Implement user authentication
- Add rate limiting for submissions
- Include email verification
- Add moderation features