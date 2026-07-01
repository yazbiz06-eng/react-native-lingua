import { Image } from "react-native";
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, Text, View } from "react-native";
import { images } from "@/constants/images";

export default function OnboardingScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 28,
        paddingBottom: 12,
      }}
    >
      <StatusBar style="dark" />

      <View className="flex-1 justify-between">
        <View className="flex-1">
          <View className="items-center pt-1">
            <View className="flex-row items-center gap-2">
              <Image
                source={images.mascotLogo}
                className="h-10 w-10"
                resizeMode="contain"
              />
              <Text className="font-poppins-bold text-[26px] leading-none text-text-primary">
                Fluo
              </Text>
            </View>
          </View>

          <View className="mt-8">
            <Text className="max-w-[320px] font-poppins-bold text-[34px] leading-[40px] tracking-[-1px] text-text-primary">
              Your AI language{"\n"}
              <Text className="text-lingua-purple">teacher.</Text>
            </Text>

            <Text className="mt-3 max-w-[310px] font-poppins text-[16px] leading-[23px] text-text-secondary">
              Real conversations, personalized lessons, anytime, anywhere.
            </Text>
          </View>

          <View className="mt-4 h-[320px] w-full overflow-visible">
            <View
              className="absolute left-2 top-[86px] w-[96px] rounded-[22px] bg-[#EAF3FF] px-3.5 py-2.5 shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
            >
              <Text className="font-poppins-medium text-[17px] leading-[21px] text-[#111827]">
                Hello!
              </Text>
              <View className="absolute -bottom-1 left-8 h-4 w-4 rotate-45 rounded-[3px] bg-[#EAF3FF]" />
            </View>

            <View
              className="absolute right-0 top-[56px] w-[104px] rounded-[22px] bg-[#F4F1FF] px-3.5 py-2.5 shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
            >
              <Text className="font-poppins-medium text-[17px] leading-[21px] italic text-lingua-purple">
                ¡Hola!
              </Text>
              <View className="absolute -bottom-1 right-10 h-4 w-4 rotate-45 rounded-[3px] bg-[#F4F1FF]" />
            </View>

            <View
              className="absolute right-1 top-[176px] w-[100px] rounded-[22px] bg-[#FFF1E8] px-3.5 py-2.5 shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
            >
              <Text className="font-poppins-medium text-[17px] leading-[21px] text-[#FF5A3D]">
                你好!
              </Text>
              <View className="absolute -bottom-1 right-10 h-4 w-4 rotate-45 rounded-[3px] bg-[#FFF1E8]" />
            </View>

            <Image
              source={images.mascotWelcome}
              className="absolute left-1/2 top-[54px] h-[274px] w-[274px] -ml-[137px]"
              resizeMode="contain"
            />
          </View>
        </View>

        <Link href="/" asChild>
          <Pressable className="h-[64px] flex-row items-center justify-center rounded-[24px] bg-lingua-purple px-6 shadow-[0_16px_30px_rgba(108,78,245,0.28)]">
            <Text className="font-poppins-semibold text-[20px] leading-none text-white">
              Get Started
            </Text>
            <Text className="ml-4 font-poppins-medium text-[28px] leading-none text-white">
              {'>'}
            </Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}
