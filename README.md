# Nikhil Singh Bisht - Student Portfolio

A modern, responsive portfolio website for a 3rd year Computer Science student, built with React (frontend) and Node.js (backend).

## 👨‍🎓 **About Me**

**Nikhil Singh Bisht** - 3rd Year Computer Science Student
- **Email**: bishtn864@gmail.com
- **Phone**: +91 6397150544
- **LinkedIn**: [nikhil-singh-bisht-08943431b](https://www.linkedin.com/in/nikhil-singh-bisht-08943431b)
- **Location**: India

## 🚀 **Features**

- **Responsive Design**: Mobile-first approach with modern CSS
- **React Router**: Client-side routing for smooth navigation
- **Contact Form**: Functional contact form with backend API
- **Project Showcase**: Display academic and personal projects
- **Modern UI**: Clean, professional design with hover effects
- **Student-Focused**: Tailored for internship and learning opportunities

## 💻 **Technical Skills**

### **Web Development**
- HTML, CSS, JavaScript
- React.js
- Node.js

### **Programming Languages**
- C++
- Java
- Python
- JavaScript

### **Tools & Technologies**
- Git, VS Code
- MongoDB, Postman
- Data Structures & Algorithms

## 🛠️ **Tech Stack**

### Frontend
- React 19
- React Router DOM
- Vite (Build tool)
- CSS3 with Flexbox/Grid

### Backend
- Node.js
- Express.js
- CORS enabled
- Body Parser

## 📁 **Project Structure**

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Projects.jsx
│   │   ├── Projects.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── backend/
│   ├── server.js
│   └── package.json
├── public/
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 **Projects Showcased**

- **Student Portfolio Website** (Featured)
- **E-Learning Platform**
- **Student Management System** (Java)
- **Data Structures Visualizer** (Python)
- **C++ Calculator**
- **Weather App** (React)

## 🚀 **Getting Started**

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

### Running the Application

#### Option 1: Run Frontend and Backend Separately

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   Backend will run on http://localhost:5000

2. **In a new terminal, start the frontend**
   ```bash
   npm run dev
   ```
   Frontend will run on http://localhost:5173

#### Option 2: Run Both Simultaneously

```bash
npm run dev:full
```

This will start both frontend and backend concurrently.

### Available Scripts

- `npm run dev` - Start frontend development server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build
- `npm run server` - Start backend server
- `npm run dev:full` - Start both frontend and backend

## 📡 **API Endpoints**

### Backend (Port 5000)

- `GET /api/health` - Health check endpoint
- `POST /api/contact` - Contact form submission

### Contact Form API

**Endpoint**: `POST /api/contact`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Internship Opportunity",
  "message": "Hello, I'd like to discuss an internship..."
}
```

**Response**:
```json
{
  "message": "Message sent successfully!",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🎨 **Customization**

### Personal Information
Update the following files with your information:

- `src/pages/Home.jsx` - Update skills and about section
- `src/pages/Projects.jsx` - Add your actual projects
- `src/pages/Contact.jsx` - Update contact details and social links

### Styling
- Modify CSS files in `src/` directory
- Update color scheme in `src/App.css`
- Adjust responsive breakpoints as needed

### Backend
- Modify `backend/server.js` to add more API endpoints
- Integrate with database (MongoDB, PostgreSQL, etc.)
- Add email service integration (Nodemailer, SendGrid, etc.)

## 📸 **Adding Your Photo**

1. **Save your photo** in the `public/` folder
2. **Update the photo source** in `src/pages/Home.jsx`
3. **Replace placeholder** with your actual photo path

## 🎓 **Student Opportunities**

This portfolio is designed to showcase:
- **Academic Projects**: Coursework and assignments
- **Personal Projects**: Self-initiated learning projects
- **Technical Skills**: Programming languages and tools
- **Learning Journey**: Growth and development as a student

## 🚀 **Deployment**

### Frontend
```bash
npm run build
```
Deploy the `dist/` folder to your hosting service.

### Backend
Deploy the `backend/` folder to your server or cloud platform.

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License.

## 📞 **Contact**

For questions or opportunities, please reach out:
- **Email**: bishtn864@gmail.com
- **Phone**: +91 6397150544
- **LinkedIn**: [Nikhil Singh Bisht](https://www.linkedin.com/in/nikhil-singh-bisht-08943431b)

---

*Built with ❤️ by Nikhil Singh Bisht - A passionate CS student learning and building amazing things!*
