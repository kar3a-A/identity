import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from '@/style/auth.style'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/theme'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import { useSSO } from '@clerk/clerk-expo'

export default function Login() {

    const {startSSOFlow} = useSSO();
    const router = useRouter();
    const handleGoogleSignIn = async () => {
        // Implement Google Sign-In logic here
        try {
            const {createdSessionId, setActive}= await startSSOFlow({
                strategy: 'oauth_google',

            });
            if (setActive && createdSessionId){
                setActive({session: createdSessionId});
                router.replace('/(tabs)')
            }

        }catch (error) {
            console.error('Error signing in with Google:', error);
        }
    }

    
    return (
        <View style={styles.container}>
            <View style={styles.brandSection}>
                <Ionicons name="logo-react" size={60} color={Colors.green} />
                <Text style={styles.appName}>identity</Text>
                <Text style={styles.tagline}>your identity, your way</Text>
                <Image source={require('@/assets/images/ai.png')}
                    style={{ width: 200, height: 200, borderRadius: 10, marginTop: 20 }} />

            </View>

            {/* login section  */}
            <View style={styles.loginSection}>
                <TouchableOpacity
                style={styles.googleButton}
                onPress={handleGoogleSignIn}
                activeOpacity={0.9}
                >
                <View style={styles.googleIconContainer}>
                    <Ionicons name="logo-google" size={20} color={Colors.surface} />
                </View>
                <Text style={styles.googleButtonText}>Continue with Google</Text>
                </TouchableOpacity>

                <Text style={styles.termsText}>
                By continuing, you agree to our Terms and Privacy Policy
                </Text>
            </View>


        </View>
    )
}