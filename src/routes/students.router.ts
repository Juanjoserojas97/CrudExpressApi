import { Router, Request, Response } from 'express';
import StudentService from '../services/students.services.js';

const router = Router();
const service = new StudentService();

// GET /students - lista completa
router.get('/', async (_req: Request, res: Response) => {
  const students = await service.find();
  res.json(students);
});

// GET /students/:id - uno solo
router.get('/:id', async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const student = await service.findOne(id);
  if (!student) return res.status(404).json({ message: 'Estudiante no encontrado' });
  res.json(student);
});

// POST /students - crear estudiante
router.post('/', async (req: Request, res: Response) => {
  const { nombre, materia, calificacion } = req.body;

  if (
    typeof calificacion !== 'number' ||
    calificacion < 0 ||
    calificacion > 5
  ) {
    return res.status(400).json({ message: 'La calificación debe estar entre 0 y 5' });
  }

  const newStudent = await service.create({ nombre, materia, calificacion });
  res.status(201).json(newStudent);
});

// PUT /students/:id - actualizar estudiante
router.put('/:id', async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const { nombre, materia, calificacion } = req.body;

  if (calificacion !== undefined) {
    if (typeof calificacion !== 'number' || calificacion < 0 || calificacion > 5) {
      return res.status(400).json({ message: 'La calificación debe estar entre 0 y 5' });
    }
  }

  const updated = await service.update(id, { nombre, materia, calificacion });

  if (!updated) return res.status(404).json({ message: 'Estudiante no encontrado' });

  res.json(updated);
});

// DELETE /students/:id - eliminar estudiante
router.delete('/:id', async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const deleted = await service.delete(id);

  if (!deleted) return res.status(404).json({ message: 'Estudiante no encontrado' });

  res.status(204).send();
});

export default router;
