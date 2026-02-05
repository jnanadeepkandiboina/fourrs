package com.spring.fourrs.common.service;

import com.spring.fourrs.common.entity.ContactMessage;
import com.spring.fourrs.common.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactMessageService {

    @Autowired
    private ContactMessageRepository repository;

    public void saveMessage(ContactMessage message) {
        repository.save(message);
    }

    public List<ContactMessage> findAllMessages() {
        return repository.findAll();
    }

    public ContactMessage markAsRead(Long id) {
        return repository.findById(id)
                .map(message -> {
                    message.setStatus("read");
                    return repository.save(message);
                })
                .orElseThrow(() -> new RuntimeException("Message not found"));
    }

    public ContactMessage markAsUnread(Long id) {
        return repository.findById(id)
                .map(message -> {
                    message.setStatus("unread");
                    return repository.save(message);
                })
                .orElseThrow(() -> new RuntimeException("Message not found"));
    }
}
