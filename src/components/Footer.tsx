import {Footer_info} from "../server.ts";

function Footer() {
    return (
        <footer className="section-padding">
            <div className="container py-3 outline-primary bg-secondary">
                <div className="row">
                    <div>
                        <h3 className="text py-2">{Footer_info.app.title}</h3>
                        {Footer_info.app.values.map(res=>(
                            <img key={res.id} src={res.image} alt=""/>
                        ))}
                    </div>
                    <div>
                        <h3>{Footer_info.social.title}</h3>
                        <div className="social-icons-group my-3">
                            {Footer_info.social.values.map(res=>(
                                <img key={res.id} src={res.image} alt=""/>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
