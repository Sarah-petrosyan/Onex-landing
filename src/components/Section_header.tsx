import type {ReactNode} from "react";

function SectionHeader({children,text}:{children:ReactNode,text:string}) {
    return (
        <div>
            <div className="star-group">
            <i className="fa fa-star"></i>
            <i className="fa fa-star star-large"></i>
            <i className="fa fa-star star-large"></i>
            <i className="fa fa-star star-large"></i>
            <i className="fa fa-star"></i>
        </div>
            <h2 className="title">{children}</h2>
            <p className="text">{text}</p>
        </div>
    );
}

export default SectionHeader;