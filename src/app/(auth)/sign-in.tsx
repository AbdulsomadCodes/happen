import { Text } from "react-native";
import { router } from "expo-router";
import { PhoneAuthScreen } from "../../components/PhoneAuthScreen";
import { sendCode } from "../../lib/session";

export default function SignIn() {
  return (
    <PhoneAuthScreen
      title="Welcome back"
      subtitle="Enter the number on your account and we’ll text you a code."
      onNext={(phone) => {
        sendCode(phone);
        router.push({ pathname: "/(auth)/verify", params: { phone } });
      }}
      footer={
        <Text className="mt-8 text-center font-inter text-base text-muted">
          New to HAPPEN?{" "}
          <Text
            className="font-inter-semibold text-brand"
            onPress={() => router.replace("/(auth)/sign-up")}
          >
            Create an account
          </Text>
        </Text>
      }
    />
  );
}