import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CATEGORIES = ["Food", "Travel", "Bills", "Others"];

const ExpenseForm = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (!trimmedTitle) {
      setError("Please enter an expense title.");
      return;
    }

    if (amount === "" || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError("Please enter an amount greater than 0.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:5000/api/v1/expenses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: trimmedTitle,
          amount: numericAmount,
          category,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to add expense.");
        return;
      }

      setTitle("");
      setAmount("");
      setCategory("Food");
      navigate("/");
    } catch (err) {
      console.error("Error creating expense:", err);
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-neutral-800 min-h-screen w-full text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md bg-neutral-700/60 p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-semibold text-center">
          Enter Your Expenses to Track
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
          {error && (
            <p className="bg-red-500/20 border border-red-500 text-red-200 text-sm rounded px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="title"
              className="text-sm font-medium text-neutral-200"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Groceries"
              className="w-full bg-neutral-600 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="amount"
              className="text-sm font-medium text-neutral-200"
            >
              Amount
            </label>
            <input
              id="amount"
              name="amount"
              type="number"
              placeholder="0.00"
              min={0}
              step="0.01"
              className="w-full bg-neutral-600 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="category"
              className="text-sm font-medium text-neutral-200"
            >
              Category
            </label>
            <select
              id="category"
              name="category"
              className="w-full bg-neutral-600 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 py-2 px-4 rounded-xl font-semibold cursor-pointer mt-2 transition-colors"
          >
            {isSubmitting ? "Adding..." : "Add To Expense Tracker"}
          </button>

          <Link
            to="/"
            className="text-center text-sm text-neutral-300 hover:text-white mt-1"
          >
            Back to Expense Tracker
          </Link>
        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;
