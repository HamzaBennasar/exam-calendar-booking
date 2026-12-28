package be.ephec.backend.creneau;

public class InvalidCreneauException extends RuntimeException {
    public InvalidCreneauException(String message) {
        super(message);
    }
}
