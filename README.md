# PROJECTCOMPILED REST API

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
git clone https://github.com/Blackpink4760/PROJECTCOMPILED-rest-api.git
```

### 2. Navigate to the Project Folder

```bash
cd PROJECTCOMPILED-rest-api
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

## Resources

The PROJECTCOMPILED REST API provides **6 main resources** for managing movie-related information using Firebase Firestore.

| Resource | Endpoint | Description |
|---|---|---|
| Movies | [`/api/movies`](#movies) | Stores movie information, including titles, release years, descriptions, ratings, and genres. |
| Actors | [`/api/actors`](#actors) | Stores actor information. |
| Directors | [`/api/directors`](#directors) | Stores director information. |
| Genres | [`/api/genres`](#genres) | Stores movie genres and their descriptions. |
| Movie Actors | [`/api/movieActors`](#movie-actors) | Connects actors to movies and stores their character names. |
| Reviews | [`/api/reviews`](#reviews) | Stores movie reviews, ratings, reviewer names, and comments. |

### Resource Relationships

Resources are related to one another to organize movie information.

- **Movies and Genres:** A movie can be associated with multiple genres through the `genreIds` array.
- **Movies and Directors:** A movie is associated with a director.
- **Movies and Actors:** A movie can have multiple actors through the Movie Actors resource.
- **Movies and Reviews:** A movie can have multiple reviews.

## Routes

All HTTP requests use the following base URL:

```text
http://localhost:3000
```

The API uses `/api` as its route prefix and supports the following HTTP methods:

| Method | Endpoint | Description |
|---|---|---|
| **GET** | `/api/movies` | Retrieve all movies |
| **GET** | `/api/movies/:id` | Retrieve a specific movie |
| **POST** | `/api/movies` | Create a new movie |
| **PUT** | `/api/movies/:id` | Update an existing movie |
| **PATCH** | `/api/movies/:id` | Partially update a movie |
| **DELETE** | `/api/movies/:id` | Delete a movie |
| **GET** | `/api/actors` | Retrieve all actors |
| **GET** | `/api/actors/:id` | Retrieve a specific actor |
| **POST** | `/api/actors` | Create a new actor |
| **PUT** | `/api/actors/:id` | Update an existing actor |
| **DELETE** | `/api/actors/:id` | Delete an actor |
| **GET** | `/api/directors` | Retrieve all directors |
| **GET** | `/api/directors/:id` | Retrieve a specific director |
| **POST** | `/api/directors` | Create a new director |
| **PUT** | `/api/directors/:id` | Update an existing director |
| **DELETE** | `/api/directors/:id` | Delete a director |
| **GET** | `/api/genres` | Retrieve all genres |
| **GET** | `/api/genres/:id` | Retrieve a specific genre |
| **POST** | `/api/genres` | Create a new genre |
| **PUT** | `/api/genres/:id` | Update an existing genre |
| **DELETE** | `/api/genres/:id` | Delete a genre |
| **GET** | `/api/movieActors` | Retrieve all movie-actor relationships |
| **GET** | `/api/movieActors/:id` | Retrieve a specific relationship |
| **POST** | `/api/movieActors` | Create a movie-actor relationship |
| **DELETE** | `/api/movieActors/:id` | Delete a relationship |
| **DELETE** | `/api/movieActors/movie/:movieId` | Delete relationships associated with a movie |
| **GET** | `/api/reviews` | Retrieve all reviews |
| **GET** | `/api/reviews/:id` | Retrieve a specific review |
| **POST** | `/api/reviews` | Create a new review |
| **PUT** | `/api/reviews/:id` | Update an existing review |
| **DELETE** | `/api/reviews/:id` | Delete a review |

### Supported HTTP Methods

| Method | Description |
|---|---|
| **GET** | Retrieves existing records. |
| **POST** | Creates a new record. |
| **PUT** | Updates an existing record. |
| **PATCH** | Partially updates an existing record. |
| **DELETE** | Removes an existing record. |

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

## Using the API with Postman

### Base URL

```text
http://localhost:3000/api
```

### Movies

**GET – Retrieve All Movies**

```http
GET http://localhost:3000/api/movies
```

**GET – Retrieve a Movie by ID**

```http
GET http://localhost:3000/api/movies/1
```

**POST – Create a Movie**

```http
POST http://localhost:3000/api/movies
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "title": "Inception",
  "description": "A thief enters people's dreams to steal information.",
  "releaseYear": 2010,
  "genreIds": [1, 2],
  "directorId": 1,
  "duration": 148,
  "rating": 8.8,
  "receivedOscar": true,
  "posterURL": "https://example.com/inception.jpg",
  "trailerUrl": "https://example.com/trailer"
}
```

**PUT – Update a Movie**

```http
PUT http://localhost:3000/api/movies/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "title": "Inception",
  "description": "A science fiction thriller about dreams.",
  "releaseYear": 2010,
  "genreIds": [1, 2],
  "directorId": 1,
  "duration": 148,
  "rating": 9.0,
  "receivedOscar": true,
  "posterURL": "https://example.com/inception.jpg",
  "trailerUrl": "https://example.com/trailer"
}
```

**PATCH – Partially Update a Movie**

```http
PATCH http://localhost:3000/api/movies/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "rating": 9.5
}
```

**DELETE – Delete a Movie**

```http
DELETE http://localhost:3000/api/movies/1
Authorization: Bearer {{firebaseToken}}
```

### Actors

**GET**

```http
GET http://localhost:3000/api/actors
```

**POST**

```http
POST http://localhost:3000/api/actors
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "firstName": "Leonardo",
  "lastName": "DiCaprio",
  "nationality": "American",
  "birthyear": 1974
}
```

**PUT**

```http
PUT http://localhost:3000/api/actors/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "firstName": "Leonardo",
  "lastName": "DiCaprio",
  "nationality": "American",
  "birthyear": 1974
}
```

**DELETE**

```http
DELETE http://localhost:3000/api/actors/1
Authorization: Bearer {{firebaseToken}}
```

### Directors

**GET**

```http
GET http://localhost:3000/api/directors
```

**POST**

```http
POST http://localhost:3000/api/directors
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "firstName": "Christopher",
  "lastName": "Nolan",
  "nationality": "British-American",
  "birthyear": 1970
}
```

**PUT**

```http
PUT http://localhost:3000/api/directors/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "firstName": "Christopher",
  "lastName": "Nolan",
  "nationality": "British-American",
  "birthyear": 1970
}
```

**DELETE**

```http
DELETE http://localhost:3000/api/directors/1
Authorization: Bearer {{firebaseToken}}
```

### Genres

**GET**

```http
GET http://localhost:3000/api/genres
```

**POST**

```http
POST http://localhost:3000/api/genres
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "genreName": "Science Fiction",
  "description": "Movies involving futuristic concepts and technology."
}
```

**PUT**

```http
PUT http://localhost:3000/api/genres/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "genreName": "Science Fiction",
  "description": "Science fiction movies involving futuristic concepts."
}
```

**DELETE**

```http
DELETE http://localhost:3000/api/genres/1
Authorization: Bearer {{firebaseToken}}
```

### Movie Actors

**GET**

```http
GET http://localhost:3000/api/movieActors
```

**POST**

```http
POST http://localhost:3000/api/movieActors
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "movieId": 1,
  "actorId": 1,
  "characterName": "Dom Cobb"
}
```

**DELETE – By Relationship ID**

```http
DELETE http://localhost:3000/api/movieActors/1
Authorization: Bearer {{firebaseToken}}
```

**DELETE – By Movie ID**

```http
DELETE http://localhost:3000/api/movieActors/movie/1
Authorization: Bearer {{firebaseToken}}
```

### Reviews

**GET**

```http
GET http://localhost:3000/api/reviews
```

**POST**

```http
POST http://localhost:3000/api/reviews
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "movieId": 1,
  "reviewerName": "John",
  "rating": 9,
  "comment": "An excellent movie with an interesting storyline.",
  "reviewDate": "2026-12-11"
}
```

**PUT**

```http
PUT http://localhost:3000/api/reviews/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "movieId": 1,
  "reviewerName": "John",
  "rating": 9.5,
  "comment": "An excellent movie with an even better storyline.",
  "reviewDate": "2026-12-11"
}
```

**DELETE**

```http
DELETE http://localhost:3000/api/reviews/1
Authorization: Bearer {{firebaseToken}}
```

*Note: Request body examples illustrate the resource fields. Use the exact field names and required values accepted by the corresponding controller.*

## API Responses

The API returns JSON responses for successful requests and errors. Each response includes an appropriate HTTP status code.

### Successful Responses

#### 200 OK – Request Successful

Returned when a GET, PUT, PATCH, or DELETE request is completed successfully.

**Example: GET All Movies**

```http
GET /api/movies
```

```json
[
  {
    "movieId": 1,
    "title": "Inception",
    "description": "A thief enters people's dreams to steal information.",
    "releaseYear": 2010,
    "genreIds": [1, 2],
    "directorId": 1,
    "duration": 148,
    "rating": 8.8,
    "receivedOscar": true
  }
]
```

#### 201 Created – Resource Created

Returned when a new resource is successfully created.

**Example: POST Movie**

```http
POST /api/movies
```

```json
{
  "message": "Movie created successfully",
  "movieId": 1
}
```

### Error Responses

#### 400 Bad Request

Returned when the request contains invalid data or required fields are missing.

```json
{
  "message": "Missing required fields"
}
```

#### 401 Unauthorized

Returned when the Firebase ID token is missing, invalid, or expired.

```json
{
  "message": "Unauthorized"
}
```

#### 404 Not Found

Returned when the requested resource does not exist.

```json
{
  "message": "Movie not found"
}
```

#### 409 Conflict

Returned when the request conflicts with existing data.

```json
{
  "message": "Resource already exists"
}
```

#### 500 Internal Server Error

Returned when an unexpected server-side error occurs.

```json
{
  "message": "Internal server error"
}
```

### HTTP Status Codes

| Status Code | Status | Description |
|---|---|---|
| 200 | OK | Request completed successfully. |
| 201 | Created | Resource successfully created. |
| 400 | Bad Request | Invalid or incomplete request data. |
| 401 | Unauthorized | Missing or invalid authentication token. |
| 404 | Not Found | Requested resource does not exist. |
| 409 | Conflict | Request conflicts with existing data. |
| 500 | Internal Server Error | Unexpected server-side error. |

*Note: These response examples illustrate common API responses. Actual response messages and JSON structures depend on the controller implementation.*

## Authentication

The API uses Firebase Authentication to protect write operations.

Protected requests require a Firebase ID token in the Authorization header.

```http
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

### Getting a Firebase ID Token Using Postman

You can obtain a token without opening the React website.

**Request:**

```http
POST https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=YOUR_FIREBASE_API_KEY
Content-Type: application/json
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

## Database Collections and API Endpoints

The API uses Cloud Firestore to store and manage the following collections.

| Firestore Collection | API Endpoint | Available Operations |
|---|---|---|
| `movies` | `/api/movies` | GET, POST, PUT, PATCH, DELETE |
| `actors` | `/api/actors` | GET, POST, PUT, DELETE |
| `directors` | `/api/directors` | GET, POST, PUT, DELETE |
| `genres` | `/api/genres` | GET, POST, PUT, DELETE |
| `movieActors` | `/api/movieActors` | GET, POST, DELETE |
| `reviews` | `/api/reviews` | GET, POST, PUT, DELETE |
| `users` | No public endpoint listed | Authentication/user data |
| `idCounters` | No public endpoint listed | Automatic numeric ID generation |

### Base API Endpoints

```text
http://localhost:3000/api
```

**Movies**

```http
GET     /api/movies
GET     /api/movies/:id
POST    /api/movies
PUT     /api/movies/:id
PATCH   /api/movies/:id
DELETE  /api/movies/:id
```

**Actors**

```http
GET     /api/actors
GET     /api/actors/:id
POST    /api/actors
PUT     /api/actors/:id
DELETE  /api/actors/:id
```

**Directors**

```http
GET     /api/directors
GET     /api/directors/:id
POST    /api/directors
PUT     /api/directors/:id
DELETE  /api/directors/:id
```

**Genres**

```http
GET     /api/genres
GET     /api/genres/:id
POST    /api/genres
PUT     /api/genres/:id
DELETE  /api/genres/:id
```

**Movie Actors**

```http
GET     /api/movieActors
GET     /api/movieActors/:id
POST    /api/movieActors
DELETE  /api/movieActors/:id
DELETE  /api/movieActors/movie/:movieId
```

**Reviews**

```http
GET     /api/reviews
GET     /api/reviews/:id
POST    /api/reviews
PUT     /api/reviews/:id
DELETE  /api/reviews/:id
```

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