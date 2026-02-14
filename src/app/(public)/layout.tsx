export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Public navbar / footer */}
      {children}
    </>
  );
}
