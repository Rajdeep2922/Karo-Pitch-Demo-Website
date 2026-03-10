import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { FileSpreadsheet, SendToBack, UsersRound, Rocket } from 'lucide-react';

const steps = [
    {
        title: 'Apply with your pitch deck',
        description: 'Submit your startup details, deck, and traction metrics securely.',
        icon: FileSpreadsheet,
    },
    {
        title: 'Get shortlisted by KaroStartup',
        description: 'Our analyst team reviews applications for viability and scale.',
        icon: SendToBack,
    },
    {
        title: 'Pitch live to investors',
        description: 'Present your vision to a curated panel of top angels and VCs.',
        icon: UsersRound,
    },
    {
        title: 'Raise funding & scale',
        description: 'Close your round with high-conviction investors and smart capital.',
        icon: Rocket,
    },
];

const TiltCard = ({ step, index }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left - width / 2);
        mouseY.set(clientY - top - height / 2);
    }

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                mouseX.set(0);
                mouseY.set(0);
            }}
            className="relative group rounded-[2rem] bg-dark-800/80 backdrop-blur-xl border border-dark-700/50 p-8 shadow-sm hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 transform-gpu overflow-hidden"
            style={{
                transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.02 }}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(139, 92, 246, 0.2),
              transparent 80%
            )
          `,
                }}
            />
            {/* Animated Gradient Border */}
            <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent bg-[linear-gradient(theme(colors.dark.800),theme(colors.dark.800))] [background-clip:padding-box] before:absolute before:inset-0 before:-z-10 before:rounded-[2rem] before:bg-gradient-to-r before:from-primary-500 before:via-secondary-500 before:to-primary-500 before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-500 before:[background-size:200%_auto] before:animate-gradient" />

            <div className="relative z-10 flex flex-col h-full transform-gpu" style={{ transform: "translateZ(30px)" }}>
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-dark-700/50 backdrop-blur-md border border-dark-600 flex items-center justify-center mb-8 group-hover:bg-gradient-to-br group-hover:from-primary-500 group-hover:to-secondary-500 group-hover:border-transparent text-gray-400 group-hover:text-white transition-all duration-500 shadow-inner group-hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] group-hover:-translate-y-2">
                    <step.icon size={30} strokeWidth={1.5} className="transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-dark-700 text-primary-400 font-bold text-sm border border-dark-600 group-hover:bg-primary-500/20 group-hover:border-primary-500/50 transition-colors">
                        {index + 1}
                    </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-poppins">{step.title}</h3>
                <p className="text-gray-400 font-medium text-lg leading-relaxed flex-grow">{step.description}</p>
            </div>
        </motion.div>
    );
};

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-dark-900 border-t border-dark-800 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05),transparent_70%)] pointer-events-none" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, filter: 'blur(10px)' }}
                        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        How It Works
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-xl text-gray-400"
                    >
                        A streamlined process designed to get founders in front of the right investors quickly.
                    </motion.p>
                </div>

                <motion.div
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {steps.map((step, idx) => (
                        <TiltCard key={step.title} step={step} index={idx} />
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
