interface Education {
  school: string;
  program: string;
  status: string;
  highlights: string[];
}

const education: Education[] = [
  {
    school: "İstanbul Medipol Üniversitesi",
    program: "Halkla İlişkiler ve Reklamcılık (Lisans)",
    status: "Devam ediyor",
    highlights: [
      "Önlisans eğitimimin ardından halkla ilişkiler ve reklamcılık alanında lisans eğitimime devam ediyorum.",
    ],
  },
  {
    school: "İstanbul Medipol Üniversitesi",
    program: "Halkla İlişkiler ve Tanıtım (Önlisans)",
    status: "Mezun · 2026",
    highlights: [
      "Pazarlama ve müşteri ilişkileri alanına odaklanıyorum.",
      "Kurumsal müşteri yönetimi, kurumsal iletişim ve AVM pazarlama süreçlerini uygulamalı olarak öğrendim.",
      "Sosyal medya ve dijital pazarlama araçları konusunda deneyim kazandım.",
      "Ekip içinde iletişim ve koordinasyon becerisi kazandım.",
    ],
  },
  {
    school: "İstanbul Üniversitesi",
    program: "Uzaktan E-Ticaret ve Pazarlama (Önlisans)",
    status: "Mezun · 2026",
    highlights: [
      "Sosyal medya ve dijital iletişim araçlarıyla kampanya ve içerik deneyimi kazandım.",
      "Dijital pazarlama ve satış süreçleri hakkında teorik bilgi öğreniyorum.",
      "Sosyal medya, e-ticaret platformları ve dijital araçları kullanmayı öğreniyorum.",
    ],
  },
];

export function Education() {
  return (
    <section
      id="egitim"
      className="container py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-14"
    >
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight pb-2 animate-in bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 via-foreground/70 to-foreground/90">
          Eğitim
        </h2>
        <p
          className="animate-in text-sm sm:text-base text-muted-foreground/80 max-w-[85%] sm:max-w-[90%]"
          style={{ animationDelay: "200ms" }}
        >
          Akademik geçmişim ve odaklandığım alanlar
        </p>
      </div>

      <div className="mx-auto mt-12 sm:mt-16 lg:mt-20 max-w-3xl px-4 sm:px-8">
        <div className="grid gap-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="animate-in slide-in-from-bottom ios-card rounded-2xl p-5 sm:p-6"
              style={{ animationDelay: `${(index + 2) * 150}ms` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-x-2">
                <h3 className="font-display text-base sm:text-lg font-medium tracking-tight">
                  {edu.school}
                </h3>
                <span className="inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-[10px] sm:text-xs font-medium text-muted-foreground">
                  {edu.status}
                </span>
              </div>
              <p className="mt-1 text-sm sm:text-base text-foreground/80 font-medium">
                {edu.program}
              </p>
              <ul className="mt-4 space-y-2">
                {edu.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
