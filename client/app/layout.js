import "./globals.css";

export const metadata = {
  title: "Support a Child | Keeping Children in School in Nigeria",
  description: "Pledge as little as 1,000 Naira monthly to keep a child off the street and in the classroom.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased font-sans bg-[#fdfdfd] text-[#1c1c1c]">
        {children}
      </body>
    </html>
  );
}
