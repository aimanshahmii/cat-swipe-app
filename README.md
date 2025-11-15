# Paws & Preferences

A delightful Tinder-style cat swiping web application built with React, TypeScript, and Framer Motion. Swipe through 15 adorable cats from the Cataas API and discover your favorites!

## Features

- **Smooth Swipe Interactions**: Drag cards left/right with touch or mouse, or use arrow keys
- **Animated Feedback**: Real-time LIKE/NOPE overlays with rotation effects
- **Summary Gallery**: View all your liked cats in a responsive grid after finishing
- **Mobile-First Design**: Fully responsive with touch-optimized controls
- **Beautiful UI**: Custom pink gradient theme with Poppins font

## Tech Stack

- **Frontend**: React 18, TypeScript, Wouter (routing)
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: Express.js, Node.js
- **API**: Cataas (Cat as a Service)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd paws-preferences
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5000`

## How to Play

1. View the current cat image in the center of the screen
2. **Like**: Click the heart button, swipe right, or press the right arrow key
3. **Dislike**: Click the X button, swipe left, or press the left arrow key
4. After swiping through all 15 cats, view your favorites in the summary screen
5. Click "Start Over" to play again with new cats

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── home.tsx          # Main app component with swipe logic
│   │   ├── components/ui/        # shadcn UI components
│   │   ├── App.tsx               # React app entry point
│   │   └── index.css             # Global styles and design tokens
│   └── index.html                # HTML template with Poppins font
├── server/
│   ├── routes.ts                 # API endpoint for cat fetching
│   └── index.ts                  # Express server setup
├── shared/
│   └── schema.ts                 # TypeScript types shared between frontend/backend
└── README.md
```

## GitHub Pages Deployment

To deploy this app to GitHub Pages, follow these steps:

### Step 1: Update Vite Configuration

Create or update `vite.config.ts` to set the base path:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/paws-preferences/', // Replace with your repository name
});
```

### Step 2: Build the Frontend

Since this is a full-stack app, you'll need to deploy the frontend separately:

1. Build the production bundle:
```bash
npm run build
```

2. The build output will be in the `dist/` directory

### Step 3: Deploy to GitHub Pages

**Option A: Using gh-pages package (Recommended)**

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add deployment scripts to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

**Option B: Manual Deployment**

1. After building, navigate to the `dist/` directory:
```bash
cd dist
```

2. Initialize a git repository:
```bash
git init
git add .
git commit -m "Deploy to GitHub Pages"
```

3. Push to the gh-pages branch:
```bash
git remote add origin <your-repo-url>
git push -f origin main:gh-pages
```

### Step 4: Configure GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** > **Pages**
3. Under "Source", select the `gh-pages` branch
4. Click **Save**
5. Your site will be available at: `https://<username>.github.io/paws-preferences/`

### Important Notes for GitHub Pages Deployment

⚠️ **Backend Limitation**: GitHub Pages only hosts static files, so the backend API won't work. You'll need to:

**Option 1**: Modify the frontend to fetch cats directly from Cataas API:
```typescript
// In client/src/pages/home.tsx
const { data, isLoading } = useQuery({
  queryKey: ['cats'],
  queryFn: async () => {
    const cats = Array.from({ length: 15 }, (_, i) => ({
      id: `cat-${Date.now()}-${i}`,
      imageUrl: `https://cataas.com/cat?${Date.now()}-${i}`
    }));
    return { cats };
  }
});
```

**Option 2**: Deploy the backend separately:
- Deploy the Express backend to a service like Render, Railway, or Vercel
- Update the API endpoint in the frontend to point to your hosted backend
- Handle CORS configuration on the backend

## Environment Variables

For local development, no environment variables are required. The app uses the Cataas API which doesn't require authentication.

## License

MIT License - feel free to use this project for learning or your own applications!

## Credits

- Cat images provided by [Cataas API](https://cataas.com/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
