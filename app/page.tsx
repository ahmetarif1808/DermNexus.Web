import Navbar from "./components/Navbar";
import BondDemo from "./components/BondDemo";
import Waitlist from "./components/Waitlist";
import Team from "./components/Team";
import Footer from "./components/Footer";

const STEPS = [
  {
    title: "Ürünlerini ekle",
    text: "Adını yazıp listeden seçersin. Listede yoksa ambalajdaki içindekiler yazısını yapıştırırsın.",
  },
  {
    title: "Listeler okunur",
    text: "Her ürünün içindekiler listesinden retinol, asitler ve C vitamini gibi güçlü maddeler bulunur.",
  },
  {
    title: "Sonucu gör",
    text: "Hangi ikisini aynı gece kullanmaman gerektiğini, nedenini ve ne yapabileceğini tek sayfada okursun.",
  },
];

const PROMISES = [
  {
    title: "Emin olmadığında bunu söyler",
    text: "İçindekiler listesi bulunamayan veya doğrulanmamış ürüne “uygun” denmez, “kontrol edilemedi” yazar.",
  },
  {
    title: "Marka ayırmaz",
    text: "Şimdilik 15 markanın 568 ürününü tanıyor. Sonucu ürünün içeriği belirler. Markaların listede olması bir iş ortaklığı anlamına gelmez.",
  },
  {
    title: "Tıbbi tavsiye vermez",
    text: "Cilt sorunun, hamilelik veya ilaç kullanımı varsa karar doktorundur.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <div>
            <h1>Cilt bakım ürünlerin birlikte kullanılır mı?</h1>
            <p className="lead">
              DermNexus, farklı markaların ürünlerini içindekiler listesinden karşılaştırır. Aynı gece
              kullanmaman gerekenleri nedeniyle birlikte gösterir.
            </p>
            <div className="actions">
              <a className="button" href="#haber">Açılınca haber ver</a>
              <a className="link" href="#markalar">Marka için bilgi al</a>
            </div>
          </div>
          <BondDemo />
        </section>

        <section className="block" id="nasil">
          <h2>Nasıl çalışır?</h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="block promises">
          {PROMISES.map((p) => (
            <div key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </section>

        <section className="brands" id="markalar">
          <div>
            <h2>Markalar için</h2>
            <p>
              Müşteri rafında tek markanın ürünü olmuyor. Yeni aldığı serumu, evdeki başka
              markanın toniğiyle kullanıp kullanamayacağını bilmek istiyor.
            </p>
            <p>
              DermNexus bir markanın sitesine eklenerek bu soruyu ürün sayfasında cevaplayabilir. İlk
              pilotlar için kozmetik markalarıyla görüşmeye açığız.
            </p>
            <a className="button light" href="mailto:info@dermnexus.com.tr?subject=Pilot%20hakk%C4%B1nda">
              Pilot için yaz
            </a>
          </div>
        </section>

        <section className="block status">
          <h2>Şu an neredeyiz?</h2>
          <p>
            Uyum kontrolü çalışıyor ve kapalı ön izlemede. Kuralların sınır değerleri, kimya ve dermatoloji
            uzmanlarının görüşüyle kesinleşecek; bu yüzden henüz herkese açık değil. Fotoğraftan cilt tipi
            analizi ise ayrı bir araştırma olarak sürüyor.
          </p>
        </section>

        <Team />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
