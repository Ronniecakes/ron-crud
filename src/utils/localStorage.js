const TASKS_KEY = "tasks";

export const getTasks = () => {
  return JSON.parse(localStorage.getItem(TASKS_KEY)) || [];
};

export const saveTasks = (tasks) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};
