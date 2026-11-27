/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandName?: string;
  topicOfInterest?: string;
}

export default function LeadModal({ isOpen, onClose }: LeadModalProps) {
  useEffect(() => {
    if (isOpen) {
      const script = document.createElement('script');
      script.src = "https://link.msgsndr.com/js/form_embed.js";
      script.async = true;
      document.body.appendChild(script);
      return () => {
        const existingScript = document.querySelector('script[src="https://link.msgsndr.com/js/form_embed.js"]');
        if (existingScript) {
          existingScript.remove();
        }
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div id="lead-modal-overlay" className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-[#06121f]/60 backdrop-blur-xs overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div
          id="lead-modal-content"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative bg-gradient-to-b from-white to-slate-50 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3),0_4px_16px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.9)] max-w-lg w-full overflow-hidden border border-slate-200/70"
        >
          {/* Header — skeuo brand bar */}
          <div className="relative px-6 py-5 border-b border-[#0b6aab] flex items-center justify-between bg-gradient-to-b from-[#1388d0] to-[#0d6eb5] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(0,0,0,0.15)]">
            <div>
              <h3 id="lead-modal-title" className="font-sans font-bold text-lg tracking-tight drop-shadow-sm">
                Request Free Consultation
              </h3>
              <p className="font-sans text-xs text-[#BCCA4B] font-semibold mt-1">
                Let our expert team guide your next steps.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1 px-1.5 bg-white/10 text-white hover:text-white rounded-md hover:bg-white/25 transition-colors cursor-pointer border border-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 h-[680px] w-full relative">
            <iframe
              src="https://api.leadconnectorhq.com/widget/form/e0pnzlGoPnJNjGUGS6w7"
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px' }}
              id="inline-e0pnzlGoPnJNjGUGS6w7" 
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="Contact Form"
              data-height="680"
              data-layout-iframe-id="inline-e0pnzlGoPnJNjGUGS6w7"
              data-form-id="e0pnzlGoPnJNjGUGS6w7"
              title="Contact Form"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
