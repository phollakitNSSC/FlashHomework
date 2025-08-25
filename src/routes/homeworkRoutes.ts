import { Router } from 'express';
import HomeworkController from '../controllers/homeworkController';

const router = Router();
const homeworkController = new HomeworkController();

export default function setHomeworkRoutes(app) {
    app.use('/homework', router);
    
    router.post('/submit', homeworkController.createHomework.bind(homeworkController));
    router.get('/status/:id', homeworkController.getHomeworkStatus.bind(homeworkController));
    router.put('/status/:id', homeworkController.updateHomeworkStatus.bind(homeworkController));
}