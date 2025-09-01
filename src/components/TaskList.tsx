import { List, ListItem, ListItemText, Checkbox, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import {StatusTaskEnum, type TaskType} from "../App.tsx";

type TaskListProps = {
    tasks: TaskType[];
    onDeleteTask: (id: string) => void;
    onToggleStatus: (id: string) => void;
};

export const TaskList = ({ tasks, onDeleteTask, onToggleStatus }: TaskListProps) => {
    return (
        <List data-testid="task-list">
            {tasks.length === 0 ? (
                <ListItem data-testid="empty-list-message">
                    <ListItemText primary="Нет задач" />
                </ListItem>
            ) : (
                tasks.map((task) => (
                    <ListItem
                        key={task.id}
                        data-testid={`task-item-${task.id}`}
                        secondaryAction={
                            <IconButton
                                edge="end"
                                aria-label="delete"
                                onClick={() => onDeleteTask(task.id)}
                                data-testid={`delete-task-btn-${task.id}`}
                            >
                                <DeleteIcon />
                            </IconButton>
                        }
                    >
                        <Checkbox
                            edge="start"
                            checked={task.status === StatusTaskEnum.completed}
                            onChange={() => onToggleStatus(task.id)}
                            color="primary"
                            data-testid={`task-checkbox-${task.id}`}
                        />
                        <ListItemText
                            primary={task.title}
                            data-testid={`task-title-${task.id}`}
                            sx={{
                                textDecoration: task.status === StatusTaskEnum.completed ? 'line-through' : 'none',
                                opacity: task.status === StatusTaskEnum.completed ? 0.6 : 1,
                            }}
                        />
                    </ListItem>
                ))
            )}
        </List>
    );
};