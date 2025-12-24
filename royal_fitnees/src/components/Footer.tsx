import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="social">
        <a href="#"><i className="bx bxl-facebook"></i></a>
        <a href="#"><i className="bx bxl-instagram"></i></a>
        <a href="#"><i className="bx bxl-linkedin"></i></a>
      </div>

      <p className="copyright">
        © Royal Fitness 2025 - All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
