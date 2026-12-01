"use server";

import { deleteLoginSession } from "@/src/lib/login/manage-login";
import { redirect } from "next/navigation";

export async function LogoutAction() {
  await deleteLoginSession();
  redirect("/");
}
