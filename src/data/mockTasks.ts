import type { Task } from "../types/Task";

export const mockTasks: Task[] = [
  { id: 1, title: "Finish Report", description: "Complete the monthly report", completed: false, assignedTo: 1 },
  { id: 2, title: "Update Website", description: "Refresh homepage content", completed: true, assignedTo: 2 },
  { id: 3, title: "Client Meeting", description: "Prepare slides for client", completed: false, assignedTo: 3 },
];
