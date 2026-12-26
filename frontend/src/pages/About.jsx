import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    number: "01",
    label: "Considered style",
    title: "Fewer, better pieces.",
    description:
      "Timeless shapes with a modern point of view. Chosen to be worn, loved, and worn again.",
  },
  {
    number: "02",
    label: "Everyday comfort",
    title: "Easy by nature.",
    description:
      "Breathable fabrics and relaxed fits. Because the best clothes feel as good as they look.",
  },
  {
    number: "03",
    label: "Honest value",
    title: "Good style, fairly priced.",
    description:
      "A small collection with thoughtful prices. No inflated promises. Just pieces worth keeping.",
  },
];

const About = () => {
  return (
    <div className="bg-warm-ivory">
      <div className="mx-auto max-w-[1600px] px-6 py-8 sm:px-[4.5vw] sm:py-10">
        <section className="about-story-grid">
          <div>
            <figure className="aspect-square overflow-hidden bg-[#e8e1d5]">
              <img
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85"
                alt="A model in a light floral dress in natural light"
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </figure>
            <p className="mt-4 font-serif text-[13px] leading-relaxed text-forest sm:text-[14px]">
              A wardrobe that feels like you. That’s VELMORA.
            </p>
          </div>

          <div className="flex flex-col justify-center py-2 sm:py-0">
            <p className="text-[9px] tracking-[0.14em] text-warm-gray">
              OUR STORY
            </p>
            <h1 className="mt-5 font-serif text-[34px] leading-[1.12] text-forest sm:text-[40px] lg:text-[48px]">
              Less noise.
              <br />
              More you.
            </h1>
            <h2 className="mt-5 font-serif text-[18px] leading-snug text-charcoal sm:text-[19px]">
              Clothes for the everyday.
              <br />
              Not just the occasion.
            </h2>
            <p className="mt-5 text-[12px] leading-[1.7] text-warm-gray">
              VELMORA began with a simple idea: getting dressed should feel
              good. We’re a small, independent boutique bringing together
              thoughtful pieces for real life.
            </p>
            <p className="mt-5 text-[12px] leading-[1.7] text-warm-gray">
              We look for natural textures, easy shapes, and the kind of
              quality you can feel. Considered clothing, fairly priced — made
              to fit into your wardrobe, not replace it.
            </p>
            <Link
              to="/men"
              className="mt-7 inline-flex min-h-10 w-fit items-center gap-3 bg-forest px-6 text-[11px] text-white transition-colors hover:bg-forest-hover"
            >
              Explore the collection <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </section>

        <section
          aria-label="What guides us"
          className="about-values-grid mt-10 sm:mt-12"
        >
          {values.map((value) => (
            <article
              key={value.number}
              className="border-t border-[#e7e3dc] pt-4"
            >
              <p className="text-[9px] tracking-[0.1em] text-warm-gray uppercase">
                {value.number} / {value.label}
              </p>
              <h2 className="mt-4 font-serif text-[18px] leading-snug text-forest">
                {value.title}
              </h2>
              <p className="mt-3 max-w-[340px] text-[11px] leading-[1.65] text-warm-gray">
                {value.description}
              </p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};

export default About;
