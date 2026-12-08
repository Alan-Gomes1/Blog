import { MenuAdmin } from "@/src/components/Admin/MenuAdmin";
import { requireLoginSessionOrRedirect } from "@/src/lib/login/manage-login";
import React from "react";

type PostLayoutProps = {
  children: React.ReactNode;
};

export default async function PostLayout({ children }: PostLayoutProps) {
  await requireLoginSessionOrRedirect();
  return (
    <>
      <MenuAdmin />
      {children}
    </>
  );
}
