import Link from "next/link"
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa"

export function Footer() {
    return (
        <footer className="bg-[#F7F8FA] py-12 mt-10 md:mt-20">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Golden Triangle Tours Column */}
                    <div>
                        <h3 className="text-[18px] text-black font-semibold mb-4">Golden Triangle Tours</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">Golden Triangle Tour With Pushkar</Link></li>
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">Golden Triangle Tour With Varanasi</Link></li>
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">Golden Triangle Tour With Ranthambore</Link></li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">About us</Link></li>
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">Community Blog</Link></li>
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">Partnerships</Link></li>
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">FAQ</Link></li>
                            <li><Link href="#" className="hover:text-[#727272] text-gray-600 transition-colors">Get in touch</Link></li>
                        </ul>
                    </div>

                    {/* Social Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Social</h3>
                        <div className="flex space-x-4 mb-4">
                            <Link href="#" className="text-[#4D69A2] transition-colors">
                                <FaFacebook size={40} />
                            </Link>

                            <Link href="#" className="text-[#DD5280] transition-colors">
                                <FaInstagram size={40} />
                            </Link>
                        </div>
                        <p className="text-sm">May I Help You!</p>
                    </div>
                </div>

                {/* Bottom Copyright Section */}
                <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-600">
                        © {new Date().getFullYear()} Explore Rajasthan Tours | Developed By Growth Inkk.
                    </p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <img src="https://modtour.travelerwp.com/wp-content/uploads/2022/04/Frame-3182.svg" alt="" />
                    </div>
                </div>
            </div>
        </footer>
    )
}