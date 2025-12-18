# Ethnotech_Assignment 


A modern, full-stack web application for managing equipment inventory in industrial or manufacturing environments. Built with **React**, **Node.js/Express**, and **PostgreSQL**.


---

##  Features

### Core Functionality
-  **View Equipment** - Display all equipment in a clean, sortable table
-  **Add Equipment** - Create new equipment entries with validation
-  **Edit Equipment** - Update existing equipment details
-  **Delete Equipment** - Remove equipment with confirmation dialog

### User Experience
-  **Search** - Real-time search by equipment name
-  **Filter by Type** - Machine, Vessel, Tank, Mixer
-  **Filter by Status** - Active, Inactive, Under Maintenance
-  **Sortable Columns** - Click headers to sort ascending/descending
-  **Responsive Design** - Works on desktop, tablet, and mobile
-  **Modern UI** - Clean, professional design with status badges

### Validation
- Required field validation (name, type, status)
- Date validation (last cleaned date cannot be in the future)
- Type and status enum validation on both frontend and backend

---

##  Prerequisites

Before you begin, ensure you have the following installed:

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Node.js | v14+ | `node --version` |
| npm | v6+ | `npm --version` |
| PostgreSQL | 15 | `psql --version` |

---

##  Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Ethnotech
```

### 2. Database Setup

Start PostgreSQL service:
```bash
# macOS with Homebrew
brew services start postgresql@15
```

Create the database and table:
```bash
# Create database
/opt/homebrew/opt/postgresql@15/bin/createdb equipment_tracker

# Create table
/opt/homebrew/opt/postgresql@15/bin/psql -d equipment_tracker -c "
CREATE TABLE equipment (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('Machine', 'Vessel', 'Tank', 'Mixer')),
    status VARCHAR(50) NOT NULL CHECK (status IN ('Active', 'Inactive', 'Under Maintenance')),
    last_cleaned_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);"
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
DATABASE_URL=postgresql://localhost:5432/equipment_tracker
PORT=5001
```

Start the backend server:
```bash
npm start         # Production
npm run dev       # Development (with hot reload)
```

 Backend runs at: **http://localhost:5001**

### 4. Frontend Setup

```bash
cd frontend
npm install
npm start
```

 Frontend runs at: **http://localhost:3000**

---

##  Project Structure

```
Ethnotech/
├── README.md
├── .gitignore
│
├── backend/                    # Express.js API Server
│   ├── server.js              # Main server entry point
│   ├── db.js                  # PostgreSQL connection pool
│   ├── routes/
│   │   └── equipment.js       # CRUD API routes with validation
│   ├── package.json
│   └── .env                   # Environment variables (not tracked)
│
└── frontend/                   # React 19 Application
    ├── public/
    ├── src/
    │   ├── App.js             # Main component with state management
    │   ├── App.css            # Global styles & CSS variables
    │   ├── index.js           # React entry point
    │   ├── components/
    │   │   ├── EquipmentTable.js   # Data table with sorting
    │   │   └── EquipmentForm.js    # Add/Edit form with validation
    │   └── services/
    │       └── api.js         # API service layer
    └── package.json
```

---

##  API Reference

Base URL: `http://localhost:5001/api`

### Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `GET` | `/equipment` | Get all equipment | - |
| `GET` | `/equipment/:id` | Get equipment by ID | - |
| `POST` | `/equipment` | Create new equipment | `{ name, type, status, last_cleaned_date? }` |
| `PUT` | `/equipment/:id` | Update equipment | `{ name, type, status, last_cleaned_date? }` |
| `DELETE` | `/equipment/:id` | Delete equipment | - |
| `GET` | `/health` | Health check | - |

### Request/Response Examples

#### Create Equipment
```bash
curl -X POST http://localhost:5001/api/equipment \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mixing Tank A1",
    "type": "Tank",
    "status": "Active",
    "last_cleaned_date": "2024-12-15"
  }'
```

