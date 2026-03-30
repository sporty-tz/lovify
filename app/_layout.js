import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider } from "../contexts/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{ headerShown: false, animation: "slide_from_right" }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="register" />
          <Stack.Screen name="login" />
          <Stack.Screen name="forgot-password" />
          <Stack.Screen name="otp-verification" />
          <Stack.Screen name="reset-password" />
          <Stack.Screen name="profile-setup" />
          <Stack.Screen name="setup-complete" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="chat/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="filter"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="premium"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen name="match" options={{ animation: "fade" }} />
          <Stack.Screen name="video-call" options={{ animation: "fade" }} />
          <Stack.Screen
            name="report"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="character-profile/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="create-character"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="add-interests"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="select-language"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="select-voice"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="progress/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen name="personal-info" />
          <Stack.Screen name="account-security" />
          <Stack.Screen name="payment-methods" />
          <Stack.Screen
            name="add-payment"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen name="choose-payment" />
          <Stack.Screen name="linked-accounts" />
          <Stack.Screen name="billing" />
          <Stack.Screen name="upgrade-plan" />
          <Stack.Screen name="review-summary" />
          <Stack.Screen
            name="congratulations"
            options={{ animation: "fade" }}
          />
          <Stack.Screen name="app-appearance" />
          <Stack.Screen name="help-support" />
          <Stack.Screen name="faq" />
          <Stack.Screen name="contact-support" />
          <Stack.Screen name="privacy-policy" />
          <Stack.Screen name="terms-of-service" />
          <Stack.Screen name="logout" options={{ animation: "fade" }} />
        </Stack>
      </GestureHandlerRootView>
    </AuthProvider>
  );
}
