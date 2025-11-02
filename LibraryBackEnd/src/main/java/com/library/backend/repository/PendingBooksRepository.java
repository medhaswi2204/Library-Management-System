package com.library.backend.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.library.backend.entity.PendingBooksEntity;

@Repository
public interface PendingBooksRepository extends JpaRepository<PendingBooksEntity, Integer> {
	
	List<PendingBooksEntity> findByUserid(Integer userid);
	
	List<PendingBooksEntity> findByUsername(String username);

}

