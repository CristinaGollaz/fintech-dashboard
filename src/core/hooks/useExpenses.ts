import { useEffect, useState } from "react";
import { getExpenses, addExpense, Expense, deleteExpense, updateExpense } from "../services/expenses";

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const data = await getExpenses();
        setExpenses(data);
      } catch (err) {
        console.error("Error fetching expenses", err);
      } finally {
        setLoading(false);
      }
    }; 

    fetchExpenses();
  }, []);

  const createExpense = async (expense: Expense) => {
    const newExpense = await addExpense(expense);
    setExpenses((prev) => [...prev, newExpense]);
  };

  const removeExpense = async (id: number) => {
    await deleteExpense(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const editExpense = async (id: number, updatedData: Partial<Expense>) => {
    try {
      const updatedExpense = await updateExpense(id, updatedData);
      setExpenses((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...updatedExpense } : e))
      );
    } catch (err) {
      console.error("Error updating expense", err);
    }
  };

  return { expenses, loading, createExpense, removeExpense, editExpense };
};
