import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { CommonModule } from '@angular/common'; // Import CommonModule
import { WeatherService } from '../services/weather';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule], // Add CommonModule and FormsModule
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class WeatherComponent {
  cityName: string = 'London'; // Default city
  weatherData: any;
  errorMessage: string | null = null;

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    // Load weather for the default city on component load
    this.getWeather();
  }

  getWeather(): void {
    if (!this.cityName) {
      this.errorMessage = "Please enter a city name.";
      return;
    }
    this.errorMessage = null;
    this.weatherData = null; // Clear previous data

    this.weatherService.getWeatherByCity(this.cityName).subscribe({
      next: (data:any) => {
        this.weatherData = data;
        console.log(this.weatherData); // For debugging
      },
      error: (err:any) => {
        this.errorMessage = 'City not found or API error. Please try again.';
        console.error(err);
      }
    });
  }
}