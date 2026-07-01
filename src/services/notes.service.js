const notesRepository = require('../repositories/notes.repository');
const notesValidator = require('../validators/notes.validator');
const ConflictError = require('../errors/ConflictError');
const NotFoundError = require('../errors/NotFoundError');
const createNote = async (body) => {
    notesValidator.validateCreateNote(body);
    const exists = await notesRepository.isNoteExist(body.title);
    if (exists) {
        throw new ConflictError(
            "Note already exists with same title"
        );
    }
    return await notesRepository.addNote(body.title, body.content);
}
const getAllNotes = async (query) => {

    notesValidator.validateGetAllNotes(query);
    if (query.sort) {
        return await notesRepository.notesSort(query.sort, query.order);
    }
    if (query.page) {
        return await notesRepository.pagination(query.page, query.limit);
    }
    return await notesRepository.allNotes();
}
const findNoteById = async (params) => {
    notesValidator.validateId(params.id);
    const note = await notesRepository.noteById(params.id);
    if (!note) {
        throw new NotFoundError(
            "Note not found"
        )
    }
    return note;

}
const updateNoteAtId = async (params, body) => {
    notesValidator.validateId(params.id);
    notesValidator.validateCreateNote(body);
    const note = await notesRepository.noteById(params.id);
    if (!note) {
        throw new NotFoundError(
            "Note not found"
        )
    }
    const updated = await notesRepository.updateNoteAt(note, body.title, body.content);
    return updated;
}

const deleteNoteAt = async (id) => {
    notesValidator.validateId(id);
    if (!await notesRepository.exists(id)) {
        throw new NotFoundError(
            "Not not found"
        )
    }
    await notesRepository.deleteAt(id);
    return id;
}
const pinNote = async (params) => {
    notesValidator.validateId(params.id);
    let note = await notesRepository.noteById(params.id);
    if (!note) {
        throw new NotFoundError(
            "Not not found"
        )
    }
    note = await notesRepository.pin(note);
    return note;
}
const unpinNote = async (params) => {
    notesValidator.validateId(params.id);
    let note = await notesRepository.noteById(params.id);
    if (!note) {
        throw new NotFoundError(
            "Not not found"
        )
    }
    note = await notesRepository.unpin(note);
    return note;
}
const searchByKeywordOrTag = async (query) => {
    notesValidator.validateSearch(query.keyword, query.tag);
    if (query.keyword?.trim()) {
        return await notesRepository.searchByKeyword(query.keyword);
    }
    if (query.tag?.trim()) {
        return await notesRepository.searchByTag(query.tag);
    }
}
const findAllIsPinned = async () => {
    const data = await notesRepository.findAllIsPinned();
    return data;
}
const addTag = async (query, params) => {
    notesValidator.validateTag(query.tag);
    let note = await findNoteById(params);
    note = await notesRepository.addTag(note, query.tag);
    return note;
}
const deleteTag = async (query, params) => {
    notesValidator.validateTag(query.tag);
    let note = await findNoteById(params);
    note = await notesRepository.removeTag(note, query.tag);
    return note;
}
module.exports = {
    createNote, getAllNotes,
    findNoteById, updateNoteAtId,
    deleteNoteAt, pinNote,
    unpinNote, searchByKeywordOrTag,
    findAllIsPinned, addTag,
    deleteTag
};