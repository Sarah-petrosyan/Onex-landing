
function Card({title,image,to}:{title:string,image:string,to:string,id?:number}) {
    return (
        <div className="card outline-primary">
            <a href={to}>
                <img src={image} alt=""/>
                <p className="my-3">{title}</p>
            </a>

        </div>



    );
}

export default Card