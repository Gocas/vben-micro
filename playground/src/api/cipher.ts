import type { CipherMode } from 'sm-crypto';

import { sm2 } from 'sm-crypto';

export interface EncryptionParams {
  iv: string;
  key: string;
}

// sm2 加密密钥
export const smCipher = {
  iv: 'c738c33d5f4e9f5f25b5d97189040324f14b3d21800e7e678a62e524d65f4aab',
  key: '0472c482b9902a3ea9d6a57130d4f9e11b56605d18073af3c80d8cee42258efa5c7ec76fd3ffda435c3f4f34bf6977f6d119b6f611b348582811081c4ff358c3fe',
};
export class SmEncryption {
  private cipherMode!: CipherMode;
  private iv!: string;
  private key!: string;

  constructor(
    opt: Partial<{ cipherMode: CipherMode; iv: string; key: string }> = {},
  ) {
    const { cipherMode, iv, key } = opt;
    this.key = key || smCipher.key;
    this.iv = iv || smCipher.iv;
    this.cipherMode = cipherMode || 1;
  }

  decrypt(cipherText: string) {
    return sm2.doDecrypt(cipherText, this.iv, this.cipherMode).toString();
  }

  encrypt(cipherText: string) {
    return sm2.doEncrypt(cipherText, this.key, this.cipherMode).toString();
  }
}
