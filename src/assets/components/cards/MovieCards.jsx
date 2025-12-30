import { Component } from "react";

export default class MoovieCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        
        return <>
        <div className="disp">
            <h1>{this.props.title}</h1>
            <img width={"200px"} height={"200px"} src={this.props.src} alt={this.props.title} />
            <p>{this.props.desc}</p>
            <p>Genre:- <ol>{this.props.genre.map(gen=>(
                <li>{gen}</li>
            ))}</ol></p>
            <strong>Rating:{this.props.rating}</strong>
            <p>duration:-{this.props.duar}</p>
        </div>
        </>
    }
}