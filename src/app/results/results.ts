import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieapiService } from '../movieapi-service';
import { Details } from "../details/details";

@Component({
  selector: 'app-results',
  imports: [RouterLink, Details],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
 movieService = inject(MovieapiService);
}
