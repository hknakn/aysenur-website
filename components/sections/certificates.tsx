interface Certificate {
  date: string;
  title: string;
  issuer: string;
}

const certificates: Certificate[] = [
  {
    date: "Mar 2026",
    title: "Marka Yönetimi Sertifikası",
    issuer: "Global Enstitü",
  },
  {
    date: "Mar 2026",
    title: "Müşteri İlişkileri Yönetimi Sertifikası",
    issuer: "Global Enstitü",
  },
  {
    date: "Oca 2026",
    title: "Pazarlama İletişimi Sertifikası",
    issuer: "Global Enstitü",
  },
  {
    date: "Haz 2025",
    title: "Kriz Yönetimi ve İletişimi Sertifikası",
    issuer: "Global Enstitü",
  },
  {
    date: "Haz 2025",
    title: "Dijital Pazarlama Sertifikası",
    issuer: "Global Enstitü",
  },
  {
    date: "May 2025",
    title:
      "Proje Döngüsü Yönetimi (PCM), TÜBİTAK Projeleri ve Erasmus+ Eğitimi Katılım Belgesi",
    issuer: "ÜNİDES Programı (48 Saatlik)",
  },
  {
    date: "Nis 2025",
    title: "Temel Microsoft Office Sertifikası",
    issuer: "Global Enstitü",
  },
  {
    date: "Mar 2025",
    title: "Dijital Okuryazarlık Sertifikası",
    issuer: "BTK Akademi",
  },
  {
    date: "Şub 2025",
    title: "Etkili İletişim Teknikleri Eğitimi Sertifikası",
    issuer: "Yıldız Teknik Üniversitesi SEM",
  },
  {
    date: "Oca 2025",
    title: "Halkla İlişkiler ve Tanıtım Sertifikası",
    issuer: "İIENSTİTÜ",
  },
];

export function Certificates() {
  return (
    <section
      id="sertifikalar"
      className="container py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-14"
    >
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight pb-2 animate-in bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 via-foreground/70 to-foreground/90">
          Sertifikalar
        </h2>
        <p
          className="animate-in text-sm sm:text-base text-muted-foreground/80 max-w-[85%] sm:max-w-[90%]"
          style={{ animationDelay: "200ms" }}
        >
          Kendimi geliştirmek için tamamladığım eğitim ve sertifikalar
        </p>
      </div>

      <div className="mx-auto mt-12 sm:mt-16 lg:mt-20 max-w-3xl px-4 sm:px-8">
        <div className="grid gap-3 sm:gap-4">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="animate-in fade-in group flex items-start gap-4 ios-card ios-shadow-sm rounded-2xl p-4 sm:p-5 transition-transform hover:scale-[1.01]"
              style={{ animationDelay: `${150 + index * 60}ms` }}
            >
              <span className="shrink-0 mt-0.5 inline-flex items-center rounded-full border bg-muted/60 px-2.5 py-0.5 text-[10px] sm:text-xs font-medium text-muted-foreground">
                {cert.date}
              </span>
              <div className="flex flex-col">
                <h3 className="text-sm sm:text-base font-medium text-foreground/90 leading-snug">
                  {cert.title}
                </h3>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {cert.issuer}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
