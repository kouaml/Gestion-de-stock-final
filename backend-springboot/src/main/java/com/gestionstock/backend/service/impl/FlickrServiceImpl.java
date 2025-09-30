package com.gestionstock.backend.service.impl;

import com.gestionstock.backend.service.FlickrService;
import com.flickr4java.flickr.Flickr;
import com.flickr4java.flickr.REST;
import com.flickr4java.flickr.RequestContext;
import com.flickr4java.flickr.auth.Auth;
import com.flickr4java.flickr.auth.Permission;
import com.flickr4java.flickr.uploader.UploadMetaData;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.InputStream;

@Service
@Slf4j
public class FlickrServiceImpl implements FlickrService {

    @Value("${flickr.apiKey}")
    private String apiKey;

    @Value("${flickr.apiSecret}")
    private String apiSecret;

    @Value("${flickr.appKey}")
    private String appKey;

    @Value("${flickr.appSecret}")
    private String appSecret;

    private Flickr flickr;

    @Override
    public String savePhoto(InputStream photo, String title) {
        // Si les clés Flickr ne sont pas configurées, sauvegarder localement
        if ("your_flickr_api_key".equals(apiKey) || apiKey == null) {
            log.info("Clés Flickr non configurées, sauvegarde locale");
            return savePhotoLocally(photo, title);
        }
        
        try {
            connect();
            UploadMetaData uploadMetaData = new UploadMetaData();
            uploadMetaData.setTitle(title);

            String photoId = flickr.getUploader().upload(photo, uploadMetaData);
            return flickr.getPhotosInterface().getPhoto(photoId).getMedium640Url();
        } catch (Exception e) {
            log.error("Erreur lors de l'upload vers Flickr: {}", e.getMessage());
            // Sauvegarder localement en cas d'erreur
            return savePhotoLocally(photo, title);
        }
    }
    
    private String savePhotoLocally(InputStream photo, String title) {
        try {
            // Convertir l'image en Base64
            byte[] imageBytes = photo.readAllBytes();
            String base64Image = java.util.Base64.getEncoder().encodeToString(imageBytes);
            
            // Retourner l'URL data avec l'image encodée
            String dataUrl = "data:image/jpeg;base64," + base64Image;
            log.info("Photo sauvegardée en Base64, taille: {} bytes", imageBytes.length);
            return dataUrl;
            
        } catch (Exception e) {
            log.error("Erreur sauvegarde Base64: {}", e.getMessage());
            // En dernier recours, retourner une image de test
            return "https://picsum.photos/640/640?random=" + System.currentTimeMillis();
        }
    }

    private void connect() throws Exception {
        flickr = new Flickr(apiKey, apiSecret, new REST());
        Auth auth = new Auth();
        auth.setPermission(Permission.WRITE);
        auth.setToken(appKey);
        auth.setTokenSecret(appSecret);
        RequestContext requestContext = RequestContext.getRequestContext();
        requestContext.setAuth(auth);
        flickr.setAuth(auth);
    }
}