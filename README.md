# API Testing - Job Executions Dashboard

A React-based enterprise dashboard for monitoring job executions. This project allows users to search, filter, and sort job execution logs via a remote API.

## Features

- **Real-time API Integration**: Fetches data from a secure endpoint.
- **Advanced Search**: Filter jobs by title or ID (Press Enter to search).
- **Sorting**: Interactive sorting by Job ID, Status, and Started At.
- **Dynamic Pagination**: Smart pagination that hides when navigation isn't needed.
- **Responsive UI**: Clean, modern dashboard design with status indicators.

## Prerequisites

Before running the project, ensure you have:
- Node.js (v14 or higher)
- npm or yarn

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd api-testing
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory and add your API token:
   ```env
   REACT_APP_API_TOKEN=your_token_here
   ```

4. **Launch the application**:
   ```bash
   npm start
   ```
   The app will run at `http://localhost:3000`.

## Available Scripts

- `npm start`: Runs the app in development mode.
- `npm run build`: Builds the app for production.
- `npm test`: Runs the test suite.

## Tech Stack

- React.js
- Vanilla CSS (Custom Design System)
- Native Fetch API
