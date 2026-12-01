package com.estetica.grisel.shared;

import java.util.function.Consumer;

public interface Fixture<T, B> {
    T get();
    T get(Consumer<B> customizer);
}