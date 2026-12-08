class BankAccount {
  // Exo. 1
  accountNumber: string;
  owner: string;
  balance: number;

  // Exo. 2
  constructor(accountNumber: string, owner: string, balance: number) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = balance;
  }

  // Exo. 3
  deposit(amount: number): void {
    this.balance += amount;
  }

  displayBalance(): void {
    console.log(`Available Balance : XAF ${this.balance} `);
  }
}

// Exo. 4
const newAccount = new BankAccount("ACC-2026-001", "John Smith", 50000);
newAccount.deposit(15000);
newAccount.displayBalance();

//-------------------------------------------------------
// Access modifier
class LibraryBook {
  // Exo. 1
  public title: string;
  public author: string;
  private available: boolean;

  // Exo. 2
  constructor(title: string, author: string, available: boolean) {
    this.title = title;
    this.author = author;
    this.available = available;
  }

  // Exo. 3
  borrowBook(): void {
    if (this.available) {
      this.available = false;
      console.log(
        `Here's the book you want. Title: ${this.title} written by ${this.author}`,
      );
    } else {
      console.log("Can't process. The book is already taken");
    }
  }

  returnBook(): void {
    this.available = true;
    console.log("The book is now available to borrow");
  }
}

const book1 = new LibraryBook("Rich Dad & Poor Dad", "Robert T", true);
book1.borrowBook();
book1.borrowBook();
book1.returnBook();

//--------------------------------------------
// Extends
// Exo. 1
class Employee {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  introduce(): void {
    console.log(`My name is ${this.name}. I'm ${this.age} years old`);
  }
}

// Exo. 2
class Designer extends Employee {
  specialty: string;
  constructor(name: string, age: number, specialty: string) {
    super(name, age);
    this.specialty = specialty;
  }

  createDesign(): void {
    console.log(`I'm doing ${this.specialty}`);
  }
}

// Exo. 3
const designer = new Designer("Alex", 24, "UI/UX Design");
designer.introduce();
designer.createDesign();

//--------------------------------------------
// Protected
// Exo. 1
class Vehicle {
  public brand: string;
  protected speed: number;

  constructor(brand: string, speed: number) {
    this.brand = brand;
    this.speed = speed;
  }

  displayBrand(): void {
    console.log(`Your brand is ${this.brand}`);
  }
}

// Exo. 2
class Motorcycle extends Vehicle {
  private engineCapacity: number;

  constructor(brand: string, speed: number, engineCapacity: number) {
    super(brand, speed);
    this.engineCapacity = engineCapacity;
  }

  accelerate(amount: number): void {
    this.speed += amount;
  }

  displaySpeed(): void {
    console.log(`The speed is: ${this.speed}`);
  }
}

// Exo. 3
const motor = new Motorcycle("Yamaha", 80, 600);
motor.displayBrand();
motor.accelerate(30);
motor.displaySpeed();

// Exo. 4
// motor.speed;
// motor.engineCapacity;

//--------------------------------------------
// Parameter Properties
class SmartWatch {
  // Exo. 1
  constructor(
    public model: string,
    private battery: number,
    protected price: number,
  ) {}

  // Exo. 2
  displayModel(): void {
    console.log(`Smartwatch model: ${this.model}`);
  }

  displayDetails(): void {
    console.log(
      `Smartwatch details - Model: ${this.model}. Battery: ${this.battery}. Price: ${this.price}`,
    );
  }
}

// Exo. 3
const watch = new SmartWatch("Galaxy Watch 7", 425, 150000);
watch.displayModel();
watch.displayDetails();

// Exo. 4
// watch.battery
// watch.price;

//--------------------------------------------
// Readonly with class
class Passport {
  // Exo. 1
  constructor(
    public readonly number: string,
    public holder: string,
    public readonly country: string,
    private readonly expirationYear: number,
  ) {}

  //Exo. 2
  displayPassport(): void {
    console.log(`Passport information - 
      Number: ${this.number}.
      Holder: ${this.holder}.
      Country: ${this.country}.
      Expiration Year: ${this.expirationYear}
      `);
  }
}
// Exo. 3
const passport = new Passport("CG-2026-001", "Alex Martin", "Congo", 2030);
passport.displayPassport();

// Exo. 4
// passport.holder = "Tim SMITH";
// passport.number = "UK-2026-007";
// passport.country = "United Kingdom";

//--------------------------------------------
// Getter & Setter
class TemperatureSensor {
  // Exo. 1 & 2
  constructor(private _temperature: number) {}

  // Exo. 3
  get temperature(): number {
    return this._temperature;
  }

  // Exo. 4
  set temperature(newTemperature: number) {
    if (newTemperature < -273.15) {
      console.log("Temperature cannot be below absolute zero");
    }
    this._temperature = newTemperature;
  }
}

// Exo. 5
const temp = new TemperatureSensor(25);
console.log(temp.temperature);
temp.temperature = 30;
console.log(temp.temperature);
temp.temperature = -300;
console.log(temp.temperature);

//--------------------------------------------
// Static key
class CurrencyConverter {
  // Exo. 1
  static exchangeRate: number = 600;

  // Exo. 2
  static toUSD(amount: number): number {
    return amount / this.exchangeRate;
  }

