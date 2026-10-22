import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { inViewSection, rise } from "@/lib/motion";
import { profile } from "@/lib/content";

const focus = [
  { label: "Tools for non-technical users", body: "An internal HR portal on ASP, Python and Oracle — built for the people who use it, inside the constraints of legacy systems." },
  { label: "Applied ML you can explain", body: "Pipelines from data ingestion to feature engineering to SHAP, so the model's reasoning is readable by the team acting on it." },
  { label: "Shipped, not parked", body: "Live deployments, dashboards and demos — build it, put it where people can reach it, iterate." },
];

const About = () => (
  <motion.section {...inViewSection} id="about" className="scroll-mt-24 py-24 sm:py-28">
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="About" title="Turning data into useful decisions." />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="space-y-5 md:col-span-6">
          {profile.summary.map((p) => (
            <motion.p key={p} variants={rise} className="text-[17px] leading-relaxed">{p}</motion.p>
          ))}
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <motion.p variants={rise} className="eyebrow mb-5">What I focus on</motion.p>
          <dl className="space-y-5">
            {focus.map((f) => (
              <motion.div key={f.label} variants={rise} className="border-t border-border pt-4">
                <dt className="font-display text-base font-semibold">{f.label}</dt>
                <dd className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{f.body}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </motion.section>
);

export default About;
