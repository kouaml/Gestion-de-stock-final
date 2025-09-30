package com.gestionstock.backend.service;

import com.gestionstock.backend.dto.MouvementStockDto;
import java.math.BigDecimal;
import java.util.List;

public interface MvtStkService {

    List<MouvementStockDto> getAllMouvements();

    BigDecimal stockReelArticle(Long idArticle);

    List<MouvementStockDto> mvtStkArticle(Long idArticle);

    MouvementStockDto entreeStock(MouvementStockDto dto);

    MouvementStockDto sortieStock(MouvementStockDto dto);

    MouvementStockDto correctionStockPos(MouvementStockDto dto);

    MouvementStockDto correctionStockNeg(MouvementStockDto dto);
}