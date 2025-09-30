package com.gestionstock.backend.service.impl;

import com.gestionstock.backend.dto.MouvementStockDto;
import com.gestionstock.backend.entity.MouvementStock;
import com.gestionstock.backend.entity.Article;
import com.gestionstock.backend.enums.TypeMvtStk;
import com.gestionstock.backend.repository.MouvementStockRepository;
import com.gestionstock.backend.repository.ArticleRepository;
import com.gestionstock.backend.service.MvtStkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MvtStkServiceImpl implements MvtStkService {

    @Autowired
    private MouvementStockRepository repository;
    
    @Autowired
    private ArticleRepository articleRepository;

    @Override
    public List<MouvementStockDto> getAllMouvements() {
        return repository.findAll().stream()
            .map(MouvementStockDto::fromEntity)
            .collect(Collectors.toList());
    }

    @Override
    public BigDecimal stockReelArticle(Long idArticle) {
        if (idArticle == null) {
            return BigDecimal.valueOf(-1);
        }
        
        List<MouvementStock> mouvements = repository.findByArticleId(idArticle);
        BigDecimal stockReel = BigDecimal.ZERO;
        
        for (MouvementStock mvt : mouvements) {
            switch (mvt.getTypeMouvement()) {
                case "ENTREE":
                case "CORRECTION_POS":
                    stockReel = stockReel.add(BigDecimal.valueOf(mvt.getQuantite()));
                    break;
                case "SORTIE":
                case "CORRECTION_NEG":
                    stockReel = stockReel.subtract(BigDecimal.valueOf(mvt.getQuantite()));
                    break;
            }
        }
        
        return stockReel;
    }

    @Override
    public List<MouvementStockDto> mvtStkArticle(Long idArticle) {
        return repository.findByArticleId(idArticle).stream()
            .map(MouvementStockDto::fromEntity)
            .collect(Collectors.toList());
    }

    @Override
    public MouvementStockDto entreeStock(MouvementStockDto dto) {
        return entreePositive(dto, TypeMvtStk.ENTREE);
    }

    @Override
    public MouvementStockDto sortieStock(MouvementStockDto dto) {
        return sortieNegative(dto, TypeMvtStk.SORTIE);
    }

    @Override
    public MouvementStockDto correctionStockPos(MouvementStockDto dto) {
        return entreePositive(dto, TypeMvtStk.CORRECTION_POS);
    }

    @Override
    public MouvementStockDto correctionStockNeg(MouvementStockDto dto) {
        return sortieNegative(dto, TypeMvtStk.CORRECTION_NEG);
    }

    private MouvementStockDto entreePositive(MouvementStockDto dto, TypeMvtStk typeMvtStk) {
        dto.setQuantite(Math.abs(dto.getQuantite()));
        dto.setTypeMouvement(typeMvtStk.name());
        dto.setDateMouvement(LocalDateTime.now());
        
        MouvementStock entity = MouvementStockDto.toEntity(dto);
        if (dto.getArticle() != null && dto.getArticle().getId() != null) {
            Article article = articleRepository.findById(dto.getArticle().getId())
                .orElseThrow(() -> new RuntimeException("Article non trouvé"));
            entity.setArticle(article);
        }
        
        return MouvementStockDto.fromEntity(repository.save(entity));
    }

    private MouvementStockDto sortieNegative(MouvementStockDto dto, TypeMvtStk typeMvtStk) {
        dto.setQuantite(Math.abs(dto.getQuantite()));
        dto.setTypeMouvement(typeMvtStk.name());
        dto.setDateMouvement(LocalDateTime.now());
        
        MouvementStock entity = MouvementStockDto.toEntity(dto);
        if (dto.getArticle() != null && dto.getArticle().getId() != null) {
            Article article = articleRepository.findById(dto.getArticle().getId())
                .orElseThrow(() -> new RuntimeException("Article non trouvé"));
            entity.setArticle(article);
        }
        
        return MouvementStockDto.fromEntity(repository.save(entity));
    }
}