package com.library.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "borrowinghistory")
public class BorrowingHistoryEntity {
	
	  @Id
	  @GeneratedValue(strategy = GenerationType.IDENTITY)
	  private Integer historyid;
	  
	  private Integer purchaseid;
	  private Integer userid;
	  private String username;
	  private Integer book_id;
	  private String book_title;
	  private String book_image;
	  private String status;
	  
	  public Integer getHistoryid() {
		  return historyid;
	  }
	  public void setHistoryid(Integer historyid) {
		  this.historyid = historyid;
	  }
	  public Integer getPurchaseid() {
		  return purchaseid;
	  }
	  public void setPurchaseid(Integer purchaseid) {
		  this.purchaseid = purchaseid;
	  }
	  public Integer getUserid() {
		  return userid;
	  }
	  public void setUserid(Integer userid) {
		  this.userid = userid;
	  }
	  public String getUsername() {
		  return username;
	  }
	  public void setUsername(String username) {
		  this.username = username;
	  }
	  public Integer getBook_id() {
		  return book_id;
	  }
	  public void setBook_id(Integer book_id) {
		  this.book_id = book_id;
	  }
	  public String getBook_title() {
		  return book_title;
	  }
	  public void setBook_title(String book_title) {
		  this.book_title = book_title;
	  }
	  public String getBook_image() {
		  return book_image;
	  }
	  public void setBook_image(String book_image) {
		  this.book_image = book_image;
	  }
	  public String getStatus() {
		return status;
	  }
	  public void setStatus(String status) {
		this.status = status;
	  }
	  
	  

}
