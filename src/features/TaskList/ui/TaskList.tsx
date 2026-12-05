import { TaskCard, type Task } from "entities/task";
import styles from './TaskList.module.css';
import { FilterButton } from "shared/ui";

type Props = {
	tasks: Task[];
	filter: 'all' | 'completed' | 'incompleted';
	setFilter: (filter: 'all' | 'completed' | 'incompleted') => void;
	onRemove: (id: string) => void;
}

export function TaskList({ tasks, filter, setFilter, onRemove }: Props) {
	return (
		<>
			<div className={styles.filterButtonsWrapper}>
				<FilterButton
					disabled={filter === 'all'}
					onClick={() => {
						setFilter('all');
					}}
				>
					Все
				</FilterButton>
				<FilterButton
					disabled={filter === 'completed'}
					onClick={() => {
						setFilter('completed');
					}}
				>
					Завершенные
				</FilterButton>
				<FilterButton
					disabled={filter === 'incompleted'}
					onClick={() => {
						setFilter('incompleted');
					}}
				>
					Не завершенные
				</FilterButton>
			</div>
			<div className={styles.tasks}>
				{tasks?.map(task => (
					<TaskCard key={task.id} task={task} onRemove={onRemove}/>
				))}
			</div>
		</>
	);
}