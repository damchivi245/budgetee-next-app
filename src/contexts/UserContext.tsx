"use client";
import { SafeUser } from "@/components/providers/user-provider";
import { createContext, useContext } from "react";

export type UserContextType = {
  user: SafeUser | null;
};
export const UserContext = createContext<UserContextType>({
  user: null,
});

export const useUserContext = () => useContext(UserContext);
