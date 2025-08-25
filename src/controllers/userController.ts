import { Request, Response } from 'express';
import { User } from '../models/user';

export class UserController {
    private users: User[] = [];

    public createUser(req: Request, res: Response): void {
        const newUser: User = req.body;
        this.users.push(newUser);
        res.status(201).json(newUser);
    }

    public getUser(req: Request, res: Response): void {
        const userId = req.params.id;
        const user = this.users.find(u => u.id === userId);
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    }

    public updateUser(req: Request, res: Response): void {
        const userId = req.params.id;
        const updatedUser: User = req.body;
        const index = this.users.findIndex(u => u.id === userId);
        if (index !== -1) {
            this.users[index] = updatedUser;
            res.status(200).json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    }
}