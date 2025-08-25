export interface User {
    id: string;
    name: string;
    email: string;
    homeworkSubmissions: Array<{
        homeworkId: string;
        submissionStatus: 'submitted' | 'pending' | 'overdue';
        submissionDate: Date;
    }>;
}