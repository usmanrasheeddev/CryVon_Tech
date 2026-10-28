import Image from "next/image";
import Link from "next/link";
export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="CryVon Tech home">
      <Image src="/cryvon-mark.svg" alt="" width={55} height={30} priority />
      <span>
        CryVon<span className="brand-light">Tech</span>
        <span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
