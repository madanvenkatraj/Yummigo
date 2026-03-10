package com.food.backend.controller;

import com.food.backend.model.User;
import com.food.backend.repository.UserRepository;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.GeneralSecurityException;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Value("${google.clientId:}")
    private String googleClientId;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/google")
    public ResponseEntity<Map<String, Object>> googleAuth(@RequestBody TokenRequest tokenReq) {
        Map<String, Object> response = new HashMap<>();

        try {
            if (googleClientId == null || googleClientId.isBlank()) {
                response.put("success", false);
                response.put("message", "Google Client ID is not configured on the server");
                return ResponseEntity.status(500).body(response);
            }

            String idTokenString = tokenReq.getId_token();
            if (idTokenString == null || idTokenString.isBlank()) {
                response.put("success", false);
                response.put("message", "Missing id_token");
                return ResponseEntity.badRequest().body(response);
            }

            NetHttpTransport transport = new NetHttpTransport();
            GsonFactory jsonFactory = new GsonFactory();
            GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(transport, jsonFactory)
                    .setAudience(Collections.singletonList(googleClientId))
                    .build();

            GoogleIdToken idToken = verifier.verify(idTokenString);
            if (idToken == null) {
                response.put("success", false);
                response.put("message", "Invalid ID token");
                return ResponseEntity.status(401).body(response);
            }

            GoogleIdToken.Payload payload = idToken.getPayload();
            String googleSub = payload.getSubject();
            String email = payload.getEmail();
            String name = (String) payload.get("name");
            String picture = (String) payload.get("picture");

            // Find user by Google sub; if not exists, try by email (link existing local account)
            User user = userRepository.findByGoogleId(googleSub);
            if (user == null && email != null) {
                user = userRepository.findByEmail(email);
            }

            if (user == null) {
                user = new User();
                user.setName(name != null ? name : "");
                user.setEmail(email);
                user.setPassword(null); // password not used for Google accounts
                user.setRole("user");
            }

            // Update/link Google details
            user.setGoogleId(googleSub);
            if (name != null && (user.getName() == null || user.getName().isBlank())) {
                user.setName(name);
            }
            if (picture != null) {
                user.setProfilePicture(picture);
            }

            User saved = userRepository.save(user);

            response.put("success", true);
            response.put("token", "token_" + saved.getId());
            response.put("role", saved.getRole());
            response.put("userId", saved.getId());
            response.put("email", saved.getEmail());
            response.put("name", saved.getName());
            return ResponseEntity.ok(response);
        } catch (GeneralSecurityException e) {
            response.put("success", false);
            response.put("message", "Security error verifying token");
            return ResponseEntity.status(500).body(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "An error occurred during Google authentication");
            return ResponseEntity.status(500).body(response);
        }
    }

    public static class TokenRequest {
        private String id_token;

        public String getId_token() {
            return id_token;
        }

        public void setId_token(String id_token) {
            this.id_token = id_token;
        }
    }
}



