package com.library.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.library.backend.entity.BorrowingHistoryEntity;


public interface BorrowingHistoryRepository extends JpaRepository<BorrowingHistoryEntity, Integer>{
	
	Optional<BorrowingHistoryEntity> findByPurchaseid(Integer purchaseid);

	List<BorrowingHistoryEntity> findByUsername(String username);


}
