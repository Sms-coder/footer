import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { id: 1, name: "Accueil", href: "#" },
    { id: 2, name: "À propos", href: "#" },
    { id: 3, name: "Services", href: "#" },
    { id: 4, name: "Contact", href: "#" },
  ];

  const socialLinks = [
    {
      id: 1,
      icon: <FaFacebook />,
      href: "https://facebook.com",
    },
    {
      id: 2,
      icon: <FaInstagram />,
      href: "https://instagram.com",
    },
    {
      id: 3,
      icon: <FaLinkedin />,
      href: "https://linkedin.com",
    },
    {
      id: 4,
      icon: <FaGithub />,
      href: "https://github.com",
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo */}

          <div>
            <h2 className="text-3xl font-bold text-cyan-400">
              ADEC
            </h2>

            <p className="mt-4 leading-7">
              Projet réalisé avec React et Tailwind CSS.
              Un exemple de footer responsive 
            </p>
          </div>

          {/* Navigation */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Navigation
            </h3>

            <ul className="space-y-3">

              {navigation.map((item) => (

                <li key={item.id}>

                  <a
                    href={item.href}
                    className="hover:text-cyan-400 transition duration-300"
                  >
                    {item.name}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-cyan-400" />
                contact@adec.com
              </div>

              <div className="flex items-center gap-3">
                <FaPhone className="text-cyan-400" />
                +243 981 812 631
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-cyan-400" />
                Beni, RDC
              </div>

            </div>

          </div>

          {/* Réseaux sociaux */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Suivez-nous
            </h3>

            <div className="flex gap-4 text-2xl">

              {socialLinks.map((social) => (

                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition duration-300"
                >
                  {social.icon}
                </a>

              ))}

            </div>

          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center">

          <p>
            © {currentYear} <span className="font-semibold">ADEC</span>. Tous droits réservés.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;