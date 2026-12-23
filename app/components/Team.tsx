type Member = { name: string; role: string; focus: string; email?: string };

const MEMBERS: Member[] = [
  { name: "Ahmet Arif İsen", role: "Kurucu ortak", focus: "Yönetim, iş geliştirme, sistem mimarisi", email: "ahmet@dermnexus.com.tr" },
  { name: "Defne Küpeli", role: "Kurucu ortak", focus: "Yazılım mühendisliği, yapay zekâ", email: "defne@dermnexus.com.tr" },
  { name: "Prof. Dr. Halil İbrahim Uğraş", role: "Akademik danışman", focus: "Kimya" },
  { name: "Dr. Asiye Bilgili", role: "Yazılım danışmanı", focus: "Yazılım, Ar-Ge" },
];

export default function Team() {
  return (
    <section className="block" id="ekip">
      <h2>Ekip</h2>
      <ul className="team">
        {MEMBERS.map((m) => (
          <li key={m.name}>
            <h3>{m.name}</h3>
            <p className="role">{m.role}</p>
            <p>{m.focus}</p>
            {m.email && <a href={`mailto:${m.email}`}>{m.email}</a>}
          </li>
        ))}
      </ul>
    </section>
  );
}
