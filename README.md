# Stock Prediction Portal

A web portal built with React.js and Vite, and Django for stock prediction. It serves as a dashboard where we can integrate our Machine Learning (ML) or Artificial Intelligence (AI)-based models for stock prediction.

# Project Overview

The Stock Prediction Portal is a security-sensitive web application. Therefore, it is essential to implement robust security features to protect the application and its users.

In this project, SimpleJWT has been used for authentication and authorization. Additionally, Axios interceptors have been implemented to modify HTTP requests and responses, particularly to handle refresh tokens.

The primary goal of this project is to provide a portal where stock prediction models can be integrated. Moreover, it offers a clean and simple user interface with essential pages, including a homepage, login page, and registration page.

This project is intended for learning, experimentation, and further development.

# Problem Statement

Security vulnerabilities are common in many web applications and portals, potentially leading to significant security risks. Therefore, implementing appropriate security measures is essential.

Apart from security, maintaining a clean and user-friendly UI/UX is equally important. Adding too many unnecessary features can make an interface complicated and difficult to navigate. Thus, this project focuses on providing a simple, clean, and user-friendly interface while maintaining essential security features.

# Technologies and Libraries Used

- React.js (for frontend development)
- Bootstrap (for ready-made styling components)
- Django REST Framework (for backend development and API endpoints)
- Axios (for communication between React and Django)
- SimpleJWT (for access and refresh token management)
- Axios Interceptors (for modifying HTTP requests and responses)
- Python Decouple (for managing environment variables and application secrets)

# Getting Started

## Prerequisites

1. Create and Activate a Virtual Environment
   - For macOS

```bash
python -m venv env_file_name
source env_file_name/bin/activate
```

- For Windows

```bash
python -m venv env_file_name
env_file_name\Scripts\activate
```

2. Install Dependencies

- Backend

Install the backend dependencies using the requirements.txt file inside the backend-drf directory.

- Frontend

Install the frontend dependencies using the frontend-requirements.txt file inside the frontend-react directory.

3. Run the Development Servers

- Frontend

```bash
npm run server
```

- Backend

```bash
python manage.py runserver
```
