package com.gestionstock.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.util.Base64Utils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/gestiondestock/v1")
@CrossOrigin(origins = "http://localhost:3000")
public class PhotoController {

    // Stockage temporaire des photos en mémoire (pour démo)
    private static final Map<String, String> photoStorage = new HashMap<>();

    @PostMapping("/save/{id}/{title}/{context}")
    public ResponseEntity<String> savePhoto(
            @PathVariable("id") Integer id,
            @PathVariable("title") String title,
            @PathVariable("context") String context,
            @RequestPart("file") MultipartFile file) {
        
        try {
            // Log des paramètres reçus
            System.out.println("Upload photo - ID: " + id + ", Title: " + title + ", Context: " + context);
            System.out.println("Fichier reçu: " + file.getOriginalFilename() + " (" + file.getSize() + " bytes)");
            
            // Convertir en base64 et stocker
            String base64Image = "data:" + file.getContentType() + ";base64," + 
                               Base64Utils.encodeToString(file.getBytes());
            
            String photoKey = context + "_" + id;
            photoStorage.put(photoKey, base64Image);
            
            // Retourner l'URL pour récupérer la photo
            String photoUrl = "http://localhost:8081/gestiondestock/v1/photos/" + context + "/" + id;
            
            return ResponseEntity.ok(photoUrl);
            
        } catch (Exception e) {
            System.err.println("Erreur lors de la sauvegarde de la photo: " + e.getMessage());
            return ResponseEntity.badRequest().body("Erreur lors de la sauvegarde");
        }
    }

    @GetMapping("/photos/{context}/{id}")
    public ResponseEntity<String> getPhoto(
            @PathVariable("context") String context,
            @PathVariable("id") Integer id) {
        
        String photoKey = context + "_" + id;
        String base64Image = photoStorage.get(photoKey);
        
        if (base64Image != null) {
            return ResponseEntity.ok(base64Image);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}