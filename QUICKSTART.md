# Quick Start Guide

## 🚀 Getting Started

### 1. Start MongoDB
- Open MongoDB Compass
- Click "Connect" to start the local MongoDB instance
- Or run: `mongod` in terminal

### 2. Run the Application

**Option A: Using PowerShell Script (Recommended)**
```powershell
.\start.ps1
```

**Option B: Manual Start**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

### 3. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### 4. First Time Usage
1. Click "Register" to create an account
2. Fill in username, email, and password
3. After registration, you'll be logged in automatically
4. Explore the dashboard, upload files, and chat!

## 📝 Features Overview

### Authentication
- ✅ User Registration
- ✅ User Login
- ✅ JWT-based Authentication
- ✅ Password Hashing with Bcrypt

### File Upload
- ✅ Upload PDF files
- ✅ Upload DOC/DOCX files
- ✅ View all uploaded documents
- ✅ Delete documents
- ✅ Max file size: 10MB

### Chat System
- ✅ Real-time messaging with Socket.IO
- ✅ Select users to chat with
- ✅ View conversation history
- ✅ Live message updates

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/doc_ai
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

### MongoDB Connection
The app connects to MongoDB at: `mongodb://localhost:27017/doc_ai`

Database name: `doc_ai`

Collections:
- `users` - User accounts
- `documents` - Uploaded files metadata
- `messages` - Chat messages

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MongoDB Compass connection
- Verify connection string in `.env`

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: Change port in `vite.config.js`

### File Upload Fails
- Check file size (max 10MB)
- Verify file type (PDF, DOC, DOCX only)
- Ensure `uploads/` folder exists in backend

### Chat Not Working
- Check if backend server is running
- Verify Socket.IO connection in browser console
- Ensure both users are logged in

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- cors - Cross-origin requests
- multer - File upload
- socket.io - Real-time communication

### Frontend
- react - UI library
- react-router-dom - Routing
- axios - HTTP client
- socket.io-client - Socket client

## 🔐 Security Notes

⚠️ **Important for Production:**
1. Change `JWT_SECRET` to a strong random string
2. Use environment variables for sensitive data
3. Enable HTTPS
4. Add rate limiting
5. Implement file scanning for uploads
6. Add input validation and sanitization

## 📧 Support

For issues or questions, check:
- MongoDB connection in MongoDB Compass
- Console logs in browser (F12)
- Terminal output for errors
