import { useEffect, useState } from "react"
import Bookform from "./Bookform"
import Bookitem from "./Bookitem"
import api from '../api/api'

const Booklist = () => {

    const [books, setBooks] = useState([]);

    const fetchBooks = async() => {
        const res = await api.get('');
        setBooks(res.data);
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    return(
        <>
            <h2>Book management system</h2>
            <Bookform refresh={fetchBooks} /> 
            <hr/>
            <div className="booklibrary">
                <h2>Book library</h2>
                <ol>
                {books.map((book) => (
                <li><Bookitem key={book.id} book={book} refresh={fetchBooks} /><div className="smallline"></div></li> 
            ))}
            </ol>
            </div>
            
        </>
    )
}

export default Booklist