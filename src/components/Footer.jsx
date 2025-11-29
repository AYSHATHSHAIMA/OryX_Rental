export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-10 py-6 text-center text-gray-700">
      <p>© {new Date().getFullYear()} OryX Rental. All rights reserved.</p>
      <div className="flex justify-center gap-4 mt-2">
        <a href="#" className="hover:text-green-600">Privacy Policy</a>
        <a href="#" className="hover:text-green-600">Terms of Service</a>
      </div>
    </footer>
  );
}
