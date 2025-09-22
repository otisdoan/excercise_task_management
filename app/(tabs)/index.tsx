import { AuthGuard } from "@/components/AuthGuard";
import React from "react";

export default function HomeScreen() {
  return (
    <AuthGuard>
      <></>
    </AuthGuard>
  );
}
