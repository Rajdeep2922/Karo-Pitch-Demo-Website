import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ShoppingBag, Smartphone, Factory, Cloud, Users2, MapPin } from 'lucide-react';

const categories = [
    { name: 'D2C Brands', icon: ShoppingBag, color: 'from-pink-500 to-rose-500' },
    { name: 'Consumer Startups', icon: Smartphone, color: 'from-blue-500 to-cyan-500' },
    { name: 'MSMEs', icon: Factory, color: 'from-orange-500 to-amber-500' },
    { name: 'SaaS Startups', icon: Cloud, color: 'from-indigo-500 to-violet-500' },
    { name: 'Manufacturing', icon: Users2, color: 'from-emerald-500 to-teal-500' },
    { name: 'Bharat-Focused', icon: MapPin, color: 'from-red-500 to-orange-500' },
];

const CategoryCard = ({ category }) => {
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
                hidden: { opacity: 0, scale: 0.9 },
                show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } }
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                mouseX.set(0);
                mouseY.set(0);
            }}
            className="relative group rounded-3xl bg-dark-800/80 backdrop-blur-xl border border-dark-700/50 p-8 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-center items-center text-center h-48"
            whileHover={{ y: -8 }}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.1),
              transparent 80%
            )
          `,
                }}
            />

            {/* Dynamic gradient hover border */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none bg-gradient-to-br ${category.color} transition-opacity duration-500`} />

            <div className="relative z-10 flex flex-col items-center">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-dark-700 shadow-inner flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-dark-600 transition-all duration-500 text-gray-300 group-hover:text-white`}>
                    <category.icon size={28} className="drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-colors duration-500" />
                </div>
                <h3 className="text-xl font-bold text-white font-poppins">{category.name}</h3>
            </div>
        </motion.div>
    );
};

export default function WhoCanApply() {
    return (
        <section className="py-24 bg-dark-900 border-t border-dark-800 relative overflow-hidden">

            {/* Background decoration */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
                <div className="w-[600px] h-[600px] rounded-full bg-primary-600/10 blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, filter: 'blur(10px)' }}
                        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Who Can Apply
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-xl text-gray-400"
                    >
                        We're looking for passionate founders building scalable businesses across these key sectors.
                    </motion.p>
                </div>

                <motion.div
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {categories.map((category) => (
                        <CategoryCard key={category.name} category={category} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
