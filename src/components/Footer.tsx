export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-auto">
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AB Converter. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
