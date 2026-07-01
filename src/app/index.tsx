import { Link } from "expo-router";
import { Pressable, Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="h1 text-center">Fluo</Text>
      <Text className="body-md mt-3 text-center text-text-secondary">
        Open the onboarding screen
      </Text>

      <Link href="./onboarding" asChild>
        <Pressable className="mt-8 h-14 w-full max-w-[320px] items-center justify-center rounded-[20px] bg-lingua-purple px-6" style={styles.buttonShadow}>
          <Text className="body-lg font-poppins-semibold text-white">
            Open onboarding
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonShadow: {
    boxShadow: "0 16px 28px rgba(108, 78, 245, 0.28)",
  },
});
