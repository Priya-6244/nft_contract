# NFT Collection Project

## Overview
ERC-721 NFT collection contract with:
- Admin-only minting
- Safe transfers
- Approvals & operator mechanics
- Token metadata via tokenURI
- Max supply enforcement
- Pausing/unpausing minting

## Dockerized Testing
1. Build Docker image:
```
docker build -t nft-contract .
```
2. Run tests:
```
docker run nft-contract
```

## Features
- ERC-721 compliance
- Admin-controlled minting
- Metadata via tokenURI
- Full automated test coverage

## Development
- Node.js + Hardhat environment
- Solidity ^0.8.20
- OpenZeppelin ERC721 and Ownable