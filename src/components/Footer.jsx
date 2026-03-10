import { Rocket, Twitter, Linkedin, Instagram, Youtube, Mail, Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-dark-950 border-t border-dark-800 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    <div className="col-span-1 lg:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white p-2 rounded-xl">
                                <Rocket size={24} />
                            </div>
                            <span className="text-xl font-bold font-poppins text-white">Karo Pitch</span>
                        </div>
                        <p className="text-gray-400 mb-6">
                            Connecting Bharat's most promising early-stage founders with top investors.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-colors">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Platform</h4>
                        <ul className="space-y-4">
                            <li><a href="#how-it-works" className="text-gray-400 hover:text-primary-400 transition-colors">How it Works</a></li>
                            <li><a href="#startups" className="text-gray-400 hover:text-primary-400 transition-colors">Featured Startups</a></li>
                            <li><a href="#investors" className="text-gray-400 hover:text-primary-400 transition-colors">For Investors</a></li>
                            <li><a href="#pricing" className="text-gray-400 hover:text-primary-400 transition-colors">Pricing</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><a href="#about" className="text-gray-400 hover:text-primary-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">KaroStartup</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Careers</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-dark-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Karo Pitch, an initiative by KaroStartup. All rights reserved.
                    </p>
                    <div className="text-gray-500 text-sm flex items-center gap-1">
                        Made with <Heart className="text-red-500" size={14} fill="currentColor" /> in India
                    </div>
                </div>
            </div>
        </footer>
    );
}
