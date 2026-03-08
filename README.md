# 💪 FitLife Gym Website

A modern, responsive gym website built with the MERN stack, designed to help gym members manage their fitness journey, book classes, track progress, and stay connected with trainers.

## 🌟 Features

### 🏋️‍♂️ Core Features
- **Hero Section**: Eye-catching landing section with call-to-action buttons
- **Workout Sessions**: Browse and discover various workout programs and classes
- **Gallery**: Visual showcase of gym facilities, equipment, and member achievements
- **Pricing Plans**: Transparent membership pricing with different tiers
- **BMI Calculator**: Interactive tool for health and fitness assessment
- **Contact Form**: Functional contact system with email notifications

### 🎯 Interactive Components
- **Responsive Navigation**: Mobile-friendly menu with smooth scrolling
- **Dynamic Content**: React-powered interactive elements
- **Toast Notifications**: User-friendly feedback system
- **Form Validation**: Client-side validation with error handling
- **Loading States**: Smooth loading animations for better UX

### 📧 Backend Features
- **RESTful API**: Clean and scalable API architecture
- **Email Service**: Automated email notifications for contact submissions
- **CORS Support**: Secure cross-origin resource sharing
- **Environment Configuration**: Flexible environment-based setup

## 🛠️ Technologies Used

### Frontend
- **React 19.1.1** - Modern UI library with hooks and concurrent features
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **React Icons** - Comprehensive icon library
- **React Toastify** - Elegant notification system
- **React Spinners** - Loading animations
- **Axios** - HTTP client for API requests

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **Nodemailer** - Email sending service
- **CORS** - Cross-origin resource sharing middleware
- **Dotenv** - Environment variable management
- **Nodemon** - Development auto-restart tool

### Development Tools
- **ESLint** - Code quality and style enforcement
- **TypeScript Compiler** - Type checking and compilation

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/gym-website.git
cd gym-website
```

### 2. Install Dependencies

#### Frontend Setup
```bash
cd frontened
npm install
```

#### Backend Setup
```bash
cd backened
npm install
```

### 3. Environment Configuration

Create a `.env` file in the `backened` directory:
```env
PORT=4000
FRONTEND_URL=http://localhost:5176

# Gmail SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SERVICE=gmail
SMTP_MAIL=your-email@gmail.com
SMTP_PASSWORD=your-gmail-app-password
```

**Note**: To enable email functionality:
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the App Password in the `SMTP_PASSWORD` field

### 4. Run the Application

#### Start Backend Server
```bash
cd backened
npm run dev
```

#### Start Frontend Development Server
```bash
cd frontened
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5176
- Backend API: http://localhost:4000

## 📖 Usage

### For Gym Members
1. **Browse Homepage**: Explore gym features and facilities
2. **View Workout Sessions**: Discover available classes and programs
3. **Calculate BMI**: Use the BMI calculator for health assessment
4. **View Pricing**: Compare membership plans and pricing
5. **Gallery**: Visual tour of gym facilities
6. **Contact**: Reach out via the contact form for inquiries

### For Administrators
1. **Monitor Contact Forms**: Receive email notifications for new submissions
2. **Update Content**: Modify React components to update gym information
3. **Manage Pricing**: Update pricing plans in the Pricising component
4. **Gallery Management**: Add/update gym photos in the Gallery component

### API Endpoints
- `POST /api/contact` - Submit contact form
- `POST /send/mail` - Legacy contact endpoint (backward compatible)

## 🎨 Customization

### Styling
The application uses custom CSS with a modern, fitness-themed design. Main styles are located in:
- `frontened/src/App.css` - Global styles and component-specific CSS

### Adding New Features
1. Create new components in `frontened/src/components/`
2. Add routes in `App.jsx`
3. Implement backend endpoints in `backened/app.js`
4. Update styling in `App.css`

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Development Scripts

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend
```bash
npm start        # Start production server
npm run dev      # Start development server with auto-restart
```

## 📸 Screenshots

*Add screenshots of your gym website here*

```
[Homepage Screenshot]
[Contact Form Screenshot]
[BMI Calculator Screenshot]
[Gallery Screenshot]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing UI library
- Vite for the blazing-fast development experience
- Nodemailer for reliable email functionality
- All contributors and community members

## 📞 Support

For support, questions, or feature requests:
- Create an issue in the GitHub repository
- Contact via the website's contact form
- Email: [your-email@gmail.com]

---

**Built with ❤️ for the fitness community**
