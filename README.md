# Nidhi Pal - Portfolio Website

A modern, responsive portfolio website built with React, Bootstrap, and Framer Motion animations.

## Features

- ✨ Modern and responsive design
- 🎨 Beautiful animations using Framer Motion
- 📱 Fully responsive across all screen sizes (mobile, tablet, desktop)
- 🎯 Smooth scrolling navigation
- 💫 Gradient effects and hover animations
- 🌙 Dark theme with vibrant accent colors

## Tech Stack

- **React 18** - UI library
- **Bootstrap 5** - Responsive CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **Vite** - Build tool

## Installation

1. Install dependencies:
```bash
npm install
```

2. Add your profile image:
   - Place your profile image at `src/assets/profile.jpg`
   - Or update the image path in `src/components/Hero.jsx`

## Running the Project

### Development Mode
```bash
npm run dev
```
This will start the development server. Open your browser and navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```
This creates an optimized production build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```
This previews the production build locally.

## Project Structure

```
src/
├── components/
│   ├── About.jsx          # About section
│   ├── Achievements.jsx   # Achievements section
│   ├── Education.jsx      # Education section
│   ├── Experience.jsx     # Work experience timeline
│   ├── Hero.jsx           # Hero/landing section
│   ├── Navbar.jsx         # Navigation bar
│   ├── Projects.jsx       # Projects showcase
│   └── Skills.jsx         # Technical skills
├── assets/                # Images and static assets
├── App.jsx                # Main app component
├── App.css                # App styles
├── index.css              # Global styles
└── main.jsx               # Entry point
```

## Customization

### Colors
Edit the CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  /* ... */
}
```

### Content
Update the content in each component file:
- `src/components/Hero.jsx` - Hero section content
- `src/components/About.jsx` - About section
- `src/components/Experience.jsx` - Work experience
- `src/components/Projects.jsx` - Projects
- `src/components/Skills.jsx` - Skills
- `src/components/Education.jsx` - Education
- `src/components/Achievements.jsx` - Achievements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.

---

**Note:** Make sure to replace the placeholder image with your actual profile photo for the best results!
