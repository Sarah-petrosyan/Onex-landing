function Card_2({image,primaryTitle,title}:{image:string,primaryTitle?:string,title:string,id?:number}) {
    return (
        <div className="card-2">
            <img src={image} alt=""/>
            <p className="text">
                {primaryTitle && <span className="text-primary">{primaryTitle}</span>}{title}
            </p>
        </div>
    );
}

export default Card_2;
