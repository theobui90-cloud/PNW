import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  useSubscribeToNewsletter, 
  useGetNewsletterStats,
  getGetNewsletterStatsQueryKey,
  NewsletterSubscribeRequestInterestsItem,
} from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { MapPin, Mail, Instagram, DollarSign, ShoppingBag, Laptop, HeartPulse, Coffee, Package, GraduationCap, ArrowRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Link } from "wouter";
import { SCHOLARSHIP_CATEGORIES } from "@/data/scholarships";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  gradeLevel: z.string().optional(),
  interests: z.array(z.nativeEnum(NewsletterSubscribeRequestInterestsItem)).min(1, "Select at least one interest"),
});

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { data: stats } = useGetNewsletterStats({ query: { queryKey: getGetNewsletterStatsQueryKey() } });
  const subscribeMutation = useSubscribeToNewsletter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      gradeLevel: "",
      interests: [
        NewsletterSubscribeRequestInterestsItem.scholarships,
        NewsletterSubscribeRequestInterestsItem.internships
      ],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    subscribeMutation.mutate({ data: values }, {
      onSuccess: () => {
        setIsSubscribed(true);
      }
    });
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-pnw-cream text-pnw-black font-sans selection:bg-pnw-sage selection:text-pnw-white overflow-x-hidden">
      
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-pnw-white/95 backdrop-blur-md border-b border-pnw-sage/15 px-8 h-16 flex items-center justify-between">
        <div className="font-serif text-xl font-bold text-pnw-forest tracking-tight cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          PNW <span className="text-pnw-sage">Pathways</span>
        </div>
        <ul className="hidden md:flex gap-1 list-none">
          <li><button onClick={() => scrollTo('mission')} className="text-[13px] font-medium text-pnw-forest px-3 py-1.5 rounded-full hover:bg-pnw-mist hover:text-pnw-sage transition-all uppercase tracking-wide">Mission</button></li>
          <li><button onClick={() => scrollTo('team')} className="text-[13px] font-medium text-pnw-forest px-3 py-1.5 rounded-full hover:bg-pnw-mist hover:text-pnw-sage transition-all uppercase tracking-wide">Team</button></li>
          <li><button onClick={() => scrollTo('scholarships')} className="text-[13px] font-medium text-pnw-forest px-3 py-1.5 rounded-full hover:bg-pnw-mist hover:text-pnw-sage transition-all uppercase tracking-wide">Scholarships</button></li>
          <li><button onClick={() => scrollTo('opportunities')} className="text-[13px] font-medium text-pnw-forest px-3 py-1.5 rounded-full hover:bg-pnw-mist hover:text-pnw-sage transition-all uppercase tracking-wide">Opportunities</button></li>
          <li><button onClick={() => scrollTo('jobs')} className="text-[13px] font-medium text-pnw-forest px-3 py-1.5 rounded-full hover:bg-pnw-mist hover:text-pnw-sage transition-all uppercase tracking-wide">Jobs</button></li>
          <li><button onClick={() => scrollTo('newsletter')} className="text-[13px] font-medium px-3 py-1.5 rounded-full transition-all uppercase tracking-wide bg-pnw-forest text-pnw-cream hover:bg-pnw-sage hover:text-pnw-white ml-2">Newsletter</button></li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="home" className="min-h-[100dvh] bg-pnw-forest flex flex-col items-center justify-center text-center px-8 pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at 30% 60%, rgba(138,171,142,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(201,168,76,0.08) 0%, transparent 50%)'
        }}></div>
        
        <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-pnw-moss mb-6 relative">Est. 2026 · Pacific Northwest</p>
        
        <div className="w-[140px] h-[140px] rounded-full border-2 border-pnw-moss/30 flex items-center justify-center mx-auto mb-8 bg-white/5 relative">
          <div className="font-serif text-pnw-cream text-center leading-none">
            <span className="text-[2.2rem] font-black block">PNW</span>
            <span className="text-[0.7rem] text-pnw-moss block my-0.5">×</span>
            <span className="text-[0.95rem] font-bold block tracking-wider">Pathways</span>
          </div>
        </div>

        <h1 className="font-serif text-clamp-hero font-black text-pnw-cream leading-[0.95] tracking-tight mb-6 relative z-10 text-[clamp(2.8rem,7vw,5.5rem)]">
          Every Student<br/>Deserves a <em className="italic text-pnw-moss">Pathway</em>
        </h1>

        <p className="text-[1.15rem] text-pnw-cream/75 max-w-[560px] leading-[1.65] mx-auto mb-10 z-10" style={{ fontFamily: "var(--app-font-body-serif)" }}>
          Connecting underrepresented and underprivileged students with scholarships, internships, mentorship, and careers across the Pacific Northwest.
        </p>

        <div className="flex gap-3 justify-center flex-wrap mb-12 z-10">
          <span className="border border-pnw-moss/40 rounded-full px-4 py-1.5 text-[0.78rem] font-medium text-pnw-moss tracking-wider uppercase">Scholarships</span>
          <span className="border border-pnw-moss/40 rounded-full px-4 py-1.5 text-[0.78rem] font-medium text-pnw-moss tracking-wider uppercase">Consulting</span>
          <span className="border border-pnw-moss/40 rounded-full px-4 py-1.5 text-[0.78rem] font-medium text-pnw-moss tracking-wider uppercase">Mentoring</span>
          <span className="border border-pnw-moss/40 rounded-full px-4 py-1.5 text-[0.78rem] font-medium text-pnw-moss tracking-wider uppercase">Equal Opportunity for All</span>
        </div>

        <div className="flex gap-4 justify-center flex-wrap z-10">
          <Button onClick={() => scrollTo('newsletter')} className="bg-pnw-cream text-pnw-forest hover:bg-pnw-gold rounded-full px-8 py-6 text-sm font-semibold tracking-wide transition-all shadow-none">
            Join Our Newsletter
          </Button>
          <Button onClick={() => scrollTo('mission')} variant="outline" className="bg-transparent text-pnw-cream border-pnw-cream/30 hover:border-pnw-moss hover:text-pnw-moss hover:bg-transparent rounded-full px-8 py-6 text-sm font-medium transition-all shadow-none">
            Learn More
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-pnw-cream/30 text-[0.7rem] tracking-[0.15em] uppercase flex flex-col items-center gap-2">
          <motion.div 
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-10 bg-gradient-to-b from-pnw-moss/50 to-transparent"
          />
          Scroll
        </div>
      </section>

      {/* MISSION */}
      <section id="mission" className="py-24 px-8 bg-pnw-white">
        <div className="max-w-[1100px] mx-auto">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-sage mb-3">
            Our Purpose
          </motion.p>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-pnw-forest tracking-tight mb-4">
            A Bridge to Opportunity
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-center mt-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <blockquote className="text-[1.5rem] italic text-pnw-forest leading-[1.55] border-l-4 border-pnw-sage pl-6" style={{ fontFamily: "var(--app-font-body-serif)", fontWeight: 500 }}>
                "Our mission at PNW Pathways is to be a bridge connecting underprivileged and unrepresented students to opportunities that can help them find their true passion and claim unclaimed scholarships."
              </blockquote>
              <p className="mt-6 text-[1.05rem] text-[#555] leading-[1.7]" style={{ fontFamily: "var(--app-font-body-serif)" }}>
                We believe that where you come from should never determine where you can go. PNW Pathways exists to make sure every student in the Pacific Northwest has access to the resources, mentors, and opportunities they need to thrive.
              </p>
              <div className="mt-8 flex gap-6 flex-wrap">
                <a href="mailto:pathwaysinnovation@gmail.com" className="flex items-center gap-2 text-pnw-sage text-[0.85rem] font-medium hover:text-pnw-forest transition-colors">
                  <Mail className="w-4 h-4" /> pathwaysinnovation@gmail.com
                </a>
                <a href="https://instagram.com/pnw.pathways" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-pnw-sage text-[0.85rem] font-medium hover:text-pnw-forest transition-colors">
                  <Instagram className="w-4 h-4" /> @pnw.pathways
                </a>
              </div>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="grid grid-cols-2 gap-6">
              <div className="bg-pnw-cream rounded-2xl p-6 border border-pnw-sage/10">
                <div className="font-serif text-4xl font-black text-pnw-forest leading-none">$1B+</div>
                <div className="text-[0.8rem] text-[#888] mt-2">Unclaimed scholarships annually nationwide</div>
              </div>
              <div className="bg-pnw-cream rounded-2xl p-6 border border-pnw-sage/10">
                <div className="font-serif text-4xl font-black text-pnw-forest leading-none">40%</div>
                <div className="text-[0.8rem] text-[#888] mt-2">Of eligible students never apply for aid</div>
              </div>
              <div className="bg-pnw-cream rounded-2xl p-6 border border-pnw-sage/10">
                <div className="font-serif text-4xl font-black text-pnw-forest leading-none">PNW</div>
                <div className="text-[0.8rem] text-[#888] mt-2">Serving the Pacific Northwest community</div>
              </div>
              <div className="bg-pnw-cream rounded-2xl p-6 border border-pnw-sage/10">
                <div className="font-serif text-4xl font-black text-pnw-forest leading-none">2026</div>
                <div className="text-[0.8rem] text-[#888] mt-2">Founded with a mission for equal access</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="py-24 px-8 bg-pnw-cream">
        <div className="max-w-[1100px] mx-auto">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-sage mb-3">
            The People Behind the Mission
          </motion.p>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-pnw-forest tracking-tight mb-4">
            Meet Our Team
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[1.15rem] text-[#555] max-w-[600px] leading-[1.75]" style={{ fontFamily: "var(--app-font-body-serif)" }}>
            We're students, educators, and community advocates united by one belief: every young person deserves a fair shot.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                i: "F", name: "Founder", role: "Executive Director",
                bio: "Visionary behind PNW Pathways, dedicated to dismantling barriers for underrepresented students across the Pacific Northwest."
              },
              {
                i: "S", name: "Scholarship Lead", role: "Scholarship Coordinator",
                bio: "Researches and curates scholarship opportunities, ensuring no eligible student misses out on financial support."
              },
              {
                i: "M", name: "Mentor Coordinator", role: "Mentorship Program",
                bio: "Connects students with mentors who have walked similar paths, providing guidance and professional insight."
              },
              {
                i: "O", name: "Outreach Lead", role: "Community Relations",
                bio: "Builds partnerships with schools, organizations, and businesses to expand our reach and impact across the PNW."
              }
            ].map((member, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} 
                className="bg-pnw-white rounded-[20px] p-8 text-center border border-pnw-sage/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(26,58,42,0.1)]">
                <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-pnw-sage to-pnw-forest mx-auto mb-4 flex items-center justify-center font-serif text-2xl font-bold text-pnw-cream">
                  {member.i}
                </div>
                <div className="font-semibold text-pnw-forest mb-1">{member.name}</div>
                <div className="text-[0.78rem] text-pnw-sage tracking-wider uppercase mb-3">{member.role}</div>
                <div className="text-[0.95rem] text-[#666] leading-[1.6]" style={{ fontFamily: "var(--app-font-body-serif)" }}>{member.bio}</div>
              </motion.div>
            ))}
          </div>
          
          <p className="text-center mt-8 text-[#888] text-[0.95rem] italic" style={{ fontFamily: "var(--app-font-body-serif)" }}>
            Team bios will be updated as our organization grows. Interested in joining? <a href="mailto:pathwaysinnovation@gmail.com" className="text-pnw-sage hover:underline not-italic font-medium">Reach out to us.</a>
          </p>
        </div>
      </section>

      {/* SCHOLARSHIPS */}
      <section id="scholarships" className="py-24 px-8 bg-pnw-forest text-pnw-cream">
        <div className="max-w-[1100px] mx-auto">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-moss mb-3">
            Financial Support
          </motion.p>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-tight mb-4 text-pnw-cream">
            Scholarships
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[1.15rem] text-pnw-cream/75 max-w-[640px] leading-[1.75]" style={{ fontFamily: "var(--app-font-body-serif)" }}>
            We actively research and surface scholarships that often go unclaimed — organized by career field so you can find what fits your future. Click a field to see every opportunity we've curated.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {SCHOLARSHIP_CATEGORIES.map((cat, idx) => {
              const CIcon = cat.icon;
              const totalAmount = cat.scholarships.length;
              return (
                <motion.div
                  key={cat.slug}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={fadeUp}
                  custom={idx}
                >
                  <Link
                    href={`/scholarships/${cat.slug}`}
                    className="group block h-full bg-white/5 border border-pnw-moss/20 rounded-2xl p-6 transition-all duration-300 hover:bg-white/10 hover:border-pnw-moss/45 hover:-translate-y-1"
                    data-testid={`link-category-${cat.slug}`}
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-pnw-moss/15 border border-pnw-moss/25 flex items-center justify-center text-pnw-moss group-hover:bg-pnw-gold/20 group-hover:border-pnw-gold/40 group-hover:text-pnw-gold transition-colors">
                        <CIcon className="w-6 h-6" />
                      </div>
                      <span className="text-[0.7rem] font-semibold tracking-wider uppercase text-pnw-moss/70 mt-2">
                        {totalAmount} listed
                      </span>
                    </div>
                    <div className="font-serif text-[1.2rem] font-bold text-pnw-cream mb-2 leading-snug">
                      {cat.name}
                    </div>
                    <p
                      className="text-[0.95rem] text-pnw-cream/60 leading-snug mb-5"
                      style={{ fontFamily: "var(--app-font-body-serif)" }}
                    >
                      {cat.short}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-pnw-moss text-[0.82rem] font-semibold border-b border-pnw-moss/30 pb-0.5 group-hover:text-pnw-gold group-hover:border-pnw-gold/40 transition-colors">
                      Explore field
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="text-center p-10 border border-dashed border-pnw-moss/30 rounded-2xl mt-8 text-pnw-cream/55 italic text-[1.05rem] leading-relaxed"
            style={{ fontFamily: "var(--app-font-body-serif)" }}>
            New scholarships are added continuously. <button onClick={() => scrollTo('newsletter')} className="not-italic font-semibold text-pnw-moss hover:text-pnw-gold underline-offset-4 hover:underline transition-colors">Sign up for the newsletter</button> to be notified the moment fresh opportunities go live.
          </motion.div>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section id="opportunities" className="py-24 px-8 bg-pnw-white">
        <div className="max-w-[1100px] mx-auto">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-sage mb-3">
            Explore & Experience
          </motion.p>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-pnw-forest tracking-tight mb-4">
            Internships & Tours
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[1.15rem] text-[#555] max-w-[640px] leading-[1.75]" style={{ fontFamily: "var(--app-font-body-serif)" }}>
            Hands-on experiences open doors. Browse internship programs and campus/workplace tours tailored for underrepresented students.
          </motion.p>

          <Tabs defaultValue="internships" className="mt-8">
            <TabsList className="bg-transparent border-b border-pnw-sage/15 w-full justify-start h-auto p-0 rounded-none mb-6">
              <TabsTrigger value="internships" className="px-5 py-2.5 text-[0.85rem] font-semibold text-[#999] data-[state=active]:text-pnw-forest rounded-none border-b-2 border-transparent data-[state=active]:border-pnw-sage data-[state=active]:bg-transparent hover:text-pnw-sage transition-all data-[state=active]:shadow-none">
                Internships
              </TabsTrigger>
              <TabsTrigger value="tours" className="px-5 py-2.5 text-[0.85rem] font-semibold text-[#999] data-[state=active]:text-pnw-forest rounded-none border-b-2 border-transparent data-[state=active]:border-pnw-sage data-[state=active]:bg-transparent hover:text-pnw-sage transition-all data-[state=active]:shadow-none">
                Campus & Workplace Tours
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="internships">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
                {[
                  {
                    org: "Microsoft", title: "LEAP Internship Program",
                    meta: "Redmond, WA · Paid · 12 weeks",
                    desc: "Designed for career-changers and underrepresented candidates. Coding experience in software engineering roles.",
                    link: "https://careers.microsoft.com"
                  },
                  {
                    org: "Amazon", title: "Amazon Future Engineer",
                    meta: "Seattle, WA · Paid · Summer",
                    desc: "Paid internships and scholarships for high school and college students from underserved communities interested in computer science.",
                    link: "https://amazonfutureengineer.com"
                  },
                  {
                    org: "City of Seattle", title: "Summer Youth Employment",
                    meta: "Seattle, WA · Paid · Ages 16–24",
                    desc: "Paid work experience across city departments for young people in Seattle, with priority for youth from low-income families.",
                    link: "https://seattle.gov"
                  },
                  {
                    org: "Boeing", title: "Intern & Co-op Program",
                    meta: "Renton, WA · Paid · Year-round",
                    desc: "Engineering, business, and tech internships with one of the Pacific Northwest's largest employers. Diverse candidates encouraged.",
                    link: "https://boeing.com/careers"
                  }
                ].map((opp, idx) => (
                  <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} 
                    className="border border-pnw-sage/15 rounded-2xl p-6 bg-pnw-cream transition-all duration-300 hover:border-pnw-sage hover:shadow-[0_8px_24px_rgba(26,58,42,0.08)] flex flex-col">
                    <div className="text-[0.72rem] font-semibold tracking-wider uppercase text-pnw-sage mb-1.5">{opp.org}</div>
                    <div className="font-serif text-[1.05rem] font-bold text-pnw-forest mb-1.5">{opp.title}</div>
                    <div className="flex items-center gap-1.5 text-[0.8rem] text-[#888] mb-3">
                      <MapPin className="w-3 h-3" /> {opp.meta}
                    </div>
                    <div className="text-[0.85rem] text-[#666] leading-relaxed mb-4 flex-grow">{opp.desc}</div>
                    <a href={opp.link} target="_blank" rel="noopener noreferrer" className="inline-block bg-pnw-forest text-pnw-cream rounded-full px-4 py-2 text-[0.78rem] font-semibold text-center hover:bg-pnw-sage transition-colors self-start mt-auto">
                      View Program →
                    </a>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tours">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
                {[
                  {
                    org: "University of Washington", title: "Husky Experience Preview",
                    meta: "Seattle, WA · Free · Ongoing",
                    desc: "Campus tours and info sessions tailored for first-generation and underrepresented prospective students.",
                    link: "https://admit.washington.edu"
                  },
                  {
                    org: "Google Seattle", title: "Tech Workplace Visit",
                    meta: "South Lake Union, Seattle · Free",
                    desc: "Arranged visits to Google's Seattle office for underrepresented student groups. Contact us to help coordinate.",
                    link: "mailto:pathwaysinnovation@gmail.com"
                  },
                  {
                    org: "WSU Pullman", title: "Cougar Preview Days",
                    meta: "Pullman, WA · Free",
                    desc: "Washington State University campus visit days with special programming for underrepresented prospective students.",
                    link: "https://admissions.wsu.edu"
                  }
                ].map((opp, idx) => (
                  <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} 
                    className="border border-pnw-sage/15 rounded-2xl p-6 bg-pnw-cream transition-all duration-300 hover:border-pnw-sage hover:shadow-[0_8px_24px_rgba(26,58,42,0.08)] flex flex-col">
                    <div className="text-[0.72rem] font-semibold tracking-wider uppercase text-pnw-sage mb-1.5">{opp.org}</div>
                    <div className="font-serif text-[1.05rem] font-bold text-pnw-forest mb-1.5">{opp.title}</div>
                    <div className="flex items-center gap-1.5 text-[0.8rem] text-[#888] mb-3">
                      <MapPin className="w-3 h-3" /> {opp.meta}
                    </div>
                    <div className="text-[0.85rem] text-[#666] leading-relaxed mb-4 flex-grow">{opp.desc}</div>
                    <a href={opp.link} target="_blank" rel="noopener noreferrer" className="inline-block bg-pnw-forest text-pnw-cream rounded-full px-4 py-2 text-[0.78rem] font-semibold text-center hover:bg-pnw-sage transition-colors self-start mt-auto">
                      {opp.link.includes('mailto') ? 'Request Tour →' : 'Book Tour →'}
                    </a>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* JOBS */}
      <section id="jobs" className="py-24 px-8 bg-pnw-cream">
        <div className="max-w-[1100px] mx-auto">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-sage mb-3">
            Local Employment
          </motion.p>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-pnw-forest tracking-tight mb-4">
            Jobs in the Area
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[1.15rem] text-[#555] max-w-[640px] leading-[1.75]" style={{ fontFamily: "var(--app-font-body-serif)" }}>
            Entry-level and part-time opportunities from employers in the Pacific Northwest who value diverse talent.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {[
              {
                icon: ShoppingBag, company: "REI Co-op", title: "Retail Sales Specialist",
                tags: ["Part-time", "Entry-level", "Seattle"],
                pay: "$18–$21/hr + benefits",
                desc: "Customer-facing role in outdoor retail. Great for students. Flexible scheduling and employee discounts."
              },
              {
                icon: Laptop, company: "T-Mobile", title: "Customer Experience Associate",
                tags: ["Full-time", "Entry-level", "PNW"],
                pay: "$17–$20/hr + commission",
                desc: "Help customers in retail stores. Training provided. Growth opportunities within a large, diverse company."
              },
              {
                icon: HeartPulse, company: "UW Medicine", title: "Patient Services Representative",
                tags: ["Full-time", "Healthcare", "Seattle"],
                pay: "$20–$24/hr",
                desc: "Front-desk and administrative role within a leading healthcare system. Great entry point for healthcare careers."
              },
              {
                icon: Coffee, company: "Starbucks", title: "Barista / Shift Supervisor",
                tags: ["Flexible", "Entry-level", "Multiple Locations"],
                pay: "$17–$22/hr + college tuition benefit",
                desc: "Starbucks offers full tuition coverage through ASU Online for all partners (employees). Excellent for students."
              },
              {
                icon: Package, company: "Amazon", title: "Fulfillment Associate",
                tags: ["Full-time", "Physical", "Kent / Renton"],
                pay: "$18–$22/hr + benefits from day 1",
                desc: "Warehouse and logistics roles with immediate benefits, including career choice tuition program and health insurance."
              },
              {
                icon: GraduationCap, company: "Seattle Public Schools", title: "Paraeducator / Tutor",
                tags: ["Part-time", "Education", "Seattle"],
                pay: "$19–$23/hr",
                desc: "Support teachers in classrooms across Seattle. No degree required. Make a difference while earning income."
              }
            ].map((job, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} 
                className="bg-pnw-white border border-pnw-sage/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(26,58,42,0.1)]">
                <div className="w-11 h-11 rounded-xl bg-pnw-mist flex items-center justify-center text-pnw-sage mb-4">
                  <job.icon className="w-5 h-5" />
                </div>
                <div className="text-[0.72rem] font-semibold tracking-wider uppercase text-pnw-sage">{job.company}</div>
                <div className="font-serif text-[1.05rem] font-bold text-pnw-forest my-1">{job.title}</div>
                <div className="flex flex-wrap gap-1.5 my-2.5">
                  {job.tags.map(tag => (
                    <span key={tag} className="bg-pnw-mist text-pnw-sage text-[0.7rem] font-medium px-2.5 py-0.5 rounded-lg">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-[0.85rem] text-[#777] mb-2">
                  <DollarSign className="w-3.5 h-3.5" /> {job.pay}
                </div>
                <div className="text-[0.82rem] text-[#888] leading-relaxed">{job.desc}</div>
              </motion.div>
            ))}
          </div>
          
          <p className="text-center mt-10 text-[0.85rem] text-[#aaa]">
            Job listings are curated periodically. For the most current openings, <a href="mailto:pathwaysinnovation@gmail.com" className="text-pnw-sage hover:underline">email us</a> or follow us on Instagram <a href="https://instagram.com/pnw.pathways" target="_blank" rel="noopener noreferrer" className="text-pnw-sage hover:underline">@pnw.pathways</a>.
          </p>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="newsletter" className="py-24 px-8 bg-pnw-forest text-pnw-cream">
        <div className="max-w-[680px] mx-auto text-center">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-pnw-moss mb-3">
            Stay in the Loop
          </motion.p>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-tight text-pnw-cream mb-3">
            Join the Newsletter
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-[1.15rem] text-pnw-cream/70 leading-[1.7] mb-2" style={{ fontFamily: "var(--app-font-body-serif)" }}>
            Get scholarships, internships, job postings, and mentorship opportunities delivered directly to your inbox — before deadlines pass.
          </motion.p>
          {stats && stats.totalSubscribers > 0 && (
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-sm font-medium text-pnw-gold mb-8">
              Join {stats.totalSubscribers}+ subscribers
            </motion.p>
          )}
          {!stats || stats.totalSubscribers === 0 ? <div className="mb-8" /> : null}

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} 
            className="bg-white/5 border border-pnw-moss/20 rounded-[24px] p-10 text-left">
            
            {isSubscribed ? (
              <div className="bg-pnw-moss/15 border border-pnw-moss/30 text-pnw-moss rounded-xl p-8 text-center font-medium">
                🎉 You're on the list! Welcome to PNW Pathways. Check your email for confirmation.
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[0.75rem] font-semibold tracking-wider uppercase text-pnw-moss">First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your first name" className="bg-white/5 border-pnw-moss/20 text-pnw-cream placeholder:text-pnw-cream/25 rounded-xl h-12 focus-visible:ring-pnw-sage" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[0.75rem] font-semibold tracking-wider uppercase text-pnw-moss">Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your last name" className="bg-white/5 border-pnw-moss/20 text-pnw-cream placeholder:text-pnw-cream/25 rounded-xl h-12 focus-visible:ring-pnw-sage" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[0.75rem] font-semibold tracking-wider uppercase text-pnw-moss">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="your@email.com" className="bg-white/5 border-pnw-moss/20 text-pnw-cream placeholder:text-pnw-cream/25 rounded-xl h-12 focus-visible:ring-pnw-sage" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gradeLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[0.75rem] font-semibold tracking-wider uppercase text-pnw-moss">School / Grade Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/5 border-pnw-moss/20 text-pnw-cream rounded-xl h-12 focus:ring-pnw-sage">
                              <SelectValue placeholder="Select your level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-pnw-forest border-pnw-moss/20 text-pnw-cream">
                            {[
                              "Middle School (6–8th)",
                              "High School Freshman (9th)",
                              "High School Sophomore (10th)",
                              "High School Junior (11th)",
                              "High School Senior (12th)",
                              "College / University Student",
                              "Parent / Guardian",
                              "Educator / Counselor",
                              "Community Member"
                            ].map(level => (
                              <SelectItem key={level} value={level} className="focus:bg-pnw-sage/20 focus:text-pnw-cream cursor-pointer">{level}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div>
                    <p className="text-[0.75rem] font-semibold tracking-wider uppercase text-pnw-moss mb-3">I'm interested in:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: NewsletterSubscribeRequestInterestsItem.scholarships, label: "Scholarships" },
                        { id: NewsletterSubscribeRequestInterestsItem.internships, label: "Internships" },
                        { id: NewsletterSubscribeRequestInterestsItem.tours, label: "Campus Tours" },
                        { id: NewsletterSubscribeRequestInterestsItem.jobs, label: "Job Opportunities" },
                        { id: NewsletterSubscribeRequestInterestsItem.mentorship, label: "Mentorship" },
                        { id: NewsletterSubscribeRequestInterestsItem.consulting, label: "Consulting & Advice" },
                      ].map((item) => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="interests"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item.id}
                                className="flex flex-row items-center space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value, item.id])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== item.id
                                            )
                                          )
                                    }}
                                    className="border-pnw-moss/40 data-[state=checked]:bg-pnw-sage data-[state=checked]:border-pnw-sage w-4 h-4 rounded-md"
                                  />
                                </FormControl>
                                <FormLabel className="font-normal text-[0.85rem] text-pnw-cream/70 cursor-pointer">
                                  {item.label}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                    </div>
                    {form.formState.errors.interests && (
                      <p className="text-sm font-medium text-destructive mt-2">{form.formState.errors.interests.message}</p>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-pnw-cream text-pnw-forest hover:bg-pnw-gold h-14 rounded-xl text-[0.95rem] font-semibold tracking-wide transition-all"
                    disabled={subscribeMutation.isPending}
                  >
                    {subscribeMutation.isPending ? "Subscribing..." : "Subscribe to Newsletter →"}
                  </Button>
                  
                  <p className="text-[0.75rem] text-pnw-cream/30 text-center">We respect your privacy. No spam, ever. Unsubscribe at any time.</p>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-pnw-black text-pnw-cream/50 py-16 px-8 text-center">
        <div className="max-w-[900px] mx-auto">
          <div className="font-serif text-[1.4rem] font-bold text-pnw-cream mb-2">PNW Pathways</div>
          <div className="text-[1rem] italic mb-8" style={{ fontFamily: "var(--app-font-body-serif)" }}>Equal Opportunity for All · Est. 2026</div>
          
          <ul className="flex gap-6 justify-center flex-wrap mb-8 list-none">
            <li><button onClick={() => scrollTo('mission')} className="text-[0.82rem] text-pnw-cream/40 hover:text-pnw-moss transition-colors">Mission</button></li>
            <li><button onClick={() => scrollTo('team')} className="text-[0.82rem] text-pnw-cream/40 hover:text-pnw-moss transition-colors">Team</button></li>
            <li><button onClick={() => scrollTo('scholarships')} className="text-[0.82rem] text-pnw-cream/40 hover:text-pnw-moss transition-colors">Scholarships</button></li>
            <li><button onClick={() => scrollTo('opportunities')} className="text-[0.82rem] text-pnw-cream/40 hover:text-pnw-moss transition-colors">Opportunities</button></li>
            <li><button onClick={() => scrollTo('jobs')} className="text-[0.82rem] text-pnw-cream/40 hover:text-pnw-moss transition-colors">Jobs</button></li>
            <li><button onClick={() => scrollTo('newsletter')} className="text-[0.82rem] text-pnw-cream/40 hover:text-pnw-moss transition-colors">Newsletter</button></li>
            <li><a href="mailto:pathwaysinnovation@gmail.com" className="text-[0.82rem] text-pnw-cream/40 hover:text-pnw-moss transition-colors">Contact</a></li>
          </ul>
          
          <div className="flex gap-4 justify-center mb-8">
            <a href="https://instagram.com/pnw.pathways" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-pnw-cream/10 flex items-center justify-center text-pnw-cream/40 hover:border-pnw-sage hover:text-pnw-moss transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="mailto:pathwaysinnovation@gmail.com" className="w-10 h-10 rounded-full border border-pnw-cream/10 flex items-center justify-center text-pnw-cream/40 hover:border-pnw-sage hover:text-pnw-moss transition-all">
              <Mail className="w-4 h-4" />
            </a>
          </div>
          
          <div className="text-[0.75rem]">
            © 2026 PNW Pathways. <span className="text-pnw-cream/20">All rights reserved. Scholarships · Consulting · Mentoring.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
