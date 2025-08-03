import { Stack, Slot } from "expo-router";
import { SafeAreaView } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ClerkLoaded, ClerkProvider} from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";


export default function RootLayout() {
  const publiableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;
  if (!publiableKey) {
    throw new Error("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is not set");
  }
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publiableKey}>

        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>


              <Stack
                screenOptions={{
                  headerShown: false,
                }}
              >

              </Stack>


          </SafeAreaView>
        </SafeAreaProvider>

    </ClerkProvider>
  );
}
