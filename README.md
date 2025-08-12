# Todo App

A minimal, modern Todo application.
Features include user authentication, CRUD for tasks, and a clean UI.

## Tech Stack

- **Frontend:** React + Material UI
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose ODM)
- **Auth:** JWT, bcrypt
- **Logging:** Morgan
- **Other:** dotenv, axios

## Setup Instructions

### 1. Clone the Repository

```sh
git clone https://github.com/madhan-g-p/adhash_todoapp
cd todo-app
```

### 2. Install Dependencies

- **Backend:**
  ```sh
  cd backend
  npm install
  ```

- **Frontend:**
  ```sh
  cd ../frontend
  npm install
  ```

### 3. Set up Environment Variables

- Create a `.env` file in the `backend` folder with:
  ```
  MONGO_URI=your_mongodb_connection_string
  JWT_SECRET=your_jwt_secret
  PORT=5000
  ```
- Update frontend config if needed for API base URL.

### 4. Start the Application

- **Backend:**
  ```sh
  npm start
  ```

- **Frontend:**
  ```sh
  npm start
  ```

### 5. Access the App

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Key features

- User Registration & Login (JWT)
- Create, Read, Update, Delete Todos
- Responsive, minimal UI
- Secure password hashing
- Scalable structure

---

**Key Points:**
- Full stack, secure, and easy to run.
- Modern code and UI for quick demo.
- Ready for further extensions or production setup.