import { Component } from "react";
// import HotelCards from "./components/cards/HotelCards";
import {hotelCards,productCards,movieCards}from "./data";
import HotelCards from "./assets/components/cards/HotelCards";
import ProductCards from "./assets/components/cards/ProductCards";
import MovieCards from "./assets/components/cards/MovieCards";
import DefaultProps from "./assets/components/cards/DefaultProps";
class cards extends Component{
render(){
        return<>
       <div className="hu">
         {hotelCards.map(hotelCard=>{
            return <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} 
            desc={hotelCard.description} rating={hotelCard.rating} loc={hotelCard.location} amenities={hotelCard.amenities} price={hotelCard.pricePerNight}/>
        })}
       </div>

       <div className="hu">
            {movieCards.map(det=>{
                return<MovieCards title={det.title} src={det.imgSrc} desc={det.description} genre={det.genre} rating={det.rating} duar={det.duration}></MovieCards>
            })}
       </div>

       <div className="hu">
        {productCards.map(pro=>(
            <ProductCards src={pro.imgSrc} title={pro.title} desc={pro.description} rate={pro.rating} price={pro.price} stock={pro.inStock?"Available":"unAvailable"}></ProductCards>
        ))}
       </div>
       <DefaultProps>mobile={9989716987} userName={"UmeshChandu"}</DefaultProps>
        </>
}
}
export default cards

















// import { Component } from "react";

// class Cards extends Component{
//         constructor(props){
//             super(props)
//         }
//         render(){
//             console.log(this.props);
//             return(
//                 <div>
//                     <img src={this.props.imgSrc} alt={this.props.imgAlt} style={{width:"100px"}}></img>
//                     <h1>{this.props.title}</h1>
//                     <h1>{this.props.description}</h1>
//                 </div>
//             )
            
//         }
// }


// import { Component } from "react";
// import HotelCards from "./assets/components/cards/HotelCards";
// import { hotelCards } from "./data";

// class Cards extends Component{
//     constructor(props){
//         super(props)
//     }
//     render(){
//         // console.log(this.props);
//         console.log(hotelCards);
             
//         return <>
//       {/* <div id="box">
//           <img className="img-1" src={this.props.imgSrc} alt="" />
//           <h1>{this.props.title}</h1>
//           <p>{this.props.descp}</p>
//       </div> */}
//       {
//         hotelCards.map
//       }
//         </>
//     }
// }
// export default Cards