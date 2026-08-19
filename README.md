# Simple Calculator

A simple and responsive calculator application built using **Java, HTML, CSS, and JavaScript**. The project provides basic arithmetic operations along with percentage, decimal, sign-change, keyboard input, and calculation history.

## Features

* Addition, subtraction, multiplication, and division
* Percentage calculation
* Decimal number support
* Positive/negative sign change
* Clear and delete functionality
* Keyboard input support
* Calculation history
* Division-by-zero validation
* Handling of invalid or extremely large results
* Responsive and modern user interface
* No external libraries or frameworks required

## Technologies Used

* **Java** – Application launcher and file validation
* **HTML5** – Calculator structure and interface
* **CSS3** – Styling, layout, responsiveness, and visual design
* **JavaScript** – Calculator operations, input handling, validation, and history management

## Project Structure

```text
SimpleCalculator/
│
├── SimpleCalculator.java
├── README.md
├── PROJECT_EXPLANATION.md
│
└── web/
    ├── index.html
    ├── calculator.css
    └── calculator.js
```

## How to Run

Make sure **Java JDK** is installed on your computer.

Open the project folder in a terminal or command prompt and run:

```bash
javac SimpleCalculator.java
java SimpleCalculator
```

After running the Java program, the calculator page will open automatically in the default web browser.

If the browser does not open automatically, open the following file manually:

```text
web/index.html
```

## How It Works

The Java program acts as the entry point of the project. It verifies that the required web files are available and then opens the calculator interface in the default browser.

The calculator itself runs on the client side:

* **HTML** defines the calculator layout.
* **CSS** controls the appearance and responsive design.
* **JavaScript** manages user input, calculations, validation, and history.

No backend server, database, external framework, or internet connection is required.

## Validation and Error Handling

The application includes basic validation to provide reliable results. For example:

* Division by zero is prevented.
* Invalid calculation results are handled appropriately.
* Extremely large or invalid numerical results are checked before being displayed.
* Calculation history is updated only after a calculation is successfully completed.

## Purpose of the Project

The main purpose of this project is to demonstrate the practical use of **Java, HTML, CSS, and JavaScript** by developing a functional calculator with a clean user interface and basic input validation.

## Author

**Siddhi Kumari**

Computer Science and Engineering
