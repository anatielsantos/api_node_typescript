import { Router, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

interface Note {
  id: string;
  title: string;
  content: string;
}

const notes: Note[] = [];
const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.json(notes);
});

router.get("/:id", (req: Request, res: Response) => {
  const note = notes.find(n => n.id === req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.json(note);
});

router.post("/", (req: Request, res: Response) => {
  const { title, content } = req.body;
  const newNote: Note = { id: uuidv4(), title, content };
  notes.push(newNote);
  res.status(201).json(newNote);
});

router.put("/:id", (req: Request, res: Response) => {
  const note = notes.find(n => n.id === req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });

  const { title, content } = req.body;
  note.title = title ?? note.title;
  note.content = content ?? note.content;
  res.json(note);
});

router.delete("/:id", (req: Request, res: Response) => {
  const index = notes.findIndex(n => n.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Note not found" });

  const deletedNote = notes.splice(index, 1);
  res.json(deletedNote[0]);
});

export default router;
