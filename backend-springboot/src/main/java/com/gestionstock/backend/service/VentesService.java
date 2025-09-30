package com.gestionstock.backend.service;

import com.gestionstock.backend.dto.VentesDto;
import com.gestionstock.backend.dto.LigneVenteDto;
import com.gestionstock.backend.entity.Ventes;
import com.gestionstock.backend.entity.LigneVente;
import com.gestionstock.backend.entity.Article;
import com.gestionstock.backend.repository.VentesRepository;
import com.gestionstock.backend.repository.LigneVenteRepository;
import com.gestionstock.backend.repository.ArticleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class VentesService {

    @Autowired
    private VentesRepository ventesRepository;

    @Autowired
    private LigneVenteRepository ligneVenteRepository;

    @Autowired
    private ArticleRepository articleRepository;

    public VentesDto save(VentesDto ventesDto) {
        Ventes ventes = convertToEntity(ventesDto);
        if (ventes.getDateVente() == null) {
            ventes.setDateVente(Instant.now());
        }
        
        Ventes savedVentes = ventesRepository.save(ventes);
        
        // Sauvegarder les lignes de vente
        if (ventesDto.getLigneVentes() != null) {
            for (LigneVenteDto ligneDto : ventesDto.getLigneVentes()) {
                LigneVente ligne = convertLigneToEntity(ligneDto);
                ligne.setVente(savedVentes);
                ligneVenteRepository.save(ligne);
            }
        }
        
        return convertToDto(savedVentes);
    }

    public VentesDto findById(Long id) {
        Ventes ventes = ventesRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Vente non trouvée avec l'ID: " + id));
        return convertToDto(ventes);
    }

    public VentesDto findByCode(String code) {
        Ventes ventes = ventesRepository.findByCode(code)
            .orElseThrow(() -> new RuntimeException("Vente non trouvée avec le code: " + code));
        return convertToDto(ventes);
    }

    public List<VentesDto> findAll() {
        return ventesRepository.findAll().stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
    }

    public void delete(Long id) {
        if (!ventesRepository.existsById(id)) {
            throw new RuntimeException("Vente non trouvée avec l'ID: " + id);
        }
        ventesRepository.deleteById(id);
    }

    private Ventes convertToEntity(VentesDto dto) {
        Ventes ventes = new Ventes();
        ventes.setId(dto.getId());
        ventes.setCode(dto.getCode());
        ventes.setDateVente(dto.getDateVente());
        ventes.setCommentaire(dto.getCommentaire());
        ventes.setIdEntreprise(dto.getIdEntreprise());
        return ventes;
    }

    private LigneVente convertLigneToEntity(LigneVenteDto dto) {
        LigneVente ligne = new LigneVente();
        ligne.setId(dto.getId());
        ligne.setQuantite(dto.getQuantite());
        ligne.setPrixUnitaire(dto.getPrixUnitaire());
        ligne.setIdEntreprise(dto.getIdEntreprise());
        
        if (dto.getArticleId() != null) {
            Article article = articleRepository.findById(dto.getArticleId())
                .orElseThrow(() -> new RuntimeException("Article non trouvé avec l'ID: " + dto.getArticleId()));
            ligne.setArticle(article);
        }
        
        return ligne;
    }

    private VentesDto convertToDto(Ventes ventes) {
        VentesDto dto = new VentesDto();
        dto.setId(ventes.getId());
        dto.setCode(ventes.getCode());
        dto.setDateVente(ventes.getDateVente());
        dto.setCommentaire(ventes.getCommentaire());
        dto.setIdEntreprise(ventes.getIdEntreprise());
        
        if (ventes.getLigneVentes() != null) {
            List<LigneVenteDto> lignesDto = ventes.getLigneVentes().stream()
                .map(this::convertLigneToDto)
                .collect(Collectors.toList());
            dto.setLigneVentes(lignesDto);
        }
        
        return dto;
    }

    private LigneVenteDto convertLigneToDto(LigneVente ligne) {
        LigneVenteDto dto = new LigneVenteDto();
        dto.setId(ligne.getId());
        dto.setVenteId(ligne.getVente().getId());
        dto.setQuantite(ligne.getQuantite());
        dto.setPrixUnitaire(ligne.getPrixUnitaire());
        dto.setIdEntreprise(ligne.getIdEntreprise());
        
        if (ligne.getArticle() != null) {
            dto.setArticleId(ligne.getArticle().getId());
            dto.setArticleDesignation(ligne.getArticle().getDesignation());
        }
        
        return dto;
    }
}

