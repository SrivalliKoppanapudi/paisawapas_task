const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');
const { upload } = require('../middleware/upload'); 
const {validateProduct}=require('../validators/productValidator');


// list 
router.get('/', controller.getProducts);
router.get('/:id', controller.getProduct);

// create 
router.post('/', upload.single('image'),validateProduct, controller.createProduct);

// update
router.put('/:id', upload.single('image'), validateProduct, controller.updateProduct);

router.delete('/:id', controller.deleteProduct);

module.exports = router;
