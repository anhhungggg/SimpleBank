package com.oatfleik.simplebank.dto.response;

import com.oatfleik.simplebank.data.enums.Currency;

import java.math.BigDecimal;
import java.util.UUID;

public record ExchangeResponse(
        UUID sourceAccountId,
        Currency sourceCurrency,
        BigDecimal sourceAmount,
        BigDecimal sourceBalanceAfter,
        UUID targetAccountId,
        Currency targetCurrency,
        BigDecimal targetAmount,
        BigDecimal targetBalanceAfter
) {}
