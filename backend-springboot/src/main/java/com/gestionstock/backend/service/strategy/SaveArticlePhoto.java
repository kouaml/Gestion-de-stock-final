package com.gestionstock.backend.service.strategy;

import com.gestionstock.backend.entity.Article;
import com.gestionstock.backend.repository.ArticleRepository;
import com.gestionstock.backend.service.FlickrService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.InputStream;

@Service("articleStrategy")
@Slf4j
public class SaveArticlePhoto implements Strategy<Article> {

    private final FlickrService flickrService;
    private final ArticleRepository articleRepository;

    @Autowired
    public SaveArticlePhoto(FlickrService flickrService, ArticleRepository articleRepository) {
        this.flickrService = flickrService;
        this.articleRepository = articleRepository;
    }

    @Override
    public Article savePhoto(Integer id, InputStream photo, String titre) throws Exception {
        Article article = articleRepository.findById(id.longValue()).orElse(null);
        if (article == null) {
            throw new RuntimeException("Article non trouvé avec l'ID: " + id);
        }
        
        String urlPhoto = flickrService.savePhoto(photo, titre);
        article.setPhoto(urlPhoto);
        return articleRepository.save(article);
    }
}