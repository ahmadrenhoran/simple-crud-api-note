import { Prisma } from "@prisma/client/extension";
import { pool, prisma } from "../config/db.js";
import { getNoteByIdModel } from "../models/note.model.js";
import { getPrismaClient } from "@prisma/client/runtime/client";

export const createNote = async (req, res) => {
  try {
    const { name, description } = req.body;
    const query = 'INSERT INTO notes (name, description) VALUES ($1, $2) RETURNING *';
    const result = await pool.query(query, [name, description]);
      
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const query = 'SELECT * FROM notes';
    const result = await pool.query(query);
      
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await getNoteByIdModel(id)
      
    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name && !description) {
      return res.status(400).json({ error: "Kirim minimal satu field (name/description) untuk diupdate." });
    }

    const updatedNote = await prisma.notes.update({
      where: {
        id: parseInt(id),
      },
      data: {
        name: name,
        description: description,
      },
    });

    res.status(200).json({
      message: "Note berhasil diperbarui!",
      data: updatedNote
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: "Note tidak ditemukan." });
    }
    
    console.error("Update Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};