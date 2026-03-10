# Thirukkural Multilingual Reader - Complete Integration Guide

## 🎯 Project Overview

A full-stack Thirukkural (Tamil literary classic) reader application with:
- **1,330 Kurals** in 5 languages (Tamil, English, Hindi, Telugu, Urdu)
- **3 Books**: Aram (Virtue), Porul (Wealth), Inbam (Love) 
- **Modern Tech Stack**: React + TypeScript + Vite (Frontend) + Node.js + Express (Backend)
- **Real-time API Integration** with data persistence

---

## 📁 Project Structure

```
thirukkural-project/
├── frontend/                    # React Vite application
│   ├── src/
│   │   ├── pages/              # Component pages (BookView, ChapterView, KuralView)
│   │   ├── components/         # Reusable UI components (shadcn/ui)
│   │   ├── contexts/           # LanguageContext for language switching
│   │   ├── services/           # kuralService.ts (API communication)
│   │   ├── hooks/              # useKurals.ts (data fetching hooks)
│   │   ├── data/               # kurals.ts (chapter metadata & UI text)
│   │   └── App.tsx             # Main app with routing
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/                     # Express.js REST API
│   ├── routes/
│   │   ├── kurals.js          # GET /api/kurals, /api/kurals/:number
│   │   ├── search.js          # GET /api/search?q=&lang=
│   │   └── favorites.js       # GET/POST/DELETE /api/favorites
│   ├── data/
│   │   ├── kurals.json        # Master kural database
│   │   └── favorites.json     # User favorites
│   ├── server.js              # Express app setup & CORS
│   └── package.json
│
├── data/
│   ├── raw/                   # Original text files
│   │   ├── tamil_raw.txt      # 1,330 kurals in Tamil
│   │   ├── english_raw.txt    # English translations
│   │   ├── hindi_raw.txt      # Hindi translations
│   │   ├── telugu_raw.txt     # Telugu translations
│   │   └── urdu_raw.txt       # Urdu translations
│   └── kurals.json            # Processed master database
│
├── scripts/
│   └── process-data.js        # Multi-format parser
│
├── js/                         # Legacy frontend (original)
│   ├── data.js                # Data management API
│   ├── app.js                 # Application logic
│   └── audio.js               # Web Speech API
│
├── index.html                 # Legacy single-page app
├── service-worker.js          # PWA offline support
├── manifest.json              # App metadata
└── test.html                  # Diagnostic tests

```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- Git

### Installation & Running

#### 1. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

#### 2. **Install Backend Dependencies**
```bash
cd ../backend
npm install
```

#### 3. **Generate Data** (if needed)
```bash
cd ..
node scripts/process-data.js
cp data/kurals.json backend/data/kurals.json
```

#### 4. **Start Backend API** (Port 3000)
```bash
cd backend
npm start
# Output: "Thirukkural backend running on port 3000"
```

#### 5. **Start Frontend** (Port 8080)
```bash
cd frontend
npm run dev
# Output: "VITE v5.4.19  ready in Xms"
# "➜  Local:   http://localhost:8080/"
```

#### 6. **Access the Application**
```
http://localhost:8080
```

---

## 🔌 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Routes

#### Get All Kurals
```
GET /api/kurals
Response: 
{
  "success": true,
  "data": [
    {
      "number": 1,
      "chapter": {
        "number": 1,
        "name": { "ta": "...", "en": "...", "hi": "...", "te": "...", "ur": "..." },
        "book": "aram"
      },
      "tamil": { "line1": "...", "line2": "..." },
      "translations": { "en": "...", "hi": "...", "te": "...", "ur": "..." }
    },
    ...
  ]
}
```

#### Get Kural by Number
```
GET /api/kurals/:number
Example: GET /api/kurals/1
```

#### Search Kurals
```
GET /api/search?q=keyword&lang=all
Parameters:
  q (required): Search keyword
  lang (optional): Filter by language (ta, en, hi, te, ur, all)
```

#### Get Random Kural
```
GET /api/kurals/random
```

#### Manage Favorites
```
GET /api/favorites              # Get user favorites
POST /api/favorites             # Add favorite (body: { kuralNumber: 1 })
DELETE /api/favorites/:number   # Remove favorite
```

---

