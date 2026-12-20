import { TaskList, useTasks } from 'features/TaskList';
import styles from './TasksWidget.module.css';

export function TasksWidget() {

	const { tasks, filter, setFilter, removeTask, isLoading, error } = useTasks();

	if (error) return <p>ERROR</p>

	if (isLoading) return <p>Loading...</p>

	return (
		<div className={styles.tasksWidget}>
			<h2>Tasks Widget</h2>
			<TaskList
				tasks={tasks}
				filter={filter}
				setFilter={setFilter}
				onRemove={removeTask}
			/>
		</div>
	)
}
