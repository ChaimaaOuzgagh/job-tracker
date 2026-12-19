package org.example.jobtrail.common.exception;

public class EmailAlreadyUsedException extends RuntimeException {
    public EmailAlreadyUsedException(String email) {
        super("This email is already used: " + email);
    }
}
