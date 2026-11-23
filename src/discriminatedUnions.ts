interface Admin {
  role: "admin";
  username: string;
  permissions: string[];
}

interface Customer {
  role: "customer";
  username: string;
  email: string;
}

interface Guess {
  role: "guest";
  username: string;
}

type User = Admin | Customer | Guess;

function displayUser(user: User): void {
  if (user.role === "admin") {
    console.log(user.username);
    console.log(user.permissions);
  } else if (user.role === "customer") {
    console.log(user.username);
    console.log(user.email);
  } else {
    console.log(user.username);
    console.log("Guest account");
  }
}

displayUser({
  role: "admin",
  username: "Milio",
  permissions: ["create", "delete", "update"],
});

displayUser({
  role: "customer",
  username: "Jean",
  email: "jean@example.com",
});

displayUser({
  role: "guest",
  username: "Mike",
});
