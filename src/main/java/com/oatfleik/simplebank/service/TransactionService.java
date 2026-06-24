package com.oatfleik.simplebank.service;

import com.oatfleik.simplebank.data.repository.TransactionRepository;
import com.oatfleik.simplebank.dto.response.TransactionResponse;
import com.oatfleik.simplebank.exception.TransactionNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;

    @Transactional(readOnly = true)
    public TransactionResponse getTransaction(Long id) {
        return transactionRepository.findById(id)
                .map(TransactionResponse::from)
                .orElseThrow(() -> new TransactionNotFoundException(id));
    }
}
