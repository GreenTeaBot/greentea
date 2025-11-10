import { Check } from "lucide-react";

const reasons = [
  {
    title: "No clutter, no stress",
    description: "Clean interface and simple commands that don't overwhelm your members"
  },
  {
    title: "Built with care",
    description: "Crafted for communities that value aesthetics and functionality equally"
  },
  {
    title: "Grows with you",
    description: "Scales naturally from small servers to thriving communities"
  },
  {
    title: "Always improving",
    description: "Regular updates and new features based on community feedback"
  }
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold" data-testid="text-why-title">
            Why choose Green Tea?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Lightweight. Helpful. Aesthetic. Just like a good cup of tea should be.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 rounded-2xl hover-elevate transition-all"
              data-testid={`card-reason-${index}`}
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold" data-testid={`text-reason-title-${index}`}>
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
