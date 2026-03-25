import express from "express";
import customerController from "../controllers/customerController";

const router = express.Router();

router.get('/:id',customerController.getCustomers);

router.get('/',customerController.getCustomers)

router.post('/',customerController.postCustomers);

router.patch('/:id',customerController.patchCustomers);

router.delete('/:id',customerController.deleteCustomers);

export default router;