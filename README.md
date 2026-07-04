# SpotifyMelis

SpotifyMelis is a music recommendation web application built with **Node.js**, **Express.js**, **MySQL2**, and the **Spotify Web API**. Users can create an account, log in, select a music genre, and receive song recommendations fetched from Spotify.

## Features

* User registration and login
* Password hashing using bcrypt
* JWT-based authentication
* Genre selection (Rock, Pop, Rap, Jazz, Metal, Classical, etc.)
* Song recommendations fetched from the Spotify Web API
* Responsive frontend built with HTML, CSS, and JavaScript
* User data stored in MySQL2
* Database created through migrations
* Environment variables managed with `.env`

## Technologies

### Backend

* Node.js
* Express.js
* mysql2
* Axios
* bcrypt
* jsonwebtoken
* dotenv

### Frontend

* HTML
* CSS
* Vanilla JavaScript

## Installation

Clone the repository:

```bash
git clone https://github.com/melishasan/SpotifyMelis
cd SpotifyMelis
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
DB_PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=spotifymelis

SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret

JWT_SECRET=your_jwt_secret
```

> **Important:** Do not commit the `.env` file to GitHub.

## Database Setup

Create the database:

```bash
node migrations/dbCreate.js
```

Create the users table:

```bash
node migrations/createUserTable.js
```

## Running the Application

Start the server:

```bash
node index.js
```

The application will be available at:

```
http://localhost:3000
```

## Project Structure

```
SpotifyMelis/
│
├── migrations/
├── public/
├── routes/
├── services/
├── spotify/
├── index.js
├── package.json
└── README.md
```

## Application Flow

1. Register a new account or log in.
2. Select a music genre.
3. The frontend sends a request to the Node.js backend.
4. The backend requests song recommendations from the Spotify Web API.
5. The backend returns the song data to the frontend.
6. The recommended songs are displayed to the user.

## Security

* Passwords are hashed using bcrypt.
* Authentication is handled with JSON Web Tokens (JWT).
* API credentials and database configuration are stored in the `.env` file.

## Authors

Melis Hasan
