import { TaskList, useTasks } from 'features/TaskList';
import styles from './TasksWidget.module.css';

export function TasksWidget() {

	const { tasks, filter, setFilter, removeTask } = useTasks();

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
