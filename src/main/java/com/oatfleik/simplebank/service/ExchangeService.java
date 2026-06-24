package com.oatfleik.simplebank.service;

import com.oatfleik.simplebank.data.entity.Account;
import com.oatfleik.simplebank.data.entity.Transaction;
import com.oatfleik.simplebank.data.enums.TransactionType;
import com.oatfleik.simplebank.data.repository.AccountRepository;
import com.oatfleik.simplebank.data.repository.TransactionRepository;
import com.oatfleik.simplebank.dto.request.ExchangeRequest;
import com.oatfleik.simplebank.dto.response.ExchangeResponse;
import com.oatfleik.simplebank.exception.AccountNotFoundException;
import com.oatfleik.simplebank.exception.InsufficientFundsException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class ExchangeService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final CurrencyExchangeService currencyExchangeService;

    @Transactional
    public ExchangeResponse exchange(ExchangeRequest request) {
        Account source = accountRepository.findById(request.sourceAccountId())
                .orElseThrow(() -> new AccountNotFoundException(request.sourceAccountId()));
        Account target = accountRepository.findById(request.targetAccountId())
                .orElseThrow(() -> new AccountNotFoundException(request.targetAccountId()));

        BigDecimal sourceAmount = request.amount();

        if (source.getBalance().compareTo(sourceAmount) < 0) {
            throw new InsufficientFundsException();
        }

        BigDecimal convertedAmount = currencyExchangeService.convert(
                sourceAmount, source.getCurrency(), target.getCurrency()
        );

        BigDecimal sourceBalanceAfter = source.getBalance().subtract(sourceAmount);
        BigDecimal targetBalanceAfter = target.getBalance().add(convertedAmount);

        source.setBalance(sourceBalanceAfter);
        target.setBalance(targetBalanceAfter);

        String description = "Exchange " + sourceAmount + " " + source.getCurrency()
                + " → " + convertedAmount + " " + target.getCurrency();

        transactionRepository.save(new Transaction(
                source, TransactionType.DEBIT, sourceAmount,
                source.getCurrency(), description, sourceBalanceAfter
        ));
        transactionRepository.save(new Transaction(
                target, TransactionType.CREDIT, convertedAmount,
                target.getCurrency(), description, targetBalanceAfter
        ));

        accountRepository.save(source);
        accountRepository.save(target);

        return new ExchangeResponse(
                source.getId(), source.getCurrency(), sourceAmount, sourceBalanceAfter,
                target.getId(), target.getCurrency(), convertedAmount, targetBalanceAfter
        );
    }
}
