import { useEffect } from "react";
import { useParams, useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, ExternalLink, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCategoryBySlug, SCHOLARSHIP_CATEGORIES } from "@/data/scholarships";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function ScholarshipCategory() {
  const params = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();
  const category = getCategoryBySlug(params.slug ?? "");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [params.slug]);

  if (!category) {
    return (
      <div className="min-h-screen bg-pnw-cream flex flex-col items-center justify-center px-8 text-center">
        <p className="text-pnw-sage text-xs font-semibold tracking-[0.2em] uppercase mb-3">
          Not Found
        </p>
        <h1 className="font-serif text-4xl text-pnw-forest mb-4">
          That scholarship field doesn't exist
        </h1>
        <p className="text-lg text-pnw-ink mb-8 max-w-md leading-relaxed" style={{ fontFamily: "var(--app-font-body-serif)" }}>
          We may not have added this category yet — or you followed an old link.
        </p>
        <Button
          onClick={() => setLocation("/")}
          className="bg-pnw-forest text-pnw-cream hover:bg-pnw-sage rounded-full px-6 py-5"
          data-testid="button-back-home"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back home
        </Button>
      </div>
    );
  }

  const Icon = category.icon;
  const otherCategories = SCHOLARSHIP_CATEGORIES.filter(
    (c) => c.slug !== category.slug,
  );

  return (
    <div className="min-h-screen bg-pnw-cream text-pnw-black font-sans selection:bg-pnw-sage selection:text-pnw-white overflow-x-hidden">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-pnw-white/95 backdrop-blur-md border-b border-pnw-sage/15 px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl font-bold text-pnw-forest tracking-tight cursor-pointer"
          data-testid="link-nav-home"
        >
          PNW <span className="text-pnw-sage">Pathways</span>
        </Link>
        <Link
          href="/#scholarships"
          className="text-[13px] font-medium text-pnw-forest px-3 py-1.5 rounded-full hover:bg-pnw-mist hover:text-pnw-sage transition-all uppercase tracking-wide flex items-center gap-1.5"
          data-testid="link-back-scholarships"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All Scholarships
        </Link>
      </nav>

      {/* HEADER */}
      <section className="bg-pnw-forest text-pnw-cream px-8 pt-32 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 30% 60%, rgba(138,171,142,0.18) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(201,168,76,0.10) 0%, transparent 50%)",
          }}
        />
        <div className="max-w-[1100px] mx-auto relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-14 h-14 rounded-2xl bg-pnw-moss/15 border border-pnw-moss/25 flex items-center justify-center text-pnw-moss">
              <Icon className="w-7 h-7" />
            </div>
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-moss">
              Scholarship Field
            </p>
          </motion.div>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-black leading-[1.05] tracking-tight text-pnw-cream mb-4"
            data-testid="heading-category-name"
          >
            {category.name}
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[1.15rem] text-pnw-cream/70 max-w-[680px] leading-[1.7] mb-8"
            style={{ fontFamily: "var(--app-font-body-serif)" }}
          >
            {category.blurb}
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-white/5 border border-pnw-moss/20 rounded-full px-4 py-2"
          >
            <span className="w-2 h-2 rounded-full bg-pnw-gold" />
            <span className="text-sm text-pnw-cream/80">
              {category.scholarships.length} active opportunit
              {category.scholarships.length === 1 ? "y" : "ies"}
            </span>
          </motion.div>
        </div>
      </section>

      {/* SCHOLARSHIP LIST */}
      <section className="py-20 px-8 bg-pnw-cream">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {category.scholarships.map((schol, idx) => (
              <motion.div
                key={schol.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                className="bg-pnw-white border border-pnw-sage/15 rounded-2xl p-7 transition-all duration-300 hover-elevate active-elevate-2 flex flex-col"
                data-testid={`card-scholarship-${idx}`}
              >
                {schol.tag && (
                  <span className="self-start inline-block bg-pnw-sage/10 text-pnw-sage text-[0.7rem] font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                    {schol.tag}
                  </span>
                )}
                <div className="font-serif text-[1.25rem] font-bold text-pnw-forest mb-2 leading-snug">
                  {schol.name}
                </div>
                <div className="text-[1.4rem] font-bold text-pnw-gold mb-3">
                  {schol.amount}
                </div>
                <p
                  className="text-[1rem] text-pnw-ink leading-relaxed mb-5 flex-grow"
                  style={{ fontFamily: "var(--app-font-body-serif)" }}
                >
                  {schol.desc}
                </p>
                <div className="flex items-center gap-2 text-[0.8rem] text-pnw-ink-soft mb-4">
                  <Calendar className="w-3.5 h-3.5" /> Deadline: {schol.deadline}
                </div>
                <a
                  href={schol.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-1.5 bg-pnw-forest text-pnw-cream rounded-full px-5 py-2.5 text-[0.82rem] font-semibold hover:bg-pnw-sage transition-colors"
                  data-testid={`link-apply-${idx}`}
                >
                  Apply / Learn More <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="mt-12 p-8 border border-dashed border-pnw-sage/30 rounded-2xl text-center"
          >
            <p
              className="text-[1.05rem] text-pnw-ink leading-relaxed mb-4"
              style={{ fontFamily: "var(--app-font-body-serif)" }}
            >
              Found a scholarship in {category.name.toLowerCase()} we should
              add? Tell us — we'll vet it and share it with the community.
            </p>
            <a
              href="mailto:pathwaysinnovation@gmail.com"
              className="inline-flex items-center gap-1.5 text-pnw-sage font-semibold text-sm hover:text-pnw-forest"
              data-testid="link-suggest-scholarship"
            >
              <Mail className="w-4 h-4" /> Suggest a scholarship
            </a>
          </motion.div>
        </div>
      </section>

      {/* OTHER FIELDS */}
      <section className="py-20 px-8 bg-pnw-white">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-sage mb-3">
            Keep Exploring
          </p>
          <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight text-pnw-forest tracking-tight mb-10">
            Other Scholarship Fields
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherCategories.map((c) => {
              const CIcon = c.icon;
              return (
                <Link
                  key={c.slug}
                  href={`/scholarships/${c.slug}`}
                  className="group block bg-pnw-cream border border-pnw-sage/15 rounded-2xl p-6 hover-elevate active-elevate-2 transition-all"
                  data-testid={`link-other-category-${c.slug}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-pnw-mist flex items-center justify-center text-pnw-sage group-hover:bg-pnw-sage group-hover:text-pnw-cream transition-colors">
                      <CIcon className="w-5 h-5" />
                    </div>
                    <span className="text-[0.7rem] font-semibold uppercase tracking-wider text-pnw-sage">
                      {c.scholarships.length} listed
                    </span>
                  </div>
                  <div className="font-serif text-[1.1rem] font-bold text-pnw-forest mb-1">
                    {c.name}
                  </div>
                  <p
                    className="text-[0.95rem] text-pnw-ink leading-snug"
                    style={{ fontFamily: "var(--app-font-body-serif)" }}
                  >
                    {c.short}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-pnw-black text-pnw-cream/50 py-14 px-8 text-center">
        <div className="max-w-[900px] mx-auto">
          <Link
            href="/"
            className="font-serif text-[1.4rem] font-bold text-pnw-cream mb-2 inline-block"
            data-testid="link-footer-home"
          >
            PNW Pathways
          </Link>
          <div
            className="text-[1rem] italic mb-6"
            style={{ fontFamily: "var(--app-font-body-serif)" }}
          >
            Equal Opportunity for All · Est. 2026
          </div>
          <div className="flex gap-4 justify-center mb-6">
            <a
              href="https://instagram.com/pnw.pathways"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-pnw-cream/10 flex items-center justify-center text-pnw-cream/40 hover:border-pnw-sage hover:text-pnw-moss transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="mailto:pathwaysinnovation@gmail.com"
              className="w-10 h-10 rounded-full border border-pnw-cream/10 flex items-center justify-center text-pnw-cream/40 hover:border-pnw-sage hover:text-pnw-moss transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
          <div className="text-[0.75rem]">
            © 2026 PNW Pathways.{" "}
            <span className="text-pnw-cream/20">All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
