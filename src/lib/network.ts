import { useEffect, useState } from "react";
import NetInfo from "@react-native-community/netinfo";

// Returns false when the phone has no connection or can't reach the internet
export function useIsOnline() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setOnline(state.isConnected !== false && state.isInternetReachable !== false);
    });
    return unsubscribe;
  }, []);

  return online;
}