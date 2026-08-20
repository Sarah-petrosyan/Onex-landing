import {Header_info} from "../server.ts";
import MenuItem from "./MenuItem.tsx";

function Header() {
    return (
        <header className="bg-secondary">
            <div className="container">
                <div className="row j-between align-center top-menu">
                    <ul className="default-menu">
                        {Header_info.topMenu.map(res=>(
                            <MenuItem key={res.id} id={res.id} title={res.title}/>
                        ))}
                    </ul>
                    <div className="row align-center">
                        <button className="btn-sign bg-primary">Login</button>
                        <button className="btn-sign bg-third">Register</button>
                    </div>
                </div>
            </div>
            <div className="mega-menu">
                <div className="container row align-center j-between">
                    <img src={Header_info.image} alt="" className="main-logo"/>
                    <ul className="menu">
                        {Header_info.megaMenu.map(res=>(
                            <MenuItem key={res.id} id={res.id} title={res.title}/>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
}

export default Header;
