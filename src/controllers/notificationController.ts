class NotificationController {
    constructor(private notificationService: NotificationService) {}

    sendNotification(userId: string, message: string) {
        // Logic to send notification to the user
        this.notificationService.sendEmail(userId, message);
        this.notificationService.sendSMS(userId, message);
    }

    scheduleReminder(userId: string, homeworkId: string, dueDate: Date) {
        const now = new Date();
        const timeUntilDue = dueDate.getTime() - now.getTime();
        const hoursUntilDue = Math.ceil(timeUntilDue / (1000 * 60 * 60));

        if (hoursUntilDue > 0) {
            this.reminderService.scheduleHourlyReminders(userId, homeworkId, hoursUntilDue);
        }
    }
}

export default NotificationController;