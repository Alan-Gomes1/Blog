import { ManagePostForm } from "@/src/components/Admin/ManagePostForm";
import { makePublicPostFromDb } from "@/src/dto/post/dto";
import { findPostByIdAdmin } from "@/src/lib/post/queries/admin";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: "Editar post",
};

type PostIdPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PostIdPage({ params }: PostIdPageProps) {
  await connection();
  const { id } = await params;
  const post = await findPostByIdAdmin(id).catch(() => undefined);
  if (!post) notFound();
  const publicPost = makePublicPostFromDb(post);

  return (
    <div className="mx-auto max-w-200">
      <h1 className="text-xl font-extrabold mb-6">Editar post {id}</h1>
      <ManagePostForm mode="update" publicPost={publicPost} />
    </div>
  );
}
