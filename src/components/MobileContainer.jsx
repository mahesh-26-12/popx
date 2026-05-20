function MobileContainer({ children}) {
    return (

        <div className="mobile-wrapper">
            <div className="mobile-screen">
            {children}
            </div>

        </div>
    );
}

export default MobileContainer;