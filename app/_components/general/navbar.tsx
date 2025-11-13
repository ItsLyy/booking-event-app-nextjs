import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header>
      <nav>
        <Link href="#/">
          <Image alt="logo" src="/icons/logo.png" width={24} height={24} />
        </Link>

        <ul>
          <Link href="/">Home</Link>
          <Link href="/">Events</Link>
          <Link href="/">Create Event</Link>
        </ul>
      </nav>
    </header>
  );
}
