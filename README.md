# Demo Web Shop Automation Framework

## Prerequisites

- Node.js (v18 or later recommended)
- Visual Studio Code
- Git

## Installation

### 1. Initialize the project

```bash
npm init -y
```

### 2. Install Playwright

```bash
npm init playwright@latest
```

### 3. Install Cucumber

```bash
npm install --save-dev @cucumber/cucumber
```

### 4. Install Playwright (if not installed)

```bash
npm install --save-dev playwright
```

### 5. Install Dotenv

```bash
npm install dotenv
```

### 6. Install Playwright Test

```bash
npm install --save-dev @playwright/test
```

## Verify Installation

```bash
npx playwright --version
npx cucumber-js --version
```

## Run the Test

```bash
npx cucumber-js
```

or

```bash
npx cucumber-js features/ecommerce.feature
```



## Framework Used

- JavaScript
- Playwright
- Cucumber (BDD)
- Page Object Model (POM)
- Dotenv
- Node.js
