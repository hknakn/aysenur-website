interface Experience {
  company: string;
  location: string;
  position: string;
  period: string;
  type: string;
  highlights: string[];
}

const experiences: Experience[] = [
  {
    company: "Marmara Forum AVM",
    location: "İstanbul",
    position: "AVM Pazarlama ve Kiracı İlişkileri Stajyeri",
    period: "Eylül 2025 - Mayıs 2026",
    type: "Staj",
    highlights: [
      "AVM içi pazarlama ve sosyal medya faaliyetlerine destek verdim.",
      "Kiracı markalarla birebir iletişim kurarak taleplerini takip ettim.",
      "Kampanya ve etkinlik süreçlerinde operasyonel destek sağladım.",
      "Günlük operasyon ve organizasyon süreçlerinde aktif rol aldım.",
      "Farklı ekiplerle koordinasyon içinde çalıştım.",
    ],
  },
  {
    company: "Kuryetel Kuryecilik",
    location: "İstanbul",
    position: "Müşteri İlişkileri Uzmanı",
    period: "Haziran 2022 - Eylül 2025",
    type: "Tam Zamanlı",
    highlights: [
      "Kurumsal müşterilerle telefon üzerinden görüşerek siparişlerini aldım.",
      "Müşterinin ne istediğini anlayıp alternatif çözümler önererek süreci ilerlettim.",
      "Müşterilerin ihtiyaçlarına uygun paket seçenekleri sundum.",
      "Kurumsal müşterilerle birebir iletişimde kalarak iş ilişkilerini sürdürdüm.",
      "Aynı anda birden fazla işi yöneterek yoğun tempoda çalıştım.",
    ],
  },
];

export function Experience() {
  return (
    <section
      id="deneyim"
      className="container py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-14"
    >
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight pb-2 animate-in bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 via-foreground/70 to-foreground/90">
          Deneyim
        </h2>
        <p
          className="animate-in text-sm sm:text-base text-muted-foreground/80 max-w-[85%] sm:max-w-[90%]"
          style={{ animationDelay: "200ms" }}
        >
          Müşteri ilişkileri ve pazarlama alanındaki profesyonel yolculuğum
        </p>
      </div>

      <div className="mx-auto mt-12 sm:mt-16 lg:mt-20 max-w-3xl px-4 sm:px-8">
        <div className="relative">
          <div className="absolute left-2 sm:left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-foreground/20 via-foreground/10 to-foreground/20" />
          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="animate-in slide-in-from-bottom group relative pl-10 sm:pl-14"
                style={{ animationDelay: `${(index + 2) * 150}ms` }}
              >
                <span className="absolute left-2 sm:left-2.5 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-b from-foreground/60 to-foreground/50 ring-4 ring-background" />
                <div className="ios-card ios-shadow-sm flex flex-col space-y-3 rounded-2xl p-4 sm:p-6">
                  <div className="flex flex-col space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-x-2">
                        <h3 className="font-display text-base sm:text-lg font-medium tracking-tight">
                          {exp.position}
                        </h3>
                        <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                          {exp.period}
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-muted-foreground/90 font-medium">
                        <span>
                          {exp.company} • {exp.location}
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] sm:text-xs font-medium">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm sm:text-base text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
