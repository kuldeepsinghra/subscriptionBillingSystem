import { Request, Response } from "express";
import { validationResult } from "express-validator";
import UsageRecordModel from "../models/usageRecord";
import UserModel from "../models/user";
import SubscriptionModel from "../models/subscription";
import PlanModel from "../models/plan";
import { BillingSummary } from "../types";
export default class BillingController {
    static async recordUsage(req: Request, res: Response) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }
        try {
            const { userId, action, unitsConsumed } = req.body;
            const user = await UserModel.findById(userId);
            if (!user) {
                return res.status(400).json({
                    status: false, message: "user not found"
                })
            }
            const usageRecord = await UsageRecordModel.create(userId, action, unitsConsumed);
            return res.status(201).json({
                status: true,
                message: "usage recorded successfully",
                usageRecord
            })
        } catch (error) {
            return res.status(500).json({ status: false, message: "oops, something went worng" })
        }
    }

    //get user id current usage 
    static async getCurrentUsage(req: Request, res: Response) {
        const userId = parseInt(req.params.id);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }
        try {
            const user = await UserModel.findById(userId);
            if (!user) {
                return res.status(400).json({
                    status: false, message: "user not found"
                })
            }
            const subscription = await SubscriptionModel.findById(userId);
            if (!subscription) {
                return res.status(400).json({
                    status: false, message: "Active subscription not found"
                })
            }
            const plan = await PlanModel.findById(subscription.plan_id);
            if (!plan) {
                return res.status(400).json({
                    status: false, message: "plan for subscription not found"
                })
            }
            const currentUsage = await UsageRecordModel.getMonthlyUsage(userId);

            return res.status(201).json({
                status: true,
                message: "data fetch successfully",
                data: {
                    userId,
                    planName: plan.name,
                    monthlyQuota: plan.monthly_quota,
                    currentUsage,
                    remainingQuato: Math.max(0, plan.monthly_quota - currentUsage),
                    overageUnits: Math.max(0, currentUsage - plan.monthly_quota)
                }
            })
        } catch (error) {
            return res.status(500).json({ status: false, message: "oops, something went worng" })
        }
    }

    //get BillingSummary 
    static async getBillingSummary(req: Request, res: Response) {
        const userId = parseInt(req.params.id);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }
        try {
            const user = await UserModel.findById(userId);
            if (!user) {
                return res.status(400).json({
                    status: false, message: "user not found"
                })
            }
            const subscription = await SubscriptionModel.findById(userId);
            if (!subscription) {
                return res.status(400).json({
                    status: false, message: "Active subscription not found"
                })
            }
            const plan = await PlanModel.findById(subscription.plan_id);
            if (!plan) {
                return res.status(400).json({
                    status: false, message: "plan for subscription not found"
                })
            }
            const currentUsage = await UsageRecordModel.getMonthlyUsage(userId);
            const overageUnits = Math.max(0, currentUsage - plan.monthly_quota)
            const overageCost = overageUnits * plan.overage_price_per_unit;
            const totalcost = parseFloat(plan.price.toString()) + overageCost;

            const billingSummary: BillingSummary = {
                userId,
                planeName: plan.name,
                monthlyQuota: plan.monthly_quota,
                currentUsage,
                remainingQuota: Math.max(0, plan.monthly_quota - currentUsage),
                overageUnits,
                basePrice: parseFloat(plan.price.toString()),
                overageCost,
                totalcost
            }

            return res.status(201).json({
                status: true,
                message: "data fetch successfully",
                data: billingSummary
            })
        } catch (error) {
            return res.status(500).json({ status: false, message: "oops, something went worng" })
        }
    }
}
