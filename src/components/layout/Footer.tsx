import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubIcon } from '../ui/GithubIcon';


const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {


  return (
    <footer className="bg-[#0D0E0C] border-t border-[#30332D] py-16 sm:py-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Identity */}
          <div className="md:col-span-6 space-y-3">
            <Link
              to="/"
              className="text-xl font-display font-bold tracking-tight text-[#F5F5EF] hover:text-[#C7F36B] transition-colors inline-block"
            >
              NAWARAJ KARKI
            </Link>
            <p className="text-sm font-mono text-[#9B9E95] tracking-wide uppercase">
              Developer & Product Builder
            </p>
            <p className="text-xs text-[#9B9E95]/70 max-w-sm font-sans pt-1">
              Engineering thoughtful digital products across web, mobile, and applied artificial intelligence.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-sm font-sans text-[#9B9E95]">
              <li>
                <Link to="/work" className="hover:text-[#C7F36B] transition-colors">Work</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#C7F36B] transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C7F36B] transition-colors">About</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C7F36B] transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Connect / Verified GitHub Link */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest">
              CONNECT
            </div>
            <div>
              <a
                href="https://github.com/Nawarajkarki30"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#9B9E95] hover:text-[#C7F36B] transition-colors font-mono"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="text-[11px] font-mono text-[#9B9E95]/60 pt-2">
              Verified public profile & repositories
            </div>
          </div>

        </div>

        {/* Bottom Line / Statement */}
        <div className="pt-8 border-t border-[#30332D]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#9B9E95]">
          <div>
            © {CURRENT_YEAR} Nawaraj Karki. All rights reserved.
          </div>
          <div className="text-[#F5F5EF]/90 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B]" />
            <span>Built with purpose. Designed with intention.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
