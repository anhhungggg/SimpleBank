package com.oatfleik.simplebank;

import com.oatfleik.simplebank.data.enums.Currency;
import com.oatfleik.simplebank.dto.request.CreateAccountRequest;
import com.oatfleik.simplebank.dto.request.CreateUserRequest;
import com.oatfleik.simplebank.dto.request.DepositRequest;
import com.oatfleik.simplebank.dto.request.WithdrawRequest;
import com.oatfleik.simplebank.dto.response.AccountResponse;
import com.oatfleik.simplebank.dto.response.UserResponse;
import com.oatfleik.simplebank.service.AccountService;
import com.oatfleik.simplebank.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserService userService;
    private final AccountService accountService;

    @Override
    public void run(String... args) {
        // User 1: Alice
        UserResponse alice = userService.createUser(new CreateUserRequest("Alice"));
        AccountResponse aliceEur = accountService.createAccount(new CreateAccountRequest(alice.id(), Currency.EUR));
        AccountResponse aliceUsd = accountService.createAccount(new CreateAccountRequest(alice.id(), Currency.USD));
        AccountResponse aliceSek = accountService.createAccount(new CreateAccountRequest(alice.id(), Currency.SEK));

        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(5000), "Initial deposit"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(1200), "Salary"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(300), Currency.EUR, "Rent"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(150), Currency.EUR, "Groceries"));
        accountService.deposit(aliceUsd.id(), new DepositRequest(BigDecimal.valueOf(2000), "Initial deposit"));
        accountService.withdraw(aliceUsd.id(), new WithdrawRequest(BigDecimal.valueOf(500), Currency.USD, "Online shopping"));
        accountService.deposit(aliceSek.id(), new DepositRequest(BigDecimal.valueOf(10000), "Initial deposit"));

        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(5000), "Initial deposit"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(1200), "Salary"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(300), Currency.EUR, "Rent"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(150), Currency.EUR, "Groceries"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(5000), "Initial deposit"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(1200), "Salary"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(300), Currency.EUR, "Rent"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(150), Currency.EUR, "Groceries"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(5000), "Initial deposit"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(1200), "Salary"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(300), Currency.EUR, "Rent"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(150), Currency.EUR, "Groceries"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(5000), "Initial deposit"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(1200), "Salary"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(300), Currency.EUR, "Rent"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(150), Currency.EUR, "Groceries"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(5000), "Initial deposit"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(1200), "Salary"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(300), Currency.EUR, "Rent"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(150), Currency.EUR, "Groceries"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(5000), "Initial deposit"));
        accountService.deposit(aliceEur.id(), new DepositRequest(BigDecimal.valueOf(1200), "Salary"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(300), Currency.EUR, "Rent"));
        accountService.withdraw(aliceEur.id(), new WithdrawRequest(BigDecimal.valueOf(150), Currency.EUR, "Groceries"));
        // User 2: Bob
        UserResponse bob = userService.createUser(new CreateUserRequest("Bob"));
        AccountResponse bobGbp = accountService.createAccount(new CreateAccountRequest(bob.id(), Currency.GBP));
        AccountResponse bobVnd = accountService.createAccount(new CreateAccountRequest(bob.id(), Currency.VND));

        accountService.deposit(bobGbp.id(), new DepositRequest(BigDecimal.valueOf(3000), "Initial deposit"));
        accountService.withdraw(bobGbp.id(), new WithdrawRequest(BigDecimal.valueOf(200), Currency.GBP, "Utilities"));
        accountService.deposit(bobVnd.id(), new DepositRequest(BigDecimal.valueOf(50000000), "Initial deposit"));
        accountService.withdraw(bobVnd.id(), new WithdrawRequest(BigDecimal.valueOf(1000000), Currency.VND, "Food"));

        log.info("Demo data initialized: 2 users, 5 accounts, multiple transactions");
    }
}
