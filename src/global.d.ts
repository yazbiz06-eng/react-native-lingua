// Add NativeWind types for `className` support
import "nativewind/types";

declare module "*.png" {
  import { ImageSourcePropType } from "react-native";

  const value: ImageSourcePropType;
  export default value;
}