## 💾 Data Structure

### Kural Object
```typescript
interface Kural {
  number: number;           // 1-1330
  chapter: {
    number: number;         // 1-133
    name: LangText;         // Multilingual chapter name
    book: 'aram' | 'porul' | 'inbam';
  };
  tamil: {
    line1: string;          // First ~4 words of Tamil text
    line2: string;          // Remaining Tamil text
  };
  translations: {
    en: string;             // English translation
    hi: string;             // Hindi translation
    te: string;             // Telugu translation
    ur: string;             // Urdu translation
  };
}
```

### Language Codes
| Code | Language   |
|------|-----------|
| `ta` | Tamil     |
| `en` | English   |
| `hi` | Hindi     |
| `te` | Telugu    |
| `ur` | Urdu      |

### Books Structure
| Book   | Name (EN)        | Chapters | Kurals | Range     |
|--------|-----------------|----------|--------|-----------|
| aram   | Virtue          | 38       | 380    | 1-380     |
| porul  | Wealth/Conduct  | 70       | 700    | 381-1080  |
| inbam  | Love            | 25       | 250    | 1081-1330 |

---

## 🎨 Frontend Features

### Pages
- **Index** - Home page with book selection
- **BookView** - Display chapters within a book
- **ChapterView** - List all kurals in a chapter (with API integration)
- **KuralView** - Full kural display with navigation
- **IntroAnimation** - Splash screen on first load

### Key Components
- **LanguageContext** - Global language state (ta, en, hi, te, ur)
- **Layout** - Navigation shell with breadcrumbs
- **Carousel/Card Components** - shadcn/ui

### API Integration Points
- `ChapterView.tsx` - Fetches kurals from `/api/kurals`
- `services/kuralService.ts` - All API communication
- `hooks/useKurals.ts` - React hooks for data fetching

### Language Features
- Real-time language switching via context
- Font loading for each script:
  - **Tamil**: Noto Sans Tamil
  - **Hindi**: Noto Sans Devanagari
  - **Telugu**: Noto Sans Telugu
  - **Urdu**: Noto Nastaliq Urdu
  - **English**: Noto Sans

---

## 🔧 Backend Architecture

### Express Setup
```javascript
// server.js
- CORS enabled for frontend (localhost:8080)
- Static file serving from /backend/data
- JSON body parser
- Route registration
```

### Route Structure
```
server.js
├── routes/kurals.js       # Kural CRUD operations
├── routes/search.js       # Full-text search
└── routes/favorites.js    # Favorites management
```

### Data Persistence
- File-based JSON storage
- `data/kurals.json` - Master database (60+ kurals currently)
- `data/favorites.json` - User preferences

---

## 🔄 Data Pipeline

### Raw Data Processing
```
Raw Text Files
    ↓
scripts/process-data.js (Parser)
    ├── Parses Tamil format (numbered entries)
    ├── Extracts English translations
    ├── Merges Hindi translations
    ├── Processes Telugu annotations
    ├── Incorporates Urdu variations
    └── Splits Tamil into line1 (4 words) + line2
    ↓
data/kurals.json
    ↓
cp to backend/data/kurals.json
    ↓
Express API serves via /api/kurals
    ↓
Frontend fetches and displays
```

### Parser Logic
```javascript
// Handles 5 different raw file formats:
- Tamil: "1. word1 word2 word3 word4\n   word5..."
- English: "Tamil: ... English: ..."
- Hindi: "Tamil: ... हिन्दी: ..."
- Telugu: "1. ... Telugu version: ..."
- Urdu: "1. ... Urdu: ..."
```

---

## 📊 Current Data Status

| Source | Kurals | Status |
|--------|--------|--------|
| **Generated** | 60 | ✅ Complete & serving |
| **Raw Files** | Partial | 🟡 Sample data |
| **Expected Total** | 1,330 | ⏳ Awaiting full raw files |

### Generating Complete Data
```bash
# Ensure all raw files have complete 1,330 entries
node scripts/process-data.js
# Will generate complete data/kurals.json
```

---

## 🔗 Environment Configuration

### Frontend (frontend/.env or hardcoded)
```
VITE_API_URL=http://localhost:3000
```

### Backend (backend/.env or hardcoded)
```
PORT=3000
NODE_ENV=development
```

