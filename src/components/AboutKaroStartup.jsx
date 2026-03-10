import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function AboutKaroStartup() {
    return (
        <section className="py-24 bg-dark-900 overflow-hidden relative border-t border-dark-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <div className="order-2 lg:order-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-900/30 text-secondary-400 font-medium text-sm mb-6 border border-secondary-500/20 shadow-[0_0_15px_rgba(139,92,246,0.15)]">
                                <ShieldCheck size={16} />
                                Trusted by 50,000+ Founders
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-poppins">
                                Powered by <br className="hidden md:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">KaroStartup</span>
                            </h2>
                            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
                                KaroStartup is one of India’s fastest-growing startup media platforms that shares inspiring founder stories from across the country. The platform has published thousands of startup journeys and built a large community of entrepreneurs, builders, and investors.
                            </p>
                            <p className="text-lg text-gray-300 mb-10 leading-relaxed font-medium">
                                Karo Pitch is the next logical step in our mission — helping founders go from <span className="italic text-primary-400 flex-inline items-center gap-1 drop-shadow-[0_0_5px_rgba(129,140,248,0.5)]">inspiring story <Rocket size={16} className="inline" /> funding success</span>.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="grid grid-cols-2 gap-6"
                        >
                            <div className="p-6 rounded-2xl bg-dark-800/80 backdrop-blur-md border border-dark-700/50 shadow-lg">
                                <h4 className="text-3xl font-bold text-white mb-1">50M+</h4>
                                <p className="text-primary-400/80 font-medium">Monthly Reach</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-dark-800/80 backdrop-blur-md border border-dark-700/50 shadow-lg">
                                <h4 className="text-3xl font-bold text-white mb-1">5,000+</h4>
                                <p className="text-primary-400/80 font-medium">Stories Published</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visuals */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: 'spring' }}
                        className="order-1 lg:order-2 relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-secondary-500/20 to-primary-500/20 rounded-[3rem] transform -rotate-3 scale-105 blur-xl" />
                        <div className="relative rounded-[2.5rem] bg-dark-800 border border-dark-700 shadow-2xl p-2 overflow-hidden aspect-square flex items-center justify-center">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay rounded-[2.2rem] grayscale"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                            <div className="relative z-10 w-24 h-24 bg-dark-900/80 backdrop-blur-xl rounded-full shadow-[0_0_30px_rgba(99,102,241,0.3)] border border-dark-600 flex items-center justify-center group hover:scale-110 transition-transform">
                                <HeartHandshake size={48} className="text-primary-400" />
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
