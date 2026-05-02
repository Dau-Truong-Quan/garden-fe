import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_BASE, AuthService } from './auth.service';

export interface CustomerProfile {
  id?: string;
  accountId: string;
  fullName: string | null;
  phone: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  address: string | null;
  avatarFileId: string | null;
  avatarUrl: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProfileUpdateRequest {
  fullName?: string | null;
  phone?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
  address?: string | null;
  avatarFileId?: string | null;
}

export interface UploadedFile {
  id: string;
  originalName: string;
  contentType: string;
  sizeBytes: number;
  uploadedBy: string | null;
  createdAt: string;
  url: string;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  get(accountId: string): Observable<CustomerProfile> {
    return this.http.get<CustomerProfile>(`${API_BASE}/api/customers/${accountId}`);
  }

  update(accountId: string, payload: ProfileUpdateRequest): Observable<CustomerProfile> {
    return this.http
      .put<CustomerProfile>(`${API_BASE}/api/customers/${accountId}`, payload)
      .pipe(tap((profile) => this.syncUserFromProfile(profile)));
  }

  uploadAvatar(file: File): Observable<UploadedFile> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<UploadedFile>(`${API_BASE}/api/files`, form);
  }

  setAvatarFileId(accountId: string, avatarFileId: string): Observable<CustomerProfile> {
    return this.http
      .patch<CustomerProfile>(`${API_BASE}/api/customers/${accountId}/avatar`, {
        avatarFileId,
      })
      .pipe(tap((profile) => this.syncUserFromProfile(profile)));
  }

  resolveAvatarUrl(profile: Pick<CustomerProfile, 'avatarUrl' | 'avatarFileId'>): string | null {
    if (profile.avatarUrl) {
      return profile.avatarUrl.startsWith('http')
        ? profile.avatarUrl
        : `${API_BASE}${profile.avatarUrl}`;
    }
    if (profile.avatarFileId) {
      return `${API_BASE}/api/files/${profile.avatarFileId}`;
    }
    return null;
  }

  private syncUserFromProfile(profile: CustomerProfile): void {
    const current = this.auth.user();
    if (!current) return;
    const avatarUrl = this.resolveAvatarUrl(profile) ?? undefined;
    this.auth.updateUser({
      ...current,
      name: profile.fullName?.trim() || current.name,
      avatarFileId: profile.avatarFileId ?? undefined,
      avatarUrl,
      phone: profile.phone ?? undefined,
      dateOfBirth: profile.dateOfBirth ?? undefined,
      gender: profile.gender ?? undefined,
      address: profile.address ?? undefined,
    });
  }
}
