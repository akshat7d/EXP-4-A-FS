// CLI Employee Management System Using Node.js and Arrays
// --------------------------------------------------------
// Objective: Build a command-line tool to manage employees using in-memory arrays.
// The system supports adding, listing, and removing employees interactively using readline.

const readline = require('readline');

// Create interface for reading user input from terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Array to hold employee data in memory
let employees = [];

// Display main menu
function showMenu() {
  console.log(`
==============================
  Employee Management System
==============================
1. Add Employee
2. List Employees
3. Remove Employee
4. Exit
------------------------------
`);
  rl.question('Enter your choice (1-4): ', handleMenu);
}

// Handle menu choices
function handleMenu(choice) {
  switch (choice.trim()) {
    case '1':
      addEmployee();
      break;
    case '2':
      listEmployees();
      break;
    case '3':
      removeEmployee();
      break;
    case '4':
      console.log('Exiting program. Goodbye!');
      rl.close();
      break;
    default:
      console.log('❌ Invalid choice. Please enter 1-4.');
      showMenu();
  }
}

// Add new employee
function addEmployee() {
  rl.question('Enter Employee Name: ', (name) => {
    rl.question('Enter Employee ID: ', (id) => {
      // Prevent duplicate IDs
      if (employees.some(emp => emp.id === id)) {
        console.log('⚠️  Employee ID already exists. Try again.');
      } else {
        employees.push({ name, id });
        console.log(`✅ Employee "${name}" added successfully!`);
      }
      showMenu();
    });
  });
}

// List all employees
function listEmployees() {
  if (employees.length === 0) {
    console.log('📭 No employees found.');
  } else {
    console.log('\n🧾 Current Employees:');
    employees.forEach((emp, index) => {
      console.log(`${index + 1}. Name: ${emp.name}, ID: ${emp.id}`);
    });
  }
  showMenu();
}

// Remove employee by ID
function removeEmployee() {
  rl.question('Enter Employee ID to remove: ', (id) => {
    const index = employees.findIndex(emp => emp.id === id);
    if (index === -1) {
      console.log('⚠️  Employee not found.');
    } else {
      const removed = employees.splice(index, 1);
      console.log(`🗑️  Removed Employee: ${removed[0].name} (ID: ${removed[0].id})`);
    }
    showMenu();
  });
}

// Start the CLI application
showMenu();
