import { events } from '../config/database.js';

//Get all events
export const getAllEvents = (req, res) => {
    res.status(200).json(events);
};

//Get event by ID
export const getEventById = (req, res) => {
    const id = parseInt(req.params.id);

    const event = events.find(event => event.id === id);

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    res.status(200).json(event);
};

//Create a new event
export const createEvent = (req, res) => {
    const { title, venue, date, price, capacity } = req.body;

    // Check required fields
    if (!title || !venue || !date || price === undefined || capacity === undefined) {
        return res.status(400).json({
            message: 'All event fields are required'
        });
    }

    // Create event object
    const newEvent = {
        id: events.length > 0
            ? Math.max(...events.map(event => event.id)) + 1
            : 1,
        title,
        venue,
        date,
        price,
        capacity
    };

    // Add event to memory
    events.push(newEvent);

    res.status(201).json({
        message: 'Event created successfully',
        event: newEvent
    });
};

//Update event
export const updateEvent = (req, res) => {
    const id = parseInt(req.params.id);

    const event = events.find(event => event.id === id);

    // Check if event exists
    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    const { title, venue, date, price, capacity } = req.body;

    // Validate required fields
    if (!title || !venue || !date || price === undefined || capacity === undefined) {
        return res.status(400).json({
            message: 'All event fields are required'
        });
    }

    // Update event details
    event.title = title;
    event.venue = venue;
    event.date = date;
    event.price = price;
    event.capacity = capacity;

    res.status(200).json({
        message: 'Event updated successfully',
        event
    });
};

//Delete event
export const deleteEvent = (req, res) => {
    const id = parseInt(req.params.id);

    // Find event index
    const index = events.findIndex(event => event.id === id);

    // Check if event exists
    if (index === -1) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    // Remove event from memory
    events.splice(index, 1);

    res.status(200).json({
        message: 'Event deleted successfully'
    });
};