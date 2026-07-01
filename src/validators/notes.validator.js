const ValidationError = require('../errors/ValidationError');
const validateCreateNote = (body) => {
    if (Object.keys(body).length === 0) {
        throw new ValidationError(
            "Request body is missing"
        );
    }
    if (!body.title?.trim()) {
        throw new ValidationError(
            "Title is required"
        );
    }
    if (!body.content?.trim()) {
        throw new ValidationError(
            "Content is required"
        );
    }
}
const validateGetAllNotes = ({sort, order, page, limit}) => {
    if ((sort?.trim() && !order?.trim()) || (!sort?.trim() && order?.trim())) {
        throw new ValidationError(
            "sort and order must be provided together"
        )
    }
    if ((page?.trim() && !limit?.trim()) || (!page?.trim() && limit?.trim())) {
        throw new ValidationError(
            "page and limit must be provided together"
        )
    }
    if (sort) {
        if (!['id', 'title', 'content', 'createdAt', 'updatedAt'].includes(sort)) {
            throw new ValidationError(
                `type ${sort} is invalid sort`
            )
        }
        if (!['asc', 'desc'].includes(order)) {
            throw new ValidationError(
                `type ${order} is invalid order`
            )
        }
    }
    if (page) {
        if (!Number.isInteger(Number(page)) || !Number.isInteger(Number(limit))) {
            throw new ValidationError(
                "Page and limit must be numbers"
            )
        }
        if (Number(page) <= 0 || Number(limit) <= 0) {
            throw new ValidationError(
                "Page and limit must be greater than 0"
            )
        }
    }
}
const validateId = (id) => {
    const parsed = Number(id);

    if (!Number.isInteger(parsed) || parsed<=0) {
        throw new ValidationError(
            "Invalid id"
        )
    }
}
const validateTag = (tag)=>{
    if(!tag?.trim()){
        throw new ValidationError(
            "Tag required"
        )
    }
}
const validateSearch = (keyword,tag)=>{
    if(!keyword?.trim() && !tag?.trim()){
        throw new ValidationError(
            "Keyword or Tag must be needed"
        )
    }
    if(keyword?.trim() && tag?.trim()){
        throw new ValidationError(
            "Provide either keyword or tag, not both."
        )
    }
}
module.exports = { validateCreateNote, validateGetAllNotes, validateId, validateSearch, validateTag };