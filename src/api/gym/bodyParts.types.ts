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
