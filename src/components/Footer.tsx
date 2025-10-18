import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full mt-20 bg-black text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Column 1 */}
          <div>
            <h2 className="text-xl font-semibold text-white">Wander Travels</h2>
            <p className="mt-4 text-sm text-gray-400 leading-6">
              Creating unforgettable travel experiences with the help of local experts.
              Explore the world your way with us.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Tours
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-semibold text-white">Support</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-emerald-400">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Cancellation Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-emerald-400 mt-0.5" />
                <span>123 Wander Street, Travel City, World</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400" />
                <span>+94 123 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400" />
                <a
                  href="mailto:info@wandertravels.com"
                  className="hover:text-emerald-400"
                >
                  info@wandertravels.com
                </a>
              </li>
            </ul>

            {/* Social icons */}
            <div className="mt-6 flex gap-4">
              <a href="#" className="hover:text-emerald-400">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-emerald-400">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-emerald-400">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Wander Travels. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
