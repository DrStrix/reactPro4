import type { Task } from "entities/task/model/types";
import { useState } from "react";

export type Filter = 'all' | 'completed' | 'incompleted';

const initialTasks: Task[] = [
	{ id: '1', title: 'Задача 1', completed: true },
	{ id: '2', title: 'Задача 2', completed: true },
	{ id: '3', title: 'Задача 3', completed: false },
	{ id: '4', title: 'Задача 4', completed: true },
]

export function useTasks(initial: Task[] = initialTasks) {
	const [allTasks, setAllTasks] = useState<Task[]>(initial);

	const [filter, setFilter] = useState<Filter>('all');

	const tasks = allTasks?.filter(task => {
		if (filter === 'completed') return task.completed;
		if (filter === 'incompleted') return !task.completed;
		return true;
	})

	const removeTask = (id: string) => {
		setAllTasks((prev) => prev?.filter(task => task.id !== id));
	}

	return {
		tasks,
		filter,
		setFilter,
		removeTask,
	}
}