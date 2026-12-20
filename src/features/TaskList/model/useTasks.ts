import { useGetTasksQuery } from "entities/task";
import type { Task } from "entities/task/model/types";
import { useCallback, useEffect, useMemo, useState } from "react";

export type Filter = 'all' | 'completed' | 'incompleted';

export function useTasks() {

	const { data, isLoading, error } = useGetTasksQuery();

	const [allTasks, setAllTasks] = useState<Task[]>([]);

	useEffect(() => {
		if (data) {
			setAllTasks([...data]);
		}
	}, [data]);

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
		tasks: tasks || [],
		filter,
		setFilter,
		removeTask,
		isLoading,
		error,
	}
}