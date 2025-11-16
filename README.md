# CloudSupport - AWS Cloud Solutions Landing Page

A modern, responsive landing page for AWS cloud services built with React and Vite. Features a warm color palette, interactive service cards, and smooth animations designed to showcase cloud migration, management, and optimization services.

## Overview

This project is a professional landing page designed for AWS cloud service providers. It includes sections for services, features, client statistics, and a contact form with EmailJS integration. The design emphasizes user engagement through interactive elements and a mobile-first responsive approach.

## Features

Interactive service cards that reveal additional details on hover or click
Mobile-responsive navigation with animated hamburger menu
Smooth scroll animations and transitions
EmailJS contact form integration
AWS-inspired warm color scheme with coral, orange, and golden accents
Fully responsive design optimized for mobile, tablet, and desktop
99.9% uptime SLA and 24/7 support messaging
Statistics showcase with animated numbers

## Technology Stack

React 19.2.0
Vite 7.2.2
EmailJS for contact form handling
CSS3 with custom properties and animations
ESLint for code quality

## Getting Started

### Prerequisites

Node.js (version 16 or higher)
npm or yarn package manager

### Installation

Clone the repository:

```bash
git clone https://github.com/Copubah/cloud-support-app.git
cd cloud-support-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at http://localhost:5173

### Building for Production

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## EmailJS Configuration

To enable the contact form, you need to configure EmailJS:

1. Sign up at https://www.emailjs.com
2. Create an email service and template
3. Get your Service ID, Template ID, and Public Key
4. Update the following values in src/App.jsx:

```javascript
await emailjs.sendForm(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  e.target,
  'YOUR_PUBLIC_KEY'
)
```

Template variables to use in EmailJS:
- user_name: Sender's name
- user_email: Sender's email address
- message: Message content

## Project Structure

```
cloud-support-app/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Customization

### Color Scheme

The color palette is defined in src/index.css using CSS custom properties:

```css
--primary: #FF6B35 (Coral)
--secondary: #F7931E (Orange)
--accent: #FFC857 (Golden Yellow)
--dark: #2D3142 (Dark Blue-Gray)
--warm-red: #E63946 (Warm Red)
```

### Content

Update service offerings, statistics, and company information in src/App.jsx. The services array contains all service card data including icons, titles, descriptions, and features.

## Deployment

This project can be deployed to various platforms:

Vercel: Connect your GitHub repository for automatic deployments
Netlify: Drag and drop the dist folder or connect via Git
GitHub Pages: Use gh-pages package for deployment
AWS Amplify: Deploy directly from your repository

## Browser Support

Modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please use the contact form on the website or open an issue on GitHub.