#### Response
```json
{
  "id": 1,
  "name": "Mixing Tank A1",
  "type": "Tank",
  "status": "Active",
  "last_cleaned_date": "2024-12-15",
  "created_at": "2024-12-17T10:30:00.000Z",
  "updated_at": "2024-12-17T10:30:00.000Z"
}
```

### Validation Rules

| Field | Rules |
|-------|-------|
| `name` | Required, non-empty string |
| `type` | Required, must be one of: `Machine`, `Vessel`, `Tank`, `Mixer` |
| `status` | Required, must be one of: `Active`, `Inactive`, `Under Maintenance` |
| `last_cleaned_date` | Optional, cannot be a future date |

---

##  Database Schema

```sql
CREATE TABLE equipment (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('Machine', 'Vessel', 'Tank', 'Mixer')),
    status VARCHAR(50) NOT NULL CHECK (status IN ('Active', 'Inactive', 'Under Maintenance')),
    last_cleaned_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Equipment Types
| Type | Description |
|------|-------------|
| Machine | General machinery equipment |
| Vessel | Container/vessel equipment |
| Tank | Storage tanks |
| Mixer | Mixing equipment |

### Equipment Statuses
| Status | Badge Color | Description |
|--------|-------------|-------------|
| Active |  Green | Equipment is operational |
| Inactive |  Yellow | Equipment is not in use |
| Under Maintenance |  Red | Equipment is being serviced |

---

##  Styling & Theming

The application uses CSS custom properties for consistent theming:

```css
:root {
  --primary-color: #4f46e5;     /* Indigo */
  --success-color: #10b981;     /* Green */
  --warning-color: #f59e0b;     /* Amber */
  --danger-color: #ef4444;      /* Red */
  --background: #f8fafc;        /* Light gray */
  --surface: #ffffff;           /* White */
}
```

---

##  Testing

Run frontend tests:
```bash
cd frontend
npm test
```

---

##  Available Scripts

### Backend (`/backend`)
| Script | Command | Description |
|--------|---------|-------------|
| Start | `npm start` | Run production server |
| Dev | `npm run dev` | Run with nodemon (hot reload) |

### Frontend (`/frontend`)
| Script | Command | Description |
|--------|---------|-------------|
| Start | `npm start` | Run development server |
| Build | `npm run build` | Create production build |
| Test | `npm test` | Run test suite |
| Eject | `npm run eject` | Eject from Create React App |

---

##  Technologies Used

### Frontend
- **React 19.2.3** - UI library
- **Vanilla CSS** - Styling with CSS custom properties
- **Fetch API** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express 4.18** - Web framework
- **pg 8.11** - PostgreSQL client
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Database
- **PostgreSQL 15** - Relational database

### Development Tools
- **nodemon** - Auto-restart on file changes
- **Jest** - Testing framework
- **React Testing Library** - Component testing

---

##  Future Improvements - If more time was alloted to work on, we could have implemented the following features to the current version of the application

- [ ] Add pagination for large datasets
- [ ] Implement user authentication & authorization
- [ ] Add bulk import/export functionality (CSV, Excel)
- [ ] Equipment history/audit log
- [ ] Dashboard with equipment statistics
- [ ] Email notifications for maintenance schedules
- [ ] Image upload for equipment photos
- [ ] QR code generation for equipment tagging

---

##  Troubleshooting

### Backend won't start
- Ensure PostgreSQL is running: `brew services start postgresql@15`
- Check if `.env` file exists with correct `DATABASE_URL`
- Verify database exists: `psql -l | grep equipment_tracker`

### Frontend can't connect to backend
- Ensure backend is running on port 5001
- Check browser console for CORS errors
- Verify API base URL in `frontend/src/services/api.js`

### Database connection issues
```bash
# Check PostgreSQL status
brew services list | grep postgresql

# Restart PostgreSQL
brew services restart postgresql@15

# Test connection
/opt/homebrew/opt/postgresql@15/bin/psql -d equipment_tracker -c "SELECT 1"
```

---


