import type { ReactNode } from "react";
export interface IBodyParts {
  name: string;
  imageurl: string;
}

export interface IBodyPartsResponce {
  success: boolean;
  data: IBodyParts[];
}

export interface IExerciseTypes {
  name: string;
  imageurl: string;
}

export interface IExerciseTypesResponce {
  success: boolean;
  data: IExerciseTypes[];
}

export interface IExerciseResponse {
  success: boolean;
  data: IExercise[];
}

export interface IExercise {
  exerciseId: string;
  name: string;
  imageUrl: string;
  bodyParts: string[];
  equipments: string[];
  exerciseType: string;
  targetMuscles: string[];
  secondaryMuscles: string[];
  keywords: string[];
}

export interface IExerciseParams {
  bodyPart?: string;
  exerciseType?: string;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
}

export interface ExerciseCardProps {
  ex: IExercise;
  completed?: boolean;
  onToggle: () => void;
}

export interface ChartCardProps {
  title: string;
  children: ReactNode;
}

export interface MetricCardProps {
  label: string;
  value: string | number;
  extra?: string;
}

export interface SelectableButtonProps {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export interface MealProps {
  meal: Meal;
}
