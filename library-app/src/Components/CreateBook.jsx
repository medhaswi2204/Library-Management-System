import React, { useState } from "react";
import "../CSS/Create.css";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateBook = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    bookTitle: "",
    bookAuthor: "",
    bookGenre: "",
    bookCost: "",
    totalBooks: "",
    rented: "",
    available: "",
    bookImageFile: null
  });

  // const handleBack = () => navigate("/adminhome");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, bookImageFile: e.target.files[0] }));
    }
  };

  const handleCreateBook = async () => {
    let imagePath = "";
    // 1. Upload image if selected
    if (formData.bookImageFile) {
      const imgData = new FormData();
      imgData.append("image", formData.bookImageFile);
      try {
        const imgResponse = await fetch("http://localhost:6401/api/upload-image", {
          method: "POST",
          body: imgData,
        });
        if (!imgResponse.ok) throw new Error("Image upload failed");
        const imgJson = await imgResponse.json();
        imagePath = imgJson.imagePath;
      } catch (err) {
        toast.error("Image upload failed");
        return;
      }
    }
    // 2. Create the book
    const mappedData = {
      bookName: formData.bookTitle,
      bookAuthor: formData.bookAuthor,
      bookGenre: formData.bookGenre,
      bookCost: Number(formData.bookCost),
      totalBooks: Number(formData.totalBooks),
      rentedBooks: Number(formData.rented),
      availableBooks: Number(formData.available),
      bookImage: imagePath
    };
    try {
      const response = await fetch("http://localhost:6401/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mappedData),
      });
      if (response.ok) {
        toast.success("Book created successfully!");
        navigate("/adminhome");
      } else {
        toast.error("Failed to create book");
      }
    } catch (err) {
      toast.error("Error: " + err.message);
    }
  };

  return (
    <div className='create createbook'>
      <div className='createbookcard'>
        <nav className='nav'>
          <ol>
            <li onClick={() => navigate(-1)}>Back to Home</li>
          </ol>
        </nav>
        <table className='createtable'>
          <tbody>
            <tr>
              <td>BookTitle: </td>
              <td><input type="text" name="bookTitle" value={formData.bookTitle} onChange={handleChange} required /></td> 
            </tr> <br />
            <tr>
              <td>BookAuthor: </td>
              <td><input type="text" name="bookAuthor" value={formData.bookAuthor} onChange={handleChange} /></td>
            </tr> <br />
            <tr>
              <td>BookGenre: </td>
              <td><input type="text" name="bookGenre" value={formData.bookGenre} onChange={handleChange} /></td>
            </tr> <br />
            <tr>
              <td>BookCost: </td>
              <td><input type="number" name="bookCost" value={formData.bookCost} onChange={handleChange} required step="0.01" /></td>
            </tr> <br />
            <tr>
              <td>TotalBooks: </td>
              <td><input type="number" name="totalBooks" value={formData.totalBooks} onChange={handleChange} required /></td>
            </tr> <br />
            <tr>
              <td>Rented: </td>
              <td><input type="number" name="rented" value={formData.rented} onChange={handleChange} required /></td>
            </tr> <br />
            <tr>
              <td>Available: </td>
              <td><input type="number" name="available" value={formData.available} onChange={handleChange} required /></td>
            </tr> <br />
            <tr>
              <td>BookImage: </td>
              <td><input type="file" onChange={handleFileChange} /></td>
            </tr> 
          </tbody>
        </table>
        <div className='createbutton'>
          <h3 onClick={handleCreateBook}>Create Book</h3>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default CreateBook;
