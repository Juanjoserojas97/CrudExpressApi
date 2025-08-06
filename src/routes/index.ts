import { Express, Router } from 'express';
import studentsRouter from './students.router.js';

export default function routerApi(app: Express) {
  const router = Router();
  app.use('/api/v1', router);
  router.use('/students', studentsRouter);
}
