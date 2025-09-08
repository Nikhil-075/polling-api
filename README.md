# Polling API

Polling API is a simple REST API for creating polls, voting, and viewing results.

## Features
- Create a poll with multiple options
- View all polls
- View a single poll with details
- Vote for a poll option
- Swagger API documentation

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Joi (Validation)
- Swagger (API docs)
- dotenv, cors

## Installation
```bash
git clone https://github.com/<your-username>/polling-api.git
cd polling-api
npm install

Running Locally

Create a .env file in the root:

PORT=5000
MONGO_URI=<your-mongo-connection-string>

Start the server:

node server.js

Server will run at http://localhost:5000

Swagger docs available at http://localhost:5000/api-docs

API Endpoints

POST /api/polls → Create poll

GET /api/polls → Get all polls

GET /api/polls/:id → Get single poll

POST /api/polls/:id/vote → Vote for a poll



---

## **3️⃣ Swagger Documentation**

- Tumhara **Swagger setup already hai** (`/swagger/swagger.js`)  
- Server start karte hi URL: `http://localhost:5000/api-docs`  
- Ye automatically GitHub pe bhi accessible hoga agar live deploy me same setup ho.

---

## **4️⃣ Live Deployment**

### Option 1: **Render.com (easy for Node + MongoDB)**

1. [Render](https://render.com/) pe account banao.
2. New → Web Service → Connect GitHub repo (`polling-api`)
3. Environment:
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Environment Variables: `.env` ke variables yahan set karo (`PORT`, `MONGO_URI`)
4. Deploy button pe click karo.
5. Deployment ke baad tumhe ek **live URL** milega, jaise:

https://polling-api.onrender.com

 Swagger docs: `https://polling-api.onrender.com/api-docs`