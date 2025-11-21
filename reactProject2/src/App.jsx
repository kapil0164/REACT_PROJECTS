// jsx
import { useState } from "react";
function Apps() {
  
 let [book, setBook] = useState(0)

  const addBook = () => {
    console.log("bool",book);
    // book = book + 1
    if ( book < 10) {
      setBook(book + 1)
    } 
  }
  const removeBook = () => {
    console.log(book);
    // book = book + 1
    if ( book > 0){
    setBook(book - 1)
    }
  }

  return (
    <>
      <h1>This is kapil's library</h1>
      <h1>Total books read in a week {book}</h1>
      <button onClick = {addBook}>Add Book {book}</button>
      <button onClick = {removeBook}>Remove Book {book}</button>
    </>
  )
}

export default Apps
