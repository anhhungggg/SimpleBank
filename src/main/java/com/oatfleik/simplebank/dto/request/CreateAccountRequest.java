package com.oatfleik.simplebank.dto.request;

import com.oatfleik.simplebank.data.enums.Currency;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record CreateAccountRequest(
        @NotNull UUID userId,
        @NotNull Currency currency
) {}
