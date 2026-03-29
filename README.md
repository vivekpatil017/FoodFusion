# FoodFusion 🍕

FoodoraX is a premium, full-stack food delivery and social exploration platform. It combines the functionality of a food ordering app with the engaging experience of a Reels-style short-video feed, allowing users to discover new dishes and restaurants through immersive visual content.

## ✨ Features

- 🎥 **Reels-style Video Feed**: Discover food through a vertical, snap-scrolling video interface.
- 🔐 **Dual Authentication**: Separate login and registration flows for **Users** and **Sellers**.
- 🏪 **Store Profiles**: Dedicated pages for restaurants with grid-based layouts and food item listings.
- 🎨 **Premium UI/UX**: Modern, glassmorphic design using Tailwind CSS 4 and Framer Motion for smooth animations.
- 📁 **Media Management**: High-performance image and video handling integrated with ImageKit.
- 📱 **Fully Responsive**: Optimized for all screen sizes, from mobile to desktop.
- ❤️ **Interactive Elements**: Like videos, save items, and visit store profiles directly from the feed.

## 🛠️ Tech Stack

### Frontend
- **React 19**: Modern UI development.
- **Vite**: Ultra-fast build tool and development server.
- **Tailwind CSS 4**: Utility-first styling with the latest features.
- **Framer Motion**: Smooth, high-performance animations.
- **Lucide React**: Clean and consistent iconography.
- **React Router Dom**: Client-side routing.
- **Axios**: Promised-based HTTP client for API requests.

### Backend
- **Node.js**: JavaScript runtime.
- **Express.js**: Fast, unopinionated web framework.
- **MongoDB & Mongoose**: NoSQL database and object modeling.
- **JSON Web Tokens (JWT)**: Secure authentication and authorization.
- **Bcrypt**: Password hashing and security.
- **ImageKit**: Cloud-based image and video management.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB account (local or Atlas)
- ImageKit account (for media uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FoodoraX
   ```

2. **Backend Setup**
   ```bash
   cd Backend
   npm install
   ```
   Create a `.env` file in the `Backend` directory and add:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   IMAGEKIT_PUBLIC_KEY=your_public_key
   IMAGEKIT_PRIVATE_KEY=your_private_key
   IMAGEKIT_URL_ENDPOINT=your_endpoint
   ```
   *Note: Ensure you have your MongoDB and ImageKit credentials ready.*

3. **Frontend Setup**
   ```bash
   cd ../Frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd Backend
   # Use your preferred start script, e.g.,
   node server.js (optional)
   npx nodemon server.js
   ```

2. **Start the Frontend Development Server**
   ```bash
   cd Frontend
   npm run dev
   ```

---

## 📂 Project Structure

```text
FoodFusion/
├── Backend/                # Express API & Server
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API endpoints
│   │   ├── middlewares/    # Auth & validation
│   │   └── db/             # Database connection
│   └── server.js           # Server entry point
├── Frontend/               # Vite + React Client
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components (Home, Auth, Profile)
│   │   ├── routes/         # App routing logic
│   │   └── theme/          # Global styles & configuration
│   └── index.html
└── README.md
```

## 🔐 Security
- Passwords are hashed using **Bcrypt** before saving to the database.
- Private routes are protected via **JWT** middleware.
- Environment variables are managed using `dotenv`.

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is licensed under the ISC License.
