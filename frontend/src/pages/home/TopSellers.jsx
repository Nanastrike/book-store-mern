import React, { useEffect, useState } from 'react'

const categories = ['Choose a genre', 'Business', 'Fiction', 'Horror', 'Adventure']
const TopSellers = () => {
    const [books, setBooks] = useState([]);
    const [seletedCategory, setSeletedCategory] = useState("");


    useEffect(() => {
        fetch("books.json")
            .then(res => res.json())
            .then((data) => setBooks(data))
    }, [])

    const filteredBooks = seletedCategory === 'Choose a genre' ? books : books.filter(book => book.category ===seletedCategory.toLowerCase() )

    return (
        <div className='py-10'>
            <h2 className='text-3xl font-semibold mb-6'>Top Sellers</h2>
            {/*category filtering */}
            <div className='mb-8 flex items-center'>
                <select 
                onChange={(e)=>setSeletedCategory(e.target.value)}
                name="category" id="category" className='border bg-[#EAEAEA] border-gray-300 rounded-md px-4 py-2 focus:outline-none'>
                    {
                        categories.map((category, index) => (
                            <option key={index} value={ category }>{category}</option>
                        ))
                    }
                </select>
            </div>
            {
                filteredBooks.map((book,index)=>(
                    <div>{book.title}</div>
                ))
            }
        </div>
    )
}

export default TopSellers