import { Injectable } from "@nestjs/common";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

@Injectable()
export class PasswordService {
  hash(password: string) {
    const salt = randomBytes(16).toString("hex");
    const hash = scryptSync(password, salt, 64).toString("hex");
    return `scrypt$${salt}$${hash}`;
  }

  verify(password: string, storedHash: string) {
    const [algorithm, salt, hash] = storedHash.split("$");

    if (algorithm !== "scrypt" || !salt || !hash) {
      return false;
    }

    const incoming = Buffer.from(scryptSync(password, salt, 64).toString("hex"), "hex");
    const expected = Buffer.from(hash, "hex");

    return incoming.length === expected.length && timingSafeEqual(incoming, expected);
  }
}
