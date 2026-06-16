export function About() {
  return (
    <section
      id="hakkimda"
      className="container py-16 sm:py-20 md:py-24 lg:py-32 scroll-mt-14"
    >
      <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight pb-2 animate-in bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 via-foreground/70 to-foreground/90">
          Hakkımda
        </h2>
        <p
          className="animate-in text-sm sm:text-base text-muted-foreground/80 max-w-[85%] sm:max-w-[90%]"
          style={{ animationDelay: "200ms" }}
        >
          Beni tanıyın ve neye değer verdiğimi keşfedin
        </p>
      </div>

      <div className="mx-auto mt-12 sm:mt-16 lg:mt-20 max-w-3xl px-4 sm:px-8">
        <div className="animate-in slide-in-from-bottom">
          <div className="ios-card rounded-2xl p-6 sm:p-8">
            <div className="space-y-6">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Müşteri ilişkileri ve pazarlama süreçlerine ilgi duyuyorum.
                Yoğun tempoda çalışma becerimle{" "}
                <span className="font-bold text-foreground/90">
                  müşteri memnuniyetini
                </span>{" "}
                en üst düzeyde tutmayı amaçlıyorum. İletişim becerilerimle farklı
                ekipler ve kurumsal müşterilerle sağlam ilişkiler kurmada
                deneyimliyim.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                <span className="font-bold text-foreground/90">
                  Müşteri deneyimi
                </span>
                , marka iletişimi, şirket itibarı ve imajını güçlendirmede
                gelişmeyi hedefliyorum. Yenilikçi çözümlerle sektörde{" "}
                <span className="font-bold text-foreground/90">
                  fark yaratmaya
                </span>{" "}
                odaklıyım. 🚀
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
