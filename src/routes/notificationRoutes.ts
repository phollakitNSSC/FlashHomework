import { Router } from 'express';
import NotificationController from '../controllers/notificationController';

const router = Router();
const notificationController = new NotificationController();

export function setNotificationRoutes(app) {
    app.use('/api/notifications', router);

    router.post('/send', notificationController.sendNotification.bind(notificationController));
    router.post('/reminder', notificationController.scheduleReminder.bind(notificationController));
}