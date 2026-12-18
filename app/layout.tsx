import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
variable: "--font-dm-sans",
subsets: ["latin"],
weight: ["300", "400", "500", "600", "700"],
style: ["normal", "italic"],
display: "swap",
});

const dmSerif = DM_Serif_Display({
variable: "--font-dm-serif",
subsets: ["latin"],
weight: ["400"],
style: ["normal", "italic"],
display: "swap",
});

export const metadata: Metadata = {
metadataBase: new URL("https://vynracapital.com"),
title: "DSCR, Fix-and-Flip & Hard Money Loans | Vynra Capital",
description:
"Vynra Capital helps real estate investors finance rental properties, fix-and-flip projects, and hard money cash-out opportunities through 50+ lender relationships.",
keywords: [
"DSCR loans",
"Fix-and-Flip loans",
"Hard Money loans",
"bridge financing",
"real estate investor financing",
"cash-out refinancing",
"Vynra Capital",
],
authors: [{ name: "Vynra Capital" }],

verification: {
google: "h3bpi2EllD5btpugW-xtsTMUR3ipzDfnWQPet7taTpY",
},

openGraph: {
title: "DSCR, Fix-and-Flip & Hard Money Loans | Vynra Capital",
description:
"Access DSCR, fix-and-flip, and hard money financing for real estate investors through Vynra Capital's lender network.",
url: "https://vynracapital.com",
siteName: "Vynra Capital",
images: [
{
url: "/og-image.jpg",
width: 1200,
height: 630,
alt: "DSCR, Fix-and-Flip & Hard Money Loans | Vynra Capital",
},
],
locale: "en_US",
type: "website",
},
twitter: {
card: "summary_large_image",
title: "DSCR, Fix-and-Flip & Hard Money Loans | Vynra Capital",
description:
"Access DSCR, fix-and-flip, and hard money financing for real estate investors through Vynra Capital's lender network.",
images: ["/og-image.jpg"],
},
robots: {
index: true,
follow: true,
googleBot: {
index: true,
follow: true,
"max-video-preview": -1,
"max-image-preview": "large",
"max-snippet": -1,
},
},
icons: {
icon: "/favicon.ico",
},
};

export default function RootLayout({
children,
}: Readonly<{
children: React.ReactNode;
}>) {
return (
<html lang="en" suppressHydrationWarning>
<head>
{/* ✅ Google Tag Manager — as high in <head> as possible */}
<script
dangerouslySetInnerHTML={{
__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-542NR3GJ');`,
}}
/>

{/* ✅ Google Ads Tag (gtag.js) — AW-18101292614 */}
<script
async
src="https://www.googletagmanager.com/gtag/js?id=AW-18101292614"
/>
<script
dangerouslySetInnerHTML={{
__html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18101292614');
`,
}}
/>

{/* ✅ Meta Pixel */}
<script
dangerouslySetInnerHTML={{
__html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1474174261414227');
fbq('track', 'PageView');
`,
}}
/>
</head>
<body
className={`${dmSans.variable} ${dmSerif.variable} font-sans antialiased bg-white text-slate-900`}
>
{/* ✅ Google Tag Manager (noscript) — immediately after opening <body> */}
<noscript>
<iframe
src="https://www.googletagmanager.com/ns.html?id=GTM-542NR3GJ"
height="0"
width="0"
style={{ display: "none", visibility: "hidden" }}
/>
</noscript>

{/* ✅ Meta Pixel (noscript) */}
<noscript>
<img
height="1"
width="1"
style={{ display: "none" }}
src="https://www.facebook.com/tr?id=1474174261414227&ev=PageView&noscript=1"
alt=""
/>
</noscript>

{children}
</body>
</html>
);
}
