# Task Management Application

A full-stack task management web application for creating, updating, and tracking tasks with user authentication.

## Features

✅ **User Authentication & Authorization**
- User registration and login
- JWT-based authentication
- Protected routes
- Secure password hashing

✅ **CRUD Operations for Tasks**
- Create new tasks
- Read/View all tasks
- Update task details
- Delete tasks
- Task filtering (All, Pending, In Progress, Completed)

✅ **Task Properties**
- Title and Description
- Status (Pending, In Progress, Completed)
- Priority (Low, Medium, High)
- Due Date
- Real-time status tracking

✅ **Responsive Design**
- Mobile-friendly interface
- Adaptive layouts
- Touch-optimized controls

✅ **Dashboard Statistics**
- Total tasks count
- Status-based breakdown
- Visual task cards
- Filter options

## Tech Stack

### Frontend
- React.js 18
- React Router DOM
- Axios for API calls
- CSS3 for styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd task-manager
```

2. **Install Backend Dependencies**
```bash
npm install
```

3. **Install Frontend Dependencies**
```bash
cd client
npm install
cd ..
```

4. **Configure Environment Variables**
Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secure_jwt_secret_key
NODE_ENV=development
```

For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
```

5. **Start MongoDB**
If using local MongoDB:
```bash
mongod
```

6. **Run the Application**

**Development mode (separate terminals):**
```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

The backend runs on http://localhost:5000
The frontend runs on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Tasks
- `GET /api/tasks` - Get all user tasks (protected)
- `GET /api/tasks/:id` - Get single task (protected)
- `POST /api/tasks` - Create task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## Project Structure

```
task-manager/
├── client/                  # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskList.js
│   │   │   └── *.css       # Component styles
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── models/                  # MongoDB Models
│   ├── User.js
│   └── Task.js
├── routes/                  # API Routes
│   ├── auth.js
│   └── tasks.js
├── middleware/              # Custom Middleware
│   └── auth.js
├── server.js               # Express Server
├── .env                    # Environment Variables
├── .gitignore
├── package.json
└── README.md
```

## Usage

### Register a New Account
1. Navigate to http://localhost:3000
2. Click "Register"
3. Fill in name, email, and password
4. Click "Register" button

### Login
1. Enter email and password
2. Click "Login" button

### Create a Task
1. Click "+ Add New Task" button
2. Fill in:
   - Task Title (required)
   - Description (required)
   - Status (Pending/In Progress/Completed)
   - Priority (Low/Medium/High)
   - Due Date (optional)
3. Click "Create Task"

### Update a Task
1. Click "Edit" on any task card
2. Modify the details
3. Click "Update Task"

### Delete a Task
1. Click "Delete" on any task card
2. Confirm deletion

### Filter Tasks
Use the filter buttons to view:
- All tasks
- Pending tasks
- In Progress tasks
- Completed tasks

## Features Demonstration

### Dashboard Stats
- Real-time count of total tasks
- Breakdown by status (Pending, In Progress, Completed)
- Visual indicators for task priorities

### Task Cards
- Colorful status badges
- Priority indicators
- Due date display
- Quick edit and delete actions

### Responsive Design
- Works on desktop, tablet, and mobile
- Touch-friendly buttons
- Adaptive layouts

## Security

- Passwords are hashed using bcrypt
- JWT tokens for stateless authentication
- Protected API routes require valid token
- User can only access their own tasks

## Future Enhancements

- Real-time updates using WebSockets
- Task categories/tags
- Task search functionality
- Email notifications for due dates
- File attachments
- Task comments
- Team collaboration
- Export tasks (PDF/CSV)

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify network access (if using Atlas)

**Frontend Not Starting:**
- Clear node_modules and reinstall
- Check port 3000 is available
- Verify all dependencies installed

**Authentication Issues:**
- Clear browser localStorage
- Check JWT_SECRET is set in .env
- Verify token is being sent in headers

## License

MIT License

## Author

Desabovina Bhargavi

## Expected Outcome

✅ Learn full-stack application structure
✅ Understand API integration
✅ Master dynamic data handling with React
✅ Implement user authentication and authorization
✅ Create CRUD operations
✅ Build responsive web interfaces
