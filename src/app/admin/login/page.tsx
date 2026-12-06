import { LoginForm } from "@/src/components/Admin/LoginForm";
import ErrorMessage from "@/src/components/ErrorMessage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  const allowLogin = Boolean(Number(process.env.ALLOW_LOGIN));
  if (!allowLogin) {
    return (
      <ErrorMessage contentTitle="403" content="Sistema de login desativado" />
    );
  }
  return <LoginForm />;
}
