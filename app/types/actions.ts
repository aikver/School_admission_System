// ใช้เฉพาะชนิดที่ serializable ได้เท่านั้น (boolean/string/number/array/object ธรรมดา)
export type ActionState = {
  success: boolean;
  message: string | null;
};
