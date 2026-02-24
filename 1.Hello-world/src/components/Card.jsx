//get the card component from the components folder and use it in the app component

// export default function Card(props) {
//  return  <div>
//       <h1>{props.title}</h1>
//       <p>{props.content}</p>
//     </div>
    
      
// }




//destructure the props in the card component.   
import {card } from './card.module.css';
export default function Card(props) {
   
    const {title, content} = props;

 return  <div className={card}>
      <h1>{title}</h1>
      <p>{content}</p>
    </div>
    
      
}





