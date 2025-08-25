import { User } from '../models/user';
import { Homework } from '../models/homework';

export class ReminderService {
    private reminders: Map<string, NodeJS.Timeout> = new Map();

    scheduleHourlyReminders(user: User, homework: Homework): void {
        const now = new Date();
        const dueDate = new Date(homework.dueDate);
        const timeUntilDue = dueDate.getTime() - now.getTime();

        if (timeUntilDue > 0) {
            const hoursUntilDue = Math.ceil(timeUntilDue / (1000 * 60 * 60));
            const interval = setInterval(() => {
                this.sendReminder(user, homework);
            }, 1000 * 60 * 60); // 1 hour

            this.reminders.set(homework.id, interval);
        }
    }

    cancelReminders(homeworkId: string): void {
        const interval = this.reminders.get(homeworkId);
        if (interval) {
            clearInterval(interval);
            this.reminders.delete(homeworkId);
        }
    }

    private sendReminder(user: User, homework: Homework): void {
        // Logic to send reminder notification to the user
        console.log(`Reminder: ${user.name}, your homework "${homework.title}" is due soon!`);
    }
}