"use client";
import { useSession } from "next-auth/react";

export function getSession() {
  const { data, status } = useSession();
  if (status === "authenticated") {
    return {
      user: {
        name: data.user.name,
        email: data.user.email,
        id: data.user.id,
        authToken: data.authToken,
      },
      status,
    };
  } else {
    return { user: null, status };
  }
}
