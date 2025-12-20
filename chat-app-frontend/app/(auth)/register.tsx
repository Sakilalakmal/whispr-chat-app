import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import React, { useRef, useState } from "react";
import ScreenWrapper from "@/components/ScreenWrapper";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import BackButton from "@/components/BackButton";
import Typo from "@/components/Typo";
import Input from "@/components/Input";
import * as Icon from "phosphor-react-native";
import { useRouter } from "expo-router";
import Button from "@/components/Button";
import { useAuth } from "@/context/auth-context";

const RegisterPage = () => {
  const { signUp } = useAuth();
  const nameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const [isloading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!nameRef.current || !emailRef.current || !passwordRef.current) {
      Alert.alert("Missing Information", "Please fill all the fields");
    }

    try {
      setIsLoading(true);
      await signUp(emailRef.current, passwordRef.current, nameRef.current, "");
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScreenWrapper showPattern={true}>
        <View style={styles.container}>
          <View style={styles.header}>
            <BackButton />
            <Typo size={18} color={colors.white}>
              Need any help?
            </Typo>
          </View>

          <View style={styles.content}>
            <ScrollView
              contentContainerStyle={styles.form}
              showsVerticalScrollIndicator={false}
            >
              <View style={{ gap: spacingY._15, marginBottom: spacingY._20 }}>
                <Typo size={20} color={colors.neutral900}>
                  Create an account
                </Typo>
                <Typo size={16} color={colors.neutral600}>
                  Fill the form below to create an account
                </Typo>
              </View>

              <Input
                placeholder="Enter your name"
                onChangeText={(value: string) => (nameRef.current = value)}
                icon={<Icon.UserIcon size={24} color={colors.neutral600} />}
              />
              <Input
                placeholder="Enter your email"
                onChangeText={(value: string) => (emailRef.current = value)}
                icon={<Icon.AtIcon size={24} color={colors.neutral600} />}
              />
              <Input
                placeholder="Enter your password"
                onChangeText={(value: string) => (passwordRef.current = value)}
                icon={<Icon.LockIcon size={24} color={colors.neutral600} />}
              />
              <View
                style={{
                  marginTop: spacingY._20,
                }}
              >
                <Button loading={isloading} onPress={handleSubmit}>
                  <Typo fontWeight={"bold"} size={18}>
                    Register
                  </Typo>
                </Button>
                <View style={styles.footer}>
                  <Typo size={12} color={colors.neutral600}>
                    Already have an account?
                  </Typo>
                  <Pressable onPress={() => router.push("/(auth)/login")}>
                    <Typo size={12} fontWeight={"bold"} color={colors.primary}>
                      Login
                    </Typo>
                  </Pressable>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default RegisterPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    backgroundColor: colors.neutral100,
    borderTopLeftRadius: radius._50,
    borderTopRightRadius: radius._50,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._20,
  },
  form: {
    gap: spacingY._15,
    marginTop: spacingY._20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  header: {
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._20,
    paddingBottom: spacingY._20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
