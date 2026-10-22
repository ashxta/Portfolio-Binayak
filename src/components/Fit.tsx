import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { TiltCard } from "@/components/Interactions";
import { inViewSection } from "@/lib/motion";
import { fit } from "@/lib/content";

const Fit = () => (
  <motion.section {...inViewSection} id="fit" className="scroll-mt-24 py-24 sm:py-28">
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="How I work" title="What the work asks for, and where I've done it." intro="Each line is something I've actually built or shipped — with the project to check it against." />
      <div className="grid gap-4">
        {fit.map((f) => (
          <TiltCard key={f.ask} className="glass grid gap-3 p-6 md:grid-cols-12 md:items-start md:gap-8">
            <h3 className="font-display text-xl font-semibold md:col-span-4">{f.ask}</h3>
            <p className="text-[14px] leading-relaxed text-muted-foreground md:col-span-6">{f.proof}</p>
            <span className="mono text-[11px] uppercase tracking-[0.12em] text-accent md:col-span-2 md:text-right">{f.where}</span>
          </TiltCard>
        ))}
      </div>
    </div>
  </motion.section>
);
export default Fit;
