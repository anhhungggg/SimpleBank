package com.oatfleik.simplebank.service;

import org.springframework.stereotype.Service;

import java.math.BigInteger;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class IbanService {

    private static final String COUNTRY_CODE = "SE";
    private static final String BANK_CODE = "500";

    public String generate() {
        String bban = BANK_CODE + randomDigits(17);
        int check = 98 - mod97(bban + letterDigits(COUNTRY_CODE) + "00");
        return COUNTRY_CODE + String.format("%02d", check) + bban;
    }

    private int mod97(String digits) {
        return new BigInteger(digits).mod(BigInteger.valueOf(97)).intValue();
    }

    private String letterDigits(String s) {
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) sb.append(Character.getNumericValue(c));
        return sb.toString();
    }

    private String randomDigits(int length) {
        StringBuilder sb = new StringBuilder(length);
        for (int i = 0; i < length; i++) sb.append(ThreadLocalRandom.current().nextInt(10));
        return sb.toString();
    }
}