  static toXAF(amount: number): number {
    return amount * this.exchangeRate;
  }
}

// Exo. 3
console.log(CurrencyConverter.toUSD(120000));
console.log(CurrencyConverter.toXAF(200));

// const currency = new CurrencyConverter()
// currency.toUSD(154400)

//--------------------------------------------
// Abstract class
abstract class DeliveryService {
  constructor(protected destination: string) {}

  abstract calculateCost(distance: number): number;

  displayDestination(): void {
    console.log(this.destination);
  }
}

class BikeDelivery extends DeliveryService {
  calculateCost(distance: number): number {
    return distance * 150;
  }
}

const newBike = new BikeDelivery("Vancouver");
console.log(newBike.calculateCost(15));
newBike.displayDestination();

//--------------------------------------------
// Implements class
interface Playable {
  name: string;
  play(): void;
  stop(): void;
}

class AudioPlayer implements Playable {
  constructor(public name: string) {}

  play(): void {
    console.log(`Lecture de : ${this.name}`);
  }

  stop(): void {
    console.log(`Arrêt de : ${this.name}`);
  }
}

const newAudio = new AudioPlayer("Ricardo");
newAudio.play();
newAudio.stop();

// implements multiple interface
interface Powerable {
  turnOn(): void;
  turnOff(): void;
}

interface Rechargeable {
  charge(): void;
}

class ElectricScooter implements Powerable, Rechargeable {
  turnOn(): void {
    console.log("Trottinette allumée");
  }

  turnOff(): void {
    console.log("Trottinette éteinte");
  }

  charge(): void {
    console.log("Recharge en cours");
  }
}
const newScooter = new ElectricScooter();
newScooter.turnOn();
newScooter.turnOff();
newScooter.charge();

//-------------------------------------
// method override
class Employees {
  constructor(public name: string) {}

  work(): void {
    console.log("L'employé travaille");
  }
}

class Developer extends Employees {
  override work(): void {
    console.log("Le développeur écrit du code");
  }
}

class Designers extends Employees {
  override work(): void {
    console.log("Le designer crée des interfaces");
  }
}

const dev = new Developer("John DOE");
const gd = new Designers("John SMITH");
dev.work();
gd.work();

//---------------------------------------
// Generic class
class DataContainer<T> {
  constructor(private data: T) {}

  getData(): T {
    return this.data;
  }

  updateData(newData: T): void {
    this.data = newData;
  }
}
const test = new DataContainer<number>(500);
const test2 = new DataContainer<string>("TaskFlow");
const test3 = new DataContainer<boolean>(true);
console.log(test, test2, test3);
//-------------------------//
test.updateData(425000);
test2.updateData("TaskFlow 2.0");
test3.updateData(false);
console.log(test, test2, test3);

//-------------------------------------------------------------------//
// decorators de class
function ClassInfo(constructor: Function) {
  console.log("Classe détectée :", constructor.name);
}

@ClassInfo
class BankAccounts {
  owner;
  constructor(owner: string) {
    this.owner = owner;
  }
}
const account = new BankAccounts("John DOE");
console.log(account);

// decorators de méthode
function MethodInfo(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  console.log("Méthode exécutée :", propertyKey);
}

class SavingsAccount {
  @MethodInfo
  deposit(): void {
    console.log("Dépôt effectué");
  }
}
const acc = new SavingsAccount();
acc.deposit();

// Decorator with params
function Entity(name: string) {
  return function (constructor: Function) {
    console.log("Entité enregistrée :", name);
    console.log("Classe concernée :", constructor.name);
  };
}

@Entity("Transaction")
class TransactionModel {}
const transaction = new TransactionModel();

//-------------------------------------------------------------
// Namespace
namespace Inventory {
  export interface Item {
    id: number;
    name: string;
    price: number;
  }

  export function displayItem(item: Item): void {
    console.log(`Name: ${item.name}. Price: ${item.price}`);
  }

  export function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
  }
}

const article: Inventory.Item = {
  id: 1,
  name: "book",
  price: 3,
};

Inventory.displayItem(article);
console.log(Inventory.calculateTotal(article.price, 5));

//-----------------------------------------------------------
// Template Literal Types
// Exo. 1
type NotificationType = "success" | "error" | "warning";
type NotificationMessage = `Notification: ${NotificationType}`;
const notification: NotificationMessage = "Notification: error";

// Exo. 2
type Resource = "users" | "tasks" | "projects";
type ResourceRoute = `/api/${Resource}`;
const api: ResourceRoute = "/api/users";

// Exo. 3
type Action = "create" | "update" | "delete";
type ActionEvent = `on${Capitalize<Action>}`;
const action: ActionEvent = "onUpdate";

//------------------------------------------------------------------
// Conditional Types
// Exo. 1
type IsNumber<T> = T extends number ? true : false;
type A = IsNumber<string>;
type B = IsNumber<number>;

// Exo. 2
type MessageType<T> = T extends string
  ? "Text message"
  : T extends number
    ? "Numeric message"
    : "Unknown message";

// Exo. 3
type ArrayElement<T> = T extends readonly (infer U)[] ? U : never;
