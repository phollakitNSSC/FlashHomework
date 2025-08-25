import express from 'express';
import bodyParser from 'body-parser';
import { setNotificationRoutes } from './routes/notificationRoutes';
import { setUserRoutes } from './routes/userRoutes';
import { setHomeworkRoutes } from './routes/homeworkRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
setNotificationRoutes(app);
setUserRoutes(app);
setHomeworkRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});