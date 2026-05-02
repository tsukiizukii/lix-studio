type FooterProps = {
  title: string;
  children: React.ReactNode;
};

export default function Footer({ title, children }: Readonly<FooterProps>) {
  return (
    <footer className="">
      <span>{title}</span>
      {children}
    </footer>
  );
}
