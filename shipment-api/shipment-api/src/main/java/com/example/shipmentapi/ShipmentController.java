
package com.example.shipmentapi;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {

    private final ShipmentRepository repository;

    public ShipmentController(ShipmentRepository repository) {
        this.repository = repository;
    }

    // Get all shipments
    @GetMapping
    public List<Shipment> getAll() {
        return repository.findAll();
    }

    // Get one shipment by ID
    @GetMapping("/{id}")
    public ResponseEntity<Shipment> getById(
            @PathVariable String id) {

        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create a new shipment
    @PostMapping
    public ResponseEntity<Shipment> create(
            @RequestBody Shipment shipment) {

        shipment.setId(null);

        Shipment saved = repository.save(shipment);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(saved);
    }

    // Update an existing shipment
    @PutMapping("/{id}")
    public ResponseEntity<Shipment> update(
            @PathVariable String id,
            @RequestBody Shipment shipment) {

        return repository.findById(id)
                .map(existing -> {
                    existing.setSenderName(shipment.getSenderName());
                    existing.setReceiverName(shipment.getReceiverName());
                    existing.setDestination(shipment.getDestination());
                    existing.setStatus(shipment.getStatus());

                    return ResponseEntity.ok(repository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete a shipment
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable String id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
