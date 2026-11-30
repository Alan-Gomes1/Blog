"use server";

import {
  createLoginSession,
  verifyPasword,
} from "@/src/lib/login/manage-login";
import { redirect } from "next/navigation";

type loginActionState = {
  username: string;
  error: string;
};

export async function LoginAction(state: loginActionState, formData: FormData) {
  const allowLogin = Boolean(Number(process.env.ALLOW_LOGIN));
  if (!allowLogin) {
    return {
      username: "",
      error: "Login não permitido",
    };
  }

  if (!(formData instanceof FormData)) {
    return {
      username: "",
      error: "Dados inválidos",
    };
  }

  const username = formData.get("username")?.toString().trim() || "";
  const password = formData.get("password")?.toString().trim() || "";
  if (!username || !password) {
    return {
      username,
      error: "Digite usuário e senha",
    };
  }

  const isUserValid = username === process.env.LOGIN_USER;
  const isPasswordValid = await verifyPasword(
    password,
    process.env.LOGIN_PASS || "",
  );

  if (!isUserValid || !isPasswordValid) {
    return {
      username,
      error: "Usuário ou senha inválidos",
    };
  }

  await createLoginSession(username);
  redirect("/admin/post");
}
