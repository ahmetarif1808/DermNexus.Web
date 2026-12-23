"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Status = "idle" | "loading" | "success" | "invalid" | "duplicate" | "error";

const MESSAGES: Partial<Record<Status, string>> = {
  invalid: "Geçerli bir e-posta adresi yaz.",
  duplicate: "Bu e-posta zaten kayıtlı, açılınca haber vereceğiz.",
  error: "Kaydedilemedi. İnternetini kontrol edip yeniden dene.",
};

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.toLowerCase().trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setStatus("invalid");
      return;
    }
    setStatus("loading");
    try {
      const { error } = await supabase.from("waitlist").insert([{ email: value }]);
      setStatus(!error ? "success" : error.code === "23505" ? "duplicate" : "error");
      if (!error) setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="block wait" id="haber">
      <h2>Açılınca haber verelim</h2>
      {status === "success" ? (
        <p role="status">Kaydın alındı. Ürün açılınca bu adrese yazacağız.</p>
      ) : (
        <form onSubmit={submit} noValidate>
          <label htmlFor="eposta">E-posta adresin</label>
          <div className="row">
            <input
              id="eposta"
              type="email"
              autoComplete="email"
              value={email}
              aria-describedby="eposta-not"
              aria-invalid={status === "invalid"}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "loading") setStatus("idle");
              }}
            />
            <button className="button" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Kaydediliyor…" : "Haber ver"}
            </button>
          </div>
          <p id="eposta-not" className={MESSAGES[status] && status !== "duplicate" ? "problem" : "note"} role={MESSAGES[status] ? "alert" : undefined}>
            {MESSAGES[status] ?? "Adresini yalnızca açılış haberi için kullanırız. Silinmesini istersen info@dermnexus.com.tr adresine yaz."}
          </p>
        </form>
      )}
    </section>
  );
}
