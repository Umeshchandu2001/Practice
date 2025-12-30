import { Component } from "react";

class Child extends Component{
    constructor(props){
        super(props)
    }
    render()
    {
        console.log(this.props);
        
        return <>
        <div>
           <h1><p>my name {this.props.ename} age is {this.props.age} of my skills {this.props.skills[1]}</p></h1>
        </div>
        </>
    }
}
export default Child;