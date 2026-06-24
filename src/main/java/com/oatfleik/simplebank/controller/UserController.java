package com.oatfleik.simplebank.controller;

import com.oatfleik.simplebank.dto.response.AccountResponse;
import com.oatfleik.simplebank.dto.request.CreateUserRequest;
import com.oatfleik.simplebank.dto.response.UserResponse;
import com.oatfleik.simplebank.service.AccountService;
import com.oatfleik.simplebank.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final AccountService accountService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse createUser(@Valid @RequestBody CreateUserRequest request) {
        return userService.createUser(request);
    }

    @GetMapping("/{userId}")
    public UserResponse getUser(@PathVariable UUID userId) {
        return userService.getUser(userId);
    }

    @GetMapping("/{userId}/accounts")
    public List<AccountResponse> getUserAccounts(@PathVariable UUID userId) {
        return accountService.getAccountsByUser(userId);
    }
}
