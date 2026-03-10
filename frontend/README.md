# திருக்குறள் (Thirukkural) - Multilingual Reader

A modern, responsive web application for exploring the Thirukkural - 1,330 verses of ancient Tamil wisdom by Thiruvalluvar, with translations in 5 languages: Tamil, English, Hindi, Telugu, and Urdu.

## Features

- 📖 **1,330 Kurals** organized in 3 books and 133 chapters
- 🌐 **5-Language Support**: Tamil, English, Hindi, Telugu, Urdu
- 🎨 **Modern UI**: Built with React, TypeScript, and shadcn/ui
- ⚡ **Fast & Responsive**: Vite + Tailwind CSS for optimal performance
- 🔍 **Search & Navigation**: Find kurals by number, chapter, or book
- 🎵 **Audio Playback**: Web Speech API for Tamil recitation
- 🔗 **REST API**: Express backend for data management

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### Running Locally

#### Start Backend (Port 3000)
```bash
cd backend
npm start
```

#### Start Frontend (Port 8080)
```bash
cd frontend
npm run dev
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

## Project Structure

```
├── frontend/                    # React Vite application
│   ├── src/pages/              # Page components
│   ├── src/components/         # Reusable UI components
│   ├── src/services/           # API integration layer
│   └── src/data/               # Chapter metadata
├── backend/                     # Node.js Express API
│   ├── routes/                 # API route handlers
│   └── data/                   # Kural database (JSON)
└── data/                        # Raw text files & processing
    ├── raw/                    # Original Tamil text files
    └── scripts/process-data.js # Data parser
```

## Technologies Used

**Frontend:**
- React 18+
- TypeScript
- Vite (build tool)
- shadcn/ui (component library)
- Tailwind CSS (styling)
- Framer Motion (animations)
- React Router (navigation)

**Backend:**
- Node.js
- Express.js
- CORS middleware
- JSON file storage

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/kurals` | Get all kurals |
| GET | `/api/kurals/:number` | Get specific kural by number |
| GET | `/api/kurals/random` | Get random kural |
| GET | `/api/search?q=keyword` | Search kurals |
| GET | `/api/favorites` | Get user favorites |
| POST | `/api/favorites` | Add to favorites |
| DELETE | `/api/favorites/:number` | Remove from favorites |

## Building for Production

```bash
# Build frontend
cd frontend
npm run build
# Output: dist/

# Backend runs as-is with NODE_ENV=production
cd ../backend
NODE_ENV=production npm start
```

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## License

This project uses the publicly available Thirukkural text for educational purposes.

## Learn More

- [Thirukkural on Wikipedia](https://en.wikipedia.org/wiki/Tirukkural)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Vite Docs](https://vitejs.dev)
