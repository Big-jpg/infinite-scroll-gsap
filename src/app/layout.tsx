export const metadata = {
  title: "Infinite Scroll + Scroll Animations",
  description: "Next.js + GSAP ScrollTrigger + IntersectionObserver",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "#0b0f17", color: "#e9eef7", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
