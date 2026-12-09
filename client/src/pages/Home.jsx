import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL ;

const CATEGORIES = ["All", "Food", "Travel", "Bills", "Others"];

const Home = () => {
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [sortOrder, setSortOrder] = useState("desc");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleDeleteExpense = async (expenseId) => {
    setDeletingId(expenseId);
    setError("");
    try {
      const response = await fetch(`${API_URL}/${expenseId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (response.ok) {
        setExpenses((prevExpenses) =>
          prevExpenses.filter((expense) => expense._id !== expenseId),
        );
      } else {
        setError(data.message || "Failed to delete expense.");
      }
    } catch (err) {
      console.error("Error deleting expense:", err);
      setError("Unable to delete expense. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    const fetchExpenses = async () => {
      setIsLoading(true);
      setError("");
      try {
        const response = await fetch(API_URL);
        const result = await response.json();
        if (!response.ok) {
          setError(result.message || "Failed to fetch expenses.");
          return;
        }
        setExpenses(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        console.error("Error fetching expenses:", err);
        setError("Unable to connect to the server.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  const visibleExpenses = useMemo(() => {
    const filtered =
      selectedCategory === "All"
        ? expenses
        : expenses.filter((expense) => expense.category === selectedCategory);

    return [...filtered].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime() || 0;
      const dateB = new Date(b.createdAt).getTime() || 0;
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });
  }, [expenses, selectedCategory, sortOrder]);

  const totalAmount = useMemo(
    () =>
      visibleExpenses.reduce(
        (sum, expense) => sum + (Number(expense.amount) || 0),
        0,
      ),
    [visibleExpenses],
  );

  return (
    <div className="bg-neutral-800 min-h-screen w-full text-white flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-2xl flex flex-col items-center">
        <h1 className="text-3xl font-bold text-center">Expense Tracker</h1>
        <p className="text-neutral-300 text-center mt-2">
          Track your expenses with ease.
        </p>

        <Link
          to="/expense-form"
          className="text-lg font-semibold mt-5 bg-emerald-500 hover:bg-emerald-600 py-2 px-5 rounded-xl cursor-pointer transition-colors"
        >
          + Track Expenses
        </Link>

        <div className="w-full bg-neutral-700/60 rounded-xl p-4 mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-neutral-400">
              Total ({visibleExpenses.length}{" "}
              {visibleExpenses.length === 1 ? "expense" : "expenses"})
            </p>
            <p className="text-2xl font-bold text-emerald-400">
              ₹{totalAmount.toFixed(2)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="category-filter"
                className="text-sm text-neutral-300"
              >
                Category:
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-neutral-600 rounded-lg py-1.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-order" className="text-sm text-neutral-300">
                Sort by Date:
              </label>
              <select
                id="sort-order"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-neutral-600 rounded-lg py-1.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="desc">Newest First</option>
                <option value="asc">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {error && (
          <p className="w-full bg-red-500/20 border border-red-500 text-red-200 text-sm rounded-lg px-4 py-2.5 mt-4">
            {error}
          </p>
        )}

        <div className="w-full mt-4 flex flex-col gap-3">
          {isLoading ? (
            <p className="text-center text-neutral-400 py-8">
              Loading expenses...
            </p>
          ) : visibleExpenses.length === 0 ? (
            <p className="text-center text-neutral-400 bg-neutral-700/30 rounded-xl py-8 px-4">
              {expenses.length === 0
                ? "No expenses tracked yet. Click '+ Track Expenses' to add one."
                : `No expenses found in ${selectedCategory}.`}
            </p>
          ) : (
            visibleExpenses.map((expense) => (
              <div
                key={expense._id}
                className="bg-neutral-700/50 p-4 rounded-xl shadow-md w-full flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <p className="font-semibold text-lg truncate">
                    {expense.title}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-neutral-300">
                    <span className="bg-neutral-600 px-2 py-0.5 rounded-full">
                      {expense.category}
                    </span>
                    <span>
                      {expense.createdAt
                        ? new Date(expense.createdAt).toLocaleDateString()
                        : "—"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <p className="font-bold text-lg text-emerald-400">
                    ₹{Number(expense.amount).toFixed(2)}
                  </p>
                  <button
                    type="button"
                    disabled={deletingId === expense._id}
                    className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-sm font-semibold py-1.5 px-3 rounded-xl cursor-pointer transition-colors"
                    onClick={() => handleDeleteExpense(expense._id)}
                  >
                    {deletingId === expense._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;