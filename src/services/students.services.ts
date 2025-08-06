import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default class StudentService {
  async find() {
    return await prisma.student.findMany();
  }

  async findOne(id: number) {
    return await prisma.student.findUnique({ where: { id } });
  }

  async create(data: { nombre: string; materia: string; calificacion: number }) {
    return await prisma.student.create({ data });
  }

  async update(id: number, changes: Partial<{ nombre: string; materia: string; calificacion: number }>) {
    try {
      return await prisma.student.update({
        where: { id },
        data: changes
      });
    } catch {
      return null;
    }
  }

  async delete(id: number) {
    try {
      await prisma.student.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }
}
