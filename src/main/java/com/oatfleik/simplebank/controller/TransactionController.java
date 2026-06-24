package com.oatfleik.simplebank.controller;

import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import com.oatfleik.simplebank.dto.response.TransactionResponse;
import com.oatfleik.simplebank.service.TransactionService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @GetMapping("/{id}")
    public TransactionResponse getTransaction(@PathVariable Long id) {
        return transactionService.getTransaction(id);
    }

    @GetMapping("/{id}/export")
    public void exportPdf(@PathVariable Long id, HttpServletResponse response) throws IOException {
        TransactionResponse tx = transactionService.getTransaction(id);

        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition", "attachment; filename=\"transaction-" + id + ".pdf\"");

        try (Document document = new Document()) {
            PdfWriter.getInstance(document, response.getOutputStream());
            document.open();
            document.add(new Paragraph("TRANSACTION REPORT"));
            document.add(new Paragraph(""));
            document.add(new Paragraph("Transaction ID : " + tx.id()));
            document.add(new Paragraph("Account IBAN   : " + tx.accountNumber()));
            document.add(new Paragraph("Type           : " + tx.type()));
            document.add(new Paragraph("Amount         : " + tx.amount() + " " + tx.currency()));
            document.add(new Paragraph("Description    : " + (tx.description() != null ? tx.description() : "—")));
            document.add(new Paragraph("Timestamp      : " + tx.timestamp()));
            document.add(new Paragraph("Balance After  : " + tx.balanceAfter() + " " + tx.currency()));
        }
    }
}
