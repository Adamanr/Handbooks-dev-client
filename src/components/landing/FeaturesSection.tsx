import { PlayCircle, Users, Award, type LucideIcon } from "lucide-react";

const FEATURES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: PlayCircle,
    title: "Видео высокого качества",
    desc: "Чёткие объяснения, субтитры, возможность ускорения и оффлайн-просмотр",
  },
  {
    icon: Users,
    title: "Активное сообщество",
    desc: "Чат, обсуждения заданий, менторство и поддержка от преподавателей",
  },
  {
    icon: Award,
    title: "Сертификаты и проекты",
    desc: "Реальные проекты в портфолио + именные сертификаты по окончании",
  },
];

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
}

function FeatureCard({ icon: Icon, title, desc }: FeatureCardProps) {
  return (
    <div className="group card-glass card-hover p-8">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-indigo-300" />
      </div>
      <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-indigo-200/80 leading-relaxed">{desc}</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-24 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
        Почему выбирают{" "}
        <span className="gradient-text">Handbooks</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
