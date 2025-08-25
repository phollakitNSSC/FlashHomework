import { Request, Response } from 'express';
import Homework from '../models/homework';

export class HomeworkController {
    public async createHomework(req: Request, res: Response): Promise<void> {
        const { title, description, dueDate } = req.body;
        const homework = new Homework({ title, description, dueDate, submissionStatus: 'pending' });
        await homework.save();
        res.status(201).json(homework);
    }

    public async getHomeworkStatus(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const homework = await Homework.findById(id);
        if (!homework) {
            res.status(404).json({ message: 'Homework not found' });
            return;
        }
        res.status(200).json(homework);
    }

    public async updateHomeworkStatus(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const { submissionStatus } = req.body;
        const homework = await Homework.findByIdAndUpdate(id, { submissionStatus }, { new: true });
        if (!homework) {
            res.status(404).json({ message: 'Homework not found' });
            return;
        }
        res.status(200).json(homework);
    }
}