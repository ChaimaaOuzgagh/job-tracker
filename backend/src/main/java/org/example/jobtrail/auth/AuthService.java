package org.example.jobtrail.auth;

import org.example.jobtrail.common.exception.EmailAlreadyUsedException;
import org.example.jobtrail.security.JwtService;
import org.example.jobtrail.user.User;
import org.example.jobtrail.user.UserRepository;
import org.example.jobtrail.user.UserResponse;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authManager;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, AuthenticationManager authManager, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authManager = authManager;
        this.jwtService = jwtService;
    }

    public UserResponse register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new EmailAlreadyUsedException(email);
        }
        String hashedPassword = passwordEncoder.encode(request.password());
        User user = new User(request.fullName().trim(), email, hashedPassword);
        User saved = userRepository.save(user);
        return UserResponse.from(saved);
    }

    public LoginResponse login(LoginRequest request){
        String email = request.email().trim().toLowerCase();
        authManager.authenticate(new UsernamePasswordAuthenticationToken(email,request.password()));
        String token = jwtService.generateToken(email);
        return new LoginResponse(token);
    }
}
