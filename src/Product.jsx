import "./Product.css";
function  Product({title, price,features,}){
  if (price > 30000){
    return (
      <div>
        <h3>{title}</h3>
        <h4>price{price}</h4>
        <p>discount of 5% </p>
      </div>
    )
  }else{
    return (
     <div className="Product">
      <h3>{title}</h3> 
      <h4>price{price/2}</h4>  
  </div>
  );
 }
}
export default Product;