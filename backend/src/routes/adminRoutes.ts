import { Router } from 'express';
import { assignTeacher, createTeacher, crudGrade, crudGroup, crudSubject, listTeachers, updateTeacher } from '../controllers/adminController.js';

const router = Router();

router.post('/teachers', createTeacher);
router.get('/teachers', listTeachers);
router.put('/teachers/:id', updateTeacher);

router.get('/grades', crudGrade.list);
router.post('/grades', crudGrade.create);
router.put('/grades/:id', crudGrade.update);
router.delete('/grades/:id', crudGrade.remove);

router.get('/subjects', crudSubject.list);
router.post('/subjects', crudSubject.create);
router.put('/subjects/:id', crudSubject.update);
router.delete('/subjects/:id', crudSubject.remove);

router.get('/groups', crudGroup.list);
router.post('/groups', crudGroup.create);
router.put('/groups/:id', crudGroup.update);
router.delete('/groups/:id', crudGroup.remove);

router.post('/assignments', assignTeacher);

export default router;
