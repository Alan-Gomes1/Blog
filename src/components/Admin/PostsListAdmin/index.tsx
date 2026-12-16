import { findAllPostAdmin } from "@/src/lib/post/queries/admin";
import clsx from "clsx";
import Link from "next/link";
import { connection } from "next/server";
import DeletePostButton from "../DeletePostButton";
import ErrorMessage from "../../ErrorMessage";

export default async function PostsListAdmin() {
  await connection();
  const posts = await findAllPostAdmin();
  if (posts.length <= 0) {
    return (
      <ErrorMessage contentTitle="Ops 😅" content="Nenhum post criado ainda." />
    );
  }

  return (
    <div className="mb-16">
      {posts.map((post) => {
        return (
          <div
            className={clsx(
              "py-2 px-2 flex gap-2 items-center justify-between",
              !post.published && "bg-slate-300",
            )}
            key={post.id}
          >
            <Link href={`/admin/post/${post.id}`}>{post.title}</Link>
            {!post.published && (
              <span className="text-xs text-slate-600 italic">
                Não publicado
              </span>
            )}

            <DeletePostButton id={post.id} title={post.title} />
          </div>
        );
      })}
    </div>
  );
}
