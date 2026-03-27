const Header = () => {
    return(
        <div className="header">
            <div>
                <img className="logo" src="https://www.pngaaa.com/detail/5644989"/>
            </div>

            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About using</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
            
        </div>
    );
};

const AppLayout = () => {
    return(
        <div className ="app">
            {/* header */}

        </div>

    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.append(<AppLayout />);