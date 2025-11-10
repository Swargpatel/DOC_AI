# DOC_AI - Document Management & Chat Application

A full-stack application with authentication, document upload, and real-time chat features.

## Features

- 🔐 User Authentication (Login/Register)
- 📁 Document Upload (PDF & DOC files)
- 💬 Real-time Chat with Socket.IO
- 🎨 Modern UI with Gradient Backgrounds
- 🔒 JWT-based Authentication
- 📊 MongoDB Database

## Tech Stack

### Frontend
- React 19
- React Router DOM
- Axios
- Socket.IO Client
- Vite

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- Socket.IO
- JWT Authentication
- Multer (File Upload)
- Bcrypt (Password Hashing)

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (MongoDB Compass installed)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (already created with default values):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doc_ai
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

4. Make sure MongoDB is running (via MongoDB Compass or service)

5. Start the server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## Usage

1. **Register**: Create a new account with username, email, and password
2. **Login**: Sign in with your credentials
3. **Dashboard**: View overview of available features
4. **Upload**: Upload PDF and DOC/DOCX files (max 10MB)
5. **Chat**: Select users and start real-time conversations

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Upload
- `POST /api/upload` - Upload document (requires auth)
- `GET /api/upload` - Get all user documents (requires auth)
- `DELETE /api/upload/:id` - Delete document (requires auth)

### Chat
- `GET /api/chat/users` - Get all users (requires auth)
- `POST /api/chat/send` - Send message (requires auth)
- `GET /api/chat/conversation/:userId` - Get conversation (requires auth)

## Project Structure

```
DOC_AI/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Document.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── upload.js
│   │   └── chat.js
│   ├── middleware/
│   │   └── auth.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Upload.jsx
│   │   │   └── Chat.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Security Notes

- Change JWT_SECRET in production
- Passwords are hashed using bcrypt
- File upload restricted to PDF and DOC files only
- Maximum file size: 10MB
- JWT tokens expire in 7 days

## License

MIT
