package com.oatfleik.simplebank.dto.request;

import com.oatfleik.simplebank.data.enums.Currency;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record WithdrawRequest(
        @NotNull @DecimalMin("0.01") BigDecimal amount,
        @NotNull Currency currency,
        String description
) {}
