import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} Zentrium Hospital Management — All Rights Reserved
    </footer>
  );
};

export default Footer;
