# Blog API

A secure and scalable RESTful Blog API built with **Node.js**, **Express.js**, and **MongoDB**. The API provides user authentication, blog post management, comments, likes, pagination, search, category filtering, and role-based authorization using a clean MVC architecture.

---

## Features

### Authentication

- User registration
- User login with JSON Web Token (JWT)
- Password hashing using bcrypt
- Protected routes with authentication middleware
- Role-based authorization (User/Admin)

### Blog Posts

- Create a post
- Get all posts
- Get a single post
- Update own posts (or any post as admin)
- Delete own posts (or any post as admin)
- Clear all posts (Admin only)

### Comments

- Add comments to posts
- Get all comments for a post
- Update own comments (or any comment as admin)
- Delete own comments (or any comment as admin)
- Clear all comments for a post (Admin only)

### Additional Features

- Pagination
- Search posts by title or content
- Filter posts by category
- Like / Unlike posts
- MongoDB relationships using Mongoose population
- Environment variable configuration
- Modular MVC architecture

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

---

## Development Tools

- Postman (API testing)

---

## Project Structure

```text
blog-api
│
├── config
│   └── db.js
│
├── controllers
│   ├── authController.js
│   ├── postController.js
│   └── commentController.js
│
├── middleware
│   ├── authMiddleware.js
│   └── adminMiddleware.js
│
├── models
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
│
├── routes
│   ├── authRoutes.js
│   ├── postRoutes.js
│   └── commentRoutes.js
│
├── utils
│   └── tokens.js
│
├── app.js
├── server.js
├── .env
├── .gitignore
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate into the project

```bash
cd blog-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file and configure the following variables:

```env
MONGO_URI=your_mongodb_connection
PORT=3000
JWT_SECRET=your_secret_key
JWT_EXPIRE=3d
```

Start the development server

```bash
npm run dev
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register
```

Register a new user.

```http
POST /api/auth/login
```

Authenticate a user and receive a JWT token.

---

### Posts

```http
POST /api/posts
```

Create a new blog post.

```http
GET /api/posts
```

Retrieve all posts with pagination, search, and category filtering.

```http
GET /api/posts/:id
```

Retrieve a single post.

```http
PUT /api/posts/:id
```

Update a post (Owner or Admin).

```http
DELETE /api/posts/:id
```

Delete a post (Owner or Admin).

```http
DELETE /api/posts
```

Delete all posts (Admin only).

---

### Comments

```http
POST /api/comments/:id
```

Add a comment to a post.

```http
GET /api/comments/:id
```

Retrieve all comments for a post.

```http
PUT /api/comments/:id
```

Update a comment (Owner or Admin).

```http
DELETE /api/comments/:id
```

Delete a comment (Owner or Admin).

```http
DELETE /api/comments/:id/all
```

Delete all comments for a post (Admin only).

---

### Likes

```http
PATCH /api/posts/:id/like
```

Like or unlike a blog post.

---

---

### Dislikes

```http
PATCH /api/posts/:id/dislike
```

Dislike or remove dislike from a blog post.

---

## Query Parameters

### Pagination

```http
GET /api/posts?page=1&limit=10
```

### Search

```http
GET /api/posts?search=react
```

### Category Filtering

```http
GET /api/posts?category=Technology
```

### Combined Example

```http
GET /api/posts?page=2&limit=5&search=node&category=Technology
```

---

## Security Features

- Passwords are hashed using bcrypt before storage.
- JWT-based authentication.
- Protected API routes using authentication middleware.
- Role-based authorization for administrative actions.
- Users can only modify or delete their own resources unless they have administrator privileges.

---

## Future Improvements

- Image uploads for blog posts
- Email verification
- Bookmark/Favorite posts
- Rich text editor support
- API documentation with Swagger
- Unit and integration tests
- Docker support

---

## Author

**Mursal Ugas Ali**

MERN Stack Developer

LinkedIn: [Mursal Ugas Ali](https://www.linkedin.com/in/mursal-ugas-remote)

---

## License

This project is available for learning and educational purposes.
