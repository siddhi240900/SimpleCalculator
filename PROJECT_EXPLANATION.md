# Simple Calculator — Project Explanation

## 1. Project Overview

**Simple Calculator** is a web-based calculator application developed using **HTML, CSS, and JavaScript**, with a Java program used as the application launcher.

The calculator supports common mathematical operations such as addition, subtraction, multiplication, division, and percentage. It also provides decimal input, sign change, keyboard controls, and a history of completed calculations.

The project is designed to demonstrate how different technologies can work together to create a small, functional software application.

---

## 2. Project Objectives

The main objectives of this project are:

* To develop a functional calculator application.
* To implement mathematical operations using JavaScript.
* To create a clean and responsive user interface using HTML and CSS.
* To provide basic input validation and error handling.
* To maintain a history of completed calculations.
* To demonstrate the integration of a Java launcher with a browser-based frontend.

---

## 3. Technologies Used

### Java

Java is used as the entry point of the application. The Java program checks whether the required project files are available and opens the calculator in the system's default web browser.

### HTML5

HTML is used to create the structure of the calculator, including:

* Calculator display
* Number buttons
* Operator buttons
* Control buttons
* Calculation history section

### CSS3

CSS is responsible for the visual appearance of the application. It handles:

* Layout and spacing
* Colors and typography
* Button styling
* Hover effects
* Responsive behaviour
* Overall calculator appearance

### JavaScript

JavaScript provides the functionality of the calculator. It handles:

* User input
* Arithmetic operations
* Button events
* Keyboard input
* Percentage calculation
* Decimal values
* Sign changes
* Input validation
* Calculation history

---

## 4. File Structure and Responsibilities

The project contains one Java file and three frontend files.

### `SimpleCalculator.java`

This is the main Java program and acts as the launcher for the application.

Its responsibilities include:

1. Locating the required web files.
2. Checking that the necessary files are present.
3. Opening the calculator's `index.html` file using the default web browser.
4. Displaying an error message if the required files cannot be found.

### `web/index.html`

This file defines the structure of the calculator interface.

It contains the calculator display, buttons for numbers and operators, control buttons, and the calculation history area.

### `web/calculator.css`

This file controls the visual design of the calculator.

It defines the layout, spacing, typography, button appearance, hover effects, responsive behaviour, and other styling properties.

### `web/calculator.js`

This file contains the main calculator logic.

It manages user interaction, performs calculations, validates input, processes keyboard controls, and updates the calculation history.

---

## 5. Working of the Application

The application works in the following sequence:

### Step 1 — Launch

The user runs:

```bash
javac SimpleCalculator.java
java SimpleCalculator
```

The Java program starts and checks whether the required web files are available.

### Step 2 — Open the Interface

After successful validation, Java opens `web/index.html` in the default web browser.

### Step 3 — Load Frontend Files

The HTML file loads:

* `calculator.css` for styling
* `calculator.js` for calculator functionality

### Step 4 — User Input

The user can enter numbers and operators by clicking the calculator buttons or by using the keyboard.

### Step 5 — Calculation

When the user performs an operation and presses the equals (`=`) button, JavaScript processes the entered expression and calculates the result.

### Step 6 — Display Result

The calculated result is displayed on the calculator screen.

### Step 7 — Update History

After a successful calculation, the completed expression and its result are added to the history section.

---

## 6. Main Functionalities

### Basic Arithmetic

The calculator supports:

* Addition (`+`)
* Subtraction (`−`)
* Multiplication (`×`)
* Division (`÷`)

### Percentage

The percentage function allows the user to perform percentage-based calculations.

### Decimal Numbers

The calculator supports calculations involving decimal values.

### Sign Change

The sign-change function allows a number to be changed between positive and negative.

### Keyboard Support

Users can operate the calculator using supported keyboard keys in addition to clicking the buttons.

### Calculation History

The application maintains a history of completed calculations so that previous results can be viewed during the current session.

---

## 7. Input Validation and Error Handling

Basic validation has been implemented to prevent invalid results.

The application handles situations such as:

* Division by zero
* Invalid numerical results
* Extremely large calculation results
* Incorrect or incomplete input

The purpose of these checks is to prevent the calculator from displaying meaningless or invalid output.

---

## 8. User Interface

The calculator interface is designed to be simple and easy to use.

The interface contains:

* A display area for input and results
* Clearly arranged calculator buttons
* Operation and control buttons
* A separate calculation history section
* Responsive styling for different screen sizes

The visual design is implemented entirely using CSS without requiring an external UI framework.

---

## 9. Project Workflow

```text
User
  ↓
Run SimpleCalculator.java
  ↓
Java validates required files
  ↓
Open index.html
  ↓
HTML loads CSS and JavaScript
  ↓
User enters numbers/operators
  ↓
JavaScript processes the input
  ↓
Calculation is performed
  ↓
Result displayed
  ↓
Successful calculation added to history
```

---

## 10. Requirements

The project requires:

* Java JDK
* A modern web browser
* The complete project folder with the required files

No additional server, database, external library, framework, or internet connection is required.

---

## 11. How to Run the Project

Open the project directory in Command Prompt, PowerShell, or a terminal.

Compile the Java launcher:

```bash
javac SimpleCalculator.java
```

Run the application:

```bash
java SimpleCalculator
```

The calculator will open in the default web browser.

If automatic browser opening is unavailable, the calculator can also be launched by opening:

```text
web/index.html
```

---

## 12. Limitations

This project is intended as a simple calculator application and therefore has some limitations:

* It is designed for basic mathematical calculations.
* Calculation history is maintained only for the current browser session.
* It does not use a backend database.
* It does not require or provide online synchronization.

---

## 13. Future Enhancements

The project can be extended in the future by adding features such as:

* Scientific calculator functions
* Memory operations
* Persistent calculation history
* Theme selection
* More advanced expression handling
* Additional keyboard shortcuts
* Improved accessibility features

---

## 14. Conclusion

The **Simple Calculator** project demonstrates the development of a functional browser-based application using JavaScript for logic, HTML for structure, and CSS for presentation, with Java providing the application launcher.

The project provides a practical example of frontend development combined with a Java-based entry point while maintaining a simple setup without requiring a server or external dependencies.
