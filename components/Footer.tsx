import { FaSnapchatGhost } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer footer-center bg-black text-white p-10 border-t border-red-900/30">
      <aside>
        <FaSnapchatGhost className="text-5xl text-red-600 mb-2" />
        <p className="font-black text-xl tracking-tighter">
          HORROR-<span className="text-red-600">CI</span>
        </p>
        <p className="text-gray-400 mt-2">
          Frissons garantis avec les meilleurs films d’horreur.
        </p>
      </aside>
      <nav>
        <div className="grid grid-flow-col gap-4 text-gray-400">
           {/* On peut ajouter des liens sociaux ici si besoin */}
        </div>
      </nav>
      <aside className="border-t border-gray-800 w-full pt-6">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} - Développé par <span className="text-white font-bold">Idrissa Frédéric Traoré</span>
        </p>
      </aside>
    </footer>
  );
}

export default Footer;
