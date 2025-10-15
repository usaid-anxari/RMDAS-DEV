import { v4 as uuidv4 } from 'uuid';

//    * Generate a unique, URLx-safe token for invitations
export class TokenGenerator {
  static generateInvitationToken(): string {
    // Option 1: Clean UUID (recommended)
    return uuidv4().replace(/-/g, '');
  }

  //    * Generate a short trust code

  static generateTrustCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Removed confusing chars
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  /**
   * Validate token format
   */
  static isValidToken(token: string): boolean {
    // UUID without hyphens: 32 hex characters
    const uuidPattern = /^[0-9a-f]{32}$/i;
    return uuidPattern.test(token);
  }
}
