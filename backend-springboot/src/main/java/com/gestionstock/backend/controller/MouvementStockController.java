package com.gestionstock.backend.controller;

import com.gestionstock.backend.dto.MouvementStockDto;
import com.gestionstock.backend.service.MvtStkService;
import com.gestionstock.backend.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping(Constants.MVTSTK_ENDPOINT)
@CrossOrigin(origins = "http://localhost:3000")
public class MouvementStockController {
    
    @Autowired
    private MvtStkService service;
    
    @GetMapping("/all")
    public List<MouvementStockDto> getAllMouvements() {
        return service.getAllMouvements();
    }
    
    @GetMapping("/stockreel/{articleId}")
    public BigDecimal stockReelArticle(@PathVariable Long articleId) {
        return service.stockReelArticle(articleId);
    }
    
    @GetMapping("/filter/article/{articleId}")
    public List<MouvementStockDto> mvtStkArticle(@PathVariable Long articleId) {
        return service.mvtStkArticle(articleId);
    }
    
    @PostMapping("/entree")
    public MouvementStockDto entreeStock(@RequestBody MouvementStockDto dto) {
        return service.entreeStock(dto);
    }
    
    @PostMapping("/sortie")
    public MouvementStockDto sortieStock(@RequestBody MouvementStockDto dto) {
        return service.sortieStock(dto);
    }
    
    @PostMapping("/correctionpos")
    public MouvementStockDto correctionStockPos(@RequestBody MouvementStockDto dto) {
        return service.correctionStockPos(dto);
    }
    
    @PostMapping("/correctionneg")
    public MouvementStockDto correctionStockNeg(@RequestBody MouvementStockDto dto) {
        return service.correctionStockNeg(dto);
    }
}