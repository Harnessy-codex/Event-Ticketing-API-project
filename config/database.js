
import fs from 'fs';

// Load JSON database
const database = JSON.parse(
    fs.readFileSync('./data/db.json', 'utf-8')
);

// Export tables
export let users = database.users;
export let events = database.events;
export let tickets = database.tickets;
