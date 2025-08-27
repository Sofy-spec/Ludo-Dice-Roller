// import React from 'react'
import React, { useState } from 'react'
import dice1 from '../assets/dice1.png'
import dice2 from '../assets/dice2.png'
import dice3 from '../assets/dice3.png'
import dice4 from '../assets/dice4.png'
import dice5 from '../assets/dice5.png'
import dice6 from '../assets/dice6.png'

const diceImages = [dice1, dice2, dice3, dice4, dice5, dice6];
const Ludo = () => {
  
    const [firstDice, setFirstDice] = useState(1);
    const [secondDice, setSecondDice] = useState(1);
    

    const rollDice = () => {
      
        const newFirst = Math.floor(Math.random() * 6) + 1;
        const newSecond = Math.floor(Math.random() * 6) + 1;
        setFirstDice(newFirst);
        setSecondDice(newSecond);
        // alert(`First Dice: ${firstDice}, Second Dice: ${secondDice}`);
        // document.getElementById('show').innerHTML = `First Dice: ${firstDice}`;
        // document.getElementById('show2').innerHTML = `Second Dice: ${secondDice}`;
    }
  return (
    <>
    <div style={{textAlign: 'center', border: '1px solid #b2beb5', width: '300px', margin: 'auto', marginTop: '200px', padding: '20px', borderRadius: '10px',boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)'}}>
        <h1>Ludo Dice Roller
</h1>
<div>
    <div style={{display:'flex', gap:'50px',paddingLeft:'50px'}}>
        <div>
          <p>firstDice: {firstDice}</p>
          <img
                src={diceImages[firstDice - 1]}
                alt={`Dice ${firstDice}`}
                style={{ width: '50px', height: '50px' }}/>
        </div>
        <div>
          <p >Second Dice: {secondDice}</p>
          <img
                src={diceImages[secondDice - 1]}
                alt={`Dice ${secondDice}`}
                style={{ width: '50px', height: '50px' }}/>
    </div>
    </div>
    <button onClick={rollDice} style={{width:'120px', height:'40px', borderRadius:'30px', border:'none', backgroundColor:'orange',color:'white'}}>Roll Dice</button>
</div>
    </div>
    </>
  )
}

export default Ludo