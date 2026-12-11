
import express from 'express';

// Import routes
import userRoutes from './routes/userRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';

// Initialize Express
const app = express();

// Middleware
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Event Ticketing API is running!'
    });
});

// Temporary database test route
app.get('/api/data', async (req, res) => {
    const { users, events, tickets } = await import('./config/database.js');

    res.json({
        users,
        events,
        tickets
    });
});

// User routes
app.use('/api/users', userRoutes);

// Event routes
app.use('/api/events', eventRoutes);

// Ticket routes
app.use('/api/tickets', ticketRoutes);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
