export class NotificationService {
    sendEmail(email: string, subject: string, message: string): void {
        // Logic to send an email notification
        console.log(`Sending email to ${email} with subject: ${subject}`);
        // Implement email sending functionality here
    }

    sendSMS(phoneNumber: string, message: string): void {
        // Logic to send an SMS notification
        console.log(`Sending SMS to ${phoneNumber}: ${message}`);
        // Implement SMS sending functionality here
    }
}