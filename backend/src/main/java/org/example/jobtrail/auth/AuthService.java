package org.example.jobtrail.auth;

import org.example.jobtrail.common.exception.EmailAlreadyUsedException;
import org.example.jobtrail.user.User;
import org.example.jobtrail.user.UserRepository;
import org.example.jobtrail.user.UserResponse;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if(userRepository.existsByEmail(email)){
            throw new EmailAlreadyUsedException(email);
        }
        String hashedPassword = passwordEncoder.encode(request.password());
        User user = new User(request.fullName().trim(), email, hashedPassword);
        User saved = userRepository.save(user);
        return UserResponse.from(saved);
    }
}
