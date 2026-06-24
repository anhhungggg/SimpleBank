package com.oatfleik.simplebank.service;

import com.oatfleik.simplebank.data.entity.Account;
import com.oatfleik.simplebank.data.entity.Transaction;
import com.oatfleik.simplebank.data.entity.User;
import com.oatfleik.simplebank.data.enums.TransactionType;
import com.oatfleik.simplebank.data.repository.AccountRepository;
import com.oatfleik.simplebank.data.repository.TransactionRepository;
import com.oatfleik.simplebank.data.repository.UserRepository;
import com.oatfleik.simplebank.dto.request.CreateAccountRequest;
import com.oatfleik.simplebank.dto.request.DepositRequest;
import com.oatfleik.simplebank.dto.request.WithdrawRequest;
import com.oatfleik.simplebank.dto.response.AccountResponse;
import com.oatfleik.simplebank.dto.response.TransactionResponse;
import com.oatfleik.simplebank.exception.AccountNotFoundException;
import com.oatfleik.simplebank.exception.CurrencyMismatchException;
import com.oatfleik.simplebank.exception.InsufficientFundsException;
import com.oatfleik.simplebank.exception.UserNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    private final ExternalLoggingService externalLoggingService;
    private final IbanService ibanService;

    @Transactional
    public AccountResponse createAccount(CreateAccountRequest request) {
        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new UserNotFoundException(request.userId()));
        Account account = new Account(user, request.currency());
        account.setAccountNumber(ibanService.generate());
        return AccountResponse.from(accountRepository.save(account));
    }

    @Transactional(readOnly = true)
    public AccountResponse getAccount(UUID accountId) {
        return accountRepository.findById(accountId)
                .map(AccountResponse::from)
                .orElseThrow(() -> new AccountNotFoundException(accountId));
    }

    @Transactional(readOnly = true)
    public List<AccountResponse> getAccountsByUser(UUID userId) {
        if (!userRepository.existsById(userId)) throw new UserNotFoundException(userId);
        return accountRepository.findByUserId(userId).stream()
                .map(AccountResponse::from)
                .toList();
    }

    @Transactional
    public AccountResponse deposit(UUID accountId, DepositRequest request) {
        Account account = accountRepository.findWithLockById(accountId)
                .orElseThrow(() -> new AccountNotFoundException(accountId));

        BigDecimal newBalance = account.getBalance().add(request.amount());
        account.setBalance(newBalance);

        Transaction tx = new Transaction(
                account,
                TransactionType.CREDIT,
                request.amount(),
                account.getCurrency(),
                request.description() != null ? request.description() : "Deposit",
                newBalance
        );
        transactionRepository.save(tx);
        return AccountResponse.from(accountRepository.save(account));
    }

    @Transactional
    public AccountResponse withdraw(UUID accountId, WithdrawRequest request) {
        Account account = accountRepository.findWithLockById(accountId)
                .orElseThrow(() -> new AccountNotFoundException(accountId));

        if (account.getCurrency() != request.currency()) {
            throw new CurrencyMismatchException(
                    "Account currency is " + account.getCurrency() +
                    " but request currency is " + request.currency()
            );
        }

        if (account.getBalance().compareTo(request.amount()) < 0) {
            throw new InsufficientFundsException();
        }

        externalLoggingService.log("Debit " + request.amount() + " " + request.currency() + " from account " + accountId);

        BigDecimal newBalance = account.getBalance().subtract(request.amount());
        account.setBalance(newBalance);

        Transaction tx = new Transaction(
                account,
                TransactionType.DEBIT,
                request.amount(),
                account.getCurrency(),
                request.description() != null ? request.description() : "Withdrawal",
                newBalance
        );
        transactionRepository.save(tx);
        return AccountResponse.from(accountRepository.save(account));
    }

    @Transactional(readOnly = true)
    public Page<TransactionResponse> getTransactions(UUID accountId, Pageable pageable) {
        if (!accountRepository.existsById(accountId)) throw new AccountNotFoundException(accountId);
        return transactionRepository
                .findByAccountIdOrderByTimestampDesc(accountId, pageable)
                .map(TransactionResponse::from);
    }
}
