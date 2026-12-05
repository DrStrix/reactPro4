import React from 'react';
import type { Task } from '../model/types';
import styles from './TaskCard.module.css';

type Props = {
	task: Task;
	onRemove: (id: string) => void;
}

export const TaskCard = React.memo(function ({ task, onRemove }: Props) {
	return (
		<div className={styles.task}>
			<p>№ {task.id}</p>
			<p>Название: {task.title}</p>
			<p>Статус: {task.completed ? 'Завершено' : 'Не завершено'}</p>
			<p>
				<button
					onClick={() => onRemove(task.id)}
				>
					Удалить
				</button>
			</p>
		</div>
	);
})