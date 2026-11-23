interface User {
  id: number;
  username: string;
  email: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "username" in value &&
    typeof value.username === "string" &&
    "email" in value &&
    typeof value.email === "string"
  );
}

function isProduct(value: unknown): value is Product {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string" &&
    "price" in value &&
    typeof value.price === "number"
  );
}

function displayData(value: unknown): void {
  if (isUser(value)) {
    console.log(value.username);
    console.log(value.email);
  } else if (isProduct(value)) {
    console.log(value.name);
    console.log(value.price);
  } else {
    console.log("Unknown data");
  }
}

displayData({
  id: 1,
  username: "Milio",
  email: "milio@example.com",
});

displayData({
  id: 2,
  name: "Laptop",
  price: 500,
});

displayData("Hello World");
displayData(25);
