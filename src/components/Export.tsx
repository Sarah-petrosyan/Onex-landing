import SectionHeader from "./Section_header.tsx";
import {Export_info} from "../server.ts";
import Card_3 from "./Card_3.tsx";

function Export() {
    return (
        <section className="section-padding">
            <div className="container py-3 text-center">
                <SectionHeader
                    children={Export_info.title}
                    text={Export_info.text}
                />
                <div className="row py-2">
                    {Export_info.values.map(res=>(
                        <Card_3
                            key={res.id}
                            id={res.id}
                            image={res.image}
                            title={res.title}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Export;
