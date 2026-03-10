import { motion } from 'framer-motion';
import { ArrowUpRight, Leaf, Tractor, Zap } from 'lucide-react';

const startups = [
    {
        name: 'EcoCart',
        category: 'D2C Sustainability',
        description: 'Sustainable packaging solutions for modern e-commerce brands, reducing plastic waste by 80%.',
        logo: Leaf,
        logoBg: 'bg-green-500/10 text-green-400 border border-green-500/20',
        metrics: { traction: '10k+ Orders', raised: 'Seed' }
    },
    {
        name: 'FarmBridge',
        category: 'AgriTech',
        description: 'Connecting farmers directly with retailers to eliminate middlemen and increase income.',
        logo: Tractor,
        logoBg: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
        metrics: { traction: '5k+ Farmers', raised: 'Pre-Seed' }
    },
    {
        name: 'QuickServe',
        category: 'SaaS',
        description: 'Smart order and inventory management system for quick-service restaurants.',
        logo: Zap,
        logoBg: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
        metrics: { traction: '500+ Outlets', raised: 'Series A' }
    },
];

export default function FeaturedStartups() {
    return (
        <section id="startups" className="py-24 bg-dark-900 border-t border-dark-800 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_70%)] pointer-events-none" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, filter: 'blur(10px)' }}
                        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins"
                    >
                        Featured Startups
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-xl text-gray-400"
                    >
                        Discover some of the incredible companies that have pitched on our platform.
                    </motion.p>
                </div>

                <motion.div
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {startups.map((startup) => (
                        <motion.div
                            key={startup.name}
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
                            }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-dark-800 rounded-[2rem] p-px border border-transparent hover:bg-gradient-to-br hover:from-primary-500 hover:to-secondary-500 transition-all duration-500 shadow-sm hover:shadow-[0_20px_40px_rgba(99,102,241,0.15)]"
                        >
                            <div className="bg-dark-800/90 backdrop-blur-xl rounded-[1.8rem] h-full p-8 flex flex-col justify-between border border-white/5 relative z-10">
                                <div>
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`w-16 h-16 rounded-2xl ${startup.logoBg} flex items-center justify-center text-3xl shadow-sm group-hover:scale-105 transition-transform`}>
                                            <startup.logo size={32} strokeWidth={2} />
                                        </div>
                                        <span className="inline-flex items-center gap-1 bg-dark-700 border border-dark-600 text-gray-300 px-3 py-1 rounded-full text-xs font-semibold group-hover:bg-primary-500/20 group-hover:text-primary-400 group-hover:border-primary-500/30 transition-colors">
                                            {startup.category}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-3 font-poppins">{startup.name}</h3>
                                    <p className="text-gray-400 mb-8 line-clamp-3">{startup.description}</p>
                                </div>

                                <div className="pt-6 border-t border-dark-700 flex items-center justify-between">
                                    <div className="flex gap-4 text-sm font-medium">
                                        <div className="text-white">{startup.metrics.traction}</div>
                                        <div className="w-px h-4 bg-dark-600 self-center"></div>
                                        <div className="text-primary-400">{startup.metrics.raised}</div>
                                    </div>
                                    <button className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-gray-400 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                        <ArrowUpRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="mt-16 text-center">
                    <motion.a
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        href="#startups"
                        className="inline-flex items-center gap-2 font-medium text-primary-400 hover:text-primary-300 hover:underline underline-offset-4"
                    >
                        View all startups <ArrowUpRight size={18} />
                    </motion.a>
                </div>

            </div>
        </section>
    );
}
