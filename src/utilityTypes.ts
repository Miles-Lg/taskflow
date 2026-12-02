// Exo. 1
interface Task {
  id: number;
  title: string;
  description: string;
  status: "pending" | "completed";
  priority: "low" | "medium" | "high";
}

// Exo. 2
const taskUpdate: Partial<Task> = {
  title: "Learn TypeScript Utility Type",
  status: "pending",
};

// Exo. 3
function updateTask(id: number, value: Partial<Task>): void {
  console.log(id, "and", value);
}

updateTask(1, {
  title: "Learn TypeScript",
  status: "completed",
});

updateTask(2, taskUpdate);
