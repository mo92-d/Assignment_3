//=======================================================
//=================== (Assignment_3) ====================
//=======================================================

//=======================================================
//================= Part1: Core Modules =================
//=======================================================
// Q_1

// const fs = require('node:fs');
// const path = require('node:path');
// const filePath = path.resolve("./big.txt");
// const readStream = fs.createReadStream(filePath, { encoding: "utf-8", highWaterMark: 2000 });

// readStream.on('data', (chunk) => {
//     console.log('==============================');
//     console.log({ chunk });
//     console.log('==============================');
// })
// readStream.on('end', () => {
//     console.log('Finished reading file.');
//     readStream.close();
// })

//=======================================================
// Q_2

// const fs = require('node:fs');
// const path = require('node:path');

// const bigFilepath = path.resolve('./big.txt');
// const sourceFilePath = path.resolve('./source.txt');

// const readStream = fs.createReadStream(filepath,{encoding:'utf-8',highWaterMark:8});
// const writeStream = fs.createWriteStream(sourceFilePath,{encoding:"utf-8"})

// readStream.on('data',(chunk)=>{
//     writeStream.write(chunk);
// })

// readStream.on('data', (chunk) => {
//   writeStream.write(chunk);
// });

// readStream.on('end', () => {
//   console.log('Copy finished!');
//   writeStream.end();
// });

// readStream.on('error', (error) =>{
//     console.error(error)
// });
// writeStream.on('error', (error) =>{
//     console.error(error)
// });

//=======================================================
// Q_3

// const fs = require('node:fs');
// const path = require('node:path');
// const zlib = require('node:zlib');

// const dataPath = path.resolve('./data.txt');

// const dataZlibPath = path.resolve('./data.txt.gz');

// const readStream = fs.createReadStream(dataPath);
// const gzipStream = zlib.createGzip();
// const writeStream = fs.createWriteStream(dataZlibPath);

// readStream.pipe(gzipStream).pipe(writeStream);

// readStream.on('error', (err) => {
//     console.error('Read Error:', err)
// });
// writeStream.on('error', (err) => {
//     console.error('Write Error:', err)
// });

//=======================================================
// Q_3

// const http = require('node:http');
// const fs = require('node:fs');
// const path = require('node:path');

// const filePath = path.resolve('./users.json');

// const server = http.createServer((req, res) => {
//   if (req.url === '/user' && req.method === 'POST') {

//     let body = '';

//     req.on('data', (chunk) => {
//       body += chunk;
//     });

//     req.on('end', () => {
//       const newUser = JSON.parse(body);

//       fs.readFile(filePath, 'utf-8', (err, data) => {
//         if (err) {
//           res.writeHead(500);
//           return res.end('Error reading user file');
//         }

//         let users = JSON.parse(data);

//         const exists = users.find((user) => user.email === newUser.email);

//         if (exists) {
//           res.writeHead(400, { 'Content-Type': 'application/json' });
//           return res.end(JSON.stringify({ message: 'Email already exists' }));
//         }

//         users.push(newUser);

//         fs.writeFile(filePath, JSON.stringify(users), (err) => {
//           if (err) {
//             res.writeHead(500);
//             return res.end('Error writing user file');
//           }

//           res.writeHead(201, { 'Content-Type': 'application/json' });
//           res.end(JSON.stringify({ message: 'User added successfully' }));
//         });
//       });
//     });
//   } else {
//     res.writeHead(404);
//     res.end('Not Found');
//   }
// });

// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

//=======================================================
//      Part2: Simple CRUD Operations Using HTTP
//=======================================================

// const http = require('node:http');
// const fs = require('node:fs');
// const path = require('node:path');

// const port = 3000;
// const filePath = path.join(__dirname, 'users.json');

// function readUsers() {
//     const data = fs.readFileSync(filePath, 'utf-8');
//     return JSON.parse(data);
// }

// function writeUsers(users) {
//     fs.writeFileSync(filePath, JSON.stringify(users));
// }

// const server = http.createServer((req, res) => {
//     const urlParts = req.url.split('/').filter(Boolean);
//     const method = req.method;

//     //========================================
//     // ====(Q_1) Add USER - POST /user=====
//     //========================================
//     if (req.url === '/user' && method === 'POST') {
//         let body = '';
//         req.on('data', chunk => (body += chunk));
//         req.on('end', () => {
//             const newUser = JSON.parse(body);
//             const { email } = newUser;
//             const users = readUsers();

