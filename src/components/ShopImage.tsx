function ShopImage({image}:{image:string,id?:number}) {
    return (
        <div className="shop-image">
            <img src={image} alt=""/>
        </div>
    );
}

export default ShopImage;
