import Image from "next/image";

export default function Navbar() {
  return (
    <header className="top">
      <a href="#" className="brand" aria-label="DermNexus, sayfanın başı">
        <Image src="/logo-isaret.png" alt="" width={36} height={37} priority />
        <span><b>Derm</b>Nexus</span>
      </a>
      <nav aria-label="Sayfa bölümleri">
        <a href="#nasil">Nasıl çalışır?</a>
        <a href="#markalar">Markalar için</a>
        <a href="#ekip">Ekip</a>
      </nav>
    </header>
  );
}
