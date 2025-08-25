# Homework Notifier App

## Overview
The Homework Notifier App is a web application designed to help users manage their homework submissions effectively. It notifies users about their homework submission status, remembers user information, and sends hourly reminders as deadlines approach.

## Features
- User registration and management
- Homework submission tracking
- Notification system for submission status
- Hourly reminders as deadlines approach

## Project Structure
```
homework-notifier-app
├── src
│   ├── app.ts
│   ├── controllers
│   │   ├── notificationController.ts
│   │   ├── userController.ts
│   │   └── homeworkController.ts
│   ├── models
│   │   ├── user.ts
│   │   └── homework.ts
│   ├── routes
│   │   ├── notificationRoutes.ts
│   │   ├── userRoutes.ts
│   │   └── homeworkRoutes.ts
│   ├── services
│   │   ├── notificationService.ts
│   │   └── reminderService.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd homework-notifier-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Start the application:
   ```
   npm start
   ```
2. Access the application in your web browser at `http://localhost:3000`.

## API Endpoints
- **User Management**
  - `POST /users` - Create a new user
  - `GET /users/:id` - Retrieve user information
  - `PUT /users/:id` - Update user details

- **Homework Management**
  - `POST /homework` - Submit homework
  - `GET /homework/:id/status` - Get homework submission status
  - `PUT /homework/:id/status` - Update homework submission status

- **Notifications**
  - `POST /notifications` - Send notifications
  - `GET /notifications/schedule` - Schedule reminders

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.