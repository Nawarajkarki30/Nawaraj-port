import { useEffect, useState } from 'react';
import { Copy, Check, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const githubUrl = 'https://github.com/Nawarajkarki30';

  const handleCopyMessage = () => {
    const textToCopy = `Project Discussion\nSubject: ${subject || 'Product Collaboration'}\n\n${message || 'Hi Nawaraj, I saw your portfolio and would like to discuss a project.'}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <main className="pt-28 pb-24 min-h-screen bg-[#0D0E0C] text-left architectural-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Block */}
        <div className="max-w-3xl space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#C7F36B]" />
            <span className="text-xs font-mono tracking-widest text-[#C7F36B] uppercase">
              START A CONVERSATION
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-medium tracking-tight text-[#F5F5EF] leading-[1.08]">
            Let’s build something<br />
            <span className="text-[#C7F36B]">worth using.</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#9B9E95] font-normal leading-relaxed">
            Have a product idea, business challenge, or opportunity to collaborate? I’m always interested in discussing meaningful digital projects.
          </p>

          <div className="flex items-center gap-3 text-xs font-mono text-[#9B9E95]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7F36B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C7F36B]" />
            </span>
            <span>AVAILABLE FOR INTERNATIONAL FREELANCE & SELECT ENGINEERING ROLES</span>
          </div>
        </div>

        {/* Contact Pathways Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Form / Message Builder */}
          <div className="lg:col-span-7 p-8 sm:p-10 bg-[#171916] border border-[#30332D] space-y-6 shadow-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#C7F36B] uppercase tracking-wider">
              <MessageSquare className="w-4 h-4" />
              <span>Project Outline Composer</span>
            </div>

            <p className="text-sm text-[#9B9E95] leading-relaxed">
              Compose a draft outline below. You can copy the formatted brief directly to discuss via your preferred communication channel or GitHub. No submissions are silently discarded.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#9B9E95] mb-2">
                  Project Topic / Objective
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. AI Product Prototype / Web Application Architecture"
                  className="w-full px-4 py-3 bg-[#0D0E0C] border border-[#30332D] focus:border-[#C7F36B] text-sm text-[#F5F5EF] rounded-none focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#9B9E95] mb-2">
                  Project Brief & Requirements
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the challenge, key features, estimated timeline, or business problem you want to solve..."
                  className="w-full px-4 py-3 bg-[#0D0E0C] border border-[#30332D] focus:border-[#C7F36B] text-sm text-[#F5F5EF] rounded-none focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#30332D] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <Button
                variant="secondary"
                size="md"
                arrow="none"
                onClick={handleCopyMessage}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C7F36B] mr-2 inline" />
                    <span className="text-[#C7F36B]">Copied Brief to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#9B9E95] mr-2 inline" />
                    <span>Copy Formatted Brief</span>
                  </>
                )}
              </Button>

              <Button
                variant="primary"
                size="md"
                arrow="up-right"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect via GitHub
              </Button>
            </div>
          </div>

          {/* Right Column: Verified Details & Location */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-[#171916] border border-[#30332D] space-y-6">
              <div className="text-xs font-mono text-[#C7F36B] uppercase tracking-widest">
                VERIFIED PROFILE
              </div>

              <div className="space-y-4 text-sm font-mono text-[#9B9E95]">
                <div className="flex justify-between py-2 border-b border-[#30332D]/50">
                  <span>GITHUB</span>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C7F36B] hover:underline"
                  >
                    @Nawarajkarki30 ↗
                  </a>
                </div>
                <div className="flex justify-between py-2 border-b border-[#30332D]/50">
                  <span>LOCATION</span>
                  <span className="text-[#F5F5EF]">Nepal</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#30332D]/50">
                  <span>TIMEZONE</span>
                  <span className="text-[#F5F5EF]">GMT+5:45 (NPT)</span>
                </div>
                <div className="flex justify-between py-2">
                  <span>COLLABORATION</span>
                  <span className="text-[#F5F5EF]">Remote / Asynchronous</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#141613] border border-[#30332D]/70 text-xs font-mono text-[#9B9E95] space-y-2">
              <div className="text-[#F5F5EF] font-semibold uppercase">Communication Policy</div>
              <p className="leading-relaxed">
                Direct and professional dialogue. Client confidentiality agreements and intellectual property rights strictly respected.
              </p>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
};
