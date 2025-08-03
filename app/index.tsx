import { SignedIn, SignedOut } from "@clerk/clerk-expo";
import { Redirect } from "expo-router";
import { Text, View } from "react-native";

export default function index() {
  return (
    <>
    <View >
      <SignedIn>
        <Text>You are signed in 🎉</Text>
      </SignedIn>
      <SignedOut>
        <Text>You are signed out ❌</Text>
      </SignedOut>
      <Redirect href={"/(auth)/login"} />
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>  
    </>

  );
}
