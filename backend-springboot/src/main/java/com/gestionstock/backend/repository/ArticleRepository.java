package com.gestionstock.backend.repository;

import com.gestionstock.backend.entity.Article;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ArticleRepository extends JpaRepository<Article, Long> {
    
    Optional<Article> findByCodeArticle(String codeArticle);
    
    List<Article> findByCategoryId(Long categoryId);
    
    @Query("SELECT a FROM Article a WHERE a.category.id = :categoryId")
    List<Article> findAllByCategoryId(@Param("categoryId") Long categoryId);
}