package com.oatfleik.simplebank.data.entity;

import com.oatfleik.simplebank.data.enums.Currency;
import com.oatfleik.simplebank.data.enums.TransactionType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.ZonedDateTime;

@Entity
@Table(name = "transactions")
@Getter
@Setter
@NoArgsConstructor
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "account_id", nullable = false)
    private Account account;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 6)
    private TransactionType type;

    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 3)
    private Currency currency;

    private String description;

    @Column(nullable = false, columnDefinition = "TIMESTAMP WITH TIME ZONE")
    private ZonedDateTime timestamp;

    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal balanceAfter;

    @PrePersist
    private void prePersist() {
        if (timestamp == null) timestamp = ZonedDateTime.now();
    }

    public Transaction(Account account, TransactionType type, BigDecimal amount,
                       Currency currency, String description, BigDecimal balanceAfter) {
        this.account = account;
        this.type = type;
        this.amount = amount;
        this.currency = currency;
        this.description = description;
        this.balanceAfter = balanceAfter;
    }
}
