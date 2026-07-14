# ShopEasy – Full-Stack E-commerce Application

ShopEasy is a colorful full-stack e-commerce web application built using React, Node.js, Express, and MongoDB.

## Features

- User registration
- User login
- Password encryption using bcrypt
- JWT authentication
- Mandatory login before entering the website
- Products fetched from MongoDB
- Responsive product cards
- Add products to cart
- Increase and decrease quantity
- Remove items from cart
- Clear complete cart
- Automatic total-price calculation
- Cart saved in browser localStorage
- Animated login page
- Responsive colorful user interface

## Technologies Used

### Frontend

- React
- Vite
- JavaScript
- HTML
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token
- CORS
- Nodemon

## Project Structure

```text
ecommerce-app/
├── frontend/
│   ├── public/
│   │   └── boy.png
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Auth.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── productController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   ├── index.js
│   └── package.json
│
└── README.md