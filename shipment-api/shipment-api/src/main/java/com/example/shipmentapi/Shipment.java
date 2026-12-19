package com.example.shipmentapi; 
import lombok.AllArgsConstructor; 
import lombok.Data; 


 
import lombok.NoArgsConstructor; 
import org.springframework.data.annotation.Id; 
import org.springframework.data.mongodb.core.mapping.Document; 
 
@Document(collection = "shipments") 
@Data 
@NoArgsConstructor 
@AllArgsConstructor 
public class Shipment { 
 
    @Id 
    private String id; 
 
    private String senderName; 
    private String receiverName; 
    private String destination; 
    private String status; // PENDING, IN_TRANSIT or DELIVERED 
}