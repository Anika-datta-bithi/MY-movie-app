import React from 'react';
import BookCard from './BookCard';

const Library = ({books}) => {
    // console.log(books);
    return (
        <div>
            {
                books.map(book=><BookCard key={books.id} singlebook={book}></BookCard>)
            }
        </div>
    );
};

export default Library;