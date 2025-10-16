export function NavBar() {
    return (
        <>
            <nav className="navbar navbar-expand-sm bg-light">

                <div className="container-fluid" style={
                    {
                        backgroundColor:"grey",
                        color:"white"
                    }
                }>
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a className="nav-link" href="#">Active</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Link </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Link </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Disable</a>
                        </li>
                    </ul>
                </div>

            </nav>
        </>
    )
}