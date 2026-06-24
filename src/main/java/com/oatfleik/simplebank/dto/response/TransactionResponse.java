package com.oatfleik.simplebank.dto.response;

import com.oatfleik.simplebank.data.entity.Transaction;
import com.oatfleik.simplebank.data.enums.Currency;
import com.oatfleik.simplebank.data.enums.TransactionType;

import java.math.BigDecimal;
import java.time.ZonedDateTime;
import java.util.UUID;

public record TransactionResponse(
        Long id,
        UUID accountId,
        String accountNumber,
        TransactionType type,
        BigDecimal amount,
        Currency currency,
        String description,
        ZonedDateTime timestamp,
        BigDecimal balanceAfter
) {
    public static TransactionResponse from(Transaction tx) {
        return new TransactionResponse(
                tx.getId(),
                tx.getAccount().getId(),
                tx.getAccount().getAccountNumber(),
                tx.getType(),
                tx.getAmount(),
                tx.getCurrency(),
                tx.getDescription(),
                tx.getTimestamp(),
                tx.getBalanceAfter()
        );
    }
}
