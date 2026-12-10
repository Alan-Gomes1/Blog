import { ManagePostForm } from "@/src/components/Admin/ManagePostForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Criar post",
};

export default async function NewPage() {
  return (
    <div className="mx-auto max-w-200">
      <h1 className="text-xl font-extrabold mb-6">Criar post</h1>
      <ManagePostForm mode="create" />
    </div>
  );
}
