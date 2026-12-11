# 🌍 Earthbook 


A social media platform for environmental friendly users


## 🗂️ Table of Contents

- [Highlights](#-highlights)
- [Overview](#overview)
- [Team Members](#team-members)
- [Tech Stack](#-tech-stack)
- [How to Use Earthbook](#how-to-use)
- [Future Features](#-future-features)




## 🌟 Highlights 

- Users can create, update and delete their posts
- Posts can have text and image content
- Users can like/unlike and comment on posts
- Dynamic navbar that changes the links the user can see depending on login/logged out status
- Real time updates on users' feedpage when a post is created, updated, liked, or commented on
- Application automatically logs user out when login token expires after 10 minutes of inactivity


<a id="overview"></a>
## 🗺️ Overview

<a id="team-members"></a>
### 🧑‍💻👩‍💻 Team members

- [Callum Monk](https://github.com/callum-monk)
- [Charlotte Potts](https://github.com/charlottepotts)
- [Gwen Michailidis](https://github.com/gwenmich)
- [James Bain](https://github.com/Bainsy139)
- [Tisha Ray](https://github.com/TishRay)
- [Zdravko Koev](https://github.com/Zak-Koev)




### 💻 Tech stack

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![NodeJS](https://img.shields.io/badge/node.js-%236DA55F.svg?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![CSS](https://img.shields.io/badge/css-%23663399.svg?style=for-the-badge&logo=css&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Testing-Library](https://img.shields.io/badge/TestingLibrary-%23E33332.svg?style=for-the-badge&logo=testing-library&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-%23252529.svg?style=for-the-badge&logo=vitest&logoColor=FCC72B)




<a id="how-to-use"></a>
## ▶️ How to use Earthbook


### 🚀 Online

Earthbook is deployed on Render: https://acebook-frontend-opy1.onrender.com/ 


### 🛠️ Locally on your machine


> #### Prerequisites
> - [Node.js](https://nodejs.org/en/download) (version 26 or higher)
> - [MongoDB Community Edition](https://www.mongodb.com/docs/manual/administration/install-community/), installed and running

1. Clone the repository into your desired folder 
   ```
   git clone https://github.com/callum-monk/acebook-Earth2.git
   ```
2. `cd` into your folder
3. Install dependencies in backend and frontend
   ```
   cd frontend
   npm install
   cd ../api
   npm install
   ```
4. Create an `.env` file in the `api` folder
   ```
   MONGODB_URL="mongodb://127.0.0.1:27017/acebook" (replace acebook with your own db name)
   NODE_ENV="development"
   JWT_SECRET="any-random-long-string"
   FRONTEND_URL=http://localhost:5173
   ```
5. Create an `.env` file in the `frontend` folder
   ```
   VITE_BACKEND_URL="http://localhost:3000"
   ```
6. Start the server application:
   ```
   cd api
   npm run dev
   ```
7. Start the front end application in a new terminal session:
   ```
   cd frontend
   npm run dev
   ```
8. Navigate to `http://localhost:5173`, sign up and create your first post!


## 🌱 Future Features

- Users to be able to follow/unfollow other users
- Show followed users' posts at the top of the user's feed page
- Show follower count on users' profile page
