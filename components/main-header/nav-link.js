'use client';

import { usePathname } from "next/navigation";

import Link from "next/link";
import navLink from '@/components/main-header/nav-link.module.css';

export default function NavigationLink({ href, children }) {
  const pathname = usePathname();

  return (<Link
    href={href}
    className={pathname.startsWith(href) ? `${navLink.link} ${navLink.active}` : navLink.link}>
    {children}
  </Link>)
}