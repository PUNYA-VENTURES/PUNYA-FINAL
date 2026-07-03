import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import employeeGiftImg from "@/assets/73b6e29a-3b26-4794-8ff8-51c343c90c3b.png";
import bulkOrdersImg from "@/assets/8f5f8447-a55d-41de-be02-c84b3b9e2a2c.png";
import calendarDateImg from "@/assets/e6e08274-fd90-4a63-9909-dc8be88b37c5 (1).png";
import businessTechImg from "@/assets/d7fc48bf-9b41-4ca2-b469-9e77c15cbfdc.png";
import lifestyleWellnessImg from "@/assets/1737fcae-24de-4c8b-9d41-ed1fe292852e.png";

import trainingImg1 from "@/assets/cat-training.jpg";
import trainingImg2 from "@/assets/cat-executive.jpg";
import trainingImg3 from "@/assets/cat-office.jpg";

const giftingPanels = [
  {
    title: "Employee Gifts",
    image: employeeGiftImg,
  },
  {
    title: "Bulk Orders",
    image: bulkOrdersImg,
  },
  {
    title: "Calendar Special Dates",
    image: calendarDateImg,
  },
  {
    title: "Business Gifts & Tech Gifts",
    image: businessTechImg,
  },
  {
    title: "Lifestyle & Wellness",
    image: lifestyleWellnessImg,
  },
];

const trainingShowcase = [
  {
    title: "Corporate Training",
    image: trainingImg1,
  },
  {
    title: "Team Workshops",
    image: trainingImg2,
  },
  {
    title: "Leadership Sessions",
    image: trainingImg3,
  },
  {
    title: "Employee Engagement",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
];

function usePanelCycle(length: number, delayMs: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || length <= 1) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % length);
    }, delayMs + 300);
    return () => window.clearTimeout(timer);
  }, [active, delayMs, length, paused]);

  return { active, setActive, paused, setPaused };
}

export function WhyChooseUs() {
  const { active, setActive, paused, setPaused } = usePanelCycle(giftingPanels.length, 800);

  return (
    <section className="bg-[#F7F3EE] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <p className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.18em] text-cream">
              WHY CHOOSE US
            </p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_440px] items-start justify-center">
          <div>
            <div className="flex h-[309px] gap-1.5 overflow-x-auto overflow-y-hidden rounded-none pb-2 sm:gap-1.5">
              {giftingPanels.map((panel, index) => {
                const isActive = active === index;
                const width = isActive ? 200 : 85;
                return (
                  <motion.button
                    key={panel.title}
                    type="button"
                    onMouseEnter={() => {
                      setPaused(true);
                      setActive(index);
                    }}
                    onMouseLeave={() => setPaused(false)}
                    animate={{ width }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="relative flex-shrink-0 overflow-hidden bg-slate-900 rounded-none shadow-soft"
                    style={{ height: 309 }}
                  >
                    <img
                      src={panel.image}
                      alt={panel.title}
                      className="h-full w-full object-cover"
                    />
                    <motion.div
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                    />
                    <motion.div
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      className="absolute bottom-4 left-4 right-4 text-left text-white"
                          >
                            <p className="text-[11px] uppercase tracking-[0.4em] text-white">
                        {panel.title}
                      </p>
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-none border border-[#D9CEC1] shadow-soft bg-[#1E2030]">
            <div className="relative h-[309px] overflow-hidden">
              <motion.div
                className="space-y-0"
                animate={{ y: ["0%", "-50%"] }}
                transition={{ duration: 36, ease: "linear", repeat: Infinity }}
              >
                {[...trainingShowcase, ...trainingShowcase].map((item, index) => (
                  <div
                    key={`${item.title}-${index}`}
                    className="relative h-[309px] w-full overflow-hidden"
                  >
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 text-left text-cream">
                      <p className="text-[11px] uppercase tracking-[0.35em] text-cream">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
