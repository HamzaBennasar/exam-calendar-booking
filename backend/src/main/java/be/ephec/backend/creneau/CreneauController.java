package be.ephec.backend.creneau;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/creneaux")
public class CreneauController {
    private final CreneauService creneauService;

    public CreneauController(CreneauService creneauService){
        this.creneauService = creneauService;
    }

    @GetMapping
    public List<Creneau> getCreneaux() {
        return creneauService.getCreneaux();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public List<Creneau> createCreneaux(@RequestBody @Valid NewCreneauDto request){
        return creneauService.createCreneaux(request);
    }



}
