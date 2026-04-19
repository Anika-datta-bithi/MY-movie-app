import React from 'react';

const BookCard = ({singlebook}) => {
    console.log(singlebook);
    return (
        <>
           {
            singlebook.name
           } 
        </>
    );
};

export default BookCard;