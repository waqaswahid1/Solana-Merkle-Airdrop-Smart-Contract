/**
 * Recipients Data
 * 
 * ✅ AUTOMATICALLY UPDATED by deploy-setup script
 * 
 * This file was automatically updated with real deployment data:
 * - Real program ID from your deployment
 * - Actual test wallet addresses  
 * - Computed merkle root
 * - Current timestamps and metadata
 * 
 * Last updated: 2026-03-30T07:05:35.081Z
 */

interface RecipientFromJson {
  publicKey: string
  amount: string
  index: number
  description: string
}

interface RecipientsFile {
  airdropId: string
  description: string
  merkleRoot: string
  totalAmount: string
  network: string
  programId: string
  recipients: RecipientFromJson[]
  metadata: {
    createdAt: string
    version: string
    algorithm: string
    leafFormat: string
  }
}

export const RECIPIENTS_DATA: RecipientsFile = {
  "airdropId": "solana-distributor-airdrop-2026",
  "description": "Deployment setup airdrop for testing purposes",
  "merkleRoot": "0xff3cac31915bad30f6ba4a223f9a36cfac2307132964ca82b1127197c2b5147e",
  "totalAmount": "225000000",
  "network": "devnet",
  "programId": "HD1tfYdSyxSweqQ7kVSyYb9wJyiCrQznLur7ZJ8Rr187",
  "recipients": [
    {
      "publicKey": "DV3jghrP19spZ4UCpKR8hqiCmRCktEQPPQQjyoq3Xgdh",
      "amount": "75000000",
      "index": 0,
      "description": "test-wallet-1 - Unfunded - 0.075 SOL"
    },
    {
      "publicKey": "AsHzjwa7GiLogpuLHBRdE6kXJinut7BD1AY5AJa6bhxt",
      "amount": "75000000",
      "index": 1,
      "description": "test-wallet-2 - Unfunded - 0.075 SOL"
    },
    {
      "publicKey": "9W2KjpKT5DxwQZ9bTJoHy1tfCLvVHQ5yA4yicZCQbRX9",
      "amount": "75000000",
      "index": 2,
      "description": "test-wallet-3 - Unfunded - 0.075 SOL"
    }
  ],
  "metadata": {
    "createdAt": "2026-03-30T07:05:04.275Z",
    "version": "1.0.0",
    "algorithm": "keccak256",
    "leafFormat": "recipient_pubkey(32) + amount(8) + is_claimed(1)"
  }
}

export type { RecipientFromJson, RecipientsFile }
