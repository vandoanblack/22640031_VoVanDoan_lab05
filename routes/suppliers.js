const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

// Danh sách
router.get('/', supplierController.list);

// Form thêm
router.get('/create', supplierController.showCreate);
router.post('/create', supplierController.create);

// Form sửa
router.get('/:id/edit', supplierController.showEdit);
router.post('/:id/edit', supplierController.edit);

// Xóa
router.post('/:id/delete', supplierController.delete);

module.exports = router;