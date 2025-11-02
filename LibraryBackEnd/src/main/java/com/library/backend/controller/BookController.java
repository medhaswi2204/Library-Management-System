package com.library.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestParam;

import java.io.File;
import java.nio.file.*;

import com.library.backend.entity.BookEntity;
import com.library.backend.repository.BookRepository;
import com.library.backend.request.BookRequest;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/")
public class BookController {
	
	@Autowired
	private BookRepository bookRepository;

	
	@GetMapping("/book")
	public List<BookEntity> getAllBooks(){
		return bookRepository.findAll();
	}
	
	@PostMapping("/book")
	public BookEntity addBook(@RequestBody BookRequest bookRequest) {
		BookEntity book = new BookEntity();
		book.setBookName(bookRequest.getBookName());
		book.setBookAuthor(bookRequest.getBookAuthor());
		book.setBookGenre(bookRequest.getBookGenre());
		book.setBookCost(bookRequest.getBookCost());
		book.setTotalBooks(bookRequest.getTotalBooks());
		book.setRentedBooks(bookRequest.getRentedBooks());
		book.setAvailableBooks(bookRequest.getAvailableBooks());
		book.setBookImage(bookRequest.getBookName());
		
		
		
		return bookRepository.save(book);
	}
	

	@PostMapping("/upload-image")
	public ResponseEntity<?> uploadImage(@RequestParam("image") MultipartFile image) {
	    try {
	        String uploadDir = "src/main/resources/static/images/";
	        File dir = new File(uploadDir);
	        if (!dir.exists()) {
	            dir.mkdirs();
	        }
	        
	        String originalFilename = image.getOriginalFilename();
	        String filename = originalFilename.replaceAll(" ", "_");

	        
	        Path path = Paths.get(uploadDir + filename);
	        Files.copy(image.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);

	        // Return full URL here
	        String baseUrl = "http://localhost:6401/";
	        String imageUrl = baseUrl + "images/" + filename;
	        return ResponseEntity.ok().body(Map.of("imagePath", imageUrl));
	    } catch (Exception e) {
	        e.printStackTrace();
	        return ResponseEntity.status(500).body("Image upload failed: " + e.getMessage());
	    }
	}



	@DeleteMapping("/book/{id}")
	public ResponseEntity<?> deleteBook(@PathVariable("id") Integer id) {
	    if (!bookRepository.existsById(id)) {
	        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Book not found");
	    }
	    try {
	        bookRepository.deleteById(id);
	        return ResponseEntity.ok("Book deleted successfully");
	    } catch (Exception e) {
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to delete book");
	    }
	}




}
