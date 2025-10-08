const { type } = require('@testing-library/user-event/dist/type');
const { Schema } = require('mongoose');
const mongoose = require('mongoose');


const NotesSchema = new Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    title: {
        type: String,
        require: true
    },
    description: {
        type: String,
        require: true
    },
    tag: {
        type: String,
        default: "Genral"
    },
    Date: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('notes', NotesSchema);