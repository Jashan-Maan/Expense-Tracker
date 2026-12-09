import mongoose, { Schema } from "mongoose";

const expenseSchema = Schema(
  {
    title: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: ["Food", "Travel", "Bills", "Others"],
    },
  },
  { timestamps: true },
);

export const Expense = mongoose.model("Expense", expenseSchema);
