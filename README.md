# React Keycloak Client

A React single-page application that signs users in through Keycloak and calls a role-protected FastAPI endpoint with the resulting access token. It is the frontend for the FastAPI + Keycloak role-based access control backend (realm `edu-realm`, client `fastapi-client`).

## Features

- Keycloak login enforced on startup (`onLoad: 'login-required'`) with `keycloak-js`
- Displays the signed-in user's username (loaded from Keycloak user info)
- Lists the user's Keycloak realm roles from the parsed token
- Calls the backend's `/prof-only` endpoint with an `Authorization: Bearer` header and shows the API response, or an error message when access is denied
- Logout button that ends the Keycloak session
- Guards against double initialization of Keycloak in React strict mode

## Tech Stack

- React 19 (Create React App, `react-scripts` 5.0.1)
- keycloak-js 26
- Axios
- Jest and React Testing Library

## Project Structure

```
src/
├── keycloak.js   # Keycloak instance (server URL, realm, client ID)
├── App.js        # Authentication flow, user info, roles and API call
└── index.js      # Application entry point
```

## Getting Started

### Prerequisites

- Node.js and npm
- A running Keycloak server with the `edu-realm` realm and the `fastapi-client` client
- The FastAPI backend running and reachable from the browser

### Configuration

- `src/keycloak.js`: set `url` to your Keycloak server address, and adjust `realm` and `clientId` if needed.
- `src/App.js`: set the backend URL used for the `/prof-only` request.

In Keycloak, allow `http://localhost:3000` as a redirect URI and web origin for the client.

### Install and run

```bash
npm install
npm start
```

Open http://localhost:3000. You are redirected to the Keycloak login page, then back to the app once signed in.

## Available Scripts

- `npm start`: runs the app in development mode
- `npm test`: runs the tests in watch mode
- `npm run build`: builds the app for production into the `build` folder

## Usage

1. Sign in with a Keycloak user from the `edu-realm` realm.
2. The page shows a welcome message with your username and your realm roles.
3. The "API Response" line shows the message returned by `/prof-only`. Users with the `professor` role get a welcome message; other users get an access-denied message.
4. Click **Logout** to sign out of Keycloak.
