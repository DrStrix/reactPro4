import type { Task } from "entities/task/model/types";
import { useCallback, useMemo, useState } from "react";

export type Filter = 'all' | 'completed' | 'incompleted';

const initialTasks: Task[] = Array.from({ length: 1000 }, (_, idx) => {
	const num = idx + 1;
	return {
		id: String(num),
		title: `Задача ${num}`,
		completed: num % 3 !== 0,
	};
});

export function useTasks(initial: Task[] = initialTasks) {
	const [allTasks, setAllTasks] = useState<Task[]>(initial);

	const [filter, setFilter] = useState<Filter>('all');

	const tasks = useMemo(() => {
		return allTasks.filter((task) => {
			if (filter === 'completed') return task.completed;
			if (filter === 'incompleted') return !task.completed;
			return true;
		});
	}, [allTasks, filter]);

	const removeTask = useCallback((id: string) => {
		setAllTasks((prev) => prev.filter((task) => task.id !== id));
	}, []);

	return {
		tasks,
		filter,
		setFilter,
		removeTask,
	}
}