# se_project_express


# WTWR (What to Wear) — Backend

## Project Description

WTWR (What to Wear) is a backend application developed as part of the TripleTen Software Engineering program.

The project provides a RESTful API for managing users and clothing items. It uses Node.js, Express.js, and MongoDB to store and retrieve application data.

The backend is designed to support the WTWR application, which helps users organize clothing items based on weather conditions.

## Functionality

The application provides the following features:

- Retrieve all users.
- Retrieve a specific user by ID.
- Create new users.
- Retrieve all clothing items.
- Create new clothing items.
- Delete clothing items.
- Like and unlike clothing items.
- Validate data using Mongoose schemas.
- Handle API errors with appropriate HTTP status codes.
- Use temporary authorization middleware to identify a test user.

## Technologies and Techniques Used

- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API architecture
- CRUD operations
- Express middleware
- Mongoose schema validation
- Asynchronous programming with Promises
- ESLint
- Prettier
- Git and GitHub

## Running the Project Locally

1. Clone the repository:

   git clone https://github.com/tonyfp5/se_project_express.git

2. Navigate to the project directory:

   cd se_project_express

3. Install dependencies:

   npm install

4. Make sure MongoDB is running locally.

5. Start the server:

   npm start

The server runs on port 3001 by default.

## API Endpoints

### Users

- GET /users — Retrieve all users.
- GET /users/:userId — Retrieve a user by ID.
- POST /users — Create a new user.

### Clothing Items

- GET /items — Retrieve all clothing items.
- POST /items — Create a clothing item.
- DELETE /items/:itemId — Delete a clothing item.
- PUT /items/:itemId/likes — Like a clothing item.
- DELETE /items/:itemId/likes — Unlike a clothing item.

## Authorization

The project uses temporary authorization middleware that assigns a predefined test user ID to incoming requests.

This middleware is intended for development purposes and is not a production authentication system.

## Future Improvements

- Implement user registration and authentication.
- Add secure authorization using JWT.
- Connect the backend to the WTWR React frontend.
- Deploy the API to a production server.

## Author

Developed by Fp

GitHub: https://github.com/tonyfp5/se_project_express 


## Project Pitch Video

Check out [this video](https://drive.google.com/file/d/1UqDGX0pAJX_tvZLA7ZI-tp3ZKeQSmXra/view?usp=sharing), where I describe my project and some challenges I faced while building it.

