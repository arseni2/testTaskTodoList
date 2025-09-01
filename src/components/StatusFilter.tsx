import { ButtonGroup, Button } from '@mui/material';
import {StatusTaskEnum} from "../App.tsx";


type StatusFilterProps = {
    filter: StatusTaskEnum | 'all';
    setFilter: (filter: StatusTaskEnum | 'all') => void;
};

export const StatusFilter = ({ filter, setFilter }: StatusFilterProps) => {
    return (
        <ButtonGroup
            variant="outlined"
            sx={{ mb: 2 }}
            data-testid="status-filter"
        >
            <Button
                onClick={() => setFilter('all')}
                color={filter === 'all' ? 'primary' : 'inherit'}
                data-testid="filter-all"
            >
                All
            </Button>
            <Button
                onClick={() => setFilter(StatusTaskEnum.active)}
                color={filter === StatusTaskEnum.active ? 'primary' : 'inherit'}
                data-testid="filter-active"
            >
                Active
            </Button>
            <Button
                onClick={() => setFilter(StatusTaskEnum.completed)}
                color={filter === StatusTaskEnum.completed ? 'primary' : 'inherit'}
                data-testid="filter-completed"
            >
                Completed
            </Button>
        </ButtonGroup>
    );
};