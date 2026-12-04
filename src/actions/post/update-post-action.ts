"use server";

import {
  makePartialPublicPost,
  makePublicPostFromDb,
  PublicPost,
} from "@/src/dto/post/dto";
import { verifyLoginSession } from "@/src/lib/login/manage-login";
import { PostUpdateSchema } from "@/src/lib/post/validations";
import { postRepository } from "@/src/repositories/post";
import { getZodErrorMessages } from "@/src/utils/get-zod-errors-message";
import { updateTag } from "next/cache";

type UpdatePostActionState = {
  formState: PublicPost;
  errors: string[];
  success?: true;
};

export async function updatePostAction(
  prevState: UpdatePostActionState,
  formData: FormData,
): Promise<UpdatePostActionState> {
  const isAuthenticated = await verifyLoginSession();

  if (!(formData instanceof FormData)) {
    return {
      formState: prevState.formState,
      errors: ["Dados inválidos"],
    };
  }

  const id = formData.get("id") || "";
  if (!id || typeof id !== "string") {
    return {
      formState: prevState.formState,
      errors: ["ID inválido"],
    };
  }

  const formDataToObject = Object.fromEntries(formData.entries());
  const zodParseObj = PostUpdateSchema.safeParse(formDataToObject);
  if (!isAuthenticated) {
    return {
      formState: makePartialPublicPost(formDataToObject),
      errors: ["Faça login em outra aba antes de salvar."],
    };
  }

  if (!zodParseObj.success) {
    const errors = getZodErrorMessages(zodParseObj.error.format());
    return {
      errors,
      formState: makePartialPublicPost(formDataToObject),
    };
  }

  const validPostData = zodParseObj.data;
  const newPost = { ...validPostData };

  let post;
  try {
    post = await postRepository.update(id, newPost);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        formState: makePartialPublicPost(formDataToObject),
        errors: [e.message],
      };
    }

    return {
      formState: makePartialPublicPost(formDataToObject),
      errors: ["Erro desconhecido"],
    };
  }

  updateTag("posts");
  updateTag(`post-${post.id}`);

  return {
    formState: makePublicPostFromDb(post),
    errors: [],
    success: true,
  };
}
