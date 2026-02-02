
import React, { Component } from 'react'; 
//définir l'interface pour le state
interface countState{
    count:number
}
//on créér le composant Couter
class Counter extends Component <{}, countState >  { 

    
 //on initialise le conteur         
state : countState = {
 count  :  0

   
 } ; 
 //fonction pour incrémenter
 increment = ():void =>  {
 this.setState({ count : this.state.count + 1 }); 
}; 

render()  { 
return ( 
( <div> 
<p>Count : {this.state.count}</p> 
<button onClick={this.increment}>Increment</button> 
</div>  ) ) ; 
 }
 } 
export default Counter;