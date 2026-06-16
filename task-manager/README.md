# Contact Manager — CRUD Application

A full-stack CRUD application built with **Node.js + Express** (backend), **React** (frontend), and **MongoDB** (database). Manages contact registrations with a form matching the design in the exam brief.

---

## Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Backend   | Node.js, Express.js, Mongoose, MongoDB  |
| Frontend  | React 18, React Router v6, Vite         |
| Styling   | Custom CSS (purple/blue theme)          |
| Extras    | express-validator, react-hot-toast, morgan, cors |

---

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── config/db.js              # MongoDB connection
│   │   ├── models/Task.js            # Contact mongoose model
│   │   ├── controllers/taskController.js  # CRUD logic
│   │   ├── routes/taskRoutes.js      # Express routes + validation
│   │   ├── middleware/errorMiddleware.js  # Global error handler
│   │   ├── utils/apiFeatures.js      # Filter/sort/paginate
│   │   ├── app.js                    # Express app setup
│   │   └── server.js                 # Entry point
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskForm.jsx          # The main contact form
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskItem.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx              # Contact list + search
│   │   │   ├── AddTask.jsx           # Register new contact
│   │   │   ├── EditTask.jsx          # Edit existing contact
│   │   │   └── NotFound.jsx
│   │   ├── services/taskService.js   # Axios API calls
│   │   ├── hooks/useTasks.js         # Custom React hook
│   │   ├── routes/AppRoutes.jsx      # React Router config
│   │   ├── styles/main.css           # All styling
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

---

## Setup & Run

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (or a MongoDB Atlas URI)

### 1. Install Dependencies

```bash
# From the root folder
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/contact_manager
NODE_ENV=development
```

For MongoDB Atlas replace `MONGO_URI` with your Atlas connection string.

### 3. Start the Backend

```bash
cd backend
npm run dev      # development (with nodemon)
# or
npm start        # production
```

Server runs at: `http://localhost:5000`

### 4. Start the Frontend

```bash
cd frontend
npm run dev
```

App runs at: `http://localhost:5173`  
(Vite proxies `/api/*` requests to the backend automatically)

---

## API Endpoints

| Method | Endpoint             | Description           |
|--------|----------------------|-----------------------|
| GET    | `/api/contacts`      | Get all contacts      |
| GET    | `/api/contacts/:id`  | Get single contact    |
| POST   | `/api/contacts`      | Create new contact    |
| PUT    | `/api/contacts/:id`  | Update contact        |
| DELETE | `/api/contacts/:id`  | Delete contact        |
| GET    | `/api/health`        | API health check      |

### Query Parameters (GET /api/contacts)
- `search` — full-text search across name, email, company, country
- `sort` — e.g. `sort=-createdAt`
- `page` — page number (default: 1)
- `limit` — results per page (default: 10)

---

## Features

- ✅ Full CRUD — Create, Read, Update, Delete contacts
- ✅ Form validation (client-side + server-side with express-validator)
- ✅ Search contacts by name, email, company, country
- ✅ Responsive design — works on mobile and desktop
- ✅ Error handling middleware with descriptive messages
- ✅ Toast notifications for all actions
- ✅ Delete confirmation modal
- ✅ Split purple/white form design matching the exam brief
- ✅ React Router navigation with 404 page
- ✅ Custom `useTasks` hook for state management

---

## Contact Form Fields

**General Information**
- Title (dropdown: Mr, Mrs, Ms, Dr, Prof, Other)
- First Name / Last Name
- Position (dropdown)
- Company
- Business Arena / Employees (dropdown)

**Contact Details**
- Street + Number
- Additional Information
- Zip Code / Place
- Country
- Phone Code + Phone Number
- Email
- Terms & Conditions acceptance
