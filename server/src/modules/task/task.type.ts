export type Task = {
    title: string;
    completed: boolean;
    description?: string;
    isDeleted: boolean;
    deletedAt?: Date;
};
