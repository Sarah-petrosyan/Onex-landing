import { useState } from "react";
import SectionHeader from "./Section_header.tsx";
import {Blog_info} from "../server.ts";
import Card from "./card.tsx";

function Blog() {
    const [query, setQuery] = useState("");
    console.log("Blog rendered, query is:", query);
    const visible = Blog_info.values.filter(res =>
        res.title.toLowerCase().includes(query.toLowerCase())
    );
    return (
        <section className="section-padding">
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search posts" />
            <div className="container py-3 text-center">

                <SectionHeader
                    text={Blog_info.text}
                >
                    {Blog_info.title}<span className="text-primary"> {Blog_info.primaryTitle}</span>

                </SectionHeader>
                <div className="row my-3 radius-3">
                    {
                       visible.map(res=>(
                            <Card
                                key={res.id}
                                title={res.title}
                                image={res.image}
                                to={res.to}
                                id={res.id}
                            />
                        ))
                    }

                </div>
                <button className="btn-secondary p-2">More</button>
            </div>
        </section>
    );
}

export default Blog;
