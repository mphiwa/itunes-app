# **iTunes App (React \+ Express)**

## **Description**

A full-stack web application built with React and Express that integrates with the iTunes Search API. Users can search for iTunes content and save a list of favourites during the session (no persistence).

## **Key Features**

* Search iTunes content by keyword and media type  
* Displays album information (album name, artist, cover image, release date)  
* Add and remove favourites (session-only)  
* Express backend proxies requests to the iTunes Search API  
* JWT-protected API routes (no user authentication required)  
* Responsive UI with Bootstrap

## **Tech Stack**

* Frontend: React (Vite), Bootstrap  
* Backend: Node.js, Express  
* API: iTunes Search API  
* Auth: JSON Web Tokens (JWT)

## **Project Structure**

text

`/`  
`├── /frontend`  
`├── /backend`  
`└── README.md`

## **Installation & Running Locally**

## **1\. Clone the Repository**

bash

`git clone <YOUR_REPO_URL>`  
`cd <YOUR_PROJECT_FOLDER>`

## **2\. Backend Setup**

bash

`cd backend`  
`npm install`  
`npm run dev`

Backend runs on: http://localhost:8080

## **3\. Frontend Setup**

Open a new terminal:

bash

`cd frontend`  
`npm install`  
`npm run dev`

Frontend runs on: Vite URL shown in terminal (usually http://localhost:5173)

## **How to Use**

1. Open the frontend in your browser  
2. Type a search term and select a media type  
3. Click Search to view results  
4. Click Add to favourites to save an item  
5. Use Remove from favourites to remove items from the favourites list

