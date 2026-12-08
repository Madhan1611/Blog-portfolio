# Blog-portfolio

# 📝 Blog Portfolio Web Application

A modern, responsive, full-stack Blog Portfolio Web Application developed using **React.js, Node.js, Express.js, MongoDB, and Firebase Authentication**.

This application allows visitors to explore published blog articles, while authorized administrators can securely manage blog content through a dedicated Admin Panel.

---

## 🚀 Project Overview

The Blog Portfolio Web Application is designed to provide a dynamic platform for creating, publishing, viewing, editing, and managing blog posts.

The application integrates MongoDB for database management and Firebase Authentication for secure user registration and login. It uses a RESTful API architecture to connect the frontend and backend.

### 🎯 Objectives

- Develop a responsive and user-friendly blog portfolio website.
- Integrate MongoDB for storing and retrieving blog data.
- Implement user registration and login using Firebase Authentication.
- Create a dedicated Admin Panel.
- Implement CRUD operations for blog management.
- Restrict administrative operations to authorized users.
- Establish secure communication between frontend and backend.

---

## ✨ Features

- **Responsive Design:** Modern interface compatible with desktop and mobile devices.
- **User Authentication:** Firebase-based signup and login.
- **Logout Functionality:** Securely end user sessions.
- **Dynamic Blog Display:** Fetch and display blog posts from MongoDB.
- **Admin Dashboard:** Dedicated content-management interface.
- **Create Posts:** Add new blog articles.
- **Edit Posts:** Update existing blog content.
- **Delete Posts:** Remove unwanted articles.
- **Draft Management:** Save posts without publishing them.
- **Admin Authorization:** Restrict management operations to approved administrators.
- **Search Functionality:** Search blog posts by title, excerpt, and category.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| Firebase Authentication | User authentication |
| Firebase Admin SDK | Server-side token verification |
| Axios | API communication |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
blog-portfolio-fullstack/
│
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   └── Blog.js
│   │
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── App.js
│   │   ├── api.js
│   │   ├── firebase.js
│   │   ├── index.js
│   │   └── styles.css
│   │
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd blog-portfolio-fullstack
```

### 2. Backend Configuration

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/blogPortfolio
FIREBASE_SERVICE_ACCOUNT=./service-account.json
ADMIN_UIDS=YOUR_FIREBASE_ADMIN_UID
CLIENT_ORIGIN=http://localhost:3000
```

For MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string.

Download your Firebase Admin SDK service-account JSON file and configure its path locally.

### 3. Start the Backend

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 4. Frontend Configuration

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` and configure your Firebase Web App credentials:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_FIREBASE_API_KEY=YOUR_API_KEY
REACT_APP_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
REACT_APP_FIREBASE_APP_ID=YOUR_APP_ID
```

### 5. Start the Frontend

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

---

## 🔥 Firebase Configuration

1. Create a project in Firebase Console.
2. Register a Web Application.
3. Enable Email/Password authentication.
4. Configure Firebase credentials in the frontend `.env` file.
5. Generate a Firebase Admin SDK service-account key.
6. Configure the service-account path in the backend `.env` file.
7. Create an administrator account and add its Firebase UID to `ADMIN_UIDS`.

Firebase Authentication handles user identity, while the backend verifies Firebase ID tokens before granting access to protected operations.

---

## 🗄️ MongoDB Database

**Database Name:** `blogPortfolio`

**Collection Name:** `blogs`

### Blog Schema

| Field | Data Type |
|---|---|
| title | String |
| excerpt | String |
| content | String |
| coverImage | String |
| category | String |
| published | Boolean |
| author | String |
| createdAt | Date |
| updatedAt | Date |

MongoDB stores blog information and allows the application to dynamically retrieve and manage articles.

---

## 🔐 Authentication and Admin Access

The application uses Firebase Authentication for user registration and login.

The backend uses Firebase Admin SDK to verify the authentication token.

Only authenticated users whose Firebase UID is included in the backend's `ADMIN_UIDS` configuration can access administrative operations.

**Admin functionalities:**
- Add new blog posts.
- View all blog posts, including drafts.
- Edit existing posts.
- Delete posts.
- Publish or save posts as drafts.

Unauthorized users cannot perform these administrative operations.

---

## 🔄 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/blogs` | Retrieve published posts |
| GET | `/api/blogs/:id` | Retrieve a specific post |
| POST | `/api/blogs` | Create a new post |
| PUT | `/api/blogs/:id` | Update an existing post |
| DELETE | `/api/blogs/:id` | Delete a post |

**Note:** Administrative endpoints require a valid Firebase ID token and authorized administrator UID. Use `?admin=true` on the blog listing endpoint only with admin authorization to retrieve drafts and unpublished posts.

---

## 🔒 Security Guidelines

- Never upload `.env` files to GitHub.
- Never expose Firebase Admin SDK service-account credentials.
- Store MongoDB connection credentials securely.
- Verify authentication tokens on the backend.
- Restrict administrative operations using UID-based authorization.
- Use environment variables for sensitive configuration.

---

## 🔮 Future Enhancements

- Blog comments and feedback.
- Like and bookmark functionality.
- Image upload integration.
- Forgot-password functionality.
- Rich-text editor.
- Pagination and filtering.
- User profile management.
- SEO optimization.
- Blog analytics dashboard.

---

## 🎓 Learning Outcomes

Through this project, the following technical concepts are demonstrated:

- Full-stack web application development.
- React component-based architecture.
- REST API development using Express.js.
- MongoDB database connectivity.
- Mongoose schema and model creation.
- Firebase user authentication.
- Server-side authentication token verification.
- Admin authorization and access control.
- CRUD operations.
- Frontend and backend integration.

---

## 👨‍💻 Author

**Madhan G**

B.E. Electronics and Communication Engineering

Kingston Engineering College

---

## 📜 License

This project is developed for educational and learning purposes.

---

⭐ If you find this project useful, consider giving this repository a star!

**Built with curiosity and a passion for learning full-stack development.**
