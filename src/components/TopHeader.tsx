import {TopHeader_info} from "../server.ts";

function TopHeader() {
    return (
        <section className="top-header">
            <div className="container">
                <p>{TopHeader_info.title}<span className="text-primary">{TopHeader_info.primaryTitle}</span>{TopHeader_info.text}</p>
            </div>
        </section>
    );
}

export default TopHeader;
