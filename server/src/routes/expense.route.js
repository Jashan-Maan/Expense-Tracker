import { Router } from "express";
import {
  createExpense,
  getExpenses,
  getExpenseById,
  deleteExpenseById,
  summaryOfExpenses,
} from "../controllers/expense.controller.js";

const router = Router();

router.route("/").post(createExpense).get(getExpenses);

router.route("/summary").get(summaryOfExpenses);

router.route("/:id").get(getExpenseById).delete(deleteExpenseById);


export default router;
