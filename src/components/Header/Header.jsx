import logo from "../../../images/logo.png";

function Header() {
  return (
    <>
      <section className="header">
        <img src={logo} alt="around the U.S" className="header__title" />
      </section>
    </>
  );
}
export default Header;
