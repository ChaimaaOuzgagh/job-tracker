package org.example.jobtrail.user.dto;

import org.example.jobtrail.user.entity.User;

public record UserResponse(Long id, String fullName, String email) {
    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getFullName(), user.getEmail());
    }
}
