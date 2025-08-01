## Book manager
   Book Manager is a simple book management system where users can add book details to a library and later delete them when no longer needed.

## Features

- Add books by title and author  
- View current library in a list  
- Delete books from the library
- Easy integration with a backend API  

## Tech Stack

- **Frontend:** React  
- **Bundler:** Vite  
- **HTTP:** Fetch API

## Prerequisites

- Node.js 18+  
- npm  
- A backend API exposing book CRUD endpoints (e.g., `GET /api/books`, `POST /api/books`, `DELETE /api/books/{id}`)

## Clone Repository

   git clone https://github.com/<your-username>/react-book-manager.git
   cd react-book-manager

## Install dependencies

  npm install
  
## Configuration

   Create a .env file in the project root (if needed) to point to your backend. Example:
   VITE_API_BASE_URL=http://localhost:8080/api/books

## Run in development

  npm run dev
