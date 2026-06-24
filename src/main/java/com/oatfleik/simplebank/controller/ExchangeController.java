package com.oatfleik.simplebank.controller;

import com.oatfleik.simplebank.data.enums.Currency;
import com.oatfleik.simplebank.dto.request.ExchangeRequest;
import com.oatfleik.simplebank.dto.response.ExchangeResponse;
import com.oatfleik.simplebank.service.CurrencyExchangeService;
import com.oatfleik.simplebank.service.ExchangeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/exchange")
@RequiredArgsConstructor
public class ExchangeController {

    private final ExchangeService exchangeService;
    private final CurrencyExchangeService currencyExchangeService;

    @GetMapping("/rates")
    public Map<Currency, BigDecimal> getRates() {
        return currencyExchangeService.getRates();
    }

    @PostMapping
    public ExchangeResponse exchange(@Valid @RequestBody ExchangeRequest request) {
        return exchangeService.exchange(request);
    }
}
