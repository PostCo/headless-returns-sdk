const IPV4_MAPPED = 0xffff_0000_0000n;

/**
 * Ranges the API refuses as not being a customer's public address. IPv4 is compared in its IPv4-mapped
 * IPv6 form, so one check covers both families.
 */
const NOT_PUBLIC_V4 = [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.31.196.0", 24],
  ["192.52.193.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["192.175.48.0", 24],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4],
] as const;

const NOT_PUBLIC_V6 = [
  ["::", 128],
  ["::1", 128],
  ["64:ff9b::", 96],
  ["64:ff9b:1::", 48],
  ["100::", 64],
  ["100:0:0:1::", 64],
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["2620:4f:8000::", 48],
  ["3fff::", 20],
  ["5f00::", 16],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8],
] as const;

const OCTET = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
const GROUP = /^[0-9a-f]{1,4}$/i;

function parseV4(text: string): bigint | null {
  const octets = text.split(".");
  if (octets.length !== 4 || !octets.every((octet) => OCTET.test(octet))) return null;
  return octets.reduce((value, octet) => (value << 8n) | BigInt(octet), 0n);
}

/** The 16-bit groups of one side of a `::`, with a trailing dotted IPv4 counted as two groups. */
function groupsOf(text: string, mayEndInV4: boolean): bigint[] | null {
  if (text === "") return [];
  const parts = text.split(":");
  const groups: bigint[] = [];
  for (const [index, part] of parts.entries()) {
    if (GROUP.test(part)) {
      groups.push(BigInt(`0x${part}`));
      continue;
    }
    const v4 = mayEndInV4 && index === parts.length - 1 ? parseV4(part) : null;
    if (v4 === null) return null;
    groups.push(v4 >> 16n, v4 & 0xffffn);
  }
  return groups;
}

function parseV6(text: string): bigint | null {
  const sides = text.split("::");
  if (sides.length > 2) return null;
  const compressed = sides.length === 2;
  const head = groupsOf(sides[0] ?? "", !compressed);
  const tail = compressed ? groupsOf(sides[1] ?? "", true) : [];
  if (!head || !tail) return null;
  const missing = 8 - head.length - tail.length;
  if (compressed ? missing < 1 : missing !== 0) return null;
  const groups = [...head, ...Array<bigint>(missing).fill(0n), ...tail];
  return groups.reduce((value, group) => (value << 16n) | group, 0n);
}

const within = (address: bigint, base: bigint, prefix: number) =>
  address >> BigInt(128 - prefix) === base >> BigInt(128 - prefix);

export function isPublicAddress(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 45) return false;
  const v4 = parseV4(value);
  const address = v4 === null ? parseV6(value) : IPV4_MAPPED | v4;
  if (address === null) return false;
  const blockedV4 = NOT_PUBLIC_V4.some(([base, prefix]) => within(address, IPV4_MAPPED | parseV4(base)!, prefix + 96));
  return !blockedV4 && !NOT_PUBLIC_V6.some(([base, prefix]) => within(address, parseV6(base)!, prefix));
}
