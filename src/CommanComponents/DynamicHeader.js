import { Link } from "react-router-dom";
import { headerData } from "../TestData/headerData";
import HeaderLogo from "../Resources/Logo/logo192.png"

export default function DynamicHeader({ loggedIn, onAuthToggle }) {
    const firstRowItems = headerData.items.slice(0, 6);
    const secondRowItems = headerData.items.slice(6);

    return (
        <header className="bg-white border-bottom fixed-top">
            <div className="container-fluid d-flex flex-wrap align-items-center justify-content-between py-2">
                <div className="d-flex align-items-center me-4 mb-2">
                    <img src={HeaderLogo} alt="logo" style={{ width: 40, height: 40 }} />
                </div>
                <div className="d-flex flex-wrap align-items-center flex-grow-1 mr-3 ml-3">
                    {firstRowItems.map(({ label, logo, route }) => (
                        <div key={label} className="d-flex align-items-center me-4 mb-2">
                            <Link to={route} className="d-flex align-items-center text-decoration-none text-reset">
                                {logo ? (
                                    <img src={logo} alt="logo" className="me-1" style={{ width: 20, height: 20 }} />
                                ) : null}
                                <span>{label}</span>
                            </Link>
                        </div>
                    ))}
                </div>
                <div>
                    {loggedIn ? (
                        <button className="btn btn-danger" onClick={onAuthToggle}>
                            Sign Out
                        </button>
                    ) : (
                        <>
                            <button className="btn btn-link" onClick={onAuthToggle}>
                                Sign In
                            </button>
                            <button className="btn btn-link" onClick={onAuthToggle}>
                                Login
                            </button>
                        </>
                    )}
                </div>
            </div>
            {secondRowItems.length > 0 && (
                <div className="container-fluid ps-5 d-flex flex-wrap">
                    {secondRowItems.map((headerElement) => (
                        <div key={headerElement.label} className="d-flex align-items-center me-4 mb-2">
                            <img src={headerElement.logo} alt="logo" className="me-1" style={{ width: 20, height: 20 }} />
                            <span>{headerElement.label}</span>
                        </div>
                    ))}
                </div>
            )}
        </header>

    );
}
