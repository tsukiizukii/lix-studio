import { Providers } from "@/components/providers";
import { commitMono, inter, notoSansJP } from "@/lib/font";
import "@/style/global.css";
import { Toaster } from "@workspace/ui/components/sonner";
import { Inter } from "next/font/google";
import { cn } from "@workspace/ui/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={cn("font-sans", inter.variable)}
    >
      <body
        className={`${inter.variable} ${notoSansJP.variable} ${commitMono.variable} overflow-x-hidden font-sans antialiased`}
      >
        <Providers>
          {/* <Header title={"TSUKIIZUKII"} /> */}
          {children}
          <Toaster />
          {/* <Footer title={"TSUKIIZUKII"} /> */}
        </Providers>
      </body>
    </html>
  );
}
