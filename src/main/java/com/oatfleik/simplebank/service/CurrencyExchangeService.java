package com.oatfleik.simplebank.service;

import com.oatfleik.simplebank.data.enums.Currency;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Map;

@Service
public class CurrencyExchangeService {

    // Rates relative to EUR as base (1 EUR = X units of currency)
    private static final Map<Currency, BigDecimal> RATES = Map.of(
            Currency.EUR, BigDecimal.valueOf(1.0),
            Currency.USD, BigDecimal.valueOf(1.08),
            Currency.SEK, BigDecimal.valueOf(11.5),
            Currency.GBP, BigDecimal.valueOf(0.86),
            Currency.VND, BigDecimal.valueOf(27000.0)
    );

    public BigDecimal convert(BigDecimal amount, Currency from, Currency to) {
        if (from == to) return amount;
        BigDecimal fromRate = RATES.get(from);
        BigDecimal toRate = RATES.get(to);
        return amount.multiply(toRate).divide(fromRate, 4, RoundingMode.HALF_UP);
    }

    public Map<Currency, BigDecimal> getRates() {
        return RATES;
    }
}
