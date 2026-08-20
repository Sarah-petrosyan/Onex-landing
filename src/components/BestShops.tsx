import {BestShops_info} from "../server.ts";
import ShopImage from "./ShopImage.tsx";

function BestShops() {
    return (
        <div>
            <section className="section-padding">
                <div className="container text-center">
                    <div className="star-group">
                        <i className="fa fa-star"></i>
                        <i className="fa fa-star star-large"></i>
                        <i className="fa fa-star star-large"></i>
                        <i className="fa fa-star star-large"></i>
                        <i className="fa fa-star"></i>
                    </div>
                    <h2 className="title">{BestShops_info.title}</h2>
                    <p className="text">{BestShops_info.text}</p>
                </div>
            </section>
            <section className="container section-padding text-center">
                <div className="shops">
                    {BestShops_info.values.map(res=>(
                        <ShopImage key={res.id} id={res.id} image={res.image}/>
                    ))}
                </div>
                <button className="btn-secondary p-2">All shops</button>
            </section>
        </div>
    );
}

export default BestShops;