//             if (users.find(u => u.email === email)) {
//                 res.writeHead(409, { 'Content-Type': 'application/json' });
//                 return res.end(JSON.stringify({ message: 'Email Exist' }));
//             }

//             newUser.id = Date.now();
//             users.push(newUser);
//             writeUsers(users);

//             res.writeHead(201, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'User added successfully', user: newUser }));
//         });
//         return;
//     }

//     //========================================
//     //===(Q_2) UPDATE USER - PATCH /user/id===
//     //========================================
//     if (urlParts[0] === 'user' && urlParts[1] && method === 'PATCH') {
//         const userId = parseInt(urlParts[1]);
//         let body = '';
//         req.on('data', chunk => (body += chunk));
//         req.on('end', () => {
//             const updates = JSON.parse(body);
//             const users = readUsers();
//             const userIndex = users.findIndex(u => u.id === userId);

//             if (userIndex === -1) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 return res.end(JSON.stringify({ message: 'User not found' }));
//             }

//             users[userIndex] = { ...users[userIndex], ...updates };
//             writeUsers(users);

//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'User updated', user: users[userIndex] }));
//         });
//         return;
//     }

//     //=========================================
//     //===(Q_3) DELETE USER - DELETE /user/id===
//     //=========================================
//     if (urlParts[0] === 'user' && urlParts[1] && method === 'DELETE') {
//         const userId = parseInt(urlParts[1]);
//         let users = readUsers();
//         const userIndex = users.findIndex(u => u.id === userId);

//         if (userIndex === -1) {
//             res.writeHead(404, { 'Content-Type': 'application/json' });
//             return res.end(JSON.stringify({ message: 'User not found' }));
//         }

//         const deletedUser = users.splice(userIndex, 1)[0];
//         writeUsers(users);

//         res.writeHead(200, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify({ message: 'User deleted', user: deletedUser }));
//         return;
//     }

//     //=========================================
//     //=====(Q_4) GET ALL USERS - GET /user=====
//     //=========================================
//     if (req.url === '/user' && method === 'GET') {
//         const users = readUsers();
//         res.writeHead(200, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify(users));
//         return;
//     }
//     //=========================================
//     //===(Q_5) GET USER BY ID - GET /user/id===
//     //=========================================
//     if (urlParts[0] === 'user' && urlParts[1] && method === 'GET') {
//         const userId = parseInt(urlParts[1]);
//         const users = readUsers();
//         const user = users.find(u => u.id === userId);

//         if (!user) {
//             res.writeHead(404, { 'Content-Type': 'application/json' });
//             return res.end(JSON.stringify({ message: 'User not found' }));
//         }

//         res.writeHead(200, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify(user));
//         return;
//     }

//     res.writeHead(404, { 'Content-Type': 'text/plain' });
//     res.end('Route not found');
// });


// server.listen(port, () => {
//     console.log(`Server running on port ${port}`);
// });



//=======================================================
//================ Part3: Node Internals ================
//=======================================================
// Q_1

//= The Node.js Event Loop is a mechanism that allows Node.js to execute asynchronous code

//= It manages callbacks from the Event Queue and executes them after the Call Stack is empty

//= Enables Node to handle thousands of requests without blocking, even though it is single-threaded

//=======================================================
// Q_2

//= Libuv is a C/C++ library used by Node.js to manage asynchronous I/O operations

//= Its roles

//= Manage the Event Loop

//= Handle I/O operations like files, network, and DNS

//= Execute long-running operations using a Thread Pool

//=======================================================
// Q_3

//= Node.js has a single JavaScript thread for executing code

//= Long-running operations (I/O) are sent to Libuv/Thread Pool

//= Once finished, the callback is placed in the Event Queue → Event Loop executes it in the Call Stack

//=======================================================
// Q_4

//= Call Stack ===>	Executes synchronous JavaScript code directly
//= Event Queue ===>	Holds callbacks ready to run after the Call Stack is empty
//= Event Loop ===>	Monitors the Call Stack and Event Queue → pushes ready callbacks to the Call Stack

//=======================================================
// Q_5

//= Thread Pool ===> A set of threads that handle long-running operations (I/O, crypto, DNS) without blocking the main JS thread

//= Default size ===> 4 threads

//= Can change the size using the environment variable
//=======================================================
// Q_6
//= Blocking Code ===> Stops the thread until the operation completes
//= Non-Blocking Code ===> Long operations are sent to Thread Pool/Libuv, Node can execute other code simultaneously
//=======================================================
// Q_7