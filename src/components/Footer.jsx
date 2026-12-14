const Footer = ({ name }) => (
  <footer className="site-footer">
    <div className="container footer-inner">
      <span>© {new Date().getFullYear()} {name}</span>
      <a href="#top">Back to top ↑</a>
    </div>
  </footer>
)

export default Footer
