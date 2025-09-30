package com.gestionstock.backend.dto;

import com.gestionstock.backend.entity.MouvementStock;
import com.gestionstock.backend.enums.TypeMvtStk;
import com.gestionstock.backend.enums.SourceMvtStk;
import java.time.LocalDateTime;

public class MouvementStockDto {
    private Long id;
    private LocalDateTime dateMouvement;
    private Integer quantite;
    private ArticleDto article;
    private String typeMouvement;
    private String sourceMouvement;
    private Long idEntreprise;
    
    public MouvementStockDto() {}
    
    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public LocalDateTime getDateMouvement() { return dateMouvement; }
    public void setDateMouvement(LocalDateTime dateMouvement) { this.dateMouvement = dateMouvement; }
    
    public Integer getQuantite() { return quantite; }
    public void setQuantite(Integer quantite) { this.quantite = quantite; }
    
    public ArticleDto getArticle() { return article; }
    public void setArticle(ArticleDto article) { this.article = article; }
    
    public String getTypeMouvement() { return typeMouvement; }
    public void setTypeMouvement(String typeMouvement) { this.typeMouvement = typeMouvement; }
    
    public String getSourceMouvement() { return sourceMouvement; }
    public void setSourceMouvement(String sourceMouvement) { this.sourceMouvement = sourceMouvement; }
    
    public Long getIdEntreprise() { return idEntreprise; }
    public void setIdEntreprise(Long idEntreprise) { this.idEntreprise = idEntreprise; }
    
    // Méthodes de mapping identiques au backend de référence
    public static MouvementStockDto fromEntity(MouvementStock mvtStk) {
        if (mvtStk == null) {
            return null;
        }
        
        MouvementStockDto dto = new MouvementStockDto();
        dto.setId(mvtStk.getId());
        dto.setDateMouvement(mvtStk.getDateMouvement());
        dto.setQuantite(mvtStk.getQuantite());
        dto.setTypeMouvement(mvtStk.getTypeMouvement());
        dto.setSourceMouvement(mvtStk.getSourceMouvement());
        dto.setIdEntreprise(mvtStk.getIdEntreprise());
        
        if (mvtStk.getArticle() != null) {
            ArticleDto articleDto = new ArticleDto();
            articleDto.setId(mvtStk.getArticle().getId());
            articleDto.setDesignation(mvtStk.getArticle().getDesignation());
            articleDto.setCodeArticle(mvtStk.getArticle().getCodeArticle());
            dto.setArticle(articleDto);
        }
        
        return dto;
    }
    
    public static MouvementStock toEntity(MouvementStockDto dto) {
        if (dto == null) {
            return null;
        }
        
        MouvementStock mvtStk = new MouvementStock();
        mvtStk.setId(dto.getId());
        mvtStk.setDateMouvement(dto.getDateMouvement());
        mvtStk.setQuantite(dto.getQuantite());
        mvtStk.setTypeMouvement(dto.getTypeMouvement());
        mvtStk.setSourceMouvement(dto.getSourceMouvement());
        mvtStk.setIdEntreprise(dto.getIdEntreprise());
        
        return mvtStk;
    }
    
    public static class ArticleDto {
        private Long id;
        private String designation;
        private String codeArticle;
        
        public ArticleDto() {}
        
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        
        public String getDesignation() { return designation; }
        public void setDesignation(String designation) { this.designation = designation; }
        
        public String getCodeArticle() { return codeArticle; }
        public void setCodeArticle(String codeArticle) { this.codeArticle = codeArticle; }
    }
}