const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const authCtrl = require('../controllers/authController');
const taskCtrl = require('../controllers/taskController');

// AUTH ROUTES
router.post('/register', authCtrl.register);
router.post('/login', authCtrl.login);

// TASK & CLOUD ROUTES
router.post('/tasks/add', upload.single('file'), taskCtrl.createTask);
router.get('/tasks/my-tasks/:userId', taskCtrl.getUserTasks);
router.get('/admin/stats', taskCtrl.getAdminStats);

// Add this line
router.get('/admin/users', taskCtrl.getAllUsers);

// DELETE ROUTE (NEWLY ADDED)
router.delete('/tasks/:id', taskCtrl.deleteTask);

module.exports = router;