import { motion } from 'framer-motion';
import { Briefcase, Building2, Lightbulb, TrendingUp } from 'lucide-react';

const investorTypes = [
    {
        title: 'Angel Investors',
        description: 'High net-worth individuals backing early-stage ideas.',
        icon: Lightbulb,
        avatars: ['https://i.pravatar.cc/150?img=11', 'https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14'],
        color: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    },
    {
        title: 'VC Firms',
        description: 'Institutional capital to scale proven business models.',
        icon: Building2,
        avatars: ['https://i.pravatar.cc/150?img=21', 'https://i.pravatar.cc/150?img=22', 'https://i.pravatar.cc/150?img=23', 'https://i.pravatar.cc/150?img=24'],
        color: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
    },
    {
        title: 'Startup Mentors',
        description: 'Industry veterans offering guidance and strategic networks.',
        icon: Briefcase,
        avatars: ['https://i.pravatar.cc/150?img=31', 'https://i.pravatar.cc/150?img=32', 'https://i.pravatar.cc/150?img=33', 'https://i.pravatar.cc/150?img=34'],
        color: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    },
    {
        title: 'Industry Leaders',
        description: 'Strategic partners for distribution and growth.',
        icon: TrendingUp,
        avatars: ['https://i.pravatar.cc/150?img=41', 'https://i.pravatar.cc/150?img=42', 'https://i.pravatar.cc/150?img=43', 'https://i.pravatar.cc/150?img=44'],
        color: 'bg-green-500/10 text-green-400 border border-green-500/20',
    },
];

export default function Investors() {
    return (
        <section id="investors" className="py-24 bg-dark-900 border-t border-dark-800 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-secondary-900/20 blur-[150px] rounded-full z-0 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-3xl md:text-5xl font-bold text-white mb-4"
                        >
                            Meet Investors Looking for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">Next Big Startup</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                            className="text-lg text-gray-400"
                        >
                            Connect with India's most active early-stage investors, syndicates, and funds.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <button className="bg-dark-800 border border-dark-700 hover:bg-dark-700 text-white px-6 py-3 rounded-full font-medium transition-colors shadow-sm">
                            Join as Investor
                        </button>
                    </motion.div>
                </div>

                <motion.div
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {investorTypes.map((type, idx) => (
                        <motion.div
                            key={type.title}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
                            }}
                            whileHover={{ y: -8, transition: { duration: 0.2 } }}
                            className="bg-dark-800/50 backdrop-blur-md border border-dark-700/50 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-primary-500/5 transition-all group"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${type.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner`}>
                                <type.icon size={26} strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2 font-poppins">{type.title}</h3>
                            <p className="text-gray-400 text-sm mb-8 flex-grow">{type.description}</p>

                            <div className="flex -space-x-4">
                                {type.avatars.map((avatar, i) => (
                                    <img
                                        key={i}
                                        src={avatar}
                                        alt="Investor Avatar"
                                        className="w-10 h-10 rounded-full border-2 border-dark-800 shadow-sm ring-2 ring-transparent group-hover:ring-primary-400/50 transition-all"
                                    />
                                ))}
                                <div className="w-10 h-10 rounded-full border-2 border-dark-800 bg-dark-700 flex items-center justify-center text-xs font-bold text-gray-300 shadow-sm z-10">
                                    +50
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
