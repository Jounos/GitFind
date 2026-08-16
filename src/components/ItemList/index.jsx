import React from 'react'
import './style.css'

function ItemList({ id, title, description }) {
    return( 
        <div id={ id } className='item-list'>
            <strong>{title}</strong>
            <p>{description}</p>
            <hr />
        </div>
    )
}

export { ItemList };