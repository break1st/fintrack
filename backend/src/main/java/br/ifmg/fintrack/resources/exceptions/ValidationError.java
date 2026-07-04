package br.ifmg.fintrack.resources.exceptions;

import lombok.Getter;

import java.util.ArrayList;
import java.util.List;

@Getter
public class ValidationError extends StandardError {

    private final List<FieldMessage> errors = new ArrayList<>();

    public void addFieldMessage(FieldMessage fieldMessage) {
        this.errors.add(fieldMessage);
    }
}
