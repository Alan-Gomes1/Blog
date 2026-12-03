"use server";

import { verifyLoginSession } from "@/src/lib/login/manage-login";
import { postRepository } from "@/src/repositories/post";
import { updateTag } from "next/cache";

export async function deletePostAction(id: string) {
  const isAuthenticated = await verifyLoginSession();
  if (!isAuthenticated) {
    return {
      error: "Token expirado, faça login novamente.",
    };
  }

  if (!id || typeof id !== "string") {
    return {
      error: "Dados inválidos",
    };
  }

  try {
    await postRepository.delete(id);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        error: e.message,
      };
    }

    return {
      error: "Erro desconhecido",
    };
  }

  updateTag("posts");
  updateTag(`post-${id}`);

  return {
    error: "",
  };
}
