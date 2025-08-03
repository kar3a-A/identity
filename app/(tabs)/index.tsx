import { View, Text, Pressable, Image } from 'react-native'
import React from 'react'
import { styles } from "@/style/auth.style";
import { SignedIn, useUser } from '@clerk/clerk-expo';
import { SignedOut, SignOutButton } from '@clerk/clerk-react';
import { Link } from 'expo-router';

export default function Index() {
  const { user } = useUser()

  return (
    <View style={styles.container}>
      <Pressable onPress={() => alert("Pressed!")}>
        <Text style={{ color:'red', fontSize: 20, fontWeight: 'bold' }}>
          Press Me
        </Text>
      </Pressable>
      <Text>Home</Text>

      <Image
        source={{  uri: 'https://4kwallpapers.com/images/walls/thumbs_3t/23247.jpg' }}
        style={{ width: 200, height: 200, borderRadius: 10, marginTop: 20 }}
      />

    <SignedIn>
      <Text>Hello {user?.emailAddresses[0].emailAddress}</Text>
      <SignOutButton />
    </SignedIn>
    <SignedOut>
      <Link href={"./(auth)/sign-in"}>
        <Text>Sign in</Text>
      </Link>
      <Link href={"./(auth)/sign-up"}>
        <Text>Sign up</Text>
      </Link>
    </SignedOut>
    </View>
  )
}