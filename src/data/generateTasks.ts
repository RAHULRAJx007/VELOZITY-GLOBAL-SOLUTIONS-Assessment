export type Task = {
  id: string;
  title: string;
  status: "todo" | "inprogress" | "review" | "done";
  priority: "low" | "medium" | "high" | "critical";
  assignee: string;
  dueDate: string;
};

const statuses = ["todo", "inprogress", "review", "done"];
const priorities = ["low", "medium", "high", "critical"];
const users = ["Rahul", "John", "Aman", "Sara", "Priya", "Alex"];

export const generateTasks = (count: number): Task[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i),
    title: `Task ${i + 1}`,
    status: statuses[Math.floor(Math.random() * 4)] as any,
    priority: priorities[Math.floor(Math.random() * 4)] as any,
    assignee: users[Math.floor(Math.random() * users.length)],
    dueDate: new Date(
      Date.now() + Math.random() * 10 * 24 * 60 * 60 * 1000
    ).toISOString(),
  }));
};