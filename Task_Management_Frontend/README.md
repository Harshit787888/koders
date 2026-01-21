A full-stack Task Management application built with the MERN stack (MongoDB, Express, React, Node.js). This application allows users to create, read, update, and delete (CRUD) tasks, as well as toggle their completion status.

🚀 Features
Create Tasks: Add a title and description for new tasks.

Task List: View all tasks in a clean, organized dashboard.

Update Tasks: Edit existing task details or mark them as "Completed" or "Pending."

Delete Tasks: Remove tasks from the list permanently.

Responsive UI: Works across different screen sizes.

🛠️ Tech Stack
Frontend: React.js, CSS3, Axios

Backend: Node.js, Express.js

Database: MongoDB (via Mongoose)

API Design: RESTful API




 Setup and Installation
 1. Prerequisites 
    Node.js installed
    MongoDB (Local or Atlas)
 2. Backend Setup
    Navigate to the server directory
    cd Task_Management_Backend 

Install dependencies:
    npm install
    Create a .env file in the server folder and add your MongoDB URI:Code snippetPORT=5000
    MONGO_URI=your_mongodb_connection_string
    Start the server:nodemon server.js
3. Frontend Setup 
    Navigate to the client directory:
        cd Task_Management_Frontend
    Install dependencies:npm install
    Start the React development server:npm run dev
The application will be available at http://localhost:5173.
 API Endpoints:
 
 Method    Endpoint                  Description
 GET       /api/tasks               Get all tasks
 POST      /api/task/create-task    Create a new task
 PUT       /api/task/update-task         Update task details
 DELETE     /api/task/delete-task         Delete a task 


 Form Validation & Error HandlingThe frontend prevents submission of empty task titles.Backend includes try/catch blocks and sends appropriate HTTP status codes


 Harshit Pokharna   