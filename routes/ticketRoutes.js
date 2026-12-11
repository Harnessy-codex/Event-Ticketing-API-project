
import express from 'express';

import {
    getAllTickets,
    getTicketById,
    createTicket,
    updateTicket,
    deleteTicket
} from '../controllers/ticketController.js';

const router = express.Router();

// GET all tickets
router.get('/', getAllTickets);

// GET ticket by ID
router.get('/:id', getTicketById);

// POST new ticket
router.post('/', createTicket);

// PUT update ticket
router.put('/:id', updateTicket);

// DELETE ticket
router.delete('/:id', deleteTicket);

export default router;
