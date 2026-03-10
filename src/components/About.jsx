import { motion } from 'framer-motion';
import { Target, Compass, Users } from 'lucide-react';

export default function About() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
    };

    return (
        <section id="about" className="py-24 bg-dark-900 border-t border-dark-800 overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="space-y-8"
                    >
                        <motion.div variants={item}>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                What is Karo Pitch?
                            </h2>
                            <div className="w-20 h-1.5 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
                        </motion.div>

                        <motion.div variants={item} className="space-y-6 text-lg text-gray-400">
                            <p>
                                Thousands of founders across India are building incredible businesses in D2C, MSME, tech, and manufacturing sectors. However, many struggle to access investors, mentorship, and visibility.
                            </p>
                            <p>
                                Karo Pitch bridges this gap by creating a platform where promising startups can pitch their ideas directly to investors through curated pitch events and an online startup discovery platform.
                            </p>
                        </motion.div>

                        <motion.div variants={item} className="bg-dark-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-dark-700 flex gap-4 items-start">
                            <div className="bg-primary-900/50 p-3 rounded-xl text-primary-400 shrink-0 border border-primary-800">
                                <Target size={24} />
                            </div>
                            <div>
                                <h4 className="font-poppins font-semibold text-white mb-1">Our Mission</h4>
                                <p className="text-gray-400 font-medium italic">
                                    "Making startup funding accessible to founders across Bharat."
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Stats/Graphics */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: 'spring' }}
                        className="relative lg:pl-10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/50 to-secondary-900/50 rounded-[2.5rem] transform rotate-3 scale-105 blur-[2px]" />
                        <div className="relative bg-dark-800/80 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] shadow-2xl border border-dark-700/50 space-y-10">

                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:scale-110 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-all shadow-[0_0_15px_rgba(59,130,246,0.1)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                                    <Compass size={32} />
                                </div>
                                <div>
                                    <h5 className="text-2xl font-bold text-white">Bharat Focus</h5>
                                    <p className="text-gray-400 mt-1">Empowering Tier 2 & 3 city founders</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-2xl flex items-center justify-center shrink-0 border border-purple-500/20 group-hover:scale-110 group-hover:bg-purple-500/20 group-hover:border-purple-500/30 transition-all shadow-[0_0_15px_rgba(168,85,247,0.1)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                                    <Users size={32} />
                                </div>
                                <div>
                                    <h5 className="text-2xl font-bold text-white">10k+ Network</h5>
                                    <p className="text-gray-400 mt-1">Investors, mentors, and builders</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-500/20 group-hover:scale-110 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/30 transition-all shadow-[0_0_15px_rgba(16,185,129,0.1)] group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                                    <Target size={32} />
                                </div>
                                <div>
                                    <h5 className="text-2xl font-bold text-white">Direct Funding</h5>
                                    <p className="text-gray-400 mt-1">Clear pathways to angel and VC capital</p>
                                </div>
                            </div>

                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
