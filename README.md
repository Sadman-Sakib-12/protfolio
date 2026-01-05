# Meriem's Portfolio - React + Vite

A modern, responsive portfolio website built with React and Vite, featuring a beautiful dark theme with purple and pink gradients.

## Features

- ⚡ Built with Vite for fast development and building
- ⚛️ React 18 with modern hooks and functional components
- 🎨 Tailwind CSS for styling with custom color palette
- 📱 Fully responsive design
- 🌙 Dark theme with glassmorphism effects
- ✨ Smooth animations and hover effects
- 📧 Contact form with state management
- 🎯 Project filtering functionality
- 🔗 Smooth scrolling navigation

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── About.jsx          # About section component
│   ├── BackgroundEffects.jsx # Animated background elements
│   ├── Contact.jsx        # Contact form and social links
│   ├── Hero.jsx          # Hero/landing section
│   ├── Navigation.jsx    # Navigation bar with smooth scrolling
│   ├── Projects.jsx      # Projects showcase with filtering
│   └── Skills.jsx        # Skills display with progress indicators
├── App.jsx               # Main app component
├── main.jsx             # React entry point
└── index.css            # Global styles and Tailwind imports
```

## Customization

### Colors
The color palette is defined in `tailwind.config.js`:
- Primary: Purple (#A855F7)
- Secondary: Pink (#EC4899)
- Background Dark: #0B0216
- Card Dark: #1A1025

### Content
Update the content in each component file:
- Personal information in `Hero.jsx` and `About.jsx`
- Skills in `Skills.jsx`
- Projects in `Projects.jsx`
- Social links in `Contact.jsx` and `Hero.jsx`

### Images
Replace the placeholder images with your own:
- Profile images in Hero and About sections
- Project screenshots in Projects section

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Font Awesome icons
- Google Fonts (Poppins)

## License

This project is open source and available under the MIT License.