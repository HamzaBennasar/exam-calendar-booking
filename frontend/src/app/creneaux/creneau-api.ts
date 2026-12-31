import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NewCreneauRequest } from './new-creneau-request';
import { Creneau } from './creneau';

@Service()
export class CreneauApi {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/creneaux';

  createCreneau(request: NewCreneauRequest): Observable<void> {
    return this.http.post<void>(this.baseUrl, request);
  }

  getCreneaux(): Observable<Creneau[]> {
    return this.http.get<Creneau[]>(this.baseUrl);
  }
}
