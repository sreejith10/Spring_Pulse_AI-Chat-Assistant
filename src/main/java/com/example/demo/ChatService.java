package com.example.demo;

import org.springframework.ai.chat.model.ChatModel;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

@Service
public class ChatService {
	 private final ChatModel chatModel;
	    private final ChatRepository chatRepository;

	    public ChatService(ChatModel chatModel, ChatRepository chatRepository) {
	        this.chatModel = chatModel;
	        this.chatRepository = chatRepository;
	    }

	    @Transactional
	    public String getAiResponse(String userMessage) {
	        // 1. Save user message to MySQL
	        chatRepository.save(new ChatMessage("USER", userMessage));

	        // 2. Call the AI (Ollama/Llama3)
	        String aiResponse = chatModel.call(userMessage);

	        // 3. Save AI response to MySQL
	        chatRepository.save(new ChatMessage("BOT", aiResponse));

	        return aiResponse;
	    }
	    

}
