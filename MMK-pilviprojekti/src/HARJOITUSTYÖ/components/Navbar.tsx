interface Props {
  page: string;
  setPage: (page: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

function Navbar({
  page,
  setPage,
  isLoggedIn,
  onLogout
}: Props) {
  const links = ["Home", "Breeds", "Favourites"];

  return (
    <nav className="navbar">
      <div className="nav-logo">
        🐾 DogFinder
      </div>

      <div className="nav-links">
        {links.map((link) => (
          <button
            key={link}
            className={page === link ? "active" : ""}
            onClick={() => setPage(link)}
          >
            {link}
          </button>
        ))}

        {isLoggedIn ? (
          <button onClick={onLogout}>
            Logout
          </button>
        ) : (
          <button
            className={page === "Login" ? "active" : ""}
            onClick={() => setPage("Login")}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;