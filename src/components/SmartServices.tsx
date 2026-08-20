import {SmartServices_info} from "../server.ts";
import SmartSkill from "./SmartSkill.tsx";

function SmartServices() {
    return (
        <section className="section-padding">
            <div className="container outline-primary p-2">
                <div className="text-center">
                    <div className="star-group">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star star-large"></i>
                        <i className="fa fa-star star-large"></i>
                        <i className="fa fa-star star-large"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h2 className="title my-3"><span className="text-primary">{SmartServices_info.primaryTitle}</span>{SmartServices_info.title}</h2>
                    <p className="text">{SmartServices_info.text}</p>
                </div>
                <div className="row">
                    <img src={SmartServices_info.image} alt="" className="img-fluid"/>
                    <div className="text-field p-2 smart-service">
                        {SmartServices_info.values.map(res=>(
                            <SmartSkill
                                key={res.id}
                                id={res.id}
                                image={res.image}
                                title={res.title}
                            />
                        ))}
                        <button className="btn-secondary p-2 my-3">More</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SmartServices;
