CUSTOMER REGISTRATION PORTAL

🧩 1️⃣ Open Project

Go to your project folder (example: E:\customer-portal)

Open it in VS Code or Command Prompt

🧩 2️⃣ Database Setup

I have created the database, Customers table, and stored procedure inside SQL Server.
These files are already included in the project under the SQL folder, so you can directly run them if needed.


🧩 3️⃣ Start SQL Server

Make sure these services are running:

SQL Server (SQLEXPRESS)

SQL Server Browser


🧩 4️⃣ Backend Setup

I have developed the backend using Node.js (Express.js) and created a main file named server.js.
It handles customer registration, listing, and search operations with SQL Server integration.

To start the backend:
  node server.js


If successful, you’ll see:

Server running on http://localhost:5000

🧩 5️⃣ Frontend Setup

I also created the frontend using HTML, CSS, and JavaScript.
The frontend contains a registration form, customer list, and search functionality connected to the backend APIs.

To open it:

Go to the frontend folder

Open index.html in your browser

✅ You can now:

Add new customers

View all registered customers

Search customers by name, email, contact, or country

🧩 6️⃣ Test Database Connection (Optional)

I also included a testdb.js file to verify the SQL connection.
Run:

node testdb.js


If you see:

✅ Database connected successfully!


then everything is working properly.

🧩 7️⃣ Stop Server

When you finish your work, press:

Ctrl + C


to stop the Node.js server.