package com.gestionstock.backend.service.strategy;

import java.io.InputStream;

public interface Strategy<T> {
    T savePhoto(Integer id, InputStream photo, String titre) throws Exception;
}