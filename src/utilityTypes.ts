/* Partial<T> */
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

/*________________________________________________*/

/* Partial<T> */
// Exo. 1
interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock?: number;
}

// Exo. 2
const completeProduct: Required<Product> = {
  id: 1,
  name: "Nike Air",
  description: "New Jordan Nike Air 2026",
  price: 240,
  stock: 42,
};

// Exo. 3
function displayProduct(product: Required<Product>): void {
  console.log(product);
}
displayProduct(completeProduct);
