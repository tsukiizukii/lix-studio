export default function FormLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh items-stretch">
      <div className="flex flex-1 flex-col gap-4 bg-blue-700"></div>
      {children}
    </div>
  );
}
