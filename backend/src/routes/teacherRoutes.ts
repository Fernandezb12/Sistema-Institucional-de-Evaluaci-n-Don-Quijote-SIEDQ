import { Router } from 'express';
import { createTest, getTestResults, groupSummary, listAssignments, saveAnswerKeys, saveStudentResponses } from '../controllers/teacherController.js';

const router = Router();

router.get('/assignments', listAssignments);
router.post('/tests', createTest);
router.post('/tests/answer-keys', saveAnswerKeys);
router.post('/tests/responses', saveStudentResponses);
router.get('/tests/results', getTestResults);
router.get('/tests/summary', groupSummary);

export default router;
