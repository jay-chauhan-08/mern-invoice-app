# MERN Invoice Generator

A full-stack **Invoice Generator Application** built using the **MERN Stack**.
This application allows users to create invoices, add items dynamically, update or delete items, save invoices to MongoDB, and generate a PDF preview of the invoice.

---

## 🚀 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Other Libraries

* Axios
* PDFKit (for PDF generation)

---

## 📂 Project Structure

```
mern-invoice-app
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   └── services
│   ├── App.jsx
│   └── package.json
│
└── README.md
```

---

# ⚙️ Setup Instructions

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/jay-chauhan-08/mern-invoice-app.git
```

Move into the project directory:

```bash
cd mern-invoice-app
```

---

# 🖥 Run Backend Server

Open terminal and go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend folder:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/myInvoice
```

Start the backend server:

```bash
npm run dev
```

Backend will run on:

```
http://localhost:5000
```

---

# 💻 Run Frontend

Open a new terminal and go to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend application:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

# 📄 API Endpoints

### Create Invoice

```
POST /api/invoices
```

### Generate Invoice PDF

```
POST /api/invoices/pdf
```

---

# ✨ Features

* Create Invoice
* Add Items dynamically
* Update Items
* Delete Items
* Calculate total automatically
* Save invoice in MongoDB
* Generate PDF invoice preview

---

# 👨‍💻 Author

**Jay Chauhan**

MERN Stack Developer
