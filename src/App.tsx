import { useState } from 'react';
import { Container, Paper, Typography, Button, Box } from '@mui/material';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { StatusFilter } from './components/StatusFilter';

export type TaskType = {
    id: string;
    title: string;
    status: StatusTaskEnum;
};

export enum StatusTaskEnum {
    completed = 'completed',
    active = 'active',
}

function App() {
    const [todos, setTodos] = useState<TaskType[]>([]);
    const [filter, setFilter] = useState<StatusTaskEnum | 'all'>('all');

    const handleAddTask = (task: TaskType) => {
        setTodos((prev) => [...prev, task]);
    };

    const handleDeleteTask = (id: string) => {
        setTodos((prev) => prev.filter((task) => task.id !== id));
    };

    const handleToggleStatus = (id: string) => {
        setTodos((prev) =>
            prev.map((task) =>
                task.id === id
                    ? {
                        ...task,
                        status:
                            task.status === StatusTaskEnum.active
                                ? StatusTaskEnum.completed
                                : StatusTaskEnum.active,
                    }
                    : task
            )
        );
    };

    const handleClearCompleted = () => {
        setTodos((prev) => prev.filter((task) => task.status !== StatusTaskEnum.completed));
    };

    // Фильтрация задач
    const filteredTasks = todos.filter((task) => {
        if (filter === 'all') return true;
        return task.status === filter;
    });

    // Определяем, есть ли выполненные задачи
    const hasCompletedTasks = todos.some((task) => task.status === StatusTaskEnum.completed);

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Paper
                sx={{ p: 3, borderRadius: 2, boxShadow: 3 }}
                data-testid="todo-app-container"
            >
                <Typography
                    variant="h4"
                    component="h1"
                    gutterBottom
                    align="center"
                    data-testid="app-title"
                >
                    Todo List
                </Typography>

                <TaskForm onAddTask={handleAddTask} />

                <Box
                    sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}
                    data-testid="filters-controls"
                >
                    <StatusFilter filter={filter} setFilter={setFilter} />
                    <Button
                        variant="outlined"
                        size="small"
                        color="error"
                        onClick={handleClearCompleted}
                        disabled={!hasCompletedTasks}
                        data-testid="clear-completed-btn"
                    >
                        Очистить выполненные
                    </Button>
                </Box>

                <TaskList
                    tasks={filteredTasks}
                    onDeleteTask={handleDeleteTask}
                    onToggleStatus={handleToggleStatus}
                />
            </Paper>
        </Container>
    );
}

export default App;