# 📝 Fullstack Notes App (Dockerized)

A simple fullstack Notes application built using:

* ⚛️ React (Frontend)
* 🐍 Django + Django REST Framework (Backend)
* 🍃 MongoDB (Database)
* 🐳 Docker & Docker Compose (Containerization)

---

# 🚀 Features

* Create notes ✍️
* View all notes 📄
* Delete notes ❌
* Full REST API integration
* Dockerized environment (no manual setup required)

---

# 🧱 Tech Stack

| Layer    | Technology             |
| -------- | ---------------------- |
| Frontend | React (Vite)           |
| Backend  | Django + DRF           |
| Database | MongoDB                |
| DevOps   | Docker, Docker Compose |

---

# 📁 Project Structure

```
interview_practice/
 ├── backend/            # Django backend
 ├── frontend/           # React frontend
 ├── docker-compose.yml  # Docker orchestration
 ├── .gitignore
 └── README.md
```

---

# ⚙️ Prerequisites

Before running this project, make sure you have:

* Docker installed
* Docker Compose enabled

👉 Download Docker: https://www.docker.com/

---

# ▶️ How to Run the Project

---

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/your-repo.git
cd interview_practice
```

---

## 2️⃣ Run with Docker

```bash
docker compose up --build
```

👉 First run may take a few minutes (downloads dependencies)

---

## 3️⃣ Access the Application

* Frontend: http://localhost:5173
* Backend API: http://localhost:8000/api/notes/

---

# 🛑 Stop the Application

```bash
docker compose down
```

---

# 🔄 Development Notes

* Backend runs on port **8000**
* Frontend runs on port **5173**
* MongoDB runs on port **27017**
* Backend connects to MongoDB using Docker service name:

```python
MongoClient("mongodb://mongo:27017/")
```

---

# 📡 API Endpoints

| Method | Endpoint                | Description   |
| ------ | ----------------------- | ------------- |
| GET    | /api/notes/             | Get all notes |
| POST   | /api/notes/create/      | Create a note |
| DELETE | /api/notes/delete/<id>/ | Delete a note |

---

# 🧠 Key Concepts Demonstrated

* REST API development using Django REST Framework
* MongoDB integration using PyMongo
* Fullstack communication (React ↔ Django)
* Docker containerization
* Multi-service orchestration using Docker Compose

---

# ⚠️ Important Notes

* `node_modules/` and `venv/` are excluded using `.gitignore`
* `.env` file is not included for security reasons
* Docker handles all dependencies internally

---

# 🚀 Future Improvements

* Add update/edit note functionality
* Implement authentication (JWT)
* Add timestamps for notes
* Use serializers for better validation
* Add Nginx for production setup
* Deploy to cloud (AWS / Render / Docker Hub)

---

# 👨‍💻 Author

Your Name
GitHub: https://github.com/Katodozi

---

# 📌 Summary

This project demonstrates how to build and containerize a fullstack application using modern technologies, ensuring consistency and ease of setup across different environments.

---
