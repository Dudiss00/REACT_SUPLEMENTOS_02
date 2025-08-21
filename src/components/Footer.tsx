// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-purple-900 text-purple-300 py-3 mt-12">
      <div className="container mx-auto text-center text-base font-medium">
        © {new Date().getFullYear()} Belo Surto
      </div>
    </footer>
  );
}
