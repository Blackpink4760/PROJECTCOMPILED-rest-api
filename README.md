# Movie REST API

A RESTful API built with **Node.js, Express.js, and Firebase Firestore** for managing movie-related data. The API supports creating, retrieving, updating, and deleting movies and their related information, including actors, directors, genres, movie-actor relationships, and reviews.

## Technologies Used

- Node.js
- Express.js
- Firebase Admin SDK
- Firebase Authentication
- Cloud Firestore
- Postman
- Nodemon

## Features

- CRUD operations for movies and related resources.
- Firebase Authentication using ID tokens.
- Protected API requests for creating, updating, and deleting records.
- Automatic numeric ID generation using Firestore counters.
- Multiple genres assigned to a single movie.
- Relationship management between movies and actors.
- Error handling and JSON responses.

## Project Structure

```text
project-compiled-api/
│
├── configuration/
│   └── firebaseConfig.js
│
├── controllers/
│   ├── controllerHelpers.js
│   ├── movieController.js
│   ├── actorController.js
│   ├── directorController.js
│   ├── genreController.js
│   ├── movieActorController.js
│   └── reviewController.js
│
├── routes/
│   ├── movieRoutes.js
│   ├── actorRoutes.js
│   ├── directorRoutes.js
│   ├── genreRoutes.js
│   ├── movieActorRoutes.js
│   └── reviewRoutes.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd project-compiled-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Firebase

Configure Firebase Admin SDK in:

```text
configuration/firebaseConfig.js
```

Make sure your Firebase project has:
- Cloud Firestore enabled.
- Firebase Authentication configured.
- Firebase Admin SDK credentials configured securely.

**Important:** Never upload private service account credentials, passwords, or other secrets to GitHub.

### 5. Start the Server

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The API runs locally at:

```text
http://localhost:3000
```

## API Endpoints

All endpoints use the following base URL:

```text
http://localhost:3000/api
```

### Movies

| Method | Endpoint | Description |
|---|---|---|
| GET | `/movies` | Retrieve all movies |
| GET | `/movies/:id` | Retrieve a movie by ID |
| POST | `/movies` | Create a movie |
| PUT | `/movies/:id` | Update a movie |
| PATCH | `/movies/:id` | Partially update a movie |
| DELETE | `/movies/:id` | Delete a movie |

A movie can contain multiple genres through the `genreIds` array.

### Actors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/actors` | Retrieve all actors |
| GET | `/actors/:id` | Retrieve an actor by ID |
| POST | `/actors` | Create an actor |
| PUT | `/actors/:id` | Update an actor |
| DELETE | `/actors/:id` | Delete an actor |

### Directors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/directors` | Retrieve all directors |
| GET | `/directors/:id` | Retrieve a director by ID |
| POST | `/directors` | Create a director |
| PUT | `/directors/:id` | Update a director |
| DELETE | `/directors/:id` | Delete a director |

### Genres

| Method | Endpoint | Description |
|---|---|---|
| GET | `/genres` | Retrieve all genres |
| GET | `/genres/:id` | Retrieve a genre by ID |
| POST | `/genres` | Create a genre |
| PUT | `/genres/:id` | Update a genre |
| DELETE | `/genres/:id` | Delete a genre |

### Movie Actors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/movieActors` | Retrieve all movie-actor relationships |
| GET | `/movieActors/:id` | Retrieve a relationship by ID |
| POST | `/movieActors` | Create a movie-actor relationship |
| DELETE | `/movieActors/:id` | Delete a relationship by ID |
| DELETE | `/movieActors/movie/:movieId` | Delete relationships for a movie |

### Reviews

| Method | Endpoint | Description |
|---|---|---|
| GET | `/reviews` | Retrieve all reviews |
| GET | `/reviews/:id` | Retrieve a review by ID |
| POST | `/reviews` | Create a review |
| PUT | `/reviews/:id` | Update a review |
| DELETE | `/reviews/:id` | Delete a review |

## Authentication

The API uses Firebase Authentication to protect write operations.

Protected requests require a Firebase ID token in the Authorization header.

```text
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

### Getting a Firebase ID Token Using Postman

You can obtain a token without opening the React website.

**Request:**

```http
POST https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=YOUR_FIREBASE_API_KEY
```

**Body (JSON):**

```json
{
  "email": "your-email@example.com",
  "password": "your-password",
  "returnSecureToken": true
}
```

The response contains an `idToken`.

In Postman's **Scripts → Post-response**, use:

```javascript
const response = pm.response.json();

if (response.idToken) {
    pm.environment.set("firebaseToken", response.idToken);
}
```

For protected API requests, select **Authorization → Bearer Token** and enter:

```text
{{firebaseToken}}
```

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource successfully created |
| 400 | Invalid request or missing required information |
| 401 | Authentication required or invalid token |
| 404 | Requested resource not found |
| 409 | Resource conflict |
| 500 | Internal server error |

## Database Collections

The API uses the following Firestore collections:

- `movies`
- `actors`
- `directors`
- `genres`
- `movieActors`
- `reviews`
- `users`
- `idCounters`

Numeric IDs are generated using the `idCounters` collection.

## Testing

API endpoints are tested using **Postman**.

Testing includes:

- Retrieving existing records.
- Creating new records.
- Updating existing records.
- Partially updating records.
- Deleting records.
- Testing protected requests with Firebase authentication.
- Testing invalid requests and error responses.

## Author

Developed as a movie management REST API project.

## License

This project is intended for educational and development purposes.