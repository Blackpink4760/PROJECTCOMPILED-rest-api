# PROJECTCOMPILED REST API

A RESTful API built with **Node.js, Express.js, and Firebase Firestore** for managing movie-related data. The API supports creating, retrieving, updating, and deleting movies and their related information, including actors, directors, genres, movie-actor relationships, and reviews.

## Table of Contents

1. [Technologies Used](#technologies-used)
2. [Features](#features)
3. [Project Structure](#project-structure)
4. [Installation and Setup](#installation-and-setup)
5. [Resources](#resources)
6. [Resource Relationships](#resource-relationships)
7. [Routes](#routes)
8. [API Endpoints](#api-endpoints)
9. [Query Parameters](#query-parameters)
   - [Filtering](#1-filtering)
   - [Sorting](#2-sorting)
   - [Pagination](#3-pagination)
   - [Combining Query Parameters](#4-combining-query-parameters)
   - [Available Query Parameters](#5-available-query-parameters)
   - [Total Count Header](#6-total-count-header)
10. [Using the API with Postman](#using-the-api-with-postman)
11. [API Responses](#api-responses)
12. [Authentication](#authentication)
13. [Database Collections and API Endpoints](#database-collections-and-api-endpoints)
14. [Testing](#testing)
15. [Author](#author)
16. [License](#license)

---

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
- Query parameters for filtering, sorting, and pagination.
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
| Movies | `/api/movies` | Stores movie information, including titles, release years, descriptions, ratings, and genres. |
| Actors | `/api/actors` | Stores actor information. |
| Directors | `/api/directors` | Stores director information. |
| Genres | `/api/genres` | Stores movie genres and their descriptions. |
| Movie Actors | `/api/movieActors` | Connects actors to movies and stores their character names. |
| Reviews | `/api/reviews` | Stores movie reviews, ratings, reviewer names, and comments. |

## Resource Relationships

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
| GET | `/api/movies` | Retrieve all movies |
| GET | `/api/movies/:id` | Retrieve a specific movie |
| POST | `/api/movies` | Create a new movie |
| PUT | `/api/movies/:id` | Update an existing movie |
| PATCH | `/api/movies/:id` | Partially update a movie |
| DELETE | `/api/movies/:id` | Delete a movie |
| GET | `/api/actors` | Retrieve all actors |
| GET | `/api/actors/:id` | Retrieve a specific actor |
| POST | `/api/actors` | Create a new actor |
| PUT | `/api/actors/:id` | Update an existing actor |
| PATCH | `/api/actors/:id` | Partially update an actor |
| DELETE | `/api/actors/:id` | Delete an actor |
| GET | `/api/directors` | Retrieve all directors |
| GET | `/api/directors/:id` | Retrieve a specific director |
| POST | `/api/directors` | Create a new director |
| PUT | `/api/directors/:id` | Update an existing director |
| PATCH | `/api/directors/:id` | Partially update a director |
| DELETE | `/api/directors/:id` | Delete a director |
| GET | `/api/genres` | Retrieve all genres |
| GET | `/api/genres/:id` | Retrieve a specific genre |
| POST | `/api/genres` | Create a new genre |
| PUT | `/api/genres/:id` | Update an existing genre |
| PATCH | `/api/genres/:id` | Partially update a genre |
| DELETE | `/api/genres/:id` | Delete a genre |
| GET | `/api/movieActors` | Retrieve all movie-actor relationships |
| GET | `/api/movieActors/:id` | Retrieve a specific relationship |
| POST | `/api/movieActors` | Create a movie-actor relationship |
| DELETE | `/api/movieActors/:id` | Delete a relationship |
| DELETE | `/api/movieActors/movie/:movieId` | Delete relationships associated with a movie |
| GET | `/api/reviews` | Retrieve all reviews |
| GET | `/api/reviews/:id` | Retrieve a specific review |
| POST | `/api/reviews` | Create a new review |
| PUT | `/api/reviews/:id` | Update an existing review |
| PATCH | `/api/reviews/:id` | Partially update a review |
| DELETE | `/api/reviews/:id` | Delete a review |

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
| PATCH | `/actors/:id` | Partially update an actor |
| DELETE | `/actors/:id` | Delete an actor |

### Directors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/directors` | Retrieve all directors |
| GET | `/directors/:id` | Retrieve a director by ID |
| POST | `/directors` | Create a director |
| PUT | `/directors/:id` | Update a director |
| PATCH | `/directors/:id` | Partially update a director |
| DELETE | `/directors/:id` | Delete a director |

### Genres

| Method | Endpoint | Description |
|---|---|---|
| GET | `/genres` | Retrieve all genres |
| GET | `/genres/:id` | Retrieve a genre by ID |
| POST | `/genres` | Create a genre |
| PUT | `/genres/:id` | Update a genre |
| PATCH | `/genres/:id` | Partially update a genre |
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
| PATCH | `/reviews/:id` | Partially update a review |
| DELETE | `/reviews/:id` | Delete a review |

## Query Parameters

The API supports query parameters for retrieving collection records. These parameters can be used to **filter, sort, and paginate** the results.

Query parameters are supported on the collection GET endpoints:

```text
GET /api/movies
GET /api/actors
GET /api/directors
GET /api/genres
GET /api/movieActors
GET /api/reviews
```

### 1. Filtering

Filtering allows you to retrieve records that match a specific field and value.

The API supports filtering using the fields stored in each resource.

**Example: Filter movies by release year**

```http
GET http://localhost:3000/api/movies?releaseYear=2010
```

**Example: Filter actors by nationality**

```http
GET http://localhost:3000/api/actors?nationality=American
```

**Example: Filter directors by nationality**

```http
GET http://localhost:3000/api/directors?nationality=British-American
```

**Example: Filter genres by genre name**

```http
GET http://localhost:3000/api/genres?genreName=Science%20Fiction
```

**Example: Filter movie-actor relationships by movie ID**

```http
GET http://localhost:3000/api/movieActors?movieId=1
```

**Example: Filter reviews by rating**

```http
GET http://localhost:3000/api/reviews?rating=5
```

Filtering uses exact value matching rather than partial text searching.

You can filter using any existing field in the returned resource, not only the examples above.

For example:

```http
GET /api/movies?receivedOscar=true
GET /api/movies?directorId=1
GET /api/actors?birthyear=1974
GET /api/reviews?movieId=1
```

For array fields such as `genreIds`, the API can match a value contained in the array.

```http
GET /api/movies?genreIds=1
```

### 2. Sorting

Sorting allows you to arrange the returned records according to a specific field.

| Parameter | Description | Default |
|---|---|---|
| `sortBy` | Field used to sort the results. | No sorting |
| `sortOrder` | Sorting direction: `asc` or `desc`. | `asc` |

**Example: Sort movies by release year in ascending order**

```http
GET http://localhost:3000/api/movies?sortBy=releaseYear&sortOrder=asc
```

**Example: Sort movies by release year in descending order**

```http
GET http://localhost:3000/api/movies?sortBy=releaseYear&sortOrder=desc
```

**Example: Sort actors alphabetically by first name**

```http
GET http://localhost:3000/api/actors?sortBy=firstName&sortOrder=asc
```

**Example: Sort reviews by rating from highest to lowest**

```http
GET http://localhost:3000/api/reviews?sortBy=rating&sortOrder=desc
```

Sorting supports numeric and string values.

### 3. Pagination

Pagination allows you to retrieve records in smaller groups instead of returning the entire collection at once.

| Parameter | Description | Default |
|---|---|---|
| `limit` | Maximum number of records to return. | `20` |
| `offset` | Number of records to skip. | `0` |
| `page` | Page number to retrieve. | `1` |

The maximum allowed `limit` is **100 records per request**.

**Example: Retrieve the first 5 movies**

```http
GET http://localhost:3000/api/movies?limit=5
```

**Example: Retrieve the next 5 movies**

```http
GET http://localhost:3000/api/movies?limit=5&offset=5
```

**Example: Retrieve page 2 with 5 records per page**

```http
GET http://localhost:3000/api/movies?page=2&limit=5
```

**Example: Retrieve page 3 with 10 records per page**

```http
GET http://localhost:3000/api/actors?page=3&limit=10
```

**How pagination works:**

- `limit=5` returns up to 5 records.
- `offset=5` skips the first 5 records.
- `page=2&limit=5` skips the first 5 records and returns the next 5.
- If `page` is used without `offset`, the API calculates the offset automatically.
- If both `page` and `offset` are supplied, `offset` takes priority.

### 4. Combining Query Parameters

You can combine filtering, sorting, and pagination in one request.

**Example: Retrieve American actors, sorted by first name, with 5 records per page**

```http
GET http://localhost:3000/api/actors?nationality=American&sortBy=firstName&sortOrder=asc&page=1&limit=5
```

**Example: Retrieve movies released in 2010, sorted by rating**

```http
GET http://localhost:3000/api/movies?releaseYear=2010&sortBy=rating&sortOrder=desc
```

**Example: Retrieve 5-star reviews, sorted by rating, with pagination**

```http
GET http://localhost:3000/api/reviews?rating=5&sortBy=rating&sortOrder=desc&page=1&limit=10
```

**Example: Retrieve movie-actor relationships for movie 1**

```http
GET http://localhost:3000/api/movieActors?movieId=1&limit=10
```

### 5. Available Query Parameters

The following table summarizes the query parameters supported by the API.

| Query Parameter | Purpose | Example |
|---|---|---|
| `limit` | Limits the number of returned records. | `?limit=10` |
| `offset` | Skips a specified number of records. | `?offset=5` |
| `page` | Retrieves a specific page of records. | `?page=2` |
| `sortBy` | Specifies the field used for sorting. | `?sortBy=title` |
| `sortOrder` | Specifies ascending or descending order. | `?sortOrder=desc` |
| Any existing field | Filters records by an exact field value. | `?nationality=American` |

**Additional filtering examples by resource:**

| Resource | Possible Filter Parameters | Example |
|---|---|---|
| Movies | `title`, `releaseYear`, `genreId`, `genreIds`, `directorId`, `duration`, `rating`, `receivedOscar` | `/movies?releaseYear=2010` |
| Actors | `firstName`, `lastName`, `nationality`, `birthyear` | `/actors?nationality=American` |
| Directors | `firstName`, `lastName`, `nationality`, `birthyear` | `/directors?nationality=British-American` |
| Genres | `genreName`, `description` | `/genres?genreName=Action` |
| Movie Actors | `movieId`, `actorId`, `characterName` | `/movieActors?actorId=1` |
| Reviews | `movieId`, `reviewerName`, `rating`, `comment`, `reviewDate` | `/reviews?rating=5` |

**Important notes:**

- The field names in the query must match the actual Firestore document field names, including capitalization.
- String filters use exact matching, not partial or case-insensitive searching.
- Numeric query values are automatically converted into numbers.
- The values `true`, `false`, and `null` are automatically converted to their corresponding JavaScript values.
- Array fields can be filtered by a value contained in the array.
- Query parameters are applied to collection GET endpoints, not individual GET-by-ID endpoints.
- `limit` is capped at 100. Invalid or missing positive integer values use their default values.

### 6. Total Count Header

The API also returns an `X-Total-Count` response header.

This header indicates the total number of records remaining **after filtering but before pagination**.

For example:

```http
GET http://localhost:3000/api/movies?releaseYear=2010&limit=5
```

A possible response header:

```http
X-Total-Count: 12
```

This means 12 movies matched the filter, even though only 5 records were returned because of the limit.

This header is useful when implementing pagination in a frontend application.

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

**PATCH**

```http
PATCH http://localhost:3000/api/actors/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "nationality": "American"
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

**PATCH**

```http
PATCH http://localhost:3000/api/directors/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "nationality": "British-American"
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

**PATCH**

```http
PATCH http://localhost:3000/api/genres/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "description": "Movies involving futuristic concepts and technology."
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
  "rating": 5,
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
  "rating": 5,
  "comment": "An excellent movie with an even better storyline.",
  "reviewDate": "2026-12-11"
}
```

**PATCH**

```http
PATCH http://localhost:3000/api/reviews/1
Authorization: Bearer {{firebaseToken}}
Content-Type: application/json
```

```json
{
  "rating": 5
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
  "message": "Movie created successfully.",
  "id": "1"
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
  "message": "Invalid or expired token."
}
```

#### 404 Not Found

Returned when the requested resource does not exist.

```json
{
  "message": "Movie not found."
}
```

#### 409 Conflict

Returned when the request conflicts with existing data.

```json
{
  "message": "Cannot delete this director because they are assigned to existing movies."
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
| `actors` | `/api/actors` | GET, POST, PUT, PATCH, DELETE |
| `directors` | `/api/directors` | GET, POST, PUT, PATCH, DELETE |
| `genres` | `/api/genres` | GET, POST, PUT, PATCH, DELETE |
| `movieActors` | `/api/movieActors` | GET, POST, DELETE |
| `reviews` | `/api/reviews` | GET, POST, PUT, PATCH, DELETE |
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
PATCH   /api/actors/:id
DELETE  /api/actors/:id
```

**Directors**

```http
GET     /api/directors
GET     /api/directors/:id
POST    /api/directors
PUT     /api/directors/:id
PATCH   /api/directors/:id
DELETE  /api/directors/:id
```

**Genres**

```http
GET     /api/genres
GET     /api/genres/:id
POST    /api/genres
PUT     /api/genres/:id
PATCH   /api/genres/:id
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
PATCH   /api/reviews/:id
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
- Filtering records using query parameters.
- Sorting records using query parameters.
- Paginating records using query parameters.
- Checking the `X-Total-Count` response header.
- Testing protected requests with Firebase authentication.
- Testing invalid requests and error responses.

## Author

Developed as a movie management REST API project.

## License

This project is intended for educational and development purposes.