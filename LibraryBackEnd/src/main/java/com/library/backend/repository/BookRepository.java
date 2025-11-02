package com.library.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.library.backend.entity.BookEntity;

public interface BookRepository extends JpaRepository<BookEntity, Integer>{
	
	Optional<BookEntity> findByBookName(String bookName);
	
}
