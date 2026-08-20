function SmartSkill({image,title}:{image:string,title:string,id?:number}) {
    return (
        <div className="smart-skill">
            <img src={image} alt=""/>
            <p>{title}</p>
        </div>
    );
}

export default SmartSkill;
