export interface User {
    id: string;
    name: string;
    email: string;
    homeworkSubmissions: string[];
}

export interface Homework {
    id: string;
    title: string;
    description: string;
    dueDate: Date;
    submissionStatus: 'submitted' | 'pending' | 'late';
}