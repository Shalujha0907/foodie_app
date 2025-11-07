import Link from "next/link";
import logoImg from '@/assets/logo.png';
import Image from "next/image";

import headerClasses from '@/components/main-header/main-header.module.css'
import MainHeaderBg from "@/components/main-header/main-header-bg";
import NavigationLink from "./nav-link";

export default function MainHeader() {
  return (<>
    <MainHeaderBg />
    <header className={headerClasses.header}>
      <Link className={headerClasses.logo} href="/" ><Image src={logoImg} alt="A plate with food on it" priority />NextLevel Food</Link>
      <nav className={headerClasses.nav}>
        <ul>
          <li><NavigationLink href="/meals"> Browse Meals </NavigationLink></li>
          <li><NavigationLink href='/community'>Foodies Community</NavigationLink></li>
        </ul>
      </nav>
    </header>
  </>
  )
}