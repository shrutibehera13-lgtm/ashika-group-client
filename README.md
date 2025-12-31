# React TypeScript Tailwind Redux Axios SCSS Project

A modern React application built with TypeScript, Tailwind CSS, Redux Toolkit, Axios, and SCSS.

## Tech Stack

- **React 18**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **Redux Toolkit**: State management
- **Axios**: HTTP client
- **SCSS**: CSS preprocessor
- **Vite**: Build tool and dev server

## Project Structure

```
src/
├── api/           # API client configuration
├── components/    # Reusable React components
├── store/         # Redux store and slices
├── styles/        # Global SCSS styles
├── App.tsx        # Main app component
└── main.tsx       # Entry point
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Environment Variables

Create a `.env.local` file in the root directory:

```
VITE_API_URL=http://localhost:3000
```

## Features

- ✅ TypeScript support
- ✅ Redux state management with Redux Toolkit
- ✅ Tailwind CSS for styling
- ✅ SCSS support
- ✅ Axios for API calls
- ✅ ESLint configuration
- ✅ Path aliases (@/ for src/)

## License

MIT
