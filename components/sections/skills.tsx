import { Badge } from "@/components/ui/badge";

interface Skill {
  name: string;
  level: "Mükemmel" | "Çok İyi";
}

const skills: Skill[] = [
  { name: "Ekip Çalışması", level: "Mükemmel" },
  { name: "Marka İletişimi", level: "Mükemmel" },
  { name: "Halkla İlişkiler", level: "Çok İyi" },
  { name: "Birebir İletişim", level: "Çok İyi" },
  { name: "Koordinasyon", level: "Çok İyi" },
  { name: "Çoklu Görev Yönetimi", level: "Çok İyi" },
  { name: "Pazarlama Desteği", level: "Çok İyi" },
  { name: "Operasyonel Destek", level: "Çok İyi" },
  { name: "Profesyonel Sunum", level: "Çok İyi" },
];

const languages = [{ name: "İngilizce", level: "B2" }];

export function Skills() {
  return (
    <section
      id="yetenekler"
      className="container py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-14"
    >
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight pb-2 animate-in bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 via-foreground/70 to-foreground/90">
          Yetenekler
        </h2>
        <p
          className="animate-in text-sm sm:text-base text-muted-foreground/80 max-w-[85%] sm:max-w-[90%]"
          style={{ animationDelay: "200ms" }}
        >
          Yetkinliklerim ve dil becerilerim
        </p>
      </div>

      <div className="mx-auto mt-12 sm:mt-16 lg:mt-20 max-w-3xl px-4 sm:px-8 grid gap-6">
        <div className="animate-in slide-in-from-bottom ios-card ios-shadow-sm rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3 sm:gap-4 mb-4">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-white dark:bg-[#1C1C1E] ios-shadow-sm border border-[#E5E5EA] dark:border-[#3A3A3C]">
              <span className="text-base sm:text-lg">💼</span>
            </div>
            <h3 className="font-display text-base sm:text-lg font-medium tracking-tight">
              Yetkinlikler
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {skills.map((skill, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-muted/60 border border-foreground/[0.06] transition-colors hover:bg-muted"
              >
                {skill.name}
                <span className="ml-1.5 text-foreground/50">· {skill.level}</span>
              </Badge>
            ))}
          </div>
        </div>

        <div
          className="animate-in slide-in-from-bottom ios-card ios-shadow-sm rounded-2xl p-5 sm:p-6"
          style={{ animationDelay: "150ms" }}
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-4">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-white dark:bg-[#1C1C1E] ios-shadow-sm border border-[#E5E5EA] dark:border-[#3A3A3C]">
              <span className="text-base sm:text-lg">🌍</span>
            </div>
            <h3 className="font-display text-base sm:text-lg font-medium tracking-tight">
              Diller
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {languages.map((lang, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-muted/60 border border-foreground/[0.06]"
              >
                {lang.name}
                <span className="ml-1.5 text-foreground/50">· {lang.level}</span>
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
