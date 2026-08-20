function Card_3({image,title}:{image:string,title:string,id?:number}) {
    return (
        <div className="card-3">
            <img src={image} alt=""/>
            <p className="text">{title}</p>
        </div>
    );
}

export default Card_3;
