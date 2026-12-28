import { Image } from "expo-image";

const purpleLogo = require("../../assets/images/happen-purple.png");
const whiteLogo = require("../../assets/images/happen-white.png");

// Shows the purple logo on light backgrounds and the white logo on dark or photo backgrounds.
export function Wordmark({ light = false, size = 44 }: { light?: boolean; size?: number }) {
  return (
    <Image
      source={light ? whiteLogo : purpleLogo}
      style={{ width: size * 4, height: size }}
      contentFit="contain"
    />
  );
}