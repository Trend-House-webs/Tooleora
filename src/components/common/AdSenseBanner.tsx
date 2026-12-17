import React, { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, isAdSenseReady } from '../../config/adsense';

declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

interface AdSenseBannerProps {
  slot?: string;
  client?: string;
  format?: string;
  responsive?: boolean;
  className?: string;
  label?: string;
}

/**
 * Reusable, responsive Google AdSense banner component.
 * Safely initializes adsbygoogle in React SPAs and handles client-side route changes,
 * SSR prerendering, and adblocker presence without throwing uncaught errors.
 * Returns null if AdSense configuration is disabled or not ready.
 */
export function AdSenseBanner({
  slot = ADSENSE_CONFIG.defaultSlot,
  client = ADSENSE_CONFIG.client,
  format = ADSENSE_CONFIG.defaultFormat,
  responsive = true,
  className = '',
  label = 'Advertisement',
}: AdSenseBannerProps) {
  const adRef = useRef<HTMLModElement>(null);
  const isPushedRef = useRef(false);
  const [adStatus, setAdStatus] = React.useState<'loading' | 'filled' | 'unfilled'>('loading');
  const isAdFilled = adStatus === 'filled';
  const isAdUnfilled = adStatus === 'unfilled';
  const adReady = isAdSenseReady();

  useEffect(() => {
    // Only execute on browser client when AdSense is configured and ready
    if (!adReady || typeof window === 'undefined') return;

    const insEl = adRef.current;
    if (!insEl) return;

    const checkAdStatus = () => {
      const status = insEl.getAttribute('data-ad-status');
      if (status === 'filled') {
        setAdStatus('filled');
      } else if (status === 'unfilled') {
        setAdStatus('unfilled');
      }
    };

    const mutationObserver = new MutationObserver(checkAdStatus);
    mutationObserver.observe(insEl, { attributes: true, attributeFilter: ['data-ad-status'] });

    let resizeObserver: ResizeObserver | null = null;

    const tryPushAd = (): boolean => {
      if (isPushedRef.current || !insEl.isConnected) return true;
      if (insEl.getAttribute('data-adsbygoogle-status')) {
        isPushedRef.current = true;
        return true;
      }
      // Require visible layout and non-zero width before calling adsbygoogle.push({})
      if (insEl.offsetParent === null) return false;
      const rect = insEl.getBoundingClientRect();
      if (rect.width <= 0) return false;

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isPushedRef.current = true;
        return true;
      } catch (err) {
        if (import.meta.env?.DEV) {
          console.warn('AdSense push notice:', err);
        }
        return true;
      }
    };

    if (!tryPushAd() && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (tryPushAd() && resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
      });
      resizeObserver.observe(insEl);
    }

    checkAdStatus();
    return () => {
      mutationObserver.disconnect();
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [adReady, slot, client]);

  // If AdSense is disabled or credentials are not configured, do not render
  if (!adReady) {
    return null;
  }

  return (
    <aside
      className={
        isAdUnfilled
          ? 'hidden'
          : `my-8 sm:my-10 min-h-[124px] md:min-h-[274px] flex flex-col items-center justify-center overflow-hidden ${className}`
      }
      aria-label={label}
      style={isAdUnfilled ? { display: 'none' } : { contain: 'layout paint' }}
    >
      <div className="w-full max-w-5xl mx-auto">
        {isAdFilled && (
          <div className="flex items-center justify-center gap-2 mb-1.5 select-none">
            <span className="text-[10px] font-semibold tracking-wider uppercase text-[#374151]">
              {label}
            </span>
          </div>
        )}

        <div
          className={`min-h-[100px] md:min-h-[250px] w-full flex items-center justify-center rounded-xl p-2 sm:p-3 overflow-hidden text-center transition-colors ${
            isAdFilled
              ? 'bg-[#F7F9FC] border border-[#E5E7EB]'
              : 'bg-transparent border border-transparent'
          }`}
        >
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: 'block', minWidth: '250px', minHeight: '100px', width: '100%' }}
            data-ad-client={client}
            data-ad-slot={slot}
            data-ad-format={format}
            data-full-width-responsive={responsive ? 'true' : 'false'}
          />
        </div>
      </div>
    </aside>
  );
}
