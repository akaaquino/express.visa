"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { trackingConfig } from "@/config/site";
import { captureUtmFromUrl } from "@/lib/utm";
import { getConsent, onConsentChange, ConsentValue } from "@/lib/consent";
import { analytics } from "@/lib/analytics";
import ScrollDepthTracker from "./ScrollDepthTracker";

export default function Analytics() {
  const [consent, setConsentState] = useState<ConsentValue | null>(null);

  useEffect(() => {
    // Captura de UTM e o evento page_view não dependem de scripts de
    // terceiros — eles só produzem efeito quando gtag/fbq existem, o
    // que só acontece depois do consentimento (ver abaixo).
    captureUtmFromUrl();
    analytics.pageView();

    setConsentState(getConsent()); // eslint-disable-line react-hooks/set-state-in-effect -- leitura de storage só é possível após montar no cliente
    return onConsentChange(setConsentState);
  }, []);

  const scriptsAllowed = consent === "accepted";
  const primaryTagId = trackingConfig.gaId ?? trackingConfig.googleAdsId;

  return (
    <>
      {scriptsAllowed && primaryTagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              ${trackingConfig.gaId ? `gtag('config', '${trackingConfig.gaId}');` : ""}
              ${trackingConfig.googleAdsId ? `gtag('config', '${trackingConfig.googleAdsId}');` : ""}
              window.gtag = gtag;
            `}
          </Script>
        </>
      )}

      {scriptsAllowed && trackingConfig.metaPixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${trackingConfig.metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      <ScrollDepthTracker />
    </>
  );
}
