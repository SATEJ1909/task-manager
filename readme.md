# Task Manager Project

Hey there! 👋 This is a simple Task Manager application I built to help organize daily work. It allows you to create, update, delete, and view tasks in a clean and easy-to-use interface.

## 🛠️ How it Works

The project is split into two parts:
- **Backend:** A Node.js & Express server that handles the data (saved in MongoDB).
- **Frontend:** A clean HTML/CSS/JavaScript interface to interact with your tasks.

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### 1. Start the Backend
First, we need to get the server running so the frontend has someone to talk to.

1.  Open your terminal and go to the `backend` folder:
    ```bash
    cd backend
    ```
2.  Install the necessary dependencies (if you haven't already):
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    npm run dev
    ```
    You should see a message saying the server is running on port **3000**.

### 2. Start the Frontend
Now, let's fire up the user interface!

1.  Open a **new** terminal window (keep the backend running in the first one).
2.  Go to the `frontend` folder:
    ```bash
    cd frontend
    ```
3.  Run a simple local server:
    ```bash
    npx serve .
    ```
    This will give you a local URL (usually something like `http://localhost:3000` or `http://localhost:5000`). Click that link to open the app!

## ✨ Features
- **Add Tasks:** Quickly add new tasks with a title, description, and status.
- **Track Progress:** Mark tasks as "Pending", "In Progress", or "Completed".
- **Edit & Delete:** Made a mistake? No problem. You can edit details or delete tasks you no longer need.
- **Responsive Design:** Looks good on your laptop and your phone.

## 📝 Usage Notes
- **Unique Titles:** Currently, the app uses the **Task Title** as a unique ID. So, try to give each task a unique name!
- **Database:** Make sure you have a MongoDB connection string in your `.env` file in the backend folder, or have MongoDB running locally.

Happy organizing! 🚀
