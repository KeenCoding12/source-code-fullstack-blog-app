export default function Footer() {
  return (
    <footer className="mt-auto border-t">
      <div className="container flex items-center justify-between gap-3 flex-wrap py-2">
        <p className="text-sm text-gray-600">
          &copy;{new Date().getFullYear()} Inkwell
        </p>
        <p className="text-sm text-gray-600">
          Written by people who like to write.
        </p>
      </div>
    </footer>
  );
}
