package com.oatfleik.simplebank.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExternalLoggingService {

    private static final String LOGGING_URL = "https://tools-httpstatus.pickup-services.com/200";

    private final RestClient restClient;

    public void log(String message) {
        try {
            restClient.get()
                    .uri(LOGGING_URL)
                    .retrieve()
                    .toBodilessEntity();
            log.info("External logging call succeeded for: {}", message);
        } catch (Exception ex) {
            log.warn("External logging call failed (non-blocking): {}", ex.getMessage());
        }
    }
}
