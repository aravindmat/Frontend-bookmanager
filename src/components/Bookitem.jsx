import api from '../api/api';
import '../css/components/Bookitem.css'

const Bookitem = ({book, refresh}) => {

    const handleDelete = async() => {
        await api.delete(`/${book.id}`);
        refresh();
    };

    return(
        <>
            <p><strong>{book.title}</strong>
            <button className='smallbtn' onClick={handleDelete} >Delete</button></p> 
            <p>by {book.author} - ₹{book.price}</p>
        </>
    )
}

export default Bookitem