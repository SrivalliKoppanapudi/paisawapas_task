# Product Management App

A full-stack **Product Management Application** that allows users to perform CRUD operations (Create, Read, Update, Delete) on products.  
It also supports **image uploads** using Multer and Cloudinary, with validation powered by Express Validator.

---

## 🚀 Features

- Add new products with details and images  
- View all products in a list/grid format  
- Edit existing product information  
- Delete products  
- Upload product images to **Cloudinary** using **Multer**  
- Input validation with **Express Validator**  
- RESTful API with Express backend  
- Modern React (Vite) frontend  

---

## 🛠️ Tech Stack

### Frontend
- React (with Vite)
- JSX Components
- Axios (for API calls)

### Backend
- Node.js with Express
- MongoDB / Mongoose (for database) *(adjust if you used another DB)*
- Multer (file upload middleware)
- Cloudinary (cloud image hosting)
- Express Validator (input validation)

---

## 📂 Project Structure

```
project/
├── backend/                # Server-side code
│   ├── config/             # Config files (DB, cloudinary, etc.)
│   ├── controllers/        # Controller logic
│   ├── middleware/         # Middlewares
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── services/           # Service layer
│   ├── uploads/            # Temporary uploads
│   ├── validators/         # Input validators
│   ├── server.js           # App entry point
│   └── package.json
│
├── frontend/               # Client-side code
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── AddProductForm.jsx
│   │   │   ├── EditProductForm.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductList.jsx
│   │   └── utils/          # API helper functions
│   │       └── api.js
│   ├── vite.config.js
│   └── package.json
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/SrivalliKoppanapudi/paisawapas_task.git
cd paisawapas_task
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` and configure:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run the backend:
```bash
npm start
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run at `http://localhost:5173` (default Vite port).  
Backend will run at `http://localhost:5000`.

---

## 📌 API Endpoints (Sample)

- `POST /api/products` → Create new product  
- `GET /api/products` → Get all products  
- `PUT /api/products/:id` → Update product  
- `DELETE /api/products/:id` → Delete product  

---

## 📸 Screenshots (Optional)

_Add some UI screenshots here if available._

---

## 🤝 Contributing

1. Fork the repo  
2. Create a feature branch: `git checkout -b feature-name`  
3. Commit changes: `git commit -m "Added new feature"`  
4. Push branch: `git push origin feature-name`  
5. Open a Pull Request  

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👩‍💻 Author

Developed by [Srivalli Koppanapudi](https://github.com/SrivalliKoppanapudi)
