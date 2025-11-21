import express from "express";
import Note from "../models/Note.js";
import middleware from "../middleware/middleware.js";

const router = express.Router();

router.post("/add", middleware, async (req, res) => {
    try {
        const { title, description } = req.body;

        const newNote = new Note({
            title,
            description,
            userId: req.user.id
        });

        await newNote.save();

        return res.status(201).json({
            success: true,
            message: "Note Created successfully"
        });

    } catch (err) {
        console.error("Error in /add:", err.message);
        return res.status(500).json({
            success: false,
            message: "Error in adding Note",
            error: err.message
        });
    }
});
router.get("/",  middleware,async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.user.id }); 
        return res.status(200).json({
            success: true,
            notes
        });
    } catch (err) {
        console.error("Error in GET /:", err.message);
        return res.status(500).json({   
            success: false,
            message: "Error in fetching notes",
            error: err.message
        });
    }
});
router.put("/update/:id", middleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;

        
        const updatedNote = await Note.findOneAndUpdate(
            { _id: id, userId: req.user.id },
            { title, description },
            { new: true }
        );

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found or you are not authorized"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch (err) {
        console.error("Error in PUT /update/:id:", err.message);
        return res.status(500).json({
            success: false,
            message: "Error in updating note",
            error: err.message
        });
    }
});

router.delete("/delete/:id", middleware, async (req, res) => {
    try {
        const { id } = req.params;
        const deletedNote = await Note.findOneAndDelete({ _id: id, userId: req.user.id });

        if (!deletedNote) { 
            return res.status(404).json({
                success: false,
                message: "Note not found or you are not authorized"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Note deleted successfully"
        });
    } catch (err) {
        console.error("Error in DELETE /delete/:id:", err.message);
        return res.status(500).json({
            success: false,
            message: "Error in deleting note",
            error: err.message
        });
    }
});

export default router;