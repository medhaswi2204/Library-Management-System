package com.library.backend.request;

public class BookRequest {
	
	private int bookId;
	private String bookName;
	private String bookAuthor;
	private String bookGenre;
	private float bookCost;
	private int totalBooks;
	private int rentedBooks;
	private int availableBooks;
	private String bookImage;
	public int getBookId() {
		return bookId;
	}
	public void setBookId(int bookId) {
		this.bookId = bookId;
	}
	public String getBookName() {
		return bookName;
	}
	public void setBookName(String bookName) {
		this.bookName = bookName;
	}
	public String getBookAuthor() {
		return bookAuthor;
	}
	public void setBookAuthor(String bookAuthor) {
		this.bookAuthor = bookAuthor;
	}
	public String getBookGenre() {
		return bookGenre;
	}
	public void setBookGenre(String bookGenre) {
		this.bookGenre = bookGenre;
	}
	public float getBookCost() {
		return bookCost;
	}
	public void setBookCost(float bookCost) {
		this.bookCost = bookCost;
	}
	public int getTotalBooks() {
		return totalBooks;
	}
	public void setTotalBooks(int totalBooks) {
		this.totalBooks = totalBooks;
	}
	public int getRentedBooks() {
		return rentedBooks;
	}
	public void setRentedBooks(int rentedBooks) {
		this.rentedBooks = rentedBooks;
	}
	public int getAvailableBooks() {
		return availableBooks;
	}
	public void setAvailableBooks(int availableBooks) {
		this.availableBooks = availableBooks;
	}
	public String getBookImage() {
		return bookImage;
	}
	public void setBookImage(String bookImage) {
		this.bookImage = bookImage;
	}
	
	
	
	
	
}
