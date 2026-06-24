package com.oatfleik.simplebank.dto.response;

import com.oatfleik.simplebank.data.enums.Currency;

import java.math.BigDecimal;
import java.util.UUID;

public record BalanceResponse(
        UUID accountId,
        String accountNumber,
        Currency currency,
        BigDecimal balance
) {}
