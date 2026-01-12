# GoKwik Frontend - Contact Us Page

A production-ready React application featuring a professional Contact Us page for GoKwik.

## Features

- ✨ Modern, responsive design
- 📱 Mobile-first approach
- ✅ Client-side form validation
- 🎨 Beautiful gradient UI with smooth animations
- 📧 Ready-to-integrate API endpoints
- ♿ Accessible form elements
- 🚀 Fast and optimized with Vite

## Tech Stack

- **React 18.2** - Modern React with hooks
- **Vite** - Next-generation frontend tooling
- **CSS3** - Custom styling with modern features
- **ESLint** - Code quality and consistency

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn installed

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Akashtya7i643216/akash_react.git
cd akash_react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contact Form Features

### Form Fields

- **Full Name** - Required, minimum 2 characters
- **Email Address** - Required, valid email format
- **Phone Number** - Required, 10-digit validation
- **Subject** - Required
- **Message** - Required, minimum 10 characters

### Validation

- Real-time form validation
- Clear error messages
- Field-level error display
- Submit button disabled during submission

### API Integration

The form is ready for API integration. Update the `handleSubmit` function in [`src/pages/ContactUs.jsx`](src/pages/ContactUs.jsx) to connect to your backend:

```javascript
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
```

## Project Structure

```
akash_react/
├── src/
│   ├── pages/
│   │   ├── ContactUs.jsx      # Contact page component
│   │   └── ContactUs.css      # Contact page styles
│   ├── App.jsx                # Main app component
│   ├── App.css                # App styles
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
└── .eslintrc.cjs              # ESLint configuration
```

## Building for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory, ready for deployment.

## Deployment

The production build can be deployed to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linting: `npm run lint`
4. Create a pull request

## License

MIT

## Contact

For questions or support, please use the contact form in the application or reach out to the GoKwik team.
