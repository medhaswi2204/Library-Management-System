package com.library.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.library.backend.entity.BorrowingHistoryEntity;
import com.library.backend.entity.PendingBooksEntity;
import com.library.backend.repository.BookRepository;
import com.library.backend.repository.BorrowingHistoryRepository;
import com.library.backend.repository.PendingBooksRepository;
import com.library.backend.repository.UserRepository;

//import java.util.Date;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class RentBookController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private PendingBooksRepository pendingBookRepository;
    
    @Autowired
    private BorrowingHistoryRepository borrowingHistoryRepository;

    @PostMapping("/rentbook")
    public ResponseEntity<?> rentBook(@RequestParam Integer userid, @RequestParam Integer bookid) {


        // 1. Find user by userid
        var userOptional = userRepository.findById(userid);
        if (userOptional.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        // 2. Find book by bookid
        var bookOptional = bookRepository.findById(bookid);
        if (bookOptional.isEmpty()) {
            return ResponseEntity.badRequest().body("Book not found");
        }

        var book = bookOptional.get();

        // 3. Check availability
        if (book.getAvailableBooks() <= 0) {
            return ResponseEntity.badRequest().body("No available copies to rent");
        }

        // 4. Create new PendingBook record
        PendingBooksEntity pendingBook = new PendingBooksEntity();
        pendingBook.setUserid(userid);
        pendingBook.setUsername(userOptional.get().getUsername());
        pendingBook.setBook_id(bookid);
        pendingBook.setBook_title(book.getBookName());
        pendingBook.setBook_image(book.getBookImage());

        // 5. Save to pendingbooks
        PendingBooksEntity savedPending = pendingBookRepository.save(pendingBook);

        // 6. Update book counts
        book.setAvailableBooks(book.getAvailableBooks() - 1);
        book.setRentedBooks(book.getRentedBooks() + 1);
        bookRepository.save(book);
        
//        7.Create a new borrow record
        BorrowingHistoryEntity history = new BorrowingHistoryEntity();
        history.setPurchaseid(savedPending.getPurchaseid()); // link to pending book record
        history.setUserid(userid);
        history.setUsername(userOptional.get().getUsername());
        history.setBook_id(bookid);
        history.setBook_title(book.getBookName());
        history.setBook_image(book.getBookImage());
        history.setStatus("borrowed");
        	borrowingHistoryRepository.save(history);

        return ResponseEntity.ok("Book rented successfully");
    }
    
    

    // Get all pending books
    @GetMapping("/pendingBooks")
    public ResponseEntity<?> getAllPendingBooks() {
        return ResponseEntity.ok(pendingBookRepository.findAll());
    }

    // Get pending books by username 
    @GetMapping("/pendingBooks/user/{username}")
    public ResponseEntity<?> getPendingBooksByUserName(@PathVariable String username) {
        return ResponseEntity.ok(pendingBookRepository.findByUsername(username));
    }
    
//    get complete history
    @GetMapping("/borrowingHistory")
    public ResponseEntity<?> getAllBorrowingHistory() {
        return ResponseEntity.ok(borrowingHistoryRepository.findAll());
    }

    
//    Get history by user name
    @GetMapping("/borrowingHistory/user/{username}")
    public ResponseEntity<?> getBorrowingHistoryByUsername(@PathVariable String username) {
        var history = borrowingHistoryRepository.findByUsername(username);
        return ResponseEntity.ok(history);
    }


    @DeleteMapping("/returnbook/{purchaseid}")
    public ResponseEntity<?> returnBook(@PathVariable Integer purchaseid) {
        var pendingBookOptional = pendingBookRepository.findById(purchaseid);
        if (pendingBookOptional.isEmpty()) {
            return ResponseEntity.badRequest().body("Pending book entry not found");
        }

        PendingBooksEntity pendingBook = pendingBookOptional.get();
        Integer bookId = pendingBook.getBook_id();

        // Delete pending book record (return book)
        pendingBookRepository.deleteById(purchaseid);

        // Update book inventory
        var bookOptional = bookRepository.findById(bookId);
        if (bookOptional.isPresent()) {
            var book = bookOptional.get();
            book.setAvailableBooks(book.getAvailableBooks() + 1);
            book.setRentedBooks(book.getRentedBooks() - 1);
            bookRepository.save(book);
        }
        
     // Update borrowinghistory status and optionally add return date
        var historyOptional = borrowingHistoryRepository.findByPurchaseid(purchaseid);
        if (historyOptional.isPresent()) {
            BorrowingHistoryEntity history = historyOptional.get();
            history.setStatus("returned");
            // If you have a returnDate field, set it:
            // history.setReturnDate(new Date());
            borrowingHistoryRepository.save(history);
        }

        return ResponseEntity.ok("Book returned successfully");
    }
}
