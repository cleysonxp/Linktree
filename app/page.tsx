import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaGlobe } from "react-icons/fa";

export default function Home() {
  const links = [
    { name: "Portfólio", icon: <FaGlobe />, url: "https://cleysonxp.github.io/cleysondeveloper/" },
    { name: "GitHub", icon: <FaGithub />, url: "https://github.com/cleysonxp" },
    { name: "LinkedIn", icon: <FaLinkedin />, url: "https://www.linkedin.com/in/cleyson49409a104753g4y80957" },
    { name: "Instagram", icon: <FaInstagram />, url: "https://instagram.com/cleyson_dev" },
    { name: "WhatsApp", icon: <FaWhatsapp />, url: "https://wa.me/5511988936899" },
  ];

  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-white font-poppins">    
      <img
        src="/perfil.jpg"
        alt="Perfil"
        className="w-28 h-28 rounded-full mb-4 border-2 border-green-400"
      />
      <h1 className="text-2xl font-bold">Cleyson Soares</h1>
      <p className="text-gray-400 mb-6">Desenvolvedor Full Stack</p>

      <div className="flex flex-col gap-3 w-72">
        {links.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank"
            className="flex items-center justify-center gap-2 bg-white border border-black text-black hover:bg-gray-100 transition-all p-3 rounded-2xl font-medium"
          >
            {link.icon} {link.name}
          </a>
        ))}
      </div>

      <footer className="mt-10 text-sm text-white-400">
        © {new Date().getFullYear()} Cleyson Soares
      </footer>
    </main>
  );
}
