import jsonServer from 'json-server';
import jwt from 'jsonwebtoken';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

const SECRET_KEY = 'your-secret-key';

// Set default middlewares (logger, static, cors and no-cache)
server.use(middlewares);
server.use(jsonServer.bodyParser);

// Create a token
function createToken(payload) {
    return jwt.sign(payload, SECRET_KEY, { expiresIn: '24h' });
}

// Verify token
function verifyToken(token) {
    return jwt.verify(token, SECRET_KEY);
}

// Check if the username or email already exists
function isAuthenticated({ username, email }, users) {
    return users.find(user => user.username === username || user.email === email);
}

// Handle signup
server.post('/api/auth/signup', (req, res) => {
    const { username, email, password, userType } = req.body;

    if (!username || !email || !password || !userType) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const db = router.db;
    const users = db.get('users').value() || [];

    if (isAuthenticated({ username, email }, users)) {
        return res.status(400).json({ message: 'Username or email already exists' });
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        userType,
        password // In a real app, this should be hashed
    };

    db.get('users').push(newUser).write();

    const token = createToken({ username, userType });
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({ user: userWithoutPassword, token });
});

// Handle login
server.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const users = router.db.get('users').value() || [];
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = createToken({ username: user.username, userType: user.userType });
    const { password: _, ...userWithoutPassword } = user;

    res.json({ user: userWithoutPassword, token });
});

// Protect other routes
server.use((req, res, next) => {
    if (req.path.startsWith('/api/') && !req.path.startsWith('/api/auth/')) {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: 'Authorization header required' });
        }

        const token = authHeader.split(' ')[1];
        try {
            const user = verifyToken(token);
            req.user = user;
            next();
        } catch (err) {
            res.status(401).json({ message: 'Invalid token' });
        }
    } else {
        next();
    }
});

// Use default router
server.use(router);

// Create default db.json if it doesn't exist
if (!fs.existsSync('db.json')) {
    fs.writeFileSync('db.json', JSON.stringify({ users: [] }));
}

server.listen(5000, () => {
    console.log('Mock API Server is running on http://localhost:5000');
});