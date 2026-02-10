package io.sunhacks.project.Models;

import lombok.Data;

@Data
public class Area {
  private int zipcode;
  private String city;
  private int population;
  private float safety;
  private float publicEdu;
  private float affordability;
  private String[] traits;
  private String description;
}
