package com.oatfleik.simplebank.dto.response;

import com.oatfleik.simplebank.data.entity.Account;
import com.oatfleik.simplebank.data.enums.Currency;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record AccountResponse(
        UUID id,
        UUID userId,
        String userName,
        String accountNumber,
        Currency currency,
        BigDecimal balance,
        LocalDateTime createdAt
) {
    public static AccountResponse from(Account account) {
        return new AccountResponse(
                account.getId(),
                account.getUser().getId(),
                account.getUser().getName(),
                account.getAccountNumber(),
                account.getCurrency(),
                account.getBalance(),
                account.getCreatedAt()
        );
    }
}
