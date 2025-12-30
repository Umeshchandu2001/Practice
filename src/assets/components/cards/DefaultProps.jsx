import { Component } from "react"
export default class DefaultProps extends Component{
    constructor(props){
        super(props);
    }
    static defaultProps={
        email:"umesh1234@gamil.com",
        gender:"male"
    }
    render (){
    console.log(this.props);
    return <div>{this.props.gender}</div>
}

}
