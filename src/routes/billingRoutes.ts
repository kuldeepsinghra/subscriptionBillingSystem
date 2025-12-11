import { Router } from "express";
import { body } from "express-validator";
import BillingController from "../controllers/billingController";
const router = Router();

router.post('/usage', BillingController.recordUsage);
router.get('/currentUsageBuUserId', BillingController.getCurrentUsage);
router.get('userBillingSummaryById', BillingController.getBillingSummary);


export default router;