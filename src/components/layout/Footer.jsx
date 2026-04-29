function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-gray-100 pt-16 pb-8 px-4">
      <div className="pt-8 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-sm">
          © {currentYear} Stashorra. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
