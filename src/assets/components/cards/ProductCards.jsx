import { Component } from "react";

export default class ProductCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return<>
        <div className="disp">
            <img width={"200px"} height={"200px"} src={this.props.src} alt={this.props.title} />
            <h1>{this.props.title}</h1>
            <p>description:{this.props.desc}</p>
            <p>Rating:{this.props.rate}</p>
            <strong>Price:{this.props.price}</strong>
            <p>Stock:{this.props.stock}</p>
        </div>
        </>
    }
}