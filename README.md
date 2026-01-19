# Candidate Filtering App (React + TypeScript + Vite)
A React + TypeScript project for filtering candidates with mock data served from JSON Server. 
The app includes real-time filtering, conditional filter enabling, pagination, and a reset button.

## Requirements
* Node.js: v20.19.0 or above (or compatible)

* npm: v10+

* IDE / Code Editor: Visual Studio Code recommended

* Browser: Chrome / Firefox / Edge

* JSON Server: for mock API (npm install -g json-server)

* Git: for cloning the repository

Alternative:

* Yarn (if you prefer using Yarn instead of npm)

## Features
* Display a table of candidates (name, email, position, status, years of experience)

* Four filters:

  * Name (text input)

  * Position (dropdown)

  * Status (dropdown: "New", "Interview", "Hired")

  * Years of Experience (number input)

* Conditional enabling of filters:

  * Position is disabled until Name is filled

  * Status is disabled until Position is selected

  * Years of Experience is always enabled

* Filters update the table in real-time

* Reset Filters button

* Pagination: 10 candidates per page

* All client-side (mock data served with JSON Server)

## Installation & Run
1. Clone the repository:
```bash 
  git clone https://github.com/TalSchreiber95/candidate-filtering-table
```
2. Move to the repo folder:
```bash 
  cd ./candidate-filtering-table
```

3. Install dependencies:
```bash 
  npm install
```
4. Install JSON Server globally (if not installed):
```bash
  npm install -g json-server
```
5. Open two terminal and run the following commands:
  * Start json server (terminal #1):
    ```bash
      npm run server
    ```
    This will serve the mock candidates data at http://localhost:3001/candidates.
    
  * Start client server (terminal #2):
    ```bash
      npm run dev
    ```
    Your app will run at http://localhost:3000.

## Notes
* The app is fully functional with client-side filtering; no real backend is required.

* try/catch is used in fetch to handle errors when fetching data from JSON Server.

* TanStack Query is not used since the data is static and there is no need for caching or refetching.

* Pagination is implemented to show 10 candidates per page with previous/next navigation.
