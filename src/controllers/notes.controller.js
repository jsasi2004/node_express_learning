const notesService = require('../services/notes.service')
const postNotes = async (req, res, next) => {
    try {
        const note = await notesService.createNote(req.body);
        return res.status(201).json({ success: true, data: note });
    } catch (err) {
        next(err);
    }
}
const getAllNotes = async (req, res, next) => {
    try {
        const data = await notesService.getAllNotes(req.query);
        return res.status(200).json({
            success: true,
            count: data.length,
            data
        })
    } catch (err) {
        next(err);
    }
}
const getNoteById = async (req, res, next) => {
    try {
        const data = await notesService.findNoteById(req.params);
        return res.status(200).json({ success: true, data });
    } catch (err) {
        next(err);
    }
}

const updateNoteAtId = async (req, res, next) => {
    try {
        const note = await notesService.updateNoteAtId(req.params, req.body);
        return res.status(200).json({ success: true, note });
    } catch (err) {
        next(err);
    }
}
const deleteNoteAt = async (req, res, next) => {
    try {
        const id = await notesService.deleteNoteAt(req.params.id);
        return res.status(200).json({ success: true, id });
    } catch (err) {
        next(err);
    }
}
const pinNote = async (req, res, next) => {
    try {
        const note = await notesService.pinNote(req.params);
        return res.status(200).json({ success: true, note });
    } catch (err) {
        next(err);
    }
}
const unpinNote = async (req, res, next) => {
    try {
        const note = await notesService.unpinNote(req.params);
        return res.status(200).json({ success: true, note });
    } catch (err) {
        next(err);
    }
}
const searching = async (req, res, next) => {
    try {
        const data = await notesService.searchByKeywordOrTag(req.query);
        return res.status(200).json({ success: true, data });
    } catch (err) {
        next(err);
    }
}
const pinnedNotes = async (req, res, next) => {
    try {
        const data = await notesService.findAllIsPinned();
        return res.status(200).json({ success: true, count: data.length, data });
    } catch (err) {
        next(err);
    }
}
const addTag = async (req, res, next) => {
    try {
        const note = await notesService.addTag(req.query, req.params);
        return res.status(200).json({ success: true, note });
    } catch (err) {
        next(err);
    }
}
const deleteTagById = async (req, res, next) => {
    try {
        const note = await notesService.deleteTag(req.query, req.params);
        return res.status(200).json({ success: true, note });
    } catch (err) {
        next(err);
    }
}
module.exports = {
    postNotes, getAllNotes,
    getNoteById, updateNoteAtId,
    deleteNoteAt, pinNote,
    unpinNote, searching,
    pinnedNotes, addTag,
    deleteTagById
};