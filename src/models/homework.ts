export interface Homework {
    id: string;
    title: string;
    description: string;
    dueDate: Date;
    submissionStatus: 'submitted' | 'pending' | 'overdue';
}