### CORS Settings (server.js)
```javascript
app.use(cors({ 
  origin: 'http://localhost:8080',
  credentials: true 
}));
```

---

## 🛠 Development Workflow

### Making Changes

#### **Frontend Code Change**
```bash
cd frontend
npm run dev          # Auto-reload on save
npm run build        # Build for production
```

#### **Backend API Change**
```bash
cd backend
# Manually restart: Ctrl+C, then npm start
# Or use: nodemon (auto-restart)
```

#### **Data Update**
```bash
cd ..
node scripts/process-data.js
cp data/kurals.json backend/data/kurals.json
# Backend will automatically serve updated data
```

### Testing

#### **Frontend Tests**
```bash
cd frontend
npm run test          # Run Vitest
npm run test:watch   # Watch mode
```

#### **API Tests**
```bash
# Using curl or Postman
curl http://localhost:3000/api/kurals
curl http://localhost:3000/api/kurals/1
curl http://localhost:3000/api/search?q=virtue&lang=en
```

#### **Diagnostic Tests**
```bash
# Open in browser (legacy frontend)
http://localhost:8080/test.html
```

---

## 📦 Build & Deployment

### Production Build
```bash
cd frontend
npm run build
# Creates: dist/ folder with optimized bundle

cd ../backend
# No build needed (Node.js)
```

### Serving Production
```bash
# Set NODE_ENV=production
cd backend
PORT=3000 NODE_ENV=production npm start

# Serve frontend dist/ via nginx, Vercel, Netlify, etc.
```

### Docker Setup (Optional)
```dockerfile
# Dockerfile.frontend
FROM node:18
WORKDIR /app
COPY frontend .
RUN npm install && npm run build

# Dockerfile.backend
FROM node:18
WORKDIR /app
COPY backend .
RUN npm install
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 🐛 Troubleshooting

### Issue: "Cannot GET /"
**Solution**: Make sure frontend is running on port 8080 and backend on 3000

### Issue: API Returns Empty Array
**Solution**: Ensure kurals.json exists in `backend/data/` with proper format
```bash
cp data/kurals.json backend/data/kurals.json
```

### Issue: CORS Errors
**Solution**: Check backend CORS configuration allows `http://localhost:8080`

### Issue: Books/Chapters Not Showing
**Solution**: Verify chapter metadata is in `frontend/src/data/kurals.ts`

### Issue: Language Not Changing
**Solution**: Check LanguageContext provider in App.tsx wraps routes

---

## 📚 API Integration Example

### React Component
```typescript
import { useEffect, useState } from 'react';
import { fetchAllKurals } from '@/services/kuralService';

export function MyComponent() {
  const [kurals, setKurals] = useState([]);

  useEffect(() => {
    fetchAllKurals().then(setKurals);
  }, []);

  return (
    <div>
      {kurals.map(kural => (
        <div key={kural.number}>
          <p>{kural.tamil.line1}</p>
          <p>{kural.tamil.line2}</p>
          <p>{kural.translations.en}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## 🎓 Learning Resources

- **Thirukkural Wikipedia**: https://en.wikipedia.org/wiki/Tirukkural
- **React Docs**: https://react.dev
- **Express.js Guide**: https://expressjs.com
- **Vite Documentation**: https://vitejs.dev
- **shadcn/ui Components**: https://ui.shadcn.com

---

## 📝 License

This project is built with publicly available Thirukkural text and educational purposes.

---

## 🤝 Contributing

Contributions welcome! Areas for enhancement:
- [ ] Complete raw data files (full 1,330 kurals)
- [ ] Audio pronunciation improvements
- [ ] Offline app (PWA enhancements)
- [ ] Mobile app (React Native)
- [ ] Database migration (MongoDB/PostgreSQL)
- [ ] Advanced search filters
- [ ] User accounts & sync

---

## 📞 Quick Commands Reference

```bash
# Frontend
cd frontend && npm install && npm run dev

# Backend
cd backend && npm install && npm start

# Data processing
node scripts/process-data.js && cp data/kurals.json backend/data/

# Test API
curl http://localhost:3000/api/kurals | jq '.[0]'

# Build for production
cd frontend && npm run build
```

---

**Happy Learning! 📖✨**
