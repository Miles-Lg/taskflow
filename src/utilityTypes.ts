/**
 * UTILITY TYPE
 * - Partial<T>
 * - Required<T>
 * - Readonly<T>
 */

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

/* Required<T> */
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

/*________________________________________________*/

/* Readonly<T> */
// Exo. 1
interface Company {
  id: number;
  name: string;
  country: string;
  employees: number;
}

// Exo. 2
const company: Readonly<Company> = {
  id: 1,
  name: "John DOE",
  country: "London",
  employees: 34,
};

// Exo. 3
function displayCompany(company: Readonly<Company>): void {
  console.log(company);
}
displayCompany(company);

// Exo. 4
// company.name = "John Wick";

/*________________________________________________*/

/* Pick<T, K> */
// Exo. 1
interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
}

// Exo. 2
type EmployeeInfo = Pick<Employee, "id" | "name" | "department">;

// Exo. 3
const employeeInfo: EmployeeInfo = {
  id: 1,
  name: "John DOE",
  department: "IT",
};

// Exo. 4
function displayEmployee(employee: EmployeeInfo): void {
  console.log(employee);
}
displayEmployee(employeeInfo);

/*________________________________________________*/

/* Omit<T, K> */
// Exo. 1
interface Course {
  id: number;
  title: string;
  description: string;
  duration: number;
  instructor: string;
}

// Exo. 2
type CoursePreview = Omit<Course, "description" | "instructor">;

// Exo. 3
const coursePreview: CoursePreview = {
  id: 1,
  title: "System Administration",
  duration: 2,
};

// Exo. 4
function displayCourse(course: CoursePreview): void {
  console.log(course);
}
displayCourse(coursePreview);

/*________________________________________________*/

/* Record<T, K> */
// Exo. 1
type MonthSales = Record<"january" | "february" | "march", number>;

// Exo. 2
const sales: MonthSales = {
  january: 120000,
  february: 95000,
  march: 150000,
};

// Exo. 3
function displaySales(data: MonthSales): void {
  console.log(data);
}

// Exo. 4
displaySales(sales);
