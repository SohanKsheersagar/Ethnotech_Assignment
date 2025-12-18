
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all equipment
router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM equipment ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error('Error fetching equipment:', err.message);
        res.status(500).json({ error: 'Failed to fetch equipment' });
    }
});

// GET single equipment by id
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db.query('SELECT * FROM equipment WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Equipment not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error fetching equipment:', err.message);
        res.status(500).json({ error: 'Failed to fetch equipment' });
    }
});

// POST - create new equipment
router.post('/', async (req, res) => {
    try {
        const { name, type, status, last_cleaned_date } = req.body;

        // Validation
        if (!name || !type || !status) {
            return res.status(400).json({ error: 'Name, type, and status are required' });
        }

        // Check valid type
        const validTypes = ['Machine', 'Vessel', 'Tank', 'Mixer'];
        if (!validTypes.includes(type)) {
            return res.status(400).json({ error: `Type must be one of: ${validTypes.join(', ')}` });
        }

        // Check valid status
        const validStatuses = ['Active', 'Inactive', 'Under Maintenance'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
        }

        // Check date is not in future
        if (last_cleaned_date) {
            // Parse the date string (YYYY-MM-DD format)
            const [year, month, day] = last_cleaned_date.split('-').map(Number);
            const selectedDate = new Date(year, month - 1, day); // month is 0-indexed

            const today = new Date();
            today.setHours(23, 59, 59, 999);

            if (selectedDate > today) {
                return res.status(400).json({ error: 'Last cleaned date cannot be in the future' });
            }
        }

        // Insert into database
        const result = await db.query(
            `INSERT INTO equipment (name, type, status, last_cleaned_date) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
            [name, type, status, last_cleaned_date || null]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error creating equipment:', err.message);
        res.status(500).json({ error: 'Failed to create equipment' });
    }
});

// PUT - update equipment
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, type, status, last_cleaned_date } = req.body;

        // Validation
        if (!name || !type || !status) {
            return res.status(400).json({ error: 'Name, type, and status are required' });
        }

        const validTypes = ['Machine', 'Vessel', 'Tank', 'Mixer'];
        if (!validTypes.includes(type)) {
            return res.status(400).json({ error: `Type must be one of: ${validTypes.join(', ')}` });
        }

        const validStatuses = ['Active', 'Inactive', 'Under Maintenance'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
        }

        // Check date is not in future
        if (last_cleaned_date) {
            // Parse the date string (YYYY-MM-DD format)
            const [year, month, day] = last_cleaned_date.split('-').map(Number);
            const selectedDate = new Date(year, month - 1, day); // month is 0-indexed

            const today = new Date();
            today.setHours(23, 59, 59, 999);

            if (selectedDate > today) {
                return res.status(400).json({ error: 'Last cleaned date cannot be in the future' });
            }
        }

        // Update in database
        const result = await db.query(
            `UPDATE equipment 
       SET name = $1, type = $2, status = $3, last_cleaned_date = $4, updated_at = CURRENT_TIMESTAMP
       WHERE id = $5 
       RETURNING *`,
            [name, type, status, last_cleaned_date || null, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Equipment not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error updating equipment:', err.message);
        res.status(500).json({ error: 'Failed to update equipment' });
    }
});

// DELETE equipment
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            'DELETE FROM equipment WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Equipment not found' });
        }

        res.json({ message: 'Equipment deleted successfully' });
    } catch (err) {
        console.error('Error deleting equipment:', err.message);
        res.status(500).json({ error: 'Failed to delete equipment' });
    }
});

module.exports = router;
