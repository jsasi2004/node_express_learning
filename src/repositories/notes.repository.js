const db = require('./../data/notes')
const isNoteExist = async (title) => {
    const search = title.toLowerCase().trim();
    return db.notes.some(note => note.title.toLowerCase() === search);
}
const addTag = async (note, tag) => {
    const currentTags = note.tags || [];
    let tagset = new Set(currentTags);
    tagset.add(String(tag).trim());
    note.tags = Array.from(tagset);
    return note;
}
const removeTag = async (note, tag) => {
    const currentTags = note.tags || [];
    let tagset = new Set(currentTags);
    tagset.delete(String(tag).trim());
    if (tagset.size > 0) {
        note.tags = Array.from(tagset);
    } else {
        delete note.tags;
    }

    return note;
}

const addNote = async (title, content) => {
    const createdAt = new Date().toISOString();
    const note = {
        id:db.id,
        title: String(title).trim(),
        content: String(content).trim(),
        createdAt,
        updatedAt: createdAt
    };
    db.notes.push(note);
    db.id = db.id + 1;
    return note;
}
const allNotes = async () => {
    return db.notes;
}
const notesSort = async (sortBy, orderBy) => {
    const isAscending = String(orderBy).toLowerCase() === 'asc' ? 1 : -1;
    return db.notes.toSorted((itemA, itemB) => {
        let valA = itemA[sortBy];
        let valB = itemB[sortBy];

        if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
            const timeA = new Date(valA).getTime();
            const timeB = new Date(valB).getTime();
            return (timeA - timeB) * isAscending;
        }
        if (sortBy === 'title' || sortBy === 'content') {
            return valA.localeCompare(valB) * isAscending;
        }
        return (valA - valB) * isAscending;
    })
}
const noteById = async (id) => {
    return db.notes.find(note => note.id === Number(id));
}
const updateNoteAt = async (note, title, content) => {
    note.title = String(title).trim();
    note.content = String(content).trim();
    const updatedAt = new Date().toISOString();
    note.updatedAt = updatedAt;
    return note;
}
const deleteAt = async (id) => {
    const index = db.notes.findIndex(note => note.id === Number(id));
    let deleted;
    if (index !== -1) {
        [deleted] =db.notes.splice(index, 1);
    }
    return deleted;
}
const pin = async (note) => {
    note.isPinned = true;
    return note;
}
const exists = async (id) => {
    const numberId = Number(id);
    const exist = db.notes.some(note => note.id === numberId);
    return exist;
}
const unpin = async (note) => {
    note.isPinned = false;
    return note;
}
const searchByKeyword = async (keyword) => {
    let results =db.notes.filter(note => note.title.toLowerCase().includes(keyword.toLowerCase().trim()) || note.content.toLowerCase().includes(keyword.toLowerCase().trim()));
    return results;
}
const searchByTag = async (tag) => {
    let results =db.notes.filter(note => note.tags ? note.tags.some(t => t === String(tag)) : false);
    return results;
}
const findAllIsPinned = async () => {
    let results =db.notes.filter(note => note.isPinned === true);
    return results;
}
const pagination = async (page, limit) => {
    let results =db.notes.slice((Number(page) - 1) * Number(limit), Number(page) * Number(limit));
    return results;
}

module.exports = {
    isNoteExist, addTag,
    removeTag, addNote,
    allNotes, notesSort,
    noteById, updateNoteAt,
    deleteAt, pin,
    exists, unpin,
    searchByKeyword, searchByTag,
    findAllIsPinned, pagination
}