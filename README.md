# Tricentis Tosca Test Automation Demo Project

Welcome to the Tricentis Tosca demo project! This repository contains a target web application specifically designed to practice test automation using **Tricentis Tosca**. 

The UI features a modern, glassmorphic design and includes structured locators designed for Tosca's **XBrowser Engine** and **XScan**.

## Features

This sample web application (accessible via web browser) includes classic test automation challenges:
1. **Login Portal:** Test username/password authentication (`admin` / `tosca123`). Captures input fields, buttons, and error messages.
2. **Vehicle Insurance Quote:** Simulates the classic Tricentis Vehicle Insurance demo. Includes Dropdowns, Radio Buttons, Date Pickers, and Checkboxes.
3. **Automated Inventory Table:** An HTML table for practicing Web Table scanning, row/column verification, and dynamic element identification within loops.

## Getting Started

### 1. Run the Target Web Application

The target application is built using React and Vite. You'll need Node.js installed.

```bash
cd tosca-demo-app
npm install
npm run dev
```

The application will be available at `http://localhost:5173`.

### 2. Scanning with Tricentis Tosca

Open Tricentis Tosca Commander:
1. Navigate to **Modules** and start the **XScan**.
2. Select your browser window running `http://localhost:5173`.
3. In XScan, the elements in this app are designed to be easily identifiable:
   - **Login Page Elements:** `id="username-input"`, `id="password-input"`, `id="login-button"`
   - **Form Elements:** Dropdowns (`id="make-dropdown"`), Checkboxes (`id="insurance-checkbox-group"`).
   - **Web Table:** Use Table scanning on `id="inventory-table"` to capture headers and rows.

### 3. Setting Up Your Tosca CI/CD Workspace

To run Tosca tests in a CI/CD environment (like GitHub Actions, Jenkins, or Azure DevOps), you typically need to use the `ToscaCI` or `TCShell` command-line tools.
A typical pipeline involves:
- Pulling the Tosca workspace (`.tws` repository).
- Executing tests via `ToscaCI` by specifying a `TestEvent` or `ExecutionList`.

> **Note:** Tricentis Tosca runs primarily on Windows and requires the Tosca Commander / Execution Agent to be installed on your build machine or runner.

## Folder Structure

*   `/src`: Contains the React source code for the target application.
*   `/src/index.css`: Contains the premium global CSS using modern aesthetics.
*   `/src/App.jsx`: Main testbed containing login, forms, and tables. 

Happy automating!
