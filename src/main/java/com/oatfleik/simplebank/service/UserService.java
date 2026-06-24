package com.oatfleik.simplebank.service;

import com.oatfleik.simplebank.data.entity.User;
import com.oatfleik.simplebank.data.repository.UserRepository;
import com.oatfleik.simplebank.dto.request.CreateUserRequest;
import com.oatfleik.simplebank.dto.response.UserResponse;
import com.oatfleik.simplebank.exception.UserNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    @Transactional
    public UserResponse createUser(CreateUserRequest request) {
        User user = new User(request.name());
        return UserResponse.from(userRepository.save(user));
    }

    @Transactional(readOnly = true)
    public UserResponse getUser(UUID id) {
        return userRepository.findById(id)
                .map(UserResponse::from)
                .orElseThrow(() -> new UserNotFoundException(id));
    }
}
