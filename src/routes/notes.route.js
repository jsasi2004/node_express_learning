const express = require('express');
const router = express.Router();

const notesController = require('../controllers/notes.controller');

/**
 * @openapi
 * components:
 *   schemas:
 *     Note:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "6862b2d4a0d95f3b7d89f8a1"
 *         title:
 *           type: string
 *           example: "Meeting Notes"
 *         content:
 *           type: string
 *           example: "Discuss project timeline."
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2026-06-27T10:30:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2026-06-27T11:15:00.000Z"
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           example:
 *             - work
 *             - meeting
 *       required:
 *         - id
 *         - title
 *         - content
 *         - createdAt
 *         - updatedAt
 */

/**
 * @openapi
 * /notes:
 *   post:
 *     summary: Create a new note
 *     description: Creates a new note if the title is unique.
 *     tags:
 *       - Notes
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 example: Meeting Notes
 *               content:
 *                 type: string
 *                 example: Discuss project milestones and deadlines.
 *     responses:
 *       201:
 *         description: Note created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: 665c4a8b9f2c1d4a12345678
 *                 title:
 *                   type: string
 *                   example: Meeting Notes
 *                 content:
 *                   type: string
 *                   example: Discuss project milestones and deadlines.
 *       400:
 *         description: Validation error or duplicate title.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Note already exist with same title
 *       500:
 *         description: Internal server error.
 */
router.post('/', notesController.postNotes);
/**
 * @openapi
 * /notes:
 *   get:
 *     summary: Get all notes
 *     description: |
 *       Returns notes with optional sorting or pagination.
 *
 *       - No query parameters → Returns all notes.
 *       - `sort` + `order` → Returns sorted notes.
 *       - `page` + `limit` → Returns paginated notes.
 *
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [id, title, content, createdAt, updatedAt]
 *         description: Field to sort by.
 *
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Sorting order.
 *
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Page number for pagination.
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Number of records per page.
 *
 *     responses:
 *       200:
 *         description: Notes retrieved successfully.
 *         content:
 *           application/json:
 *             examples:
 *               All Notes:
 *                 summary: Get all notes
 *                 value:
 *                   count: 2
 *                   data:
 *                     - id: 1
 *                       title: First Note
 *                       content: Sample content
 *                       createdAt: "2025-01-01T10:00:00.000Z"
 *                       updatedAt: "2025-01-01T10:00:00.000Z"
 *                     - id: 2
 *                       title: Second Note
 *                       content: Another note
 *                       createdAt: "2025-01-02T10:00:00.000Z"
 *                       updatedAt: "2025-01-02T10:00:00.000Z"
 *
 *               Sorted Notes:
 *                 summary: Get sorted notes
 *                 value:
 *                   count: 2
 *                   data:
 *                     - id: 2
 *                       title: Second Note
 *                       content: Another note
 *                       createdAt: "2025-01-02T10:00:00.000Z"
 *                       updatedAt: "2025-01-02T10:00:00.000Z"
 *                     - id: 1
 *                       title: First Note
 *                       content: Sample content
 *                       createdAt: "2025-01-01T10:00:00.000Z"
 *                       updatedAt: "2025-01-01T10:00:00.000Z"
 *
 *               Paginated Notes:
 *                 summary: Get paginated notes
 *                 value:
 *                   count: 10
 *                   results:
 *                     - id: 1
 *                       title: First Note
 *                       content: Sample content
 *                       createdAt: "2025-01-01T10:00:00.000Z"
 *                       updatedAt: "2025-01-01T10:00:00.000Z"
 *                     - id: 2
 *                       title: Second Note
 *                       content: Another note
 *                       createdAt: "2025-01-02T10:00:00.000Z"
 *                       updatedAt: "2025-01-02T10:00:00.000Z"
 *
 *       400:
 *         description: Invalid sort or order parameter.
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Incorrect sort and order
 */
router.get('/', notesController.getAllNotes);
/**
 * @openapi
 * /notes/search:
 *   get:
 *     summary: Search notes
 *     description: Search notes by keyword or tag. Provide either the `keyword` or `tag` query parameter.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *         required: false
 *         description: Keyword to search in note titles or content.
 *         example: meeting
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *         required: false
 *         description: Tag to filter notes.
 *         example: work
 *     responses:
 *       200:
 *         description: Search completed successfully.
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - type: object
 *                   properties:
 *                     count:
 *                       type: integer
 *                       example: 2
 *                     results:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Note'
 *                 - type: object
 *                   properties:
 *                     success:
 *                       type: boolean
 *                       example: true
 *                     data:
 *                       type: object
 *                       properties:
 *                         count:
 *                           type: integer
 *                           example: 2
 *                         results:
 *                           type: array
 *                           items:
 *                             $ref: '#/components/schemas/Note'
 *       400:
 *         description: Invalid request. Neither keyword nor tag was provided.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Either keyword or tag is required.
 *       500:
 *         description: Internal server error.
 */
