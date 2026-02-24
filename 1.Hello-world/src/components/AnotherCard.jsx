
import {AnotherCard1 } from './AnotherCard.module.css';

export default function AnotherCard(props) {
   
    const {title, content} = props;

 return  <div className={AnotherCard1}>
      <h1>{title}</h1>
      <p>{content}</p>
    </div>
    
      
}