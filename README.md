# Task Manager Frontend

Modern React frontend for the Task Manager application built with Vite.

## Features

- Modern React with Hooks
- Client-side routing with React Router
- Context API for state management
- Responsive design
- Real-time task management
- Advanced filtering and search
- User authentication and profile management
- Dashboard with statistics
- Toast notifications

## Tech Stack

- **React 18.2** - UI library
- **React Router 6** - Routing
- **Vite** - Build tool
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Notifications
- **date-fns** - Date formatting

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── PrivateRoute.jsx   # Route protection
│   │   ├── TaskCard.jsx       # Task display card
│   │   ├── TaskModal.jsx      # Task create/edit modal
│   │   └── StatCard.jsx       # Statistics card
│   ├── context/
│   │   └── AuthContext.jsx    # Auth state management
│   ├── pages/
│   │   ├── Login.jsx          # Login page
│   │   ├── Register.jsx       # Registration page
│   │   ├── Dashboard.jsx      # Dashboard with stats
│   │   ├── Tasks.jsx          # Task management page
│   │   └── Profile.jsx        # User profile page
│   ├── services/
│   │   ├── api.js             # Axios configuration
│   │   ├── authService.js     # Auth API calls
│   │   └── taskService.js     # Task API calls
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Available Pages

### Public Pages
- `/login` - User login
- `/register` - User registration

### Protected Pages (Require Authentication)
- `/dashboard` - Overview with statistics
- `/tasks` - Task management with filters
- `/profile` - User profile settings

## Components

### Navbar
Navigation component with links to main pages and logout functionality.

### PrivateRoute
HOC component that protects routes requiring authentication.

### TaskCard
Displays task information with edit and delete actions.

### TaskModal
Modal form for creating and editing tasks.

### StatCard
Displays statistics in a card format with icons.

## Context

### AuthContext
Manages authentication state throughout the application:
- User information
- Login/logout functions
- Registration
- Profile updates

## Services

### api.js
Axios instance with:
- Base URL configuration
- Request interceptor (adds JWT token)
- Response interceptor (handles errors)

### authService.js
Authentication-related API calls:
- Login
- Register
- Get profile
- Update profile

### taskService.js
Task-related API calls:
- Get tasks with filters
- Create task
- Update task
- Delete task
- Get statistics

## Styling

The application uses custom CSS with:
- CSS variables for theming
- Responsive design
- Utility classes
- Component-specific styles

### Color Scheme
- Primary: #4f46e5
- Secondary: #10b981
- Danger: #ef4444
- Warning: #f59e0b
- Info: #3b82f6

## Features in Detail

### Authentication
- Secure login and registration
- JWT token storage in localStorage
- Automatic token refresh
- Protected routes

### Task Management
- Create, edit, and delete tasks
- Filter by status, priority, category
- Search functionality
- Sort by various fields
- Task statistics

### Dashboard
- Total tasks count
- Tasks in progress
- Completed tasks
- Overdue tasks
- Recent tasks display

### Profile Management
- Update name and email
- Change password
- Update avatar
- View account information

## API Integration

The frontend communicates with the backend API at:
- Development: `http://localhost:5000/api` (via proxy)
- Production: Configure in `vite.config.js`

## Environment Configuration

API proxy is configured in `vite.config.js`:

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
  },
}
```

## State Management

Uses React Context API for:
- Authentication state
- User information
- Auth methods (login, register, logout)

## Routing

Protected routes require authentication:
- Redirects to `/login` if not authenticated
- Redirects to `/dashboard` if already authenticated (for public pages)

## Error Handling

- API errors displayed via toast notifications
- Form validation feedback
- Loading states for async operations

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Hot Module Replacement
Vite provides instant HMR for a smooth development experience.

### Code Linting
```bash
npm run lint
```

## Deployment

### Vercel
1. Connect your repository
2. Configure build command: `npm run build`
3. Set output directory: `dist`
4. Deploy

### Netlify
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy

### Update API URL for Production
Update the proxy or API base URL in `src/services/api.js` for production deployment.

## Common Issues

### CORS Errors
- Ensure backend CORS is configured correctly
- Check API proxy settings in `vite.config.js`

### Token Expiration
- Tokens expire after 30 days
- User will be automatically logged out

### Build Errors
- Clear `node_modules` and reinstall
- Check for syntax errors
- Verify all dependencies are installed

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Performance

- Code splitting with React Router
- Lazy loading for routes (can be implemented)
- Optimized builds with Vite
- Minimal bundle size

## Accessibility

- Semantic HTML
- Keyboard navigation support
- ARIA labels (can be improved)
- Color contrast compliance

## Future Enhancements

- Dark mode
- Drag and drop for tasks
- Task collaboration
- File attachments
- Real-time updates with WebSockets
- Progressive Web App (PWA) support

## License

ISC
