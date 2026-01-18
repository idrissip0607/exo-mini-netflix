import Link from "next/link";
import { FaSnapchatGhost } from "react-icons/fa";
import Logout from "./Logout";

function NavBar() {
  // On récupère l'utilisateur depuis le localStorage. S'il n'y en a pas, user sera null (Mode Invité)
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem("user") || 'null') : null;

  return (
    <div className="drawer drawer-end z-50">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Barre de navigation fixée en haut avec un fond sombre semi-transparent */}
        <div className="navbar bg-black/80 backdrop-blur-md border-b border-red-900/30 fixed top-0 w-full z-50 px-4 md:px-8">
          <div className="flex-1 flex items-center gap-2">
            {/* Logo avec icône SnapchatGhost détournée pour le thème horreur */}
            <FaSnapchatGhost className="text-3xl text-red-600" />
            <span className="text-xl font-black tracking-tighter text-white">
              HORROR-<span className="text-red-600">CI</span>
            </span>
          </div>
          
          <div className="hidden flex-none lg:block">
            <ul className="menu menu-horizontal gap-6 items-center font-bold text-gray-300">
              <li>
                <Link href={"/"} className="hover:text-red-500 transition-colors">Accueil</Link>
              </li>
              <li>
                <Link href={"/about"} className="hover:text-red-500 transition-colors">À propos</Link>
              </li>
              <li>
                <Link href={"/contact"} className="hover:text-red-500 transition-colors">Contact</Link>
              </li>
              
              {/* Gestion de l'affichage User ou Connexion */}
              {user ? (
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-circle bg-red-600 border-none hover:bg-red-700 text-white"
                  >
                    {/* On affiche les premières lettres du nom */}
                    <span className="font-bold uppercase">{user?.nom?.substring(0, 2)}</span>
                  </div>
                  <ul className="menu menu-sm dropdown-content bg-[#181818] text-white rounded-box z-[1] mt-3 w-52 p-2 shadow-2xl border border-gray-800">
                    <li className="px-4 py-2 text-gray-400 text-xs border-b border-gray-800 mb-2">Compte : {user?.email}</li>
                    <li><a className="hover:bg-red-600/10">Mon Profil</a></li>
                    <li><a className="hover:bg-red-600/10">Ma Liste</a></li>
                    <li className="mt-2 pt-2 border-t border-gray-800">
                      <Logout />
                    </li>
                  </ul>
                </div>
              ) : (
                <li>
                  <Link
                    href={"/signin"}
                    className="btn btn-sm bg-red-600 hover:bg-red-700 border-none text-white font-bold px-6"
                  >
                    Connexion
                  </Link>
                </li>
              )}
            </ul>
          </div>
          <div className="flex-none lg:hidden">
            <label
              htmlFor="my-drawer-2"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
        </div>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-base-200 min-h-full w-80 p-4 font-bold">
          {/* Sidebar content here */}
          <label
            htmlFor="my-drawer-2"
            aria-label="close sidebar"
            className="drawer-overlay"
          >
            <span className="hover:cursor-pointer hover:text-blue-500 duration-300">
              retour
            </span>
          </label>
          
            {user ? (
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-circle bg-red-500 p-5 text-xs btn-sm"
                  >
                    <span className="font-bold">{user?.nom}</span>
                  </div>
                  <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li>
                      <a className="justify-between">
                        Profile
                        <span className="badge">New</span>
                      </a>
                    </li>
                    <li>
                      <a>Settings</a>
                    </li>
                    <li>
                      <Logout />
                    </li>
                  </ul>
                </div>
              ) : (
                <li>
                  <Link
                    href={"/signin"}
                    className="btn btn-sm btn-neutral font-bold"
                  >
                    Connection
                  </Link>
                </li>
              )}
          
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/about"}>About</Link>
          </li>
          <li>
            <Link href={"/contact"}>Contact</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default NavBar;
