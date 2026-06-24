package com.oatfleik.simplebank.controller;

import com.oatfleik.simplebank.dto.request.CreateAccountRequest;
import com.oatfleik.simplebank.dto.request.DepositRequest;
import com.oatfleik.simplebank.dto.request.WithdrawRequest;
import com.oatfleik.simplebank.dto.response.AccountResponse;
import com.oatfleik.simplebank.dto.response.BalanceResponse;
import com.oatfleik.simplebank.dto.response.TransactionResponse;
import com.oatfleik.simplebank.service.AccountService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AccountResponse createAccount(@Valid @RequestBody CreateAccountRequest request) {
        return accountService.createAccount(request);
    }

    @GetMapping("/{accountId}")
    public AccountResponse getAccount(@PathVariable UUID accountId) {
        return accountService.getAccount(accountId);
    }

    @GetMapping("/{accountId}/balance")
    public BalanceResponse getBalance(@PathVariable UUID accountId) {
        AccountResponse account = accountService.getAccount(accountId);
        return new BalanceResponse(account.id(), account.accountNumber(), account.currency(), account.balance());
    }

    @PostMapping("/{accountId}/deposit")
    public AccountResponse deposit(@PathVariable UUID accountId,
                                   @Valid @RequestBody DepositRequest request) {
        return accountService.deposit(accountId, request);
    }

    @PostMapping("/{accountId}/withdraw")
    public AccountResponse withdraw(@PathVariable UUID accountId,
                                    @Valid @RequestBody WithdrawRequest request) {
        return accountService.withdraw(accountId, request);
    }

    @GetMapping("/{accountId}/transactions")
    public Page<TransactionResponse> getTransactions(
            @PathVariable UUID accountId,
            @PageableDefault(size = 20, sort = "timestamp") Pageable pageable) {
        return accountService.getTransactions(accountId, pageable);
    }
}
