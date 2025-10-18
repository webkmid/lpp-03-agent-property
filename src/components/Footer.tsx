// src/components/Footer.tsx
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export const Footer = () => {
  const footerRef = useRevealOnScroll<HTMLElement>();
  return (
    <footer ref={footerRef} className="mt-20 mb-8">
      <div className="bg-white rounded-xl p-8 shadow-lg">
        <div className="grid lg:grid-cols-4 gap-8">
          <div>
            <div className="font-extrabold text-lg">LuxEstate</div>
            <p className="text-muted text-sm mt-2">Premium Property Agency — curated listings, white-glove service.</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Company</div>
            <ul className="text-muted text-sm space-y-1">
              <li><a href="#about">About</a></li>
              <li><a href="#team">Team</a></li>
              <li><a href="#property">Properties</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Resources</div>
            <ul className="text-muted text-sm space-y-1">
              <li><a href="#">Guides</a></li>
              <li><a href="#">Market Reports</a></li>
              <li><a href="#">Terms & Privacy</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Contact</div>
            <div className="text-muted text-sm">Jl. Merdeka No.10, Jakarta</div>
            <div className="text-muted text-sm mt-2">WhatsApp: <a href="https://wa.me/6281234567890" className="text-blue-600">+62 812 3456 7890</a></div>
          </div>
        </div>
        <div className="border-t mt-6 pt-6 flex flex-col md:flex-row items-center justify-between">
          <div className="text-muted text-sm">© {new Date().getFullYear()} LuxEstate • All rights reserved</div>
          <div className="text-muted text-sm">Powered by WebKM</div>
        </div>
      </div>
    </footer>
  );
};