"use client";

import { useState, useEffect } from "react";
import Script from "next/script";
import { CLINIC_CONFIG } from "@/data/clinic";
import { Button } from "@/components/ui/button";

export function TrackingScripts() {
  const { ga4MeasurementId, gtmId, metaPixelId } = CLINIC_CONFIG.tracking;
  const hasAnyTracking = Boolean(ga4MeasurementId || gtmId || metaPixelId);
  const [consent, setConsent] = useState<"unknown" | "accepted" | "declined">("unknown");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("gd_cookie_consent");
      if (saved === "accepted" || saved === "declined") {
        setConsent(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const acceptConsent = () => {
    setConsent("accepted");
    try {
      window.localStorage.setItem("gd_cookie_consent", "accepted");
    } catch {
      // Ignore
    }
  };

  const declineConsent = () => {
    setConsent("declined");
    try {
      window.localStorage.setItem("gd_cookie_consent", "declined");
    } catch {
      // Ignore
    }
  };

  return (
    <>
      {consent === "accepted" && ga4MeasurementId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="gd-ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4MeasurementId}');`}
          </Script>
        </>
      )}

      {consent === "accepted" && gtmId && (
        <Script id="gd-gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}

      {consent === "accepted" && metaPixelId && (
        <Script id="gd-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}

      {hasAnyTracking && consent === "unknown" && (
        <aside
          aria-label="Cookie & Privacy Consent"
          className="fixed bottom-20 left-4 right-4 z-50 mx-auto max-w-lg rounded-2xl border border-[#DCE5E2] bg-white p-4 shadow-xl lg:bottom-6 lg:left-6 lg:right-auto"
        >
          <p className="text-xs leading-relaxed text-[#526168]">
            We use privacy-safe analytics to improve appointment experience and measure clinic enquiries. You can accept or decline optional analytics cookies.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Button size="sm" onClick={acceptConsent}>
              Accept Analytics
            </Button>
            <Button size="sm" variant="outline" onClick={declineConsent}>
              Essential Only
            </Button>
          </div>
        </aside>
      )}
    </>
  );
}
