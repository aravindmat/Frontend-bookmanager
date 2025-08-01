import { useState } from "react"
import '../css/components/Bookform.css'
import api from '../api/api'

const Bookform = ({refresh}) => {

    const [book, setBook] = useState({title:'', author:'',price:''});

    const handleChange = (e) => {
        setBook({...book, [e.target.name]: e.target.value });
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        await api.post('',book);
        setBook({title:'',author:'',price:''});
        refresh();
    };

    return(
        <>
           <form onSubmit={handleSubmit} id="bookform">
                <div>
                    <label for='title'>Book name:</label><br/>
                    <input name="title" value={book.title} onChange={handleChange} required/>
                </div>
                <div>
                    <label for='author'>Author name:</label><br/>
                    <input name="author" value={book.author} onChange={handleChange} required/>
                </div>
                <div>
                    <label for='price'>Price (in ₹):</label><br/>
                    <input name="price" value={book.price} onChange={handleChange} required type="number"/>
                </div>  
           </form>
           <button type="submit" form="bookform" className="primarybtn">Add book</button>
        </>
    )
}

export default Bookform