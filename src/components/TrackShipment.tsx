import {TrackShipment_info} from "../server.ts";

function TrackShipment() {
    return (
        <section className="section-padding">
            <div className="container bg-secondary py-3 text-center radius-2">
                <div className="star-group">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star star-large"></i>
                    <i className="fa fa-star star-large"></i>
                    <i className="fa fa-star star-large"></i>
                    <i className="fa fa-star"></i>
                </div>
                <h2 className="title"><span className="text-primary">{TrackShipment_info.primaryTitle}</span>{TrackShipment_info.title}</h2>
                <p className="text">{TrackShipment_info.text}</p>
                <div className="input-field my-3">
                    <input type="text" placeholder={TrackShipment_info.placeholder} className="input-control"/>
                    <button className="btn-primary bg-primary radius-right">Find</button>
                </div>
            </div>
        </section>
    );
}

export default TrackShipment;
