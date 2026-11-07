import { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { Button } from '../ui/Button';


interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const githubUrl = 'https://github.com/Nawarajkarki30';

  const handleCopyMessage = () => {
    const textToCopy = `Project Discussion\nSubject: ${subject || 'Product Collaboration'}\n\n${message || 'Hi Nawaraj, I saw your portfolio and would like to discuss a project.'}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0D0E0C]/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#171916] border border-[#30332D] shadow-2xl p-6 sm:p-8 space-y-6 text-left">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#30332D] pb-4">
          <div>
            <div className="text-[11px] font-mono text-[#C7F36B] uppercase tracking-widest">
              DIRECT INQUIRY CHANNEL
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-medium text-[#F5F5EF] mt-0.5">
              Start a Conversation
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-[#9B9E95] hover:text-[#F5F5EF] hover:bg-[#1f221e] rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message composer */}
        <div className="space-y-4">
          <p className="text-sm text-[#9B9E95] leading-relaxed">
            Connect directly via GitHub or compose a project outline below. No submissions are silently discarded.
          </p>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#9B9E95] mb-1.5">
              Project Topic / Objective
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Web Application / AI Product / Mobile Collaboration"
              className="w-full px-3.5 py-2.5 bg-[#0D0E0C] border border-[#30332D] focus:border-[#C7F36B] text-sm text-[#F5F5EF] rounded-none focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#9B9E95] mb-1.5">
              Project Brief / Details
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your project requirements, timeline, or idea..."
              className="w-full px-3.5 py-2.5 bg-[#0D0E0C] border border-[#30332D] focus:border-[#C7F36B] text-sm text-[#F5F5EF] rounded-none focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Action Pathways */}
        <div className="pt-4 border-t border-[#30332D] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <Button
            variant="secondary"
            size="sm"
            arrow="none"
            onClick={handleCopyMessage}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#C7F36B] mr-1.5 inline" />
                <span className="text-[#C7F36B]">Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#9B9E95] mr-1.5 inline" />
                <span>Copy Draft Message</span>
              </>
            )}
          </Button>

          <Button
            variant="primary"
            size="sm"
            arrow="up-right"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open GitHub Profile
          </Button>
        </div>

      </div>
    </div>
  );
};
