
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    Ceylon Swift Shipping | Shipment Management
                </Link>
            </div>
        </nav>
    );
};

export default Header;
