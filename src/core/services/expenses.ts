import api from "./api";


export interface Expense {
  id?: number;
  date: string; // ISO string
  categoryId: number;
  amount: number;
  bankAccountId: number;
  taxDeductible: boolean;
  description: string;
}


export const getExpenses = async (): Promise<Expense[]> => {
  const response = await api.get<Expense[]>("/expenses");
  return response.data;
};


export const addExpense = async (expense: Expense): Promise<Expense> => {
  const response = await api.post<Expense>("/expenses", expense);
  return response.data;
};


export const deleteExpense = async (id: number): Promise<Expense> => {
  const response = await api.delete<Expense>(`/expenses/${id}`);
  return response.data;
};

export const updateExpense = async (id: number, updatedData: Partial<Expense>) => {
  const response = await api.put<Expense>(`/expenses/${id}`, updatedData);
  return response.data;
};
