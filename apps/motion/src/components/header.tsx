type HeaderProps = {
  title: string;
  children: React.ReactNode;
};

export default function Header({ title, children }: Readonly<HeaderProps>) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="">{title}</h1>
      {children}
    </header>
  );
}
