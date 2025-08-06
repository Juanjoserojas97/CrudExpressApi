type Student = {
  id: number;
  nombre: string;
  materia: string;
  calificacion: number;
};


export default class StudentService {
  private students: Student[] = [
    { id: 1, nombre: 'Ana', materia: "matematicas", calificacion: 5 },
    { id: 2, nombre: 'Carlos', materia: "matematicas", calificacion: 4 }
  ];

  async find(): Promise<Student[]> {
    return this.students;
  }

  async findOne(id: number): Promise<Student | undefined> {
    return this.students.find(s => s.id === id);
  }

  async create(data: Omit<Student, 'id'>): Promise<Student> {
    const newStudent: Student = {
      id: this.students.length + 1,
      ...data
    };
    this.students.push(newStudent);
    return newStudent;
  }

  async update(id: number, changes: Partial<Omit<Student, 'id'>>): Promise<Student | null> {
    const student = await this.findOne(id);
    if (!student) return null;
    Object.assign(student, changes);
    return student;
  }

  async delete(id: number): Promise<boolean> {
    const index = this.students.findIndex(s => s.id === id);
    if (index === -1) return false;
    this.students.splice(index, 1);
    return true;
  }
}


