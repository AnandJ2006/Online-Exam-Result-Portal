# Academic Portal - Student Marks Management System

A comprehensive React-based academic portal with Firebase authentication and Firestore database for managing student marks and results.

## Features

### 🔐 Authentication & Authorization
- Role-based login (Student / Faculty)
- Firebase Authentication with email/password
- Password reset functionality
- Admin-controlled user management

### 📊 Student Dashboard
- View personal marks in a detailed table format
- Filter by Semester and Test Type
- Color-coded results (Pass/Fail/Absent)
- Responsive table with all required columns

### 👨‍🏫 Faculty Dashboard
- Add/Edit student marks
- Manage all student results
- Filter by student
- Real-time updates with Firestore

### ⚙️ Admin Panel
- Create new users (Students/Faculty)
- Manage user accounts
- Assign roles and permissions

## Tech Stack

- **Frontend**: React.js, React Router
- **Styling**: CSS3 with modern design
- **Backend**: Firebase (Authentication + Firestore)
- **Deployment**: Ready for web hosting

## Setup Instructions

### 1. Firebase Configuration

1. Create a new Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)

2. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password" provider

3. Enable Firestore Database:
   - Go to Firestore Database
   - Create database in production mode

4. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Click "Add app" > Web app
   - Copy the config object

5. Update `src/services/firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "your-app-id"
   };
   ```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firestore Data Structure

The app expects the following Firestore collections:

#### `users` collection:
```json
{
  "userId": {
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student" | "faculty",
    "createdAt": "timestamp"
  }
}
```

#### `results` collection:
```json
{
  "resultId": {
    "studentId": "firebase-user-id",
    "studentName": "John Doe",
    "subjectCode": "MATH101",
    "subjectName": "Mathematics",
    "testName": "CIA",
    "semester": "Semester 1",
    "date": "2024-01-15",
    "day": "Monday",
    "fromHr": "10:00",
    "toHr": "11:00",
    "timeSlot": "10:00 - 11:00",
    "maxMarks": 100,
    "passMarks": 40,
    "marks": 85,
    "result": "Pass" | "Fail" | "Absent",
    "createdAt": "timestamp",
    "updatedAt": "timestamp"
  }
}
```

### 4. Run the Application

```bash
npm start
```

The app will run on `http://localhost:3000`

## Usage

### First Time Setup
1. Use the Admin Panel to create user accounts
2. Faculty can add student marks
3. Students can view their results

### Demo Credentials
- Create users through Admin Panel or Firebase Console
- Use email/password authentication

## Features Overview

### Student Dashboard
- **Table Columns**: Sub, Subject Code, Subject Name, Date, Day, From Hr/To Hr, Max Mark, To Pass, Marks, Result
- **Filters**: Semester, Test Type
- **Color Coding**: Green (Pass), Red (Fail), Brown (Absent)

### Faculty Dashboard
- Add new marks with comprehensive form
- Edit existing marks
- Delete marks
- Filter by student
- Auto-calculation of pass/fail based on marks

### Admin Panel
- Create new users with roles
- View all users
- Delete users
- Manage access permissions

## Security Features

- Firebase Authentication for secure login
- Role-based access control
- Password reset functionality
- Protected routes based on user roles

## Responsive Design

- Mobile-friendly interface
- Responsive tables and forms
- Modern UI with gradients and shadows

## Future Enhancements

- Email notifications for results
- PDF report generation
- Bulk import/export of marks
- Advanced analytics and reporting
- Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
