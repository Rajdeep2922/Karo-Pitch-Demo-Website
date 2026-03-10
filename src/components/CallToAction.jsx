import { motion } from 'framer-motion';
import { ArrowRight, Handshake } from 'lucide-react';

export default function CallToAction() {
    return (
        <section className="py-24 relative overflow-hidden bg-dark-900 border-t border-dark-800">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop')] bg-cover bg-center opacity-[0.05] grayscale" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 font-poppins">
                        Ready to Pitch Your Startup to <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">Top Investors?</span>
                    </h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                        Join thousands of founders from across Bharat who are securing funding and accelerating their growth with Karo Pitch.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:-translate-y-1 flex items-center justify-center gap-2">
                            Apply to Pitch Now <ArrowRight size={20} />
                        </button>
                        <button className="bg-dark-800 border border-dark-700 hover:bg-dark-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-sm">
                            Join as Investor
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
