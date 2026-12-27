package be.ephec.backend.creneau;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface CreneauRepository extends JpaRepository<Creneau, UUID> {

}
