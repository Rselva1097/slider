import React, { useState } from 'react';
import {shortList,list,longList } from './data';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';


const Carousal = () => {
    const [people,setPeople]=useState(longList);
    const [currentItem,setCurrentItem]=useState(0);

    const prevItem=()=>{
        const newIndex=(currentItem - 1 + people.length) % people.length;
        setCurrentItem(newIndex);
    }
    
    const nextItem=()=>{
        const newIndex=(currentItem + 1) % people.length;
        setCurrentItem(newIndex);
    }

  return (
    <section className="slidar-container">
        {
            people.map((person,index)=>{
                const {id,image,name,title,quote}=person;

                return (
                    <article key={id}  className='slide'
               style={{
              transform: `translateX(${100 * (index - currentItem)}%)`,
            //   opacity: index === currentItem ? 1 : 0,
            //   visibility: index === currentItem ? 'visible' : 'hidden',
            }}>
                        <img src={image} alt={name} className='person-img'></img>
                        <h4 className='name'>{name}</h4>
                        <p className='title'>{title}</p>
                        <p className='text'>{quote}</p>

                    </article>
                )
            })
        }
        <button className='prev' onClick={prevItem}><FiChevronLeft></FiChevronLeft></button>
        <button className='next' onClick={nextItem}><FiChevronRight></FiChevronRight></button>
    </section>
  );
};

export default Carousal;