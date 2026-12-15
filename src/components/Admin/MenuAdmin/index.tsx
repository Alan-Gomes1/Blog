"use client";

import { LogoutAction } from "@/src/actions/login/logout-action";
import clsx from "clsx";
import {
  CircleXIcon,
  FileTextIcon,
  HouseIcon,
  LogOutIcon,
  MenuIcon,
  PlusCircleIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useTransition } from "react";

export function MenuAdmin() {
  const pathName = usePathname();
  const [openPathName, setOpenPathName] = useState<string | null>(null);
  const isOpen = openPathName === pathName;
  const [, startTransition] = useTransition();

  const navClasses = clsx(
    "bg-slate-900 text-slate-100 rounded-lg",
    "flex flex-col mb-8 sm:flex-row sm:flex-wrap",
    !isOpen && "h-10 overflow-hidden",
    "sm:overflow-visible sm:h-auto",
  );
  const linkClasses = clsx(
    "[&>svg]:w-4 [&>svg]:h-4 px-4",
    "flex items-center gap-2 h-10 cursor-pointer",
    "transition hover:bg-slate-800 rounded-lg shrink-0",
  );
  const openCloseBtnClasses = clsx(
    linkClasses,
    "text-blue-200 italic sm:hidden",
  );

  function handleLogout(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    startTransition(async () => await LogoutAction());
  }

  return (
    <nav className={navClasses}>
      <button
        onClick={() =>
          setOpenPathName((current) => (current === pathName ? null : pathName))
        }
        className={openCloseBtnClasses}
      >
        {!isOpen && (
          <>
            <MenuIcon />
            Menu
          </>
        )}
        {isOpen && (
          <>
            <CircleXIcon />
            Fechar
          </>
        )}
      </button>

      <a className={linkClasses} href="/" target="_blank">
        <HouseIcon />
        Home
      </a>
      <Link className={linkClasses} href="/admin/post">
        <FileTextIcon />
        Posts
      </Link>
      <Link className={linkClasses} href="/admin/post/new">
        <PlusCircleIcon />
        Criar post
      </Link>
      <a onClick={handleLogout} href="#" className={linkClasses}>
        <LogOutIcon />
        Sair
      </a>
    </nav>
  );
}