router.get('/search', notesController.searching);
/**
 * @openapi
 * /notes/pinned:
 *   get:
 *     summary: Get all pinned notes
 *     description: Retrieves all notes that have been marked as pinned.
 *     tags:
 *       - Notes
 *     responses:
 *       200:
 *         description: Pinned notes retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   example: 3
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Note'
 *       500:
 *         description: Internal server error.
 */
router.get('/pinned', notesController.searching);
/**
 * @openapi
 * /notes/{id}:
 *   get:
 *     summary: Get a note by ID
 *     description: Retrieves a single note using its unique ID.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note.
 *         schema:
 *           type: string
 *           example: 665c4a8b9f2c1d4a12345678
 *     responses:
 *       200:
 *         description: Note retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Note Not found
 *       500:
 *         description: Internal server error.
 */
router.get('/:id', notesController.getNoteById);
/**
 * @openapi
 * /notes/{id}:
 *   put:
 *     summary: Update a note
 *     description: Updates the title and/or content of an existing note.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note to update.
 *         schema:
 *           type: string
 *           example: 665c4a8b9f2c1d4a12345678
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Meeting Notes
 *               content:
 *                 type: string
 *                 example: Updated project milestones and deadlines.
 *     responses:
 *       200:
 *         description: Note updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Update failed. Entity doesn't exist
 *       400:
 *         description: No fields provided for update.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Update fields required
 *       500:
 *         description: Internal server error.
 */
router.put('/:id', notesController.updateNoteAtId);
/**
 * @openapi
 * /notes/{id}:
 *   delete:
 *     summary: Delete a note
 *     description: Deletes a note by its unique ID.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note to delete.
 *         schema:
 *           type: string
 *           example: 665c4a8b9f2c1d4a12345678
 *     responses:
 *       200:
 *         description: Note deleted successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Delete Successful
 *                 deleted:
 *                   $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: delete failed. Entity doesn't exist
 *       500:
 *         description: Internal server error.
 */
router.delete('/:id', notesController.deleteNoteAt);
/**
 * @openapi
 * /notes/{id}/pin:
 *   patch:
 *     summary: Pin a note
 *     description: Marks a note as pinned.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note to pin.
 *         schema:
 *           type: string
 *           example: 665c4a8b9f2c1d4a12345678
 *     responses:
 *       200:
 *         description: Note pinned successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Pin Successful
 *                 note:
 *                   $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Pin failed. Entity doesn't exist
 *       500:
 *         description: Internal server error.
 */
router.patch('/:id/pin', notesController.pinNote);
/**
 * @openapi
 * /notes/{id}/unpin:
 *   patch:
 *     summary: Unpin a note
 *     description: Removes the pinned status from a note.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note to unpin.
 *         schema:
 *           type: string
 *           example: 665c4a8b9f2c1d4a12345678
 *     responses:
 *       200:
 *         description: Note unpinned successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: UnPin Successful
 *                 note:
 *                   $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: UnPin failed. Entity doesn't exist
 *       500:
 *         description: Internal server error.
 */
router.patch('/:id/unpin', notesController.unpinNote);
/**
 * @openapi
 * /notes/{id}/addTag:
 *   patch:
 *     summary: Add a tag to a note
 *     description: Adds a tag to the specified note.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note.
 *         schema:
 *           type: string
 *           example: 665c4a8b9f2c1d4a12345678
 *       - in: query
 *         name: tag
 *         required: true
 *         description: Tag to add to the note.
 *         schema:
 *           type: string
 *           example: work
 *     responses:
 *       200:
 *         description: Tag added successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 updatedNote:
 *                   $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Update failed
 *       500:
 *         description: Internal server error.
 */
router.patch('/:id/addTag', notesController.addTag);
/**
 * @openapi
 * /notes/{id}/deleteTag:
 *   patch:
 *     summary: Remove a tag from a note
 *     description: Removes the specified tag from a note.
 *     tags:
 *       - Notes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Unique ID of the note.
 *         schema:
 *           type: string
 *           example: 665c4a8b9f2c1d4a12345678
 *       - in: query
 *         name: tag
 *         required: true
 *         description: Tag to remove from the note.
 *         schema:
 *           type: string
 *           example: work
 *     responses:
 *       200:
 *         description: Tag removed successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 updatedNote:
 *                   $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Update failed
 *       500:
 *         description: Internal server error.
 */
router.patch('/:id/deleteTag', notesController.deleteTagById);

module.exports = router;