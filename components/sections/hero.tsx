import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="w-full flex items-center min-h-[calc(100vh-3.5rem)]">
      <div className="container flex max-w-[64rem] flex-col items-center gap-8 text-center py-16">
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight animate-in slide-in-from-bottom-4 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/80 pb-2">
          Merhaba, ben Ayşenur
          <span className="inline-block animate-wave text-[26px] sm:text-3xl md:text-4xl lg:text-5xl ml-2 text-foreground">
            👋
          </span>
        </h1>
        <p
          className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 animate-in slide-in-from-bottom-4"
          style={{ animationDelay: "200ms" }}
        >
          Halkla ilişkiler ve pazarlama alanında kendini geliştiren, müşteri
          ilişkileri ve marka iletişiminde deneyimli bir profesyonel adayıyım.
        </p>
        <div
          className="flex flex-wrap justify-center gap-4 animate-in slide-in-from-bottom-4"
          style={{ animationDelay: "400ms" }}
        >
          <Button className="ios-button" asChild>
            <Link href="#iletisim">İletişime Geç</Link>
          </Button>
          <Button className="ios-button-secondary" variant="secondary" asChild>
            <Link href="#hakkimda">Hakkımda</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
