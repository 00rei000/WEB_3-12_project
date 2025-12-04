const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Lấy danh sách học sinh
router.get('/', studentController.getAllStudents);
// Thêm học sinh mới
router.post('/', studentController.createStudent);
// Cập nhật học sinh
router.put('/:id', studentController.updateStudent);
// Xóa học sinh
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
