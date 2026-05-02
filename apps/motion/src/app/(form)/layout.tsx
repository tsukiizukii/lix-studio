export default function FormLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh items-stretch">
      <div className="flex flex-1 flex-col gap-4 bg-blue-700"></div>
      <main className="flex flex-1 flex-col items-center gap-4">
        {children}
      </main>
    </div>
  );
}
