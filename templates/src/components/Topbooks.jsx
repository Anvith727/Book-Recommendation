// import React from 'react'

// const Topbooks = () => {

//   const books = [
//     {
//       title: "1984",
//       image: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
//     },
//     {
//       title: "The Hobbit",
//       image: "https://covers.openlibrary.org/b/id/6979861-L.jpg"
//     },
//     {
//       title: "Harry Potter",
//       image: "http://images.amazon.com/images/P/0439136350.01.MZZZZZZZ.jpg"
//     },
//     {
//       title: "To Kill a Mockingbird",
//       image: "https://covers.openlibrary.org/b/id/8228691-L.jpg"
//     },
    
//     {
//       title: "1984",
//       image: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
//     },
//     {
//       title: "The Hobbit",
//       image: "https://covers.openlibrary.org/b/id/6979861-L.jpg"
//     },
//     {
//       title: "Harry Potter",
//       image: "http://images.amazon.com/images/P/0439136350.01.MZZZZZZZ.jpg"
//     },
//     {
//       title: "To Kill a Mockingbird",
//       image: "https://covers.openlibrary.org/b/id/8228691-L.jpg"
//     }
//   ]

//   return (
//     <section className='px-6 md:px-16 lg:px-24 xl:px-32 py-16'>
        
//         {/* Title */}
//         <h1 className='text-3xl md:text-4xl font-bold mb-10 tracking-tight'>
//             Top 50 Popular Books
//         </h1>

//         {/* Grid */}
//         <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
            
//             {books.map((book, index) => (
//                 <div 
//                     key={index}
//                     className='group cursor-pointer'
//                 >
//                     {/* Image */}
//                     <div className='overflow-hidden rounded-xl shadow-md'>
//                         <img 
//                             src={book.image} 
//                             alt={book.title}
//                             className='w-full h-60 object-cover group-hover:scale-105 transition duration-300'
//                         />
//                     </div>

//                     {/* Title */}
//                     <h2 className='mt-2 text-sm font-medium text-neutral-800 line-clamp-2'>
//                         {book.title}
//                     </h2>
//                 </div>
//             ))}

//         </div>

//     </section>
//   )
// }

// export default Topbooks



// import { useEffect, useState } from "react";

// function TopBooks({ search }) {
//   const [books, setBooks] = useState([]);

//   useEffect(() => {
//     const url = search
//       ? `http://127.0.0.1:5000/search?q=${search}`
//       : "http://127.0.0.1:5000/topbooks";

//     fetch(url)
//       .then(res => res.json())
//       .then(data => setBooks(data));

//   }, [search]);

//   return (
//     <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-16'>
//         <h1 className='text-3xl md:text-4xl font-bold mb-10 tracking-tight'>
//             {search ? `Results for "${search}"` : "Top 50 Popular Books"}
//         </h1>

//         <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
//         {books.map((book, index) => (
//             <div 
//             key={index}
//             className='group cursor-pointer'
//             >
//             {/* Image */}
//             <div className='overflow-hidden rounded-md shadow-md'>
//                 <img 
//                 src={book["Image-URL-M"]}
//                 alt={book["Book-Title"]}
//                 className='w-full h-100 object-cover group-hover:scale-105 transition duration-300'
//                 />
//             </div>

//             {/* Title */}
//             <h2 className='mt-2 text-sm font-medium text-neutral-800 line-clamp-2'>
//                 {book["Book-Title"]}
//             </h2>

//             {/* Author */}
//             <p className='text-xs text-neutral-500'>
//                 {book["Book-Author"]}
//             </p>
//             </div>
//         ))}
//         </div>
//     </div>
//   );
// }

// export default TopBooks;

import { useEffect, useState } from "react";

const API = "https://book-recommender-api-co29.onrender.com";

function TopBooks({ search }) {
  const [books, setBooks] = useState([]);
  const [recommended, setRecommended] = useState([]);

  // fetch search / topbooks
  useEffect(() => {
    const url = search
      ? `${API}/search?q=${encodeURIComponent(search)}`
      : `${API}/topbooks`;

    fetch(url)
      .then(res => res.json())
      .then(data => setBooks(data));

  }, [search]);

  // fetch recommendations
  useEffect(() => {
    if (!search) return;

    fetch(`${API}/recommend?book=${encodeURIComponent(search)}`)
      .then(res => res.json())
      .then(data => setRecommended(data));

  }, [search]);

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 pb-16'>
        <h1 className='text-3xl md:text-4xl font-bold mb-10 tracking-tight'>
            {search ? `Results for "${search}"` : "Top 50 Popular Books"}
        </h1>

        {/* SEARCH RESULTS */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
        {books.map((book, index) => (
            <div key={index} className='group cursor-pointer'>
                <div className='overflow-hidden rounded-md shadow-md'>
                    <img 
                      src={book["Image-URL-M"]}
                      alt={book["Book-Title"]}
                      className='w-full h-100 object-cover group-hover:scale-105 transition duration-300'
                    />
                </div>

                <h2 className='mt-2 text-sm font-medium text-neutral-800 line-clamp-2'>
                    {book["Book-Title"]}
                </h2>

                <p className='text-xs text-neutral-500'>
                    {book["Book-Author"]}
                </p>
            </div>
        ))}
        </div>

        {/* RECOMMENDED BOOKS */}
        {search && recommended.length > 0 && (
          <>
            <h1 className='text-3xl md:text-4xl font-bold mt-16 mb-10 tracking-tight'>
              Recommended Books
            </h1>

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
            {recommended.map((book, index) => (
                <div key={index} className='group cursor-pointer'>
                    <div className='overflow-hidden rounded-md shadow-md'>
                        <img 
                          src={book["Image-URL-M"]}
                          alt={book["Book-Title"]}
                          className='w-full h-100 object-cover'
                        />
                    </div>

                    <h2 className='mt-2 text-sm font-medium text-neutral-800'>
                        {book["Book-Title"]}
                    </h2>

                    <p className='text-xs text-neutral-500'>
                        {book["Book-Author"]}
                    </p>
                </div>
            ))}
            </div>
          </>
        )}
    </div>
  );
}

export default TopBooks;