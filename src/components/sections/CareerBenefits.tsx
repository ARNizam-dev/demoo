import { HeartHandshake, HeartPulse, TrendingUp } from "lucide-react";

const BENEFITS = [
  { title: "Health and Wellbeing", Icon: HeartPulse, text: "We care about the health and safety of our people, on site and off it, so that everyone can work with confidence and peace of mind." },
  { title: "Career Growth", Icon: TrendingUp, text: "The right opportunity at the right time matters. Build your skills on real projects, with clear goals and a team that supports you." },
  { title: "Social Responsibility", Icon: HeartHandshake, text: "We believe in giving back, and we encourage our employees and clients to take part in activities that support the community." },
];

export function CareerBenefits() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <h2 className="text-center font-heading text-3xl font-bold text-navy">Why Work With Us</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {BENEFITS.map(({ title, Icon, text }) => (
            <div key={title} className="rounded-xl bg-white p-9 shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-2">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-surface text-navy">
                <Icon className="h-9 w-9" aria-hidden="true" />
              </span>
              <h3 className="mt-8 font-heading text-xl font-bold text-navy">{title}</h3>
              <p className="mt-3 text-base leading-8 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
