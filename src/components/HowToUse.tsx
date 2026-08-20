import {HowToUse_info} from "../server.ts";
import Card_2 from "./Card_2.tsx";

function HowToUse() {
    return (
        <section className="section-padding">
            <div className="container text-center">
                <h2 className="title">{HowToUse_info.title}</h2>
                <p className="text">{HowToUse_info.text}</p>
                <div className="row py-3">
                    {HowToUse_info.values.map(res=>(
                        <Card_2
                            key={res.id}
                            id={res.id}
                            image={res.image}
                            primaryTitle={res.primaryTitle}
                            title={res.title}
                        />
                    ))}
                </div>
                <div>
                    <h3>{HowToUse_info.bottom.title}<span className="text-primary">{HowToUse_info.bottom.primaryTitle}</span>{HowToUse_info.bottom.text}</h3>
                </div>
            </div>
        </section>
    );
}

export default HowToUse;
