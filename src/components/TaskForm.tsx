import {useState, type FormEvent} from 'react';
import {Button, TextField, Box} from '@mui/material';
import {v4 as uuidv4} from 'uuid';
import {type TaskType, StatusTaskEnum} from "../App.tsx";

type TaskFormProps = {
    onAddTask: (task: TaskType) => void;
};

export const TaskForm = ({onAddTask}: TaskFormProps) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newTask: TaskType = {
            id: uuidv4(),
            title: title.trim(),
            status: StatusTaskEnum.active,
        };

        onAddTask(newTask);
        setTitle('');
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{display: 'flex', gap: 1, mb: 3}}
            data-testid="task-form"
        >
            <TextField
                fullWidth
                label="Новая задача"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                variant="outlined"
                data-testid="task-input"
            />
            <Button
                type="submit"
                variant="contained"
                color="primary"
                data-testid="add-task-btn"
            >
                Добавить
            </Button>
        </Box>
    );
};