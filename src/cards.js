import React, { Children } from 'react';
import "../css/index.css";

const cards = ({Children,onClick}) =>{
    return(
        <div className='cards' onClick={onClick}>{Children}
        <h2>Mission</h2>
        <p
          style="line-height: 1.8; font-family: sans-serif; text-align: justify"
        >
          The firm’s Mission statement is Experience, Smarter, Expertise
          Streamlined, and Insightful. The experience that the firm possesses
          makes it smarter when approaching your legal challenges/problems; The
          expertise that we have allows us to streamline our focus to ensure the
          best results for our clients without compromising quality; We provide
          insightful smart solutions to our clients’ legal challenges ensuring
          justice.
        </p>
        </div>
    )
}
export default cards
