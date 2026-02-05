package com.spring.fourrs.common.controller;

import com.spring.fourrs.common.dto.ContactMessageDto;
import com.spring.fourrs.common.entity.ContactMessage;
import com.spring.fourrs.common.service.ContactMessageService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private ContactMessageService contactMessageService;

    @PostMapping
    public ResponseEntity<String> submitContactForm(@Valid @RequestBody ContactMessageDto contactMessageDto) {
        ContactMessage contactMessage = new ContactMessage();
        contactMessage.setName(contactMessageDto.getName());
        contactMessage.setEmail(contactMessageDto.getEmail());
        contactMessage.setPhone(contactMessageDto.getPhone());
        contactMessage.setMessage(contactMessageDto.getMessage());

        contactMessageService.saveMessage(contactMessage);

        return ResponseEntity.ok("Message received successfully");
    }

    @GetMapping
    public ResponseEntity<List<ContactMessage>> getAllMessages() {
        return ResponseEntity.ok(contactMessageService.findAllMessages());
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<ContactMessage> markAsRead(@PathVariable Long id) {
        return ResponseEntity.ok(contactMessageService.markAsRead(id));
    }

    @PutMapping("/{id}/unread")
    public ResponseEntity<ContactMessage> markAsUnread(@PathVariable Long id) {
        return ResponseEntity.ok(contactMessageService.markAsUnread(id));
    }
}
