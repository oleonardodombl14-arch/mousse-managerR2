import AsyncStorage from '@react-native-async-storage/async-storage';

export type Ingredient = { id: string; name: string; qty: number; unit: string; cost: number; expiry: string; minimum: number };
export type RecipeIngredient = { name: string; qty: number; unit: string };
export type Recipe = { id: string; name: string; ingredients: RecipeIngredient[]; method: string; yield: number | null; notes: string; photo?: string };
export type Product = { id: string; name: string; description: string; price: number | null; cost: number | null; available: boolean; recipeId: string };
export type Sale = { id: string; productId: string; productName: string; qty: number; unitPrice: number; discount: number; payment: 'Pix' | 'Dinheiro'; at: string; notes: string; cancelled?: boolean };
export type Expense = { id: string; title: string; category: string; amount: number; at: string; notes: string };
export type GoalEntry = { id: string; amount: number; kind: 'deposit' | 'withdrawal'; at: string; notes: string };
export type AppData = { businessName: string; goal: number; ingredients: Ingredient[]; recipes: Recipe[]; products: Product[]; sales: Sale[]; expenses: Expense[]; goalEntries: GoalEntry[] };

export const initialData: AppData = {
  businessName: 'Mousse Manager', goal: 20000, ingredients: [],
  recipes: [{ id: 'recipe-maracuja', name: 'Mousse de maracujá', ingredients: [
    { name: 'Leite condensado', qty: 1, unit: 'un (395 g)' }, { name: 'Creme de leite', qty: 2, unit: 'un (200 g)' },
    { name: 'Maracujá natural', qty: 1, unit: 'un' }, { name: 'Tang de maracujá', qty: 1, unit: 'sachê' },
    { name: 'Chocolate meio amargo', qty: 200, unit: 'g' }, { name: 'Creme de leite (ganache)', qty: 1, unit: 'un (200 g)' }, { name: 'Chocolate picado', qty: 1, unit: 'porção' },
  ], method: '', yield: null, notes: 'Ganache e decoração com chocolate picado.' }],
  products: [{ id: 'product-maracuja', name: 'Mousse de maracujá com ganache', description: 'Mousse de maracujá, ganache e pedacinhos de chocolate.', price: null, cost: null, available: true, recipeId: 'recipe-maracuja' }],
  sales: [], expenses: [], goalEntries: [],
};
const STORAGE_KEY = '@mousse-manager/data-v1';
export async function loadData(): Promise<AppData> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return initialData;
  try { return { ...initialData, ...JSON.parse(raw) } as AppData; } catch { return initialData; }
}
export async function saveData(data: AppData) { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
export function uid() { return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
