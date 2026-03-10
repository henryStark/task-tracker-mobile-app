import { Task, FilterType } from '../types/task';

export function createTask(description: string): Task {
  return {
    id: Date.now().toString(),
    description: description.trim(),
    completed: false,
    createdAt: Date.now(),
  };
}

export function toggleTaskCompletion(task: Task): Task {
  return {
    ...task,
    completed: !task.completed,
  };
}

export function filterTasks(tasks: Task[], filter: FilterType): Task[] {
  if (filter === 'active') {
    return tasks.filter(t => !t.completed);
  }
  if (filter === 'completed') {
    return tasks.filter(t => t.completed);
  }
  return tasks;
}

export function isValidTaskDescription(description: string): boolean {
  return description.trim().length > 0;
}
