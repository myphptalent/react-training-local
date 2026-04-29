export type FieldType = "text" | "email" | "number";

export interface FormField {
  id: number;
  label: string;
  type: FieldType;
  required: boolean;
};

export type AuthContextType = {
  user: string | null;
  login: (name: string) => void;
  logout: () => void;
};