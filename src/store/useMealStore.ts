import { create } from "zustand";
import { persist } from "zustand/middleware";

type Meal = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  type: "veg" | "non-veg";
  goal: "bulk" | "cut" | "maintain";
  image: string;
};

interface MealState {
  goal: "bulk" | "cut" | "maintain";
  meals: Meal[];
  setGoal: (goal: MealState["goal"]) => void;
}

export const useMealStore = create<MealState>()(
  persist(
    (set) => ({
      goal: "maintain",

      meals: [
        {
          id: "1",
          name: "Grilled Chicken Bowl",
          calories: 450,
          protein: 40,
          carbs: 30,
          fat: 15,
          type: "non-veg",
          goal: "cut",
          image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
        },
        {
          id: "2",
          name: "Paneer Protein Plate",
          calories: 520,
          protein: 35,
          carbs: 40,
          fat: 20,
          type: "veg",
          goal: "bulk",
          image: "https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4",
        },
        {
          id: "3",
          name: "Veggie Quinoa Bowl",
          calories: 400,
          protein: 18,
          carbs: 55,
          fat: 10,
          type: "veg",
          goal: "maintain",
          image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
        },
        {
          id: "4",
          name: "Egg Power Meal",
          calories: 380,
          protein: 30,
          carbs: 20,
          fat: 18,
          type: "non-veg",
          goal: "cut",
          image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38",
        },
        {
          id: "5",
          name: "Salmon Rice Bowl",
          calories: 600,
          protein: 42,
          carbs: 50,
          fat: 25,
          type: "non-veg",
          goal: "bulk",
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
        },
        {
          id: "6",
          name: "Chickpea Power Bowl",
          calories: 420,
          protein: 20,
          carbs: 60,
          fat: 12,
          type: "veg",
          goal: "maintain",
          image: "https://images.unsplash.com/photo-1505253216365-6d7c9d0a49e9",
        },
        {
          id: "7",
          name: "Lean Beef Bowl",
          calories: 650,
          protein: 45,
          carbs: 50,
          fat: 28,
          type: "non-veg",
          goal: "bulk",
          image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
        },
        {
          id: "8",
          name: "Greek Yogurt Fruit Bowl",
          calories: 300,
          protein: 22,
          carbs: 35,
          fat: 8,
          type: "veg",
          goal: "cut",
          image: "https://images.unsplash.com/photo-1488477181946-6428a0291777",
        },
      ],

      setGoal: (goal) => set({ goal }),
    }),
    { name: "meal-storage" }
  )
);
