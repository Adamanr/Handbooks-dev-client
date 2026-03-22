import { LinkButton } from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="px-6 py-20 md:py-32 text-center max-w-5xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight mb-8">
        Освойте новые навыки <br />
        <span className="gradient-text">легко и с удовольствием</span>
      </h1>

      <p className="text-xl md:text-2xl text-indigo-200/90 max-w-3xl mx-auto mb-12">
        Качественные курсы от экспертов. Практика, проекты, сертификаты и
        поддержка сообщества.
      </p>

      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <LinkButton href="/auth/register" variant="primary" size="lg" showArrow>
          Начать учиться бесплатно
        </LinkButton>

        <LinkButton href="/courses" variant="secondary" size="lg">
          Посмотреть курсы
        </LinkButton>
      </div>
    </section>
  );
}
