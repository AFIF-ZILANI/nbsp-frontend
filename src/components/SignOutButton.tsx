"use client";
import { signOut } from "next-auth/react";
import React from "react";
import { Button } from "./ui/button";

export default function SignOutButton() {
  return (
    <Button
      type="button"
      size={"sm"}
      className="text-sm"
      onClick={() => signOut({redirectTo: "/"})}
    >
      Sign Out
    </Button>
  );
}
