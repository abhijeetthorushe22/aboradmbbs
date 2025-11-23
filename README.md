# Study in Russia - Full Stack Website

A complete full-stack web application inspired by the RACUS (Group of Russian state universities) website for promoting Russian higher education to international students. Built with React frontend and Node.js/Express backend with MongoDB database.

## 🚀 Features

### Frontend (React)

- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Interactive Navigation**: Multi-level navigation with dropdown menus
- **University Filtering**: Filter universities by category (Medicine, Engineering, Economics, Humanities)
- **Interactive Map**: Visual representation of Russian universities across the country
- **Modern UI/UX**: Clean, professional design matching the original RACUS website
- **Multi-language Support**: Language selector for RU, EN, and FR
- **Application Forms**: Multi-step application forms with validation
- **Contact Forms**: Integrated contact forms with backend processing

### Backend (Node.js/Express)

- **RESTful API**: Complete API for universities, applications, and contacts
- **MongoDB Database**: Scalable database with proper schemas
- **Authentication**: JWT-based authentication for admin users
- **Admin Dashboard**: Complete admin panel for managing applications and contacts
- **Email Integration**: Automated email notifications
- **File Upload**: Document upload functionality
- **Rate Limiting**: API protection against abuse
- **Security**: Helmet.js for security headers and validation

## 📄 Pages & Features

### Public Pages

1. **Home Page**: Main landing page with university grid and filters
2. **Universities Page**: Detailed university listings with category filtering
3. **Map Page**: Interactive map showing university locations across Russia
4. **Application Form**: Multi-step form for university applications
5. **Contact Form**: Contact form with backend processing

### Admin Pages

1. **Admin Dashboard**: Overview with statistics and recent activity
2. **Applications Management**: View and manage all applications
3. **Contacts Management**: Handle contact form submissions
4. **User Management**: Manage admin and counselor accounts

## 🛠️ Technologies Used

### Frontend

- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing and navigation
- **CSS3**: Custom styling with modern features and animations
- **SVG**: Vector graphics for icons and map
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

### Backend

- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **JWT**: JSON Web Tokens for authentication
- **Multer**: File upload middleware
- **Nodemailer**: Email sending functionality
- **Helmet**: Security middleware
- **Express Rate Limit**: API rate limiting

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or MongoDB Atlas)

### Quick Setup

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd study-in-russia-website
   ```

2. **Install all dependencies:**

   ```bash
   npm run setup
   ```

3. **Set up environment variables:**

   - Copy `server/config.env` and update with your settings
   - Set up MongoDB connection string
   - Configure email settings (optional)

4. **Start the full-stack application:**
   ```bash
   npm run dev
   ```

### Manual Setup

If you prefer to set up frontend and backend separately:

#### Frontend Setup

```bash
npm install
npm start
```

#### Backend Setup

```bash
cd server
npm install
npm run dev
```

### Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Admin Dashboard**: http://localhost:3000/admin

### Default Admin Credentials

- **Email**: admin@edurussia.ru
- **Password**: admin123

### Building for Production

```bash
# Build frontend
npm run build

# Start production server
cd server && npm start
```

## 📁 Project Structure

```
study-in-russia-website/
├── src/                          # React Frontend
│   ├── components/
│   │   ├── Header.js            # Navigation header
│   │   ├── Footer.js            # Footer with contact info
│   │   ├── ApplyButton.js       # Floating apply button
│   │   ├── ApplicationForm.js   # Multi-step application form
│   │   ├── ContactForm.js       # Contact form modal
│   │   └── AdminDashboard.js    # Admin dashboard
│   ├── pages/
│   │   ├── HomePage.js          # Main landing page
│   │   ├── UniversitiesPage.js  # Universities listing
│   │   └── MapPage.js           # Interactive map page
│   ├── services/
│   │   └── api.js               # API service layer
│   ├── App.js                   # Main app component
│   ├── App.css                  # Main styles
│   ├── index.js                 # App entry point
│   └── index.css                # Global styles
├── server/                      # Node.js Backend
│   ├── models/
│   │   ├── University.js        # University data model
│   │   ├── Application.js       # Application data model
│   │   ├── User.js              # User data model
│   │   └── Contact.js           # Contact data model
│   ├── routes/
│   │   ├── universities.js      # University API routes
│   │   ├── applications.js      # Application API routes
│   │   ├── contacts.js          # Contact API routes
│   │   └── admin.js             # Admin API routes
│   ├── middleware/
│   │   └── auth.js              # Authentication middleware
│   ├── server.js                # Main server file
│   ├── package.json             # Backend dependencies
│   └── config.env               # Environment variables
├── package.json                 # Frontend dependencies
└── README.md                    # This file
```

## Customization

### Adding New Universities

Edit the `universities` array in the page components to add new universities:

```javascript
const universities = [
  {
    name: "University Name",
    category: "Medicine", // Medicine, Engineering, Economics, Humanities
    logo: "🏥",
    color: "#3b82f6",
  },
];
```

### Styling

- Main styles are in `src/App.css`
- Global styles are in `src/index.css`
- Colors and fonts can be customized by modifying CSS variables

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.js`
3. Update navigation in `src/components/Header.js`

## Features to Implement

- University detail pages
- Application form
- News and events section
- Contact form
- Search functionality
- Backend integration
- Admin panel for content management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational purposes. Please respect the original RACUS website design and content rights.

## Contact

For questions about this implementation, please refer to the original RACUS website at [edurussia.ru](https://edurussia.ru)
