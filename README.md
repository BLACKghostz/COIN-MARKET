# Coin Market

Coin Market is a **simple crypto discussion web application** built using React.  
It allows users to **discuss crypto market news and trends** such as which coins are rising or falling.

⚠️ This is **NOT a trading platform**.  
Users can only **discuss, comment, and save posts** — no buying, selling, or sharing crypto.

---

## 🚀 Project Description

The goal of this project is to create a clean and simple platform where users can:
- Post news or updates related to the crypto market
- Interact with other users through comments
- Save important posts to review later

This project focuses mainly on **frontend logic, user interaction, and state management**.

---

## ✨ Main Features

- User Authentication  
  - Login  
  - Signup  

- Post Management  
  - Create posts  
  - View posts  

- Interaction  
  - Comment on posts  
  - Save posts for later  

- UI  
  - Very simple and clean design  
  - Beginner-friendly layout  

---

## 🛠 Tech Stack

- React
- Django REST Framework
- JavaScript (ES6+)
- HTML5
- CSS3
- Bootstrap

---

## 📦 Project Status

- ✅ Frontend: Completed  
- ✅ Backend: Added under `backend/`

## 🐍 Backend Setup

The Django API is in the `backend/` directory. Install its dependencies, then run migrations and start the development server:

```bash
pip install -r backend/requirements.txt
python backend/manage.py migrate
python backend/manage.py runserver
```

The backend currently expects a local MySQL database named `crypto_db` on port `3306`. Set `DJANGO_SECRET_KEY` in the environment for deployments; the built-in development key is not for production.

---

## ⚙️ Application Flow

1. Users sign up or log in  
2. Users can create posts related to crypto market news  
3. Other users can comment on posts  
4. Posts can be saved to review later  
5. Protected routes ensure only logged-in users can access certain pages  

---

## 📚 What I Learned From This Project

- Writing cleaner and more optimized code  
- Finding simpler ways to solve complex logic  
- Using **Context API** for global state management  
- Implementing **Protected Routes**  
- Working with **React Hooks**  
- Using **Local Storage** for data persistence  
- Practical problem-solving and logical thinking  
- Improving confidence by building a complete frontend project  

---

## 🔮 Future Improvements

- Production deployment configuration
- Real-time updates
- Better UI/UX
- User profile management

---

## 👤 Author

**Abhiraj B**  
Full-Stack Web Development Fresher  

---

