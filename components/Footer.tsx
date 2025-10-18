export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="section py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} TorqIQ. All rights reserved.</p>
        <nav className="flex items-center gap-4 text-sm">
          <a className="hover:underline" href="#pricing">Pricing</a>
          <a className="hover:underline" href="#competitors">Competitors</a>
          <a className="hover:underline" href="/auth/signin">Sign in</a>
        </nav>
      </div>
    </footer>
  );
}
