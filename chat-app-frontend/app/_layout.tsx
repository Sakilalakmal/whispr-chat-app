import React from "react";
import { Stack } from "expo-router";
import { AuthProvider } from "@/context/auth-context";

const Stacklayout = () => {
  return <Stack screenOptions={{ headerShown: false }} />;
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <Stacklayout />
    </AuthProvider>
  );
};

export default RootLayout;
