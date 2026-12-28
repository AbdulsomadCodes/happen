// TEMPORARY: in-memory onboarding state and mock auth until the backend is connected.
export const CORRECT_CODE = "123456";

export const onboarding = {
  phone: "",
  city: "Lagos",
  interests: [] as string[],
  budget: null as string | null,
  days: [] as string[],
};

export function sendCode(phone: string) {
  onboarding.phone = phone;
}

export function verifyCode(code: string) {
  return code === CORRECT_CODE;
}