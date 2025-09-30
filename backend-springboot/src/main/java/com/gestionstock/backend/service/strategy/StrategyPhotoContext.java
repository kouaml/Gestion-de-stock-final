package com.gestionstock.backend.service.strategy;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.BeanFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.InputStream;

@Service
@Slf4j
public class StrategyPhotoContext {

    private final BeanFactory beanFactory;

    @Autowired
    public StrategyPhotoContext(BeanFactory beanFactory) {
        this.beanFactory = beanFactory;
    }

    public Object savePhoto(String context, Integer id, InputStream photo, String title) throws Exception {
        String strategyName = context + "Strategy";
        Strategy strategy = beanFactory.getBean(strategyName, Strategy.class);
        return strategy.savePhoto(id, photo, title);
    }
}