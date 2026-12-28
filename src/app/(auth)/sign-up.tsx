import { Text } from "react-native";
import { router } from "expo-router";
import { PhoneAuthScreen } from "../../components/PhoneAuthScreen";
import { sendCode } from "../../lib/session";

export default function SignUp() {
  return (
    <PhoneAuthScreen
      title="What’s your number?"
      subtitle="We’ll text you a one-time code. No password to remember."
      onNext={(phone) => {
        sendCode(phone);
        router.push({ pathname: "/(auth)/verify", params: { phone } });
      }}
      footer={
        <Text className="mt-8 font-inter text-sm leading-5 text-muted">
          By continuing you agree to the{" "}
          <Text className="text-ink underline">Terms</Text> and{" "}
          <Text className="text-ink underline">Privacy policy</Text>.
        </Text>
      }
    />
  );
}