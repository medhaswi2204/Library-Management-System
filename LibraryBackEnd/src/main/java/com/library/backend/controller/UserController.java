package com.library.backend.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.library.backend.entity.UserEntity;
import com.library.backend.repository.UserRepository;
import com.library.backend.request.CreateUserRequest;
import com.library.backend.request.LoginRequest;


@CrossOrigin(origins = "http://localhost:5173/")
@RestController
@RequestMapping("/")
public class UserController {

	@Autowired
	private UserRepository userRepository;

	public UserRepository getUserRepository() {
		return userRepository;
	}

	public void setUserRepository(UserRepository userRepository) {
		this.userRepository = userRepository;
	}
	
	
	@GetMapping("/login")
	public ResponseEntity<String> testLoginEndpoint(){
		return ResponseEntity.ok("Login endpoints is rechable!");
	}
	
	
	@PostMapping("/login")
	public ResponseEntity<?>login(@RequestBody LoginRequest loginRequest){
		
		Optional<UserEntity> userOpt = userRepository.findByUsername(loginRequest.getUsername());
		if(userOpt.isPresent()) {
			UserEntity user = userOpt.get();
			
			if(user.getUserpassword().equals(loginRequest.getUserpassword())) {
				Map<String, String> response = new HashMap<>();
				response.put("username", user.getUsername());
				response.put("role", user.getRole());
				return ResponseEntity.ok(response);
			}
		}
		
		 return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Credentials");
		
//		return ResponseEntity.ok("Login Successful");
		
//		return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Credentials");
		
	}
	
	@GetMapping("/users")
	public ResponseEntity<?> getAllUsers() {
	    try {
	        return ResponseEntity.ok(userRepository.findAll());
	    } catch (Exception e) {
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
	            .body("Failed to fetch users");
	    }
	}
	
	@GetMapping("/users/username/{username}")
	public ResponseEntity<?> getUserByUsername(@PathVariable String username) {
	    Optional<UserEntity> userOpt = userRepository.findByUsername(username);
	    if (userOpt.isPresent()) {
	        return ResponseEntity.ok(userOpt.get());
	    } else {
	        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
	    }
	}


	
	@PostMapping("/users")
    public ResponseEntity<?> createUser(@RequestBody CreateUserRequest request) {
        try {
            if (userRepository.findByUsername(request.getUsername()).isPresent()) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body("Username already exists.");
            }

            UserEntity newUser = new UserEntity();
            newUser.setUsername(request.getUsername());
            newUser.setEmailid(request.getEmailid());
            newUser.setUserpassword(request.getUserpassword()); // store password as entered (no hash)
            newUser.setRole(request.getRole());

            userRepository.save(newUser);
            return ResponseEntity.status(HttpStatus.CREATED).body("User created successfully!");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to create user.");
        }
	}
	
	@DeleteMapping("/users/{id}")
	public ResponseEntity<?> deleteUser(@PathVariable Integer id) {
	    if (!userRepository.existsById(id)) {
	        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
	    }
	    try {
	        userRepository.deleteById(id);
	        return ResponseEntity.ok("User deleted successfully");
	    } catch (Exception e) {
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to delete user");
	    }
	}

	
}

