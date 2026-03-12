// const express = require("express");

// const router = express.Router();

// const productController = require("../controllers/productController");

// router.post("/",productController.addProduct);

// router.get("/",productController.getProducts);

// router.get("/:id",productController.getProductById);

// router.put("/:id",productController.updateProduct);

// router.delete("/:id",productController.deleteProduct);

// router.get("/search",productController.searchProduct);

// router.get("/category",productController.categoryProduct);

// module.exports = router;
const express = require("express");
const router = express.Router();

router.get("/", (req,res)=>{
res.send("Product API working");
});

module.exports = router;