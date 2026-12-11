
import { tickets, users, events } from '../config/database.js';

//Get all tickets
export const getAllTickets = (req, res) => {
    res.status(200).json(tickets);
};

//Get ticket by ID
export const getTicketById = (req, res) => {
    const id = parseInt(req.params.id);

    const ticket = tickets.find(ticket => ticket.id === id);

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    res.status(200).json(ticket);
};

//Create a new ticket
export const createTicket = (req, res) => {
    const { userId, eventId, quantity, status } = req.body;

    // Check required fields
    if (!userId || !eventId || !quantity || !status) {
        return res.status(400).json({
            message: 'All ticket fields are required'
        });
    }

    // Check if user exists
    const user = users.find(user => user.id === userId);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    // Check if event exists
    const event = events.find(event => event.id === eventId);

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    // Create ticket
    const newTicket = {
        id: tickets.length > 0
            ? Math.max(...tickets.map(ticket => ticket.id)) + 1
            : 1,
        userId,
        eventId,
        quantity,
        status
    };

    tickets.push(newTicket);

    res.status(201).json({
        message: 'Ticket created successfully',
        ticket: newTicket
    });
};

//Update ticket
export const updateTicket = (req, res) => {
    const id = parseInt(req.params.id);

    const ticket = tickets.find(ticket => ticket.id === id);

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    const { userId, eventId, quantity, status } = req.body;

    if (!userId || !eventId || !quantity || !status) {
        return res.status(400).json({
            message: 'All ticket fields are required'
        });
    }

    // Check if user exists
    const user = users.find(user => user.id === userId);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    // Check if event exists
    const event = events.find(event => event.id === eventId);

    if (!event) {
        return res.status(404).json({
            message: 'Event not found'
        });
    }

    // Update ticket
    ticket.userId = userId;
    ticket.eventId = eventId;
    ticket.quantity = quantity;
    ticket.status = status;

    res.status(200).json({
        message: 'Ticket updated successfully',
        ticket
    });
};

//Delete ticket
export const deleteTicket = (req, res) => {
    const id = parseInt(req.params.id);

    const index = tickets.findIndex(ticket => ticket.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    tickets.splice(index, 1);

    res.status(200).json({
        message: 'Ticket deleted successfully'
    });
};
