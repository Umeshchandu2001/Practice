import { Component } from "react";
// import hotelCards from "../../data";

class HotelCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        // console.log(hotelCards);
        
        return<>
            <div id="dis">
            <h1 id="h1">{this.props.title}</h1>
            <img src={this.props.src} alt={this.props.title} style={{width:"120px"}} />
            <p>{this.props.desc}</p>
            <span>📍{this.props.loc}</span>
            <strong>&#8377;{this.props.price}</strong>
            <p id="rat">Rating <span>{this.props.rating}</span></p>
            <div id="anemi">
                <strong>amenities</strong>
            <ol>{this.props.amenities.map(anem=>{
             return   <li>{anem}</li>
            })}</ol>
            </div>
        </div>
        
        </>
    }
}
export default HotelCards













// import { Component } from "react";  
// class HotelCards extends Component{
//     constructor(props){
//         super(props);
//     }
//     render(){
//         return <>
//         {/* <h1>weclome to hotel cards</h1> */}
//         <div id="hotelCards">
//             <h1>{this.props.title}</h1>
//             <img
//              src={this.props.src}
//               alt={this.props.title} />
//             <p>{this.props.description}</p>
//             <span>📌{this.props.location}</span>
//             <strong>&#8377;{this.props.price}</strong>
//             <p>
//                 Rating <span>{this.props.rating}</span>
//             </p>
//             {/* <p>amenities</p> */}
//             <strong>amentities</strong>
//             <ol>
//                 {this.props.ameneities.map(amenetie=>{
//                     <li>{amenetie}</li>
//                 })}
//             </ol>
//         </div>
//         </>

//     }
// }
// export default HotelCards;