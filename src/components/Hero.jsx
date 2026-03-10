import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

export default function Hero() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
    };

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-dark-900">
            {/* Background Gradients */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-secondary-600/20 rounded-full blur-[120px]" />

                {/* Subtle grid pattern */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNMCAwdjQwTTAgMGg0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9wYXR0ZXJuPgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-40"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="space-y-8"
                    >
                        <motion.div variants={item} className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-dark-800 border border-dark-700 text-gray-300 font-medium text-sm shadow-[0_0_20px_rgba(99,102,241,0.1)]">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                            </span>
                            Applications now open for Bharat Cohort
                        </motion.div>

                        <motion.h1 variants={item} className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
                            Pitch Your Startup to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">India's Top Investors</span>
                        </motion.h1>

                        <motion.p variants={item} className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Karo Pitch is a platform where early-stage founders from across India can showcase their startups, pitch directly to investors, and unlock funding opportunities.
                        </motion.p>

                        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <a href="#apply" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-full font-medium text-lg shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] hover:-translate-y-0.5 transition-all">
                                Apply to Pitch <ArrowRight size={20} />
                            </a>
                            <a href="#startups" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-dark-800 text-white border border-dark-700 px-8 py-4 rounded-full font-medium text-lg hover:border-dark-600 hover:bg-dark-700 transition-all">
                                <PlayCircle size={20} className="text-primary-400" /> Explore Startups
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Abstract Hero Graphic */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8, type: 'spring' }}
                        className="mt-20 relative mx-auto max-w-5xl"
                    >
                        <div className="aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-gradient-to-br from-gray-900 to-gray-800 relative group flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="absolute w-full h-full inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=2532&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-40 transition-transform duration-1000 group-hover:scale-105"></div>

                            <div className="relative z-10 text-center text-white p-8">
                                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:bg-white/20 transition-colors cursor-pointer">
                                    <PlayCircle size={40} className="text-white fill-white/20" />
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold font-poppins">Watch a Live Pitch</h3>
                                <p className="text-gray-300 mt-2 font-medium">See how founders from Bharat are raising capital</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
