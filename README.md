# Todo-App-React-Node

A simple **TODO application** built with **React.js** (frontend), **Node.js & Express.js** (backend), and **MongoDB** as the database.

---

## Features

- View all TODOs
- Create a TODO with title and optional description
- Edit a TODO
- Mark a TODO as done/undone
- Delete a TODO
- API documented with Swagger UI

---

## Getting Started

### Backend (Server)

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Access Swagger UI to explore API endpoints:
   ```
   http://localhost:4000/api-docs/
   ```

### Frontend (Client)

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend:
   ```bash
   npm start
   ```

4. Open in your browser:
   ```
   http://localhost:3000/
   ```

---

## Notes

- Due to limitations in setting up a Docker-based MongoDB in the lab, the `.env` file was committed to the repository.
- MongoDB is hosted in the cloud and configured in the `.env` file.

---

## Directory Structure (Recommended)

```
server/
├─ controllers/
├─ models/
├─ routes/
└─ server.js

client/
├─ src/
│  ├─ components/
│  ├─ pages/
│  ├─ api/
│  └─ App.js
```

---

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Cloud-hosted)
- **API Documentation**: Swagger UI
