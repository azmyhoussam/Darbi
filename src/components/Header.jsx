import "../style/Header.css";
export default function Header(){
    return(
        <div className="header-container">
            <nav className="navbar">
                <h1 className="logo">Darbi</h1>

                <ul className="nav-links">
                    <li>Home</li>
                    <li>Navigation</li>
                </ul>
            </nav>
        </div>
    )
}