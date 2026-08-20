import {Pinduoduo_info} from "../server.ts";

function Pinduoduo() {

    return (
        <section className="section-padding">
            <div className="container outline-secondary p-2 radius-2">
                <div className="row align-center">
                    <div className="text-field">
                        <h2 className="title my-3"><span className="text-primary">{Pinduoduo_info.primaryTitle}</span> {Pinduoduo_info.title}</h2>
                        <p className="text">
                            {Pinduoduo_info.text}
                        </p>
                        <button className="btn-primary my-3 bg-primary radius-4x">Pay</button>
                    </div>
                    <img src={Pinduoduo_info.image} alt="" className="img-fluid"/>
                </div>
            </div>
        </section>
    );
}

export default Pinduoduo;
